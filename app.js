'use strict'
const $=q=>document.querySelector(q), main=$('main'),modal=$('#player')
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icon=(path,cl='')=>`<svg class="${cl}" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`
const play=icon('<circle cx="12" cy="12" r="9.5"/><path fill="currentColor" stroke="none" d="m10 7.8 6.5 4.2-6.5 4.2Z"/>','play')
const compass=icon('<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z"/>')
const chev=icon('<path d="m9 6 6 6-6 6"/>','chev')
const watch=(i,t="Watch lesson")=>`<button class="btn light" data-video="${i}">${play} ${t}</button>`
const link=(path,t,cl='')=>`<a class="btn ${cl}" href="#${path}">${t}</a>`
const img=i=>`<img width="108" height="108" style="height:auto" alt="" src="field-${i}.webp">`
const heading=(tag,title,body,extra='')=>`<div class="wash"><div class="wrap intro"><div class="tag">${tag}</div><h1>${title}</h1><p>${body}</p>${extra}</div></div>`
const guideCards=()=>fields.map((f,i)=>`<a class="card" href="#field/${f.id}">${img(i)}<div><h3>${f.name}</h3><p>${f.short}</p></div>${chev}</a>`).join('')
function home(){return `<section class="hero"><div class="wrap">
<div><div class="tag">High school engineering guide</div><h1>Explore <span>engineering</span></h1>
<p>What does it take to fly a jet, build a bridge or pilot an underwater robot? Try real engineering challenges and find your path at UL Lafayette.</p>
<div class="actions">${link('classes','Browse 45 classes')}${link('projects','Browse 38 builds','light')}</div></div>
<img class="heroart" width="1350" height="900" style="height:auto" fetchpriority="high" src="engineering.webp" alt="A sketch of a research jet flying over a cable-stayed bridge and an underwater robot"></div></section>
<section class="wash section" id="fields"><div class="wrap"><div class="titleline"><h2>Engineering fields</h2><a class="jump" href="#college">${compass} Compare college paths</a></div><div class="grid">${guideCards()}</div></div></section>
<section class="wrap homeinfo"><div><div class="tag">The big idea</div><h2>What is engineering?</h2><p>Engineering means using science, math and creativity to design something people need. It starts with a problem, like inspecting a bridge after a storm without putting a person in the water.</p><p>You set limits on cost and materials, build a model, test it and make one change. The evidence helps you decide whether the design got better.</p><h3>Why choose engineering?</h3><p>If you enjoy finding out why something failed, try the bumper test. If you like helping people move more easily, build the gripper. Notice which problem you want to keep working on. That’s a clue to what you might enjoy studying.</p><a class="jump" href="#course">See the six-week class plan</a></div><div class="paper"><div class="pill">SeaPerch challenge</div><h2 style="margin-top:16px">Can you keep a robot level?</h2><p>Carry a sensor across a Louisiana waterway. Model the payload with paper clips and see how much stability you can get from one sheet of foil.</p>${link("project/seaperch","Try the challenge","light")}</div></section>`}
function field(i){
 const f=fields[i],l=f.lab
 return `<div class="wash"><div class="wrap intro row"><div><a class="crumb" href="#fields">All engineering fields</a><h1>${f.name} Engineering</h1><p>${f.intro}</p><div class="actions">${link('classes/'+f.id,'View classes')}${link('projects/'+f.id,'Explore builds','light')}${watch(i)}${link('quiz/'+f.id,'Take a quiz','light')}</div></div><img class="fieldpic" alt="" src="field-${i}.webp"></div></div>
 <div class="wrap section columns"><div class="flow">
 <section><div class="tag">Key concepts</div><h2>${f.hook}</h2>${f.topics.map(([t,d,m],j)=>`<details ${!j?'open':''}><summary>${t}</summary><p>${d}</p><div class="formula">${m}</div></details>`).join('')}</section>
 <section><h2>Try it with your team</h2><p>${f.project[3]}</p>${link('project/'+f.id,f.project[0],'dark')}</section></div>
 <div class="stack"><section class="lab"><div class="tag">Interactive lab</div><h2>${l[0]}</h2><p>${l[1]}</p>
 <label class="between" for="slider">${l[2]}<output id="value"></output></label><input type="range" id="slider" min="${l[4]}" max="${l[5]}" step="${l[6]}" value="${l[7]}">
 <div>${l[10]}<output class="result" id="result" for="slider"></output></div><div class="math">${l[11]}</div><hr><p>${l[12]}</p><button id="reset" class="jump">Reset lab</button></section>
 <section class="panel"><h2>Careers in this field</h2><p>${f.career}</p><h3>At UL Lafayette</h3><p>${f.campus}</p><a href="${f.url}">${f.link}</a></section>
 <section class="panel"><h3>Ready to check your skills?</h3><p>Practice with ten questions. Each answer comes with a short explanation.</p>${link('quiz/'+f.id,'Start practice')}</section></div></div>`
}
function lab(i){const l=fields[i].lab,el=$('#slider');const calc=()=>{let x=+el.value;$('#value').textContent=x+' '+l[3];el.setAttribute('aria-valuetext',x+' '+l[3]);$('#result').textContent=l[8](x).toLocaleString('en-US',{maximumFractionDigits:3})+' '+l[9]};el.oninput=calc;$('#reset').onclick=()=>{el.value=l[7];calc()};calc()}
function catalog(video){
 return (video?heading('Visual lessons','Watch engineering in action','Follow a worked example in 28 seconds. Each silent video includes on-screen explanations and a text transcript.'):heading('More design challenges','Starter workshops','Choose a problem, test an idea and improve your design. Each project has a printable worksheet. Use a calculator or paper for the data challenges.',`<div class="actions">${link('projects','Browse 38 builds')}${link('project/seaperch','SeaPerch team challenge')}${link('course','Six-week plan','light')}</div>`))+
 `<div class="wrap section grid">${fields.map((f,i)=>`<${video?'button data-video="'+i+'"':'a href="#project/'+f.id+'"'} class="tile"><div class="between">${img(i)}<span class="pill">${video?'0:28':f.project[1]}</span></div><div class="badge">${f.name}</div><h3>${video?clips[i][0]:f.project[0]}</h3><p>${video?clips[i][7]:f.project[3]}</p><span class="jump">${video?play+' Watch lesson':'Open project'}</span></${video?'button':'a'}>`).join('')}</div>`
}
function project(i){
 const f=fields[i],p=f?f.project:mission
 return heading((f?f.name:'SeaPerch')+' / '+p[1],p[0],p[3],'<div class="actions"><button class="btn" data-print>Print worksheet</button>'+link('projects','All projects','light')+'</div>')+
 `<div class="wrap section columns"><div class="flow"><section><h2>What you need</h2><p>${p[2]}</p></section><section><h2>Try it</h2>${p[4].split('|').map((step,k)=>`<label class="task"><input type="checkbox" data-memo="step${k}"><span>${step}</span></label>`).join('')}</section><section><h2>Discuss the results</h2><p>${p[5]}</p>${extension(i)}<div class="actions">${f?link('field/'+f.id,'Review concepts','light')+link('quiz/'+f.id,'Take a quiz'):link('college','Compare college paths')+link('quiz/all','Mixed quiz','light')}</div></section></div>
 <aside class="formbox"><h2>Lab notebook</h2><p class="no-print">Notes stay in this browser when storage is available. Use initials instead of your name on shared devices.</p>${['My prediction','Measurements and units','What I would change and why'].map((t,j)=>`<label for="entry${j}">${t}</label><textarea id="entry${j}" data-memo="entry${j}"></textarea>`).join('')}<div class="actions"><button class="btn dark" data-print>Print notes</button><button class="jump" id="erase">Clear notes</button></div><p id="saved" role="status"></p></aside></div>`
}
function extension(i){
 if(i===0)return '<div class="panel switchbox"><h3>Try aerospace engineering</h3><p>Design landing gear for a paper spacecraft. Fold four equal paper strips into legs and tape them to a small paper cup. Drop it upright from 30 cm over the floor three times. Change the fold and repeat from the same height. How many landings stayed upright? How does the fold affect the stopping distance?</p></div>'
 if(i!==1)return ''
 return '<div class="panel switchbox"><h3>Test your controller</h3><p>Toggle each button to switch it on or off. Try all four combinations and compare the result with your rule.</p><div class="actions"><button class="btn light" aria-pressed="false" id="forward">Forward</button><button class="btn light" aria-pressed="false" id="reverse">Reverse</button></div><output id="motion" aria-live="polite">00 · Motor stopped</output></div>'
}
function notebook(key){
 if(key==='electrical'){
 const switches=[$('#forward'),$('#reverse')]
 switches.forEach(el=>el.onclick=()=>{el.setAttribute('aria-pressed',String(el.getAttribute('aria-pressed')!=='true'))
 const bits=switches.map(x=>Number(x.getAttribute('aria-pressed')==='true')).join('')
 $('#motion').textContent=bits+' · '+({'00':'Motor stopped','01':'Reverse','10':'Forward','11':'Conflicting commands. Motor stopped.'})[bits]})
 }
 const inputs=[...document.querySelectorAll('[data-memo]')],status=$('#saved')
 function store(el,read){let k='ub1/'+key+'/'+el.dataset.memo,prop=el.type==='checkbox'?'checked':'value'
 try{if(read){const v=localStorage.getItem(k);if(v!==null)el[prop]=JSON.parse(v)}else{localStorage.setItem(k,JSON.stringify(el[prop]));status.textContent='Saved on this device.'}}catch{status.textContent='Storage unavailable. Print your work before leaving.'}}
 for(const el of inputs){store(el,true);el.oninput=()=>store(el,false)}
 $('#erase').onclick=()=>{if(!confirm('Clear the notes and check marks for this project?'))return;for(const el of inputs){el.value='';el.checked=false;store(el,false)}status.textContent='Notes cleared.'}
}
function showClip(i){
 const v=clips[i]
 $('#screen').innerHTML=`<h2>${v[0]}</h2><video controls playsinline preload="auto" aria-label="Silent animation with on-screen explanations" src="lesson-${i}.mp4"></video><details><summary>Read the transcript</summary>${v.slice(7).map(l=>'<p>'+l+'</p>').join('')}</details><div class="actions">${link('field/'+fields[i].id,'Explore the lesson')}${link('videos','All videos','light')}</div>`
 modal.showModal();$('#screen video').play().catch(()=>{})
}
modal.onclose=()=>{$('#screen').replaceChildren()}
$('#close').onclick=()=>modal.close()
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}})
document.addEventListener('click',e=>{const v=e.target.closest('[data-video]');if(v)showClip(+v.dataset.video)
 if(e.target.closest('[data-print]'))window.print()
 if(e.target.closest('a')){closeNav();if(modal.open)modal.close()}
})
function sizeNotes(before){document.querySelectorAll('textarea').forEach(a=>{a.style.height=before?(a.scrollHeight+10)+'px':''})}
window.onbeforeprint=()=>sizeNotes(true);window.onafterprint=()=>sizeNotes(false)
const paths=[...fields.map(f=>({...f,name:f.name+' Engineering'})),{
 name:'Computer Science',campus:'The College of Sciences offers a Computer Science major. If you liked testing the controller logic, explore programming, algorithms and computer systems.',career:'A software engineer might build a route planner that helps a robot avoid obstacles.',ask:'What programming projects do first-year students build?',url:fields[1].url,link:'Explore Computer Science'},
 {name:'Engineering & Technology Management',campus:'This College of Engineering major combines technology, operations and management. Try setting a parts budget for your team’s robot.',career:'A production planner might reduce assembly time while checking that every device passes the same quality tests.',ask:'Which projects let students manage a budget and test product quality?',url:'https://louisiana.edu/majors-minors/engineering-technology-management',link:'Explore technology management'},
 {name:'Aerospace Engineering',campus:'UL Lafayette announced an Aerospace Engineering concentration in Mechanical Engineering and an Aerospace and Autonomous Systems minor, planned for fall 2027. Confirm availability with an adviser.',career:'A flight test engineer might study measurements from a landing to help refine the aircraft.',ask:'Which mechanical engineering projects involve aircraft or propulsion?',url:fields[0].url,link:fields[0].link}]
function compare(){
 return heading('College pathways','Find your path at UL Lafayette','Think about a task you enjoyed. Would you like to design a mechanism, write code, study movement or plan a project? Compare two routes and take a question to your campus visit.')+`<div class="wrap section"><div class="titleline"><h2>Compare two interests</h2><button class="jump" data-print>Print comparison</button></div><div class="compare">${[0,1].map(j=>`<div class="panel"><label for="path${j}">${j?'Second':'First'} interest</label><select id="path${j}">${paths.map((x,k)=>`<option value="${k}" ${k===j*5?'selected':''}>${x.name}</option>`).join('')}</select><div id="story${j}" aria-live="polite"></div></div>`).join('')}</div><div class="mission"><div><h2>Plan a department visit</h2><p>Pick a department, write down one question and choose a date to contact the college. Ask about first-year projects, scholarships and ways to meet student teams.</p></div><a class="btn light" href="https://engineering.louisiana.edu/prospective-students/tour-college/visit-us">Explore campus tours</a></div></div>`
}
function compareEvents(){
 for(let k=0;k<2;k++){
 const input=$('#path'+k)
 function refresh(){const x=paths[input.value];$('#story'+k).innerHTML=`<h3>${x.name}</h3><p>${x.campus}</p><p>${x.career}</p><h4>Ask on your visit</h4><p>${x.ask}</p><a href="${x.url}">${x.link}</a>`;for(let opt of $('#path'+(1-k)).options)opt.disabled=opt.value===input.value}
 input.onchange=refresh;refresh()
 }
}
const schedule=[
['Name a field that interests you. Choose a waterway to inspect. Define two limits and how to measure success.','Compare impacts and test a bumper for a landing.','home','project/mechanical'],
['Draw buoyancy and weight on a floating model. Balance its payload.','Compare electrical input as a motor’s current changes.','project/seaperch','field/electrical'],
['Write and test a rule for two motor commands.','Investigate riverbank protection and measure erosion.','project/electrical','project/civil'],
['Evaluate fuel use in two car trials.','Read pressure data and estimate a missing value.','project/chemical','project/petroleum'],
['Compare gripper designs and the effect of a moment arm.','Set a budget. Decide which features earn their place on a robot.','project/biomedical','project/seaperch'],
['Test a redesign and present a graph in four minutes.','Revisit your first choice. Compare two college options and commit to a next step.','project/seaperch','college']]
function course(){return heading('For students and instructors','Six-week class plan','Twelve suggested 75-minute blocks. Work in teams and rotate who designs, tests, measures and presents. By the end, explain one redesign using evidence and identify two possible college paths.')+`<div class="wrap narrow section">${schedule.map(([a,b,x,y],i)=>`<section class="review"><h3>Week ${i+1}</h3><ol class="steps"><li><a href="#${x}">${a}</a></li><li><a href="#${y}">${b}</a></li></ol></section>`).join('')}<div class="panel"><h3>Show what you learned</h3><p>Give each team up to two points for each of four things. Did they name a constraint, run a fair test, use data to improve the design and explain the result clearly? Score each part 0 for missing, 1 for partial or 2 for clear evidence.</p><button class="btn light" data-print>Print plan</button></div></div>`}
function about(){return heading('About this guide','Engineering for high school seniors','Asif Istiak, PhD, developed this exploration guide for UL Lafayette TRIO Upward Bound. It is a teaching resource hosted on his personal GitHub Pages site. See the university for official program and admissions information.')+`<div class="wrap section flow narrow">
<section><h2>Materials behind the activities</h2><p>The teaching examples draw on SeaPerch, MCHE 101, EECE 140, CIVE 101, CHEE 101, PETE 101 and MCHE 488 class materials. The projects are shortened adaptations for exploration. The animated examples use illustrative models and sample measurements. Illustrations are AI-generated and are not construction drawings.</p></section>
<section><h2>University pathways</h2><ul class="steps">${[[programs,'College of Engineering undergraduate programs'],[paths[7].url,paths[7].name],[paths[5].url,'Biomedical Engineering minor'],['https://mechanical.louisiana.edu/node/187','Biomedical research and the 4M Lab'],[paths[6].url,'Computer Science major'],[paths[8].url,'Aerospace and computing announcement'],['https://engineering.louisiana.edu/current-students/organizations-associations','Engineering student organizations']].map(([u,t])=>`<li><a href="${u}">${t}</a></li>`).join('')}</ul></section>
<section><h2>Further reading</h2><p><a href="https://www.teachengineering.org/what">TeachEngineering’s introduction</a> connects everyday designs to engineering. <a href="https://openstax.org/books/physics/pages/8-section-summary">OpenStax Physics, chapter 8</a> reviews momentum, impulse and collisions.</p></section>
<section><h2>Privacy and access</h2><p>Quizzes run in your browser. There are no student accounts or score submissions. Notebook entries may remain in this browser until you clear them. Print your work and clear it on shared devices. Avoid personal details. External links open websites with their own privacy practices.</p></section></div>`}
const shuffle=a=>{const v=[...a];for(let j=v.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[v[j],v[k]]=[v[k],v[j]]}return v}
function choose(i,prior=[]){
 const sample=(rows,n)=>{const fresh=rows.filter(q=>!prior.includes(q));return shuffle(fresh.length>=n?fresh:rows).slice(0,n)}
 if(i<0){const order=shuffle(bank);return shuffle(order.flatMap((g,j)=>sample(g,j<4?2:1)))}
 const a=bank[i],core=a.slice(0,-4),items=a.slice(-4)
 return shuffle([...sample(items,2),...sample(core,8)])
}
function picker(){return heading('Practice quizzes','Choose your quiz','Answer ten questions, check the reasoning as you go and review your results. Retake a quiz to try a different set.')+`<div class="wrap narrow section choices"><a href="#quiz/all" class="pick all">${compass}<span>Mix all six fields<small>10 questions from the full bank of ${bank.flat().length}</small></span></a>${fields.map((f,i)=>`<a class="pick" href="#quiz/${f.id}">${img(i)}<span>${f.name}<small>10 of ${bank[i].length} questions</small></span></a>`).join('')}</div>`}
function quiz(i,prior=[]){
 const qs=choose(i,prior),responses=[],title=i<0?'All fields':fields[i].name
 let n=0
 const score=()=>responses.filter((r,k)=>r===qs[k][1]).length
 function turn(){
 const q=qs[n],opts=shuffle(q.slice(1,5)),at=bank.findIndex(b=>b.includes(q))
 main.innerHTML=`<div class="wrap section narrow quiz"><div class="between"><h1>${title} quiz</h1><a href="#quiz">Exit quiz</a></div><progress aria-label="Questions answered" max="10" value="${n}"></progress><div class="between"><span class="badge">Question ${n+1} of 10 / ${fields[at].name}</span><span id="points">${score()} correct</span></div><h2 style="margin-top:18px">${esc(q[0])}</h2>${opts.map((opt,j)=>`<button class="opt"><i>${'ABCD'[j]}</i>${esc(opt)}</button>`).join('')}<div id="reply" aria-live="polite"></div><div id="next"></div></div>`
 window.scrollTo(0,0);main.focus({preventScroll:true})
 const list=[...document.querySelectorAll('.opt')]
 list.forEach((button,j)=>button.onclick=()=>{
 if(responses.length>n)return
 responses.push(opts[j]);const ok=opts[j]===q[1]
 list.forEach((opt,k)=>{opt.disabled=true;if(opts[k]===q[1])opt.classList.add('correct');else if(k===j)opt.classList.add('wrong')})
 $('#points').textContent=score()+' correct';$('progress').value=n+1
 $('#reply').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><strong>${ok?'Correct!':'The answer is '+esc(q[1])}</strong><p>${esc(q[5])}</p></div>`
 $('#next').innerHTML=`<button class="btn">${n===9?'See results':'Next question'}</button>`
 $('#next button').focus({preventScroll:true});$('#next').scrollIntoView({block:'nearest'})
 $('#next button').onclick=()=>{n++;if(n<10)turn();else results()}
 })
 }
 function results(){
 main.innerHTML=heading('Quiz results / '+title,score()+' out of 10',score()===10?'All correct. Try another field or take your learning into a project.':'Review the answers below, then try a fresh set.',`<div class="actions"><button class="btn" id="retry">Try new questions</button>${link('quiz','Choose another quiz','light')}<button class="btn light" data-print>Print results</button></div>`)+`<div class="wrap narrow section"><h2>Answer review</h2>${qs.map((q,k)=>`<section class="review"><div class="badge">${responses[k]===q[1]?'Correct':'Review'} / ${k+1}</div><h3>${esc(q[0])}</h3><p>Your answer was <b>${esc(responses[k])}</b>.</p>${responses[k]===q[1]?'':'<p>Correct answer: '+esc(q[1])+'</p>'}<p>${esc(q[5])}</p><a href="#field/${fields[bank.findIndex(b=>b.includes(q))].id}">Related field guide</a></section>`).join('')}</div>`
 $('#retry').onclick=()=>quiz(i,qs);window.scrollTo(0,0);main.focus({preventScroll:true})
 }
 turn()
}
$('.skip').onclick=e=>{e.preventDefault();main.focus({preventScroll:true});window.scrollTo(0,0)}
const menu=$('#menu'),nav=$('#nav')
function closeNav(){nav.classList.remove('show');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>{menu.setAttribute('aria-expanded',String(nav.classList.toggle('show')))}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('show')){closeNav();menu.focus()}})
function render(){
 if(typeof Classroom!=="undefined")Classroom.leave()
 if(modal.open)modal.close()
 const [route,id]=location.hash.slice(1).split('/'),i=fields.findIndex(f=>f.id===id)
 if(route==='content'&&main.querySelector('h1')){main.focus();return}
 const active=({foundations:'projects',workshops:'projects',field:'fields',project:'projects',course:'projects',class:'classes',lab:'classes'})[route]||route||'home'
 nav.querySelectorAll('a').forEach(a=>{let yes=a.hash==='#'+active;a.classList.toggle('active',yes);if(yes)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 if(typeof Classroom!=='undefined'&&['classes','class','lab'].includes(route)){Classroom.open(route,id,main);return}
 else if(route==='field'&&i>=0){main.innerHTML=field(i);lab(i)}
 else if(route==='project'&&(i>=0||id==='seaperch')){main.innerHTML=project(i);notebook(id)}
 else if(route==='quiz'){if(i>=0||id==='all')quiz(i);else main.innerHTML=picker()}
 else if(route==='college'){main.innerHTML=compare();compareEvents()}
 else if(route==='foundations'||(route==='projects'&&/^[A-Z]{2}-/.test(id||'')))ProjectLibrary.open(id,main)
 else if(route==='projects'&&window.Studio)Studio.open(id,main)
 else if(route==='workshops'||route==='videos'||route==='projects')main.innerHTML=catalog(route==='videos')
 else if(route==='course')main.innerHTML=course()
 else if(route==='about')main.innerHTML=about()
 else main.innerHTML=home()
 document.title=main.querySelector('h1').textContent+' | UL Lafayette TRIO Upward Bound'
 main.focus({preventScroll:true})
 if(route==='fields')$('#fields').scrollIntoView();else window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)
render()
