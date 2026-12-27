/* Neujahrs-Avatare (Entwurf 27.12.2026): Figuren je 2 Entwürfe, Glückszylinder, Glücksklee, Marienkäfer */
var NYAV=(function(){
const heart='M0 0C-4-4-14-8-14-16C-14-22-7-24-3.5-20C-2-18.5-.8-17 0-15C.8-17 2-18.5 3.5-20C7-24 14-22 14-16C14-8 4-4 0 0Z';
const clover=(cx,cy,r,col,vein)=>'<g transform="translate('+cx+' '+cy+') scale('+(r/14).toFixed(3)+')">'+[-45,45,135,225].map(a=>'<path d="'+heart+'" fill="'+(col||"#3fae5a")+'" transform="rotate('+a+')"/>').join('')+'<circle r="2.4" fill="'+(vein||"#2f8a4c")+'"/></g>';
const spark=(x,y,r,c)=>'<path d="M'+x+' '+(y-r)+'L'+(x+r*.3)+' '+(y-r*.3)+'L'+(x+r)+' '+y+'L'+(x+r*.3)+' '+(y+r*.3)+'L'+x+' '+(y+r)+'L'+(x-r*.3)+' '+(y+r*.3)+'L'+(x-r)+' '+y+'L'+(x-r*.3)+' '+(y-r*.3)+'Z" fill="'+(c||"#ffe066")+'"/>';
const noHat=eq=>!(eq&&eq.hat);
const F={};
const SKIN="#f4c7a1",SUIT="#23252e",DARK="#15161c";
const zyl=(x,y,w,h,band,klee)=>'<rect x="'+(x-w/2)+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" rx="1.5" fill="'+DARK+'"/><ellipse cx="'+x+'" cy="'+(y-h)+'" rx="'+(w/2)+'" ry="2.2" fill="#2a2c36"/><rect x="'+(x-w/2)+'" y="'+(y-6)+'" width="'+w+'" height="3.6" fill="'+band+'"/><ellipse cx="'+x+'" cy="'+(y+.5)+'" rx="'+(w/2+6)+'" ry="3.4" fill="'+DARK+'"/><path d="M'+(x-w/2+3)+' '+(y-h+3)+'v'+(h-10)+'" stroke="#fff" stroke-width="1.2" opacity=".22"/>'+(klee?clover(x+w/2-3,y-8,3.6):'');
/* ---------- Schornsteinfeger A: rund, kleiner Zylinder ---------- */
F.feger_a={n:"Schornsteinfeger",st:["Lehrling","Schornsteinfeger","Glücksbringer","Meister","Glücks-Legende"],a:[50,34],e:[45,55,45.5],m:[50,54],p:[79,73],
 d:(s,eq)=>{
  let o='';
  if(s>=3)o+='<g stroke="#b07a3e" stroke-width="2.4" stroke-linecap="round"><path d="M69 36V94M80 36V94"/><path d="M69 44h11M69 53h11M69 62h11M69 71h11M69 80h11M69 89h11"/></g>';
  o+='<rect x="41" y="84" width="7" height="10" rx="2" fill="#1b1c23"/><rect x="52" y="84" width="7" height="10" rx="2" fill="#1b1c23"/><ellipse cx="44" cy="94.6" rx="5" ry="2.2" fill="#0f1015"/><ellipse cx="56" cy="94.6" rx="5" ry="2.2" fill="#0f1015"/>';
  o+='<path d="M36 70q-6 6-6 12" stroke="'+SUIT+'" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M64 70q10 2 14 3" stroke="'+SUIT+'" stroke-width="6" stroke-linecap="round" fill="none"/>';
  o+='<ellipse cx="50" cy="75" rx="17" ry="14" fill="'+SUIT+'"/><path d="M42 62q8 5 16 0" stroke="#f4f2ee" stroke-width="3" fill="none" stroke-linecap="round"/>';
  o+=[[45,69],[55,69],[45,76],[55,76],[45,83],[55,83]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.5" fill="'+(s>=1?"#ffc93c":"#4a4d5a")+'"/>').join('');
  o+='<circle cx="79" cy="73" r="3.6" fill="#f4f2ee"/><circle cx="30" cy="83" r="3.4" fill="#f4f2ee"/>';
  if(s>=2)o+='<circle cx="38" cy="66" r="5.5" fill="none" stroke="#6b6e78" stroke-width="2"/><circle cx="38" cy="66" r="3" fill="none" stroke="#6b6e78" stroke-width="1.6"/><path d="M30 86v4" stroke="#6b6e78" stroke-width="1.4"/><circle cx="30" cy="92" r="3" fill="#3a3d47"/>';
  if(s>=4)o+=clover(57,64,3.6);
  o+='<circle cx="50" cy="47" r="13" fill="'+SKIN+'"/><path d="M37.5 44q1-12 12.5-12q11.5 0 12.5 12q-6-5-12.5-5q-6.5 0-12.5 5z" fill="#1b1c23"/>';
  o+='<ellipse cx="59" cy="51.5" rx="3" ry="1.8" fill="#2b2b2b" opacity=".35"/><circle cx="50" cy="50" r="1.6" fill="#e89a7a"/><circle cx="41.5" cy="51" r="2.2" fill="#f08c8c" opacity=".45"/>';
  if(noHat(eq))o+=s===0?'<path d="M38 40q0-10 12-10q12 0 12 10z" fill="'+SUIT+'"/><path d="M50 38q10 0 16 3" stroke="'+SUIT+'" stroke-width="3" stroke-linecap="round"/>':zyl(50,34,20,19,s>=4?"#ffc93c":"#e0323f",s>=3);
  return o;}};
/* ---------- Schornsteinfeger B: großer Kopf, Kehrbesen ---------- */
F.feger_b={n:"Schornsteinfeger",st:["Lehrling","Schornsteinfeger","Glücksbringer","Meister","Glücks-Legende"],a:[50,29],e:[44,56,45],m:[50,54],p:[80,76],
 d:(s,eq)=>{
  let o='';
  if(s>=3)o+='<g stroke="#b07a3e" stroke-width="2.2" stroke-linecap="round" transform="rotate(18 50 70)"><path d="M58 40V96M68 40V96"/><path d="M58 48h10M58 57h10M58 66h10M58 75h10M58 84h10M58 93h10"/></g>';
  o+='<rect x="42" y="84" width="6" height="10" rx="2" fill="#1b1c23"/><rect x="52" y="84" width="6" height="10" rx="2" fill="#1b1c23"/><ellipse cx="45" cy="94.6" rx="4.6" ry="2" fill="#0f1015"/><ellipse cx="55" cy="94.6" rx="4.6" ry="2" fill="#0f1015"/>';
  if(s>=1)o+='<path d="M27 94L24 46" stroke="#8a5a2b" stroke-width="2.6" stroke-linecap="round"/><g transform="translate(24 42)"><circle r="7" fill="#2b2d36"/>'+[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>'<path d="M0-7v-3" stroke="#2b2d36" stroke-width="1.6" transform="rotate('+a+')"/>').join('')+'<circle r="2.4" fill="#5a5d68"/></g>';
  o+='<path d="M38 72q-8 2-10 0" stroke="'+SUIT+'" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M62 72q10 2 15 4" stroke="'+SUIT+'" stroke-width="6" stroke-linecap="round" fill="none"/>';
  o+='<path d="M37 72q13-9 26 0v13q-13 5-26 0z" fill="'+SUIT+'"/><circle cx="27" cy="72" r="3.4" fill="#f4f2ee"/><circle cx="80" cy="76" r="3.4" fill="#f4f2ee"/>';
  o+=[71,76,81].map(y=>'<circle cx="50" cy="'+y+'" r="1.5" fill="'+(s>=2?"#ffc93c":"#4a4d5a")+'"/>').join('');
  if(s>=2)o+='<path d="M43 66l7 4l7-4l-2 6l-5-1l-5 1z" fill="#f4f2ee"/>';
  o+='<circle cx="50" cy="46" r="16" fill="'+SKIN+'"/><path d="M34 43q1-15 16-15q15 0 16 15q-7-6-16-6q-9 0-16 6z" fill="#1b1c23"/>';
  o+='<ellipse cx="60" cy="52" rx="3.4" ry="2" fill="#2b2b2b" opacity=".35"/><ellipse cx="41" cy="40" rx="2.6" ry="1.4" fill="#2b2b2b" opacity=".3"/><circle cx="50" cy="50" r="1.8" fill="#e89a7a"/><circle cx="39.5" cy="51" r="2.6" fill="#f08c8c" opacity=".45"/>';
  if(noHat(eq))o+=s===0?'<path d="M35 36q2-10 15-10q13 0 15 10q-15-3-30 0z" fill="#6b6e78"/><path d="M48 33q12-1 20 4" stroke="#6b6e78" stroke-width="3.2" stroke-linecap="round"/>':zyl(50,30,24,22,s>=4?"#ffc93c":"#e0323f",s>=3);
  return o;}};
/* ---------- Rakete A: kleine Weltraumrakete ---------- */
F.rakete_a={n:"Rakete",st:["Mini-Rakete","Rakete","Leuchtrakete","Feuerwerksrakete","Goldrakete"],a:[50,19],e:[44,56,54],m:[50,62],p:[77,80],
 d:(s)=>{
  let o='';
  if(s>=1)o+='<path d="M42 84q8 '+(s>=3?16:12)+' 16 0z" fill="#ff8a3c"/><path d="M45.5 84q4.5 '+(s>=3?10:7)+' 9 0z" fill="#ffe066"/>';
  if(s>=3)o+=spark(18,42,4)+spark(83,34,3.4)+spark(15,68,3)+spark(86,62,4);
  o+='<path d="M35 62L22 85L35 80z" fill="'+(s>=4?"#ffc93c":"#e0323f")+'"/><path d="M65 62L78 85L65 80z" fill="'+(s>=4?"#ffc93c":"#e0323f")+'"/>';
  o+='<path d="M50 18C61 26 66 40 66 56V80Q50 86 34 80V56C34 40 39 26 50 18Z" fill="#f4f2ee" stroke="#c9ccd6" stroke-width="1.2"/>';
  o+='<path d="M50 18C57 23 61 30 63.5 38Q50 42 36.5 38C39 30 43 23 50 18Z" fill="'+(s>=4?"#ffc93c":"#e0323f")+'"/>';
  if(s>=2)o+='<path d="M34 70Q50 75 66 70V74.5Q50 79.5 34 74.5z" fill="#3f7bd6"/>';
  o+='<path d="M40 80Q50 84 60 80L58 85.5Q50 88 42 85.5z" fill="#9aa3ad"/><path d="M41 31q3-6 8-9" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>';
  return o;}};
/* ---------- Rakete B: Silvesterrakete mit Stab ---------- */
F.rakete_b={n:"Rakete",st:["Mini-Rakete","Rakete","Leuchtrakete","Feuerwerksrakete","Goldrakete"],a:[50,18],e:[44,56,50],m:[50,58],p:[74,70],
 d:(s)=>{
  let o='<rect x="48.6" y="74" width="2.8" height="22" rx="1" fill="#b07a3e"/>';
  if(s>=1)o+='<g stroke="#ffd34d" stroke-width="1.6" stroke-linecap="round">'+[-60,-30,0,30,60,90,120,150,180,210,240,270].map(a=>'<path d="M0 3v'+(s>=3?6:4)+'" transform="translate(56 80) rotate('+a+')"/>').join('')+'</g><circle cx="56" cy="80" r="2" fill="#fff6c2"/>';
  if(s>=3)o+=spark(50,8,4.5)+spark(36,14,2.6)+spark(64,13,2.6);
  o+='<rect x="37" y="34" width="26" height="42" rx="4" fill="'+(s>=4?"#e9b52e":"#d62839")+'"/>';
  if(s>=2)o+='<rect x="37" y="39" width="26" height="3" fill="'+(s>=4?"#fff3c4":"#ffc93c")+'"/><rect x="37" y="68" width="26" height="3" fill="'+(s>=4?"#fff3c4":"#ffc93c")+'"/>';
  o+='<path d="M41 37v35" stroke="#fff" stroke-width="2" opacity=".3"/><path d="M34 35.5L50 16L66 35.5z" fill="#ffe066" stroke="#d99a12" stroke-width="1.2" stroke-linejoin="round"/>';
  return o;}};
/* ---------- Kleeblatt A: Herzblätter ---------- */
const kleeA=(s)=>{
  const col=s>=4?"#e8c548":"#3fae5a",vein=s>=4?"#b8901e":"#2f8a4c",rim=s>=3?' stroke="#ffc93c" stroke-width="1.2"':'';
  const ang=s===0?[0,120,240]:[-45,45,135,225];
  let o='<path d="M52 60q3 18-2 34" stroke="#2f8a4c" stroke-width="4" fill="none" stroke-linecap="round"/>';
  o+=ang.map(a=>'<g transform="translate(50 50) rotate('+a+')"><path d="'+heart+'" fill="'+col+'"'+rim+' transform="scale(1.25)"/><path d="M0-4V-19" stroke="'+vein+'" stroke-width="1.4" stroke-linecap="round"/></g>').join('');
  o+='<circle cx="50" cy="50" r="12.5" fill="'+(s>=4?"#f0d468":"#57c46e")+'"/>';
  if(s>=2)o+=[[29,31],[73,30],[28,70]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2" fill="#d4f1ff"/><circle cx="'+(p[0]-.6)+'" cy="'+(p[1]-.6)+'" r=".7" fill="#fff"/>').join('');
  o+='<circle cx="41.5" cy="54" r="2.2" fill="#ff8fa3" opacity=".5"/><circle cx="58.5" cy="54" r="2.2" fill="#ff8fa3" opacity=".5"/>';
  return o;};
F.klee_a={n:"Kleeblatt",st:["Dreiblatt","Vierblatt","Glücksklee","Kleeblatt-König","Goldklee"],a:[50,31],e:[45,55,48.5],m:[50,54.5],p:[80,68],d:(s)=>kleeA(s)};
/* ---------- Kleeblatt B: runde Blätter mit Stiel und Blättchen ---------- */
F.klee_b={n:"Kleeblatt",st:["Dreiblatt","Vierblatt","Glücksklee","Kleeblatt-König","Goldklee"],a:[50,26],e:[44,56,47],m:[50,54],p:[79,72],
 d:(s)=>{
  const col=s>=4?"#e8c548":"#4cbf63",dk=s>=4?"#c9a02a":"#36a24f";
  let o='<path d="M50 62q-3 16 2 32" stroke="#2f8a4c" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="82" rx="6" ry="3" fill="#36a24f" transform="rotate(-30 44 82)"/><ellipse cx="57" cy="78" rx="5" ry="2.6" fill="#36a24f" transform="rotate(30 57 78)"/>';
  const P=s===0?[[50,34],[37,56],[63,56]]:[[37,36],[63,36],[37,60],[63,60]];
  o+=P.map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="14" fill="'+col+'"/><path d="M'+p[0]+' '+(p[1]-9)+'q'+((p[0]-50)/4)+' 9 0 18" stroke="'+dk+'" stroke-width="1.2" fill="none" opacity=".7"/>').join('');
  if(s>=3)o+=P.map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="14" fill="none" stroke="#ffc93c" stroke-width="1.2"/>').join('');
  o+='<circle cx="50" cy="49" r="13" fill="'+(s>=4?"#f0d468":"#6fd286")+'"/>';
  if(s>=2)o+=spark(22,26,3,"#fff")+spark(80,24,2.6,"#fff");
  o+='<circle cx="40.5" cy="53" r="2.4" fill="#ff8fa3" opacity=".55"/><circle cx="59.5" cy="53" r="2.4" fill="#ff8fa3" opacity=".55"/>';
  return o;}};
/* ---------- Glücksschwein A: Marzipanschwein ---------- */
F.schwein_a={n:"Glücksschwein",st:["Marzipan-Ferkel","Marzipanschwein","Glücksschwein","Schwein mit Glückscent","Goldglück-Schwein"],a:[50,37],e:[43,57,49],m:[50,67],p:[80,76],
 d:(s,eq)=>{
  const M="#f2c9b4",D="#e3a993";
  let o='<ellipse cx="50" cy="80" rx="19" ry="14" fill="'+M+'"/><ellipse cx="41" cy="93" rx="5" ry="2.6" fill="'+D+'"/><ellipse cx="59" cy="93" rx="5" ry="2.6" fill="'+D+'"/>';
  o+='<path d="M69 78q6-2 5 3q-1 4-4 1" stroke="'+D+'" stroke-width="2" fill="none" stroke-linecap="round"/>';
  o+='<path d="M36 43L32 27L46 37z" fill="'+D+'"/><path d="M64 43L68 27L54 37z" fill="'+D+'"/>';
  o+='<circle cx="50" cy="52" r="16" fill="'+M+'"/><ellipse cx="50" cy="59.5" rx="7.5" ry="5" fill="'+D+'"/><ellipse cx="47.3" cy="59.5" rx="1.4" ry="2" fill="#a9705c"/><ellipse cx="52.7" cy="59.5" rx="1.4" ry="2" fill="#a9705c"/>';
  o+='<circle cx="38" cy="56" r="2.6" fill="#ec8f8f" opacity=".45"/><circle cx="62" cy="56" r="2.6" fill="#ec8f8f" opacity=".45"/>';
  o+=[[44,76],[57,82],[49,87],[38,82]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r=".8" fill="#fff" opacity=".7"/>').join('');
  if(s>=1&&noHat(eq))o+=clover(36,30,6);
  if(s>=2)o+='<path d="M40 68l10 3.5l10-3.5l-2.6 7l-7.4-2l-7.4 2z" fill="#e0323f"/><circle cx="50" cy="71.5" r="2.4" fill="#b81f2c"/>';
  if(s>=3)o+='<circle cx="50" cy="84" r="6.4" fill="#ffc93c" stroke="#d99a12" stroke-width="1.2"/><text x="50" y="86.6" text-anchor="middle" font-size="7.5" font-weight="800" fill="#a8740a" font-family="sans-serif">1</text>';
  return o;}};
/* ---------- Glücksschwein B: Sparschwein ---------- */
F.schwein_b={n:"Glücksschwein",st:["Spar-Ferkel","Sparschwein","Glücksschwein","Porzellanschwein","Goldschatz-Schwein"],a:[50,52],e:[41,59,64],m:[50,82.5],p:[81,80],
 d:(s)=>{
  const P="#ff9fb6",D="#f07c9b";
  let o=[34,44,56,66].map(x=>'<rect x="'+(x-3.5)+'" y="85" width="7" height="10" rx="3" fill="'+D+'"/>').join('');
  o+='<path d="M75 66q8-4 8 2q0 5-5 2" stroke="'+D+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  o+='<path d="M33 58L31 46L42 53z" fill="'+D+'"/><path d="M67 58L69 46L58 53z" fill="'+D+'"/>';
  o+='<ellipse cx="50" cy="71" rx="27" ry="20" fill="'+P+'"/><path d="M30 62q6-10 18-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>';
  o+='<rect x="44" y="51" width="12" height="2.8" rx="1.2" fill="#b8466a"/>';
  if(s>=2)o+='<rect x="46" y="44" width="8" height="9" rx="4" fill="#ffc93c" stroke="#d99a12" stroke-width="1"/>';
  o+='<ellipse cx="50" cy="74" rx="8.5" ry="6.2" fill="'+D+'"/><ellipse cx="47" cy="74" rx="1.5" ry="2.2" fill="#b8466a"/><ellipse cx="53" cy="74" rx="1.5" ry="2.2" fill="#b8466a"/>';
  if(s>=3)o+=clover(30,76,4.6,"#3fae5a")+clover(70,77,4.6,"#3fae5a")+'<path d="M26 70q4-3 8 0M66 71q4-3 8 0" stroke="#3fae5a" stroke-width="1" fill="none"/>';
  o+='<circle cx="35" cy="70" r="3" fill="#ff7f9d" opacity=".55"/><circle cx="65" cy="70" r="3" fill="#ff7f9d" opacity=".55"/>';
  return o;}};
/* ---------- Hut, Hand, Haustier ---------- */
function hat(id,x,y){const g=b=>'<g transform="translate('+x+' '+y+')">'+b+'</g>';
  if(id==="gzylinder")return g(zyl(0,0,20,20,"#ffc93c",true));
  return '';}
function hand(id,x,y){const g=b=>'<g transform="translate('+x+' '+y+')">'+b+'</g>';
  if(id==="gklee")return g('<path d="M0 9Q2 1 0-6" stroke="#2f8a4c" stroke-width="2" fill="none" stroke-linecap="round"/>'+clover(0,-11,6));
  return '';}
function pet(id){const g=b=>'<g transform="translate(21 80) scale(.9)">'+b+'</g>',eye=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="1.5" fill="#fff"/><circle cx="'+(x+.3)+'" cy="'+(y+.3)+'" r=".8" fill="#1b1b1f"/>';
  if(id==="kaefer_a")return g('<path d="M-3-8q-2-4-5-4M3-8q2-4 5-4" stroke="#1b1b1f" stroke-width="1" fill="none" stroke-linecap="round"/><path d="M-8 0h-3M-8 5h-3M8 0h3M8 5h3" stroke="#1b1b1f" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="0" cy="3" rx="8" ry="8.6" fill="#e0323f"/><path d="M0-5v16.6" stroke="#1b1b1f" stroke-width="1.2"/>'+[[-4,0],[4,0],[-5,6],[5,6],[-2.5,9.5],[2.5,9.5]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.6" fill="#1b1b1f"/>').join('')+'<path d="M-6-4q6-7 12 0z" fill="#1b1b1f"/>'+eye(-2.4,-5.4)+eye(2.4,-5.4)+'<ellipse cx="-3.5" cy="1" rx="1.6" ry="1" fill="#fff" opacity=".5"/>');
  if(id==="kaefer_b")return g('<ellipse cx="0" cy="10" rx="11" ry="3" fill="#3fae5a"/><path d="M-11 10q11-6 22 0" stroke="#2f8a4c" stroke-width="1" fill="none"/><path d="M-7 1q0-10 9-10q9 0 9 10z" fill="#e0323f"/><path d="M2-9v10" stroke="#1b1b1f" stroke-width="1.1"/>'+[[-2,-4],[6,-4],[-4,0],[8,0]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.5" fill="#1b1b1f"/>').join('')+'<circle cx="-8" cy="2" r="5" fill="#1b1b1f"/>'+eye(-9.6,1.2)+eye(-6.4,1.2)+'<path d="M-9.6 4q1.6 1.4 3.2 0" stroke="#fff" stroke-width=".8" fill="none" stroke-linecap="round"/><path d="M-10-2q-2-4-4-4M-7-2.6q0-4 1-5.6" stroke="#1b1b1f" stroke-width=".9" fill="none" stroke-linecap="round"/><path d="M-4 7v3M2 7v3M7 7v3" stroke="#1b1b1f" stroke-width="1" stroke-linecap="round"/>');
  return '';}
const ITEMS={gzylinder:{s:"hat",n:"Glückszylinder"},gklee:{s:"hand",n:"Glücksklee"},kaefer_a:{s:"pet",n:"Marienkäfer"},kaefer_b:{s:"pet",n:"Marienkäfer"}};
return {F:F,hat:hat,hand:hand,pet:pet,ITEMS:ITEMS};
})();
Object.assign(FIGS,NYAV.F);Object.assign(ITEMS,NYAV.ITEMS);
{const h0=hatSvg,h1=handSvg,p0=petSvg;hatSvg=(i,a,b,y)=>NYAV.hat(i,a,b,y)||h0(i,a,b,y);handSvg=(i,x,y)=>NYAV.hand(i,x,y)||h1(i,x,y);petSvg=i=>NYAV.pet(i)||p0(i);}
