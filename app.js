import * as THREE from 'three';

const $=id=>document.getElementById(id);
const ROOMS=[
{id:'present-simple',badge:'Present Simple',title:'Routine Town',sub:'Present Simple · every day',theme:'home',wall:0xf3d9b8,floor:0xb08968,accent:0x2563eb,
 rule:'Use the base verb for routines and facts. With he / she / it, add -s. Questions: Do/Does + subject + base verb?',
 examples:['I get up at seven every day.','She takes the bus to school.','Does he play football on Sundays?'],
 signals:['always','usually','often','every day','on Mondays'],mistake:'Not “She go”. Say “She goes”. (In italiano: con he/she/it aggiungi -s.)',
 timeline:'● ● ● every day',mission:'Drag the alarm clock to the glowing ring by the bed, then answer the quiz.',
 hint:'The clock is on the table. Drag it to the blue ring near the bed.',
 object:'Alarm clock',quiz:{q:'Choose: “My sister ___ to school by bus every day.”',opts:['go','goes','going'],a:1,why:'Sister = she, so add -s: goes.'},
 readTitle:'Mia’s Morning',read:['Mia gets up at seven every day. She has breakfast with her brother, then she takes the bus to school.','On Mondays she has English. She usually reads in the evening, but she never watches TV before homework.']},
{id:'present-continuous',badge:'Present Continuous',title:'Now Market',sub:'Present Continuous · happening now',theme:'market',wall:0xcdeac0,floor:0x9c8b70,accent:0x16a34a,
 rule:'Use am / is / are + verb-ing for actions happening now or around now.',
 examples:['Look! The man is buying apples now.','We are studying English today.','She isn’t sleeping; she is reading.'],
 signals:['now','right now','today','Look!','Listen!'],mistake:'Not “She reading now”. You need “is”: She is reading now.',
 timeline:'— ● NOW —',mission:'Drag the shopping basket to the fruit stall, then answer the quiz.',
 hint:'Take the basket to the green ring in front of the apples.',
 object:'Shopping basket',quiz:{q:'Choose: “Listen! The baby ___ .”',opts:['cries every day','is crying now','cry now'],a:1,why:'Listen! = now, so is crying.'},
 readTitle:'At the Market Now',read:['It is Saturday morning and the market is busy. A woman is choosing tomatoes and two children are eating strawberries.','“Look!” says Leo. “The baker is carrying hot bread.” Today they are buying food for a picnic.']},
{id:'past-simple',badge:'Past Simple',title:'Yesterday Museum',sub:'Past Simple · finished past',theme:'museum',wall:0xd8c7a3,floor:0x8a6d4f,accent:0xb45309,
 rule:'Use Past Simple for finished actions at a known past time. Regular verbs add -ed; many verbs are irregular (go→went, see→saw). Questions use did + base verb.',
 examples:['We visited Verona yesterday.','She went to the museum last week.','Did you see the old map?'],
 signals:['yesterday','last night','last year','in 2019','two days ago'],mistake:'Not “Did you went?” Say “Did you go?”',
 timeline:'● yesterday ——— now',mission:'Drag the old key to the museum cabinet, then answer the quiz.',
 hint:'The golden key opens the cabinet with the old map.',
 object:'Old key',quiz:{q:'Choose: “They ___ a great film last night.”',opts:['see','saw','seen'],a:1,why:'Last night is finished past: saw.'},
 readTitle:'A Day in Old Verona',read:['Yesterday our class visited a museum. We saw old maps, Roman stones and a beautiful balcony.','Our teacher told us a story, and we took many photos. It was a fantastic day.']},
{id:'present-perfect',badge:'Present Perfect',title:'Experience Gallery',sub:'Present Perfect Simple · life and results',theme:'gallery',wall:0xdbeafe,floor:0x64748b,accent:0x7c3aed,
 rule:'Use have / has + past participle for experiences, recent actions and results now. Do not use a finished time like yesterday.',
 examples:['I have visited London twice.','She has just finished her homework.','Have you ever tried sushi?'],
 signals:['ever','never','already','yet','just','since','for'],mistake:'Not “I have seen it yesterday”. Say “I saw it yesterday” or “I have just seen it”.',
 timeline:'past ●————● NOW (result)',mission:'Drag the travel passport to the world map, then answer the quiz.',
 hint:'Put the passport in the purple ring under the world map.',
 object:'Passport',quiz:{q:'Choose: “I ___ my keys. I can’t open the door now.”',opts:['have lost','lose yesterday','am lose'],a:0,why:'Past action, result now: have lost.'},
 readTitle:'Have You Ever…?',read:['Sara has travelled to three countries. She has never flown in a hot-air balloon, but she has just booked a ticket!','Her brother has lived in Rome since 2022. He has already visited many museums.']},
{id:'future-timetable',badge:'Future · timetable',title:'Timetable Station',sub:'Present Simple for future timetables',theme:'station',wall:0xcbd5e1,floor:0x475569,accent:0x0284c7,
 rule:'Use Present Simple for future timetables and fixed schedules: trains, lessons, films and opening times.',
 examples:['The train leaves at 9.15 tomorrow.','School starts at eight on Monday.','The film begins at 7.30 tonight.'],
 signals:['timetable','schedule','at 9.15','tomorrow (fixed time)'],mistake:'For a train time, “The train leaves…” is natural. It is a timetable, not a personal plan.',
 timeline:'now ——— ● 9.15 train',mission:'Drag the train ticket to the platform sign, then answer the quiz.',
 hint:'Take the ticket to the blue ring by the departure board.',
 object:'Train ticket',quiz:{q:'Choose: “The lesson ___ at 10.00 tomorrow.”',opts:['starts','is start','will starts'],a:0,why:'A school timetable uses Present Simple: starts.'},
 readTitle:'The 9.15 Train',read:['Tomorrow the train to Venice leaves at 9.15 and arrives at 10.40. Our English lesson starts at eight, so we must be quick.','The museum opens at nine. Everything is on the timetable.']},
{id:'future-arrangement',badge:'Future · arrangement',title:'Arrangement Café',sub:'Present Continuous for fixed plans',theme:'cafe',wall:0xfde68a,floor:0x92400e,accent:0xdb2777,
 rule:'Use Present Continuous for a future arrangement already organised with a person, place or time.',
 examples:['I’m meeting Anna at five today.','We’re having dinner with friends on Friday.','She is flying to Paris next week.'],
 signals:['arrangement','meeting at…','on Friday','next week (booked)'],mistake:'“I meet Anna at five” sounds like a routine. For one fixed plan: “I’m meeting Anna at five.”',
 timeline:'now ——— ● Friday 5 pm (booked)',mission:'Drag the diary to the café table, then answer the quiz.',
 hint:'The pink diary goes in the ring on the café table.',
 object:'Diary',quiz:{q:'Choose: “We ___ Grandma on Sunday. We booked the train.”',opts:['visit every Sunday','are visiting','visits'],a:1,why:'A booked arrangement: are visiting.'},
 readTitle:'Friday Plans',read:['I’m meeting my cousin at the café at five. We’re choosing photos for a school project.','On Saturday, my family is visiting Grandma. Dad is cooking lunch and I’m bringing a cake.']},
{id:'future-goingto',badge:'Be going to',title:'Plan & Prediction Bay',sub:'Be going to · plans and evidence',theme:'travel',wall:0xbae6fd,floor:0x78716c,accent:0xea580c,
 rule:'Use be going to + base verb for intentions/plans, and for predictions when you can see evidence now.',
 examples:['I’m going to study medicine.','Look at the clouds! It’s going to rain.','They are going to travel in July.'],
 signals:['plan','intention','Look!','dark clouds','watch out'],mistake:'Not “I going to…” You need am/is/are: I’m going to…',
 timeline:'now (evidence) ——— ● future',mission:'Drag the suitcase to the travel portal, then answer the quiz.',
 hint:'Put the orange suitcase in the ring by the portal.',
 object:'Suitcase',quiz:{q:'Choose: “Watch out! The glass ___ fall.”',opts:['is going to','goes every day','fall yesterday'],a:0,why:'You can see it now: is going to fall.'},
 readTitle:'A Trip in July',read:['We are going to visit the mountains in July. I’m going to take photos and my sister is going to learn to climb.','Look at those black clouds! It’s going to rain, so take an umbrella.']},
{id:'future-will',badge:'Will',title:'Promise Office',sub:'Will · decisions, offers, promises',theme:'office',wall:0xe9d5ff,floor:0x57534e,accent:0x9333ea,
 rule:'Use will + base verb for a decision made now, an offer, a promise, or a general prediction.',
 examples:['The phone is ringing. I’ll answer it.','I’ll help you with your bag.','I promise I’ll call you tonight.'],
 signals:['I’ll…','promise','offer','I think…','probably'],mistake:'Not “I will to help”. Say “I’ll help”.',
 timeline:'now ● decision → future',mission:'Drag the telephone to the promise desk, then answer the quiz.',
 hint:'Put the phone in the purple ring on the desk.',
 object:'Telephone',quiz:{q:'Choose: “Your bag is heavy. ___ you.”',opts:['I’ll help','I help every day yesterday','I’m help'],a:0,why:'An offer made now: I’ll help.'},
 readTitle:'I’ll Help You',read:['“The doorbell is ringing,” says Mum. “I’ll open it,” says Ben.','Later, Anna promises: “I’ll send you the photos tonight. I think you’ll love them!”']},
{id:'final',badge:'Time Master',title:'Time Control Room',sub:'Final room · choose the right form',theme:'control',wall:0x312e81,floor:0x1e293b,accent:0xf59e0b,
 rule:'Choose by meaning: routine → Present Simple; now → Present Continuous; finished past → Past Simple; experience/result → Present Perfect; timetable, arrangement, plan/evidence and instant decision each have their future form.',
 examples:['She usually walks, but today she is taking the bus.','I saw it yesterday. I have never seen it before.','The train leaves at nine. I’ll buy the ticket now.'],
 signals:['every day','now','yesterday','ever','timetable','arranged','going to','I’ll'],mistake:'Ask: When? Is it finished? Is it a plan, timetable or decision now?',
 timeline:'past ●—— now ●—— future ●',mission:'Drag the Time Crystal to the control machine, then answer the final quiz.',
 hint:'The golden crystal belongs in the ring in front of the time machine.',
 object:'Time Crystal',quiz:{q:'Choose: “Look at the sky! It ___ rain.”',opts:['is going to','rains every day','rained yesterday'],a:0,why:'Evidence now → is going to rain.'},
 readTitle:'Time Master Certificate',read:['You travelled from daily routines to future promises. You can now ask the magic question: “What time meaning do I need?”','Choose the form for the meaning, not only for the word “future”. Well done, Time Master!']}
];

const state={mode:'start',room:0,unlocked:0,done:new Set(),objectDone:new Set(),quizDone:new Set(),guided:false,paused:false,moving:false,joy:{x:0,y:0,mag:0},playerPos:new THREE.Vector3(),angle:0};
const canvas=$('scene'),renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x111936);scene.fog=new THREE.Fog(0x111936,28,70);
const camera=new THREE.PerspectiveCamera(55,1,.1,120);
scene.add(new THREE.HemisphereLight(0xffffff,0x334155,1.5));
const sun=new THREE.DirectionalLight(0xfff2d5,2.4);sun.position.set(8,14,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const ROOM_W=20,ROOM_D=15,GAP=24;
const roomGroups=[],doors=[],draggables=[],targets=[],colliders=[],animated=[];
let player,playerParts={},camYaw=.55,camPitch=.18,camDist=6.4;
const keys={};

function canvasTexture(draw,w=512,h=512){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
const floorTex=canvasTexture((g,w,h)=>{g.fillStyle='#a98a68';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?'#b99a76':'#9a7a5c';g.fillRect(x*64+2,y*64+2,60,60);g.strokeStyle='rgba(60,40,20,.35)';g.strokeRect(x*64+2,y*64+2,60,60)}});
floorTex.repeat.set(5,4);
const wallTex=canvasTexture((g,w,h)=>{g.fillStyle='#e8dcc8';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(120,90,60,${Math.random()*.08})`;g.fillRect(Math.random()*w,Math.random()*h,3,3)}g.fillStyle='rgba(255,255,255,.35)';for(let x=0;x<w;x+=64)g.fillRect(x,0,2,h)});
wallTex.repeat.set(4,1.4);
const mat=(c,r=.75,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function box(parent,w,h,d,c,x=0,y=0,z=0,r=.75){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='object'?c:mat(c,r));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
function cyl(parent,rt,rb,h,c,x=0,y=0,z=0,seg=24){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),typeof c==='object'?c:mat(c,.65));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
function sph(parent,r,c,x=0,y=0,z=0){const o=new THREE.Mesh(new THREE.SphereGeometry(r,28,20),typeof c==='object'?c:mat(c,.55));o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o}
function cone(parent,r,h,c,x=0,y=0,z=0){const o=new THREE.Mesh(new THREE.ConeGeometry(r,h,28),mat(c,.7));o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o}
function labelSprite(text,sub='',color='#24124d'){
 const c=document.createElement('canvas');c.width=1024;c.height=300;const g=c.getContext('2d');
 g.fillStyle='rgba(255,255,255,.94)';g.beginPath();g.roundRect(12,12,1000,276,42);g.fill();g.strokeStyle='#f59e0b';g.lineWidth=10;g.stroke();
 g.fillStyle=color;g.textAlign='center';g.font='bold 76px Georgia';g.fillText(text,512,sub?128:168);
 if(sub){g.font='600 48px Arial';g.fillStyle='#475569';g.fillText(sub,512,215)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true}));s.scale.set(6.4,1.88,1);return s;
}
function person(parent,x,z,shirt,pants,skin=0xf2c49b,hair=0x3b2416,dress=false){
 const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);
 if(dress){cone(g,.48,1.15,shirt,0,.72,0)}else{box(g,.28,.78,.3,pants,-.16,.42,0);box(g,.28,.78,.3,pants,.16,.42,0);box(g,.62,.78,.36,shirt,0,1.16,0)}
 const armL=box(g,.16,.72,.18,shirt,-.43,1.16,0),armR=box(g,.16,.72,.18,shirt,.43,1.16,0);
 armL.geometry.translate(0,-.28,0);armR.geometry.translate(0,-.28,0);armL.position.y=armR.position.y=1.42;
 sph(g,.34,skin,0,1.88,0);const cap=sph(g,.36,hair,0,2.02,-.04);cap.scale.set(1,.62,1);
 sph(g,.035,0x111827,-.11,1.9,.31);sph(g,.035,0x111827,.11,1.9,.31);
 box(g,.3,.12,.42,0x2f2118,-.16,.06,.04);box(g,.3,.12,.42,0x2f2118,.16,.06,.04);
 animated.push({obj:armL,fn:(t,i)=>armL.rotation.x=Math.sin(t*2+i)*.28});animated.push({obj:armR,fn:(t,i)=>armR.rotation.x=-Math.sin(t*2+i)*.28});
 return g;
}
function table(parent,x,z,w=2.6,d=1.2,c=0x7c4a2d){box(parent,w,.16,d,c,x,.92,z);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>box(parent,.14,.92,.14,0x5b3a24,x+a*(w/2-.18),.46,z+b*(d/2-.18)));colliders.push({x:parent.position.x+x,z:parent.position.z+z,r:Math.max(w,d)*.52})}
function plant(parent,x,z,s=1){cyl(parent,.34*s,.42*s,.55*s,0xb45309,x,.28*s,z);for(let i=0;i<7;i++){const l=sph(parent,.34*s,0x2f855a,x+Math.cos(i)*.28*s,(.95+Math.random()*.35)*s,z+Math.sin(i)*.28*s);l.scale.y=1.35}}
function books(parent,x,y,z,n=6){const cols=[0xdc2626,0x2563eb,0x16a34a,0xf59e0b,0x9333ea,0x0f766e];for(let i=0;i<n;i++)box(parent,.16,.62,.42,cols[i%cols.length],x+i*.19,y,z)}
function windowUnit(parent,x,y,z,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);box(g,1.7,2.3,.12,0xffffff,0,0,0);const glass=box(g,1.42,2.02,.06,new THREE.MeshStandardMaterial({color:0x9fd8ff,roughness:.12,metalness:.15,emissive:0x1d4ed8,emissiveIntensity:.18}),0,0,.05);box(g,.08,2.02,.09,0xffffff,0,0,.09);box(g,1.42,.08,.09,0xffffff,0,0,.09);return g}
function makeObject(kind,accent){
 const g=new THREE.Group();
 if(kind==='Alarm clock'){cyl(g,.48,.48,.22,accent,0,.55,0).rotation.x=Math.PI/2;cyl(g,.4,.4,.24,0xffffff,0,.55,.02).rotation.x=Math.PI/2;box(g,.06,.3,.05,0x111827,0,.65,.16);box(g,.24,.05,.05,0x111827,.1,.55,.16);sph(g,.14,0xf59e0b,-.38,1.02,0);sph(g,.14,0xf59e0b,.38,1.02,0)}
 else if(kind==='Shopping basket'){box(g,1.05,.62,.72,0xb45309,0,.42,0);box(g,1.15,.12,.82,0x92400e,0,.76,0);sph(g,.22,0xdc2626,-.25,.9,0);sph(g,.22,0xf59e0b,.18,.92,.1);sph(g,.2,0x16a34a,.32,.88,-.18);const h=new THREE.Mesh(new THREE.TorusGeometry(.48,.05,10,28,Math.PI),mat(0x78350f));h.position.y=.82;g.add(h)}
 else if(kind==='Old key'){const ring=new THREE.Mesh(new THREE.TorusGeometry(.34,.07,12,32),mat(0xf59e0b,.3,.75));ring.position.set(-.35,.55,0);g.add(ring);box(g,1.05,.13,.13,0xf59e0b,.28,.55,0,.3);box(g,.13,.38,.13,0xf59e0b,.72,.38,0,.3);box(g,.13,.28,.13,0xf59e0b,.48,.43,0,.3)}
 else if(kind==='Passport'){box(g,.78,1.05,.1,0x1e3a8a,0,.62,0);box(g,.62,.88,.03,0x2563eb,0,.62,.07);sph(g,.2,0xfbbf24,0,.72,.12)}
 else if(kind==='Train ticket'){box(g,1.25,.68,.06,0xffffff,0,.55,0);box(g,1.05,.16,.03,accent,0,.72,.05);box(g,.8,.08,.03,0x334155,0,.48,.05);box(g,.55,.08,.03,0x94a3b8,0,.32,.05)}
 else if(kind==='Diary'){box(g,.82,1.08,.16,0xdb2777,0,.62,0);box(g,.68,.92,.04,0xffffff,0,.62,.1);box(g,.5,.08,.03,0xdb2777,0,.78,.13);sph(g,.12,0xfbbf24,0,.48,.14)}
 else if(kind==='Suitcase'){box(g,1.25,.9,.42,0xea580c,0,.55,0);box(g,1.3,.14,.46,0x9a3412,0,.55,0);box(g,.14,.92,.46,0x7c2d12,-.35,.55,0);box(g,.14,.92,.46,0x7c2d12,.35,.55,0);const h=new THREE.Mesh(new THREE.TorusGeometry(.34,.05,10,24,Math.PI),mat(0x431407));h.position.y=1.02;g.add(h)}
 else if(kind==='Telephone'){box(g,1.05,.22,.72,0x312e81,0,.25,0);box(g,.82,.62,.08,0x111827,0,.72,-.18).rotation.x=-.25;box(g,.68,.46,.03,0x93c5fd,0,.73,-.12).rotation.x=-.25;cyl(g,.16,.16,.08,0xf59e0b,.34,.42,.22)}
 else{const cr=new THREE.Mesh(new THREE.OctahedronGeometry(.62),new THREE.MeshStandardMaterial({color:0xfbbf24,emissive:0xf59e0b,emissiveIntensity:.75,roughness:.15,metalness:.35}));cr.position.y=.85;cr.castShadow=true;g.add(cr);animated.push({obj:cr,fn:t=>{cr.rotation.y=t*1.4;cr.position.y=.85+Math.sin(t*2.4)*.12}})}
 g.traverse(o=>{if(o.isMesh){o.castShadow=true}});
 return g;
}

function addDoor(g,i,side){
 const x=side==='east'?ROOM_W/2-.18:-ROOM_W/2+.18;
 const frame=new THREE.Group();frame.position.set(x,0,0);frame.rotation.y=side==='east'?-Math.PI/2:Math.PI/2;g.add(frame);
 box(frame,2.5,4.4,.28,0x3b2a1e,0,2.2,-.08);
 const portalMat=new THREE.MeshStandardMaterial({color:0x7c3aed,emissive:0x7c3aed,emissiveIntensity:.55,roughness:.2,transparent:true,opacity:.9});
 const portal=box(frame,1.9,3.75,.14,portalMat,0,1.92,.08);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.25,.09,12,48),new THREE.MeshStandardMaterial({color:0xfbbf24,emissive:0xf59e0b,emissiveIntensity:.7,metalness:.5,roughness:.25}));
 ring.position.set(0,2.05,.22);frame.add(ring);animated.push({obj:ring,fn:t=>ring.rotation.z=t*.7});
 const lab=labelSprite(side==='east'?(i<8?`Room ${i+2}`:'Finish'):(i>0?`Room ${i}`:'Start'),side==='east'?(i<8?ROOMS[i+1].badge:'Time Master!'):'back');
 lab.position.set(0,4.85,.35);lab.scale.set(3.7,1.08,1);frame.add(lab);
 const d={room:i,side,portal,mat:portalMat,worldX:g.position.x+x,z:0};doors.push(d);return d;
}
function buildRoom(i){
 const R=ROOMS[i],g=new THREE.Group();g.position.x=i*GAP;scene.add(g);roomGroups.push(g);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(ROOM_W,ROOM_D),new THREE.MeshStandardMaterial({map:floorTex,color:R.floor,roughness:.82}));
 floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;g.add(floor);
 const wallMat=new THREE.MeshStandardMaterial({map:wallTex,color:R.wall,roughness:.9});
 box(g,ROOM_W,5.6,.35,wallMat,0,2.8,-ROOM_D/2);box(g,ROOM_W,1.05,.35,wallMat,0,.52,ROOM_D/2); // dollhouse south wall: camera can see in
 box(g,.35,5.6,ROOM_D,wallMat,-ROOM_W/2,2.8,0);box(g,.35,5.6,ROOM_D,wallMat,ROOM_W/2,2.8,0);
 box(g,ROOM_W,.28,.5,0x6b4a2f,0,5.45,-ROOM_D/2+.25);box(g,ROOM_W,.28,.5,0x6b4a2f,0,5.45,ROOM_D/2-.25);
 const rug=cyl(g,2.5,2.5,.05,R.accent,0,.035,0,48);rug.material.transparent=true;rug.material.opacity=.32;
 const title=labelSprite(`${i+1}. ${R.title}`,R.sub);title.position.set(0,4.65,-ROOM_D/2+.75);g.add(title);
 windowUnit(g,-6.8,3.15,-ROOM_D/2+.25);windowUnit(g,6.8,3.15,-ROOM_D/2+.25);
 // ceiling beams + lamps
 // open ceiling for clear school-browser view
 [-5,5].forEach(x=>{sph(g,.34,new THREE.MeshStandardMaterial({color:0xfff7cc,emissive:0xffd166,emissiveIntensity:1.4}),x,4.45,0);const p=new THREE.PointLight(0xffd9a0,18,13,1.8);p.position.set(x,4.3,0);g.add(p)});
 addDoor(g,i,'west');addDoor(g,i,'east');
 // theme props
 if(R.theme==='home'){
   box(g,3.4,.65,1.7,0xffffff,6.2,.48,-4.8);box(g,3.4,.28,1.7,0x60a5fa,6.2,.9,-4.8);box(g,.9,.25,1.1,0xffffff,4.9,1.08,-4.8);box(g,.25,1.7,1.7,0x7c4a2d,7.95,1.05,-4.8);
   table(g,-4.8,-4.6,3,1.4);books(g,-5.7,1.32,-4.7,5);cyl(g,.32,.38,.55,0xdc2626,-3.8,1.28,-4.5);
   const clock=cyl(g,1.05,1.05,.16,0xffffff,0,3.55,-7.15);clock.rotation.x=Math.PI/2;box(g,.09,.72,.06,0x111827,0,3.78,-6.98);box(g,.58,.08,.06,0x111827,.22,3.55,-6.98);
   box(g,3.6,2.2,.18,0x2563eb,-6.9,2.5,7.2);const cal=labelSprite('MON  TUE  WED','always · usually · often');cal.position.set(-6.9,2.55,6.95);cal.scale.set(3.3,.97,1);g.add(cal);
   person(g,-1.8,-3.2,0x2563eb,0x1e293b);person(g,2.2,3.8,0xdb2777,0x334155,0xe8b48c,0x20130c,true);plant(g,-8.6,5.8,1.1);
 }else if(R.theme==='market'){
   [-5.5,0,5.5].forEach((x,k)=>{table(g,x,-4.9,4.2,1.7,0x8a5a33);for(let j=0;j<12;j++)sph(g,.24,[0xdc2626,0xf59e0b,0x16a34a,0xfacc15][(j+k)%4],x-1.6+(j%6)*.62,1.22,-5.25+Math.floor(j/6)*.62);
     const awn=box(g,4.6,.14,2.3,[0x16a34a,0xdc2626,0xf59e0b][k],x,3.15,-4.9);awn.rotation.x=.22;box(g,.14,3.1,.14,0x5b3a24,x-2.1,1.55,-4);box(g,.14,3.1,.14,0x5b3a24,x+2.1,1.55,-4)});
   person(g,-4,-2.2,0x16a34a,0x334155);person(g,1.5,-2.6,0xf59e0b,0x7c2d12,0xc68642,0x111827,true);person(g,5.8,2.8,0x2563eb,0x1e293b,0xf2c49b,0x5b3a24);
   const s=labelSprite('NOW!','am / is / are + verb-ing');s.position.set(0,4.2,6.9);g.add(s);plant(g,-8.5,5.5);plant(g,8.5,5.5);
 }else if(R.theme==='museum'){
   [-6,0,6].forEach((x,k)=>{cyl(g,.75,.9,1.05,0xe7e5e4,x,.53,-4.8);if(k===1){box(g,1.5,1.9,.18,0x92400e,x,2.05,-4.8);box(g,1.2,1.55,.06,0xfde68a,x,2.05,-4.68)}else{const st=person(g,x,-4.8,0xa8a29e,0x78716c,0xd6d3d1,0x57534e);st.scale.set(.92,.92,.92)}});
   box(g,4.8,2.5,.18,0x78350f,-6.6,2.6,7.2);const s=labelSprite('YESTERDAY','went · saw · visited');s.position.set(-6.6,2.65,6.95);s.scale.set(4,1.17,1);g.add(s);
   table(g,4.8,4.4,3.4,1.4,0x6b4a2f);books(g,3.8,1.32,4.4,7);person(g,-2.5,2.8,0xb45309,0x292524);plant(g,8.6,-5.8,.9);
 }else if(R.theme==='gallery'){
   const map=box(g,6.4,3.1,.16,0x0ea5e9,0,2.85,-7.18);for(let j=0;j<14;j++)sph(g,.28,0x22c55e,-2.6+Math.random()*5.2,1.85+Math.random()*1.9,-7.02).scale.z=.25;
   [-7,-3.5,3.5,7].forEach((x,k)=>{box(g,2.2,2.7,.16,[0x7c3aed,0xdb2777,0x0284c7,0x16a34a][k],x,2.55,7.2);const s=labelSprite(['EVER','NEVER','ALREADY','YET'][k],'have / has + participle');s.position.set(x,2.6,6.95);s.scale.set(2.05,.6,1);g.add(s)});
   table(g,-5.4,3.8,3,1.3,0x475569);sph(g,.72,0x38bdf8,-5.4,1.85,3.8);person(g,2.8,2.6,0x7c3aed,0x1e293b,0xe8b48c,0x20130c,true);person(g,-1.8,-3,0x0f766e,0x334155);
 }else if(R.theme==='station'){
   box(g,7.6,2.7,.2,0x0f172a,0,3.25,-7.15);const s=labelSprite('DEPARTURES','09:15 Venice · 10:00 Lesson');s.position.set(0,3.3,-6.92);s.scale.set(6.7,1.96,1);g.add(s);
   [-5.5,5.5].forEach(x=>{box(g,3.6,.25,.8,0x7c4a2d,x,.75,3.8);box(g,3.6,.8,.18,0x7c4a2d,x,1.25,4.18);box(g,.18,.75,.7,0x334155,x-1.5,.38,3.8);box(g,.18,.75,.7,0x334155,x+1.5,.38,3.8)});
   const train=new THREE.Group();train.position.set(6.9,0,-3.4);g.add(train);box(train,2.2,2.5,6.5,0x2563eb,0,1.65,0);box(train,1.9,.9,.14,0xbfdbfe,0,2.15,3.32);[-2.2,0,2.2].forEach(z=>{box(train,.08,.8,1.15,0xbfdbfe,-1.13,2.05,z)});cyl(train,.42,.42,.25,0x111827,-.75,.42,2.4).rotation.z=Math.PI/2;cyl(train,.42,.42,.25,0x111827,.75,.42,2.4).rotation.z=Math.PI/2;
   person(g,-2.8,-2.6,0x0284c7,0x1e293b);person(g,1.8,2.6,0xdc2626,0x334155,0xc68642,0x111827,true);
 }else if(R.theme==='cafe'){
   [[-5,-3.8],[0,-4.4],[5,-3.8],[-3.5,3.8],[3.5,3.8]].forEach(([x,z],k)=>{cyl(g,1.05,1.05,.14,0xffffff,x,.98,z,36);cyl(g,.12,.18,.95,0x57534e,x,.48,z);cyl(g,.22,.16,.28,0xdb2777,x-.35,1.2,z);sph(g,.2,0xf59e0b,x+.35,1.18,z+.15);colliders.push({x:g.position.x+x,z,r:1.15})});
   box(g,6.8,2.2,.18,0x831843,0,3.05,7.2);const s=labelSprite('FRIDAY 5 PM','I’m meeting Anna');s.position.set(0,3.1,6.95);s.scale.set(5.6,1.64,1);g.add(s);
   person(g,-1.5,-2.2,0xdb2777,0x334155,0xf2c49b,0x3b2416,true);person(g,1.7,-2.2,0x2563eb,0x1e293b);plant(g,-8.5,-5.8,1.15);plant(g,8.5,-5.8,1.15);
 }else if(R.theme==='travel'){
   box(g,5.8,3.4,.18,0x0369a1,-4.8,2.75,-7.15);const s=labelSprite('JULY → MOUNTAINS','We are going to travel');s.position.set(-4.8,2.8,-6.9);s.scale.set(5.2,1.52,1);g.add(s);
   for(let j=0;j<6;j++){const cl=sph(g,.75,0x475569,3.2+j*.85,4.25+Math.sin(j)*.18,-5.7);cl.scale.set(1.35,.55,.8)}
   cone(g,1.8,3.4,0x64748b,6.8,1.7,-4.8);cone(g,.75,1.2,0xffffff,6.8,3.55,-4.8);cone(g,1.35,2.6,0x94a3b8,4.7,1.3,-5.3);
   table(g,-5.2,3.9,3.4,1.4,0x7c4a2d);books(g,-6.1,1.32,3.9,5);person(g,-1.8,2.8,0xea580c,0x1e293b);person(g,2.3,-2.4,0x0f766e,0x334155,0xe8b48c,0x20130c,true);plant(g,8.5,5.6,1.2);
 }else if(R.theme==='office'){
   table(g,0,-4.6,5.2,1.7,0x4c1d95);box(g,1.5,1,.08,0x111827,-1.4,1.65,-4.85);box(g,1.3,.8,.04,0x93c5fd,-1.4,1.65,-4.79);books(g,.7,1.32,-4.7,6);
   box(g,5.8,2.4,.18,0x581c87,-5.4,2.9,7.2);const s=labelSprite('I’LL HELP YOU','offer · promise · decision now');s.position.set(-5.4,2.95,6.95);s.scale.set(5.1,1.49,1);g.add(s);
   const ball=sph(g,.72,new THREE.MeshStandardMaterial({color:0xc4b5fd,transparent:true,opacity:.72,roughness:.08,emissive:0x7c3aed,emissiveIntensity:.35}),5.6,1.65,3.8);cyl(g,.55,.75,.8,0x312e81,5.6,.65,3.8);
   person(g,-2.2,-2.4,0x9333ea,0x1e293b,0xf2c49b,0x20130c,true);person(g,2.4,2.8,0x2563eb,0x334155);plant(g,8.5,-5.7,1.05);
 }else{
   const machine=new THREE.Group();machine.position.set(0,0,-4.7);g.add(machine);
   cyl(machine,2.15,2.45,.55,0x334155,0,.28,0,48);const ring=new THREE.Mesh(new THREE.TorusGeometry(1.75,.17,16,64),new THREE.MeshStandardMaterial({color:0xf59e0b,emissive:0xf59e0b,emissiveIntensity:.9,metalness:.55,roughness:.2}));
   ring.position.y=2.55;machine.add(ring);animated.push({obj:ring,fn:t=>{ring.rotation.z=t*.8;ring.rotation.x=Math.sin(t*.7)*.18}});
   const core=sph(machine,.72,new THREE.MeshStandardMaterial({color:0x93c5fd,emissive:0x2563eb,emissiveIntensity:1.2,transparent:true,opacity:.85}),0,2.55,0);
   animated.push({obj:core,fn:t=>core.scale.setScalar(1+Math.sin(t*3)*.08)});
   [-6.8,-3.4,3.4,6.8].forEach((x,k)=>{box(g,2.5,3,.18,[0x2563eb,0x16a34a,0xb45309,0x9333ea][k],x,2.6,7.2);const s=labelSprite(['PAST','NOW','RESULT','FUTURE'][k],'choose by meaning');s.position.set(x,2.65,6.95);s.scale.set(2.25,.66,1);g.add(s)});
   person(g,-3.2,-1.8,0xf59e0b,0x1e293b);person(g,3.2,-1.8,0x7c3aed,0x334155,0xe8b48c,0x20130c,true);
 }
 // draggable object + target
 const obj=makeObject(R.object,R.accent);obj.position.set(-5.8,0,-3.6);obj.userData={draggable:true,room:i,name:R.object};g.add(obj);
 obj.traverse(o=>{o.userData.dragRoot=obj});draggables.push(obj);
 const targetPos=new THREE.Vector3(5.9,0,-1.7);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.95,.09,12,48),new THREE.MeshStandardMaterial({color:R.accent,emissive:R.accent,emissiveIntensity:.95,roughness:.25}));
 ring.rotation.x=Math.PI/2;ring.position.copy(targetPos).y=.09;g.add(ring);
 const disc=cyl(g,.88,.88,.035,R.accent,targetPos.x,.025,targetPos.z,48);disc.material.transparent=true;disc.material.opacity=.28;
 animated.push({obj:ring,fn:t=>{const s=1+Math.sin(t*3+i)*.07;ring.scale.set(s,s,1)}});
 const ol=labelSprite(R.object,'drag me →');ol.position.set(-5.8,2.0,-3.6);ol.scale.set(2.7,.79,1);g.add(ol);
 targets.push({room:i,pos:new THREE.Vector3(g.position.x+targetPos.x,0,targetPos.z),ring});
 // reading sign
 const sign=labelSprite('📖 Read','click / Learn');sign.position.set(-7.6,2.35,-4.9);sign.scale.set(2.5,.73,1);sign.userData={readSign:true,room:i};g.add(sign);
 return g;
}
ROOMS.forEach((_,i)=>buildRoom(i));

const labelSprites=[];scene.traverse(o=>{if(o.isSprite){o.userData.baseScale=o.scale.clone();o.scale.multiplyScalar(.52);labelSprites.push(o)}});
function makePlayer(){
 const g=new THREE.Group();scene.add(g);
 box(g,.3,.82,.32,0x1e3a8a,-.17,.44,0);box(g,.3,.82,.32,0x1e3a8a,.17,.44,0);
 box(g,.68,.85,.4,0x7c3aed,0,1.22,0);box(g,.72,.16,.44,0xf59e0b,0,.86,0);
 const armL=box(g,.17,.76,.19,0x7c3aed,-.47,1.22,0),armR=box(g,.17,.76,.19,0x7c3aed,.47,1.22,0);
 armL.geometry.translate(0,-.3,0);armR.geometry.translate(0,-.3,0);armL.position.y=armR.position.y=1.52;
 sph(g,.36,0xf2c49b,0,1.98,0);const hair=sph(g,.38,0x2b1a10,0,2.14,-.04);hair.scale.set(1,.62,1);
 sph(g,.04,0x111827,-.12,2,.33);sph(g,.04,0x111827,.12,2,.33);
 box(g,.34,.13,.46,0x111827,-.17,.07,.05);box(g,.34,.13,.46,0x111827,.17,.07,.05);
 const scarf=new THREE.Mesh(new THREE.TorusGeometry(.3,.09,10,28),mat(0xf59e0b,.6));scarf.rotation.x=Math.PI/2;scarf.position.y=1.68;g.add(scarf);
 playerParts={armL,armR};return g;
}
player=makePlayer();player.scale.setScalar(1.28);

function toast(msg,ms=3200){const t=$('toast');t.textContent=msg;t.classList.remove('hidden');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.add('hidden'),ms);$('sr').textContent=msg}
function roomCenter(i){return i*GAP}
function setPlayerInRoom(i,side='west'){state.room=i;player.position.set(roomCenter(i)+(side==='west'?-7.6:7.6),0,0);state.playerPos.copy(player.position);state.angle=side==='west'?Math.PI/2:-Math.PI/2;player.rotation.y=state.angle;camYaw=.55;camPitch=.18;camera.position.set(player.position.x+Math.sin(camYaw)*Math.cos(camPitch)*camDist,1.55+Math.sin(camPitch)*camDist,player.position.z+Math.cos(camYaw)*Math.cos(camPitch)*camDist);camera.position.x=THREE.MathUtils.clamp(camera.position.x,roomCenter(i)-9.3,roomCenter(i)+9.3);camera.position.z=THREE.MathUtils.clamp(camera.position.z,-7,7);camera.lookAt(player.position.x,2.85,player.position.z);updateHUD();updatePanel()}
function isUnlocked(i){return i<=state.unlocked}
function completeRoom(i){
 if(state.objectDone.has(i)&&state.quizDone.has(i)&&!state.done.has(i)){
  state.done.add(i);state.unlocked=Math.max(state.unlocked,Math.min(8,i+1));
  toast(i<8?`🎉 Badge earned: ${ROOMS[i].badge}. Room ${i+2} is unlocked!`:'🏆 Time Master! You completed all grammar rooms!',5200);
 }
 updateHUD();updatePanel();updateDoors();
}
function updateDoors(){
 doors.forEach(d=>{
  const open=d.side==='west'?d.room>0:(d.room<8&&state.done.has(d.room));
  d.mat.color.set(open?0x22c55e:0x7c3aed);d.mat.emissive.set(open?0x16a34a:0x7c3aed);d.mat.opacity=open?.96:.72;
 });
}
function updateHUD(){
 const R=ROOMS[state.room];$('roomTitle').textContent=`Room ${state.room+1} of 9 · ${R.title}`;$('roomSub').textContent=R.sub;
 $('progress').textContent=`Badges ${state.done.size}/9`;
 $('gLabel').textContent=`Room ${state.room+1} of 9 · ${R.badge}`;
 const map=$('map');map.innerHTML='';
 ROOMS.forEach((r,i)=>{const b=document.createElement('button');b.textContent=state.done.has(i)?'✓':i+1;b.title=`Room ${i+1}: ${r.badge}`;b.className=(i===state.room?'current ':'')+(state.done.has(i)?'done ':'')+(!isUnlocked(i)?'locked':'');
  b.onclick=()=>{if(isUnlocked(i)){setPlayerInRoom(i);toast(`Room ${i+1}: ${r.title}`)}else toast(`🔒 Complete Room ${i} first.`)};map.appendChild(b)});
 const p=$('prompt');
 if(state.mode==='play'){p.classList.remove('hidden');p.textContent=state.done.has(state.room)?'Door open → walk through the green portal.':`Mission: ${ROOMS[state.room].mission}`}
}
function updatePanel(){
 const i=state.room,R=ROOMS[i];
 $('pEyebrow').textContent=`ROOM ${i+1} · ${R.badge.toUpperCase()}`;$('pTitle').textContent=R.title;
 $('pTimeline').innerHTML=`<span>past</span><span class="line"></span><span class="dot"></span><span>${R.timeline}</span><span class="line"></span><span>future</span>`;
 $('pRule').textContent=R.rule;$('pExamples').innerHTML=R.examples.map(e=>`<li>${e}</li>`).join('');
 $('pSignals').innerHTML=R.signals.map(s=>`<span>${s}</span>`).join('');$('pMistake').textContent=R.mistake;
 $('pMission').textContent=R.mission;
 $('pMissionState').textContent=`Object: ${state.objectDone.has(i)?'✓ done':'○ drag the '+R.object} · Quiz: ${state.quizDone.has(i)?'✓ done':'○ answer below'}`;
 $('pQuizQ').textContent=R.quiz.q;$('pFeedback').textContent=state.quizDone.has(i)?'✓ '+R.quiz.why:'';
 const opts=$('pQuizOpts');opts.innerHTML='';
 R.quiz.opts.forEach((o,k)=>{const b=document.createElement('button');b.textContent=o;if(state.quizDone.has(i)&&k===R.quiz.a)b.className='correct';
  b.onclick=()=>{if(k===R.quiz.a){state.quizDone.add(i);b.className='correct';$('pFeedback').textContent='✓ Correct! '+R.quiz.why;completeRoom(i)}else{b.className='wrong';$('pFeedback').textContent='Not yet. Hint: '+R.hint}};opts.appendChild(b)});
}
function openReader(i=state.room){const R=ROOMS[i];$('readerTitle').textContent=R.readTitle;$('readerBody').innerHTML=R.read.map(p=>`<p>${p}</p>`).join('')+`<p><strong>Rule:</strong> ${R.rule}</p>`;$('reader').classList.remove('hidden')}
function startPlay(guided=false){
 state.mode='play';state.guided=guided;state.paused=false;
 $('start').classList.add('hidden');$('path2d').classList.add('hidden');$('hud').classList.remove('hidden');$('joystick').classList.remove('hidden');
 $('guidedBar').classList.toggle('hidden',!guided);$('panel').classList.toggle('hidden',!guided);
 setPlayerInRoom(state.room);updateDoors();
 toast(guided?'Guided tour: read each room, solve the mission, then press Next.':'Explore freely with the joystick. Complete the mission to open the door.');
}
function goHome(){state.mode='start';state.guided=false;$('start').classList.remove('hidden');$('hud').classList.add('hidden');$('joystick').classList.add('hidden');$('guidedBar').classList.add('hidden');$('panel').classList.add('hidden');$('prompt').classList.add('hidden')}
$('btnExplore').onclick=()=>startPlay(false);
$('btnGuided').onclick=()=>startPlay(true);
$('btnHome').onclick=goHome;
$('btnPanel').onclick=()=>{$('panel').classList.toggle('hidden');updatePanel()};
$('panelClose').onclick=()=>$('panel').classList.add('hidden');
$('btnHint').onclick=()=>toast('💡 '+ROOMS[state.room].hint,5200);
$('pRead').onclick=()=>openReader();
$('readerClose').onclick=()=>$('reader').classList.add('hidden');
$('gPrev').onclick=()=>{if(state.room>0)setPlayerInRoom(state.room-1,'east')};
$('gNext').onclick=()=>{if(state.room<8){if(isUnlocked(state.room+1))setPlayerInRoom(state.room+1);else toast('🔒 Complete this room mission first: object + quiz.')}};
$('gPause').onclick=e=>{state.paused=!state.paused;e.target.textContent=state.paused?'Resume':'Pause'};
$('gExit').onclick=()=>{state.guided=false;$('guidedBar').classList.add('hidden');toast('Free exploration')};

// 2D path
function build2d(){
 const wrap=$('cards2d');wrap.innerHTML='';
 ROOMS.forEach((R,i)=>{
  const card=document.createElement('article');card.className='card2d';
  card.innerHTML=`<p class="eyebrow">ROOM ${i+1} · ${R.badge.toUpperCase()}</p><h3>${R.title}</h3><p><strong>${R.sub}</strong></p><p>${R.rule}</p><ul>${R.examples.map(e=>`<li>${e}</li>`).join('')}</ul><p>${R.signals.map(s=>`<span class="chips"><span>${s}</span></span>`).join(' ')}</p><p><strong>Watch out!</strong> ${R.mistake}</p><p><strong>Reading:</strong> ${R.read.join(' ')}</p><p><strong>Mission:</strong> ${R.mission}</p>`;
  const objBtn=document.createElement('button');objBtn.textContent=state.objectDone.has(i)?`✓ ${R.object} placed`:`Place the ${R.object}`;
  objBtn.onclick=()=>{state.objectDone.add(i);objBtn.textContent=`✓ ${R.object} placed`;completeRoom(i);build2d()};card.appendChild(objBtn);
  const q=document.createElement('p');q.innerHTML=`<strong>Quiz:</strong> ${R.quiz.q}`;card.appendChild(q);
  const opts=document.createElement('div');opts.className='quiz';
  R.quiz.opts.forEach((o,k)=>{const b=document.createElement('button');b.textContent=o;if(state.quizDone.has(i)&&k===R.quiz.a)b.className='correct';
   b.onclick=()=>{if(k===R.quiz.a){state.quizDone.add(i);completeRoom(i);build2d()}else{b.className='wrong';toast('Not yet. Hint: '+R.hint)}};opts.appendChild(b)});
  card.appendChild(opts);wrap.appendChild(card);
 });
}
function open2d(){build2d();$('path2d').classList.remove('hidden');$('start').classList.add('hidden')}
$('btn2d').onclick=open2d;
$('close2d').onclick=()=>{$('path2d').classList.add('hidden');if(state.mode==='start')$('start').classList.remove('hidden')};

// Joystick
const joy=$('joystick'),knob=$('joyKnob');let joyPointer=null;
function setJoy(dx,dy){const max=38,len=Math.hypot(dx,dy),cl=len>max?max/len:1;dx*=cl;dy*=cl;knob.style.transform=`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`;
 state.joy.x=dx/max;state.joy.y=dy/max;state.joy.mag=Math.min(1,Math.hypot(dx,dy)/max);if(state.joy.mag<.07){state.joy.x=state.joy.y=state.joy.mag=0}}
joy.addEventListener('pointerdown',e=>{joyPointer=e.pointerId;joy.setPointerCapture(e.pointerId);const r=$('joyBase').getBoundingClientRect();setJoy(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2));e.preventDefault();e.stopPropagation()});
joy.addEventListener('pointermove',e=>{if(e.pointerId!==joyPointer)return;const r=$('joyBase').getBoundingClientRect();setJoy(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2));e.preventDefault()});
const joyEnd=e=>{if(e.pointerId===joyPointer){joyPointer=null;setJoy(0,0)}};
joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key==='Escape'){$('reader').classList.add('hidden');$('panel').classList.add('hidden')}});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);

// Pointer: drag objects, read signs, orbit camera
const ray=new THREE.Raycaster(),pointer=new THREE.Vector2(),floorPlane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
let dragging=null,camDrag=null;
function pick(e){pointer.x=(e.clientX/innerWidth)*2-1;pointer.y=-(e.clientY/innerHeight)*2+1;ray.setFromCamera(pointer,camera);
 const hits=ray.intersectObjects([...draggables,...scene.children],true);
 for(const h of hits){let o=h.object;while(o){if(o.userData.draggable)return{type:'drag',obj:o};if(o.userData.readSign)return{type:'read',room:o.userData.room};o=o.parent}}
 return null}
canvas.addEventListener('pointerdown',e=>{if(state.mode!=='play')return;const hit=pick(e);
 if(hit?.type==='drag'&&hit.obj.userData.room===state.room){dragging=hit.obj;canvas.setPointerCapture(e.pointerId)}
 else if(hit?.type==='read'&&hit.room===state.room){openReader()}
 else{camDrag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)}});
canvas.addEventListener('pointermove',e=>{
 if(dragging){pointer.x=(e.clientX/innerWidth)*2-1;pointer.y=-(e.clientY/innerHeight)*2+1;ray.setFromCamera(pointer,camera);const p=new THREE.Vector3();
  if(ray.ray.intersectPlane(floorPlane,p)){const cx=roomCenter(state.room);dragging.position.x=THREE.MathUtils.clamp(p.x-cx,-8.8,8.8);dragging.position.z=THREE.MathUtils.clamp(p.z,-6.4,6.4);dragging.position.y=.25}}
 else if(camDrag&&e.pointerId===camDrag.id){camYaw-=(e.clientX-camDrag.x)*.006;camPitch=THREE.MathUtils.clamp(camPitch+(e.clientY-camDrag.y)*.004,.12,1.05);camDrag.x=e.clientX;camDrag.y=e.clientY}});
function endPointer(e){
 if(dragging){const i=dragging.userData.room,t=targets[i],wp=new THREE.Vector3();dragging.getWorldPosition(wp);
  if(Math.hypot(wp.x-t.pos.x,wp.z-t.pos.z)<1.55){dragging.position.set(t.pos.x-roomCenter(i),0,t.pos.z);state.objectDone.add(i);toast(`✓ ${ROOMS[i].object} placed! Now answer the quiz.`);completeRoom(i)}
  else{dragging.position.y=0;toast('Drag it to the glowing ring. Hint: '+ROOMS[i].hint)}
  dragging=null;updatePanel()}
 camDrag=null;
}
canvas.addEventListener('pointerup',endPointer);canvas.addEventListener('pointercancel',endPointer);
canvas.addEventListener('wheel',e=>{camDist=THREE.MathUtils.clamp(camDist+e.deltaY*.01,4.5,10)},{passive:true});

function tryDoors(){
 const cx=roomCenter(state.room),lx=player.position.x-cx;
 if(lx>8.55&&Math.abs(player.position.z)<1.35){
  if(state.room<8&&state.done.has(state.room)){setPlayerInRoom(state.room+1);toast(`Room ${state.room+1}: ${ROOMS[state.room].title} — ${ROOMS[state.room].badge}`)}
  else if(state.room===8){player.position.x=cx+8.4;toast('🏆 Time Master room complete!')}
  else{player.position.x=cx+8.4;toast('🔒 Locked. Complete the object mission and quiz first.')}
 }
 if(lx<-8.55&&Math.abs(player.position.z)<1.35){
  if(state.room>0){setPlayerInRoom(state.room-1,'east');toast(`Back to Room ${state.room+1}: ${ROOMS[state.room].title}`)}
  else player.position.x=cx-8.4;
 }
}
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
const clock=new THREE.Clock();let walkPhase=0,doorCooldown=0;
function animate(){
 requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
 animated.forEach((a,i)=>a.fn(t,i));
 labelSprites.forEach(sp=>{const wp=new THREE.Vector3();sp.getWorldPosition(wp);const roomOf=Math.round(wp.x/GAP);sp.visible=state.mode==='play'&&roomOf===state.room&&Math.hypot(wp.x-player.position.x,wp.z-player.position.z)<7.5;});
 let ix=state.joy.x,iz=state.joy.y,mag=state.joy.mag;
 if(keys.w||keys.a||keys.s||keys.d){ix=(keys.d?1:0)-(keys.a?1:0);iz=(keys.s?1:0)-(keys.w?1:0);const l=Math.hypot(ix,iz)||1;ix/=l;iz/=l;mag=1}
 state.moving=state.mode==='play'&&!state.paused&&mag>.05&&!dragging;
 if(state.moving){
  const sin=Math.sin(camYaw),cos=Math.cos(camYaw);
  // joystick up = away from camera
  const wx=(-iz)*-sin+ix*cos, wz=(-iz)*-cos+ix*-sin;
  const len=Math.hypot(wx,wz)||1,speed=5.4*mag;
  player.position.x+=wx/len*speed*dt;player.position.z+=wz/len*speed*dt;
  const targetAngle=Math.atan2(wx,wz);let diff=targetAngle-state.angle;while(diff>Math.PI)diff-=Math.PI*2;while(diff<-Math.PI)diff+=Math.PI*2;
  state.angle+=diff*Math.min(1,dt*10);player.rotation.y=state.angle;walkPhase+=dt*9*mag;
  const cx=roomCenter(state.room);
  player.position.x=THREE.MathUtils.clamp(player.position.x,cx-9.15,cx+9.15);
  player.position.z=THREE.MathUtils.clamp(player.position.z,-6.55,6.55);
    doorCooldown-=dt;if(doorCooldown<=0){tryDoors();doorCooldown=.45}
 }else walkPhase*=.9;
 player.position.y=Math.abs(Math.sin(walkPhase))*.07;
 playerParts.armL.rotation.x=Math.sin(walkPhase)*.65;playerParts.armR.rotation.x=-Math.sin(walkPhase)*.65;
 state.playerPos.copy(player.position);
 const target=new THREE.Vector3(player.position.x,2.85,player.position.z);
 const desired=new THREE.Vector3(
  player.position.x+Math.sin(camYaw)*Math.cos(camPitch)*camDist,
  1.55+Math.sin(camPitch)*camDist,
  player.position.z+Math.cos(camYaw)*Math.cos(camPitch)*camDist);
 // keep camera inside current room for a clear view
 const cx=roomCenter(state.room);
 desired.x=THREE.MathUtils.clamp(desired.x,cx-9.3,cx+9.3);desired.z=THREE.MathUtils.clamp(desired.z,-7,7);desired.y=THREE.MathUtils.clamp(desired.y,1.8,5.2);
 camera.position.lerp(desired,state.mode==='play'?.12:1);camera.lookAt(target);
 sun.position.set(player.position.x+8,14,6);sun.target.position.copy(player.position);
 renderer.render(scene,camera);
}
// initial view + deep links
setPlayerInRoom(0);player.position.set(-7.6,0,0);camera.position.set(-13,6,9);camera.lookAt(0,1.6,0);
const params=new URLSearchParams(location.search);
if(params.get('mode')==='2d')open2d();
else if(params.get('mode')==='guided')startPlay(true);
else if(params.get('mode')==='free'){const r=THREE.MathUtils.clamp(parseInt(params.get('room')||'1')-1,0,8);state.unlocked=Math.max(state.unlocked,r);state.room=r;startPlay(false)}
window.__game={state,ROOMS,setPlayerInRoom,startPlay,completeRoom,camera,draggables,targets,player:()=>({x:player.position.x,z:player.position.z,room:state.room,moving:state.moving})};
animate();
