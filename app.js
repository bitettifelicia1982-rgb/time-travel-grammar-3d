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

const ERAS=[
{icon:'🌅',title:'Morning Village',place:'Present Simple · routines every day',sky:0x9fd8ff,fog:0xcfeaff,sun:0xffe3a3,sunI:2.6,ground:0x77b255,path:0xcbb58d},
{icon:'🛒',title:'Busy Market — Now!',place:'Present Continuous · happening now',sky:0x8ed0ff,fog:0xd8f3dc,sun:0xfff3c4,sunI:2.8,ground:0x8fbf6f,path:0xb8a888},
{icon:'🏛️',title:'Ancient Rome',place:'Past Simple · finished yesterday',sky:0xf2b879,fog:0xe8c39a,sun:0xffb36b,sunI:2.35,ground:0xb59a68,path:0xd6c39a},
{icon:'🌉',title:'Bridge of Memories',place:'Present Perfect · past → result now',sky:0xa5b4fc,fog:0xdbeafe,sun:0xfff1c2,sunI:2.45,ground:0x6fa287,path:0x9db4c8},
{icon:'🚆',title:'Timetable Station',place:'Future timetable · Present Simple',sky:0x93c5fd,fog:0xdbeafe,sun:0xffffff,sunI:2.55,ground:0x7d8b7a,path:0x8b95a5},
{icon:'☕',title:'Café of Arrangements',place:'Present Continuous · fixed plans',sky:0xfbcfe8,fog:0xfde68a,sun:0xffdf9e,sunI:2.35,ground:0x86a860,path:0xc4a484},
{icon:'✈️',title:'Airport of Plans',place:'Be going to · plans & evidence',sky:0x7dd3fc,fog:0xcbd5e1,sun:0xfff7cc,sunI:2.65,ground:0x8aa06b,path:0x9aa3ad},
{icon:'🔮',title:'Future City of Promises',place:'Will · decisions, offers, promises',sky:0x312e81,fog:0x4c1d95,sun:0xc4b5fd,sunI:1.75,ground:0x334155,path:0x475569},
{icon:'🔭',title:'Time Observatory',place:'Finale · choose by meaning',sky:0x111936,fog:0x312e81,sun:0xbfdbfe,sunI:1.55,ground:0x273449,path:0x5b4a7a}
];
ROOMS.forEach((R,i)=>{R.icon=ERAS[i].icon;R.title=ERAS[i].title;R.sub=ERAS[i].place;R.era=ERAS[i]});

const state={mode:'start',room:0,unlocked:0,done:new Set(),readDone:new Set(),objectDone:new Set(),quizDone:new Set(),guided:false,paused:false,moving:false,joy:{x:0,y:0,mag:0},playerPos:new THREE.Vector3(),angle:0};
const canvas=$('scene'),renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.35));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;renderer.shadowMap.autoUpdate=true;
const scene=new THREE.Scene();scene.background=new THREE.Color(ERAS[0].sky);scene.fog=new THREE.Fog(0xcfeaff,30,86);
const camera=new THREE.PerspectiveCamera(55,1,.1,120);
const hemi=new THREE.HemisphereLight(0xfff4e0,0x334155,1.25);scene.add(hemi);const fill=new THREE.DirectionalLight(0xbfdbfe,.55);fill.position.set(-8,10,-8);scene.add(fill);
const sun=new THREE.DirectionalLight(0xfff2d5,2.4);sun.position.set(8,14,6);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.camera.left=-16;sun.shadow.camera.right=16;sun.shadow.camera.top=16;sun.shadow.camera.bottom=-16;sun.shadow.camera.near=1;sun.shadow.camera.far=45;sun.shadow.bias=-0.0004;sun.shadow.normalBias=.025;scene.add(sun.target);scene.add(sun);
const ROOM_W=20,ROOM_D=18,GAP=22;
const roomGroups=[],doors=[],draggables=[],targets=[],colliders=[],animated=[];
let player,playerParts={},camYaw=.55,camPitch=.18,camDist=6.4;
const keys={};

function canvasTexture(draw,w=512,h=512){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
const floorTex=canvasTexture((g,w,h)=>{g.fillStyle='#a98a68';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?'#b99a76':'#9a7a5c';g.fillRect(x*64+2,y*64+2,60,60);g.strokeStyle='rgba(60,40,20,.35)';g.strokeRect(x*64+2,y*64+2,60,60)}});
floorTex.repeat.set(5,4);
const wallTex=canvasTexture((g,w,h)=>{g.fillStyle='#e8dcc8';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(120,90,60,${Math.random()*.08})`;g.fillRect(Math.random()*w,Math.random()*h,3,3)}g.fillStyle='rgba(255,255,255,.35)';for(let x=0;x<w;x+=64)g.fillRect(x,0,2,h)});
wallTex.repeat.set(4,1.4);
// --- Realism pass: procedural PBR-style surfaces (colour + bump from same canvas) ---
function grain(g,w,h,n,alpha){for(let i=0;i<n;i++){g.fillStyle=`rgba(${40+Math.random()*80|0},${30+Math.random()*60|0},20,${Math.random()*alpha})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}}
const woodTex=canvasTexture((g,w,h)=>{g.fillStyle='#8a5a33';g.fillRect(0,0,w,h);for(let y=0;y<6;y++){g.fillStyle=['#96653a','#7d4f2b','#a06a3d'][y%3];g.fillRect(0,y*86,w,82);for(let i=0;i<46;i++){g.strokeStyle=`rgba(60,35,15,${.12+Math.random()*.25})`;g.beginPath();const yy=y*86+Math.random()*82;g.moveTo(0,yy);g.bezierCurveTo(w*.3,yy+Math.sin(i)*5,w*.7,yy-Math.sin(i)*5,w,yy);g.stroke()}g.fillStyle='rgba(40,22,8,.65)';g.fillRect(0,y*86+82,w,4)}grain(g,w,h,500,.12)});
woodTex.repeat.set(4,3);
const stoneTex=canvasTexture((g,w,h)=>{g.fillStyle='#9aa0a3';g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const v=145+((x*37+y*53)%45);g.fillStyle=`rgb(${v},${v+4},${v+2})`;g.fillRect(x*128+3,y*128+3,122,122);g.strokeStyle='rgba(70,75,78,.8)';g.lineWidth=5;g.strokeRect(x*128+3,y*128+3,122,122)}grain(g,w,h,2600,.18)});
stoneTex.repeat.set(5,4);
const tileTex=canvasTexture((g,w,h)=>{g.fillStyle='#d9e4e6';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?'#cfe0e4':'#eef4f2';g.fillRect(x*64+2,y*64+2,60,60);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x*64+6,y*64+6,52,10)}grain(g,w,h,700,.07)});
tileTex.repeat.set(6,5);
const marbleTex=canvasTexture((g,w,h)=>{g.fillStyle='#ece9e2';g.fillRect(0,0,w,h);for(let i=0;i<34;i++){g.strokeStyle=`rgba(120,125,135,${.15+Math.random()*.3})`;g.lineWidth=1+Math.random()*2.5;g.beginPath();let x=Math.random()*w,y=0;g.moveTo(x,y);while(y<h){x+=(Math.random()-.5)*70;y+=34;g.lineTo(x,y)}g.stroke()}grain(g,w,h,500,.06)});
marbleTex.repeat.set(4,3);
const paperTex=canvasTexture((g,w,h)=>{g.fillStyle='#e9dcc3';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=64){g.fillStyle='rgba(176,141,87,.20)';g.fillRect(x,0,30,h);for(let y=24;y<h;y+=64){g.save();g.translate(x+15,y);g.rotate(Math.PI/4);g.fillStyle='rgba(146,104,52,.35)';g.fillRect(-7,-7,14,14);g.restore()}}grain(g,w,h,900,.08)});
paperTex.repeat.set(5,1.6);
const brickTex=canvasTexture((g,w,h)=>{g.fillStyle='#cbb9a0';g.fillRect(0,0,w,h);for(let y=0;y<10;y++)for(let x=-1;x<5;x++){const off=y%2?64:0,v=118+((x*29+y*41)%38);g.fillStyle=`rgb(${v+38},${v-8},${v-38})`;g.fillRect(x*128+off+3,y*52+3,122,46);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x*128+off+6,y*52+6,116,7)}grain(g,w,h,1800,.16)});
brickTex.repeat.set(4,1.8);
const fabricTex=canvasTexture((g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let i=0;i<w;i+=4){g.fillStyle=i%8?'rgba(0,0,0,.10)':'rgba(255,255,255,.16)';g.fillRect(i,0,2,h);g.fillRect(0,i,w,2)}});
fabricTex.repeat.set(3,3);
const skyTex=canvasTexture((g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7dd3fc');gr.addColorStop(.62,'#dbeafe');gr.addColorStop(1,'#fef3c7');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,244,190,.95)';g.beginPath();g.arc(390,105,48,0,7);g.fill();g.fillStyle='rgba(255,255,255,.88)';[[110,105,72],[300,150,58],[440,210,64]].forEach(([x,y,r])=>{g.beginPath();g.ellipse(x,y,r,r*.34,0,0,7);g.fill()});g.fillStyle='rgba(71,85,105,.55)';[0,80,180,300,410].forEach((x,i)=>g.fillRect(x,355-(i%3)*42,86,170));g.fillStyle='rgba(34,197,94,.5)';g.fillRect(0,470,w,42)});
skyTex.wrapS=skyTex.wrapT=THREE.ClampToEdgeWrapping;
const FLOOR_TEX={home:woodTex,market:stoneTex,museum:marbleTex,gallery:woodTex,station:tileTex,cafe:woodTex,travel:stoneTex,office:woodTex,control:marbleTex};
const WALL_TEX={home:paperTex,market:brickTex,museum:paperTex,gallery:wallTex,station:tileTex,cafe:paperTex,travel:brickTex,office:wallTex,control:wallTex};
function pbr(map,color,rough=.78,bump=.035){return new THREE.MeshStandardMaterial({map,bumpMap:map,bumpScale:bump,color,roughness:rough,metalness:0})}
const woodMat=pbr(woodTex,0xb98a5e,.62,.025),darkWoodMat=pbr(woodTex,0x7a5230,.58,.03),marbleMat=pbr(marbleTex,0xffffff,.28,.012),brassMat=new THREE.MeshStandardMaterial({color:0xc9973f,roughness:.28,metalness:.85}),ironMat=new THREE.MeshStandardMaterial({color:0x3a3f46,roughness:.42,metalness:.72});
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
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=(Math.sin(x*3.1+z)*.45);parent.add(g);
 const cloth=new THREE.MeshStandardMaterial({map:fabricTex,color:shirt,roughness:.88});
 const trouser=new THREE.MeshStandardMaterial({map:fabricTex,color:pants,roughness:.92});
 const skinMat=new THREE.MeshStandardMaterial({color:skin,roughness:.58});
 const hairMat=new THREE.MeshStandardMaterial({color:hair,roughness:.82});
 // legs, shoes, torso with shoulders and clothing detail
 if(dress){
   const skirt=cone(g,.52,1.18,cloth,0,.68,0);skirt.scale.z=.82;
   const hem=new THREE.Mesh(new THREE.TorusGeometry(.5,.045,10,36),brassMat);hem.rotation.x=Math.PI/2;hem.position.y=.14;hem.scale.y=.82;g.add(hem);
   cyl(g,.25,.34,.62,cloth,0,1.34,0,24);box(g,.54,.1,.38,brassMat,0,1.08,0);
   box(g,.24,.1,.4,0x2b1c12,-.15,.05,.05);box(g,.24,.1,.4,0x2b1c12,.15,.05,.05);
 }else{
   [-.16,.16].forEach(dx=>{const leg=cyl(g,.13,.16,.82,trouser,dx,.45,0,18);box(g,.26,.11,.44,0x2b1c12,dx,.055,.06);box(g,.27,.045,.3,0xffffff,dx,.13,.02)});
   const torso=cyl(g,.31,.38,.82,cloth,0,1.24,0,24);torso.scale.z=.72;
   box(g,.5,.12,.4,0x2b1c12,0,.88,0);box(g,.16,.09,.04,brassMat,0,.88,.22);
   box(g,.08,.62,.035,0xffffff,0,1.28,.245);[-.12,.08,.28].forEach(dy=>sph(g,.032,brassMat,0,1.28+dy,.27));
 }
 const shoulders=sph(g,.36,cloth,0,1.58,0);shoulders.scale.set(1.18,.52,.72);
 function arm(side){
   const a=new THREE.Group();a.position.set(side*.43,1.55,0);a.rotation.z=side*.13;g.add(a);
   const upper=cyl(a,.095,.11,.62,cloth,0,-.3,0,16);const hand=sph(a,.105,skinMat,0,-.68,.02);hand.scale.set(.82,1.15,.9);
   cyl(a,.115,.115,.09,0xffffff,0,-.58,0,16);return a;
 }
 const armL=arm(-1),armR=arm(1);
 cyl(g,.11,.13,.24,skinMat,0,1.72,0,18);
 const head=sph(g,.335,skinMat,0,1.98,0);head.scale.set(.92,1.08,.96);
 sph(g,.055,skinMat,0,1.96,.325).scale.set(.75,1.25,.75); // nose
 sph(g,.038,0x111827,-.115,2.04,.295);sph(g,.038,0x111827,.115,2.04,.295);
 box(g,.13,.025,.025,hairMat,-.115,2.14,.31);box(g,.13,.025,.025,hairMat,.115,2.14,.31);
 const mouth=new THREE.Mesh(new THREE.TorusGeometry(.075,.014,8,20,Math.PI),new THREE.MeshStandardMaterial({color:0x9a4a3a,roughness:.6}));mouth.position.set(0,1.84,.315);mouth.rotation.z=Math.PI;g.add(mouth);
 sph(g,.07,skinMat,-.325,1.98,0);sph(g,.07,skinMat,.325,1.98,0);
 const cap=sph(g,.355,hairMat,0,2.13,-.055);cap.scale.set(.98,.68,1);
 if(dress){sph(g,.17,hairMat,0,2.28,-.24);const tail=cyl(g,.09,.14,.62,hairMat,0,1.86,-.31,16);tail.rotation.x=.12;sph(g,.045,brassMat,-.34,1.86,.05);sph(g,.045,brassMat,.34,1.86,.05)}
 else if(Math.sin(x*7+z)>0){box(g,.58,.16,.12,hairMat,0,2.18,.22)}
 animated.push({obj:armL,fn:(t,i)=>armL.rotation.x=Math.sin(t*1.7+i)*.16});
 animated.push({obj:armR,fn:(t,i)=>armR.rotation.x=-Math.sin(t*1.7+i)*.16});
 animated.push({obj:g,fn:(t,i)=>{g.position.y=Math.sin(t*1.4+i*1.7)*.018}});
 return g;
}
function table(parent,x,z,w=2.6,d=1.2,c=0x7c4a2d){box(parent,w,.16,d,woodMat,x,.92,z);box(parent,w-.25,.12,d-.22,darkWoodMat,x,.8,z);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>box(parent,.14,.92,.14,0x5b3a24,x+a*(w/2-.18),.46,z+b*(d/2-.18)));colliders.push({x:parent.position.x+x,z:parent.position.z+z,r:Math.max(w,d)*.52})}
function plant(parent,x,z,s=1){
 const pot=cyl(parent,.34*s,.44*s,.58*s,new THREE.MeshStandardMaterial({map:brickTex,color:0xb96a44,roughness:.85,bumpMap:brickTex,bumpScale:.02}),x,.3*s,z,24);
 cyl(parent,.38*s,.38*s,.09*s,0x4a2f1d,x,.6*s,z,24);
 for(let i=0;i<13;i++){const a=i/13*Math.PI*2,leaf=cone(parent,.13*s,.78*s,i%3?0x2f855a:0x3f9d63,x+Math.cos(a)*.24*s,(1.02+((i*37)%5)*.11)*s,z+Math.sin(a)*.24*s);leaf.rotation.set(Math.sin(a)*.55,0,Math.cos(a)*.55)}
}
function books(parent,x,y,z,n=6){const cols=[0x8f2d2d,0x274c77,0x2d6a4f,0xb7791f,0x6d28d9,0x0f766e];for(let i=0;i<n;i++){const h=.52+((i*29)%4)*.07,b=box(parent,.15,h,.4,new THREE.MeshStandardMaterial({map:fabricTex,color:cols[i%cols.length],roughness:.85}),x+i*.18,y+h/2-.3,z);box(parent,.155,.045,.405,brassMat,x+i*.18,y+h/2-.08,z)}}
function chair(parent,x,z,ry=0,c=0x7c4a2d){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;parent.add(g);box(g,.72,.1,.68,woodMat,0,.52,0);box(g,.72,.85,.1,darkWoodMat,0,1.02,-.31);box(g,.58,.1,.06,c,0,1.18,-.25);[[-.29,-.26],[.29,-.26],[-.29,.26],[.29,.26]].forEach(([a,b])=>cyl(g,.045,.055,.52,darkWoodMat,a,.26,b,12));return g}
function shelf(parent,x,z,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;parent.add(g);box(g,2.5,3,.14,darkWoodMat,0,1.5,-.28);[-1.18,1.18].forEach(a=>box(g,.14,3,.58,darkWoodMat,a,1.5,0));[.25,1.05,1.85,2.65].forEach(y=>box(g,2.45,.11,.58,woodMat,0,y,0));books(g,-.95,.88,.02,7);books(g,-.2,1.68,.02,5);plant(g,.78,2.62,.55);sph(g,.28,0xd6c7a8,-.72,2.25,.02);return g}
function floorLamp(parent,x,z,warm=0xffd9a0){cyl(parent,.3,.36,.08,ironMat,x,.04,z,24);cyl(parent,.035,.035,1.75,brassMat,x,.92,z,12);const shade=cone(parent,.48,.62,new THREE.MeshStandardMaterial({map:fabricTex,color:0xfff1cf,roughness:.9,emissive:0xffc978,emissiveIntensity:.38,side:THREE.DoubleSide}),x,1.98,z);const bulb=sph(parent,.13,new THREE.MeshStandardMaterial({color:0xfff7cc,emissive:0xffd166,emissiveIntensity:2}),x,1.86,z);return shade} // emissive shade; one real pendant light per room keeps school GPUs fast
function picture(parent,x,y,z,w,h,c,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);box(g,w+.18,h+.18,.1,darkWoodMat,0,0,0);box(g,w,h,.05,new THREE.MeshStandardMaterial({map:skyTex,color:c,roughness:.65}),0,0,.06);box(g,w+.24,.07,.13,brassMat,0,h/2+.08,.02);return g}
function windowUnit(parent,x,y,z,ry=0){
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 const view=new THREE.Mesh(new THREE.PlaneGeometry(1.55,2.15),new THREE.MeshBasicMaterial({map:skyTex}));view.position.z=-.035;g.add(view);
 box(g,1.78,.16,.16,0xf8f4ea,0,1.18,0);box(g,1.78,.16,.16,0xf8f4ea,0,-1.18,0);box(g,.16,2.42,.16,0xf8f4ea,-.82,0,0);box(g,.16,2.42,.16,0xf8f4ea,.82,0,0);box(g,1.52,2.16,.07,new THREE.MeshStandardMaterial({color:0xbfe3ff,roughness:.08,metalness:.12,transparent:true,opacity:.28,emissive:0x93c5fd,emissiveIntensity:.12}),0,0,.055);
 box(g,.075,2.16,.1,0xf8f4ea,0,0,.1);box(g,1.52,.075,.1,0xf8f4ea,0,0,.1);box(g,1.95,.14,.34,marbleMat,0,-1.28,.1);
 const curtainMat=new THREE.MeshStandardMaterial({map:fabricTex,color:0x8b3a4a,roughness:.95,side:THREE.DoubleSide});
 [-.78,.78].forEach(dx=>{for(let i=0;i<5;i++){const fold=cyl(g,.075,.1,2.35,curtainMat,dx+(i-2)*.055,0,.18,10);fold.scale.z=.55}});
 cyl(g,.035,.035,2.15,brassMat,0,1.34,.2,12).rotation.z=Math.PI/2;sph(g,.075,brassMat,-1.1,1.34,.2);sph(g,.075,brassMat,1.1,1.34,.2);
 const shaft=new THREE.Mesh(new THREE.PlaneGeometry(1.45,4.6),new THREE.MeshBasicMaterial({color:0xfff2bd,transparent:true,opacity:.10,side:THREE.DoubleSide,depthWrite:false}));
 shaft.position.set(0,-1.15,1.65);shaft.rotation.x=-1.05;g.add(shaft);
 return g;
}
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
 // fine recognisable details on puzzle objects
 if(kind==='Alarm clock'){for(let i=0;i<12;i++){const a=i*Math.PI/6;box(g,.035,.09,.03,0x334155,Math.sin(a)*.31,.55+Math.cos(a)*.31,.16)}cyl(g,.035,.05,.28,ironMat,-.3,.08,0,10).rotation.z=.35;cyl(g,.035,.05,.28,ironMat,.3,.08,0,10).rotation.z=-.35;sph(g,.07,0xdc2626,0,.55,.18)}
 else if(kind==='Shopping basket'){for(let i=0;i<6;i++)box(g,.07,.58,.75,darkWoodMat,-.45+i*.18,.42,0);for(let i=0;i<4;i++)box(g,1.08,.07,.07,darkWoodMat,0,.25+i*.16,.37);[[-.25,.9,0],[.18,.92,.1],[.32,.88,-.18]].forEach(([a,b,c])=>{cyl(g,.025,.035,.18,0x4a2f1d,a,b+.18,c,8);cone(g,.09,.22,0x2f855a,a+.08,b+.2,c)})}
 else if(kind==='Old key'){sph(g,.11,new THREE.MeshStandardMaterial({color:0x7c3aed,emissive:0x7c3aed,emissiveIntensity:.45,roughness:.15}),-.35,.55,.09);cyl(g,.1,.1,.16,brassMat,.05,.55,0,16).rotation.z=Math.PI/2}
 else if(kind==='Passport'){box(g,.7,.96,.035,0xf8f4ea,.04,.62,-.045);for(let i=0;i<4;i++)box(g,.42,.035,.02,0x93c5fd,0,.38+i*.13,.12);const ring=new THREE.Mesh(new THREE.TorusGeometry(.17,.025,8,28),brassMat);ring.position.set(0,.76,.14);g.add(ring)}
 else if(kind==='Train ticket'){for(let i=0;i<7;i++)sph(g,.025,0x94a3b8,-.48+i*.16,.55,.045);box(g,.08,.62,.025,0xf59e0b,.52,.55,.045)}
 else if(kind==='Diary'){for(let i=0;i<7;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.07,.018,8,18),ironMat);r.position.set(-.43,.28+i*.13,.08);r.rotation.y=Math.PI/2;g.add(r)}box(g,.09,.72,.025,0xdc2626,.28,.42,.14)}
 else if(kind==='Suitcase'){[-.42,.42].forEach(a=>{const wheel=cyl(g,.13,.13,.09,0x111827,a,.02,.16,20);wheel.rotation.x=Math.PI/2});box(g,.34,.22,.03,0xffffff,.34,.72,.24);box(g,.24,.05,.035,0x2563eb,.34,.72,.26);[-.52,.52].forEach(a=>box(g,.12,.18,.48,brassMat,a,.92,0))}
 else if(kind==='Telephone'){for(let r=0;r<3;r++)for(let c=0;c<3;c++)cyl(g,.045,.045,.035,0xe2e8f0,-.18+c*.18,.39,-.08+r*.17,12);box(g,.72,.09,.12,0x1e1b4b,0,.48,.3)}
 else{cyl(g,.48,.62,.22,marbleMat,0,.12,0,36);const ring=new THREE.Mesh(new THREE.TorusGeometry(.58,.045,10,40),brassMat);ring.rotation.x=Math.PI/2;ring.position.y=.28;g.add(ring);for(let i=0;i<6;i++)sph(g,.055,new THREE.MeshStandardMaterial({color:0xbfdbfe,emissive:0x60a5fa,emissiveIntensity:1.4}),Math.cos(i)*.58,.42,Math.sin(i)*.58)}
 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 return g;
}

function addDoor(g,i,side){
 const x=side==='east'?ROOM_W/2+.55:-ROOM_W/2-.55;
 const frame=new THREE.Group();frame.position.set(x,0,0);g.add(frame);
 const accent=side==='east'&&i<8?ERAS[i+1].sky:ROOMS[i].accent;
 [-2.05,2.05].forEach(z=>{cyl(frame,.23,.32,5.5,marbleMat,0,2.75,z,20);box(frame,1.05,.42,1.05,marbleMat,0,.21,z);box(frame,1.0,.34,1.0,brassMat,0,5.55,z)});
 const arch=new THREE.Mesh(new THREE.TorusGeometry(2.08,.2,14,48,Math.PI),new THREE.MeshStandardMaterial({color:accent,emissive:accent,emissiveIntensity:.38,roughness:.28,metalness:.35}));
 arch.position.y=5.45;arch.rotation.y=Math.PI/2;arch.castShadow=true;frame.add(arch);
 const portalMat=new THREE.MeshBasicMaterial({color:accent,transparent:true,opacity:.30,side:THREE.DoubleSide,depthWrite:false});
 const portal=new THREE.Mesh(new THREE.CircleGeometry(2.02,48),portalMat);
 portal.position.y=3.15;portal.rotation.y=Math.PI/2;portal.scale.y=1.42;frame.add(portal);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2.03,.075,12,64),new THREE.MeshStandardMaterial({color:0xfbbf24,emissive:0xf59e0b,emissiveIntensity:.95,metalness:.55,roughness:.2}));
 ring.position.y=3.15;ring.rotation.y=Math.PI/2;ring.scale.y=1.42;frame.add(ring);
 animated.push({obj:ring,fn:t=>{ring.rotation.x=t*.55;portalMat.opacity=.24+Math.sin(t*2.6+i)*.09}});
 for(let k=0;k<22;k++){const a=k/22*Math.PI*2,p=sph(frame,.055,new THREE.MeshBasicMaterial({color:0xfff7cc}),0,3.15+Math.sin(a)*2.85,Math.cos(a)*2.03);animated.push({obj:p,fn:t=>{const aa=a+t*.75;p.position.y=3.15+Math.sin(aa)*2.85;p.position.z=Math.cos(aa)*2.03}})}
 const lab=labelSprite(side==='east'?(i<8?ERAS[i+1].icon+' '+ERAS[i+1].title:'Finish'):(i>0?ERAS[i-1].icon+' back':'Start'),side==='east'&&i<8?ROOMS[i+1].badge:'');
 lab.position.set(0,6.55,0);lab.scale.set(3.7,1.08,1);lab.userData={labelKind:'door',room:i,side};frame.add(lab);
 const d={room:i,side,portal,mat:portalMat,worldX:g.position.x+x,z:0};doors.push(d);return d;
}
function addRealism(g,i,R){
 const trim=0xf3ead8;
 // skirting, crown moulding, wall panels and columns: architecture instead of flat boxes
 box(g,ROOM_W,.34,.12,trim,0,.17,-ROOM_D/2+.24);box(g,ROOM_W,.3,.12,trim,0,5.22,-ROOM_D/2+.24);
 [-8.8,-4.4,0,4.4,8.8].forEach(x=>{box(g,.22,4.55,.1,trim,x,2.72,-ROOM_D/2+.23);box(g,.38,.28,.16,brassMat,x,4.92,-ROOM_D/2+.25)});
 [-ROOM_W/2+.24,ROOM_W/2-.24].forEach(x=>{box(g,.12,.34,ROOM_D,trim,x,.17,0);box(g,.12,.3,ROOM_D,trim,x,5.22,0)});
 // patterned rug border + centre medallion
 const rugMat=new THREE.MeshStandardMaterial({map:fabricTex,color:R.accent,roughness:.96,transparent:true,opacity:.5});
 const rug=box(g,7.6,.045,4.9,rugMat,0,.045,.4);box(g,7.9,.035,.18,brassMat,0,.055,-2.02);box(g,7.9,.035,.18,brassMat,0,.055,2.82);box(g,.18,.035,4.9,brassMat,-3.88,.055,.4);box(g,.18,.035,4.9,brassMat,3.88,.055,.4);
 const med=cyl(g,.72,.72,.055,brassMat,0,.07,.4,40);med.material=new THREE.MeshStandardMaterial({color:R.accent,roughness:.8,transparent:true,opacity:.55});
 box(g,ROOM_W,.18,ROOM_D,pbr(paperTex,0xf3ead8,.92,.02),0,5.74,0); // real ceiling; camera stays below it
 // ceiling beams and pendant lamps with shades/cords
 [-5.8,0,5.8].forEach(x=>box(g,.34,.34,ROOM_D-1,darkWoodMat,x,5.48,0));
 [-5,5].forEach(x=>{cyl(g,.025,.025,.85,ironMat,x,5.02,0,10);cone(g,.55,.62,new THREE.MeshStandardMaterial({color:0x2f3b4c,roughness:.45,metalness:.35,side:THREE.DoubleSide}),x,4.48,0)});
 // framed pictures, shelf, chairs, lamp and plants in every room (placed at edges, movement stays easy)
 picture(g,-3.4,3.25,-ROOM_D/2+.34,1.55,1.05,0xffffff);picture(g,3.4,3.25,-ROOM_D/2+.34,1.55,1.05,0xffe4c7);
 shelf(g,-8.55,-1.9,Math.PI/2);floorLamp(g,8.55,5.9,i%2?0xbfdbfe:0xffd9a0);
 chair(g,-7.9,4.9,.7);chair(g,7.9,-5.1,-2.2);plant(g,-8.7,-6.1,1.05);plant(g,8.7,1.8,.9);
 // theme-specific everyday detail
 if(R.theme==='home'){box(g,2.7,1.05,1.05,new THREE.MeshStandardMaterial({map:fabricTex,color:0x7a9e7e,roughness:.95}),-6.6,.62,5.6);box(g,2.7,.75,.24,new THREE.MeshStandardMaterial({map:fabricTex,color:0x688a6d,roughness:.95}),-6.6,1.28,6.05);[-.75,0,.75].forEach(a=>box(g,.62,.48,.18,0xf3d9a4,-6.6+a,1.08,5.55));floorLamp(g,-8.5,4.3)}
 else if(R.theme==='market'){[-7.6,-2.6,2.6,7.6].forEach((x,k)=>{box(g,1.05,.72,.78,woodMat,x,.36,5.7);for(let j=0;j<7;j++)sph(g,.2,[0xdc2626,0xf59e0b,0x84cc16,0xfacc15][(j+k)%4],x-.32+(j%3)*.32,.86,5.48+Math.floor(j/3)*.34)});cyl(g,.5,.42,.9,ironMat,8.4,.45,-.8,20)}
 else if(R.theme==='museum'){[-7.5,7.5].forEach(x=>{cyl(g,.42,.52,3.7,marbleMat,x,1.85,-6.2,24);box(g,1.05,.28,1.05,marbleMat,x,3.82,-6.2);box(g,1.05,.28,1.05,marbleMat,x,.14,-6.2)});box(g,5.8,.08,1.15,new THREE.MeshStandardMaterial({color:0x7f1d1d,roughness:.95}),0,.06,-4.7)}
 else if(R.theme==='gallery'){[-6.5,0,6.5].forEach(x=>{box(g,2.1,.16,.75,marbleMat,x,.72,5.9);sph(g,.42,0xd6c7a8,x,1.28,5.9).scale.y=1.25});floorLamp(g,-8.5,4.2,0xbfdbfe)}
 else if(R.theme==='station'){for(let j=0;j<9;j++)box(g,.72,.09,2.2,darkWoodMat,-7.2+j*1.8,.06,-.9);[-.55,.55].forEach(dz=>box(g,15.5,.09,.12,ironMat,0,.16,-.9+dz));cyl(g,.62,.62,.14,0xffffff,-7.6,4.15,-7.05).rotation.x=Math.PI/2;box(g,.07,.45,.05,0x111827,-7.6,4.32,-6.94)}
 else if(R.theme==='cafe'){box(g,6.4,1.05,1.05,darkWoodMat,0,.55,6.35);box(g,6.6,.14,1.2,marbleMat,0,1.14,6.35);for(let j=0;j<6;j++){cyl(g,.16,.12,.3,0xffffff,-2.5+j,1.36,6.25,16);sph(g,.13,0x6f4e37,-2.5+j,1.53,6.25)}shelf(g,8.55,.8,-Math.PI/2)}
 else if(R.theme==='travel'){[-7.8,-6.7,7.2].forEach((x,k)=>{box(g,1.05,.78,.42,[0x2563eb,0x16a34a,0x9333ea][k],x,.48,5.8);box(g,1.08,.12,.45,darkWoodMat,x,.72,5.8)});picture(g,6.7,3.2,-7.12,2.2,1.35,0xffffff)}
 else if(R.theme==='office'){box(g,3.2,2.05,.14,0xffffff,5.9,2.85,7.18);for(let j=0;j<5;j++)box(g,2.45,.07,.04,[0x2563eb,0xdb2777,0x16a34a,0xf59e0b,0x7c3aed][j],5.9,3.45-j*.32,7.08);chair(g,-2.6,-3.4,2.7);chair(g,2.6,-3.4,-2.7)}
 else{for(let j=0;j<26;j++){const a=j/26*Math.PI*2;sph(g,.055,new THREE.MeshStandardMaterial({color:0xbfdbfe,emissive:0x60a5fa,emissiveIntensity:1.5}),Math.cos(a)*3.1,2.55+Math.sin(a*3)*.55,-4.7+Math.sin(a)*1.15)}floorLamp(g,-8.5,4.2,0xbfdbfe);floorLamp(g,8.5,4.2,0xffd9a0)}
}

function tree(g,x,z,s=1,leaf=0x2f855a,trunk=0x6b4226){
 cyl(g,.16*s,.24*s,1.7*s,pbr(woodTex,trunk,.9,.04),x,.85*s,z,14);
 [[0,2.35,0,1.05],[-.55,1.95,.15,.72],[.55,2.0,-.1,.78],[0,2.85,-.15,.72]].forEach(([dx,y,dz,r])=>{
  const c=sph(g,r*s,new THREE.MeshStandardMaterial({map:fabricTex,color:leaf,roughness:.96,bumpMap:fabricTex,bumpScale:.06}),x+dx*s,y*s,z+dz*s);c.scale.y=.82});
}
function house(g,x,z,w=4.6,h=3.2,wall=0xf3d9b8,roof=0xb45309,ry=0){
 const q=new THREE.Group();q.position.set(x,0,z);q.rotation.y=ry;g.add(q);
 box(q,w,h,3.4,pbr(paperTex,wall,.9,.03),0,h/2,0);
 const r=cone(q,w*.72,1.55,roof,0,h+.72,0);r.rotation.y=Math.PI/4;r.scale.set(1.18,1,.78);
 box(q,.82,1.65,.12,darkWoodMat,0,.83,1.76);sph(q,.07,brassMat,.28,.85,1.86);
 [-w*.29,w*.29].forEach(dx=>{box(q,.82,.92,.1,0xffffff,dx,1.85,1.76);box(q,.64,.74,.05,new THREE.MeshStandardMaterial({color:0x9fd8ff,emissive:0x7dd3fc,emissiveIntensity:.35,roughness:.15}),dx,1.85,1.83);box(q,.08,.74,.06,0xffffff,dx,1.85,1.87)});
 box(q,.55,1.15,.55,brickTex,w*.3,h+1.05,-.55);
 return q;
}
function lampPost(g,x,z,warm=true){
 cyl(g,.07,.1,3.1,ironMat,x,1.55,z,14);cyl(g,.3,.38,.18,ironMat,x,.09,z,18);
 sph(g,.27,new THREE.MeshStandardMaterial({color:0xfff7cc,emissive:warm?0xffc978:0x93c5fd,emissiveIntensity:1.8,roughness:.2}),x,3.28,z);
 cone(g,.48,.42,ironMat,x,3.62,z);
}
function cloud(g,x,y,z,s=1,dark=false){
 const q=new THREE.Group();q.position.set(x,y,z);g.add(q);const m=new THREE.MeshStandardMaterial({color:dark?0x475569:0xffffff,roughness:1,transparent:true,opacity:dark?.94:.9});
 [[0,0,0,1],[-.85,-.08,.1,.68],[.85,-.05,-.08,.74],[.25,.28,0,.66]].forEach(([dx,dy,dz,r])=>{const o=sph(q,r*s,m,dx*s,dy*s,dz*s);o.scale.y=.48;o.castShadow=false});
 animated.push({obj:q,fn:t=>{q.position.x=x+Math.sin(t*.12+x)*.7}});return q;
}
function column(g,x,z,h=4.6,broken=false){
 box(g,1.05,.34,1.05,marbleMat,x,.17,z);cyl(g,.36,.44,broken?h*.55:h,pbr(marbleTex,0xe8dcc3,.55,.025),x,(broken?h*.55:h)/2+.3,z,24);
 if(!broken)box(g,1.0,.34,1.0,marbleMat,x,h+.48,z);
}
function addEraLandscape(g,i,R){
 const E=R.era;
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(GAP+8,42),new THREE.MeshStandardMaterial({map:fabricTex,color:E.ground,roughness:1,bumpMap:fabricTex,bumpScale:.05}));
 ground.rotation.x=-Math.PI/2;ground.position.y=-.035;ground.receiveShadow=true;g.add(ground);
 // one continuous timeline road through every era
 const road=new THREE.Mesh(new THREE.PlaneGeometry(GAP+3,4.7),pbr(stoneTex,E.path,.82,.045));
 road.rotation.x=-Math.PI/2;road.position.y=.012;road.receiveShadow=true;g.add(road);
 [-2.48,2.48].forEach(z=>box(g,GAP+3,.13,.18,brassMat,0,.07,z));
 for(let x=-10;x<=10;x+=2.5){box(g,.09,.035,4.35,0xffffff,x,.045,0).material.transparent=true}
 // distant hills / skyline silhouettes
 [-13,-6,2,10].forEach((x,k)=>{const hill=cone(g,5.2+(k%2)*1.4,4.2+(k%3),new THREE.Color(E.ground).multiplyScalar(.72),x,1.7,-17-k);hill.scale.z=.55;hill.castShadow=false});
 cloud(g,-6.5,8.6,-11,1.25,i===6);cloud(g,5.5,9.4,-12,1.55,i===6);cloud(g,.5,10.2,-14,1.15,i===7||i===8);
 // roadside nature + lights, varied by era
 const leaf=[0x3f9d63,0x2f855a,0x8a7a3a,0x4c956c,0x5b8c5a,0x7fb069,0x52796f,0x355070,0x2d6a4f][i];
 [-8.7,-3.8,3.8,8.7].forEach((x,k)=>{tree(g,x,-7.6,.92+(k%2)*.22,leaf);lampPost(g,x+(k%2?1.1:-1.1),k%2?-3.25:3.25,i<7)});
 for(let k=0;k<28;k++){const x=-10+((k*37)%20),z=(k%2?1:-1)*(3.4+((k*29)%45)/10);sph(g,.09,[0xffffff,0xfbbf24,0xdb2777,0x93c5fd][k%4],x,.18,z)}
 // era architecture / unmistakable set dressing
 if(i===0){
  house(g,-6.7,-8.6,5,3.5,0xfff1cf,0xb45309);house(g,6.8,-8.8,4.6,3.1,0xfde68a,0x92400e);
  const tower=new THREE.Group();tower.position.set(0,0,-9.4);g.add(tower);box(tower,2.2,7.2,2.2,pbr(brickTex,0xd9b48f,.9,.04),0,3.6,0);cone(tower,1.85,1.7,0x7c2d12,0,8.05,0).rotation.y=Math.PI/4;
  const face=cyl(tower,.82,.82,.14,0xffffff,0,5.65,1.16,36);face.rotation.x=Math.PI/2;box(tower,.08,.58,.06,0x111827,0,5.88,1.27);box(tower,.46,.07,.06,0x111827,.18,5.65,1.27);
  box(g,4.8,2.4,.28,0x2563eb,7.4,1.2,6.7); // school sign wall
 }else if(i===1){
  [-7,0,7].forEach((x,k)=>{house(g,x,-9.2,5.2,3.6,[0xfde68a,0xfbcfe8,0xbfdbfe][k],[0x16a34a,0xdc2626,0xf59e0b][k])});
  for(let k=0;k<18;k++){const drop=cyl(g,.012,.012,.55,new THREE.MeshBasicMaterial({color:0xbfdbfe,transparent:true,opacity:.55}),-8+k,4.8-(k%4)*.55,4.9,6);drop.rotation.z=.18;animated.push({obj:drop,fn:t=>{drop.position.y=4.9-((t*2.2+k*.37)%3.8)}})}
  person(g,-2.4,4.9,0xdc2626,0x1e293b);person(g,3.1,4.7,0x16a34a,0x334155,0xc68642,0x111827,true);
 }else if(i===2){
  [-8,-5.2,-2.4,2.4,5.2,8].forEach((x,k)=>column(g,x,-8.7,4.8,k===1||k===4));
  box(g,17,.55,1.15,marbleMat,0,5.45,-8.7);box(g,17,.38,.9,pbr(brickTex,0xc7a27a,.9,.04),0,5.9,-8.7);
  [-6.8,6.8].forEach(x=>{cyl(g,.34,.48,1.15,ironMat,x,.58,5.7,18);const flame=cone(g,.34,1.05,0xf97316,x,1.62,5.7);flame.material=new THREE.MeshStandardMaterial({color:0xf97316,emissive:0xea580c,emissiveIntensity:1.7,transparent:true,opacity:.9});animated.push({obj:flame,fn:t=>{flame.scale.set(1+Math.sin(t*7+x)*.12,1+Math.sin(t*9+x)*.16,1)}})});
  person(g,-3.4,4.8,0xf8f4ea,0xb45309,0xc68642,0x20130c,true);person(g,3.6,4.9,0x991b1b,0x57534e);
 }else if(i===3){
  // arched bridge over a blue river strip + memory photo frames
  const river=box(g,GAP+4,.06,5.4,new THREE.MeshStandardMaterial({color:0x38bdf8,roughness:.12,metalness:.15,emissive:0x0284c7,emissiveIntensity:.22}),0,.025,7.8);
  for(let k=0;k<7;k++){const x=-7.5+k*2.5;box(g,2.35,.28,2.5,marbleMat,x,1.05-Math.abs(k-3)*.16,5.2);cyl(g,.11,.13,1.25,brassMat,x,1.72-Math.abs(k-3)*.16,4.15,12)}
  [-6.8,-2.3,2.3,6.8].forEach((x,k)=>{picture(g,x,3.25,-8.7,2.35,1.65,[0xffffff,0xffe4c7,0xdbeafe,0xdcfce7][k]);const cup=cyl(g,.28,.18,.55,brassMat,x,1.15,6.55,20);sph(g,.12,brassMat,x-.34,1.35,6.55);sph(g,.12,brassMat,x+.34,1.35,6.55)});
 }else if(i===4){
  box(g,18,4.9,.55,pbr(brickTex,0xb8c4d4,.85,.04),0,2.45,-9.2);
  const roof=box(g,18.6,.28,4.8,new THREE.MeshStandardMaterial({color:0x334155,roughness:.45,metalness:.35,transparent:true,opacity:.88}),0,5.35,-7.4);roof.rotation.x=.18;
  [-7.5,-2.5,2.5,7.5].forEach(x=>cyl(g,.16,.2,5.1,ironMat,x,2.55,-5.7,16));
  box(g,17,.16,.16,ironMat,0,.18,6.25);box(g,17,.16,.16,ironMat,0,.18,7.35);
 }else if(i===5){
  house(g,-6.9,-8.8,5.2,3.7,0xfff1f2,0x9d174d);house(g,6.9,-8.8,5.2,3.7,0xfef3c7,0x92400e);
  const cal=new THREE.Group();cal.position.set(0,0,-8.7);g.add(cal);box(cal,4.8,3.8,.28,0xffffff,0,2.35,0);box(cal,4.8,.72,.32,0xdb2777,0,3.9,0);
  for(let r=0;r<4;r++)for(let c=0;c<6;c++)box(cal,.55,.48,.06,(r===1&&c===4)?0xdb2777:0xe2e8f0,-1.75+c*.7,3.05-r*.68,.18);
  [-5.8,5.8].forEach(x=>{cyl(g,.08,.08,2.7,ironMat,x,1.35,5.8,12);cone(g,1.45,.72,0xdb2777,x,3.05,5.8)});
 }else if(i===6){
  box(g,18,5.2,.6,new THREE.MeshStandardMaterial({color:0xbae6fd,roughness:.16,metalness:.25,transparent:true,opacity:.72}),0,2.6,-9.3);
  [-7,-2.4,2.4,7].forEach(x=>box(g,.28,5.2,.7,ironMat,x,2.6,-9.25));
  const plane=new THREE.Group();plane.position.set(4.8,4.7,-6.4);plane.rotation.y=-.45;g.add(plane);
  const body=cyl(plane,.55,.62,5.8,0xf8fafc,0,0,0,24);body.rotation.z=Math.PI/2;sph(plane,.58,0xf8fafc,2.9,0,0);
  const wing=box(plane,1.15,.12,4.8,0x0284c7,-.25,-.18,0);wing.rotation.x=.08;box(plane,.9,.95,.12,0xea580c,-2.85,.55,0);
  for(let k=0;k<6;k++)sph(plane,.13,0x0ea5e9,1.7-k*.62,.22,.58);
  animated.push({obj:plane,fn:t=>{plane.position.y=4.7+Math.sin(t*.9)*.18;plane.rotation.z=Math.sin(t*.7)*.035}});
 }else if(i===7){
  [-8,-5,-1.8,1.8,5,8].forEach((x,k)=>{const h=5.5+(k%3)*2.1;box(g,2.5,h,2.2,new THREE.MeshStandardMaterial({color:0x1e293b,roughness:.35,metalness:.45,emissive:0x312e81,emissiveIntensity:.18}),x,h/2,-10.2);
   for(let r=0;r<5;r++)for(let c=0;c<3;c++)if((r+c+k)%2===0)box(g,.34,.42,.06,new THREE.MeshBasicMaterial({color:0xfde68a}),x-.65+c*.65,1.2+r*1.05,-9.05)});
  const moon=sph(g,.85,new THREE.MeshBasicMaterial({color:0xfef9c3}),7.8,8.6,-13);moon.castShadow=false;
  for(let k=0;k<42;k++)sph(g,.045,new THREE.MeshBasicMaterial({color:0xffffff}),-10+((k*53)%20),6.4+((k*29)%38)/10,-13.5).castShadow=false;
 }else{
  const dome=sph(g,4.4,new THREE.MeshStandardMaterial({color:0x334155,roughness:.28,metalness:.55,transparent:true,opacity:.92}),0,4.15,-9.3);dome.scale.y=.62;
  cyl(g,3.4,3.8,3.4,pbr(stoneTex,0x475569,.65,.03),0,1.7,-9.3,36);
  const scope=cyl(g,.34,.48,4.6,brassMat,2.4,5.7,-8.4,24);scope.rotation.z=-.72;scope.rotation.x=.18;
  [-7.8,-4.2,4.2,7.8].forEach((x,k)=>{const mini=new THREE.Mesh(new THREE.TorusGeometry(1.05,.09,10,40),new THREE.MeshStandardMaterial({color:[0x2563eb,0x16a34a,0xb45309,0x9333ea][k],emissive:[0x2563eb,0x16a34a,0xb45309,0x9333ea][k],emissiveIntensity:.75}));mini.position.set(x,2.35,-7.6);g.add(mini);animated.push({obj:mini,fn:t=>mini.rotation.z=t*(.45+k*.12)})});
  for(let k=0;k<55;k++)sph(g,.05,new THREE.MeshBasicMaterial({color:0xffffff}),-11+((k*47)%22),5.8+((k*31)%45)/10,-13.8).castShadow=false;
 }
}
function buildRoom(i){
 const R=ROOMS[i],g=new THREE.Group();g.position.x=i*GAP;scene.add(g);roomGroups.push(g);
 addEraLandscape(g,i,R);
 const title=labelSprite(`${R.icon} ${R.title}`,R.sub);title.position.set(0,6.9,-7.8);title.userData={labelKind:'title',room:i};g.add(title);
 const p=new THREE.PointLight(i%2?0xcfe4ff:0xffd9a0,15,17,1.8);p.position.set(0,4.6,1.5);g.add(p);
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
 const ol=labelSprite('🎯 '+R.object,'drag me → glowing ring');ol.position.set(-5.8,2.0,-3.6);ol.scale.set(2.7,.79,1);ol.userData={labelKind:'object',room:i};g.add(ol);obj.userData.label=ol;
 targets.push({room:i,pos:new THREE.Vector3(g.position.x+targetPos.x,0,targetPos.z),ring});
 // reading sign
 const sign=labelSprite('📖 Read','click / Learn');sign.position.set(-7.6,2.35,-4.9);sign.scale.set(2.5,.73,1);sign.userData={readSign:true,room:i,labelKind:'read'};g.add(sign);
 return g;
}
ROOMS.forEach((_,i)=>buildRoom(i));

const labelSprites=[];scene.traverse(o=>{if(o.isSprite){o.userData.baseScale=o.scale.clone();o.scale.multiplyScalar(.52);labelSprites.push(o)}});
function makePlayer(){
 const g=new THREE.Group();scene.add(g);
 [-.17,.17].forEach(dx=>{cyl(g,.14,.17,.82,new THREE.MeshStandardMaterial({map:fabricTex,color:0x1e3a8a,roughness:.92}),dx,.44,0,18)});
 const pTorso=cyl(g,.33,.4,.85,new THREE.MeshStandardMaterial({map:fabricTex,color:0x7c3aed,roughness:.88}),0,1.24,0,24);pTorso.scale.z=.72;box(g,.62,.14,.42,0xf59e0b,0,.86,0);box(g,.08,.6,.035,0xffffff,0,1.3,.26);
 const armL=cyl(g,.1,.12,.76,new THREE.MeshStandardMaterial({map:fabricTex,color:0x7c3aed,roughness:.88}),-.47,1.22,0,16),armR=cyl(g,.1,.12,.76,new THREE.MeshStandardMaterial({map:fabricTex,color:0x7c3aed,roughness:.88}),.47,1.22,0,16);
 armL.geometry.translate(0,-.3,0);armR.geometry.translate(0,-.3,0);armL.position.y=armR.position.y=1.52;
 sph(g,.36,0xf2c49b,0,1.98,0);const hair=sph(g,.38,0x2b1a10,0,2.14,-.04);hair.scale.set(1,.62,1);
 sph(g,.04,0x111827,-.12,2,.33);sph(g,.04,0x111827,.12,2,.33);
 box(g,.34,.13,.46,0x111827,-.17,.07,.05);box(g,.34,.13,.46,0x111827,.17,.07,.05);
 box(g,.52,.62,.22,new THREE.MeshStandardMaterial({map:fabricTex,color:0xea580c,roughness:.9}),0,1.22,-.32);box(g,.4,.34,.06,0xf59e0b,0,1.18,-.45);
 sph(g,.04,0x111827,-.12,2.02,.34);sph(g,.04,0x111827,.12,2.02,.34);sph(g,.045,0xe8b48c,0,1.97,.35);box(g,.13,.025,.025,0x2b1a10,-.12,2.13,.33);box(g,.13,.025,.025,0x2b1a10,.12,2.13,.33);
 const smile=new THREE.Mesh(new THREE.TorusGeometry(.062,.011,8,20,Math.PI),mat(0x9a4a3a,.6));smile.position.set(0,1.86,.35);smile.rotation.z=Math.PI;g.add(smile);
 sph(g,.18,0x2b1a10,0,2.34,-.22);
 const scarf=new THREE.Mesh(new THREE.TorusGeometry(.3,.09,10,28),mat(0xf59e0b,.6));scarf.rotation.x=Math.PI/2;scarf.position.y=1.68;g.add(scarf);
 playerParts={armL,armR};return g;
}
player=makePlayer();player.scale.setScalar(1.28);
// One unmistakable beacon always marks the current objective (object, then door).
const beacon=new THREE.Group();scene.add(beacon);
const beaconBeam=new THREE.Mesh(new THREE.CylinderGeometry(.34,.62,5.4,24,1,true),new THREE.MeshBasicMaterial({color:0xffd166,transparent:true,opacity:.34,side:THREE.DoubleSide,depthWrite:false}));
beaconBeam.position.y=2.7;beacon.add(beaconBeam);
const beaconArrow=cone(beacon,.34,.78,0xffb703,0,2.65,0);beaconArrow.rotation.x=Math.PI;
beaconArrow.material=new THREE.MeshStandardMaterial({color:0xffb703,emissive:0xf59e0b,emissiveIntensity:1.15,roughness:.25});
const beaconRing=new THREE.Mesh(new THREE.TorusGeometry(1.05,.09,12,48),new THREE.MeshStandardMaterial({color:0xffb703,emissive:0xf59e0b,emissiveIntensity:1.2,roughness:.25}));
beaconRing.rotation.x=Math.PI/2;beaconRing.position.y=.12;beacon.add(beaconRing);
const beaconLight=new THREE.PointLight(0xffd166,18,9,1.8);beaconLight.position.y=2.2;beacon.add(beaconLight);

function currentStep(i=state.room){
 if(state.done.has(i))return 'next';
 if(!state.readDone.has(i)&&!state.objectDone.has(i)&&!state.quizDone.has(i))return 'rule';
 if(!state.objectDone.has(i))return 'object';
 if(!state.quizDone.has(i))return 'question';
 return 'next';
}
function objectName(i=state.room){return ROOMS[i].object.toLowerCase()}
function setStepUI(id,done,current){
 const el=$(id);el.classList.toggle('done',done);el.classList.toggle('current',current&&!done);
 el.querySelector('.step-num').textContent=done?'✓':id==='stepRule'?'1':id==='stepObject'?'2':'3';
}
function showBigAction(text,fn){
 const b=$('bigAction');if(!text){b.classList.add('hidden');b.onclick=null;return}
 b.textContent=text;b.classList.remove('hidden');b.onclick=fn;
}
function updateMissionUI(){
 const i=state.room,R=ROOMS[i],step=currentStep(i);
 const read=state.readDone.has(i)||state.objectDone.has(i)||state.quizDone.has(i);
 setStepUI('stepRule',read,step==='rule');
 setStepUI('stepObject',state.objectDone.has(i),step==='object');
 setStepUI('stepQuestion',state.quizDone.has(i),step==='question');
 $('btnRule').className='action-main '+(read?'done':step==='rule'?'current':'');
 $('btnRule').textContent=read?'📖 Rule ✓':'📖 Rule';
 $('btnObject').className='action-main '+(state.objectDone.has(i)?'done':step==='object'?'current':'');
 $('btnObject').textContent=state.objectDone.has(i)?'🎯 Object ✓':'🎯 Object';
 $('btnQuestion').className='action-main question '+(state.quizDone.has(i)?'done':step==='question'?'current':'');
 $('btnQuestion').textContent=state.quizDone.has(i)?'❓ Question ✓':'❓ Question';
 $('btnPrevRoom').disabled=i===0;
 $('btnNextRoom').disabled=!(i<8&&isUnlocked(i+1));
 $('btnNextRoom').textContent=i<8?`Next era →`:'Finish ✓';
 $('pNextRoom').classList.toggle('hidden',!state.done.has(i));
 $('pNextRoom').textContent=i<8?'Walk to next era →':'Finish ✓ Time Master!';
 const prompt=$('prompt');
 if(state.mode==='play'){
  prompt.classList.remove('hidden');
  prompt.textContent=
   step==='rule'?'👉 Step 1: tap 📖 Rule':
   step==='object'?`👉 Step 2: go to the glowing ${objectName(i)} and drag it to the ring`:
   step==='question'?'👉 Step 3: tap ❓ Question':
   i<8?'🎉 Room complete! Tap “Walk to next era →”':'🏆 All rooms complete!';
 }
 if(state.mode!=='play')showBigAction(null);
 else if(step==='question'&&$('panel').classList.contains('hidden'))showBigAction('❓ Now answer the question',()=>openQuestion());
 else if(step==='next'&&i<8)showBigAction('Walk to next era →',()=>goNextRoom());
 else showBigAction(null);
 updateBeaconAndLabels();
}
function updateBeaconAndLabels(){
 const i=state.room,step=currentStep(i);
 let pos=null;
 if(state.mode==='play'&&step==='object'){
  const wp=new THREE.Vector3();draggables[i].getWorldPosition(wp);pos=wp;
 }else if(state.mode==='play'&&step==='next'&&i<8){
  pos=new THREE.Vector3(roomCenter(i)+ROOM_W/2-.2,0,0);
 }
 beacon.visible=!!pos;
 if(pos)beacon.position.set(pos.x,0,pos.z);
 labelSprites.forEach(sp=>{
  const kind=sp.userData.labelKind;
  if(!kind){sp.visible=false;return} // remove decorative/extra labels
  if(sp.userData.room!==i){sp.visible=false;return}
  sp.visible=
   (kind==='object'&&step==='object')||
   (kind==='door'&&sp.userData.side==='east'&&step==='next');
 });
}
function openPanelSection(sectionId){
 updatePanel();$('panel').classList.remove('hidden');showBigAction(null);
 requestAnimationFrame(()=>{const el=$(sectionId);el.scrollIntoView({block:'start',behavior:'smooth'})});setTimeout(()=>{const el=$(sectionId);el.scrollIntoView({block:'start'})},80);
}
function openRule(){state.readDone.add(state.room);openPanelSection('ruleSection');updateMissionUI()}
function openQuestion(){openPanelSection('questionSection');updateMissionUI()}
function goToObject(){
 const i=state.room;
 if(state.objectDone.has(i)){openQuestion();return}
 state.readDone.add(i);$('panel').classList.add('hidden');
 // Wide, centred view: BOTH the glowing object (left) and its ring (right) are visible.
 player.position.set(roomCenter(i),0,3.1);state.playerPos.copy(player.position);
 state.angle=Math.PI;player.rotation.y=state.angle;
 camYaw=0;camPitch=.46;camDist=11.5;
 camera.position.set(roomCenter(i),6.2,10.8);camera.lookAt(roomCenter(i),1.4,-2.2);
 updateMissionUI();
 toast(`🎯 Drag the glowing ${objectName(i)} to the glowing ring.`,4200);
}
function changeRoom(i,side='west'){
 if(i<0||i>8)return;
 const fade=$('roomFade');fade.classList.remove('hidden');
 requestAnimationFrame(()=>fade.classList.add('show'));
 setTimeout(()=>{
  setPlayerInRoom(i,side);$('panel').classList.add('hidden');updateMissionUI();
  toast(`Era ${i+1} of 9 · ${ROOMS[i].badge}. Step 1: tap 📖 Rule.`,4200);
  fade.classList.remove('show');setTimeout(()=>fade.classList.add('hidden'),320);
 },300);
}
function goNextRoom(){
 const i=state.room;
 if(i>=8){toast('🏆 Time Master! You completed all grammar rooms!');return}
 if(!isUnlocked(i+1)){toast('🔒 First finish this room: 🎯 Object + ❓ Question.');return}
 changeRoom(i+1,'west');
}
function goPrevRoom(){if(state.room>0)changeRoom(state.room-1,'east')}
function toast(msg,ms=3200){const t=$('toast');t.textContent=msg;t.classList.remove('hidden');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.add('hidden'),ms);$('sr').textContent=msg}

const targetSky=new THREE.Color(ERAS[0].sky),targetFog=new THREE.Color(ERAS[0].fog),targetSun=new THREE.Color(ERAS[0].sun);
let eraTitleTimer=null;
function applyEraAtmosphere(i,showTitle=false){
 const E=ERAS[i];targetSky.set(E.sky);targetFog.set(E.fog);targetSun.set(E.sun);sun.intensity=E.sunI;scene.background.copy(targetSky);scene.fog.color.copy(targetFog);sun.color.copy(targetSun);
 hemi.intensity=i>=7?.72:1.18;
 if(showTitle&&state.mode==='play'){
  $('eraIcon').textContent=E.icon;$('eraName').textContent=E.title;$('eraSub').textContent=E.place;
  const el=$('eraTitle');el.classList.remove('hidden');requestAnimationFrame(()=>el.classList.add('show'));
  clearTimeout(eraTitleTimer);eraTitleTimer=setTimeout(()=>{el.classList.remove('show');setTimeout(()=>el.classList.add('hidden'),480)},2600);
 }
}
function roomCenter(i){return i*GAP}
function setPlayerInRoom(i,side='west'){state.room=i;applyEraAtmosphere(i,state.mode==='play');player.position.set(roomCenter(i)+(side==='west'?-6.3:6.3),0,.8);state.playerPos.copy(player.position);state.angle=side==='west'?Math.PI/2:-Math.PI/2;player.rotation.y=state.angle;camYaw=.82;camPitch=.22;camDist=7.4;camera.position.set(player.position.x+Math.sin(camYaw)*Math.cos(camPitch)*camDist,1.55+Math.sin(camPitch)*camDist,player.position.z+Math.cos(camYaw)*Math.cos(camPitch)*camDist);camera.position.x=THREE.MathUtils.clamp(camera.position.x,roomCenter(i)-11,roomCenter(i)+11);camera.position.z=THREE.MathUtils.clamp(camera.position.z,-10.5,10.5);camera.lookAt(player.position.x,2.85,player.position.z);updateHUD();updatePanel()}
function isUnlocked(i){return i<=state.unlocked}
function completeRoom(i){
 if(state.objectDone.has(i)&&state.quizDone.has(i)&&!state.done.has(i)){
  state.done.add(i);state.unlocked=Math.max(state.unlocked,Math.min(8,i+1));
  state.readDone.add(i);toast(i<8?`🎉 Badge earned: ${ROOMS[i].badge}. Tap “Walk to next era →”`:'🏆 Time Master! You completed all grammar rooms!',5200);
 }
 updateHUD();updatePanel();updateDoors();
}
function updateDoors(){
 doors.forEach(d=>{
  const open=d.side==='west'?d.room>0:(d.room<8&&state.done.has(d.room));
  d.mat.color.set(open?0x86efac:0xa78bfa);d.mat.opacity=open?.20:.34;
 });
}
function updateHUD(){
 const R=ROOMS[state.room];$('roomTitle').textContent=`${R.icon} Era ${state.room+1} of 9 · ${R.title}`;$('roomSub').textContent=R.sub;
 $('progress').textContent=`Badges ${state.done.size}/9`;
 $('gLabel').textContent=`Room ${state.room+1} of 9 · ${R.badge}`;
 const map=$('map');map.innerHTML='';
 ROOMS.forEach((r,i)=>{const b=document.createElement('button');b.textContent=state.done.has(i)?'✓':r.icon;b.title=`Era ${i+1}: ${r.title} — ${r.badge}`;b.setAttribute('aria-label',b.title);b.className=(i===state.room?'current ':'')+(state.done.has(i)?'done ':'')+(!isUnlocked(i)?'locked':'');
  b.onclick=()=>{if(isUnlocked(i)){setPlayerInRoom(i);toast(`Era ${i+1}: ${r.title}`)}else toast(`🔒 Complete Era ${i} first.`)};map.appendChild(b)});
 updateMissionUI();
}
function updatePanel(){
 const i=state.room,R=ROOMS[i];
 $('pEyebrow').textContent=`ERA ${i+1} · ${R.icon} ${R.badge.toUpperCase()}`;$('pTitle').textContent=R.title;
 $('pTimeline').innerHTML=`<span>past</span><span class="line"></span><span class="dot"></span><span>${R.timeline}</span><span class="line"></span><span>future</span>`;
 $('pRule').textContent=R.rule;$('pExamples').innerHTML=R.examples.map(e=>`<li>${e}</li>`).join('');
 $('pSignals').innerHTML=R.signals.map(s=>`<span>${s}</span>`).join('');$('pMistake').textContent=R.mistake;
 $('pMission').textContent=R.mission;
 $('pMissionState').textContent=`Object: ${state.objectDone.has(i)?'✓ done':'○ drag the '+R.object} · Quiz: ${state.quizDone.has(i)?'✓ done':'○ answer below'}`;
 $('pQuizQ').textContent=R.quiz.q;$('pFeedback').textContent=state.quizDone.has(i)?'✓ '+R.quiz.why:'';
 const opts=$('pQuizOpts');opts.innerHTML='';
 R.quiz.opts.forEach((o,k)=>{const b=document.createElement('button');b.textContent=o;if(state.quizDone.has(i)&&k===R.quiz.a)b.className='correct';
  b.onclick=()=>{if(k===R.quiz.a){state.quizDone.add(i);b.className='correct';$('pFeedback').textContent='✓ Correct! '+R.quiz.why+(state.objectDone.has(i)?'':' Now tap 🎯 Object.');completeRoom(i)}else{b.className='wrong';$('pFeedback').textContent='Not yet. Hint: '+R.hint}};opts.appendChild(b)});
}
function openReader(i=state.room){const R=ROOMS[i];$('readerTitle').textContent=R.readTitle;$('readerBody').innerHTML=R.read.map(p=>`<p>${p}</p>`).join('')+`<p><strong>Rule:</strong> ${R.rule}</p>`;$('reader').classList.remove('hidden')}
function startPlay(guided=false){
 state.mode='play';state.guided=guided;state.paused=false;
 $('start').classList.add('hidden');$('path2d').classList.add('hidden');$('hud').classList.remove('hidden');$('missionBar').classList.remove('hidden');$('actionDock').classList.remove('hidden');$('joystick').classList.remove('hidden');
 $('guidedBar').classList.toggle('hidden',!guided);$('panel').classList.add('hidden');
 setPlayerInRoom(state.room);updateDoors();
 updateMissionUI();toast('👉 Step 1: tap 📖 Rule. Then 🎯 Object, then ❓ Question.',5600);
}
function goHome(){state.mode='start';state.guided=false;$('start').classList.remove('hidden');$('hud').classList.add('hidden');$('missionBar').classList.add('hidden');$('actionDock').classList.add('hidden');$('joystick').classList.add('hidden');$('guidedBar').classList.add('hidden');$('panel').classList.add('hidden');$('prompt').classList.add('hidden');showBigAction(null);updateBeaconAndLabels()}
$('btnExplore').onclick=()=>startPlay(false);
$('btnGuided').onclick=()=>startPlay(true);
$('btnHome').onclick=goHome;
$('btnRule').onclick=openRule;
$('btnObject').onclick=goToObject;
$('btnQuestion').onclick=openQuestion;
$('btnPrevRoom').onclick=goPrevRoom;
$('btnNextRoom').onclick=goNextRoom;
$('pNextRoom').onclick=()=>{$('panel').classList.add('hidden');goNextRoom()};
$('panelClose').onclick=()=>{$('panel').classList.add('hidden');updateMissionUI()};
$('btnHint').onclick=()=>toast('💡 '+ROOMS[state.room].hint,5200);
$('pRead').onclick=()=>openReader();
$('readerClose').onclick=()=>$('reader').classList.add('hidden');
$('gPrev').onclick=goPrevRoom;
$('gNext').onclick=goNextRoom;
$('gPause').onclick=e=>{state.paused=!state.paused;e.target.textContent=state.paused?'Resume':'Pause'};
$('gExit').onclick=()=>{state.guided=false;$('guidedBar').classList.add('hidden');toast('Free exploration')};

// 2D path
function build2d(){
 const wrap=$('cards2d');wrap.innerHTML='';
 ROOMS.forEach((R,i)=>{
  const card=document.createElement('article');card.className='card2d';
  card.innerHTML=`<p class="eyebrow">ERA ${i+1} · ${R.icon} ${R.badge.toUpperCase()}</p><h3>${R.title}</h3><p><strong>${R.sub}</strong></p><p>${R.rule}</p><ul>${R.examples.map(e=>`<li>${e}</li>`).join('')}</ul><p>${R.signals.map(s=>`<span class="chips"><span>${s}</span></span>`).join(' ')}</p><p><strong>Watch out!</strong> ${R.mistake}</p><p><strong>Reading:</strong> ${R.read.join(' ')}</p><p><strong>Mission:</strong> ${R.mission}</p>`;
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
  if(ray.ray.intersectPlane(floorPlane,p)){const cx=roomCenter(state.room);dragging.position.x=THREE.MathUtils.clamp(p.x-cx,-8.8,8.8);dragging.position.z=THREE.MathUtils.clamp(p.z,-8.2,8.2);dragging.position.y=.25}}
 else if(camDrag&&e.pointerId===camDrag.id){camYaw-=(e.clientX-camDrag.x)*.006;camPitch=THREE.MathUtils.clamp(camPitch+(e.clientY-camDrag.y)*.004,.12,1.05);camDrag.x=e.clientX;camDrag.y=e.clientY}});
function endPointer(e){
 if(dragging){const i=dragging.userData.room,t=targets[i],wp=new THREE.Vector3();dragging.getWorldPosition(wp);
  if(Math.hypot(wp.x-t.pos.x,wp.z-t.pos.z)<1.55){dragging.position.set(t.pos.x-roomCenter(i),0,t.pos.z);state.objectDone.add(i);state.readDone.add(i);toast(`✓ ${ROOMS[i].object} placed! Step 3: answer the question.`);completeRoom(i);if(!state.quizDone.has(i))openQuestion()}
  else{dragging.position.y=0;toast('Drag it to the glowing ring. Hint: '+ROOMS[i].hint)}
  dragging=null;updatePanel();updateMissionUI()}
 camDrag=null;
}
canvas.addEventListener('pointerup',endPointer);canvas.addEventListener('pointercancel',endPointer);
canvas.addEventListener('wheel',e=>{camDist=THREE.MathUtils.clamp(camDist+e.deltaY*.01,4.5,10)},{passive:true});

function tryDoors(){
 const cx=roomCenter(state.room),lx=player.position.x-cx;
 if(lx>8.55&&Math.abs(player.position.z)<1.35){
  if(state.room<8&&state.done.has(state.room)){setPlayerInRoom(state.room+1);toast(`Era ${state.room+1}: ${ROOMS[state.room].title} — ${ROOMS[state.room].badge}`)}
  else if(state.room===8){player.position.x=cx+8.4;toast('🏆 Time Observatory complete!')}
  else{player.position.x=cx+8.4;toast('🔒 Locked. First tap 🎯 Object, then ❓ Question.')}
 }
 if(lx<-8.55&&Math.abs(player.position.z)<1.35){
  if(state.room>0){setPlayerInRoom(state.room-1,'east');toast(`Back to Era ${state.room+1}: ${ROOMS[state.room].title}`)}
  else player.position.x=cx-8.4;
 }
}
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
const clock=new THREE.Clock();let walkPhase=0,doorCooldown=0;
function animate(){
 requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
 animated.forEach((a,i)=>a.fn(t,i));
 roomGroups.forEach((g,i)=>{g.visible=Math.abs(i-state.room)<=1}); // realism without rendering all 9 rooms/lights at once
 updateBeaconAndLabels();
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
  player.position.z=THREE.MathUtils.clamp(player.position.z,-8.4,8.4);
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
 desired.x=THREE.MathUtils.clamp(desired.x,cx-11.5,cx+11.5);desired.z=THREE.MathUtils.clamp(desired.z,-11,11);desired.y=THREE.MathUtils.clamp(desired.y,1.8,7.5);
 camera.position.lerp(desired,state.mode==='play'?.22:1);camera.lookAt(target);
 sun.position.set(player.position.x+8,14,6);sun.target.position.copy(player.position);
 if(beacon.visible){const t=performance.now()/1000;beaconArrow.position.y=2.65+Math.sin(t*3.2)*.18;beaconArrow.rotation.y=t*1.6;const bs=1+Math.sin(t*3.2)*.1;beaconRing.scale.set(bs,bs,1);beaconBeam.material.opacity=.27+Math.sin(t*3.2)*.09}
 scene.background.lerp(targetSky,.045);scene.fog.color.lerp(targetFog,.045);sun.color.lerp(targetSun,.045);renderer.render(scene,camera);
}
// initial view + deep links
setPlayerInRoom(0);player.position.set(-7.6,0,0);camera.position.set(-13,6,9);camera.lookAt(0,1.6,0);
const params=new URLSearchParams(location.search);
if(params.get('mode')==='2d')open2d();
else if(params.get('mode')==='guided')startPlay(true);
else if(params.get('mode')==='free'){const r=THREE.MathUtils.clamp(parseInt(params.get('room')||'1')-1,0,8);state.unlocked=Math.max(state.unlocked,r);state.room=r;startPlay(false)}
window.__game={state,ROOMS,setPlayerInRoom,startPlay,completeRoom,openRule,openQuestion,goToObject,goNextRoom,currentStep,camera,draggables,targets,player:()=>({x:player.position.x,z:player.position.z,room:state.room,moving:state.moving})};
animate();
