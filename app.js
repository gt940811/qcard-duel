{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem('qcard.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('qcard.'+k,JSON.stringify(v))}catch(e){}}};
const ICON={
 atk:'<path d="M20 4v5L9 20l-5-5L15 4z"/><path d="M6 13l5 5"/><path d="M3 21l2.5-2.5"/>',
 heavy:'<path d="M13 3l8 8-3.5 3.5-8-8z"/><path d="M11.5 9.5L3 18l3 3 8.5-8.5"/>',
 drain:'<path d="M12 3s6.5 7.2 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10.2 12 3 12 3z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>',
 quick:'<path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12z"/>',
 pause:'<path d="M8 5v14M16 5v14"/>',
 play:'<path d="M7 5l12 7-12 7z"/>',
 crown:'<path d="M3 18h18M4 16L3 7l5 4 4-7 4 7 5-4-1 9z"/>',
 poison:'<path d="M9 3h6M10 3v5.5L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9.5V3"/><path d="M7.5 14h9"/>',
 elim:'<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.5 8.5L20 19M8.5 15.5L20 5"/>',
 swap:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
 cards:'<rect x="3" y="6" width="12" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6"/>',
 two:'<circle cx="8" cy="8" r="3.5"/><circle cx="17" cy="9" r="3"/><path d="M2 20c1-3.5 3.5-5 6-5s5 1.5 6 5M14.5 15.5c3 0 5.5 1.5 7 4.5"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
};
/* ---------- avatars: drawn people for players, creatures for the computer ---------- */
const AV_SK=['#f3cfa9','#e0ad84','#b67b55'];
function avPerson(o){
 const sk=o.skinC||AV_SK[o.skin||0],hc=o.hc||'#2b1b17',P=[];
 P.push(`<circle cx="32" cy="32" r="32" fill="${o.bg}"/>`);
 if(o.wings)P.push(`<path d="M18 46C6 42 2 30 4 20c6 6 10 8 16 9-3 4-3 10-2 17zM46 46c12-4 16-16 14-26-6 6-10 8-16 9 3 4 3 10 2 17z" fill="${o.wings}" stroke="rgba(0,0,0,.15)" stroke-width="1"/>`);
 if(o.cape)P.push(`<path d="M10 64l4-22c4-4 10-6 18-6s14 2 18 6l4 22z" fill="${o.cape}"/>`);
 if(o.item==='staff')P.push(`<path d="M53 64V16" stroke="#8a5a3a" stroke-width="2.6"/><circle cx="53" cy="13" r="4.5" fill="${o.gem||'#86d6bf'}" stroke="#fff" stroke-width="1"/><path d="M50 13h6M53 10v6" stroke="#fff" stroke-width="1" opacity=".8"/>`);
 if(o.item==='wand')P.push(`<path d="M50 62L56 30" stroke="#5a3a2a" stroke-width="2.2"/><path d="M56 22l1.6 4 4 .4-3 2.6 1 4-3.6-2.2-3.6 2.2 1-4-3-2.6 4-.4z" fill="#ffd34d"/>`);
 // back hair (long styles)
 if(o.hair==='long')P.push(`<path d="M16 30c0-12 7-19 16-19s16 7 16 19v18H16z" fill="${hc}"/>`);
 if(o.hair==='pony')P.push(`<path d="M44 22c8 2 9 12 4 20-1-6-3-10-6-12z" fill="${hc}"/>`);
 // body
 const body={coat:`<path d="M8 64c1-11 9-16 24-16s23 5 24 16z" fill="#f4ede1"/><path d="M26 48l6 9 6-9" fill="none" stroke="#c9bfb3" stroke-width="1.6"/><path d="M32 57v7" stroke="#c9bfb3" stroke-width="1.6"/>`,
  scrub:`<path d="M8 64c1-11 9-16 24-16s23 5 24 16z" fill="${o.sc||'#5fae9a'}"/><path d="M26 48l6 8 6-8" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1.6"/>`,
  jersey:`<path d="M8 64c1-11 9-16 24-16s23 5 24 16z" fill="#ff6a4a"/><path d="M14 54l-3 10M50 54l3 10" stroke="#fff" stroke-width="2"/><text x="32" y="63" font-size="9" font-weight="700" text-anchor="middle" fill="#fff" font-family="sans-serif">10</text>`,
  robe:`<path d="M8 64c1-11 9-16 24-16s23 5 24 16z" fill="${o.sc||'#5a4ab0'}"/><path d="M32 48v16" stroke="#ffd34d" stroke-width="2"/><path d="M24 49l8 6 8-6" fill="none" stroke="#ffd34d" stroke-width="1.6"/>`,
  armor:`<path d="M8 64c1-11 9-16 24-16s23 5 24 16z" fill="#a9b4c2"/><path d="M14 52c6 3 12 4 18 4s12-1 18-4" stroke="#6a7a8a" stroke-width="2" fill="none"/><path d="M28 56l4 6 4-6-4-3z" fill="#ffd34d"/>`,
  collar:`<path d="M8 64c1-11 9-16 24-16s23 5 24 16z" fill="#1b1418"/><path d="M18 44l8 8 6-4 6 4 8-8 2 10-10 2H26l-10-2z" fill="#a01828"/><path d="M28 50l4 4 4-4" fill="#fff"/>`,
  shrine:`<path d="M8 64c1-11 9-16 24-16s23 5 24 16z" fill="#f4ede1"/><path d="M22 49l10 9 10-9" fill="none" stroke="#c42a3a" stroke-width="3"/><path d="M8 64c1-6 3-9 6-11l4 11zM56 64c-1-6-3-9-6-11l-4 11z" fill="#c42a3a"/>`,
  sweater:`<path d="M8 64c1-11 9-16 24-16s23 5 24 16z" fill="${o.sc||'#6a7fd8'}"/><path d="M24 49q8 6 16 0" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="2"/>`}[o.body||'coat'];
 P.push(`<rect x="27" y="40" width="10" height="10" rx="3" fill="${sk}"/>`,body);
 if(o.steth)P.push(`<path d="M24 49c-2 6 0 10 4 11M40 49c2 6 0 10-4 11" fill="none" stroke="#3a3a3a" stroke-width="1.6"/><circle cx="32" cy="60" r="2.4" fill="#9aa"/>`);
 // head
 P.push(`<circle cx="18" cy="32" r="3" fill="${sk}"/><circle cx="46" cy="32" r="3" fill="${sk}"/><ellipse cx="32" cy="30" rx="13" ry="14" fill="${sk}"/>`);
 if(o.ears==='elf')P.push(`<path d="M20 31l-9-8 3 11zM44 31l9-8-3 11z" fill="${sk}" stroke="rgba(0,0,0,.12)" stroke-width="1"/>`);
 if(o.scales)P.push(`<path d="M40 34l2-1 2 1-2 1zM42 37l2-1 2 1-2 1zM21 35l2-1 2 1-2 1z" fill="${o.scales}"/>`);
 // front hair
 const H={short:`<path d="M19 27c0-9 6-14 13-14s13 5 13 14c-4-4-9-6-13-6s-9 2-13 6z" fill="${hc}"/>`,
  messy:`<path d="M18 28c-1-10 5-16 14-16s15 6 14 16l-3-4-2 3-3-5-3 4-3-5-3 5-3-4-2 4-3-3z" fill="${hc}"/>`,
  long:`<path d="M19 27c0-9 6-14 13-14s13 5 13 14c-6-1-11-4-13-8-2 4-7 7-13 8z" fill="${hc}"/>`,
  bun:`<circle cx="32" cy="12" r="5" fill="${hc}"/><path d="M19 27c0-9 6-14 13-14s13 5 13 14c-4-4-9-6-13-6s-9 2-13 6z" fill="${hc}"/>`,
  pony:`<path d="M19 27c0-9 6-14 13-14s13 5 13 14c-5-3-9-7-11-10-3 4-9 8-15 10z" fill="${hc}"/>`,
  bald:`<path d="M19 30c-1-4 0-7 2-9M45 30c1-4 0-7-2-9" stroke="${hc}" stroke-width="4" stroke-linecap="round" fill="none"/>`,
  curly:`<g fill="${hc}"><circle cx="21" cy="22" r="5"/><circle cx="27" cy="17" r="5"/><circle cx="34" cy="16" r="5"/><circle cx="41" cy="19" r="5"/><circle cx="44" cy="25" r="4"/><circle cx="19" cy="28" r="3.5"/></g>`,
  side:`<path d="M19 28c0-10 6-15 13-15s14 5 13 13c-7 0-14-2-18-7-1 4-4 7-8 9z" fill="${hc}"/>`}[o.hair||'short']||'';
 P.push(H);
 if(o.ears==='fox')P.push(`<path d="M19 20l-1-12 9 7zM45 20l1-12-9 7z" fill="${hc}"/><path d="M20 17v-6l4 4zM44 17v-6l-4 4z" fill="#ffd6c0"/>`);
 // face
 const ey=o.eyes||'dot',mo=o.mouth||'smile';
 const E={dot:`<circle cx="27" cy="30" r="1.7" fill="#2b1b17"/><circle cx="37" cy="30" r="1.7" fill="#2b1b17"/>`,
  happy:`<path d="M25 31q2-3 4 0M35 31q2-3 4 0" stroke="#2b1b17" stroke-width="1.7" fill="none" stroke-linecap="round"/>`,
  tired:`<path d="M25 30h4M35 30h4" stroke="#2b1b17" stroke-width="1.7" stroke-linecap="round"/><path d="M25 33q2 1.5 4 0M35 33q2 1.5 4 0" stroke="#8a5a6a" stroke-width="1.2" fill="none"/>`,
  wink:`<circle cx="27" cy="30" r="1.7" fill="#2b1b17"/><path d="M35 30.5q2-2 4 0" stroke="#2b1b17" stroke-width="1.7" fill="none" stroke-linecap="round"/>`,
  none:'',
  wide:`<circle cx="27" cy="30" r="2.6" fill="#fff"/><circle cx="37" cy="30" r="2.6" fill="#fff"/><circle cx="27.4" cy="30.4" r="1.4" fill="#2b1b17"/><circle cx="37.4" cy="30.4" r="1.4" fill="#2b1b17"/>`}[ey];
 const M={smile:`<path d="M28 37q4 3 8 0" stroke="#2b1b17" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
  grin:`<path d="M27 36q5 5 10 0z" fill="#7a2a2a"/><path d="M28 36h8" stroke="#fff" stroke-width="1.2"/>`,
  flat:`<path d="M29 37.5h6" stroke="#2b1b17" stroke-width="1.6" stroke-linecap="round"/>`,
  o:`<ellipse cx="32" cy="37.5" rx="2" ry="2.4" fill="#7a2a2a"/>`,
  smirk:`<path d="M28 37.5q4 1 8-2" stroke="#2b1b17" stroke-width="1.6" fill="none" stroke-linecap="round"/>`}[mo];
 P.push(E,M);
 if(o.blush)P.push(`<circle cx="23.5" cy="35" r="2.2" fill="#ff8a8a" opacity=".45"/><circle cx="40.5" cy="35" r="2.2" fill="#ff8a8a" opacity=".45"/>`);
 // accessories
 for(const a of o.acc||[]){
  if(a==='glasses')P.push(`<g fill="none" stroke="#2b1b17" stroke-width="1.5"><circle cx="27" cy="30" r="4"/><circle cx="37" cy="30" r="4"/><path d="M31 30h2M23 29l-4-1M41 29l4-1"/></g>`);
  if(a==='shades')P.push(`<path d="M21 27h22v2c0 4-2 6-5 6s-4-2-5-4h-2c-1 2-2 4-5 4s-5-2-5-6z" fill="#1a1a1a"/><path d="M24 29l3-1" stroke="#777" stroke-width="1"/>`);
  if(a==='mask')P.push(`<path d="M21 33h22v5c0 4-5 7-11 7s-11-3-11-7z" fill="#8fd0e6"/><path d="M21 34l-3-2M43 34l3-2M24 37h16M24 40h16" stroke="#5aa9c4" stroke-width="1"/>`);
  if(a==='scap')P.push(`<path d="M18 24c0-8 6-13 14-13s14 5 14 13c-4-2-9-3-14-3s-10 1-14 3z" fill="${o.cc||'#5fae9a'}"/><path d="M20 22h24" stroke="rgba(0,0,0,.15)" stroke-width="1.2"/>`);
  if(a==='ncap')P.push(`<path d="M22 18l2-7h16l2 7c-6-2-14-2-20 0z" fill="#fff"/><path d="M30 13h4M32 11v4" stroke="#ff6a4a" stroke-width="1.6"/>`);
  if(a==='lamp')P.push(`<path d="M19 22c4-3 9-4 13-4s9 1 13 4" stroke="#3a3a3a" stroke-width="2.4" fill="none"/><circle cx="32" cy="18" r="4" fill="#ffe27a" stroke="#3a3a3a" stroke-width="1.4"/>`);
  if(a==='beard')P.push(`<path d="M20 33c1 9 6 13 12 13s11-4 12-13c-2 3-6 4-12 4s-10-1-12-4z" fill="${o.bc||'#d8d2c8'}"/><path d="M28 38q4 2 8 0" stroke="#7a6a5a" stroke-width="1.4" fill="none"/>`);
  if(a==='loupe')P.push(`<circle cx="38" cy="30" r="5.5" fill="rgba(180,220,255,.45)" stroke="#2b1b17" stroke-width="1.8"/><path d="M42 34l5 5" stroke="#2b1b17" stroke-width="2.4" stroke-linecap="round"/>`);
  if(a==='coffee')P.push(`<path d="M44 50h10l-1.5 12h-7z" fill="#fff" stroke="#6b4a3a" stroke-width="1.2"/><path d="M44 53h10" stroke="#a0522d" stroke-width="2.4"/><path d="M47 47q1-2 0-4M51 47q1-2 0-4" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/>`);
  if(a==='band')P.push(`<path d="M19 23c4-2 8-3 13-3s9 1 13 3v3c-4-2-8-3-13-3s-9 1-13 3z" fill="#fff"/>`);
  if(a==='bandaid')P.push(`<rect x="38" y="33" width="7" height="3.5" rx="1.6" transform="rotate(-25 41 35)" fill="#e9c08f"/>`);
  if(a==='bow')P.push(`<path d="M40 14l6-4v8zM40 14l-6-4v8z" fill="#ff8fb1"/><circle cx="40" cy="14" r="1.6" fill="#e06a92"/>`);
  if(a==='pen')P.push(`<path d="M46 24l3-8" stroke="#2f6fd0" stroke-width="2.2" stroke-linecap="round"/>`);
  if(a==='zz')P.push(`<text x="47" y="16" font-size="9" font-weight="700" fill="#fff" font-family="sans-serif">z</text><text x="52" y="10" font-size="7" font-weight="700" fill="#fff" font-family="sans-serif">z</text>`);
  if(a==='tooth')P.push(`<path d="M47 49c-2 0-3 2-2 5l1 6c.2 1 1.2 1 1.4 0l.6-3h1l.6 3c.2 1 1.2 1 1.4 0l1-6c1-3 0-5-2-5-1 0-1 .6-2 .6s-1-.6-2-.6z" fill="#fff" stroke="#888" stroke-width=".8"/>`);
  if(a==='pill')P.push(`<rect x="44" y="52" width="12" height="6" rx="3" transform="rotate(-30 50 55)" fill="#ff6a4a"/><path d="M50 52l0 6" transform="rotate(-30 50 55)" stroke="#fff" stroke-width="1.2"/>`);
  if(a==='fangs')P.push(`<path d="M29.5 37.4l1 2.6 1-2.4M32.5 37.6l1 2.4 1-2.6" fill="#fff"/>`);
  if(a==='wizhat')P.push(`<path d="M14 22c6-3 12-4 18-4s12 1 18 4c-3 2-10 3-18 3s-15-1-18-3z" fill="${o.hat||'#3a3aa0'}"/><path d="M20 21L34 0l2 4 8 16c-4 1-8 1.5-12 1.5S24 22 20 21z" fill="${o.hat||'#3a3aa0'}"/><path d="M27 10l1 2 2 .2-1.5 1.4.4 2-1.9-1-1.9 1 .4-2-1.5-1.4 2-.2zM37 15l.7 1.4 1.4.1-1 1 .3 1.4-1.4-.7-1.3.7.3-1.4-1-1 1.4-.1z" fill="#ffd34d"/>`);
  if(a==='witch')P.push(`<path d="M10 22c7-3 14-4 22-4s15 1 22 4c-4 2-12 3-22 3s-18-1-22-3z" fill="${o.hat||'#2a1a3a'}"/><path d="M20 21l10-18c3 0 4 3 6 6l8 12c-4 1-8 1.5-12 1.5S24 22 20 21z" fill="${o.hat||'#2a1a3a'}"/><path d="M21 19c7 2 15 2 22 0v2c-7 2-15 2-22 0z" fill="#8a3ac4"/>`);
  if(a==='hood')P.push(`<path d="M15 38c-3-15 5-27 17-27s20 12 17 27c-2-9-3-15-5-17-3-2-8-3-12-3s-9 1-12 3c-2 2-3 8-5 17z" fill="${o.hood||'#f4ede1'}"/><path d="M32 11v6" stroke="${o.trim||'#ffd34d'}" stroke-width="1.6"/>`);
  if(a==='helmet')P.push(`<path d="M17 30c0-11 7-18 15-18s15 7 15 18h-4c0-5-5-8-11-8s-11 3-11 8z" fill="#c2ccd8" stroke="#6a7a8a" stroke-width="1"/><path d="M32 12V7c4 0 8 2 9 6z" fill="${o.plume||'#c42a3a'}"/><path d="M32 12v10" stroke="#6a7a8a" stroke-width="1.6"/>`);
  if(a==='circlet')P.push(`<path d="M19 23c4-2 8-3 13-3s9 1 13 3" stroke="#7ac46a" stroke-width="2" fill="none"/><path d="M24 20c1-2 3-3 4-2-1 1-3 2-4 2zM36 18c2-1 4 0 4 2-1 0-3-1-4-2zM31 19l1-3 1 3-1 1z" fill="#7ac46a"/>`);
  if(a==='halo')P.push(`<ellipse cx="32" cy="8" rx="10" ry="3" fill="none" stroke="#ffd34d" stroke-width="2.4"/>`);
  if(a==='horns')P.push(`<path d="M22 19c-3-3-4-8-2-12 1 4 4 6 6 8zM42 19c3-3 4-8 2-12-1 4-4 6-6 8z" fill="${o.horn||'#3a2a2a'}"/>`);
  if(a==='dhorns')P.push(`<path d="M21 20c-6-2-9-7-8-13 3 5 7 6 11 7zM43 20c6-2 9-7 8-13-3 5-7 6-11 7z" fill="${o.horn||'#e8d8b8'}" stroke="rgba(0,0,0,.2)" stroke-width="1"/>`);
  if(a==='goggles')P.push(`<path d="M18 20h28" stroke="#5a3a2a" stroke-width="3"/><circle cx="26" cy="20" r="4.2" fill="#8fd0e6" stroke="#b8860b" stroke-width="1.6"/><circle cx="38" cy="20" r="4.2" fill="#8fd0e6" stroke="#b8860b" stroke-width="1.6"/>`);
  if(a==='longbeard')P.push(`<path d="M19 33c0 14 6 24 13 26 7-2 13-12 13-26-3 3-7 5-13 5s-10-2-13-5z" fill="${o.bc||'#f4ede1'}"/><path d="M27 37q5-2 10 0" stroke="${o.bc2||'#c9c2b8'}" stroke-width="2" fill="none"/>`);
  if(a==='potion')P.push(`<path d="M46 50h6v3l3 5a3 3 0 0 1-2.6 4.4h-6.8A3 3 0 0 1 43 58l3-5z" fill="${o.pot||'#c46ae0'}" stroke="#fff" stroke-width="1"/><path d="M45.5 49h7" stroke="#8a5a3a" stroke-width="2"/><circle cx="48" cy="58" r="1" fill="#fff"/><circle cx="50.5" cy="56" r=".8" fill="#fff"/>`);
  if(a==='orb')P.push(`<circle cx="44" cy="56" r="6" fill="${o.orb||'#7ac4e8'}" opacity=".9"/><circle cx="42" cy="54" r="1.8" fill="#fff" opacity=".8"/>`);
  if(a==='slit')P.push(`<ellipse cx="27" cy="30" rx="2.4" ry="2.8" fill="#ffd34d"/><ellipse cx="37" cy="30" rx="2.4" ry="2.8" fill="#ffd34d"/><path d="M27 27.6v4.8M37 27.6v4.8" stroke="#1b0f12" stroke-width="1.2"/>`);
  if(a==='xray')P.push(`<rect x="43" y="46" width="13" height="16" rx="1.5" fill="#1d2a3a" stroke="#9ab" stroke-width="1"/><path d="M49.5 49v10M46 51h7M46 54h7M46 57h7" stroke="#cde" stroke-width="1"/>`);
 }
 return P.join('');
}
function avBeast(o){
 const P=[`<circle cx="32" cy="32" r="32" fill="${o.bg}"/>`],c=o.c,d=o.d||'rgba(0,0,0,.25)';
 const B={blob:`<path d="M12 40c-3-14 6-27 20-27s23 13 20 27c-2 10-10 16-20 16s-18-6-20-16z" fill="${c}"/>`,
  rod:`<rect x="10" y="20" width="44" height="30" rx="15" fill="${c}"/>`,
  spiky:`<g fill="${c}" stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M32 8v8M32 48v8M8 32h8M48 32h8M15 15l6 6M43 43l6 6M49 15l-6 6M21 43l-6 6"/><circle cx="8" cy="32" r="2.6"/><circle cx="56" cy="32" r="2.6"/><circle cx="32" cy="8" r="2.6"/><circle cx="32" cy="56" r="2.6"/><circle cx="15" cy="15" r="2.6"/><circle cx="49" cy="49" r="2.6"/><circle cx="49" cy="15" r="2.6"/><circle cx="15" cy="49" r="2.6"/></g><circle cx="32" cy="32" r="17" fill="${c}"/>`,
  mush:`<path d="M10 34c0-12 10-21 22-21s22 9 22 21z" fill="${c}"/><circle cx="20" cy="24" r="3" fill="rgba(255,255,255,.5)"/><circle cx="40" cy="20" r="2.4" fill="rgba(255,255,255,.5)"/><path d="M22 34h20v14a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4z" fill="#f4ede1"/>`,
  worm:`<path d="M10 48c4-10 10-10 14-4s10 6 14-2 10-12 14-6" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="50" cy="34" r="9" fill="${c}"/>`,
  cell:`<circle cx="32" cy="34" r="20" fill="${c}"/><path d="M14 30c-4-3-5-8-2-10M50 30c4-3 5-8 2-10M20 50c-3 3-4 7-2 9M44 50c3 3 4 7 2 9" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  drop:`<path d="M32 9c9 12 18 21 18 31a18 18 0 0 1-36 0c0-10 9-19 18-31z" fill="${c}"/>`,
  lumpy:`<g fill="${c}"><circle cx="22" cy="28" r="12"/><circle cx="40" cy="26" r="13"/><circle cx="32" cy="42" r="15"/><circle cx="18" cy="42" r="8"/><circle cx="47" cy="41" r="8"/></g>`,
  cube:`<path d="M14 24l18-9 18 9v20l-18 9-18-9z" fill="${c}"/><path d="M14 24l18 9 18-9M32 33v20" stroke="rgba(255,255,255,.55)" stroke-width="1.6" fill="none"/>`,
  neuron:`<path d="M32 34L12 16M32 34L52 14M32 34L10 46M32 34l24 14M32 34v24" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="32" r="14" fill="${c}"/>`,
  cloud:`<path d="M16 46a10 10 0 0 1 0-20 13 13 0 0 1 24-6 10 10 0 0 1 10 14 7 7 0 0 1-2 12z" fill="${c}"/>`,
  ghost:`<path d="M14 54V30c0-10 8-18 18-18s18 8 18 18v24l-6-5-6 5-6-5-6 5-6-5z" fill="${c}"/>`,
  paper:`<path d="M16 10h24l10 10v36H16z" fill="${c}"/><path d="M40 10v10h10" fill="rgba(0,0,0,.12)"/><path d="M21 46h22M21 50h16" stroke="rgba(0,0,0,.25)" stroke-width="1.6"/>`,
  armor:`<rect x="10" y="20" width="44" height="30" rx="15" fill="${c}"/><path d="M20 20v30M32 20v30M44 20v30" stroke="rgba(0,0,0,.25)" stroke-width="2"/><path d="M10 35h44" stroke="rgba(255,255,255,.35)" stroke-width="2"/>`}[o.b];
 P.push(B);
 // extras behind face
 for(const x of o.x||[]){
  if(x==='horns')P.push(`<path d="M18 20l-6-12 12 6zM46 20l6-12-12 6z" fill="#f4ede1"/>`);
  if(x==='bolt')P.push(`<path d="M30 48l-4 10 8-6-2 10" stroke="#ffe27a" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M42 46l-3 7 5-3-1 6" stroke="#ffe27a" stroke-width="2" fill="none"/>`);
  if(x==='qm')P.push(`<text x="8" y="18" font-size="12" font-weight="700" fill="#fff" opacity=".8" font-family="serif">?</text><text x="50" y="14" font-size="10" font-weight="700" fill="#fff" opacity=".7" font-family="serif">?</text><text x="52" y="58" font-size="9" font-weight="700" fill="#fff" opacity=".6" font-family="serif">?</text>`);
  if(x==='cape')P.push(`<path d="M8 64l8-20h32l8 20z" fill="#7a1020"/>`);
  if(x==='spots')P.push(`<circle cx="22" cy="44" r="2.4" fill="${d}"/><circle cx="44" cy="46" r="3" fill="${d}"/><circle cx="40" cy="20" r="2" fill="${d}"/>`);
  if(x==='fur')P.push(`<path d="M12 40l-4 2 4 1M52 40l4 2-4 1M18 52l-2 4 4-2M46 52l2 4-4-2" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`);
  if(x==='flag')P.push(`<path d="M10 34c-4 2-6 6-4 10M54 34c4 2 6 6 4 10" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
 }
 const ey=o.e||'two',m=o.m||'grin';
 const E={two:`<circle cx="25" cy="32" r="5" fill="#fff"/><circle cx="39" cy="32" r="5" fill="#fff"/><circle cx="26" cy="33" r="2.4" fill="#1b0f12"/><circle cx="40" cy="33" r="2.4" fill="#1b0f12"/>`,
  angry:`<circle cx="25" cy="33" r="4.5" fill="#fff"/><circle cx="39" cy="33" r="4.5" fill="#fff"/><circle cx="26" cy="34" r="2.2" fill="#1b0f12"/><circle cx="38" cy="34" r="2.2" fill="#1b0f12"/><path d="M19 26l10 4M45 26l-10 4" stroke="#1b0f12" stroke-width="2.6" stroke-linecap="round"/>`,
  one:`<circle cx="32" cy="30" r="8" fill="#fff"/><circle cx="33" cy="31" r="4" fill="#1b0f12"/><circle cx="34.5" cy="29.5" r="1.3" fill="#fff"/>`,
  glow:`<path d="M21 31l8 2-8 2zM43 31l-8 2 8 2z" fill="#ffe27a"/>`,
  sleepy:`<path d="M21 33q4 3 8 0M35 33q4 3 8 0" stroke="#1b0f12" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  dizzy:`<path d="M22 29l6 6M28 29l-6 6M36 29l6 6M42 29l-6 6" stroke="#1b0f12" stroke-width="2" stroke-linecap="round"/>`,
  three:`<circle cx="22" cy="32" r="3.6" fill="#fff"/><circle cx="32" cy="27" r="4" fill="#fff"/><circle cx="42" cy="32" r="3.6" fill="#fff"/><circle cx="22.6" cy="32.6" r="1.7" fill="#1b0f12"/><circle cx="32.6" cy="27.6" r="1.9" fill="#1b0f12"/><circle cx="42.6" cy="32.6" r="1.7" fill="#1b0f12"/>`}[ey];
 const M={grin:`<path d="M24 41q8 7 16 0z" fill="#1b0f12"/><path d="M27 41l2 3 2-3 2 3 2-3 2 3 2-3" fill="#fff"/>`,
  fang:`<path d="M24 41q8 5 16 0" stroke="#1b0f12" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M27 42l1.5 4 1.5-3.5M35 42l1.5 3.5 1.5-4" fill="#fff"/>`,
  smile:`<path d="M26 41q6 5 12 0" stroke="#1b0f12" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  zig:`<path d="M23 42l3-3 3 3 3-3 3 3 3-3 3 3" stroke="#1b0f12" stroke-width="2" fill="none" stroke-linejoin="round"/>`,
  o:`<ellipse cx="32" cy="43" rx="3.4" ry="4" fill="#1b0f12"/>`,
  tongue:`<path d="M25 41q7 6 14 0z" fill="#1b0f12"/><path d="M30 43q2 5 5 0z" fill="#ff8a9a"/>`}[m];
 P.push(E,M);
 for(const x of o.x||[]){
  if(x==='crown')P.push(`<path d="M20 16l3-9 5 6 4-8 4 8 5-6 3 9z" fill="#ffd34d" stroke="#b8860b" stroke-width="1"/><circle cx="32" cy="10" r="1.6" fill="#ff6a4a"/>`);
  if(x==='cap')P.push(`<path d="M18 18h28l-3-8H21z" fill="#1b2a3a"/><path d="M14 18h36" stroke="#1b2a3a" stroke-width="2.4"/><path d="M44 12l6 8" stroke="#ffd34d" stroke-width="1.4"/>`);
  if(x==='shield')P.push(`<path d="M46 40l9 3v6c0 5-4 8-9 9-5-1-9-4-9-9v-6z" fill="#9aa8b8" stroke="#3a4a5a" stroke-width="1.2"/><path d="M42 49l3 3 6-6" stroke="#1b2a3a" stroke-width="1.6" fill="none"/>`);
  if(x==='scythe')P.push(`<path d="M52 6v52" stroke="#6b4a3a" stroke-width="2.4"/><path d="M52 8c-10 0-18 6-20 14 6-5 13-7 20-6z" fill="#c9d1d9"/>`);
  if(x==='hood')P.push(`<path d="M10 40c0-18 10-30 22-30s22 12 22 30c-4-12-12-18-22-18s-18 6-22 18z" fill="#1b1418"/>`);
  if(x==='glasses')P.push(`<g fill="none" stroke="#1b0f12" stroke-width="1.6"><circle cx="25" cy="32" r="6"/><circle cx="39" cy="32" r="6"/><path d="M31 32h2"/></g>`);
  if(x==='sweat')P.push(`<path d="M50 20c2 3 3 5 1.5 6.5S48 26 48.5 24z" fill="#8fd0e6"/>`);
  if(x==='zz')P.push(`<text x="46" y="16" font-size="10" font-weight="700" fill="#fff" font-family="sans-serif">z</text><text x="52" y="9" font-size="8" font-weight="700" fill="#fff" font-family="sans-serif">z</text>`);
  if(x==='mono')P.push(`<circle cx="39" cy="32" r="6" fill="none" stroke="#ffd34d" stroke-width="1.6"/><path d="M45 33q3 6 2 12" stroke="#ffd34d" stroke-width="1" fill="none"/>`);
 }
 return P.join('');
}
const PEOPLE={
 student:['醫學生',{bg:'#6a9fd8',hair:'short',acc:['glasses'],eyes:'dot',mouth:'smile',steth:1}],
 surgeon:['外科醫師',{bg:'#2f8f7a',body:'scrub',hair:'short',acc:['scap','mask'],eyes:'wide',cc:'#5fae9a'}],
 nurse:['護理師',{bg:'#e889a6',body:'scrub',sc:'#8fb6e6',hair:'bun',hc:'#5a3a2a',acc:['ncap'],eyes:'happy',mouth:'smile',blush:1}],
 patho:['病理學家',{bg:'#8a6bc4',hair:'side',hc:'#1b1b1b',acc:['loupe'],eyes:'dot',mouth:'smirk'}],
 pharma:['藥師',{bg:'#f0a35e',hair:'pony',hc:'#2b1b17',acc:['pill'],eyes:'wink',mouth:'smile',blush:1,skin:1}],
 prof:['老教授',{bg:'#9b8a6a',hair:'bald',hc:'#d8d2c8',acc:['glasses','beard'],eyes:'dot',mouth:'smile'}],
 owl:['熬夜學霸',{bg:'#3b4a7a',body:'sweater',sc:'#7a5ac4',hair:'messy',acc:['coffee','zz'],eyes:'tired',mouth:'flat'}],
 ortho:['骨科醫師',{bg:'#c45a4a',body:'scrub',sc:'#4a6fb0',hair:'short',hc:'#6b3d22',acc:['lamp','bandaid'],eyes:'dot',mouth:'grin',skin:2}],
 dentist:['牙醫',{bg:'#5ab0c8',hair:'curly',hc:'#3a2418',acc:['mask','tooth'],eyes:'happy',skin:1}],
 captain:['足球隊長',{bg:'#3a8a4a',body:'jersey',hair:'messy',hc:'#2b1b17',acc:['band'],eyes:'dot',mouth:'grin',skin:1}],
 peds:['小兒科醫師',{bg:'#f2c14e',hair:'long',hc:'#8a4a2a',acc:['bow'],eyes:'happy',mouth:'grin',blush:1,steth:1}],
 radio:['放射科醫師',{bg:'#2a2a3a',hair:'side',hc:'#c9c2b8',acc:['shades','xray'],mouth:'smirk',skin:2}]
};
const FANTASY={
 healer:['治癒法師',{bg:'#3a6a8a',body:'robe',sc:'#f4ede1',hair:'long',hc:'#e8c070',acc:['hood','orb'],eyes:'happy',mouth:'smile',blush:1,item:'staff',gem:'#86d6bf'}],
 elf:['精靈藥師',{bg:'#2f6a4a',body:'robe',sc:'#3a8a5a',hair:'long',hc:'#f0dc9a',ears:'elf',acc:['circlet','potion'],eyes:'dot',mouth:'smile',pot:'#86d6bf'}],
 paladin:['聖騎士',{bg:'#2a3a5a',body:'armor',hair:'short',hc:'#6b3d22',acc:['helmet'],eyes:'dot',mouth:'flat',cape:'#2a4ab0',skin:1}],
 alchem:['煉金術士',{bg:'#5a3a1a',body:'coat',hair:'messy',hc:'#c45a2a',acc:['goggles','potion','bandaid'],eyes:'wide',mouth:'grin',pot:'#c46ae0'}],
 archmage:['大巫師',{bg:'#1a1a4a',body:'robe',sc:'#3a3aa0',hair:'bald',hc:'#e8e8e8',acc:['wizhat','longbeard'],eyes:'dot',mouth:'smile',item:'staff',gem:'#ffd34d'}],
 vampire:['吸血鬼伯爵',{bg:'#2a0a14',body:'collar',hair:'side',hc:'#14080c',skinC:'#e8dcd8',acc:['fangs'],eyes:'dot',mouth:'smirk',cape:'#5a0a1a'}],
 kitsune:['狐耳巫女',{bg:'#c45a3a',body:'shrine',hair:'long',hc:'#f0a050',ears:'fox',eyes:'happy',mouth:'smile',blush:1}],
 angel:['天使護士',{bg:'#8ab0e0',body:'scrub',sc:'#f4ede1',hair:'bun',hc:'#f0dc9a',wings:'#ffffff',acc:['halo','ncap'],eyes:'happy',mouth:'grin',blush:1}],
 imp:['小惡魔學者',{bg:'#3a1a4a',body:'sweater',sc:'#5a2a6a',hair:'short',hc:'#2a1a2a',skinC:'#c47ab0',acc:['horns','glasses','fangs'],eyes:'dot',mouth:'smirk',wings:'#3a1a3a'}],
 dwarf:['矮人藥劑師',{bg:'#6a4a2a',body:'sweater',sc:'#7a5a3a',hair:'bald',hc:'#c45a2a',acc:['helmet','longbeard','potion'],bc:'#c45a2a',bc2:'#8a3a1a',plume:'#ffd34d',eyes:'dot',mouth:'smile',pot:'#ff6a4a',skin:1}],
 dragon:['龍族少年',{bg:'#2a4a3a',body:'armor',hair:'messy',hc:'#2a6a4a',acc:['dhorns','slit'],eyes:'none',mouth:'grin',scales:'#3a8a5a',cape:'#1a5a3a'}],
 witch:['魔藥女巫',{bg:'#7a4a9a',body:'robe',sc:'#4a2a6a',hair:'long',hc:'#8a4ac4',acc:['witch','potion'],eyes:'wink',mouth:'smirk',pot:'#7ae0a0',item:'wand'}]
};
const BOSS_AV={
 10:{bg:'#6b5a4a',b:'lumpy',c:'#c9a27a',d:'#8a6a4a',e:'angry',m:'fang',x:['fur','spots']},
 20:{bg:"#1b1020",b:"ghost",c:"#7a5ab0",e:'glow',m:'zig',x:['hood']},
 30:{bg:'#3a5a3a',b:'worm',c:'#d68a9a',e:'one',m:'tongue',x:['crown']},
 40:{bg:'#24303f',b:'cloud',c:'#8a9ab0',e:'angry',m:'o',x:['bolt']},
 50:{bg:'#3a0a14',b:'blob',c:'#c42a3a',e:'angry',m:'grin',x:['cape','crown','horns']},
 60:{bg:'#4a3a5a',b:'lumpy',c:'#b07ac4',d:'#7a4a8a',e:'three',m:'grin',x:['spots']},
 70:{bg:'#5a4a2a',b:'cube',c:'#f4ede1',e:'sleepy',m:'tongue',x:['crown','sweat']},
 80:{bg:'#2a3440',b:'cloud',c:'#c9d1d9',e:'dizzy',m:'o',x:['qm']},
 90:{bg:'#2a3a3a',b:'armor',c:'#7aa0a0',e:'angry',m:'fang',x:['shield']},
 100:{bg:'#14080c',b:'paper',c:'#f4ede1',e:'glow',m:'grin',x:['horns','crown','scythe']}
};
const CH_AV=[
 {b:'blob',c:['#8ad08a','#d0c060','#7ac0d0','#e0a070','#a08ad0','#e08aa0','#90d0b0','#c0b080','#d09060']},
 {b:'spiky',c:['#e07a7a','#7aa0e0','#e0b07a','#a07ae0','#7ae0b0','#e07ab0','#b0e07a','#7ad0e0','#e0907a']},
 {b:'mush',c:['#d0a060','#c0605a','#a0c060','#806ab0','#e0c070','#7ab0a0','#b0706a','#c08ad0','#90a0c0'],alt:'worm'},
 {b:'cell',c:['#e0c07a','#7ab0e0','#e09a7a','#b0a0e0','#7ae0c0','#e07a8a','#c0e07a','#d0a0c0','#a0c0e0']},
 {b:'drop',c:['#d0504a','#e0705a','#b03a3a','#e08a6a','#c0404a','#a03040','#e06a5a','#c05a4a','#d0605a']},
 {b:'lumpy',c:['#c48ad0','#a07ac0','#d09ac4','#b08ab0','#c07aa0','#9a7ab0','#d0a0d0','#b090c0','#a080b0']},
 {b:'cube',c:['#f4ede1','#f0e0c0','#e8d8b8','#f4e8d0','#ece0c8','#f0e4cc','#e4d4b4','#f4ecd8','#e8dcc0']},
 {b:'neuron',c:['#7ab0e0','#a07ae0','#7ae0d0','#e0a07a','#c07ae0','#7a90e0','#e07ab0','#90e07a','#7ad0e0']},
 {b:'armor',c:['#7aa0a0','#8a9ab0','#a0a07a','#7a8aa0','#90a090','#a08a7a','#7aa08a','#9a8ab0','#8aa0b0']},
 {b:'paper',c:['#f4ede1','#f0e8d8','#ece4d4','#f4f0e4','#e8e0d0','#f0ecdc','#ece8dc','#f4ece0','#e4dcc8'],alt:'ghost'}];
const EYES=['two','angry','one','sleepy','three','dizzy','two','angry','one'],MOUTHS=['grin','fang','smile','tongue','o','zig','smile','grin','fang'],XS=[[],['spots'],['glasses'],['zz'],['sweat'],[],['mono'],['cap'],['spots']];
function enemyAv(n){if(BOSS_AV[n])return avBeast(BOSS_AV[n]);const ch=Math.floor((n-1)/10),k=(n-1)%10,C=CH_AV[ch];
 const b=C.alt&&k%2?C.alt:C.b;return avBeast({bg:['#2a3a2a','#2a2440','#3a3424','#243440','#3a1a1a','#2a1a3a','#3a3020','#1a2a3a','#1a2a2a','#2a1418'][ch],b,c:C.c[k],e:EYES[k],m:MOUTHS[k],x:XS[k]})}

const PICK_GRP=[['醫院人物',Object.keys(PEOPLE)],['奇幻角色',Object.keys(FANTASY)]];Object.assign(PEOPLE,FANTASY);
const avKey=k=>(PEOPLE[k]||/^e(0|[1-9][0-9]?|100)$/.test(String(k)))?k:'student';
const avName=k=>PEOPLE[k]?PEOPLE[k][0]:'';
const avSvg=k=>{k=avKey(k);if(PEOPLE[k])return avPerson(PEOPLE[k][1]);const n=+k.slice(1);return n?enemyAv(n):avBeast({bg:'#2a1418',b:'ghost',c:'#f4ede1',e:'two',m:'o',x:['qm']})};
const av=(k,cls='av')=>`<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 64 64">${avSvg(k)}</svg></span>`;
const ic=(k,cls='i')=>`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
const HP=50,MATCH=180000,T_PICK=15000,T_ANS=20000,T_QUICK=8000,T_REV=5000;
const EFF={
 atk:{n:'攻擊',d:'答錯扣 10 血',w:34,dmg:10,back:3},
 heavy:{n:'重擊',d:'答錯扣 16 血，但答對反彈 6',w:16,dmg:16,back:6},
 drain:{n:'吸血',d:'答錯扣 8 血，你回 8 血',w:15,dmg:8,back:3,heal:8},
 quick:{n:'速攻',d:'只給 8 秒，答錯扣 10 血',w:11,dmg:10,back:3},
 shield:{n:'護盾',d:'答錯扣 6 血；不管對錯，你都得到護盾，下次受傷減半',w:8,dmg:6,back:3,guard:1},
 poison:{n:'中毒',d:'答錯扣 4 血並中毒，之後 3 回合每回合扣 3 血',w:8,dmg:4,back:3,psn:3},
 elim:{n:'刪去法',d:'答錯扣 8 血；也可以留著，自己作答時刪掉一個錯的選項',w:5,dmg:8,back:3},
 swap:{n:'換牌',d:'答錯扣 8 血，出完把你其他手牌全部換新',w:3,dmg:8,back:3}
};
const BASE=['atk','heavy','drain','quick'];
const SK={regen:{n:'肉芽腫',d:'每回合回 2 血'},nodrain:{n:'免疫抑制',d:'你的吸血回血和護盾沒有效果'},parasite:{n:'寄生',d:'他出的牌你答錯會中毒 2 回合'},storm:{n:'風暴',d:'每回合雙方各扣 2 血'},shock:{n:'休克',d:'你作答和蓄力只有 12 秒'},capsule:{n:'包膜',d:'開場有護盾，每 3 回合再長一次'},resist:{n:'胰島素阻抗',d:'你出的牌他答對時，反擊變 1.5 倍'},fog:{n:'迷霧',d:'你看不到手牌上的題目，蓄力時才看得到'},mdr:{n:'抗藥',d:'你的重擊對他只有一半傷害'}};
const BOSS_SK={10:['regen'],20:['nodrain'],30:['parasite'],40:['storm'],50:['shock'],60:['capsule'],70:['resist'],80:['fog'],90:['mdr']};
const TITLES={10:'抗結核鬥士',20:'免疫守護者',30:'驅蟲大師',40:'風暴止息者',50:'急救英雄',60:'腫瘤剋星',70:'代謝調控師',80:'記憶之光',90:'抗藥終結者',100:'考古題之神'};
const ttKey=k=>TITLES[+k]?+k:0;
const ttText=k=>TITLES[ttKey(k)]||'';
function bossSkills(n){if(n===100){const k=shuffle(Object.keys(SK));return k.slice(0,2)}return BOSS_SK[n]||[]}
const T_SHOCK=12000;
const L='ABCDE';
/* ---------- stage mode: 100 levels in 10 chapters, the computer gets tougher each level ---------- */
const CHAPTERS=["細菌入門", "病毒來襲", "黴菌與寄生蟲", "發炎與免疫", "血液與循環", "腫瘤", "代謝與內分泌", "神經", "抗藥性", "考場"];
const STAGES=["史萊姆細菌", "葡萄球菌", "鏈球菌", "大腸桿菌", "沙門氏菌", "幽門桿菌", "肺炎鏈球菌", "綠膿桿菌", "破傷風梭菌", "結核巨獸", "鼻病毒", "流感病毒", "腺病毒", "輪狀病毒", "諾羅病毒", "皰疹病毒", "EB 病毒", "B 肝病毒", "HPV 幽靈", "HIV 暗影", "念珠菌", "麴菌魔像", "隱球菌", "毛黴菌", "蛔蟲", "鉤蟲", "絛蟲", "瘧原蟲", "阿米巴變形怪", "血吸蟲之王", "組織胺小鬼", "補體戰士", "嗜中性球暴徒", "巨噬細胞", "肉芽腫守衛", "過敏原精靈", "IgE 法師", "自體抗體騎士", "狼瘡術士", "細胞激素風暴", "自由基幽靈", "脂肪斑塊", "血栓守衛", "栓子飛彈", "梗塞陰影", "動脈瘤炸彈", "出血惡魔", "DIC 巨獸", "休克漩渦", "敗血症暴君", "增生細胞", "化生石像", "異生斑點", "原位癌", "腺瘤蠕蟲", "致癌基因", "抑癌叛徒", "血管新生藤蔓", "轉移癌軍團", "腫瘤巨人", "高血糖史萊姆", "胰島素阻抗", "酮酸中毒", "甲狀腺風暴", "庫欣月臉", "腎上腺危象", "痛風結晶", "澱粉樣蛋白", "骨鬆蛀蟲", "代謝症候群巨人", "普利昂幽影", "類澱粉斑塊", "Tau 糾纏", "路易氏體", "脫髓鞘蛀蟲", "腦水腫", "中風黑影", "癲癇雷暴", "腦疝氣", "失智迷霧王", "抗藥性細菌", "MRSA 鐵甲兵", "VRE 盾衛", "ESBL 菌", "多重抗藥綠膿", "內毒素術士", "外毒素刺客", "生物膜堡壘", "超級細菌王", "全抗藥演化體", "細胞凋亡死神", "壞死巨蟒", "纖維化石魔", "多重器官衰竭", "選項陷阱獸", "冷門考點幽靈", "考古題巨龍", "熬夜疲勞魔", "整合考守門獸", "考古題終極魔王"];
const NST=STAGES.length;
function stageCfg(n){const boss=n%10===0,t=(n-1)/99,tn=1+(n-1)*19/99;return {n,name:STAGES[n-1],boss,hp:Math.round(24+(n-1)*.45+(boss&&n<100?8:0)+Math.max(0,16-(n-1)*.3)),acc:Math.min(.9,.35+t*.4+(boss&&n<100?.04:0)),pick:[Math.max(700,2600-tn*90),Math.max(1500,4400-tn*120)],ans:[Math.max(1500,5000-tn*150),Math.max(3000,11000-tn*350)],heavy:Math.min(.85,.15+tn*.035)}}
const stageBest=()=>Math.max(0,Math.min(NST,LS.get('stage',0)|0));
let DATA=[];
const cfg={tt:ttKey(LS.get('tt',0)),ava:avKey(LS.get('ava','student')),nick:LS.get('nick',''),subs:LS.get('subs',null),old:LS.get('old',false)};

/* ---------- question pool ---------- */
const getQ=id=>{const [s,i]=String(id).split(':').map(Number);const S=DATA[s];return S&&S.q[i]?{...S.q[i],sub:S.name}:null};
function pool(subs,old){const out=[];DATA.forEach((S,si)=>{if(!subs.includes(S.id))return;S.q.forEach((q,qi)=>{if(old||!q.old)out.push(si+':'+qi)})});return out}
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function randEff(keys){keys=keys||Object.keys(EFF);let r=Math.random()*keys.reduce((t,k)=>t+EFF[k].w,0);for(const k of keys){if((r-=EFF[k].w)<0)return k}return keys[0]}
/* wrong-answer book (stage mode only) */
const wrongList=()=>{const v=LS.get('wrong',[]);return Array.isArray(v)?v.filter(id=>getQ(id)):[]};
function noteWrong(id,ok){let w=wrongList().filter(x=>x!==id);if(!ok)w.push(id);if(w.length>300)w=w.slice(-300);LS.set('wrong',w)}

/* ---------- engine (runs on the device that owns the match) ---------- */
let g=null;           // shared, published state
let H=null;           // owner-only: deck, match end, phase start
let phStart=0;        // local time the current phase began here
const mx=p=>(g&&g.max?g.max[p]:HP);
function draw(){if(!H.deck.length)H.deck=shuffle(g.wl?g.wl.slice():pool(g.subs,g.old));return {q:H.deck.pop(),e:randEff()}}
const has=k=>!!(g&&g.boss&&g.boss.includes(k));
function newGame(names,subs,old,keep,opt){
 opt=opt||{};
 const prev=g||{};
 g={st:'play',names,tt:(opt.tt||(keep&&prev.tt)||[cfg.tt,0]).map(ttKey),av:(opt.av||(keep&&prev.av)||[cfg.ava,'student']).map(avKey),subs,old,gp:keep?prev.gp:undefined,gtok:keep?prev.gtok:undefined,hp:opt.max?opt.max.slice():[HP,HP],max:opt.max?opt.max.slice():[HP,HP],lv:opt.lv||0,noClock:!!opt.noClock,wr:opt.wl?1:0,wl:opt.wl||null,boss:opt.boss||null,chg:!!opt.chg,sh:[0,opt.boss&&opt.boss.includes('capsule')?1:0],psn:[0,0],turn:0,cor:[0,0],tot:[0,0],hands:[[],[]],ph:{id:(prev.ph?.id||0)+1,k:'pick',a:Math.random()<.5?0:1,dur:T_PICK},left:opt.noClock?0:MATCH,res:null,hist:[],win:null,gid:Date.now()};
 H={deck:shuffle(opt.wl?opt.wl.slice():pool(subs,old)),end:opt.noClock?Infinity:Date.now()+MATCH};
 for(let p=0;p<2;p++)for(let i=0;i<4;i++)g.hands[p].push(draw());
 phStart=Date.now();
}
function phase(k,o={}){const now=Date.now();g.ph={id:g.ph.id+1,k,a:o.a??g.ph.a,c:o.c??null,dur:o.dur,cut:[]};g.left=g.noClock?0:Math.max(0,H.end-now);phStart=now}
const ansDur=(c,d)=>c.e==='quick'?T_QUICK:(d===0&&has('shock')?T_SHOCK:T_ANS);
function ePick(p,i){if(g.st!=='play'||g.ph.k!=='pick'||p!==g.ph.a)return false;const h=g.hands[p];if(!h[i])return false;const c=h.splice(i,1)[0];
 if(c.e==='swap')g.hands[p]=h.map(()=>draw());
 if(g.chg&&p===0){phase('chg',{c,dur:has('shock')?T_SHOCK:T_ANS});return true}
 phase('ans',{c,dur:ansDur(c,1-p)});return true}
function eCharge(p,ch){
 if(g.st!=='play'||g.ph.k!=='chg'||p!==0)return false;
 const c=g.ph.c,q=getQ(c.q),ok=!!q&&q.k.includes(ch);
 g.tot[0]++;if(ok)g.cor[0]++;g.hist.push({q:c.q,e:c.e,d:0,ch,ok,chg:1});if(g.hist.length>20)g.hist.shift();
 if(mode==='stage')noteWrong(c.q,ok);
 phase('ans',{c:{...c,pw:ok?1.5:1,pc:ch},dur:ansDur(c,1)});return true}
function eElim(p){
 if(g.st!=='play'||g.ph.k!=='ans'||p!==1-g.ph.a)return false;
 const h=g.hands[p],i=h.findIndex(c=>c.e==='elim'),q=getQ(g.ph.c.q);if(i<0||!q)return false;
 const cut=g.ph.cut||[],w=q.o.map((_,j)=>j).filter(j=>!q.k.includes(j)&&!cut.includes(j));if(w.length<=1)return false;
 h.splice(i,1);g.ph={...g.ph,cut:[...cut,w[Math.random()*w.length|0]]};return true}
function eAns(p,ch){
 if(g.st!=='play'||g.ph.k!=='ans'||p!==1-g.ph.a)return false;
 const a=g.ph.a,d=1-a,c=g.ph.c,q=getQ(c.q),E=EFF[c.e],ok=!!q&&q.k.includes(ch),N=g.names;
 const dd=[0,0],notes=[],fxl=[];let shU=[0,0];
 if(!g.sh)g.sh=[0,0];if(!g.psn)g.psn=[0,0];
 const hurt=(x,v,raw)=>{v=Math.round(v);if(!raw&&g.sh[x]&&v>0){v=Math.ceil(v/2);g.sh[x]=0;shU[x]=1}const t=Math.min(g.hp[x]+dd[x],v);dd[x]-=t;return t};
 const heal=(x,v)=>{if(g.hp[x]+dd[x]<=0)return 0;const t=Math.max(0,Math.min(mx(x)-(g.hp[x]+dd[x]),v));dd[x]+=t;return t}; // someone at 0 HP stays down: no regen or drain brings them back
 for(const x of [0,1])if(g.psn[x]>0){const t=hurt(x,3,true);g.psn[x]--;notes.push(`${N[x]} 毒發扣 ${t} 血`);fxl.push({k:'tick',p:x,v:t})}
 let main=0,healed=0;
 if(ok){main=hurt(a,E.back*(has('resist')&&a===0?1.5:1));if(has('resist')&&a===0)fxl.push({k:'resist',p:1})}
 else{let v=E.dmg*(c.pw||1);if(has('mdr')&&a===0&&c.e==='heavy')v/=2;main=hurt(d,v);
  if(E.heal&&!(has('nodrain')&&a===0))healed=heal(a,E.heal);
  if(E.psn){g.psn[d]=Math.max(g.psn[d],E.psn);notes.push(`${N[d]} 中毒了`);fxl.push({k:'psn',p:d})}
  else if(has('parasite')&&a===1){g.psn[0]=Math.max(g.psn[0],2);notes.push(`寄生：${N[0]} 中毒 2 回合`);fxl.push({k:'parasite',p:0})}}
 for(const x of [0,1])if(shU[x]){notes.push(`${N[x]} 的護盾擋掉一半`);fxl.push({k:'absorb',p:x})}
 if(E.guard){if(has('nodrain')&&a===0)notes.push('免疫抑制：護盾沒有效果');else{g.sh[a]=1;notes.push(`${N[a]} 得到護盾`);fxl.push({k:'guard',p:a})}}
 if(has('regen')){const t=heal(1,2);if(t){notes.push(`肉芽腫：${N[1]} 回 ${t} 血`);fxl.push({k:'regen',p:1,v:t})}}
 if(has('storm')){hurt(0,2,true);hurt(1,2,true);notes.push('風暴：雙方各扣 2 血');fxl.push({k:'storm'})}
 g.turn=(g.turn||0)+1;if(has('capsule')&&g.turn%3===0&&!g.sh[1]){g.sh[1]=1;notes.push(`包膜：${N[1]} 長出護盾`);fxl.push({k:'capsule',p:1})}
 g.hp[0]+=dd[0];g.hp[1]+=dd[1];g.tot[d]++;if(ok)g.cor[d]++;
 if(mode==='stage'&&d===0)noteWrong(c.q,ok);
 g.res={ch,ok,dd,main,healed,notes,fx:fxl};g.hist.push({q:c.q,e:c.e,d,ch,ok});
 if(g.hist.length>20)g.hist.shift();
 phase('rev',{c,dur:T_REV+(notes.length?1000:0)});return true}
/* everything a guest receives from the host is checked field by field: wrong types are dropped or clamped, so nothing from the network reaches the page as markup */
const FXK=['guard','absorb','psn','tick','parasite','regen','storm','capsule','resist'];
const In=(x,lo,hi,d)=>{const v=+x;return Number.isFinite(v)?Math.max(lo,Math.min(hi,Math.round(v))):(d??lo)};
const Sn=(x,n)=>typeof x==='string'?x.slice(0,n):'';
const two=(a,f)=>[f(Array.isArray(a)?a[0]:undefined),f(Array.isArray(a)?a[1]:undefined)];
const okCard=c=>{if(!c||typeof c!=='object'||typeof c.q!=='string'||!getQ(c.q)||typeof c.e!=='string'||!Object.prototype.hasOwnProperty.call(EFF,c.e))return null;const o={q:c.q,e:c.e};if(c.pw!=null)o.pw=c.pw===1.5?1.5:1;if(c.pc!=null)o.pc=In(c.pc,-1,5);return o};
function sanG(n){
 if(!n||typeof n!=='object'||!['wait','play','over'].includes(n.st))return null;
 const ph=n.ph&&typeof n.ph==='object'?n.ph:{};
 const o={st:n.st,gid:In(n.gid,0,9e15),names:two(n.names,x=>Sn(x,16)),av:two(n.av,avKey),tt:two(n.tt,ttKey),
  subs:Array.isArray(n.subs)?n.subs.filter(x=>typeof x==='string').slice(0,20).map(x=>x.slice(0,20)):[],old:!!n.old,
  gp:typeof n.gp==='string'?n.gp.slice(0,80):undefined,
  hp:two(n.hp,x=>In(x,-999,999,HP)),max:two(n.max,x=>In(x,1,999,HP)),lv:In(n.lv,0,NST),noClock:!!n.noClock,wr:n.wr?1:0,wl:null,
  boss:Array.isArray(n.boss)?n.boss.filter(k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(SK,k)).slice(0,3):null,
  chg:!!n.chg,sh:two(n.sh,x=>x?1:0),psn:two(n.psn,x=>In(x,0,9)),turn:In(n.turn,0,1e6),cor:two(n.cor,x=>In(x,0,1e4)),tot:two(n.tot,x=>In(x,0,1e4)),
  hands:two(n.hands,h=>Array.isArray(h)?h.slice(0,8).map(okCard).filter(Boolean):[]),
  ph:{id:In(ph.id,0,9e15),k:['wait','pick','chg','ans','rev','end'].includes(ph.k)?ph.k:'wait',a:ph.a===1?1:0,c:ph.c?okCard(ph.c):null,dur:In(ph.dur,0,60000),
   cut:Array.isArray(ph.cut)?ph.cut.slice(0,4).map(x=>In(x,0,5)):[]},
  left:In(n.left,0,MATCH),res:null,
  hist:Array.isArray(n.hist)?n.hist.slice(-20).map(h=>h&&typeof h==='object'&&getQ(h.q)&&EFF[h.e]?{q:h.q,e:h.e,d:h.d===1?1:0,ch:In(h.ch,-1,5),ok:!!h.ok,...(h.chg?{chg:1}:{})}:null).filter(Boolean):[],
  win:[0,1,-1].includes(n.win)?n.win:null};
 if(n.res&&typeof n.res==='object'){const r=n.res;o.res={ch:In(r.ch,-1,5),ok:!!r.ok,dd:two(r.dd,x=>In(x,-999,999)),main:In(r.main,-999,999),healed:In(r.healed,0,999),
  notes:Array.isArray(r.notes)?r.notes.filter(x=>typeof x==='string').slice(0,10).map(x=>x.slice(0,80)):[],
  fx:Array.isArray(r.fx)?r.fx.slice(0,10).filter(f=>f&&FXK.includes(f.k)).map(f=>({k:f.k,...(f.p!=null?{p:f.p===1?1:0}:{}),...(f.v!=null?{v:In(f.v,0,99)}:{})})):[]}}
 if((o.ph.k==='chg'||o.ph.k==='ans'||o.ph.k==='rev')&&!o.ph.c)return null;
 return o}
function finish(){if(mode==='stage'&&!g.wr&&g.lv&&TITLES[g.lv]&&g.hp[1]<=0&&g.hp[0]>0&&g.lv>stageBest())g.newTt=g.lv;g.st='over';g.sh=[0,0];g.psn=[0,0];setTimeout(()=>{if(mode==='stage'&&g&&!g.wr&&g.win===0&&g.lv>stageBest())LS.set('stage',g.lv)},0);const [a,b]=g.hp;g.win=a!==b?(a>b?0:1):(g.cor[0]!==g.cor[1]?(g.cor[0]>g.cor[1]?0:1):-1);g.ph={...g.ph,id:g.ph.id+1,k:'end'}}
function eTick(now){
 if(!g||g.st!=='play')return false;
 const el=now-phStart,k=g.ph.k;
 if(now>=H.end&&k==='pick'){finish();return true}
 if(el<g.ph.dur)return false;
 if(k==='pick'){const h=g.hands[g.ph.a];return ePick(g.ph.a,Math.random()*h.length|0)}
 if(k==='chg')return eCharge(0,-1);
 if(k==='ans')return eAns(1-g.ph.a,-1);
 if(k==='rev'){
  if(g.hp[0]<=0||g.hp[1]<=0||now>=H.end){finish();return true}
  const a=g.ph.a;for(const x of [a,1-a])while(g.hands[x].length<4)g.hands[x].push(draw());
  phase('pick',{a:1-a,dur:T_PICK});return true}
 return false}

/* ---------- bot ---------- */
let bot={},paused=0;
const canPause=()=>mode==='stage'&&g&&g.st==='play';
function pauseGame(){if(!canPause()||paused)return;paused=Date.now();lastHtml='';render()}
function resumeGame(){if(!paused)return;const d=Date.now()-paused;paused=0;phStart+=d;if(bot.t)bot.t+=d;lastHtml='';render()}
function botTick(now){
 if(mode!=='stage'||!g||g.st!=='play')return false;
 const S=curCfg(),ph=g.ph;
 if(bot.id!==ph.id){const r=ph.k==='pick'?S.pick:S.ans;let t=r[0]+Math.random()*(r[1]-r[0]);if(ph.dur===T_QUICK)t=Math.min(t,T_QUICK*.4+Math.random()*T_QUICK*.5);bot={id:ph.id,t:now+t}}
 if(now<bot.t)return false;
 if(ph.k==='pick'&&ph.a===1){const h=g.hands[1];let i=-1;if(Math.random()<S.heavy){i=h.findIndex(c=>c.e==='heavy');if(i<0)i=h.findIndex(c=>c.e==='poison');if(i<0)i=h.findIndex(c=>c.e==='drain'||c.e==='quick')}if(i<0)i=Math.random()*h.length|0;return ePick(1,i)}
 if(ph.k==='ans'&&ph.a===0){const q=getQ(ph.c.q);let acc=S.acc;if(g.hands[1].some(c=>c.e==='elim')&&Math.random()<.6&&eElim(1))acc+=(1-acc)/3;const cut=g.ph.cut||[];let ch;if(Math.random()<acc)ch=q.k[0];else{const w=q.o.map((_,i)=>i).filter(i=>!q.k.includes(i)&&!cut.includes(i));ch=w[Math.random()*w.length|0]}return eAns(1,ch)}
 return false}

/* ---------- modes ---------- */
let mode='home';      // home | bot | local | online
let O=null;           // online session
let pending=null;     // guest's sent choice awaiting the host
const owner=()=>mode==='stage'||mode==='local'||(mode==='online'&&O?.role==='host');
function meIdx(){if(mode==='online')return O.role==='host'?0:(g&&g.gp===O.me?1:null);return 0}
function act(t,v){
 if(!g)return;
 if(owner()){
  const p=mode==='local'?(t==='pick'?g.ph.a:1-g.ph.a):0;
  const r=t==='pick'?ePick(p,v):t==='elim'?eElim(mode==='local'?1-g.ph.a:p):(g.ph.k==='chg'?eCharge(p,v):eAns(p,v));if(r){changed()}
 }else if(mode==='online'&&meIdx()===1){
  O.n++;if(t!=='elim')pending={ph:g.ph.id,t,v,at:Date.now()};O.gr.presence({act:{n:O.n,t,v,ph:g.ph.id}}).catch(()=>{});render()
 }}
function startStage(n){const S=stageCfg(n);mode='stage';bot={};newGame([nick(),S.name],cfg.subs,cfg.old,false,{av:[cfg.ava,'e'+n],max:[HP,S.hp],lv:n,noClock:true,chg:true,boss:S.boss?bossSkills(n):null});lastHtml='';render()}
const WCFG=()=>{const b=stageCfg(Math.max(1,Math.min(NST,stageBest())));return {...b,name:'錯題幽靈',boss:false,hp:40,acc:.5}};
const curCfg=()=>g&&g.wr?WCFG():stageCfg(g&&g.lv||1);
function startWrong(){const wl=wrongList();if(!wl.length)return;const S=WCFG();mode='stage';bot={};newGame([nick(),S.name],cfg.subs,cfg.old,false,{av:[cfg.ava,'e0'],max:[HP,S.hp],lv:0,noClock:true,chg:true,wl});lastHtml='';render()}
function changed(){if(mode==='online'&&O?.role==='host')publish();render()}
function publish(){if(!O?.gr||!g)return;const {gtok,wl,...pub}=g;O.gr.presence({g:pub,nick:cfg.nick||'房主',role:'host'}).catch(()=>{})}

/* ---------- live two-player ----------
   Inside Claude: the page's room capability (signed-in, invited people).
   Anywhere else (GitHub Pages): a public MQTT message server relays every
   message, so it works on networks that block phone-to-phone links.
   Both give the game the same small API: lobby presence + join(name). */
let net='wait',room=null,roomState='wait',lobbyPeers=[],seeking=0,mq=null;
const nick=()=>(cfg.nick||'').trim().slice(0,16)||'同學';
const clean=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,20);
// several free public servers at once: each message goes through every one that is reachable, so one blocked or down server doesn't matter
const BROKERS=['wss://broker.hivemq.com:8884/mqtt','wss://broker.emqx.io:8084/mqtt'],TOPIC='qcardduel-cmu-k8/';
const TE=new TextEncoder(),TD=new TextDecoder();
const b64=u=>{let s='';u.forEach(x=>s+=String.fromCharCode(x));return btoa(s)},unb64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const hex=u=>[...u].map(b=>b.toString(16).padStart(2,'0')).join('');
async function roomKey(secret){const m=await crypto.subtle.importKey('raw',TE.encode(secret),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt:TE.encode('qcardduel-room-v2'),iterations:120000,hash:'SHA-256'},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function roomTopic(secret){return hex(new Uint8Array(await crypto.subtle.digest('SHA-256',TE.encode('topic:'+secret))).slice(0,16))}
async function seal(key,obj){const iv=crypto.getRandomValues(new Uint8Array(12));const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,TE.encode(JSON.stringify(obj))));return JSON.stringify({x:b64(iv)+'.'+b64(c)})}
async function unseal(key,m){if(typeof m.x!=='string'||m.x.length>200000)return null;const [a,b]=m.x.split('.');if(!a||!b)return null;try{return JSON.parse(TD.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(a)},key,unb64(b))))}catch(e){return null}}
// quick match: each seeker shows a public key in the lobby; the two players derive the same room secret, which nobody watching the lobby can work out
let ecdh=null,ecdhPub='';
async function ecdhInit(){try{ecdh=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);ecdhPub=b64(new Uint8Array(await crypto.subtle.exportKey('raw',ecdh.publicKey)))}catch(e){ecdh=null;ecdhPub=''}}
async function ecdhSecret(pub){const k=await crypto.subtle.importKey('raw',unb64(pub),{name:'ECDH',namedCurve:'P-256'},false,[]);return hex(new Uint8Array(await crypto.subtle.deriveBits({name:'ECDH',public:k},ecdh.privateKey,256)))}
function initRoom(){
 const isClaude=()=>!!(window.claude&&typeof window.claude.use==='function');
 if(isClaude())return initClaude();
 setTimeout(()=>{if(isClaude())initClaude();else initMqtt()},1200);
}
function lobbyWatch(r){
 r.onPeers(ch=>{lobbyPeers=ch.peers;if(seeking)tryMatch();homeStatus()},()=>{roomState='no';homeStatus()});
 r.presence({nick:nick(),seek:null}).catch(()=>{});
}
function initClaude(){
 net='claude';
 window.claude.use('room').then(r=>{
  if(!r){roomState='no';homeStatus();return}
  room=r;roomState='yes';homeStatus();lobbyWatch(r);
 }).catch(()=>{roomState='no';homeStatus()});
}
function initMqtt(){
 net='mqtt';
 const s=document.createElement('script');s.src='mqtt.min.js';
 s.onload=()=>{
  if(!window.mqtt){roomState='no';homeStatus();return}
  const id=Math.random().toString(36).slice(2,12)+Math.random().toString(36).slice(2,6);
  const cs=[];
  for(const url of BROKERS){try{cs.push(window.mqtt.connect(url,{clientId:'qcd_'+id+'_'+cs.length,clean:true,keepalive:15,reconnectPeriod:2500,connectTimeout:10000}))}catch(e){}}
  if(!cs.length){roomState='no';homeStatus();return}
  const client=multi(cs);
  mq=mqttNet(client,id);room=mq;ecdhInit();
  let first=true;
  client.on('connect',()=>{if(first){first=false;roomState='yes';lobbyWatch(room)}homeStatus();clock()});
  client.on('close',()=>{homeStatus();clock()});
  setTimeout(()=>{if(first){roomState='no';homeStatus()}},15000);
 };
 s.onerror=()=>{roomState='no';homeStatus()};
 document.head.appendChild(s);
}
function multi(cs){
 const h={};const emit=(e,...a)=>(h[e]||[]).forEach(f=>f(...a));
 const m={get connected(){return cs.some(c=>c.connected)},
  on(e,f){(h[e]=h[e]||[]).push(f)},
  publish(t,p){cs.forEach(c=>{if(c.connected)try{c.publish(t,p)}catch(e){}})},
  subscribe(f){m.subs.add(f);cs.forEach(c=>{if(c.connected)try{c.subscribe(f)}catch(e){}})},
  unsubscribe(f){m.subs.delete(f);cs.forEach(c=>{if(c.connected)try{c.unsubscribe(f)}catch(e){}})},
  subs:new Set()};
 m.state=cs.map(()=>'連線中');
 cs.forEach((c,i)=>{
  c.on('connect',()=>{m.state[i]='OK';m.subs.forEach(f=>{try{c.subscribe(f)}catch(e){}});emit('connect')});
  c.on('close',()=>{if(m.state[i]==='OK'||m.state[i]==='連線中')m.state[i]='斷線';emit('close')});
  c.on('offline',()=>{m.state[i]='離線'});
  c.on('message',(t,b)=>emit('message',t,b));
  c.on('error',e=>{m.state[i]='錯誤 '+String(e&&e.message||e).slice(0,60)});
 });
 return m}
function mqttNet(client,myId){
 const rooms=new Map();
 client.on('message',(topic,buf)=>{
  if(!topic.startsWith(TOPIC)||!buf||buf.length>120000)return;
  const rest=topic.slice(TOPIC.length),cut=rest.lastIndexOf('/');if(cut<0)return;
  const name=rest.slice(0,cut),id=rest.slice(cut+1),r=rooms.get(name);
  if(!r||id===myId)return;
  if(id.length>40||!r.allow(id))return;
  let m;try{m=JSON.parse(TD.decode(buf))}catch(e){return}
  if(!m||typeof m!=='object')return;
  if(r.key)unseal(r.key,m).then(d=>{if(d&&typeof d==='object')r.recv(id,d)});else r.recv(id,m);
 });
 client.on('connect',()=>rooms.forEach(r=>r.resub()));
 function mk(name,key,cap){
  const me={peer:myId,isMe:true,sameTab:true,kind:'viewer',guest:false,by:null,presence:{},updatedAt:Date.now()};
  const others=new Map(),byes=new Map(),seqs=new Map();let seq=0,hs=[],snap=Object.freeze([me]),t=null,dead=false;
  const topic=TOPIC+name+'/'+myId,rate=new Map();
  const fire=()=>{if(dead)return;snap=Object.freeze([me,...[...others.values()].map(v=>v.p)]);hs.forEach(h=>{try{h({peers:snap,joined:[],left:[],updated:[]})}catch(e){console.error(e)}})};
  const send=o=>{if(dead||!client.connected)return;if(key)seal(key,o).then(t=>{if(!dead)client.publish(topic,t)});else client.publish(topic,JSON.stringify(o))};
  const pub=()=>send({p:me.presence,s:++seq});
  // everyone re-sends their whole state every 2 s: a lost message heals itself, and silence means gone
  const beat=setInterval(()=>{pub();const now=Date.now();let ch=false;others.forEach((v,id)=>{if(now-v.seen>9000){others.delete(id);ch=true}});if(ch)fire()},2000);
  const r={name,key,
   allow(id){const now=Date.now();let w=rate.get(id);if(!w||now-w.t>4000){w={t:now,n:0};rate.set(id,w)}if(rate.size>600)rate.clear();return ++w.n<=24}, // a sender over 24 messages in 4 s is ignored for the rest of that window
   recv(id,m){
    if(m.bye){byes.set(id,Date.now());if(others.delete(id))fire();return}
    if(!m.p||typeof m.p!=='object')return;
    if(Date.now()-(byes.get(id)||0)<5000)return; // a late copy from another server
    if(typeof m.s==='number'){if(m.s<=(seqs.get(id)||0))return;seqs.set(id,m.s)} // an older copy that arrived late through the slower server
    const isNew=!others.has(id);if(isNew&&others.size>=cap)return; // a flood of fake players can't fill the list
    others.set(id,{seen:Date.now(),p:{peer:id,isMe:false,sameTab:false,kind:'viewer',guest:false,by:null,presence:m.p,updatedAt:Date.now()}});
    if(isNew)pub();
    fire()},
   lastSeen(){let x=0;others.forEach(v=>{x=Math.max(x,v.seen)});return x},
   resub(){client.subscribe(TOPIC+name+'/+');pub()},
   presence(patch){const p={...me.presence};for(const k in patch){if(patch[k]===null)delete p[k];else p[k]=patch[k]}me.presence=p;clearTimeout(t);t=setTimeout(pub,30);return Promise.resolve()},
   peers(){return snap},
   onPeers(h){hs.push(h);setTimeout(fire,0);return()=>{hs=hs.filter(x=>x!==h)}},
   connected(){return client.connected},
   leave(){if(dead)return Promise.resolve();try{if(client.connected){send({bye:1});client.unsubscribe(TOPIC+name+'/+')}}catch(e){}dead=true;clearInterval(beat);clearTimeout(t);rooms.delete(name);hs=[];return Promise.resolve()}};
  rooms.set(name,r);if(client.connected)r.resub();
  return r}
 const lobby=mk('lobby',null,300);
 return {client,myId,presence:lobby.presence,onPeers:lobby.onPeers,peers:lobby.peers,connected:()=>client.connected,
  join:async(name,secret)=>{if(!/^[a-z0-9][a-z0-9_.-]{0,47}$/.test(name))throw new Error('bad name');const sec=secret||('code:'+name);return mk('r/'+await roomTopic(sec),await roomKey(sec),8)}};
}
/* lobby pairing (same for both) */
const myPeer=ps=>ps.find(p=>p.isMe&&p.sameTab)?.peer;
function tryMatch(){
 const me=myPeer(lobbyPeers);if(!me)return;
 // someone already paired with me (they may have seen my search before I saw theirs)
 const inv=lobbyPeers.find(p=>!p.isMe&&p.presence?.mate===me&&typeof p.presence?.mroom==='string'&&/^m-[a-z0-9-]{1,45}$/.test(p.presence.mroom));
 if(inv){clearTimeout(matchT);seeking=0;room.presence({seek:null}).catch(()=>{});quickEnter(inv,inv.presence.mroom,me);return}
 clearTimeout(matchT);matchT=setTimeout(pairNow,700); // let the list settle so two people don't grab the same partner
}
let matchT=null;
function pairNow(){
 if(!seeking)return;const me=myPeer(lobbyPeers);if(!me)return;
 const inv=lobbyPeers.find(p=>!p.isMe&&p.presence?.mate===me&&typeof p.presence?.mroom==='string'&&/^m-[a-z0-9-]{1,45}$/.test(p.presence.mroom));
 if(inv){seeking=0;room.presence({seek:null}).catch(()=>{});quickEnter(inv,inv.presence.mroom,me);return}
 const s=lobbyPeers.filter(p=>p.kind==='viewer'&&typeof p.presence?.seek==='number'&&!p.presence?.mate&&(net!=='mqtt'||p.isMe||(typeof p.presence?.pk==='string'&&p.presence.pk.length<200))).sort((a,b)=>a.presence.seek-b.presence.seek||(a.peer<b.peer?-1:1));
 const i=s.findIndex(p=>p.peer===me);if(i<0)return;
 const mate=s[i%2===0?i+1:i-1];if(!mate)return;
 const name='m-'+[clean(me),clean(mate.peer)].sort().join('-');
 seeking=0;room.presence({seek:null,mate:mate.peer,mroom:name}).catch(()=>{});
 setTimeout(()=>room.presence({mate:null,mroom:null}).catch(()=>{}),20000);
 quickEnter(mate,name,me);
}
async function quickEnter(mate,name,me){
 let secret=null;
 if(net==='mqtt'){try{secret='ecdh:'+await ecdhSecret(mate.presence.pk)+':'+[me,mate.peer].sort().join('|')}catch(e){flash='配對失敗，再按一次快速配對。';lastHtml='';render();return}}
 enterRoom(name,me<mate.peer?'host':'guest',true,secret,me<mate.peer?me:mate.peer)}
async function enterRoom(name,role,quick,secret,hostId){
 try{
  if(!room)throw new Error('no room');
  if(!quick){flash=role==='host'?'建立房間中…':'加入房間中…';lastHtml='';render()}
  const gr=await room.join(name,secret);
  flash='';O={gr,name,role,quick,tok:Math.random().toString(36).slice(2,12),me:null,n:Date.now(),last:0,gone:false,peers:[],lastG:null,hostId:role==='guest'&&hostId?hostId:null};
  mode='online';g=null;pending=null;
  if(role==='host'){g={st:'wait',names:[nick(),''],av:[cfg.ava,'student'],tt:[cfg.tt,0],subs:cfg.subs,old:cfg.old,ph:{id:0,k:'wait'}};publish()}
  else gr.presence({nick:nick(),role:'guest',tok:O.tok,ava:cfg.ava,tt:cfg.tt}).catch(()=>{});
  gr.onPeers(onRoom,()=>{if(O)O.gone=true;render()});
  render();
  if(quick)setTimeout(()=>{if(O&&O.gr===gr&&(!g||g.st==='wait')&&!O.peers.some(p=>!p.isMe&&p.kind==='viewer')){leaveRoom(true)}},8000);
  if(role==='guest'&&!quick)setTimeout(()=>{if(O&&O.gr===gr&&!O.lastG){flash='找不到這個房間，確認房間碼，或請房主確定還開著房間。';leaveRoom(false)}},12000);
  return true;
 }catch(e){
  flash='連不上線上對戰，稍後再試一次，或改用挑戰碼。';
  mode='home';O=null;lastHtml='';render();return false}
}
function onRoom(ch){
 if(!O)return;
 const ps=ch.peers.filter(p=>p.kind==='viewer');O.peers=ps;O.me=myPeer(ch.peers)||O.me;
 if(O.role==='host'){
  let gp=g.gp&&ps.find(p=>p.peer===g.gp);
  if(!gp&&g.st==='wait'){gp=ps.filter(p=>!p.isMe&&p.presence?.role==='guest').sort((a,b)=>a.peer<b.peer?-1:1)[0];g.gp=gp?gp.peer:undefined;g.gtok=gp&&typeof gp.presence.tok==='string'?gp.presence.tok.slice(0,20):undefined;g.names[1]=gp?String(gp.presence.nick||'同學').slice(0,16):'';g.av=[cfg.ava,avKey(gp&&gp.presence.ava)];g.tt=[cfg.tt,ttKey(gp&&gp.presence.tt)];publish()}
  if(!gp&&g.st!=='wait'&&g.gtok){gp=ps.find(p=>!p.isMe&&p.presence?.role==='guest'&&p.presence?.tok===g.gtok);if(gp){g.gp=gp.peer;publish()}}
  O.gone=g.st!=='wait'&&!gp;
  const a=gp?.presence?.act;
  if(a&&typeof a==='object'&&typeof a.n==='number'&&a.n>O.last&&['pick','elim','ans'].includes(a.t)){O.last=a.n;const v=In(a.v,-1,7);if(a.ph===g.ph.id&&(a.t==='pick'?ePick(1,v):a.t==='elim'?eElim(1):eAns(1,v)))publish()}
  render();
 }else{
  const hp=ps.find(p=>!p.isMe&&p.presence?.role==='host'&&p.presence?.g&&(!O.hostId||p.peer===O.hostId));
  if(hp&&!O.hostId)O.hostId=hp.peer; // the first host seen is the only one believed for this room
  O.gone=!!O.lastG&&!hp;
  if(hp&&hp.presence.g!==O.lastG){
   O.lastG=hp.presence.g;const ng=sanG(hp.presence.g);if(!ng){render();return}
   if(g&&g.gid&&(ng.gid<g.gid||(ng.gid===g.gid&&(ng.ph?.id||0)<(g.ph?.id||0)))){render();return} // stale copy of an earlier game or turn
   if(!g||ng.ph?.id!==g.ph?.id||ng.gid!==g.gid){phStart=Date.now();pending=null}
   g=ng;
  }
  render();
 }}
function oppPeer(){if(!O||!g)return null;return O.peers.find(p=>!p.isMe&&(O.role==='host'?p.peer===g.gp:(p.presence?.role==='host'&&(!O.hostId||p.peer===O.hostId))))||null}
function leaveRoom(retry){
 if(O?.gr)O.gr.leave().catch(()=>{});O=null;g=null;mode='home';
 if(retry){startSeek();return}
 render()}
function startSeek(){if(!room)return;if(net==='mqtt'&&!ecdhPub){flash='連線還在準備，等一下再按快速配對。';lastHtml='';render();return}seeking=Date.now();room.presence({nick:nick(),seek:seeking,...(net==='mqtt'?{pk:ecdhPub}:{})}).catch(()=>{});lastHtml='';render();tryMatch()}
function stopSeek(){seeking=0;if(room)room.presence({seek:null,pk:null}).catch(()=>{});lastHtml='';render()}
const code4=()=>{const r=crypto.getRandomValues(new Uint8Array(8));return Array.from(r,x=>'abcdefghjkmnpqrstuvwxyz23456789'[x%31]).join('')};
const showCode=c=>c.length===8?c.slice(0,4)+'-'+c.slice(4):c;

/* ---------- challenge code (works for anyone, no connection) ---------- */
let C=null;
const N_CH=12,T_CREV=1800,EK=Object.keys(EFF);
function enc(o){const b=new TextEncoder().encode(JSON.stringify(o));let bin='';b.forEach(x=>bin+=String.fromCharCode(x));return 'QC1.'+btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function dec(t){
 try{const m=String(t).match(/QC1\.([A-Za-z0-9_-]+)/);if(!m)return null;let s=m[1].replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';
  const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0))));
  const int=(x,lo,hi)=>Number.isInteger(x)&&x>=lo&&x<=hi;
  if(!o||o.v!==1||!Array.isArray(o.c)||!o.c.length||o.c.length>20)return null;
  const cards=[];for(const c of o.c){if(!Array.isArray(c)||!int(c[0],0,99)||!int(c[1],0,9999)||!int(c[2],0,EK.length-1))return null;const id=c[0]+':'+c[1];if(!getQ(id))return null;cards.push({q:id,e:EK[c[2]]})}
  const rec=r=>Array.isArray(r)&&r.length<=cards.length&&r.every(x=>Array.isArray(x)&&int(x[0],0,1)&&int(x[1],0,999))?r.map(x=>[x[0],x[1]]):null;
  const r=rec(o.r);if(!r)return null;
  const out={n:String(o.n||'同學').slice(0,16),cards,r};
  if(o.r2!==undefined){const r2=rec(o.r2);if(!r2)return null;out.n2=String(o.n2||'同學').slice(0,16);out.r2=r2}
  return out}catch(e){return null}}
const packCards=cs=>cs.map(c=>{const [s,i]=c.q.split(':').map(Number);return [s,i,EK.indexOf(c.e)]});
function chalStart(role,cards,opp){C={role,cards,rec:[],chs:[],i:0,k:'ans',t0:Date.now(),t0s:Date.now(),used:0,opp};mode='chal';render()}
function chalAns(ch){
 if(!C||C.k!=='ans')return;
 const c=C.cards[C.i],q=getQ(c.q),dur=c.e==='quick'?T_QUICK:T_ANS;
 const ms=Math.min(dur,Date.now()-C.t0),ok=ch>=0&&q.k.includes(ch);
 C.rec.push([ok?1:0,Math.round(ms/100)]);C.chs.push(ch);C.used+=ms;C.k='rev';C.t0=Date.now();render()}
function chalTick(now){
 if(mode!=='chal'||!C)return;
 if(C.k==='ans'){const c=C.cards[C.i],dur=c.e==='quick'?T_QUICK:T_ANS,el=now-C.t0;if(el>=dur||C.used+el>=MATCH)chalAns(-1)}
 else if(C.k==='rev'&&now-C.t0>=T_CREV){C.i++;if(C.i>=C.cards.length||C.used>=MATCH){C.k='done'}else{C.k='ans';C.t0=now}render()}}
function duel(ra,rb,cards){
 const hp=[HP,HP],rows=[];
 cards.forEach((c,i)=>{const E=EFF[c.e],x=[ra[i]||[0,999],rb[i]||[0,999]],dd=[0,0];
  if(x[0][0]&&x[1][0]){if(x[0][1]!==x[1][1]){const l=x[0][1]<x[1][1]?1:0;dd[l]=-E.back}}
  else if(x[0][0]||x[1][0]){const w=x[0][0]?0:1;dd[1-w]=-E.dmg;if(E.heal)dd[w]=E.heal}
  for(const p of [0,1]){const v=Math.max(0,Math.min(HP,hp[p]+dd[p]));dd[p]=v-hp[p];hp[p]=v}
  rows.push({c,x,dd})});
 const cor=[ra,rb].map(r=>r.filter(x=>x[0]).length),tm=[ra,rb].map(r=>r.reduce((s,x)=>s+x[1],0));
 const win=hp[0]!==hp[1]?(hp[0]>hp[1]?0:1):cor[0]!==cor[1]?(cor[0]>cor[1]?0:1):tm[0]!==tm[1]?(tm[0]<tm[1]?0:1):-1;
 return {hp,rows,cor,win}}
const sec=ds=>ds>=999?'沒作答':(ds/10).toFixed(1)+' 秒';
function vDuel(names,ra,rb,cards,me){
 const D=duel(ra,rb,cards),w=D.win;
 const t=w===-1?'平手':me==null?`${names[w]} 獲勝`:(w===me?'你贏了':'你輸了');
 return `<div class="over panel"><h2${once('dv'+names.join()+cards.length+(ra.length+rb.length))?' class="new"':''}>${esc(t)}</h2><p>${esc(names[0])} ${D.hp[0]} 血・答對 ${D.cor[0]}/${cards.length}　｜　${esc(names[1])} ${D.hp[1]} 血・答對 ${D.cor[1]}/${cards.length}</p>
 <p class="note">每張卡比兩人：一個對一個錯，答錯的人吃卡牌傷害；都答對，比較慢的人被反擊；都答錯不扣血。</p></div>
 <div class="rev">${D.rows.map((r,i)=>{const q=getQ(r.c.q);const who=p=>`${esc(names[p])} ${r.x[p][0]?'答對':'答錯'}・${sec(r.x[p][1])}${r.dd[p]?`・${r.dd[p]>0?'+':''}${r.dd[p]} 血`:''}`;return `<div class="rv"><div class="w">第 ${i+1} 張・${EFF[r.c.e].n}・${esc(q.sub)}</div><div class="w">${who(0)}　｜　${who(1)}</div></div>`}).join('')}</div>`}
function vReview(cards,chs){
 return `<h2 style="font-size:22px;margin-top:16px">這局的題目</h2><div class="rev">${cards.map((c,i)=>{const q=getQ(c.q);const ch=chs?chs[i]:undefined;return `<div class="rv"><div class="w">第 ${i+1} 張・${esc(q.sub)}${ch===undefined?'':ch<0?'・超時':q.k.includes(ch)?'・你答對':'・你選了 '+L[ch]}${q.old?'<span class="tag">非今年老師</span>':''}</div><div>${esc(q.s)}</div><div style="margin-top:4px"><b>正解 ${q.k.map(i=>L[i]).join('、')}：</b>${esc(q.k.map(i=>q.o[i]).join('；'))}</div><details><summary>詳解</summary>${esc(q.e)}</details></div>`}).join('')}</div>`}
function codeBox(label,code,help){return `<div class="panel"><h2>${label}</h2><p class="note">${help}</p><textarea id="outcode" readonly rows="3" style="width:100%;font:14px/1.4 monospace;border-radius:12px;border:1.5px solid var(--line);background:var(--felt);color:var(--ink);padding:10px;resize:vertical">${esc(code)}</textarea><div class="row" style="margin-top:8px"><button class="btn main" id="copy">複製</button><span class="note" id="copied"></span></div></div>`}
function vChal(){
 const quit=`<button class="btn sm" id="quit">${C.k==='done'?'回首頁':'放棄'}</button>`;
 if(C.role==='view')return `<div class="top"><h3>挑戰結果</h3>${quit}</div>${vDuel([C.opp.n,C.opp.n2],C.opp.r,C.opp.r2,C.cards,null)}${vReview(C.cards)}`;
 const title=C.role==='make'?'出一份挑戰':`接受 ${C.opp.n} 的挑戰`;
 if(C.k==='done'){
  const me=nick();
  if(C.role==='make'){const n=C.rec.filter(x=>x[0]).length;return `<div class="top"><h3>${esc(title)}</h3>${quit}</div><div class="over panel"><h2>答對 ${n}/${C.cards.length}</h2><p class="note">把挑戰碼傳給同學，他打同一副牌後會拿到回傳碼，貼回首頁的挑戰碼欄就能看誰贏。</p></div>${codeBox('你的挑戰碼',enc({v:1,n:me,c:packCards(C.cards),r:C.rec}),'整串複製起來傳給同學，從 QC1. 開始。')}${vReview(C.cards,C.chs)}`}
  return `<div class="top"><h3>${esc(title)}</h3>${quit}</div>${vDuel([C.opp.n,me],C.opp.r,C.rec,C.cards,1)}${codeBox('回傳碼',enc({v:1,n:C.opp.n,c:packCards(C.cards),r:C.opp.r,n2:me,r2:C.rec}),`傳回給 ${esc(C.opp.n)}，他貼上就看得到這局結果。`)}${vReview(C.cards,C.chs)}`}
 const c=C.cards[C.i],q=getQ(c.q),E=EFF[c.e];
 const cf=C.k==='ans'&&once('cpl'+C.t0s+'-'+C.i),cn=cf?' new':'';
 const head=`<div class="played${cn}">${ic(c.e)}${E.n}<small>${esc(q.sub)}・${E.d}</small></div><p class="qs${cn}">${esc(q.s)}</p>`;
 let body;
 if(C.k==='ans')body=head+optsHtml(q,{can:true,mine:-1,fade:cf});
 else{const ch=C.chs[C.i],ok=ch>=0&&q.k.includes(ch),ra=once('crv'+C.t0s+'-'+C.i);body=head+optsHtml(q,{key:true,bad:ok?-1:ch,can:false,anim:ra})+`<p class="res ${ok?'ok':'bad'}${ra?' new':''}">${ok?'答對':ch<0?'超時':'答錯'}</p><p class="hint">正解：${esc(q.h)}</p>`}
 return `<div class="top"><h3>${esc(title)}</h3>${quit}</div><div class="mid"><span class="clock" id="clk">3:00</span><div class="tbar" id="tb"><i></i></div><span class="note">第 ${C.i+1}/${C.cards.length} 張</span></div><div class="stage">${body}</div><p class="note" style="margin-top:10px">${C.role==='make'?'打完會拿到挑戰碼。同學會打同一副牌，每張卡比誰答對、誰比較快。':'對手的作答結果打完才揭曉。'}</p>`}

/* ---------- big effects: card thrown in, attack hitting, HP draining ---------- */
const RM=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
function fxEl(cls,html,x,y){const d=document.createElement('div');d.className=cls;if(html)d.innerHTML=html;if(x!=null){d.style.left=x+'px';d.style.top=y+'px'}$('#fx').appendChild(d);return d}
function fxAnim(d,kf,o){if(!d.animate){d.remove();return}const a=d.animate(kf,{fill:'forwards',...o});a.onfinish=()=>d.remove();return a}
const mid=e=>{const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}};
function fxPlay(c,fromTop){
 const E=EFF[c.e],q=getQ(c.q);if(!E||!q)return;
 const d=fxEl('bc',`<b>${E.n}</b><small>${esc(q.sub)}</small><small>${E.d}</small>${ic(c.e)}`);
 const y0=(fromTop?-1:1)*window.innerHeight*.65,r0=fromTop?-28:28;
 fxAnim(d,[{transform:`translateY(${y0}px) scale(.4) rotate(${r0}deg)`,opacity:0},{transform:'translateY(0) scale(1.12) rotate(-4deg)',opacity:1,offset:.42},{transform:'translateY(0) scale(1) rotate(0)',opacity:1,offset:.72},{transform:'translateY(-28vh) scale(.25)',opacity:0}],{duration:1150,easing:'ease-out'});
}
function ring(x,y,ok,big){const r=fxEl('ring'+(ok?' ok':''),'',x,y);fxAnim(r,[{transform:'scale(.2)',opacity:1},{transform:`scale(${big?4:2.6})`,opacity:0}],{duration:big?650:500,easing:'ease-out'})}
function slash(x,y,deg,delay){const s=fxEl('sl','',x,y);fxAnim(s,[{transform:`rotate(${deg}deg) scaleX(0)`,opacity:1},{transform:`rotate(${deg}deg) scaleX(1.15)`,opacity:1,offset:.45},{transform:`rotate(${deg}deg) scaleX(1.2)`,opacity:0}],{duration:420,delay,easing:'ease-out'})}
function quake(){const a=$('#app');a.classList.remove('quake');void a.offsetWidth;a.classList.add('quake');setTimeout(()=>a.classList.remove('quake'),600)}
function fly(icon,cls,A,B,dur,delay,scaleTo){const p=fxEl('pj '+cls,ic(icon),A.x,A.y);fxAnim(p,[{transform:'translate(0,0) scale(.5)',opacity:0},{opacity:1,offset:.15},{transform:`translate(${B.x-A.x}px,${B.y-A.y}px) scale(${scaleTo||1.3})`,opacity:1}],{duration:dur,delay:delay||0,easing:'cubic-bezier(.55,0,.95,.55)'})}
function quakeHard(n){const a=$('#app'),f=$('#fx');if(!a.animate)return quake();const k=[];for(let i=0;i<9;i++){const m=n*(1-i/9);k.push({transform:`translate(${(Math.random()*2-1)*m}px,${(Math.random()*2-1)*m}px) rotate(${(Math.random()*2-1)*m/12}deg)`})}k.push({transform:'none'});a.animate(k,{duration:600,easing:'ease-out'})}
function bigNum(txt,ok,x,y){const vw=window.innerWidth;const d=fxEl('big'+(ok?' ok':''),'',0,0);d.textContent=txt;
 const w=d.offsetWidth||160,h=d.offsetHeight||84;const cx=Math.min(Math.max(x,w/2+10),vw-w/2-10);d.style.left=(cx-w/2)+'px';d.style.top=(y-h/2)+'px';
 fxAnim(d,[{transform:'scale(.2)',opacity:0},{transform:'scale(1.6)',opacity:1,offset:.18},{transform:'scale(1)',opacity:1,offset:.35},{transform:'translateY(-10px) scale(1)',opacity:1,offset:.75},{transform:'translateY(-60px) scale(.9)',opacity:0}],{duration:1500,easing:'ease-out'})}
function fxFlash(op,dur,cls){const f=fxEl(cls||'flash');fxAnim(f,[{opacity:op},{opacity:0}],{duration:dur||300})}
function rays(x,y,n){for(let i=0;i<n;i++){const r=fxEl('ray','',x,y);const deg=i*(360/n)+Math.random()*20;fxAnim(r,[{transform:`rotate(${deg}deg) scaleX(0)`,opacity:1},{transform:`rotate(${deg}deg) scaleX(1)`,opacity:1,offset:.4},{transform:`rotate(${deg}deg) scaleX(1.1)`,opacity:0}],{duration:600,easing:'ease-out'})}}
function bigSlash(x,y,deg,delay){const s=fxEl('slb','',x,y);fxAnim(s,[{transform:`rotate(${deg}deg) scaleX(0)`,opacity:1},{transform:`rotate(${deg}deg) scaleX(1)`,opacity:1,offset:.35},{transform:`rotate(${deg}deg) scaleX(1) scaleY(.3)`,opacity:0}],{duration:520,delay,easing:'cubic-bezier(.2,.9,.3,1)'})}
function bolt(x,y){const W=window.innerWidth;let pts=[[x+(Math.random()-.5)*120,-20]];const n=7;for(let i=1;i<n;i++){pts.push([x+(Math.random()-.5)*110,(y/n)*i])}pts.push([x,y]);
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('class','bolt');svg.setAttribute('viewBox',`0 0 ${W} ${window.innerHeight}`);
 const mk=(w,c,o)=>{const pl=document.createElementNS(ns,'polyline');pl.setAttribute('points',pts.map(p=>p.join(',')).join(' '));pl.setAttribute('fill','none');pl.setAttribute('stroke',c);pl.setAttribute('stroke-width',w);pl.setAttribute('stroke-linejoin','round');pl.setAttribute('opacity',o);svg.appendChild(pl)};
 mk(18,'rgba(244,237,225,.35)',1);mk(6,'#fff',1);
 const d=document.createElement('div');d.style.cssText='position:absolute;inset:0';d.appendChild(svg);$('#fx').appendChild(d);
 fxAnim(d,[{opacity:1},{opacity:0,offset:.15},{opacity:1,offset:.3},{opacity:0,offset:.45},{opacity:1,offset:.6},{opacity:0}],{duration:650})}
function fxAttack(e,aEl,dEl,ok,iTake,dA,dD){
 if(!aEl||!dEl)return;
 const A=mid(aEl),D=mid(dEl),T=e==='heavy'?560:430,H=window.innerHeight,numY=Math.min(Math.max(D.y,140),H-140);
 windUp(e,aEl,A,D,T);
 setTimeout(()=>{
  if(ok){ // blocked: big shield, the hit bounces back on the attacker
   const sh=fxEl('shield',ic('shield'),D.x,D.y);fxAnim(sh,[{transform:'scale(.2)',opacity:0},{transform:'scale(1.25)',opacity:1,offset:.3},{transform:'scale(1)',opacity:1,offset:.6},{transform:'scale(1.6)',opacity:0}],{duration:900});
   ring(D.x,D.y,true,true);rays(D.x,D.y,8);fxFlash(.18,250);
   pxComet(D,A,340,PC.red,220,-60);
   setTimeout(()=>{ring(A.x,A.y,false,true);quakeHard(10);if(dA)bigNum(String(dA),false,A.x,Math.min(Math.max(A.y,140),H-140))},560);
   return}
  if(e==='atk'){bigSlash(D.x,D.y,-28,0);bigSlash(D.x,D.y,28,120);ring(D.x,D.y,false,true);fxFlash(.35,220);quakeHard(16);rays(D.x,D.y,6)}
  else if(e==='heavy'){fxFlash(.6,320);quakeHard(30);ring(D.x,D.y,false,true);setTimeout(()=>ring(D.x,D.y,false,true),120);setTimeout(()=>ring(D.x,D.y,false,true),240);rays(D.x,D.y,12);fxFlash(1,700,'tint')}
  else if(e==='quick'){bolt(D.x,D.y);setTimeout(()=>bolt(D.x+30,D.y),180);fxFlash(.55,180);setTimeout(()=>fxFlash(.45,180),200);quakeHard(18);ring(D.x,D.y,false,true);rays(D.x,D.y,8)}
  else if(e==='poison'){ring(D.x,D.y,false,true);quakeHard(12);fxFlash(.6,700,'tint');}
  else if(e==='shield'||e==='elim'||e==='swap'){bigSlash(D.x,D.y,-20,0);ring(D.x,D.y,false,true);fxFlash(.3,220);quakeHard(12);rays(D.x,D.y,6)}
  else if(e==='drain'){ring(D.x,D.y,false,true);quakeHard(14);fxFlash(1,900,'tint');setTimeout(()=>{ring(A.x,A.y,true,true);if(dA)bigNum('+'+dA,true,A.x,Math.min(Math.max(A.y,140),H-140))},1000)}
  if(dD)bigNum(String(dD),false,D.x,numY);
  if(e==='shield'){setTimeout(()=>{const sh=fxEl('shield',ic('shield'),A.x,A.y);fxAnim(sh,[{transform:'scale(.2)',opacity:0},{transform:'scale(1.1)',opacity:1,offset:.4},{transform:'scale(1)',opacity:0}],{duration:900})},300)}
  if(iTake){const v=fxEl('vig');fxAnim(v,[{opacity:0},{opacity:1,offset:.15},{opacity:.6,offset:.5},{opacity:0}],{duration:1200})}
 },T);
}
function hpAnim(){
 document.querySelectorAll('.hp[data-from]').forEach(h=>{
  const f=+h.dataset.from,t=+h.dataset.to;if(f===t||!h.firstElementChild||!h.firstElementChild.animate)return;
  const M=+h.dataset.max||HP,w=v=>(v/M*100)+'%',ghost=h.children[0],bar=h.children[1];
  bar.animate([{width:w(f)},{width:w(t)}],{duration:350,delay:450,easing:'ease-out',fill:'forwards'});
  ghost.animate([{width:w(f)},{width:w(t)}],{duration:700,delay:1050,easing:'ease-in-out',fill:'forwards'});
 })}

/* ---------- extra effects for the newer cards and boss skills ---------- */
const box=el=>{const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}};
function domeOn(el,cls){const b=box(el),w=b.w+26,h=b.h+44;const d=fxEl('dome'+(cls?' '+cls:''),ic('shield','i'),b.x,b.y);d.style.width=w+'px';d.style.height=h+'px';d.style.marginLeft=-w/2+'px';d.style.marginTop=-h/2+'px';
 fxAnim(d,[{transform:'scale(.2)',opacity:0},{transform:'scale(1.1)',opacity:1,offset:.3},{transform:'scale(1)',opacity:1,offset:.7},{transform:'scale(1.04)',opacity:0}],{duration:1500,easing:'cubic-bezier(.2,.8,.3,1)'})}
function floatTxt(t,cls,x,y,delay){const d=fxEl('ftxt '+(cls||''),'',x,y);d.textContent=t;fxAnim(d,[{transform:'translate(-50%,-50%) scale(.4)',opacity:0},{transform:'translate(-50%,-60%) scale(1.15)',opacity:1,offset:.2},{transform:'translate(-50%,-90%) scale(1)',opacity:1,offset:.7},{transform:'translate(-50%,-140%) scale(.9)',opacity:0}],{duration:1500,delay:delay||0,easing:'ease-out'})}
function crackOn(el){const b=box(el);const L=fxEl('crk',ic('shield','i'),b.x-6,b.y),Rr=fxEl('crk',ic('shield','i'),b.x+6,b.y);
 fxAnim(L,[{transform:'scale(1.3)',opacity:1,clipPath:'inset(0 50% 0 0)'},{transform:'translate(-40px,30px) rotate(-30deg) scale(1)',opacity:0,clipPath:'inset(0 50% 0 0)'}],{duration:900,delay:150,easing:'ease-in'});
 fxAnim(Rr,[{transform:'scale(1.3)',opacity:1,clipPath:'inset(0 0 0 50%)'},{transform:'translate(40px,30px) rotate(30deg) scale(1)',opacity:0,clipPath:'inset(0 0 0 50%)'}],{duration:900,delay:150,easing:'ease-in'});
 floatTxt('護盾擋下一半','ok',b.x,b.y-30)}
function bubblesUp(el,n,cls){const b=box(el);for(let i=0;i<n;i++){const x=b.x+(Math.random()-.5)*b.w*.9,y=b.y+b.h/2,s=6+Math.random()*12;const d=fxEl('bub '+(cls||''),'',x,y);d.style.width=d.style.height=s+'px';
 fxAnim(d,[{transform:'translateY(0) scale(.3)',opacity:0},{opacity:1,offset:.2},{transform:`translate(${(Math.random()-.5)*30}px,${-50-Math.random()*70}px) scale(1)`,opacity:0}],{duration:900+Math.random()*700,delay:i*60,easing:'ease-out'})}}
function stormFx(){const H=window.innerHeight,W=window.innerWidth;for(let i=0;i<10;i++){const y=H*(.15+.7*Math.random());const d=fxEl('wind','',-W*.6,y);d.style.width=(W*(.4+Math.random()*.4))+'px';
 fxAnim(d,[{transform:'translateX(0) scaleY(1)',opacity:0},{opacity:.9,offset:.2},{transform:`translateX(${W*1.8}px) scaleY(.6)`,opacity:0}],{duration:700+Math.random()*400,delay:i*70,easing:'cubic-bezier(.4,0,.6,1)'})}
 setTimeout(()=>{quakeHard(10);fxFlash(.25,200)},350)}
function wormFx(A,B){const d=fxEl('worm','<svg viewBox="0 0 60 20"><path d="M2 10c6-8 10 8 16 0s10 8 16 0 10 8 16 0" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="54" cy="10" r="5" fill="currentColor"/></svg>',A.x,A.y);
 fxAnim(d,[{transform:'translate(-50%,-50%) scale(.6)',opacity:0},{opacity:1,offset:.15},{transform:`translate(calc(-50% + ${B.x-A.x}px),calc(-50% + ${B.y-A.y}px)) scale(1.1)`,opacity:1,offset:.85},{transform:`translate(calc(-50% + ${B.x-A.x}px),calc(-50% + ${B.y-A.y}px)) scale(.4)`,opacity:0}],{duration:900,easing:'ease-in-out'})}
function chargeFx(ok){const W=window.innerWidth,H=window.innerHeight,cx=W/2,cy=H*.42;
 if(!ok){const d=fxEl('puff','',cx,cy);fxAnim(d,[{transform:'translate(-50%,-50%) scale(.3)',opacity:.9},{transform:'translate(-50%,-50%) scale(2.2)',opacity:0}],{duration:800,easing:'ease-out'});floatTxt('蓄力失敗','',cx,cy,100);return}
 for(let i=0;i<18;i++){const a=i/18*Math.PI*2,r=Math.max(W,H)*.6,d=fxEl('spark','',cx+Math.cos(a)*r,cy+Math.sin(a)*r);
  fxAnim(d,[{transform:'scale(.6)',opacity:0},{opacity:1,offset:.3},{transform:`translate(${-Math.cos(a)*r}px,${-Math.sin(a)*r}px) scale(1.2)`,opacity:1,offset:.9},{transform:`translate(${-Math.cos(a)*r}px,${-Math.sin(a)*r}px) scale(0)`,opacity:0}],{duration:650,delay:i*12,easing:'cubic-bezier(.5,0,.9,.5)'})}
 setTimeout(()=>{ring(cx,cy,true,true);rays(cx,cy,10);fxFlash(.3,250);bigNum('×1.5',true,cx,cy)},620)}
function swapFx(el){const b=box(el);for(let i=0;i<4;i++){const d=fxEl('cb','',b.x,b.y);const ang=(i-1.5)*26;
 fxAnim(d,[{transform:'translate(-50%,-50%) rotate(0) scale(.5)',opacity:0},{transform:`translate(calc(-50% + ${(i-1.5)*44}px),-140%) rotate(${ang}deg) scale(1)`,opacity:1,offset:.4},{transform:`translate(calc(-50% + ${(i-1.5)*44}px),-140%) rotateY(180deg) rotate(${-ang}deg) scale(1)`,opacity:1,offset:.7},{transform:'translate(-50%,-50%) rotate(360deg) scale(.4)',opacity:0}],{duration:1300,delay:i*60,easing:'ease-in-out'})}
 floatTxt('換牌','',b.x,b.y-60,300)}
function cutFx(el){const b=box(el);const sc=fxEl('scis',ic('elim','i'),b.x-b.w/2-20,b.y);
 fxAnim(sc,[{transform:'translate(-50%,-50%) rotate(0)',opacity:0},{opacity:1,offset:.1},{transform:`translate(calc(-50% + ${b.w+40}px),-50%) rotate(720deg)`,opacity:0}],{duration:700,easing:'ease-in-out'});
 const ln=fxEl('cutl','',b.x-b.w/2,b.y);ln.style.width=b.w+'px';fxAnim(ln,[{transform:'scaleX(0)',opacity:1},{transform:'scaleX(1)',opacity:1,offset:.6},{transform:'scaleX(1)',opacity:0}],{duration:900,easing:'ease-out'})}
function fxExtras(list,bar){
 (list||[]).forEach((f,i)=>setTimeout(()=>{const el=f.p!=null?bar(f.p):null;
  if(f.k==='guard'&&el){domeOn(el);floatTxt('護盾','ok',box(el).x,box(el).y-36)}
  else if(f.k==='absorb'&&el)crackOn(el);
  else if(f.k==='psn'&&el){bubblesUp(el,16,'tox');floatTxt('中毒','tox',box(el).x,box(el).y-34)}
  else if(f.k==='tick'&&el){bubblesUp(el,10,'tox');floatTxt('毒發 -'+f.v,'tox',box(el).x,box(el).y-30);el.classList.remove('tick');void el.offsetWidth;el.classList.add('tick')}
  else if(f.k==='parasite'&&el){wormFx(box(bar(1)),box(el));setTimeout(()=>{bubblesUp(el,10,'tox');floatTxt('寄生','tox',box(el).x,box(el).y-34)},800)}
  else if(f.k==='regen'&&el){bubblesUp(el,12,'heal');floatTxt('肉芽腫 +'+f.v,'ok',box(el).x,box(el).y-30)}
  else if(f.k==='storm'){stormFx();[0,1].forEach(p=>{const e=bar(p);if(e)floatTxt('風暴 -2','',box(e).x,box(e).y-30,400)})}
  else if(f.k==='capsule'&&el){domeOn(el,'cap');floatTxt('包膜','ok',box(el).x,box(el).y-36)}
  else if(f.k==='resist'&&el){floatTxt('胰島素阻抗：反擊 ×1.5','',box(el).x,box(el).y+40)}
 },i*450))}
function fxCheck(){
 hpAnim();
 if(RM.matches)return;
 if(mode==='chal'){if(C&&C.k==='ans'&&once('fxc'+C.t0s+'-'+C.i))fxPlay(C.cards[C.i],true);return}
 if(!g||!g.ph||(mode!=='stage'&&mode!=='local'&&mode!=='online'))return;
 const ph=g.ph,me=meIdx(),view=me===null?0:me;
 if(ph.k==='ans'&&ph.c&&once('fxp'+g.gid+'-'+ph.id)){
  const bars=document.querySelectorAll('.pl'),aBar=ph.a===view?bars[bars.length-1]:bars[0];
  if(ph.c.pw){chargeFx(ph.c.pw>1);setTimeout(()=>fxPlay(ph.c,ph.a!==view),ph.c.pw>1?900:500)}else fxPlay(ph.c,ph.a!==view);
  if(ph.c.e==='swap'&&aBar)setTimeout(()=>swapFx(aBar),ph.c.pw?1500:700)}
 if(ph.k==='ans'&&ph.cut&&ph.cut.length&&once('cut'+g.gid+'-'+ph.id+'-'+ph.cut.length)){const i=ph.cut[ph.cut.length-1],el=document.querySelector(`.opt[data-ans="${i}"]`);if(el)cutFx(el)}
 if(ph.k==='rev'&&g.res&&ph.c&&once('fxa'+g.gid+'-'+ph.id)){
  const bars=document.querySelectorAll('.pl'),top=bars[0],bot=bars[bars.length-1];
  const aEl=ph.a===view?bot:top,dEl=ph.a===view?top:bot;
  const taker=g.res.ok?ph.a:1-ph.a;
  fxAttack(ph.c.e,aEl,dEl,g.res.ok,mode!=='local'&&me!==null&&taker===me,g.res.dd[ph.a],g.res.dd[1-ph.a]);
  if(g.res.fx&&g.res.fx.length){const barOf=p=>p===view?bot:top,fl=g.res.fx;setTimeout(()=>fxExtras(fl,barOf),(ph.c.e==='heavy'?560:430)+(g.res.ok?900:700))}
 }}

/* ---------- particle layer (canvas) ---------- */
const PX={c:null,x:null,ps:[],raf:0,last:0,W:0,H:0,q:((navigator.hardwareConcurrency||8)<=4||Math.min(screen.width,screen.height)<500)?.65:1};
const PC={atk:'#fff4e0',heavy:'#ffb347',drain:'#ff3b4e',quick:'#9fe8ff',shield:'#8fd0ff',poison:'#7ee06a',elim:'#f4ede1',swap:'#d9a6ff',red:'#ff5a4a',gold:'#ffd34d',heal:'#86d6bf'};
const rnd=(a,b)=>a+Math.random()*(b-a),PN=n=>Math.max(1,Math.round(n*PX.q)),TAU=Math.PI*2;
function pxCtx(){if(RM.matches||PX.dead)return null;if(PX.c&&PX.c.isConnected)return PX.x;const c=document.createElement('canvas');c.className='pxc';c.setAttribute('aria-hidden','true');
 let x=null;try{x=c.getContext&&c.getContext('2d')}catch(e){}if(!x){PX.dead=1;return null}document.body.appendChild(c);PX.c=c;PX.x=x;pxSize();addEventListener('resize',pxSize);return x}
function pxSize(){if(!PX.c)return;const d=Math.min(window.devicePixelRatio||1,2);PX.W=innerWidth;PX.H=innerHeight;PX.c.width=PX.W*d;PX.c.height=PX.H*d;PX.x.setTransform(d,0,0,d,0,0)}
function px(o){if(!pxCtx()||PX.ps.length>650)return;const p=Object.assign({t:0,life:800,vx:0,vy:0,g:0,dr:1,s:3,a:1,rot:0,vr:0,k:'dot',c:'#fff',add:1,delay:0,fo:.6,ph:Math.random()*999},o);p.px=p.x;p.py=p.y;PX.ps.push(p);
 if(!PX.raf){PX.last=performance.now();PX.raf=requestAnimationFrame(pxLoop)}}
function hexPath(x,y,r,rot){x.beginPath();for(let i=0;i<6;i++){const a=rot+i*TAU/6;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath()}
function pxLoop(now){const x=PX.x;if(!x){PX.raf=0;return}const dt=Math.min(40,now-PX.last),f=dt/16.67;PX.last=now;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,PX.c.width,PX.c.height);const d=PX.c.width/PX.W;
 const ps=PX.ps;for(let i=ps.length-1;i>=0;i--){const p=ps[i];if(p.delay>0){p.delay-=dt;continue}p.t+=dt;if(p.t>=p.life){ps.splice(i,1);continue}
  const u=p.t/p.life;p.px=p.x;p.py=p.y;
  if(p.path){const P=p.path,e=p.ease?p.ease(u):u,m=1-e;p.x=m*m*P[0]+2*m*e*P[2]+e*e*P[4];p.y=m*m*P[1]+2*m*e*P[3]+e*e*P[5]}
  else if(p.orb){const O=p.orb,e=easeSS(u),cx=O[0]+(O[2]-O[0])*e,cy=O[1]+(O[3]-O[1])*e,a=p.ph+u*p.spin,r=p.r*(1-u*.6);p.x=cx+Math.cos(a)*r;p.y=cy+Math.sin(a)*r*.6}
  else{const k=Math.pow(p.dr,f);p.vx=p.vx*k+(p.wob?Math.sin((p.t+p.ph)/140)*p.wob*f:0);p.vy=p.vy*k+p.g*f;p.x+=p.vx*f;p.y+=p.vy*f}
  p.rot+=p.vr*f;
  let al=p.a*(p.fi&&u<p.fi?u/p.fi:1)*(u>p.fo?1-(u-p.fo)/(1-p.fo):1);const s=p.s2!=null?p.s+(p.s2-p.s)*(p.se?p.se(u):u):p.s;if(al<=0||s<=0)continue;
  x.globalCompositeOperation=p.add?'lighter':'source-over';x.globalAlpha=al;x.setTransform(d,0,0,d,p.x*d,p.y*d);
  if(p.k==='dot'){x.fillStyle=p.c;x.globalAlpha=al*.3;x.beginPath();x.arc(0,0,s*2.4,0,TAU);x.fill();x.globalAlpha=al;x.beginPath();x.arc(0,0,s,0,TAU);x.fill()}
  else if(p.k==='spark'){const dx=(p.x-p.px)*(p.len||2.5),dy=(p.y-p.py)*(p.len||2.5);x.strokeStyle=p.c;x.lineWidth=s;x.lineCap='round';x.beginPath();x.moveTo(-dx,-dy);x.lineTo(0,0);x.stroke()}
  else if(p.k==='shard'){x.rotate(p.rot);x.fillStyle=p.c;x.beginPath();x.moveTo(0,-s);x.lineTo(s*.7,s*.6);x.lineTo(-s*.6,s*.4);x.closePath();x.fill()}
  else if(p.k==='smoke'){x.fillStyle=p.c;x.beginPath();x.arc(0,0,s,0,TAU);x.fill()}
  else if(p.k==='ring'){x.strokeStyle=p.c;x.lineWidth=Math.max(.5,(p.lw||5)*(1-u));x.beginPath();x.arc(0,0,s,0,TAU);x.stroke()}
  else if(p.k==='hex'){x.strokeStyle=p.c;x.lineWidth=1.6;hexPath(x,0,s,p.rot);x.stroke();x.globalAlpha=al*.18;x.fillStyle=p.c;x.fill()}
  else if(p.k==='plus'){x.fillStyle=p.c;x.fillRect(-s,-s*.3,s*2,s*.6);x.fillRect(-s*.3,-s,s*.6,s*2)}
  else if(p.k==='bub'){x.strokeStyle=p.c;x.lineWidth=1.4;x.beginPath();x.arc(0,0,s,0,TAU);x.stroke();x.fillStyle=p.c;x.globalAlpha=al*.25;x.fill();x.globalAlpha=al;x.fillStyle='#fff';x.beginPath();x.arc(-s*.35,-s*.35,s*.25,0,TAU);x.fill()}
  else if(p.k==='arc'){const e=easeOut(Math.min(1,u*1.7)),b=Math.max(0,u*1.7-.55),a1=p.a0+p.sw*b,a2=p.a0+p.sw*e;if(Math.abs(a2-a1)>.01){const ccw=p.sw<0;x.lineCap='round';
   x.strokeStyle=p.c;x.globalAlpha=al*.35;x.lineWidth=s*2.4;x.beginPath();x.arc(0,0,p.r,a1,a2,ccw);x.stroke();
   x.globalAlpha=al;x.lineWidth=s;x.beginPath();x.arc(0,0,p.r,a1,a2,ccw);x.stroke();x.strokeStyle='#fff';x.lineWidth=s*.4;x.beginPath();x.arc(0,0,p.r,a1,a2,ccw);x.stroke()}}
  else if(p.k==='tend'){x.setTransform(d,0,0,d,0,0);const P=p.pts,e=easeOut(Math.min(1,u*1.5)),n=22;x.lineCap='round';x.lineJoin='round';
   const pt=t=>{const m=1-t,w=Math.sin(t*9+p.t/60)*14*(1-t)*t*4;const X=m*m*P[0]+2*m*t*P[2]+t*t*P[4],Y=m*m*P[1]+2*m*t*P[3]+t*t*P[5];return [X+w*p.nx,Y+w*p.ny]};
   for(const [lw,a2,col] of [[s*2.6,.3,p.c],[s,1,p.c],[s*.35,1,'#ffd6d6']]){x.globalAlpha=al*a2;x.strokeStyle=col;x.lineWidth=lw;x.beginPath();for(let k=0;k<=n;k++){const q=pt(e*k/n);k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])}x.stroke()}
   const h=pt(e);x.globalAlpha=al;x.fillStyle='#fff';x.beginPath();x.arc(h[0],h[1],s*.8,0,TAU);x.fill()}
  else if(p.k==='flask'){x.rotate(p.rot);x.globalCompositeOperation='source-over';x.fillStyle=p.c;x.strokeStyle='#f4ede1';x.lineWidth=1.8;
   x.beginPath();x.arc(0,s*.35,s,0,TAU);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.18)';x.fillRect(-s*.32,-s*1.35,s*.64,s*.9);x.strokeRect(-s*.32,-s*1.35,s*.64,s*.9);
   x.fillStyle='#8a5a3a';x.fillRect(-s*.42,-s*1.6,s*.84,s*.32);x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.arc(-s*.35,0,s*.22,0,TAU);x.fill()}
  else if(p.k==='wave'){x.rotate(p.ang);x.lineCap='round';for(const [lw,a2,col] of [[s*.7,.3,p.c],[s*.28,1,p.c],[s*.1,1,'#fff']]){x.globalAlpha=al*a2;x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.arc(-s*.55,0,s,-1.15,1.15);x.stroke()}}
  else if(p.k==='meteor'){x.fillStyle=p.c;x.globalAlpha=al*.28;x.beginPath();x.arc(0,0,s*2.4,0,TAU);x.fill();x.globalAlpha=al;x.beginPath();x.arc(0,0,s,0,TAU);x.fill();x.fillStyle='#fff8e0';x.beginPath();x.arc(0,0,s*.5,0,TAU);x.fill()}
  else if(p.k==='zap'){x.setTransform(d,0,0,d,0,0);const A=p.A,B=p.B,n=9,pts=[[A.x,A.y]];const L=Math.hypot(B.x-A.x,B.y-A.y),nx=-(B.y-A.y)/L,ny=(B.x-A.x)/L;
   for(let k=1;k<n;k++){const t=k/n,j=rnd(-1,1)*Math.min(46,L*.12);pts.push([A.x+(B.x-A.x)*t+nx*j,A.y+(B.y-A.y)*t+ny*j])}pts.push([B.x,B.y]);x.lineJoin='round';
   for(const [lw,a2,col] of [[s*3,.25,p.c],[s,1,p.c],[s*.4,1,'#fff']]){x.globalAlpha=al*a2;x.strokeStyle=col;x.lineWidth=lw;x.beginPath();pts.forEach((q,k)=>k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke()}}
  else if(p.k==='hexdisc'){x.rotate(p.rot);hexPath(x,0,s,0);x.fillStyle=p.c;x.globalAlpha=al*.3;x.fill();x.globalAlpha=al;x.strokeStyle=p.c;x.lineWidth=3;x.stroke();x.strokeStyle='#fff';x.lineWidth=1.4;hexPath(x,0,s*.55,0);x.stroke();x.globalAlpha=al*.25;x.lineWidth=s*.5;x.strokeStyle=p.c;hexPath(x,0,s*1.15,0);x.stroke()}
  else if(p.k==='line'){x.rotate(p.ang);const e=easeOut(Math.min(1,u*2.2)),L=p.L;x.lineCap='round';for(const [lw,a2,col] of [[s*2.6,.3,p.c],[s,1,p.c],[s*.35,1,'#fff']]){x.globalAlpha=al*a2;x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(-L/2,0);x.lineTo(-L/2+L*e,0);x.stroke()}}
  else if(p.k==='beam'){x.setTransform(d,0,0,d,0,0);const e=easeIn(Math.min(1,u*1.4)),A=p.A,B=p.B,X=A.x+(B.x-A.x)*e,Y=A.y+(B.y-A.y)*e,b=Math.max(0,e-.35);x.lineCap='round';
   for(const [lw,a2,col] of [[s*3,.25,p.c],[s,1,p.c],[s*.35,1,'#fff']]){x.globalAlpha=al*a2;x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(A.x+(B.x-A.x)*b,A.y+(B.y-A.y)*b);x.lineTo(X,Y);x.stroke()}
   x.globalAlpha=al;x.fillStyle='#fff';x.beginPath();x.arc(X,Y,s*1.2,0,TAU);x.fill()}
  else if(p.k==='card'){x.rotate(p.rot);x.globalCompositeOperation='source-over';x.fillStyle='#f4ede1';x.strokeStyle=p.c;x.lineWidth=1.6;x.beginPath();x.rect(-s*.35,-s*.5,s*.7,s);x.fill();x.stroke();x.fillStyle=p.c;x.globalAlpha=al*.7;x.fillRect(-s*.2,-s*.32,s*.4,s*.12)}
  else if(p.k==='conf'){x.rotate(p.rot);x.scale(Math.cos(p.t/90+p.ph),1);x.fillStyle=p.c;x.fillRect(-s/2,-s/4,s,s/2)}
 }
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 if(ps.length)PX.raf=requestAnimationFrame(pxLoop);else{PX.raf=0;x.clearRect(0,0,PX.c.width,PX.c.height)}}
const easeIn=u=>u*u*u,easeSS=u=>u*u*(3-2*u),easeOut=u=>1-(1-u)*(1-u);
function pxSparks(x,y,c,n,sp,o){o=o||{};for(let i=0;i<PN(n);i++){const a=o.dir!=null?o.dir+rnd(-o.spread,o.spread):rnd(0,TAU),v=rnd(sp*.35,sp);px({k:'spark',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g!=null?o.g:.14,dr:.92,s:rnd(1.2,2.8),life:rnd(380,800),c:Array.isArray(c)?c[i%c.length]:c,delay:o.delay||0})}}
function pxGlow(x,y,c,n,sp,o){o=o||{};for(let i=0;i<PN(n);i++){const a=rnd(0,TAU),v=rnd(sp*.2,sp);px({k:'dot',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g||0,dr:.93,s:rnd(1.5,3.5),s2:0,life:rnd(500,1000),c,delay:o.delay||0})}}
function pxDebris(x,y,c,n,sp){for(let i=0;i<PN(n);i++){const a=rnd(Math.PI*1.05,Math.PI*1.95),v=rnd(3,sp||11);px({k:'shard',x:x+rnd(-20,20),y:y+rnd(-10,10),vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.38,dr:.985,s:rnd(3,8),vr:rnd(-.3,.3),life:rnd(800,1300),c:Array.isArray(c)?c[i%c.length]:c,add:0,fo:.7})}}
function pxSmoke(x,y,n,c){for(let i=0;i<PN(n);i++)px({k:'smoke',x:x+rnd(-30,30),y:y+rnd(-14,14),vx:rnd(-1.6,1.6),vy:rnd(-1.8,-.2),dr:.96,s:rnd(8,16),s2:rnd(36,64),se:easeOut,life:rnd(1000,1600),a:.28,add:0,fi:.1,fo:.3,c:c||'#3a2e32'})}
function pxShock(x,y,c,r,lw,delay){px({k:'ring',x,y,s:10,s2:r,se:easeOut,lw:lw||6,life:560,fo:.2,c,delay:delay||0})}
function pxTrail(A,B,dur,c,delay){const n=PN(dur/12);for(let i=0;i<n;i++){const t=i/n,e=t*t*(1.6-.6*t);const x=A.x+(B.x-A.x)*e,y=A.y+(B.y-A.y)*e;
 px({k:'dot',x:x+rnd(-5,5),y:y+rnd(-5,5),vx:rnd(-.7,.7),vy:rnd(-.7,.7),s:rnd(2,4.6),s2:0,life:rnd(280,460),c,delay:(delay||0)+t*dur});
 if(i%3===0)px({k:'spark',x,y,vx:rnd(-2.5,2.5),vy:rnd(-2.5,2.5),dr:.9,s:1.3,life:300,c:'#fff',delay:(delay||0)+t*dur})}}
function pxStream(D,A,c,n,delay){for(let i=0;i<PN(n);i++){const mx=(D.x+A.x)/2+rnd(-140,140),my=(D.y+A.y)/2+rnd(-60,60);px({k:'spark',len:1.4,path:[D.x+rnd(-40,40),D.y+rnd(-16,16),mx,my,A.x+rnd(-12,12),A.y+rnd(-8,8)],ease:easeSS,s:rnd(2,4),life:rnd(650,950),delay:(delay||0)+i*32,c,fo:.85})}}
function pxHex(x,y,r,c,delay){const n=PN(16);for(let i=0;i<n;i++){const a=i/n*TAU;px({k:'hex',x:x+Math.cos(a)*r,y:y+Math.sin(a)*r*.7,vx:Math.cos(a)*.5,vy:Math.sin(a)*.4,s:6,s2:11,rot:a,life:800,fi:.15,fo:.5,delay:(delay||0)+i*18,c})}}
function pxBubbles(b,c,n){for(let i=0;i<PN(n);i++)px({k:'bub',x:b.x+rnd(-b.w*.45,b.w*.45),y:b.y+rnd(0,b.h*.4),vx:0,vy:rnd(-1.6,-.6),wob:.05,dr:.99,s:rnd(2.5,6.5),life:rnd(900,1500),delay:i*40,fi:.15,c,add:0})}
function pxPlus(b,c,n){for(let i=0;i<PN(n);i++)px({k:'plus',x:b.x+rnd(-b.w*.4,b.w*.4),y:b.y+rnd(-6,10),vy:rnd(-1.5,-.7),dr:.99,s:rnd(3,6),life:rnd(900,1400),delay:i*55,fi:.15,c})}
function pxConverge(cx,cy,c,n,R,dur){for(let i=0;i<PN(n);i++){const a=rnd(0,TAU),r=R*rnd(.7,1.1);px({k:'spark',len:1.8,path:[cx+Math.cos(a)*r,cy+Math.sin(a)*r,cx+Math.cos(a+.8)*r*.45,cy+Math.sin(a+.8)*r*.45,cx,cy],ease:easeIn,s:rnd(1.5,3),life:dur*rnd(.75,1),delay:rnd(0,dur*.2),c:Array.isArray(c)?c[i%c.length]:c,fo:.9})}}
function pxConfetti(){const W=innerWidth,cs=['#ffd34d','#ff6a4a','#86d6bf','#8fd0ff','#d9a6ff','#f4ede1'];for(let i=0;i<PN(110);i++)px({k:'conf',x:rnd(0,W),y:rnd(-80,-10),vx:rnd(-1.5,1.5),vy:rnd(1.5,4),g:.04,dr:.99,wob:.06,s:rnd(7,12),vr:rnd(-.15,.15),life:rnd(2200,3400),delay:rnd(0,900),c:cs[i%cs.length],add:0,fo:.8})}
function pxAsh(){const W=innerWidth;for(let i=0;i<PN(50);i++)px({k:'smoke',x:rnd(0,W),y:rnd(-40,0),vx:rnd(-.4,.4),vy:rnd(.6,1.6),wob:.02,dr:1,s:rnd(1.5,3.2),life:rnd(2500,3500),delay:rnd(0,1200),c:'#9a8f88',a:.7,add:0})}
function pxWind(){const W=innerWidth,H=innerHeight;for(let i=0;i<PN(70);i++)px({k:'spark',len:4,x:rnd(-W*.3,0),y:rnd(H*.1,H*.9),vx:rnd(14,26),vy:rnd(-1,1),dr:.995,s:rnd(1,2.4),life:rnd(600,1000),delay:rnd(0,700),c:'#d8e4e0',a:.6})}
function pxComet(A,B,dur,c,delay,bend){delay=delay||0;const mx=(A.x+B.x)/2+(bend==null?rnd(-80,80):bend),my=(A.y+B.y)/2-Math.abs(bend==null?60:bend)*.5,P=[A.x,A.y,mx,my,B.x,B.y];
 px({k:'dot',path:P,ease:easeIn,s:7,life:dur,c,delay,fo:.97});px({k:'dot',path:P,ease:easeIn,s:3.5,life:dur,c:'#fff',delay,fo:.97});
 const n=PN(dur/10);for(let i=0;i<n;i++){const t=i/n,e=easeIn(t),m=1-e;const x=m*m*P[0]+2*m*e*P[2]+e*e*P[4],y=m*m*P[1]+2*m*e*P[3]+e*e*P[5];
  px({k:'dot',x,y,vx:rnd(-.8,.8),vy:rnd(-.8,.8),s:rnd(2,5),s2:0,life:rnd(260,420),c,delay:delay+t*dur});if(i%2===0)px({k:'spark',x,y,vx:rnd(-3,3),vy:rnd(-3,3),dr:.88,s:1.2,life:280,c:'#fff',delay:delay+t*dur})}}
function pxArc(x,y,r,a0,sw,c,s,delay){px({k:'arc',x,y,r,a0,sw,s:s||7,life:420,c,delay:delay||0,fo:.5})}
function avClone(aEl){const a=aEl&&aEl.querySelector('.av');if(!a)return null;const r=a.getBoundingClientRect();const d=fxEl('avc2',a.innerHTML,r.left+r.width/2,r.top+r.height/2);
 d.style.width=r.width+'px';d.style.height=r.height+'px';d.style.marginLeft=-r.width/2+'px';d.style.marginTop=-r.height/2+'px';return d}
function avMove(aEl,frames,dur,ghosts){for(let i=ghosts;i>=0;i--){const c=avClone(aEl);if(!c)return;if(i)c.classList.add('ghost');const o=i?.42-i*.1:1;
 fxAnim(c,frames.map((f,k)=>Object.assign({opacity:k===frames.length-1?0:o},f)),{duration:dur,delay:i*38,easing:'cubic-bezier(.6,0,.35,1)'})}}
function windUp(e,aEl,A,D,T){
 const a=aEl&&aEl.querySelector('.av'),r=a&&a.getBoundingClientRect(),S=r?{x:r.left+r.width/2,y:r.top+r.height/2}:A,dx=D.x-S.x,dy=D.y-S.y,sg=dx>=0?1:-1;
 const pulse=(c)=>avMove(aEl,[{transform:'scale(1)',filter:'brightness(1)'},{transform:'scale(1.35)',filter:`brightness(1.8) drop-shadow(0 0 12px ${c})`,offset:.4},{transform:'scale(1)',filter:'brightness(1)'}],T+250,0);
 if(e==='atk'){ // crescent sword wave
  pulse('#fff');if(!RM.matches){const ang=Math.atan2(dy,dx),dur=T*.75,P=[S.x,S.y,(S.x+D.x)/2,(S.y+D.y)/2,D.x,D.y];
   px({k:'wave',x:S.x,y:S.y,path:P,ease:easeIn,ang,s:34,s2:52,life:dur,c:'#fff4e0',delay:T*.25,fo:.95});
   for(let i=0;i<PN(18);i++){const t=i/PN(18),e2=easeIn(t);px({k:'spark',x:S.x+dx*e2,y:S.y+dy*e2,vx:rnd(-2,2)-dx/120,vy:rnd(-2,2)-dy/120,dr:.9,s:rnd(1,2.2),life:300,c:i%2?PC.gold:'#fff',delay:T*.25+t*dur})}
   setTimeout(()=>{pxArc(D.x,D.y,78,-2.6,2.4,'#fff',8);pxArc(D.x,D.y,64,-.6,-2.3,PC.gold,6,90)},T-70)}}
 else if(e==='heavy'){ // meteor from the sky
  pulse(PC.heavy);if(!RM.matches){const sx=D.x+sg*-140,sy=-70,P=[sx,sy,sx+(D.x-sx)*.4,sy+(D.y-sy)*.4,D.x,D.y];
   px({k:'meteor',x:sx,y:sy,path:P,ease:easeIn,s:16,life:T,c:PC.heavy,fo:.98});
   for(let i=0;i<PN(T/9);i++){const t=i/PN(T/9),e2=easeIn(t),x=sx+(D.x-sx)*e2,y=sy+(D.y-sy)*e2;
    px({k:'dot',x,y,vx:rnd(-1,1),vy:rnd(-1.5,.5),s:rnd(3,7),s2:0,life:rnd(300,500),c:i%3?PC.heavy:PC.gold,delay:t*T});if(i%3===0)px({k:'smoke',x,y,vx:rnd(-.5,.5),vy:rnd(-1,0),dr:.97,s:6,s2:22,life:700,a:.25,add:0,c:'#3a2e32',delay:t*T})}}}
 else if(e==='quick'){ // lightning straight across
  pulse(PC.quick);fxFlash(.15,200);if(!RM.matches){px({k:'zap',x:0,y:0,A:S,B:D,s:4,life:200,c:PC.quick,delay:T*.6,fo:.3});px({k:'zap',x:0,y:0,A:S,B:D,s:3,life:160,c:'#fff',delay:T*.6+150,fo:.3});
   pxSparks(S.x,S.y,[PC.quick,'#fff'],12,6,{g:0,delay:T*.6})}}
 else if(e==='drain'){ // blood tendril reaches out
  if(!RM.matches){const len=Math.hypot(dx,dy)||1;for(let k=0;k<3;k++){const off=(k-1)*60;px({k:'tend',x:0,y:0,pts:[S.x,S.y,(S.x+D.x)/2+off*(-dy/len)+rnd(-30,30),(S.y+D.y)/2+off*(dx/len),D.x+rnd(-14,14),D.y],nx:-dy/len,ny:dx/len,s:k===1?6:4,life:T+700,fo:.72,c:PC.drain,delay:k*50})}}
  avMove(aEl,[{transform:'scale(1)'},{transform:'scale(1.35)',offset:.4},{transform:'scale(1.2)'}],T+400,0)}
 else if(e==='poison'){ // lob a flask
  if(!RM.matches){const top=Math.min(S.y,D.y)-200;px({k:'flask',x:0,y:0,path:[S.x,S.y,(S.x+D.x)/2,top,D.x,D.y],ease:u=>u,s:12,vr:.28*sg,life:T,c:PC.poison,fo:.97});
   for(let i=0;i<PN(T/16);i++){const t=i/PN(T/16),m=1-t,x=m*m*S.x+2*m*t*(S.x+D.x)/2+t*t*D.x,y=m*m*S.y+2*m*t*top+t*t*D.y;px({k:'dot',x,y,vy:rnd(.3,1.4),g:.06,s:rnd(1.5,3.2),s2:0,life:rnd(300,500),c:PC.poison,delay:t*T})}}
  avMove(aEl,[{transform:'rotate(0) scale(1)'},{transform:`rotate(${-25*sg}deg) scale(1.3)`,offset:.3},{transform:`rotate(${20*sg}deg) scale(1.2)`,offset:.55},{transform:'rotate(0) scale(1)'}],T+200,0)}
 else if(e==='shield'){ // spinning hex disc, and a shield grows on the attacker
  pulse(PC.shield);if(!RM.matches){px({k:'hexdisc',x:0,y:0,path:[S.x,S.y,(S.x+D.x)/2+sg*50,(S.y+D.y)/2,D.x,D.y],ease:easeIn,s:22,vr:.35,life:T,c:PC.shield,fo:.97,delay:60});pxHex(S.x,S.y,48,PC.shield);
   for(let i=0;i<PN(14);i++){const t=i/PN(14),e2=easeIn(t);px({k:'hex',x:S.x+dx*e2,y:S.y+dy*e2,s:5,s2:0,rot:rnd(0,1),life:380,c:PC.shield,delay:60+t*T})}}}
 else if(e==='elim'){ // a beam shoots across, then crosses the target out
  pulse(PC.elim);if(!RM.matches){px({k:'beam',x:0,y:0,A:S,B:D,s:4,life:T+120,c:'#ff8a6a',fo:.75});pxSparks(S.x,S.y,['#fff','#ff8a6a'],10,5,{g:0})}}
 else if(e==='swap'){ // a purple vortex carrying cards
  pulse(PC.swap);if(!RM.matches){const O=[S.x,S.y,D.x,D.y];for(let i=0;i<PN(26);i++)px({k:'dot',x:S.x,y:S.y,orb:O,r:rnd(20,46),ph:rnd(0,TAU),spin:rnd(9,13),s:rnd(1.8,3.6),life:T,c:i%3?PC.swap:'#fff',fo:.85,delay:rnd(0,60)});
   for(let i=0;i<4;i++)px({k:'card',x:S.x,y:S.y,orb:O,r:34,ph:i*TAU/4,spin:11,s:20,vr:.25,life:T,c:PC.swap,fo:.9})}}
 else{ if(!RM.matches)pxComet(S,D,T,PC[e]||'#fff',0);pulse('#fff')}
}
/* hooks onto the existing DOM effects */
{const _att=fxAttack;fxAttack=function(e,aEl,dEl,ok,iTake,dA,dD){_att.apply(this,arguments);if(!aEl||!dEl||RM.matches)return;
 const A=mid(aEl),D=mid(dEl),T=e==='heavy'?560:430,c=PC[e]||'#fff';
 setTimeout(()=>{
  if(ok){pxHex(D.x,D.y,72,PC.shield);pxSparks(D.x,D.y,[PC.shield,'#fff'],26,10);setTimeout(()=>{pxSparks(A.x,A.y,[PC.red,PC.gold],30,11);pxShock(A.x,A.y,PC.red,120);pxSmoke(A.x,A.y,5)},560);return}
  if(e==='atk'){pxSparks(D.x,D.y,['#fff',PC.gold],22,13,{dir:-.5,spread:.45});pxSparks(D.x,D.y,['#fff',PC.gold],22,13,{dir:Math.PI+.5,spread:.45,delay:120});pxShock(D.x,D.y,'#fff',130,5);pxDebris(D.x,D.y,['#f4ede1','#c9bfb3'],10,9)}
  else if(e==='heavy'){[0,120,240].forEach((t,j)=>pxShock(D.x,D.y,j?PC.heavy:'#fff',200+j*40,9-j*2,t));pxDebris(D.x,D.y,['#c9a27a','#8a6a4a','#f4ede1'],28,13);pxSmoke(D.x,D.y+10,14);pxSparks(D.x,D.y,[PC.heavy,PC.gold,'#fff'],46,15);
   for(let i=0;i<PN(24);i++)px({k:'dot',x:D.x+rnd(-80,80),y:D.y+rnd(-20,20),vx:rnd(-.6,.6),vy:rnd(-2.2,-.6),wob:.04,s:rnd(1.2,2.6),life:rnd(1200,2000),delay:200+i*30,c:PC.heavy,fi:.1})}
  else if(e==='quick'){pxSparks(D.x,D.y,[PC.quick,'#fff'],40,16,{g:.05});pxShock(D.x,D.y,PC.quick,140,4);setTimeout(()=>{pxSparks(D.x+30,D.y,[PC.quick,'#fff'],26,13,{g:.05});pxGlow(D.x,D.y,PC.quick,18,4)},180)}
  else if(e==='poison'){for(let i=0;i<PN(30);i++){const a=rnd(Math.PI*1.1,Math.PI*1.9),v=rnd(3,9);px({k:'dot',x:D.x,y:D.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.32,dr:.98,s:rnd(2,4.5),life:rnd(700,1100),c:PC.poison})}pxBubbles(box(dEl),PC.poison,18);pxSmoke(D.x,D.y,8,'#2f5a2a')}
  else if(e==='drain'){pxSparks(D.x,D.y,[PC.drain,'#fff'],20,10);pxShock(D.x,D.y,PC.drain,120,5);pxStream(D,A,PC.drain,30,120);setTimeout(()=>{pxPlus(box(aEl),PC.heal,12);pxShock(A.x,A.y,PC.heal,110,4)},1000)}
  else if(e==='shield'){pxShock(D.x,D.y,PC.shield,140,6);pxDebris(D.x,D.y,[PC.shield,'#dff2ff','#fff'],18,10);pxSparks(D.x,D.y,[PC.shield,'#fff'],20,10);pxHex(A.x,A.y,60,PC.shield,200)}
  else if(e==='elim'){px({k:'line',x:D.x,y:D.y,ang:.75,L:180,s:7,life:600,c:'#ff6a4a',fo:.6});px({k:'line',x:D.x,y:D.y,ang:-.75+Math.PI,L:180,s:7,life:600,c:'#ff6a4a',fo:.6,delay:130});
   pxDebris(D.x,D.y,['#f4ede1','#e8dcc8','#d8ccb8'],16,9);pxSparks(D.x,D.y,['#ff8a6a','#fff'],18,10)}
  else if(e==='swap'){pxShock(D.x,D.y,PC.swap,150,6);pxConverge(D.x,D.y,[PC.swap,'#fff'],28,120,420);for(let i=0;i<PN(8);i++){const a=rnd(0,TAU),v=rnd(4,9);px({k:'card',x:D.x,y:D.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,g:.25,dr:.97,vr:rnd(-.3,.3),s:16,life:900,c:PC.swap})}}
  else{pxSparks(D.x,D.y,[c,'#fff'],24,11);pxShock(D.x,D.y,c,130,5)}
  if(dD>=12){pxShock(D.x,D.y,'#fff',240,11,60);pxGlow(D.x,D.y,'#fff',20,7)}
  if(iTake)pxSparks(innerWidth/2,innerHeight,[PC.red,PC.gold],20,12,{dir:-Math.PI/2,spread:.9})
 },T)}}
{const _play=fxPlay;fxPlay=function(c,fromTop){_play.apply(this,arguments);if(RM.matches)return;const E=EFF[c.e];if(!E)return;const W=innerWidth,H=innerHeight,col=PC[c.e]||'#fff';
 pxTrail({x:W/2,y:H/2+(fromTop?-1:1)*H*.65},{x:W/2,y:H/2},470,col);setTimeout(()=>{pxShock(W/2,H/2,col,160,4);pxGlow(W/2,H/2,col,22,6);pxSparks(W/2,H/2,['#fff',col],14,8,{g:.02})},470);
 setTimeout(()=>pxTrail({x:W/2,y:H/2},{x:W/2,y:H*.22},300,col),830)}}
{const _chg=chargeFx;chargeFx=function(ok){_chg.apply(this,arguments);if(RM.matches)return;const W=innerWidth,H=innerHeight,cx=W/2,cy=H*.42;
 if(!ok){pxSmoke(cx,cy,10,'#5a5052');return}pxConverge(cx,cy,[PC.gold,'#fff',PC.heavy],56,Math.max(W,H)*.55,640);setTimeout(()=>{pxSparks(cx,cy,[PC.gold,'#fff'],40,14,{g:.05});pxShock(cx,cy,PC.gold,190,7);pxShock(cx,cy,'#fff',120,4,90)},620)}}
{const _ex=fxExtras;fxExtras=function(list,bar){_ex.apply(this,arguments);if(RM.matches)return;(list||[]).forEach((f,i)=>setTimeout(()=>{const el=f.p!=null?bar(f.p):null,b=el&&box(el);
  if((f.k==='guard'||f.k==='capsule')&&b)pxHex(b.x,b.y,Math.max(60,b.w*.36),f.k==='capsule'?PC.heal:PC.shield);
  else if(f.k==='absorb'&&b){pxDebris(b.x,b.y,[PC.shield,'#fff'],16,9);pxSparks(b.x,b.y,PC.shield,18,9)}
  else if((f.k==='psn'||f.k==='tick')&&b)pxBubbles(b,PC.poison,f.k==='psn'?16:10);
  else if(f.k==='parasite'&&b){const s=box(bar(1));pxTrail(s,b,800,PC.poison);setTimeout(()=>pxBubbles(b,PC.poison,10),800)}
  else if(f.k==='regen'&&b)pxPlus(b,PC.heal,14);
  else if(f.k==='storm')pxWind();
  else if(f.k==='resist'&&b)pxSparks(b.x,b.y,[PC.red,PC.gold],24,10)
 },i*450))}}
{const _chk=fxCheck;fxCheck=function(){_chk.apply(this,arguments);if(RM.matches||!g||g.st!=='over'||(mode!=='stage'&&mode!=='local'&&mode!=='online'))return;
 if(once('pxo'+g.gid)){const me=meIdx(),win=mode==='local'||(me!=null&&g.hp[me]>0&&g.hp[1-me]<=0)||(me!=null&&g.hp[me]>g.hp[1-me]);setTimeout(win?pxConfetti:pxAsh,250)}}}
/* ---------- views ---------- */
const hpShown={};
const seenA=new Set();const once=k=>{if(seenA.has(k))return false;if(seenA.size>800)seenA.clear();seenA.add(k);return true};
let flash='',avOpen=false,ttOpen=false;
function alertLine(t){flash=t}
function subChips(){return DATA.map(S=>{const n=S.q.filter(q=>cfg.old||!q.old).length;return `<button class="chip" data-sub="${esc(S.id)}" aria-pressed="${cfg.subs.includes(S.id)}">${esc(S.name)} ${n}</button>`}).join('')}
function poolCount(){return pool(cfg.subs,cfg.old).length}
function homeStatus(){const el=$('#rs');if(!el)return;
 const up=roomState==='yes'&&(net!=='mqtt'||mq?.client.connected);
 const ok=up&&poolCount()>0;
 document.querySelectorAll('[data-net]').forEach(b=>b.disabled=!ok);
 const viewers=lobbyPeers.filter(p=>p.kind==='viewer');
 let t;
 if(roomState==='wait')t='連線準備中…';
 else if(roomState==='no')t=net==='claude'?'這個畫面連不上線上對戰：要登入 Claude，並由網頁擁有者在分享選單邀請你。改用挑戰碼、對電腦或同機雙人一樣能玩。':'連不上線上對戰的伺服器，稍後重新整理再試，或改用挑戰碼。';
 else if(!up)t='重新連線中…';
 else if(seeking)t=`配對中…${viewers.length} 人在線`;
 else t=`${viewers.length} 人在線`;
 el.textContent=t;
 const sv=$('#srv');if(sv&&net==='mqtt'&&mq){const st=mq.client.state||[];sv.textContent=`伺服器 ${st.filter(x=>x==='OK').length}/${st.length}：${BROKERS.map((u,i)=>u.split('/')[2].split('.')[1]+' '+(st[i]||'')).join('、')}`}}
function vHome(){
 const n=poolCount();
 return `<section class="hero"><div><h1>題卡對決</h1><p>把期末考古題變成卡牌丟給對手。他答錯就扣血，答對就反擊你。一局三分鐘，血多的人贏。</p></div>
 <div class="fan" aria-hidden="true">${['heavy','drain','atk'].map((k,i)=>`<div class="c"><b>${EFF[k].n}</b><small>${['病理','藥理','生理'][i]}</small><small>${EFF[k].d}</small>${ic(k,'i big')}</div>`).join('')}</div></section>
 ${flash?`<div class="panel" role="status">${esc(flash)}</div>`:''}
 <div class="panel"><div class="me"><button class="avme" id="avpick" aria-expanded="${avOpen}" aria-label="頭像：${avName(cfg.ava)}，點一下換頭像">${av(cfg.ava,'av xl')}<small>${avOpen?'收起':'換頭像'}</small></button>
 <label class="field" style="flex:1;margin:0"><span>你的暱稱</span><input id="nick" maxlength="16" autocomplete="off" placeholder="對手會看到的名字" value="${esc(cfg.nick)}"></label></div>
 <div class="ttrow"><button class="chip" id="ttpick" aria-expanded="${ttOpen}">${ic('crown','i')}稱號：${cfg.tt?esc(ttText(cfg.tt)):'未佩戴'}</button><span class="note">已解鎖 ${Object.keys(TITLES).filter(n=>+n<=stageBest()).length}/10</span></div>
 ${ttOpen?`<div class="tts">${Object.entries(TITLES).map(([n,t])=>{n=+n;const ok=n<=stageBest();return `<button class="ttb" data-tt="${n}" ${ok?'':'disabled'} aria-pressed="${cfg.tt===n}"><b>${ok?esc(t):'？？？'}</b><span>${ok?'打倒 '+esc(STAGES[n-1]):'打倒第 '+n+' 關頭目解鎖'}</span></button>`}).join('')}<button class="ttb" data-tt="0" aria-pressed="${!cfg.tt}"><b>不戴稱號</b><span>名字下面不顯示</span></button></div>`:''}
 ${avOpen?`<div role="radiogroup" aria-label="選一個頭像">${PICK_GRP.map(([t,ks])=>`<h3 class="avh">${t}</h3><div class="avs">${ks.map(k=>`<button class="avb" data-ava="${k}" role="radio" aria-checked="${cfg.ava===k}" aria-label="${avName(k)}"><span class="avc">${av(k)}<small>${avName(k)}</small></span></button>`).join('')}</div>`).join('')}</div>`:''}
 <div class="cols"><div><h2>線上對戰</h2>
 <div class="row">${seeking?`<button class="btn main" id="unseek">取消配對</button>`:`<button class="btn main" id="seek" data-net>${ic('link')}快速配對</button>`}<button class="btn" id="mk" data-net>建立房間</button></div>
 <div class="row" style="margin-top:10px"><input class="code" id="code" maxlength="9" placeholder="房間碼 8 碼" autocomplete="off" aria-label="房間碼" style="min-height:46px;border-radius:12px;border:1.5px solid var(--line);background:var(--felt);color:var(--ink);padding:0 12px"><button class="btn" id="join" data-net>加入</button></div>
 <p class="note" id="rs"></p></div>
 <div><h2>自己練</h2><div class="row"><button class="btn" id="vb" ${n?'':'disabled'}>${ic('bot')}關卡模式 ${stageBest()}/${NST}</button><button class="btn" id="vl" ${n?'':'disabled'}>${ic('two')}同一台雙人</button></div>
 <p class="note">關卡模式：一關一關打電腦，不限時，把對手打到 0 血才過關，越後面越強；出牌前先自己答題蓄力，還有錯題關。同一台雙人：輪流拿手機，出牌的人看得到正解。</p></div></div></div>
 <div class="panel"><h2>挑戰碼對戰</h2><p class="note">不用連線也不用登入。你打一副 ${N_CH} 張的牌，拿到挑戰碼傳給同學；他打同一副，每張卡比誰答對、誰比較快，效果照卡牌算。他打完的回傳碼貼回這裡，你也看得到結果。</p>
 <div class="row"><button class="btn main" id="cmk" ${n?'':'disabled'}>${ic('cards')}出一份挑戰</button></div>
 <label class="field" style="margin-top:12px"><span>貼上挑戰碼或回傳碼</span><textarea id="ccode" rows="2" autocomplete="off" placeholder="QC1. 開頭的一串字" style="font:14px/1.4 monospace;border-radius:12px;border:1.5px solid var(--line);background:var(--felt);color:var(--ink);padding:10px;resize:vertical"></textarea></label>
 <button class="btn" id="ctake">接受挑戰</button></div>
 <div class="panel"><h2>出題範圍</h2><div class="row">${subChips()}</div>
 <div class="row" style="margin-top:10px"><button class="chip" id="old" aria-pressed="${cfg.old}">非今年老師出的考古題：${cfg.old?'出':'不出'}</button><span class="note">共 ${n} 張題卡${n?'':'，至少選一科'}</span></div>
 <p class="note">線上對戰用房主的範圍。</p></div>
 <div class="panel"><h2>卡牌效果</h2><div class="rules">${Object.entries(EFF).map(([k,e])=>`<div class="rule"><b>${ic(k)}${e.n}</b><span>${e.d}</span></div>`).join('')}</div>
 <p class="note" style="margin-top:12px">每人 ${HP} 血、手上 4 張牌，輪流出一張給對方作答。出牌限 15 秒，作答限 20 秒，超時算答錯。答對就反擊出牌的人 3 血（重擊反彈 6）。三分鐘到時血多的人贏，同血比答對題數。</p></div>
 <p class="note" id="srv" style="text-align:center;margin:8px 0 24px"></p>`}

function plBar(p,me){
 const turn=g.st==='play'&&g.ph.k==='pick'&&g.ph.a===p;
 const d=g.res&&g.ph.k==='rev'?g.res.dd[p]:0;
 const fx=d&&once('hp'+g.gid+g.ph.id+'-'+p)?(d<0?' hit':' heal'):'';
 const hk=g.gid+'-'+p,from=hpShown[hk]??g.hp[p];hpShown[hk]=g.hp[p];
 return `<div class="pl${turn?' turn':''}${fx}">${av(g.av&&g.av[p])}<span class="nm">${esc(g.names[p]||'等待中')}${me?' <span class="tag">你</span>':''}${g.tt&&ttText(g.tt[p])?`<small class="ttl">${esc(ttText(g.tt[p]))}</small>`:''}</span>${g.sh&&g.sh[p]?'<span class="tag st">'+ic('shield','i s')+'盾</span>':''}${g.psn&&g.psn[p]?'<span class="tag st">'+ic('poison','i s')+g.psn[p]+'</span>':''}<div class="hp${g.hp[p]<=mx(p)*.3?' low':''}" data-from="${from}" data-to="${g.hp[p]}" data-max="${mx(p)}"><b style="width:${from/mx(p)*100}%"></b><i style="width:${from/mx(p)*100}%"></i></div><span class="num pop">${g.hp[p]}${fx?`<em class="${d<0?'m':'p'}">${d>0?'+':''}${d}</em>`:''}</span><span class="sc">答對 ${g.cor[p]}/${g.tot[p]}</span></div>`}
function card(c,i,can,own){const q=getQ(c.q),E=EFF[c.e],nw=once('hc'+(g&&g.gid)+own+c.q+c.e),fog=mode==='stage'&&own===0&&has('fog');return `<button class="hc${nw?' new':''}" style="--i:${i}" data-pick="${i}" ${can?'':'disabled'} aria-label="${esc(E.n)}，${esc(q?.sub)}"><span class="t">${ic(c.e)}${E.n}</span><span class="s">${fog?'迷霧中':esc(q?.sub)}</span><span class="p">${fog?'看不到題目，出牌蓄力時才看得到':esc(q?.s)}</span><span class="d">${E.d}</span></button>`}
function optsHtml(q,o){return `<div class="opts${o.fade?' new':''}">${q.o.map((t,i)=>{let cl='';if(o.key&&q.k.includes(i))cl+=' key'+(o.anim?' new':'');if(o.bad===i)cl+=' bad'+(o.anim?' new':'');if(o.mine===i)cl+=' mine';const cut=(o.cut||[]).includes(i);if(cut)cl+=' cut';return `<button class="opt${cl}" data-ans="${i}" ${o.can&&!cut?'':'disabled'}><b>${L[i]}</b><span>${esc(t)}</span></button>`}).join('')}</div>`}
function vStage(me){
 const ph=g.ph,a=ph.a,d=1-a,N=g.names,local=mode==='local';
 const spec=me===null;
 if(ph.k==='pick'){
  const sn=once('say'+g.gid+'-'+ph.id)?' new':'';
  if(local)return `<p class="say${sn}">${esc(N[a])} 出牌</p><p class="hint">從下面挑一張丟給 ${esc(N[d])}。卡上看得到題目，挑你覺得他不會的。</p>`;
  if(!spec&&a===me)return `<p class="say${sn}">輪到你出牌</p><p class="hint">${g.chg?`從下面挑一張丟給 ${esc(N[d])}。出牌前要先自己答這題蓄力，答對傷害 1.5 倍，挑你有把握的。`:`從下面挑一張丟給 ${esc(N[d])}。卡上看得到題目，挑你覺得他不會的。`}</p>`;
  return `<p class="say${sn}">${esc(N[a])} 正在選牌…</p><p class="hint">等一下你要回答他丟過來的題目。</p>`}
 const c=ph.c,q=getQ(c.q),E=EFF[c.e];
 if(ph.k==='chg'){const sn=once('chg'+g.gid+'-'+ph.id)?' new':'';
  return `<div class="played${sn}">${ic(c.e)}${E.n}<small>${esc(q.sub)}・蓄力</small></div><p class="say" style="font-size:18px;margin:6px 0">先自己答這題，答對這張卡傷害變 1.5 倍</p><p class="qs${sn}">${esc(q.s)}</p>`+optsHtml(q,{can:true,fade:!!sn})+'<p class="hint">答錯或超時，這張卡照原本的傷害丟出去。</p>'}
 const fly=once('pl'+g.gid+'-'+ph.id+'-'+c.q)&&ph.k==='ans',nw=fly?' new':'';
 const pwLine=c.pw?(c.pw>1?'<p class="res ok" style="margin:4px 0 8px">蓄力成功，這張傷害 ×1.5</p>':`<p class="res bad" style="margin:4px 0 8px">蓄力失敗${c.pc>=0?'，你選了 '+L[c.pc]:'（超時）'}，照原本傷害</p>`):'';
 const head=`<div class="played${nw}">${ic(c.e)}${E.n}<small>${esc(q.sub)}・${esc(N[a])} 出給 ${esc(N[d])}</small></div><p class="qs${nw}">${esc(q.s)}</p>`;
 if(ph.k==='ans'){
  const iAns=local||(!spec&&me===d);
  const cut=ph.cut||[];
  if(iAns){const sent=pending&&pending.ph===ph.id;const nE=(g.hands[d]||[]).filter(x=>x.e==='elim').length,left=q.o.length-q.k.length-cut.length;
   const eb=!sent&&nE&&left>1?`<div class="row" style="margin:0 0 8px"><button class="btn sm" id="useElim">${ic('elim')}用刪去法（手上 ${nE} 張）</button></div>`:'';
   return head+(local?`<p class="hint">${esc(N[d])} 作答，${esc(N[a])} 先別偷看</p>`:'')+eb+optsHtml(q,{can:!sent,mine:sent?pending.v:-1,fade:fly,cut})+(sent?'<p class="hint">已送出，等結果…</p>':'')}
  return head+pwLine+optsHtml(q,{key:true,can:false,fade:fly,cut,bad:c.pw&&c.pw===1&&c.pc>=0?c.pc:-1})+`<p class="hint">綠框是正解。等 ${esc(N[d])} 作答…</p>`}
 if(ph.k==='rev'){
  const r=g.res,ok=r.ok;
  const mn=r.main??(ok?-r.dd[a]:-r.dd[d]),hl=r.healed??(r.dd[a]>0?r.dd[a]:0);
  const msg=(ok?`${N[d]} 答對了，反擊 ${N[a]} ${mn} 血`:(r.ch<0?`${N[d]} 超時，扣 ${mn} 血`:`${N[d]} 答錯，扣 ${mn} 血`)+(hl>0?`，${N[a]} 回 ${hl} 血`:''))+((r.notes||[]).length?'。'+r.notes.join('，'):'');
  const ra=once('rv'+g.gid+'-'+ph.id);
  return head+optsHtml(q,{key:true,bad:ok?-1:r.ch,can:false,anim:ra,cut:ph.cut||[]})+`<p class="res ${ok?'ok':'bad'}${ra?' new':''}">${esc(msg)}</p><p class="hint">正解：${esc(q.h)}</p>`}
 return ''}
function vBattle(){
 const me=meIdx(),view=me===null?0:me,opp=1-view;
 const local=mode==='local';
 const handOwner=local?g.ph.a:view;
 const canPick=g.st==='play'&&g.ph.k==='pick'&&(local||(me!==null&&g.ph.a===me))&&!(pending&&pending.ph===g.ph.id);
 const hand=g.hands[handOwner]||[];
 const title=mode==='stage'?(g.wr?'錯題關・錯題幽靈':`第 ${g.lv} 關・${esc(stageCfg(g.lv).name)}`):local?'同一台雙人':(me===null?'觀戰中':'線上對戰');
 if(paused&&canPause())return `<div class="pausepg"><div class="pausebox">${ic('pause','i big')}<h2>暫停中</h2><p class="note">${title}・${g.hp[0]} 血 對 ${g.hp[1]} 血。計時和對手都停住了，按繼續回到剛才那一步。</p><button class="btn main" id="resume">${ic('play','i')}繼續</button><button class="btn sm" id="quit">離開這關</button></div></div>`;
 return `<div class="bt"><div class="top"><h3>${title}</h3><span class="topbtns">${canPause()?`<button class="btn sm" id="pause" aria-label="暫停">${ic('pause','i')}暫停</button>`:''}<button class="btn sm" id="quit">離開</button></span></div>
 ${O?.gone?`<div class="panel" role="status">${O.role==='host'?'對手斷線了。他重新連上就會接著打，也可以按「離開」。':'和房主的連線斷了，正在等他回來，也可以按「離開」。'}</div>`:''}
 ${plBar(opp,false)}
 <div class="mid"><span class="clock" id="clk">3:00</span><div class="tbar" id="tb"><i></i></div></div>
 ${mode==='stage'&&g.boss&&g.boss.length?`<p class="note sk">頭目技能：${g.boss.map(k=>`<b>${SK[k].n}</b>（${SK[k].d}）`).join('、')}</p>`:''}
 <div class="stage">${vStage(me)}</div>
 ${mode==='online'?'<p class="note" id="nl" style="margin:8px 0 0"></p>':''}
 <div class="mybar">${plBar(view,me!==null&&!local)}</div>
 ${me===null&&!local?'':`<p class="note hl">${local?esc(g.names[handOwner])+' 的手牌':'你的手牌'}</p>${(g.ph.k==='ans'||g.ph.k==='chg'||g.ph.k==='rev')&&!canPick?`<div class="hand mini">${hand.map(c=>`<span class="hmini">${ic(c.e,'i')}${EFF[c.e].n}</span>`).join('')}</div>`:`<div class="hand${canPick?' go':''}">${hand.map((c,i)=>card(c,i,canPick,handOwner)).join('')}</div>`}`}</div>`}
function vStages(){
 const best=stageBest(),cur=Math.min(NST,best+1),wl=wrongList().length;
 return `<div class="top"><h3>關卡模式</h3><button class="btn sm" id="quit">回首頁</button></div>
 <div class="panel"><p style="margin:0 0 6px">已過 <b>${best}</b>/${NST} 關。不限時，把對手打到 0 血才過關；每章第 10 關是頭目，血更多、更會答，還有專屬技能，打倒就解鎖稱號（已解鎖 ${Object.keys(TITLES).filter(n=>+n<=best).length}/10）。</p><p class="note" style="margin:0 0 10px">你出牌前要先自己答那張卡的題目（蓄力），答對傷害變 1.5 倍。出題範圍照首頁的設定，進度存在這台裝置的瀏覽器裡。</p>
 <div class="wbox"><div><b>錯題關</b><span class="note">${wl?`錯題本有 ${wl} 題。這關只出這些題，答對就從錯題本移除。`:'打關卡答錯的題會收進錯題本，收到題目就能打這關。'}</span></div><button class="btn sm${wl?' main':''}" id="wrongGo" ${wl?'':'disabled'}>開始</button></div>
 ${CHAPTERS.map((cn,c)=>{const lo=c*10+1,hi=c*10+10,doneN=Math.max(0,Math.min(10,best-c*10));
  return `<details class="chap"${cur>=lo&&cur<=hi?' open':''}><summary><b>第 ${c+1} 章・${esc(cn)}</b><span>${lo}–${hi} 關・${doneN}/10${lo>best+1?'・未解鎖':''}</span></summary><div class="stages">${STAGES.slice(lo-1,hi).map((nm,k)=>{const n=lo+k,S=stageCfg(n),open=n<=best+1;const cls=(n<=best?' done':n===best+1?' next':'')+(S.boss?' boss':'');
  return `<button class="stg${cls}" data-lv="${n}" ${open?'':'disabled'} aria-label="第 ${n} 關 ${esc(nm)}${open?'':'，尚未解鎖'}">${av('e'+n,'av stgav')}<b>${n}</b><span>${esc(nm)}${S.boss?'・頭目':''}</span><span>${S.hp} 血・答對率約 ${Math.round(S.acc*100)}%</span>${S.boss?`<span class="skl">${n===100?'技能：隨機兩個前面頭目的技能':'技能：'+BOSS_SK[n].map(k=>SK[k].n+'，'+SK[k].d).join('')}</span><span class="skl">稱號：${n<=best?esc(TITLES[n]):'打倒後解鎖'}</span>`:''}</button>`}).join('')}</div></details>`}).join('')}</div>`}
function vOver(){
 const me=meIdx(),N=g.names,w=g.win;
 let t;if(w===-1)t='平手';else if(mode==='local')t=`${N[w]} 獲勝`;else if(me===null)t=`${N[w]} 獲勝`;else t=w===me?'你贏了':'你輸了';
 let reRow;
 if(mode==='online'){
  const me2=meIdx(),op=oppPeer(),gone=!op||O.gone,oA=op&&op.presence?.again===g.gid,mA=O.again===g.gid;
  const n=(mA?1:0)+(oA?1:0);
  reRow=me2===null?'<span class="note">等兩位玩家決定要不要再來一局…</span>':
   (gone?'<button class="btn main" disabled>再來一局</button><span class="note" style="color:var(--acc)">對手已退出</span>':`<button class="btn main" ${mA?'disabled':'id="again"'}>再來一局 ${n}/2</button>`);
 }else if(mode==='stage'){
  const win=w===0;
  if(g.wr){const n=wrongList().length;t=win?'錯題關過關':'錯題關失敗';reRow=(n?'<button class="btn main" id="again">再打一次錯題關</button>':'')+'<button class="btn" id="tolist">關卡列表</button>'+`<span class="note">錯題本還有 ${n} 題</span>`}
  else{t=win?(g.lv===NST?'全部破關！':`第 ${g.lv} 關過關`):`第 ${g.lv} 關失敗`;
  reRow=(win?(g.lv<NST?'<button class="btn main" id="nextlv">下一關</button>':''):'<button class="btn main" id="again">再挑戰</button>')+'<button class="btn" id="tolist">關卡列表</button>'}
 }else reRow='<button class="btn main" id="again">再來一局</button>';
 return `<div class="top"><h3>本局結束</h3><button class="btn sm" id="quit">回首頁</button></div>
 <div class="over panel"><div class="ovav">${av(g.av&&g.av[0],'av lg')}<span>VS</span>${av(g.av&&g.av[1],'av lg')}</div><h2${once('ov'+g.gid)?' class="new"':''}>${esc(t)}</h2><p>${esc(N[0])} ${g.hp[0]} 血・答對 ${g.cor[0]}/${g.tot[0]}　｜　${esc(N[1])} ${g.hp[1]} 血・答對 ${g.cor[1]}/${g.tot[1]}</p>
 <div class="row">${reRow}</div>${g.newTt?`<div class="unlock${once('ul'+g.gid)?' new':''}">${ic('crown','i')}<div><b>解鎖稱號「${esc(TITLES[g.newTt])}」</b><span class="note">到首頁點頭像旁的稱號就能戴上。</span></div><button class="btn sm main" id="wearTt" data-tt="${g.newTt}">${cfg.tt===g.newTt?'已戴上':'馬上戴上'}</button></div>`:''}</div>
 <h2 style="font-size:22px;margin-top:8px">這局的題目</h2>
 <div class="rev">${g.hist.map(h=>{const q=getQ(h.q);if(!q)return '';return `<div class="rv"><div class="w">${esc(q.sub)}・${esc(N[h.d])}${h.chg?' 蓄力':''} ${h.ok?'答對':(h.ch<0?'超時':'答錯，選了 '+L[h.ch])}${q.old?'<span class="tag">非今年老師</span>':''}</div><div>${esc(q.s)}</div><div style="margin-top:4px"><b>正解 ${q.k.map(i=>L[i]).join('、')}：</b>${esc(q.k.map(i=>q.o[i]).join('；'))}</div><details><summary>詳解</summary>${esc(q.e)}</details></div>`}).join('')||'<p class="note">這局沒有作答紀錄。</p>'}</div>`}
function vWait(){
 const host=O.role==='host',ps=O.peers.filter(p=>p.kind==='viewer');
 const code=O.name.startsWith('r-')?O.name.slice(2):'';
 const opp=host?(g.gp?g.names[1]:''):(g?.names?.[0]||'');
 const subs=(g?.subs||[]).map(id=>DATA.find(S=>S.id===id)?.name).filter(Boolean).join('、');
 return `<div class="top"><h3>${O.quick?'配對成功':'房間'}</h3><button class="btn sm" id="quit">離開</button></div>
 <div class="panel">${code?`<p class="note">${host?'把房間碼告訴同學，他在首頁輸入就能加入':'房間碼'}</p><div class="room">${esc(showCode(code))}</div>`:''}
 <div class="plist"><div>${av(g?.av?.[0]||(host?cfg.ava:'student'),'av sm')}${host?esc(nick())+'（你，房主）':esc(opp||'房主')+'（房主）'}${ttText(g?.tt?.[0])?`<small class="ttl">${esc(ttText(g.tt[0]))}</small>`:''}</div><div>${host?(opp?av(g.av?.[1],'av sm')+esc(opp)+(ttText(g.tt?.[1])?`<small class="ttl">${esc(ttText(g.tt[1]))}</small>`:''):'等對手進來…'):av(cfg.ava,'av sm')+esc(nick())+'（你）'+(ttText(cfg.tt)?`<small class="ttl">${esc(ttText(cfg.tt))}</small>`:'')}</div></div>
 ${subs?`<p class="note">出題範圍：${esc(subs)}${g.old?'，含非今年老師':''}</p>`:''}
 ${host?(g.gp?'<p class="say">對手到了，<span id="cd">3</span> 秒後開始</p>':'<p>等對手進來…</p>'):(g?(g.gp&&g.gp===O.me?'<p class="say">配對成功，<span id="cd">3</span> 秒後開始</p>':(g.gp?'<p>房間已有兩人，你會在旁邊觀戰。</p>':'<p>進房中…</p>')):'<p>找房主中…如果一直沒反應，房間碼可能打錯了。</p>')}
 <p class="note">${ps.length} 人在房間裡</p><p class="note" id="nl"></p></div>`}

let lastHtml='';
function render(){
 const app=$('#app');let h;
 if(mode==='home')h=vHome();
 else if(mode==='stages')h=vStages();
 else if(mode==='chal')h=vChal();
 else if(mode==='online'&&(!g||g.st==='wait'))h=vWait();
 else if(g&&g.st==='over')h=vOver();
 else if(g)h=vBattle();
 else h='<p class="note">準備中…</p>';
 if(h===lastHtml)return;
 const keep=document.activeElement&&document.activeElement.id;
 const st0=$('.bt .stage'),sk=g&&g.ph?g.gid+'-'+g.ph.id+'-'+g.ph.k:'',sy=st0&&st0.dataset.k===sk?st0.scrollTop:0;
 app.innerHTML=h;lastHtml=h;
 const bt=!!$('.bt');if(bt&&!document.body.classList.contains('inbt'))window.scrollTo(0,0);document.body.classList.toggle('inbt',bt);if(bt){const st=$('.bt .stage');if(st){st.dataset.k=sk;st.scrollTop=sy}}
 if(keep&&$('#'+keep)&&(keep==='nick'||keep==='code'||keep==='ccode')){const el=$('#'+keep);el.focus();try{el.setSelectionRange(el.value.length,el.value.length)}catch(e){}}
 if(mode==='home')homeStatus();
 clock();
 try{fxCheck()}catch(e){console.error(e)}
}
function clock(){
 const nl=$('#nl');if(nl&&O){const ls=O.gr.lastSeen?O.gr.lastSeen():0,on=O.gr.connected?O.gr.connected():true;nl.textContent=(on?'連線正常':'重新連線中…')+(ls?`・對手 ${Math.max(0,Math.round((Date.now()-ls)/1000))} 秒前有回應`:'')}
 if(mode==='online'&&pending&&g&&pending.ph===g.ph.id&&Date.now()-pending.at>6000){pending=null;lastHtml='';render()}
 const c=$('#clk'),b=$('#tb');if(!c)return;
 if(mode==='chal'){if(!C||C.k==='done')return;const cd=C.cards[C.i],dur=cd.e==='quick'?T_QUICK:T_ANS,el=C.k==='ans'?Date.now()-C.t0:0;const left=Math.max(0,MATCH-C.used-el);
  c.textContent=Math.floor(left/60000)+':'+String(Math.floor(left/1000)%60).padStart(2,'0');const r=C.k==='ans'?Math.max(0,1-el/dur):0;b.firstElementChild.style.width=(r*100)+'%';b.classList.toggle('hot',r<.3&&C.k==='ans');return}
 if(!g||!g.ph)return;
 const el=(paused||Date.now())-phStart;
 const left=g.st==='play'?Math.max(0,(g.left??MATCH)-el):0;
 c.textContent=g.noClock?(g.wr?'錯題關':`第 ${g.lv} 關`):Math.floor(left/60000)+':'+String(Math.floor(left/1000)%60).padStart(2,'0');
 const r=g.st==='play'&&g.ph.dur?Math.max(0,1-el/g.ph.dur):0;
 b.firstElementChild.style.width=(r*100)+'%';b.classList.toggle('hot',r<.3&&g.ph.k!=='rev');
}

/* ---------- events ---------- */
document.addEventListener('input',e=>{
 if(e.target.id==='nick'){cfg.nick=e.target.value.slice(0,16);LS.set('nick',cfg.nick);if(room)room.presence({nick:nick()}).catch(()=>{})}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='code')$('#join')?.click()});
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t||t.disabled)return;
 flash='';
 if(t.dataset.sub){const id=t.dataset.sub;cfg.subs=cfg.subs.includes(id)?cfg.subs.filter(x=>x!==id):[...cfg.subs,id];LS.set('subs',cfg.subs);lastHtml='';render();return}
 if(t.dataset.tt!=null){const k=ttKey(t.dataset.tt);if(k&&k>stageBest())return;cfg.tt=k;LS.set('tt',k);ttOpen=false;if(g&&mode!=='online'&&g.tt)g.tt[0]=k;lastHtml='';render();return}
 if(t.dataset.ava){cfg.ava=avKey(t.dataset.ava);LS.set('ava',cfg.ava);avOpen=false;if(room)room.presence({ava:cfg.ava}).catch(()=>{});lastHtml='';render();return}
 if(t.dataset.pick!=null){act('pick',+t.dataset.pick);return}
 if(t.dataset.ans!=null){if(mode==='chal')chalAns(+t.dataset.ans);else act('ans',+t.dataset.ans);return}
 if(t.dataset.lv){const n=+t.dataset.lv;if(n>=1&&n<=NST&&n<=stageBest()+1)startStage(n);return}
 switch(t.id){
  case 'avpick':avOpen=!avOpen;ttOpen=false;lastHtml='';render();break;
  case 'ttpick':ttOpen=!ttOpen;avOpen=false;lastHtml='';render();break;
  case 'old':cfg.old=!cfg.old;LS.set('old',cfg.old);lastHtml='';render();break;
  case 'vb':mode='stages';g=null;lastHtml='';render();break;
  case 'vl':mode='local';newGame(['玩家一','玩家二'],cfg.subs,cfg.old,false,{av:[cfg.ava,'owl']});render();break;
  case 'seek':startSeek();break;
  case 'unseek':stopSeek();break;
  case 'mk':enterRoom('r-'+code4(),'host',false);break;
  case 'join':{const v=($('#code').value||'').toLowerCase().replace(/[^a-z0-9]/g,'');if(v.length!==8){flash='房間碼是 8 個字，中間的橫線可打可不打。';lastHtml='';render();break}enterRoom('r-'+v,'guest',false);break}
  case 'start':if(g.gp){newGame([nick(),g.names[1]],g.subs,g.old,true);changed()}break;
  case 'nextlv':if(mode==='stage'&&g)startStage(Math.min(NST,g.lv+1));break;
  case 'useElim':act('elim',0);break;
  case 'wrongGo':startWrong();break;
  case 'tolist':mode='stages';g=null;lastHtml='';render();break;
  case 'again':if(mode==='stage'){if(g.wr)startWrong();else startStage(g.lv);break}if(mode==='online'){O.again=g.gid;O.gr.presence({again:g.gid}).catch(()=>{});lastHtml='';render()}else{newGame(g.names,g.subs,g.old);changed()}break;
  case 'pause':pauseGame();break;
  case 'resume':resumeGame();break;
  case 'quit':paused=0;if(mode==='online')leaveRoom(false);else if(mode==='stage'){mode='stages';g=null;lastHtml='';render()}else{mode='home';g=null;C=null;lastHtml='';render()}break;
  case 'cmk':{const ids=shuffle(pool(cfg.subs,cfg.old)).slice(0,N_CH);chalStart('make',ids.map(q=>({q,e:randEff(BASE)})),null);break}
  case 'ctake':{const o=dec($('#ccode').value);if(!o){flash='這串碼讀不出來。要整串貼上，從 QC1. 開始。';lastHtml='';render();break}
   if(o.r2){C={role:'view',cards:o.cards,opp:o,k:'done',rec:[],chs:[]};mode='chal';render()}else chalStart('take',o.cards,o);break}
  case 'copy':{const ta=$('#outcode');const v=ta.value;const done=()=>{const m=$('#copied');if(m)m.textContent='已複製'};
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(done,()=>{ta.select();const m=$('#copied');if(m)m.textContent='已選取，長按複製'});else{ta.select();const m=$('#copied');if(m)m.textContent='已選取，長按複製'}break}
 }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseGame()});
setInterval(()=>{
 const now=Date.now();
 chalTick(now);
 if(mode==='online'&&O&&g&&g.st==='over'&&O.role==='host'&&O.again===g.gid){const op=oppPeer();if(op&&op.presence?.again===g.gid){newGame([nick(),g.names[1]],g.subs,g.old,true);changed()}}
 if(mode==='online'&&O&&g&&g.st==='wait'){
  const ready=O.role==='host'?!!g.gp:(g.gp&&g.gp===O.me);
  if(ready){if(!O.startAt)O.startAt=now+3000}else O.startAt=0;
  const cd=$('#cd');if(cd&&O.startAt)cd.textContent=Math.max(1,Math.ceil((O.startAt-now)/1000));
  if(O.role==='host'&&O.startAt&&now>=O.startAt){O.startAt=0;newGame([nick(),g.names[1]],g.subs,g.old,true);changed()}
 }
 if(mode==='home'&&net==='mqtt'&&now%2000<200)homeStatus();
 if(g&&owner()&&!paused){let ch=false;ch=eTick(now)||ch;ch=botTick(now)||ch;if(ch)changed()}
 clock();
},200);

/* ---------- start ---------- */
fetch('cards.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{
 DATA=d;
 if(!Array.isArray(cfg.subs))cfg.subs=DATA.map(S=>S.id);
 cfg.subs=cfg.subs.filter(id=>DATA.some(S=>S.id===id));
 render();initRoom();
}).catch(()=>{$('#app').innerHTML='<p class="note">題卡沒有載入成功，重新整理一次試試。</p>'});
}
