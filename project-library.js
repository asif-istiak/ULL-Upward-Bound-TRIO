'use strict';
window.ProjectLibrary=(()=>{
const projects=window.UBprojects
const base="https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/"
const offline=document.documentElement.hasAttribute("data-offline")
const go=route=>(offline?base:"")+"#"+route
const pdf=(offline?base:"")+"Upward-Bound-90-Engineering-Projects.pdf"
const groups=projects.filter((q,i)=>i%10===0)
const link=(h,label,cls="")=>'<a class="'+cls+'" href="'+h+'">'+label+'</a>'
const download=()=>'<a class="btn" href="'+pdf+'" download>Download handbook <span>PDF ↓</span></a>'
const escape=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")
const grade=q=>'Grades '+q.grade+'–12'
const info=q=>grade(q)+' &nbsp;·&nbsp; '+q.time+' min'
const store=new Map()
function retrieve(id){
 try{return store.get(id)||JSON.parse(localStorage.getItem('ub.build.'+id))||{done:[],notes:['','','']}}catch{return {done:[],notes:['','','']}}
}
let keyword="",level="",time="",lastField="",lastViewed=""
const hints=[
 'Have an adult prepare all cuts and fasteners. Use large parts for younger students.',
 'Keep liquids on a tray, wipe spills and never taste samples. Wash hands after the activity.',
 'Use light loads and stop if a model starts to tip. Keep fingers clear of hinges and falling objects.',
 'Keep short strings, loose parts and bags under adult supervision. Keep string away from the neck.',
 'Use a clear indoor lane. Release away from people at shoulder height or lower. Stay on the floor.'
]
const safety=q=>{
 let s=[hints[0]]
 if(/water|bath|ice cube|meltwater|damp sand/i.test(q.materials))s.push(hints[1])
 if(/eraser|clay|books|book,|thin book|pencil, tape, board/.test(q.materials))s.push(hints[2])
 if(/string|bag/.test(q.materials))s.push(hints[3])
 if(['AE-02','AE-03','AE-04','AE-05'].includes(q.id))s.push(hints[4])
 return s.join(" ")
}
const opt=(a,b,c)=>'<option value="'+a+'"'+(a==c?' selected':'')+'>'+escape(b)+'</option>'
const extras=()=>'<aside class="pl-extra"><h2>More ways to teach</h2><div class="actions">'+link(go('project/seaperch'),'SeaPerch team challenge','btn dark')+link(go('workshops'),'Starter workshops','btn light')+link(go('course'),'Six-week plan','btn light')+link(go('college'),'College pathways','btn light')+'</div><p>For more design ideas, visit '+link('https://seaperch.org/resources/build/','SeaPerch build guides')+' and '+link('https://www.teachengineering.org/what','TeachEngineering')+'. These project guides use original classroom models and diagrams.</p></aside>'
function browse(id,host) {
 const group=groups.find(q=>q.slug===id),field=group?.slug||''
 if(lastField!==field){keyword='';level='';time=''}
 lastField=field
 const cards=[projects[63].steps[2],projects[21].steps[3],projects[58].steps[2],projects[68].steps[2]]
 host.innerHTML=`<section class="pl"><div class="pl-sky"><div class="wrap pl-head">
 <div><div class="tag">K–12 design challenges</div>
 <h1>Starter projects</h1>
 <p>Build a paper gripper, steer a rover or test a bridge. Explore 90 projects across nine fields with everyday materials and four illustrated steps each.</p>
 <div class="actions">${download()}${link(pdf+'#page=96','Student test sheet','btn light')}</div>
 </div><div class="pl-preview" aria-hidden="true">${cards.map(s=>'<div>'+s.art+'</div>').join('')}</div>
 </div></div>
 <div class="wrap pl-list">
 <div class="pl-tools"><label>Find a project<input type="search" id="plquery" placeholder="Try bridge, water or paper" value="${escape(keyword)}"></label>
 <label>Engineering field<select id="plfield">${opt('','All nine fields',field)}${groups.map(q=>opt(q.slug,q.field,field)).join('')}</select></label>
 <label>Student grade<select id="plgrade">${opt('','All grades',level)}${Array.from({length:13},(_,k)=>opt(String(k+1),k?'Grade '+k:'Kindergarten',level)).join('')}</select></label>
 <label>Time available<select id="pltime">${opt('','Any length',time)}${[20,25,30,35,40].map(t=>opt(t,t+' min or less',time)).join('')}</select></label>
 </div>
 <div class="pl-count"><strong role="status" id="plcount"></strong><button id="plreset">Clear filters</button></div>
 <details class="pl-help"><summary>Teaching tips and safety</summary>
 <p>Choose a starting grade and adjust the challenge for your students. Younger teams can draw predictions and tally results. In grades 6–8, repeat tests and compare measurements. In high school, defend a redesign with data and explain a limitation of the model.</p>
 <p>Share pencils, paper, tape, a ruler and a clock. ${hints.join(' ')}</p></details>
 <div id="plresults"></div>${extras()}</div></section>`
 const find=s=>host.querySelector(s)
 function refresh(){
  const search=keyword.toLowerCase().trim().split(/\s+/)
  const filtered=projects.filter(q=> (!field||q.slug===field)&&(!level||(Number(q.grade)||0)<Number(level))&&(!time||q.time<=+time)&&search.every(term=>[q.title,q.materials,q.topic,q.field,q.ask,q.impact,q.id].join(' ').toLowerCase().includes(term)))
  find('#plcount').textContent=filtered.length+(filtered.length===1?' project':' projects')+' found'
  find('#plresults').innerHTML=groups.map(g=>{
   let matches=filtered.filter(q=>q.slug===g.slug)
   if(!matches.length)return ''
   return `<section class="pl-group"><div class="pl-row"><h2>${escape(g.field)}</h2>${link(go('classes/'+g.slug),'View classes →')}</div><div class="pl-grid">${matches.map(q=>{
    const done=retrieve(q.id).done.filter(Boolean).length
    const step=['EE-03','AE-04','CS-09','EM-10','AE-09','ME-06','BE-09','CE-02','ME-10'].includes(q.id)?3:2
    return `<a id="card-${q.id}" href="#foundations/${q.id}" class="pl-card"><div class="pl-fig">${q.steps[step].art}</div><div class="pl-body"><small>${info(q)}</small><h3>${escape(q.title)}</h3><p>${escape(q.ask)}</p><strong>${done===4?'Completed ✓':done?'Resume · '+done+'/4 steps':'Open project'} <span>→</span></strong></div></a>`
   }).join('')}</div></section>`}).join('')||'<p class="pl-empty">No project matches these filters. Try a different material, field or time limit.</p>'
 }
 find('#plquery').oninput=e=>{keyword=e.target.value;refresh()}
 find('#plgrade').onchange=e=>{level=e.target.value;refresh()}
 find('#pltime').onchange=e=>{time=e.target.value;refresh()}
 find('#plfield').onchange=e=>{
  lastField=e.target.value;lastViewed=""
  history.replaceState(null,"","#foundations"+(lastField?"/"+lastField:""))
  browse(lastField,host)
  host.querySelector('#plfield').focus({preventScroll:true})
 }
 find('#plreset').onclick=()=>{
  keyword='';time='';level='';lastViewed=''
  if(field){history.replaceState(null,"","#foundations");browse('',host)}
  else{find('#plgrade').value='';find('#plquery').value='';find('#pltime').value='';refresh()}
  find('#plquery').focus()
 }
 refresh()
}
function detail(q,host){
 const i=projects.indexOf(q), group=projects.filter(x=>x.code===q.code)
 const state=retrieve(q.id)
 const related=group[(i+1)%10]
 const help=go('lab/'+q.lesson)
 const projectPage=pdf+'#page='+(i+6)
 const pos=i%10+1
 lastViewed=q.id
 host.innerHTML=`<article class="pl pl-project">
 <div class="pl-sky"><div class="wrap pl-title">
 <div class="pl-crumbs">${link('#foundations','All projects')} <span>/</span> ${link('#foundations/'+q.slug,escape(q.field))}</div>
 <div class="tag">Project ${pos} of 10 &nbsp; · &nbsp; ${info(q)}</div>
 <h1>${escape(q.title)}</h1>
 <div class="actions">${link(help,'Practice lab · '+escape(q.topic),'btn dark')}${link(projectPage,'Project PDF · p. '+(i+6),'btn light')}<button class="btn light" data-print>Print project</button></div>
 </div></div>
 <div class="wrap pl-content">
 <div class="pl-setup"><section><h2>Brainstorm</h2><p>${escape(q.ask)}</p></section><section><h2>Materials</h2><p>${escape(q.materials)}.</p></section></div>
 <p class="pl-safe"><b>Before you start</b> &nbsp; ${safety(q)}</p>
 <div class="pl-row"><h2>Build and test</h2><span id="plprogress" role="status"></span></div>
 <div class="pl-steps">${q.steps.map((s,k)=>`<section class="pl-step"><div class="pl-fig"><span>${k+1}</span>${s.art}</div><label><input type="checkbox" ${state.done[k]?'checked':''}><span>${escape(s.text)}</span></label></section>`).join('')}</div>
 <div class="pl-review">${[['Expected result',q.result],['Why it matters',q.impact],['Take it further',q.extend]].map(([h,s])=>'<section><h3>'+h+'</h3><p>'+escape(s)+'</p></section>').join('')}</div>
 <details class="pl-notes"><summary>My test notes</summary>
 <p id="plsave">Progress and notes stay in this browser when storage is available. Leave out names and private information.</p>
 ${['My prediction','Trial results and units','One change I would make'].map((s,j)=>'<label>'+s+'<textarea rows="3" maxlength="1600">'+escape(state.notes[j]||'')+'</textarea></label>').join('')}
 </details>
 <div class="pl-row pl-bottom">${link('#foundations/'+q.slug,'← All 10 projects')}${link('#foundations/'+related.id,'Next · '+escape(related.title)+' →')}</div>
 <div class="pl-row pl-more">${download()}${link(pdf+'#page=96','Student test sheet')}${link(go('college'),'Explore college paths →')}</div>
 </div></article>`
 const checks=Array.from(host.querySelectorAll('.pl-step input')),notes=Array.from(host.querySelectorAll('.pl-notes textarea'))
 function count(){
  const n=checks.filter(e=>e.checked).length
  host.querySelector('#plprogress').textContent=n===4?'All 4 steps complete ✓':n+' of 4 steps complete'
 }
 function save(){
  count()
  const val={done:checks.map(e=>e.checked),notes:notes.map(e=>e.value)}
  store.set(q.id,val)
  try{localStorage.setItem('ub.build.'+q.id,JSON.stringify(val))}
  catch{host.querySelector('#plsave').textContent='Storage unavailable. Print or copy your notes before leaving.'}
 }
 checks.forEach(c=>c.onchange=save)
 notes.forEach(n=>n.oninput=save)
 count()
}
function open(id,host){
 const q=projects.find(p=>p.id===id)
 if(q)detail(q,host)
 else{
  let prev=lastViewed;lastViewed=''
  browse(id,host)
  if(prev&&(!id||prev.startsWith(groups.find(q=>q.slug===id)?.code||'_'))){
   const card=host.querySelector('#card-'+prev)
   if(card)requestAnimationFrame(()=>{if(card.isConnected){card.scrollIntoView({block:'center'});card.focus({preventScroll:true})}})
  }
 }
}
return {open}
})();
