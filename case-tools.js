'use strict'
window.CaseTool=(id)=>{
const opts=(name,...v)=>[name,v],range=(name,value,min,max,step=1)=>[name,value,min,max,step],fmt=(v,d=1)=>Number(v.toFixed(d)),g=(n,arr)=>arr[n],yn=name=>opts(name,'0','1')
const cases={
'EE-01':['Find the open connection','The switch is pressed. Predict which component will take the full supply voltage.',[opts('Condition','Working circuit','Open switch','Open LED')],a=>['Switch 0 V · Resistor 2.6 V · LED 1.9 V\nThe current is about 5.5 mA.','Switch 4.5 V · Resistor 0 V · LED 0 V\nCheck the isolated switch contacts.','Switch 0 V · Resistor 0 V · LED 4.5 V\nCheck LED polarity and its connections.'][a]],
'EE-06':['Read four lamps','Turn one position on at a time. Which pair of readings exposes a reversed legend?',[yn('8'),yn('4'),yn('2'),yn('1')],(...a)=>{const n=parseInt(a.join(''),2);return a.join('  ')+'   =   '+n+' decimal   =   0x'+n.toString(16).toUpperCase()+'\nRead backward, the same lights would mean '+parseInt(a.reverse().join(''),2)+'.'}],
'EE-07':['Drive the full adder','Try two buttons high, then change only the carry input.',[yn('Button A'),yn('Button B'),yn('Carry in')],(a,b,c)=>'Sum lamp '+((a+b+c)%2)+'    Carry lamp '+Math.floor((a+b+c)/2)+'\nThe output represents '+(a+b+c)+' in decimal.'],
'EE-10':['Open a sensor channel','Which commands can separate a stuck high bit from reversed pins?',[opts('Command','00','01','10','11'),opts('Select pins','Correct','Swapped','High bit stuck at zero')],(a,b)=>{let pin=[a,[0,2,1,3][a],a%2][b];return 'Actual address '+pin.toString(2).padStart(2,'0')+' reads '+['level','angle','light','speed'][pin]+' at '+[12,34,56,78][pin]+'.'}],
'CE-09':['Hear both residents','Change the proposed treatment. The limits are 8 mm at the pier and 6 mm downstream.',[opts('Treatment','Bare pier','Collar','Gravel ring')],n=>['12 mm at the pier and 4 mm downstream. The crossing fails.','5 mm at the pier and 9 mm downstream. The downstream owner objects.','7 mm at the pier and 5 mm downstream. Both checks pass for these readings.'][n]],
'CE-05':['Compare peak stress','Change cylinder B. Cylinder A reached 22.9 MPa.',[range('Diameter in mm',150,100,200,5),range('Peak load in kN',280,100,500,10)],(d,p)=>{let stress=p*4000/Math.PI/d**2;return 'B reaches '+fmt(stress,2)+' MPa. '+(Math.abs(stress-72/Math.PI)<1e-7?'The strengths are equal.':(stress>72/Math.PI?'B':'A')+' has the higher measured strength.')}],
'CE-06':['Resize the foundation','Total force stays at 2.04 N. The other side measures 60 mm.',[range('Footing width in mm',34,17,102)],n=>'Average pressure is '+fmt(2040000/(60*n))+' Pa. Measure the settlement separately.'],
'CE-03':['Move a load across the bridge','A 0.98 N load moves along a 246 mm span. Check both reactions.',[range('Distance from left support in mm',123,0,246)],n=>'Left reaction '+fmt(.98*(1-n/246),3)+' N · Right reaction '+fmt(.98*n/246,3)+' N\nTheir sum stays at 0.98 N.'],
'CH-01':['Correct the batch','Start with 1,000 g of solution containing 60 g of solute. Aim for 5% by mass.',[range('Water added in g',10,0,300,10)],a=>'Total mass '+(1000+a)+' g · Solute '+fmt(6000/(1000+a),2)+'%\n'+(a===200?'The concentration meets the label.':a<200?'The batch is too concentrated.':'The batch is too dilute.')],
'CH-03':['Meet two cooling targets','Test hypothetical measurements at a 22 °C inlet. Can you reach 100 W and an outlet of 14 °C or colder?',[range('Flow in g/s',2,1,8,.5),range('Outlet temperature in °C',12,8,21)],(f,t)=>{const w=4.18*f*(22-t);return fmt(w)+' W · '+(w>=100&&t<=14?'Both targets pass. Verify this pair on a real coil.':'At least one target fails.')}],
'CH-07':['Account for the whole unit','Overhead leaves at 24 kg/h and the side draw at 31 kg/h. Reflux stays inside the boundary.',[range('Feed in kg/h',100,60,150,5),range('Internal reflux in kg/h',8,0,20)],(f,r)=>'Bottoms flow is '+(f-55)+' kg/h. The '+r+' kg/h returned to the column stays inside the system.'],
'CH-09':['Pick a poster claim','Compare two replicates per source at the same gas volumes.',[opts('Outcome','Fill time','Run time')],a=>a?'Battery 60 s · Solar 62 s. The ranges overlap. Gather more runs before claiming an advantage.':'Battery 42 s · Solar 70 s. Both battery fills were faster in this sample.'],
'PE-04':['Probe the pressure fit','Move through the measured interval. At a station, compare observed and fitted pressures.',[range('Depth in feet',1250,500,2000,50)],n=>{const pred=.45*n+15,y=({500:230,1000:470,1500:710,2000:900})[n];return 'Fit '+fmt(pred)+' psia. '+(y?'Observed '+y+' psia. Residual '+fmt(y-pred)+' psi.':'No measurement at this depth.')}],
'PE-07':['Forecast one day ahead','Start at the day 4 rate of 490 barrels per day. Compare with day 5.',[range('Daily retention in percent',78,60,95,.5)],n=>'Forecast '+fmt(4.9*n,2)+' barrels/day. Absolute error '+fmt(Math.abs(390-4.9*n),2)+' barrels/day.'],
'PE-01':['Remove water above the bed','The blank volume is 600 mL. With solids in place, the added water is 240 mL.',[range('Headspace in mL',60,0,110,5)],n=>'Corrected estimate '+fmt((240-n)/(600-n)*100)+'%. Both the water volume and bulk volume lose '+n+' mL.'],
'PE-08':['Scan a hidden band','The dark interval starts at 18 mm and ends just before 28 mm. Move the sampling grid.',[range('Spacing in mm',15,3,15),range('Starting offset in mm',0,0,5)],(s,o)=>{let hits=[];for(let n=o;n<=45;n+=s)if(n>=18&&n<=28)hits.push(n);return hits.length?'Dark readings at '+hits.join(', ')+' mm.':'All samples look bright. The scanner missed the band.'}],
'BE-01':['Calibrate the hinge','Reference counts are 100 at zero and 900 at 60°.',[range('Sensor reading',500,100,900,10)],n=>fmt(60*(n-100)/800,2)+'° from the seated zero. Verify intermediate positions using a protractor.'],
'BE-05':['Move the tendon line','The added load is 50 g at 140 mm. Adjust the perpendicular moment arm.',[range('Moment arm in mm',40,20,90,5)],d=>'Extra pull '+fmt(.05*9.81*140/d,2)+' N above the unloaded reading.'],
'BE-08':['Read the foam history','Use the seated 20 mm thickness as the reference.',[opts('Observation','Seated','First loaded reading','60 seconds loaded','180 seconds loaded','180 seconds after unloading')],n=>[20,17,16,15,19][n]+' mm · '+[0,15,20,25,5][n]+'% compression. '+(n===4?'The remaining deficit may change with more time.':'')],
'BE-09':['Inspect the acceptance record','Both sizes require at least eight captures. The finger also needs nine returns.',[opts('Pads','Smooth','Soft'),opts('Test object','Small','Large')],(p,s)=>'Captures '+(s?9:p?8:4)+'/10 · Returns '+(p?7:10)+'/10. '+(p?'Return fails.':s?'This size passes. Check the other size.':'Small-object grip fails.')],
'AE-02':['Change the flight rules','Choose the best worst-case range among trims allowed in the corridor.',[range('Maximum lateral miss in m',.5,.2,1,.1)],a=>a<.3?'No trim qualifies.':a<.4?'Only B qualifies. Its minimum range is 3.9 m.':a<.9?'B and C qualify. B wins with a 3.9 m minimum.':'All qualify. B still has the strongest minimum. A has the longest single flight.'],
'AE-03':['Turn a rectangular spar','Keep the material and length fixed. Compare the section standing on edge with the same strip lying flat.',[range('Long side in mm',9,5,15),range('Short side in mm',5,2,5)],(a,b)=>'Ideal stiffness ratio '+fmt((a/b)**2,2)+' to 1. Skin and clamp movement can change the measured ratio.'],
'AE-04':['Check the zero drift','The initial pointer zero is 1 mm. The shapes differ by 0.02 N.',[range('Final zero in mm',2.5,0,3,.1)],n=>{let drift=fmt(Math.abs(n-1)*.02,3);return 'Drift '+drift+' N. '+(drift>=.02?'The difference does not exceed drift.':'The difference exceeds drift. Check repeatability next.')}],
'AE-10':['Check the map scale','Convert the image span of a known 80 mm strip with a central scale of 0.25 mm per pixel.',[range('Image span in pixels',300,280,360)],n=>fmt(n/4,2)+' mm · Signed error '+fmt(100*(n/4-80)/80,2)+'% · '+(Math.abs(n-320)<=16?'Within 5%.':'Outside 5%.')],
'CS-02':['Run the tank calculation','The measurement across the tank is 10 m. Its height is 10 m.',[opts('Radius expression','width','width / 2')],n=>'Output '+fmt(Math.PI*(n?25:100)*10,2)+' m³. '+(n?'The radius is 5 m.':'This uses the diameter as a radius and returns four times the correct volume.')],
'CS-01':['Replay one grid move at a time','Both routes end at (2, 0). Square (1, 0) is blocked.',[opts('Route','North, east, east, south','East, north, east, south'),range('Moves replayed',0,0,4)],(r,n)=>{let path=['(0, 0)',r?'(1, 0)':'(0, 1)','(1, 1)','(2, 1)','(2, 0)'];return path.slice(0,n+1).join(' → ')+'\n'+(r&&n?'Collision on move one. The remaining path is hypothetical.':'No blocked square visited.')}],
'CS-07':['Alter a five-bit transmission','The sender sends 10111. Flip either of the first two bits or both.',[opts('First card','Keep','Flip'),opts('Second card','Keep','Flip')],(a,b)=>''+(1-a)+b+'111 · '+(a!==b?'Parity flags the change.':a?'Even parity accepts a changed message.':'Even parity accepts the original message.')],
'CS-10':['Trace a depth controller','Target 70, start 60. Values inside the two-unit hold band stay fixed.',[range('Gain',.5,.1,1.6,.1),range('Updates',4,1,10)],(k,n)=>{let y=60,a=[60];for(let i=0;i<n;i++){let e=70-y;if(Math.abs(e)>=2)y+=k*e;a.push(fmt(y,2))}return a.join(' → ')+'\nPeak overshoot '+fmt(Math.max(0,...a)-Math.min(70,Math.max(...a)),2)+' units.'}],
'EM-02':['Audit the bid','Four columns and eight braces use 504 in². You have 576 in² and need six plates.',[range('Area per plate in square inches',11,9,14),range('Waste in square inches',10,0,20)],(a,b)=>{let u=504+6*a+b;return u+' in² used. '+(u>576?(u-576)+' in² over budget.':(576-u)+' in² left. Check the connection design before approval.')}],
'EM-03':['Reschedule the crews','Approval, assembly and inspection take 13 minutes in total. Columns take 8 more minutes.',[range('Pad time in minutes',10,5,14),opts('Workbenches','Two','One shared')],(p,s)=>'Finish at minute '+(13+(s?p+8:Math.max(8,p)))+'. '+(s?'Part tasks run in sequence.':p>8?'The pad controls the finish.':p===8?'Both crews finish together.':'Columns control the finish.')],
'EM-04':['Run a six-part order','Marking takes 20 s. Inspection takes 30 s. The three stations can work at the same time.',[range('Drill time in seconds',45,15,60,5)],t=>'First part '+(50+t)+' s · Later interval '+Math.max(30,t)+' s\nOrder time '+(50+t+5*Math.max(30,t))+' s.'],
'EM-09':['Chair the sign-off','Require less than 3° drift and verified retention after 25 cycles.',[opts('Washer','Rubber','Fiber'),opts('Retention','Unknown','Verified','Failed')],(a,b)=>a?'Hold. A drift of exactly 3° fails the strict limit.':b===1?'Clear this unit for the supervised demonstration only.':'Hold. A drift of 2.6° passes, but retention has not passed.']
}
const [title,question,controls,solve]=cases[id]
const panel=document.createElement('section');panel.className='case-tool';panel.id='live-case'
panel.innerHTML='<div class="tag">Try it in class</div><h2>'+title+'</h2><p>'+question+'</p><div class="case-toggle"></div><output aria-live="polite"></output>'
const all=controls.map(([label,v,min,max,step])=>{
 const l=document.createElement('label');l.textContent=label
 const dial=Array.isArray(v)?document.createElement('select'):document.createElement('input')
 const value=document.createElement('small')
 if(Array.isArray(v))v.forEach((t,i)=>dial.add(new Option(t,i)));else Object.assign(dial,{type:'range',min,max,step,value:v})
 l.append(value,dial);panel.querySelector('div.case-toggle').append(l)
 return [dial,value]
})
const visual=document.createElement('div')
panel.querySelector('output').before(visual)
function draw([a,b,c,d]){
 const navy='#133756',gold='#ffc248',teal='#087370',red='#af2d42',light='#e1eaf2'
 const line=(x,y,u,v,w=3,col=navy)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+col+'" stroke-width="'+w+'"/>'
 const point=(x,y,r,col=teal)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>'
 const text=(x,y,s,anchor='middle')=>'<text x="'+x+'" y="'+y+'" font-size="16" font-family="Arial" font-weight="600" fill="'+navy+'" text-anchor="'+anchor+'">'+s+'</text>'
 const box=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>'
 let V=''
 if(id==='EE-07'||id==='EE-06'||id==='CS-07'){
 let sample=id==='EE-07'?[(a+b+c)%2,Math.floor((a+b+c)/2),c,a^b]:id==='EE-06'?[a,b,c,d]:[1-a,b,1,1,1]
 let words=id==='EE-07'?['Sum','Carry out','Carry in','A XOR B']:id==='EE-06'?['8','4','2','1']:['D1','D2','D3','D4','Parity']
 sample.forEach((on,k)=>{let j=560*(k+.5)/sample.length;V+=point(j,60,30,navy)+point(j,60,24,on?gold:light)+text(j,66,on)+text(j,122,words[k])})
 }else if(id==='CS-01'){
 let p=[[145,108],a?[280,108]:[145,32],[280,32],[415,32],[415,108]]
 V+=box(251,82,58,50,'#ffcecc')+text(280,151,'Blocked')+text(145,151,'Start')+text(415,151,'Goal')
 for(let x of [145,280,415])V+=line(x,32,x,108,2,light)
 for(let y of [32,108])V+=line(145,y,415,y,2,light)
 for(let i=1;i<=b;i++)V+=line(...p[i-1],...p[i],7,(a&&i===1)?red:teal)
 V+=point(...p[b],11,navy)
 }else if(id==='CE-03'){
 const x=65+a/246*430
 V+=line(65,80,495,80,12)+line(x,10,x,68,6,red)+line(x-8,58,x,68,5,red)+line(x+8,58,x,68,5,red)+line(65,90,65,90+45*(1-a/246),12,teal)+line(495,90,495,90+45*a/246,12,teal)+text(65,155,'Left')+text(495,155,'Right')+text(280,114,'246 mm')
 }else if(id==='PE-04'){
 const X=d=>95+430*(d-500)/1500,Y=p=>135-(p-200)*.15
 V=line(95,15,95,135,2)+line(95,135,525,135,2)+text(62,24,'psia')+text(95,156,'500')+text(507,156,'2,000 ft')+line(95,Y(240),525,Y(915),2,teal)
 ;[230,470,710,900].forEach((p,i)=>V+=point(X(500+i*500),Y(p),5,navy))
 V+=point(X(a),Y(.45*a+15),7,red)
 }else if(id==='CS-10'){
 const x=n=>52+46*n,y=v=>18+(77-v)*6
 V=line(52,y(70),518,y(70),2,red)+text(32,y(70)+5,'70')+text(52,152,'Start')+text(518,152,'10')
 let value=60
 for(let i=0;i<b;i++){let e=70-value,n=value+(Math.abs(e)>=2?a*e:0);V+=line(x(i),y(value),x(i+1),y(n),3,teal)+point(x(i+1),y(n),4,navy);value=n}
 }else if(id==='EM-03'){
 const scale=11,x=v=>130+scale*v;let padStart=b?12:4,end=Math.max(padStart+a,12)
 ;[['Approval',0,4],['Columns',4,8],['Pad',padStart,a],['Assembly',end,6],['Inspection',end+6,3]].forEach(([name,start,time],i)=>{V+=text(115,i*27+23,name,'end')+box(x(start),i*27+7,time*scale,20,i===2?teal:navy)})
 V+=text(x(0),156,'0')+text(x(end+9),156,(end+9)+' min')
 }else if(id==='BE-01'){
 const r=(a-100)/800*Math.PI/3
 V+=line(100,132,286,132,15)+line(286,132,286+134*Math.cos(r),132-134*Math.sin(r),12,teal)+point(286,132,14,gold)+point(286,132,6,navy)+text(110,90,'Fixed arm')
 }else if(id==='AE-03'){
 const w=7*a,h=7*b;V+=box(146-w/2,120-h,w,h,teal)+box(416-h/2,120-w,h,w,navy)+line(39,120,520,120,2)+text(146,146,'Flat')+text(416,146,'On edge')
 }else if(id==='CH-01'){
 V+=box(126,10,305,130,light)+box(126,140-(1000+a)/10,305,(1000+a)/10,'#9bd9d4')+box(126,134,305,6,teal)+line(106,20,450,20,2,red)+text(460,25,'5% target','start')+text(278,94,(1000+a)+' g total')
 }else if(id==='PE-08'){
 V+=box(55,45,450,52,light)+box(235,45,100,52,navy)
 for(let i=b;i<=45;i+=a)V+=point(55+10*i,71,5,i>=18&&i<28?gold:teal)
 V+=text(55,123,'0 mm')+text(505,123,'45 mm')+text(285,28,'Dark interval')
 }
 visual.innerHTML=V?'<svg width="560" height="160" aria-hidden="true" style="width:100%;height:auto;max-width:630px;display:block;margin:16px auto 0" viewBox="0 0 560 160">'+V+'</svg>':''
}

function compute(){let x=all.map(([dial,h])=>{if(dial.type==='range')h.textContent=dial.value;return Number(dial.value)});draw(x);panel.querySelector('output').textContent=solve(...x)}
panel.oninput=compute;panel.onchange=compute;compute();return panel
}
