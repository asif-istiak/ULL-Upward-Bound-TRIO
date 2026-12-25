'use strict'
// The same PowerPoint supplies the scroll view, video assets and original download.
const Classroom = (() => {
 const $ = (s,root=document) => root.querySelector(s)
 const safe = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const svg = path => '<svg viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg>'
 const down=svg('<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>')
 const arrow=svg('<path d="M4 12h16m-7-7 7 7-7 7"/>')
 const mag=svg('<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>')
 const num=n=>String(n).padStart(2,'0')
 const decoder=new TextDecoder()
 const ppt = d => (d.studio?'studio-':'classes/')+d.id+'.pptx'
 const dl = (d,label='Download PowerPoint') => '<a class="btn getdeck" download="'+safe(d.file)+'" href="'+ppt(d)+'" title="Download '+safe(d.topic)+' ('+(d.bytes/1e6).toFixed(1)+' MB)" aria-label="Download '+safe(d.topic)+' PowerPoint">'+down+label+'</a>'
 const link=(d,label='Open slides')=>'<a class="btn dark" href="#class/'+d.id+'">'+label+arrow+'</a>'
 const bysub = (s,label) => '<a href="#classes/'+s.slug+'">'+safe(label||s.name)+'</a>'
 let subjects,current,searchTerm='',searchScope=''
 function leave(){
  if(!current)return
  current.controller.abort()
  current.observers.forEach(o=>o.disconnect())
  current.urls.forEach(u=>URL.revokeObjectURL(u))
  current=null
 }
 async function get(path,t){
  let resp=await fetch(path,{signal:t.controller.signal})
  if(!resp.ok)throw Error('File request failed for '+path+' ('+resp.status+')')
  return resp
 }
 // Read only the selected deck or lab, using the central directory of a ZIP.
 async function archive(path,t){
  const buffer=await (await get(path,t)).arrayBuffer()
  const bytes = new Uint8Array(buffer), view = new DataView(buffer)
  const u16=p=>view.getUint16(p,true),u32=p=>view.getUint32(p,true)
  let end=bytes.length-22
  while(end>=0 && u32(end)!==0x06054b50)end--
  if(end<0)throw Error('Invalid presentation archive')
  let p=u32(end+16)
  const entries=new Map(),cache=new Map()
  for(let k=0;k<u16(end+10);k++){
   if(u32(p)!==0x02014b50)throw Error('Invalid entry')
   let name=decoder.decode(bytes.subarray(p+46,p+46+u16(p+28)))
   const l=u32(p+42), start=l+30+u16(l+26)+u16(l+28)
   entries.set(name,[start,u32(p+20),u16(p+10),u32(p+24)])
   p+=46+u16(p+28)+u16(p+30)+u16(p+32)
  }
  async function read(name,mime){
   if(!entries.has(name))throw Error('Missing class asset '+name)
   const [start,len,method,size]=entries.get(name)
   if(size>24000000 || ![0,8].includes(method))throw Error('Unsupported class asset')
   let data = new Blob([bytes.subarray(start,start+len)],{type:mime})
   if(method===8){
    const raw=await new Response(data.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()
    data=new Blob([raw],{type:mime})
   }
   if(data.size!==size)throw Error('Incomplete asset')
   return data
  }
  async function text(name){return (await read(name,'text/plain')).text()}
  function media(name){
   if(!/^ppt\/media\/[\w.-]+\.(png|jpe?g|mp4)$/.test(name))throw Error('Unknown media name')
   if(!cache.has(name))cache.set(name,(async()=>{
    const file=await read(name,name.endsWith('.mp4')?'video/mp4':name.endsWith('.png')?'image/png':'image/jpeg')
    if(current!==t)throw Error('Closed lesson')
    let url=URL.createObjectURL(file)
    t.urls.push(url)
    return url
   })())
   return cache.get(name)
  }
  return {text,media}
 }
 const parse=xml=>new DOMParser().parseFromString(xml,'application/xml')
 const nodes=(root,key)=>Array.from(root.getElementsByTagNameNS('*',key))
 const first=(root,key)=>root?.getElementsByTagNameNS('*',key)[0]
 const attr=(el,n)=>el?.getAttribute(n)
 const rel=(el,n)=>el?.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships',n)
 const color=(el,base)=>{let v=attr(first(el,'srgbClr'),'val');return /^[a-f0-9]{6}$/i.test(v)?'#'+v:base}
 const el=(tag,cls)=>{let node=document.createElement(tag);node.className=cls;return node}
 async function page(deck,n,studio){
  const prefix='ppt/slides/',file='slide'+n+'.xml'
  const [slide,links,notes]=await Promise.all([prefix+file,prefix+'_rels/'+file+'.rels','ppt/notesSlides/notesSlide'+n+'.xml'].map(async path=>parse(await deck.text(path))))
  const lookup=Object.fromEntries(nodes(links,'Relationship').map(r=>[attr(r,'Id'),attr(r,'Target')]))
  const asset=id=>'ppt/media/'+lookup[id].split('/').pop()
  const frame=el('div','paper'+(n===1?' is-cover':''))
  if(studio){frame.classList.add('case-page');frame.style.backgroundColor=color(first(slide,'bg'),'#fff')}
  const record={n,hidden:attr(slide.documentElement,'show')==='0',frame,title:'Slide '+n,notes:[],movie:false}
  const ready=[]
  for(let obj of first(slide,'spTree').children){
   if(studio&&obj.localName==='graphicFrame'&&first(obj,'tbl')){
    const table=el('table','case-grid'),xf=first(obj,'xfrm'),pos=first(xf,'off'),size=first(xf,'ext')
    const dims=[attr(pos,'x'),attr(pos,'y'),attr(size,'cx'),attr(size,'cy')]
    ;['left','top','width','height'].forEach((key,k)=>table.style[key]=Number(dims[k])/9525/(k%2?7.2:12.8)+'%')
    nodes(obj,'tr').forEach((row,j)=>{
      let tr=el('tr','')
      for(const cell of nodes(row,'tc')){
       let td=el(j?'td':'th','')
       td.textContent=nodes(cell,'t').map(q=>q.textContent).join('')
       td.style.backgroundColor=color(first(cell,'tcPr'),j?'white':'#102746')
       td.style.color=color(first(cell,'rPr'),j?'#102746':'white')
       tr.append(td)
      }
      table.append(tr)
    })
    frame.append(table);continue
   }
   if(!['pic','sp'].includes(obj.localName))continue
   const props=first(obj,'cNvPr'), label=attr(props,'name'), model=first(obj,'spPr')
   const off=first(model,'off'),ext=first(model,'ext')
   const xy=[+attr(off,'x'),+attr(off,'y'),+attr(ext,'cx'),+attr(ext,'cy')].map(v=>v/9525)
   const jump=lookup[rel(first(props,'hlinkClick'),'id')]?.match(/slide(\d+)\.xml$/)
   let item
   if(obj.localName==='pic'){
    const video=first(obj,'videoFile'), poster=asset(rel(first(obj,'blip'),'embed'))
    item=el(video?'video':'img','s-media')
    let alt=attr(props,'descr')||'Illustration on slide '+n
    if(video){
     record.movie=true
     item.controls=true;item.playsInline=true;item.preload='none'
     item.setAttribute('aria-label',alt)
     ready.push(deck.media(poster).then(u=>item.poster=u),deck.media(asset(rel(video,'link'))).then(u=>item.src=u))
    }else{
     item.alt=alt;item.decoding='async'
     ready.push(deck.media(poster).then(u=>item.src=u))
    }
   }else{
    const run=first(obj,'rPr'),body=first(obj,'bodyPr'),para=first(obj,'pPr')
    const text=nodes(obj,'p').map(p=>nodes(p,'t').map(t=>t.textContent).join('')).join('\n')
    item=el(jump?'button':'div','s-text')
    item.textContent=text
    if(label==='Title'){record.title=text;item.classList.add('s-title')}
    let font=+attr(run,'sz')/75
    item.style.setProperty('--font',font/12.8+'cqw')
    item.style.fontWeight=attr(run,'b')==='1'?700:400
    item.style.color=color(run,'#101e2c')
    if(attr(body,'anchor')==='ctr')item.classList.add('s-middle')
    if(attr(para,'algn')==='ctr')item.style.textAlign='center'
    if(jump){
     item.dataset.jump=jump[1];item.classList.add('s-choice')
     item.style.backgroundColor=color(model,'#007454')
    }
   }
   item.style.left=xy[0]/12.8+'%';item.style.top=xy[1]/7.2+'%'
   item.style.width=xy[2]/12.8+'%';item.style.height=xy[3]/7.2+'%'
   frame.append(item)
  }
  for(const note of nodes(notes,'t')){
   if(note.textContent==='Sources')break
   if(note.textContent && note.textContent!=='Notes')record.notes.push(note.textContent)
  }
  await Promise.all(ready)
  return record
 }
 function listItem(s,d,j,context){
  return '<article class="class-row"><div class="l-num">'+num(j+1)+'</div><div>'+(context?'<div class="l-field">'+safe(s.name)+'</div>':'')+'<h3><a href="#class/'+d.id+'">'+safe(d.topic)+'</a></h3><p>'+safe(d.hook)+'</p></div><div class="l-actions">'+link(d,'View slides')+dl(d,'PPTX')+'</div></article>'
 }
 function shelf(root,subj){
  if(searchScope!==(subj?.slug||''))searchTerm=''
  searchScope=subj?.slug||''
  let label=subj?subj.name:'Class library'
  document.title=label+' | UL Lafayette TRIO Upward Bound'
  let intro=subj?'<a class="crumb" href="#classes">← All subjects</a>':'<div class="tag">TRIO Upward Bound</div>'
  root.innerHTML='<section class="wash"><div class="wrap library-head">'+intro+'<h1>'+safe(label)+'</h1><p>'+(subj?subj.lessons.length+' classes':'45 classes across nine subjects')+'. Scroll through slides, try a student lab or download a PowerPoint.</p><div class="filter-bar"><label>'+mag+'<input type="search" id="lookup" aria-label="Search classes" placeholder="Search topics, projects or careers"></label><select id="subject" aria-label="Filter by subject"><option value="">All subjects</option>'+subjects.map(s=>'<option value="'+s.slug+'" '+(s===subj?'selected':'')+'>'+safe(s.name)+'</option>').join('')+'</select></div></div></section><section class="wrap shelves"><div class="between"><h2 id="count" aria-live="polite"></h2><button id="reset-search" class="jump" hidden>Clear search</button></div><div id="catalogue"></div></section>'
  if(!subj){
    const pack=el('a','case-download')
    pack.href='Engineering-Classes-Revised.zip'
    pack.download='Engineering-Classes-Revised.zip'
    pack.textContent='Download the 32 revised PowerPoints with presenter notes (ZIP, 5 MB)'
    $('.library-head').append(pack)
  }
  const search=$('#lookup'),cat=$('#catalogue')
  const paint=()=>{
   let words=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
   $('#reset-search').hidden=!words.length
   if(!subj&&!words.length){
    $('#count').textContent='Choose a subject'
    cat.className='subjects-grid'
    cat.innerHTML=subjects.map(s=>'<a class="subject-tile" href="#classes/'+s.slug+'"><img alt="" src="'+s.cover+'"><div><span>'+s.lessons.length+' classes</span><h3>'+safe(s.name)+'</h3><p>'+safe(s.summary)+'</p></div>'+arrow+'</a>').join('')
    return
   }
   const rows=(subj?[subj]:subjects).flatMap(s=>s.lessons.map((d,j)=>({s,d,j}))).filter(({s,d})=>{const text=[s.name,d.topic,d.task,d.hook,d.materials,d.career,d.id].join(' ').toLowerCase();return words.every(w=>text.includes(w))})
   $('#count').textContent=words.length ? rows.length+(rows.length===1?' class':' classes'):'Class presentations'
   cat.className='class-list'
   cat.innerHTML=rows.map(({s,d,j})=>listItem(s,d,j,!subj)).join('')||'<p class="no-matches">Try a shorter search or choose another subject.</p>'
  }
  if(subj?.prior){
    const supplement=el('details','wrap lab-archive')
    supplement.innerHTML='<summary>More practice videos and quizzes</summary><div class="case-lab">'+subj.prior.map(it=>'<a href="#lab/'+it.id+'">'+safe(it.topic)+'</a>').join('')+'</div>'
    root.append(supplement)
  }
  search.value=searchTerm
  search.oninput=()=>{searchTerm=search.value;paint()}
  $('#reset-search').onclick=()=>{search.value=searchTerm='';paint();search.focus()}
  $('#subject').onchange=e=>{searchTerm='';location.hash='classes'+(e.target.value?'/'+e.target.value:'')}
  paint()
 }
 function labLink(d){return '<a class="btn light" href="#lab/'+d.id+'">'+(d.studio?'Video and quiz ':'Student lab ')+arrow+'</a>'}
 async function practice(t,s,d){
  const [deck,labs]=await Promise.all([archive('classes/'+d.id+'.pptx',t),archive('labs.zip',t)])
  let markup=await labs.text(d.id+'.html')
  const assets=Array.from(markup.matchAll(/\{\{(ppt\/media\/[a-zA-Z0-9._-]+)\}\}/g))
  const urls=await Promise.all(assets.map(m=>deck.media(m[1])))
  if(t!==current)return
  assets.forEach(([key],i)=>markup=markup.replaceAll(key,urls[i]))
  const panel=el('iframe','practice-frame')
  panel.title=d.topic+' student lab'
  panel.srcdoc=markup
  $('#lesson-body').replaceChildren(panel)
 }

 function mountSlides(t,s,d,pages){
  const body=$('#lesson-body'),visible=pages.filter(p=>!p.hidden),hints=pages.filter(p=>p.hidden)
  const near=s.lessons[s.lessons.indexOf(d)+1]
  body.innerHTML='<div class="deck-toolbar"><div class="wrap"><div class="page-controls"><button id="prev-slide" aria-label="Previous slide">‹</button><select id="jump-slide" aria-label="Jump to slide">'+visible.map(p=>'<option value="'+p.n+'">'+num(p.n)+' / '+visible.length+'　'+safe(p.title)+'</option>').join('')+'</select><button id="next-slide" aria-label="Next slide">›</button></div><div class="display-controls"><button id="read-view" aria-pressed="false">Reading view</button><button id="fill-view" aria-pressed="false">Expand</button></div></div><div id="slide-progress"></div></div><div class="slides"></div><div class="reader-end"><details id="all-hints"><summary>View all '+hints.length+' hint slides</summary><div class="hints"></div></details><section class="after-class"><div><h2>Try the student lab</h2><p>Test your predictions, take the 10-question quiz and print the activity sheet.</p></div>'+labLink(d)+'</section><div class="between">'+bysub(s,'← All classes')+(near?'<a href="#class/'+near.id+'">Next · '+safe(near.topic)+' →</a>':'')+'</div></div>'
  if(!hints.length)$('#all-hints').hidden=true
  const hintbox=$('#all-hints'),list=$('.slides'),chooser=$('#jump-slide'),previous=$('#prev-slide'),next=$('#next-slide')
  let at=0,viewport=$('.deck-toolbar')
  const offset=()=>viewport.getBoundingClientRect().bottom+4
  const jump=n=>{
   const rec=pages[n-1]
   if(!rec)return
   if(rec.hidden)hintbox.open=true
   rec.section.scrollIntoView({block:'start'})
   rec.section.focus({preventScroll:true})
  }
  for(let p of pages){
   const sec=el('article','slide-entry')
   p.section=sec;sec.tabIndex=-1;sec.setAttribute('aria-label','Slide '+p.n+'. '+p.title)
   const head=el('div','slide-bar')
   head.innerHTML='<span>'+(p.hidden?'Hint slide ':'Slide ')+num(p.n)+'</span>'+(p.movie?'<span class="is-video">Video</span>':'')+'<button class="copy-slide" title="Copy link to slide '+p.n+'">Copy link</button>'
   $('.copy-slide',head).onclick=async e=>{
    const button=e.currentTarget
    const url=location.href.split('#')[0]+'#class/'+d.id+'/'+p.n
    try{await navigator.clipboard.writeText(url);button.textContent='Copied';setTimeout(()=>button.textContent='Copy link',1800)}
    catch{window.prompt('Copy this slide link',url)}
   }
   const notes=el('details','lesson-notes')
   notes.innerHTML='<summary>Presenter notes</summary>'+p.notes.map(note=>'<p>'+safe(note)+'</p>').join('')
   const feedback=el('div','answer-feedback')
   feedback.setAttribute('role','status')
   for(const btn of p.frame.querySelectorAll('[data-jump]')){
    btn.onclick=()=>{
     const target=pages[+btn.dataset.jump-1]
     if(p.hidden){jump(target.n);return}
     for(let b of p.frame.querySelectorAll('button'))b.classList.remove('picked')
     btn.classList.add('picked')
     feedback.classList.toggle('right',!target.hidden)
     if(target.hidden){
      const prompt=Array.from(target.frame.querySelectorAll('.s-text:not(.s-title):not(button)')).map(q=>q.textContent).filter(q=>q!=='Hint')
      feedback.innerHTML='<b>Try again</b> &nbsp; '+safe(prompt.join(' '))+' <button>Open hint slide</button>'
      $('button',feedback).onclick=()=>jump(target.n)
     }else{
      feedback.innerHTML='<b>Correct!</b> &nbsp; <button>See the demonstration →</button>'
      $('button',feedback).onclick=()=>jump(target.n)
     }
    }
   }
   sec.append(head,p.frame,feedback,notes)
   const transcription=el('div','read-copy')
   for(const box of p.frame.querySelectorAll('.s-text,table')){
    if(box.tagName==='TABLE'){const table=box.cloneNode(true);table.removeAttribute('style');table.className='reader-table';transcription.append(table);continue}
    const elem=el(box.matches('button')?'button':box.classList.contains('s-title')?'h3':'p','')
    elem.textContent=box.textContent
    if(elem.tagName==='BUTTON')elem.onclick=()=>box.click()
    transcription.append(elem)
   }
   p.frame.after(transcription)
   ;(p.hidden?$('.hints'):list).append(sec)
   if(d.studio&&p.n===Math.min(4,visible.length-1)){sec.append(CaseTool(d.id))}
  }
  let requested=false
  function update(){
   requested=false
   if(t!==current)return
   const anchor=offset()+Math.min(140,innerHeight*.22)
   at=visible.filter(p=>p.section.getBoundingClientRect().top<=anchor).length-1
   at=Math.max(0,Math.min(visible.length-1,at))
   chooser.value=String(at+1)
   previous.disabled=at===0
   next.disabled=at===visible.length-1
   $('#slide-progress').style.width=(at+1)/visible.length*100+'%'
  }
  function scroll(){if(!requested){requested=true;requestAnimationFrame(update)}}
  const options={passive:true,signal:t.controller.signal}
  window.addEventListener('scroll',scroll,options)
  window.addEventListener('resize',scroll,options)
  chooser.onchange=()=>jump(+chooser.value)
  previous.onclick=()=>jump(at)
  next.onclick=()=>jump(at+2)
  for(const [id,name] of [['read-view','reading'],['fill-view','expanded']]){
   const control=$('#'+id)
   control.onclick=()=>{
    const on=body.classList.toggle(name)
    control.setAttribute('aria-pressed',String(on))
    if(id==='fill-view')control.textContent=on?'Fit':'Expand'
    jump(at+1)
   }
  }
  let videos=Array.from(list.querySelectorAll('video'))
  const obs=new IntersectionObserver(entries=>{for(let e of entries)if(!e.isIntersecting)e.target.pause()})
  t.observers.push(obs)
  for(let v of videos){
   obs.observe(v)
   v.onplay=()=>videos.forEach(other=>{if(other!==v)other.pause()})
  }
  const wanted=Number(location.hash.split('/')[2])
  if(wanted>0&&wanted<=pages.length&&Number.isInteger(wanted))jump(wanted)
  update()
 }
 async function open(route,id,root){
  const t={controller:new AbortController(),urls:[],observers:[]}
  current=t
  window.scrollTo(0,0)
  root.innerHTML='<div class="wrap section" role="status">Opening classes…</div>'
  root.focus({preventScroll:true})
  try{
   if(!subjects)subjects=await (await get('studio-catalog.json?v=1',t)).json()
   if(t!==current)return
   if(route==='classes'){shelf(root,subjects.find(s=>s.slug===id));return}
   let s=subjects.find(s=>s.lessons.some(d=>d.id===id)),d=s?.lessons.find(x=>x.id===id)
   if(!d){
    let old=subjects.find(f=>f.prior?.some(o=>o.id===id)),item=old?.prior.find(o=>o.id===id)
    if(!item){shelf(root);return}
    document.title=item.topic+' practice | Upward Bound'
    root.innerHTML='<div class="wrap lesson-head">'+bysub(old,'← '+old.name+' classes')+'<h1>'+safe(item.topic)+' practice</h1><p>This topic is available as a supplemental video and quiz. Visit the class library for the new case-based presentations.</p></div><section id="lesson-body" class="lab-pane">Opening lab…</section>'
    await practice(t,old,item);return
   }
   const isLab=route==='lab'
   document.title=d.topic+(isLab?' lab':'')+' | UL Lafayette TRIO Upward Bound'
   const top='<div class="wrap lesson-head"><div class="pathway"><a href="#classes">Classes</a> / '+bysub(s)+' / '+num(s.lessons.indexOf(d)+1)+'</div><div class="lesson-lead"><h1>'+safe(d.topic)+(isLab?' lab':'')+'</h1><div class="l-actions">'+(isLab?link(d,'Back to slides'):labLink(d))+dl(d)+'</div></div>'+(isLab?'':'<p>'+safe(d.hook)+'</p>')+'</div>'
   root.innerHTML=top+'<section id="lesson-body" class="'+(isLab?'lab-pane':'viewer')+'"><div class="wrap section" role="status">Loading '+(isLab?'student lab':'slides and videos')+'…</div></section>'
   if(isLab){await practice(t,s,d);return}
   if(d.studio){
    const jump=document.createElement('button');jump.className='btn dark';jump.textContent='Try the exercise'
    jump.onclick=()=>document.querySelector('#live-case')?.scrollIntoView({block:'center'})
    $('.lesson-lead .l-actions').prepend(jump)
   }
   const deck=await archive(ppt(d),t)
   const pages=await Promise.all(Array.from({length:d.slides||28},(_,i)=>page(deck,i+1,d.studio)))
   if(t===current)mountSlides(t,s,d,pages)
  }catch(err){
   if(t!==current)return
   console.error(err)
   const panel=$('#lesson-body')||root
   panel.innerHTML='<div class="wrap section" role="alert"><h2>We couldn’t open the '+(route==='classes'?'library':'preview')+'.</h2><p>Check your connection and try again in a current browser. If you see a PowerPoint link above, you can still download the file.</p><button class="btn" id="try-load">Try again</button></div>'
   $('#try-load').onclick=()=>{leave();open(route,id,root)}
  }
 }
 return {open,leave}
})()
