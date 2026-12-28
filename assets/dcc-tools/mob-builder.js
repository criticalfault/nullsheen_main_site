// Each tool lives in its own shadow root, so the site's Bootstrap styles and
// this tool's styles can't affect each other. Query `root`, not `document`.
document.querySelectorAll('[data-dcc-tool="mob-builder"]').forEach(host=>{
let root=host.shadowRoot;
if(!root){ // browsers without declarative shadow DOM
  root=host.attachShadow({mode:"open"});
  const t=host.querySelector("template");if(t)root.appendChild(t.content);
}
// ---------- Book tables ----------
const STATS=["STR","INT","CON","DEX","CHA"];
const SIZES=["Tiny","Small","Petite","Medium","Large","Huge","Colossal","Gargantuan"];
const MOD=s=>s<=2?1:s<=5?2:s<=9?3:s<=19?4:s<=49?5:s<=99?6:s<=149?7:s<=199?8:s<=299?9:10;
const DICE_ROWS=[ // Table 51
  {min:1,max:4,dice:1,floors:"1"},{min:5,max:9,dice:2,floors:"2"},{min:10,max:29,dice:3,floors:"3–4"},
  {min:30,max:59,dice:5,floors:"5–7"},{min:60,max:99,dice:7,floors:"8–10"},{min:100,max:159,dice:9,floors:"11–13"},
  {min:160,max:249,dice:12,floors:"14–16"},{min:250,max:9999,dice:15,floors:"17–18"}];
const rowTxt=r=>DICE_ROWS[r].max===9999?DICE_ROWS[r].min+"+":DICE_ROWS[r].min+"–"+DICE_ROWS[r].max;
const rowOfLevel=L=>DICE_ROWS.findIndex(r=>L>=r.min&&L<=r.max);
const rowOfFloor=F=>F<=1?0:F<=2?1:F<=4?2:F<=7?3:F<=10?4:F<=13?5:F<=16?6:7;
const BOSS={ // Table 50 + level rewards
  Neighborhood:{ppl:3,slots:10,lv:1},Borough:{ppl:4,slots:15,lv:2},City:{ppl:5,slots:20,lv:3},
  Province:{ppl:6,slots:25,lv:4},Country:{ppl:8,slots:30,lv:5},Floor:{ppl:10,slots:40,lv:6}};
const MOB_GOLD=["none","none","1d6","2d4","2d6","2d8"];
const ARCH={brute:[.35,.05,.35,.2,.05],skirmisher:[.2,.1,.25,.4,.05],tank:[.3,.05,.45,.15,.05],
  caster:[.05,.4,.25,.2,.1],leader:[.1,.3,.25,.15,.2],balanced:[.25,.15,.25,.25,.1]};
const ENC=[["Weak (50%)",[1,2,2,3,3,4]],["Moderate (100%)",[2,3,4,5,6,7]],["Strong (150%)",[3,5,6,8,9,11]],["Overwhelming (200%)",[4,6,8,10,12,14]]];
const DMG_TYPES=["Bludgeoning","Piercing","Slashing","Fire","Poison","Acid","Electric","Force","Holy","Ice","Necrotic","Psychic","Sonic"];
const ATK_KINDS={main:{label:"Main attack (full dice)",adj:0},extra:{label:"Extra attack, new damage type (full dice)",adj:0},
  area:{label:"Area attack (−1d)",adj:-1},rider:{label:"Rider on slot loss / bad Evade (−1d)",adj:-1},debuff:{label:"Auto-Debuff on hit (small dice)",adj:0}};
function crawlerDefaults(F){
  // attack bonus, avg damage, DEX mod, CON mod, DR (light armor), mid-floor.
  // From /posts/math-of-the-crawl/; Floor 7+ is extrapolated.
  const t={1:[8,8,2,2,0],2:[10,14,2,2,1],3:[13,16.5,4,4,2],4:[16,24,5,5,3],5:[18,25,5,5,4],6:[19,26,5,5,5]};
  const v=t[F]||[Math.min(21,19+(F-6)),26+3*(F-6),F>=9?6:5,F>=9?6:5,F-1];
  return {crAtk:v[0],crDmg:v[1],crDex:v[2],crCon:v[3],crDR:v[4]};
}

// ---------- State ----------
let S;
function blank(){
  return {name:"Feral Mall Rat",kind:"mob",bossTier:"Neighborhood",size:2,type:"Vermin",floor:3,level:12,
    archetype:"skirmisher",mode:"auto",stats:{},armor:0,caster:0,homeFloor:"",move:"20+S",resist:"",immune:"",vuln:"",
    notes:"",attacks:[{name:"Gnaw",stat:"DEX",die:6,kind:"main",dmgType:"Piercing",range:"melee",effect:"",override:""}],
    party:4,partyLvl:12,...crawlerDefaults(3),crAP:0};
}
function example(){
  return {...blank(),name:"Snack Attack 9000",kind:"mob",size:5,type:"Construct",floor:3,level:15,archetype:"tank",armor:1,
    vuln:"Electric",move:"15+S",partyLvl:15,...crawlerDefaults(3),
    attacks:[{name:"Dispense With Prejudice",stat:"STR",die:6,kind:"main",dmgType:"Bludgeoning",range:"30 ft",effect:"",override:""},
      {name:"Shaken Soda",stat:"CON",die:6,kind:"area",dmgType:"Acid",range:"10 ft cone",effect:"",override:""}],
    notes:"A vending machine that has had enough. Exact Change: a crawler who spends an Action feeding it gold can't be its target until the end of the next round. Look for Clues: the dented coin return on its left side (+2 to its Evade) ignores its DR."};
}
// Saved and imported Mobs are data from outside: force every field to a known shape.
function clean(m){
  const d=blank(),o={...d};if(!m||typeof m!=="object")return o;
  const num=(v,def,lo,hi)=>{const n=parseFloat(v);return isFinite(n)?clamp(n,lo,hi):def;},pick=(v,list,def)=>list.includes(v)?v:def,txt=(v,def="")=>v==null?def:String(v);
  ["name","type","move","resist","immune","vuln","notes"].forEach(k=>o[k]=txt(m[k],d[k]));
  o.kind=pick(m.kind,["mob","elite","boss"],"mob");o.bossTier=pick(m.bossTier,Object.keys(BOSS),"Neighborhood");
  o.archetype=pick(m.archetype,Object.keys(ARCH),"balanced");o.mode=pick(m.mode,["auto","manual"],"auto");
  o.size=Math.round(num(m.size,4,1,8));o.floor=Math.round(num(m.floor,3,1,18));o.level=Math.round(num(m.level,1,1,400));
  o.armor=num(m.armor,0,0,2);o.caster=num(m.caster,0,0,2);o.crAP=num(m.crAP,0,0,1);
  const hf=parseInt(m.homeFloor);o.homeFloor=hf>0?hf:"";
  ["crAtk","crDmg","crDex","crCon","crDR","party","partyLvl"].forEach(k=>o[k]=num(m[k],d[k],0,999));
  o.stats={};if(m.stats&&m.stats.STR)STATS.forEach(s=>o.stats[s]=Math.round(num(m.stats[s],1,1,9999)));
  o.attacks=(Array.isArray(m.attacks)?m.attacks:[]).filter(a=>a&&typeof a==="object").map(a=>({name:txt(a.name,"Attack"),stat:pick(a.stat,STATS,"STR"),die:pick(+a.die,[2,4,6,8,10,12],6),
    kind:pick(a.kind,Object.keys(ATK_KINDS),"main"),dmgType:pick(a.dmgType,DMG_TYPES,"Bludgeoning"),range:txt(a.range,"melee"),effect:txt(a.effect),override:txt(a.override)}));
  return o;
}
// Tie each visible label to its field for screen readers.
function nameFields(){root.querySelectorAll("label").forEach(l=>{const f=l.nextElementSibling;if(f&&/^(INPUT|SELECT|TEXTAREA)$/.test(f.tagName))f.setAttribute("aria-label",l.textContent);});
  root.querySelectorAll("[data-stat]").forEach(f=>f.setAttribute("aria-label",f.dataset.stat));}
function load(){try{const s=localStorage.getItem("dccmm_current");if(s)return clean(JSON.parse(s));}catch(e){}return blank();}
function persist(){try{localStorage.setItem("dccmm_current",JSON.stringify(S));}catch(e){}}

// ---------- Derived ----------
function kindInfo(){
  if(S.kind==="boss"){const b=BOSS[S.bossTier];return {base:5,ppl:b.ppl,slots:b.slots+S.floor,actions:"1 Action per crawler each round (count stays the same as crawlers drop)"};}
  if(S.kind==="elite")return {base:1,ppl:3,slots:Math.min(S.level,10)+S.floor,actions:"1 Action per crawler each round"};
  return {base:1,ppl:3,slots:Math.min(S.level,10),actions:"1 Move + 1 other Action (usually an Attack); may Move twice"};
}
function pool(){const k=kindInfo();return k.ppl*S.level;}
function autoStats(){
  const k=kindInfo(),w=ARCH[S.archetype],p=pool(),st={};let used=0;
  STATS.forEach((s,i)=>{const a=Math.floor(p*w[i]);st[s]=k.base+a;used+=a;});
  const order=STATS.map((s,i)=>[s,w[i]]).sort((a,b)=>b[1]-a[1]);
  let r=p-used,i=0;while(r>0){st[order[i%order.length][0]]++;r--;i++;}
  return st;
}
function stats(){if(S.mode==="auto"||!S.stats.STR)return autoStats();return S.stats;}
function dr(){const hf=parseInt(S.homeFloor);const base=(hf&&hf>S.floor)?hf:S.floor;return Math.max(0,base+(+S.armor)-(+S.caster));}
function diceFor(a){
  if(a.override!==""&&!isNaN(parseInt(a.override)))return Math.max(1,parseInt(a.override));
  const r=rowOfLevel(S.level);const d=DICE_ROWS[r<0?0:r].dice;return Math.max(1,d+ATK_KINDS[a.kind].adj);
}
const pct=n=>Array.from({length:n},(_,i)=>Math.round(100*(i+1)/n));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const pSucc=(bonus,diff)=>clamp((21-(diff-bonus))/20,.05,.95);
const fmtP=p=>Math.round(p*100)+"%";
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const kindLabel=()=>S.kind==="boss"?`${S.bossTier} Boss`:S.kind==="elite"?"Elite":"Mob";

// ---------- UI build ----------
const $=id=>root.getElementById(id);
function buildStatic(){
  $("size").innerHTML=SIZES.map((s,i)=>`<option value="${i+1}">${s} (${i+1})</option>`).join("");
}
function syncInputs(){
  ["name","bossTier","size","type","floor","level","archetype","armor","caster","homeFloor","move","resist","immune","vuln","notes","crAtk","crDmg","crDex","crCon","crDR","party","partyLvl","crAP"]
    .forEach(k=>{if($(k))$(k).value=S[k];});
  segSet("kindSeg",S.kind);segSet("modeSeg",S.mode);
}
function segSet(id,v){$(id).querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));}

function renderStatsInputs(){
  const st=stats();const k=kindInfo();
  $("statGrid").innerHTML=STATS.map(s=>`<div class="statbox"><div class="k">${s}</div>
    <input type="number" min="1" data-stat="${s}" value="${st[s]}" ${S.mode==="auto"?"readonly":""}>
    <div class="m">mod +${MOD(st[s])}</div></div>`).join("");
  $("statGrid").querySelectorAll("input").forEach(inp=>inp.addEventListener("input",e=>{
    if(S.mode!=="manual")return;S.stats={...stats(),[e.target.dataset.stat]:Math.max(1,parseInt(e.target.value)||1)};update(false);
  }));
  const total=STATS.reduce((a,s)=>a+st[s],0),target=k.base*5+pool();
  $("ptsFormula").textContent=S.kind==="boss"?`5 each + ${k.ppl}/Level`:`1 each + 3/Level`;
  const diff=target-total;
  $("ptsLine").innerHTML=`Points: <b>${total}</b> / ${target} ${diff===0?'<span class="v-ok">✓ exact</span>':diff>0?`<span class="v-warn">${diff} unspent</span>`:`<span class="v-bad">${-diff} over budget</span>`}`;
}
function renderAttacks(){
  $("attacks").innerHTML=S.attacks.map((a,i)=>`<div class="attack" data-i="${i}">
    <div class="attack-h"><b>Attack ${i+1}</b><button class="small danger" data-del="${i}">Remove</button></div>
    <div class="row c2"><div><label>Name</label><input data-f="name" value="${esc(a.name)}"></div>
      <div><label>Kind</label><select data-f="kind">${Object.entries(ATK_KINDS).map(([k,v])=>`<option value="${k}" ${a.kind===k?"selected":""}>${v.label}</option>`).join("")}</select></div></div>
    <div class="row c4"><div><label>Stat</label><select data-f="stat">${STATS.map(s=>`<option ${a.stat===s?"selected":""}>${s}</option>`).join("")}</select></div>
      <div><label>Die</label><select data-f="die">${[2,4,6,8,10,12].map(d=>`<option value="${d}" ${+a.die===d?"selected":""}>d${d}</option>`).join("")}</select></div>
      <div><label># dice</label><input data-f="override" placeholder="auto ${diceFor({...a,override:""})}" value="${esc(a.override)}"></div>
      <div><label>Range</label><input data-f="range" value="${esc(a.range)}"></div></div>
    <div class="row c2"><div><label>Damage type</label><select data-f="dmgType">${DMG_TYPES.map(t=>`<option ${a.dmgType===t?"selected":""}>${t}</option>`).join("")}</select></div>
      <div><label>Effect (italic line)</label><input data-f="effect" value="${esc(a.effect)}" placeholder="On losing 1+ slot: Blood Trail"></div></div>
  </div>`).join("");
  $("attacks").querySelectorAll(".attack").forEach(el=>{
    const i=+el.dataset.i;
    el.querySelectorAll("[data-f]").forEach(inp=>inp.addEventListener(inp.tagName==="SELECT"?"change":"input",e=>{
      S.attacks[i][e.target.dataset.f]=e.target.value;
      if(e.target.dataset.f==="kind"&&e.target.value==="debuff"&&+S.attacks[i].die>4){S.attacks[i].die=4;renderAttacks();}
      if(e.target.dataset.f==="kind")renderAttacks();
      update(false);
    }));
  });
  $("attacks").querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{S.attacks.splice(+b.dataset.del,1);renderAttacks();update(false);});
}

// ---------- Core render ----------
function atkLine(a,st){const m=MOD(st[a.stat]),n=diceFor(a);return {to:10+m,n,die:+a.die,mod:m,avg:n*(+a.die+1)/2+m};}
function blockData(){
  const st=stats(),k=kindInfo(),slots=k.slots,cm=MOD(st.CON);
  return {st,k,slots,cm,dr:dr(),sur:10+MOD(st.INT),eva:10+MOD(st.DEX),atks:S.attacks.map(a=>({...a,...atkLine(a,st)}))};
}
function renderBlock(){
  const d=blockData(),F=S.floor,cols=pct(d.slots);
  const hbColor=p=>p<=30?"#c0392b":p<=60?"#d68910":"#1e8449";
  let h=`<div class="nm">${esc(S.name||"Unnamed")}</div>
  <div class="ty">${kindLabel()}; ${SIZES[S.size-1]} (${S.size})${S.type?", "+esc(S.type):""}</div>
  <div class="hb">${cols.map(p=>`<div style="background:${hbColor(p)}">${d.slots<=20?p+"%":""}</div>`).join("")}</div>
  <div class="hbline">HB: ${d.slots} slots of ${d.cm} (${d.slots<=12?cols.join("% / ")+"%":"each ≈"+Math.round(100/d.slots)+"%"}) · ${d.slots*d.cm} effective HP</div>
  <div class="mid"><div>Level ${S.level} · Surprise ${d.sur}+F · Evade ${d.eva}+F · Move ${esc(S.move)} · DR ${d.dr}</div></div>
  <div class="stats">${STATS.map(s=>`<div><b>${s}</b>${d.st[s]} (+${MOD(d.st[s])})</div>`).join("")}</div>`;
  d.atks.forEach(a=>{h+=`<div class="atk"><b>${esc(a.name||"Attack")}:</b> ${a.to}+F to hit, ${a.n}d${a.die}+${a.mod} ${a.dmgType}, ${esc(a.range||"melee")}${/^\d+ ?ft$/.test(a.range)?" range":""}.${a.effect?` <i>${esc(a.effect)}</i>`:""}</div>`;});
  const rv=[S.resist&&`<b>Resistant:</b> ${esc(S.resist)}`,S.immune&&`<b>Immune:</b> ${esc(S.immune)}`,S.vuln&&`<b>Vulnerable:</b> ${esc(S.vuln)}`].filter(Boolean);
  if(rv.length)h+=`<div class="sec">${rv.join(" · ")}</div>`;
  h+=`<div class="sec"><b>Actions:</b> ${d.k.actions}.</div>`;
  if(S.notes)h+=`<div class="sec"><b>Notes:</b> ${esc(S.notes)}</div>`;
  const loot=S.kind==="boss"?`Drops a ${S.bossTier==="Neighborhood"?"Neighborhood Map":S.bossTier==="Borough"?"Borough Field Guide":"map"}; each party member gains ${BOSS[S.bossTier].lv} Level${BOSS[S.bossTier].lv>1?"s":""}.`
    :`Per body: 1d6 Misc. Junk${F>=2?` + ${MOB_GOLD[Math.min(F,5)]}${F>5?"+ (scale up)":""} gold`:""}.`;
  h+=`<div class="sec"><b>Loot:</b> ${loot}</div>`;
  h+=`<div class="now">On Floor ${F}: Surprise ${d.sur+F} · Evade ${d.eva+F} · ${d.atks.map(a=>`${esc(a.name||"Attack")} ${a.to+F} to hit (avg ${a.avg.toFixed(1)})`).join(" · ")}</div>`;
  $("block").innerHTML=h;
}
function analysis(){
  const d=blockData(),F=S.floor,P=Math.max(1,+S.party||1);
  const crAtk=+S.crAtk||0,crDmg=+S.crDmg||0,crDex=+S.crDex||0,crCon=Math.max(1,+S.crCon||1),crDR=+S.crDR||0;
  const evade=d.eva+F,pHit=pSucc(crAtk,evade);
  const effDR=+S.crAP?0:d.dr;
  const sph=Math.floor(Math.max(0,crDmg-effDR)/d.cm);
  const hits=sph>0?Math.ceil(d.slots/sph):Infinity;
  const swings=hits/pHit;
  const partyRounds=swings/(2*P);
  // threat
  const band=S.kind==="boss"?[4,5]:S.kind==="elite"?[3,4]:[2,3];
  const threats=d.atks.map(a=>{
    const diff=a.to+F,pEv=pSucc(crDex,diff);
    const pMajor=Math.max(1,diff-crDex-10)/20;
    const slotsHit=Math.floor(Math.max(0,a.avg-crDR)/crCon);
    const slotsMajor=Math.floor(Math.max(0,a.avg+F-crDR)/crCon);
    const slotsCrit=Math.floor(Math.max(0,a.avg*2-crDR)/crCon);
    const exp=(1-pEv)*slotsHit;
    return {a,diff,pEv,pMajor,slotsHit,slotsMajor,slotsCrit,exp};
  });
  return {d,F,P,evade,pHit,sph,hits,swings,partyRounds,threats,band,crCon,crDR,effDR};
}
function renderAnalysis(){
  const A=analysis();
  const sphClass=A.sph===0?"v-bad":"";
  $("durKpis").innerHTML=`
    <div class="kpi"><div class="l">Crawler hit chance</div><div class="big">${fmtP(A.pHit)}</div><div class="s">d20+${S.crAtk} vs Evade ${A.evade}</div></div>
    <div class="kpi"><div class="l">Slots per hit</div><div class="big ${sphClass}">${A.sph}</div><div class="s">(${S.crDmg} − DR ${A.effDR}) ÷ ${A.d.cm}</div></div>
    <div class="kpi"><div class="l">Hits to kill</div><div class="big">${isFinite(A.hits)?A.hits:"∞"}</div><div class="s">${A.d.slots} slots</div></div>
    <div class="kpi"><div class="l">Swings to kill</div><div class="big">${isFinite(A.swings)?A.swings.toFixed(1):"∞"}</div><div class="s">≈ ${isFinite(A.partyRounds)?A.partyRounds.toFixed(1):"∞"} party-rounds (all Actions on attack)</div></div>`;
  let t=`<tr><th>Attack</th><th>Evade odds</th><th>Slots if hit</th><th>Major Fail</th><th>Nat 1</th><th>Target</th></tr>`;
  A.threats.forEach(x=>{
    const [lo,hi]=A.band;const s=x.slotsHit;
    const cls=x.a.kind==="debuff"?"":s<lo?"v-warn":s>hi?"v-bad":"v-ok";
    const verdict=x.a.kind==="debuff"?"Debuff carrier":s<lo?"Soft":s>hi?"Hot":"On target";
    t+=`<tr><td>${esc(x.a.name)}<div class="hint">${x.diff} to Evade · avg ${x.a.avg.toFixed(1)}</div></td>
      <td class="num">${fmtP(x.pEv)}<div class="hint">Major/worse ${fmtP(x.pMajor)}</div></td>
      <td class="num ${cls}">${s}</td><td class="num">${x.slotsMajor}</td><td class="num">${x.slotsCrit}</td>
      <td class="${cls}">${verdict}<div class="hint">${A.band[0]}–${A.band[1]} slots</div></td></tr>`;
  });
  $("threatTbl").innerHTML=t+`<tr><td colspan="6" class="hint">Crawler: d20 + DEX ${S.crDex} vs the to-hit Difficulty; slots = (damage − DR ${A.crDR}) ÷ CON ${A.crCon}, leftovers ignored. Targets (house guideline, not a book rule): Mob 2–3 slots, Elite 3–4, Boss big attack 4–5.</td></tr>`;
  // Encounter
  const P=A.P,col=clamp(P,2,7)-2;
  let e="";
  if(S.kind==="boss"){
    const main=A.threats[0];
    const inc=main?P*main.exp:0;
    e=`<p style="margin:0 0 8px">A Boss takes <b>${P} Actions</b> per round (one per crawler), before the crawlers act.</p>`;
    if(main)e+=`<p class="hint">If every Action is <i>${esc(main.a.name)}</i>: about <b>${inc.toFixed(1)}</b> slots per round to the party if each target Evades (no Evade: ${(P*main.slotsHit).toFixed(0)}). Party pool ≈ ${P*10} slots.</p>`;
    e+=`<p class="hint">Party needs ≈ ${isFinite(A.partyRounds)?A.partyRounds.toFixed(1):"∞"} rounds of all-out attacking to drop it. Book reward: +${BOSS[S.bossTier].lv} Level each.</p>`;
  }else{
    e=`<table class="enc"><tr><th>Power, by crawlers in party</th>${[2,3,4,5,6,7].map(n=>`<th>${n}</th>`).join("")}</tr>`+
      ENC.map(([l,arr])=>`<tr><td>${l}</td>${arr.map((v,i)=>`<td class="num ${i===col?"on":""}">${v}${l.startsWith("Over")?"+":""}</td>`).join("")}</tr>`).join("")+`</table>`;
    const mod=ENC[1][1][col],main=A.threats[0];
    if(main){
      const inc=mod*main.exp,clear=mod*A.partyRounds;
      e+=`<p class="hint" style="margin-top:10px">Moderate for ${P} crawlers = <b>${mod}</b> of these (Mobs near party Level). Each Mob makes 1 Attack per round${S.kind==="elite"?" (Elites: 1 per crawler)":""}.
        Incoming ≈ <b>${(S.kind==="elite"?inc*P:inc).toFixed(1)}</b> slots/round if targets Evade; party clears the group in ≈ <b>${isFinite(clear)?clear.toFixed(1):"∞"}</b> rounds of all-out attacking (fewer if Actions go to Evading, more in practice).</p>`;
    }
  }
  $("enc").innerHTML=e;
  return A;
}
function renderFlags(A){
  const f=[],L=S.level,F=S.floor,r=rowOfLevel(L),fr=rowOfFloor(F),want=S.kind==="boss"?Math.min(fr+1,7):fr;
  const st=A.d.st,k=kindInfo();
  const total=STATS.reduce((a,s)=>a+st[s],0),target=k.base*5+pool();
  if(total!==target)f.push(["warn",`Stat points are ${total>target?"over":"under"} the book budget (${total} vs ${target}).`]);
  if(r===want)f.push(["ok",`Level ${L} fits ${S.kind==="boss"?"a Boss":"a Mob"} on Floor ${F} (Table 51 row ${rowTxt(r)}).`]);
  else if(r<want)f.push(["warn",S.kind==="boss"?`Bosses use the next Level row down from the floor's Mobs: on Floor ${F} aim for Level ${rowTxt(want)}.${F===3?" (The printed Floor 3 Neighborhood Bosses run gentler, Levels 19–30.)":""}`:`Level ${L} is below Floor ${F}'s usual range (${DICE_ROWS[want].min}–${DICE_ROWS[want].max}). Fine as a pushover, but the book says send them in bigger numbers.`]);
  else f.push([S.kind==="boss"?"warn":"info",`Level ${L} is above Floor ${F}'s usual ${S.kind==="boss"?"Boss":"Mob"} range (${rowTxt(want)}). The book allows outliers, but expect it to hit hard.`]);
  if(S.kind==="boss"&&+S.partyLvl&&L<=+S.partyLvl)f.push(["warn",`Bosses are almost always above the crawlers' average Level (party ${S.partyLvl}).`]);
  if(S.kind==="elite")f.push(["info","Elites: the book gives them 1 Action per crawler but no stat formula. This tool uses Mob stats and Level-capped slots + F (house rule)."]);
  if(A.sph===0)f.push(["bad",`The reference crawler can't hurt it: ${S.crDmg} damage − DR ${A.effDR} is less than one slot (${A.d.cm}). Lower DR/CON, or plan for Armor-Piercing, Spells or a weakness.`]);
  else if(S.kind!=="boss"&&A.hits>6)f.push(["warn",`Takes ${A.hits} solid hits to kill — tanky for a ${kindLabel()}. 2–4 is typical on Floors 2–5.`]);
  else if(S.kind!=="boss"&&A.hits<=1)f.push(["info","Dies to a single hit. Great as swarm fodder; use lots of them."]);
  if(S.kind==="boss"&&isFinite(A.partyRounds)&&A.partyRounds<3)f.push(["warn",`The party could drop it in about ${A.partyRounds.toFixed(1)} rounds of all-out attacks. Consider more DR, a phase change in Notes, or minions.`]);
  A.threats.forEach(x=>{
    if(x.a.kind==="debuff"){if(!x.a.effect)f.push(["warn",`${x.a.name}: Debuff attack with no effect text.`]);
      else if(/major fail/i.test(x.a.effect))f.push(["warn",`${x.a.name}: low-damage Debuff attacks should trigger on any hit or on losing 1+ slot — Major Fails are rare and crawlers learn to ignore weak attacks.`]);return;}
    if(x.slotsHit===0)f.push(["warn",`${x.a.name} does no slots to the reference crawler (avg ${x.a.avg.toFixed(1)} vs DR ${A.crDR} + slot ${A.crCon}). Step the dice up a size.`]);
    else if(x.slotsHit>A.band[1])f.push(["bad",`${x.a.name} takes ${x.slotsHit} slots per unevaded hit — above the ${A.band[0]}–${A.band[1]} target for a ${kindLabel()}.`]);
    if(x.a.kind==="main"&&x.pEv>.7)f.push(["info",`${x.a.name} is easy to Evade (${fmtP(x.pEv)}). Fine for fodder; raise the attack Stat for more bite.`]);
  });
  if(S.attacks.length===0)f.push(["warn","No attacks yet."]);
  if(S.kind==="boss"&&!S.notes)f.push(["info","Bosses nearly always have Notes: give Look for Clues something to find (weakness, tactic, trigger)."]);
  if(S.kind==="boss"&&S.attacks.length<2)f.push(["info","Higher-Level Mobs and Bosses usually have several attacks; variety keeps the fight fresh."]);
  $("flags").innerHTML=f.map(([c,t])=>`<li class="${c}">${esc(t)}</li>`).join("");
}
function update(rebuildStats=true){
  $("bossTierRow").style.display=S.kind==="boss"?"":"none";
  const fr=rowOfFloor(S.floor),r=S.kind==="boss"?Math.min(fr+1,7):fr;
  $("levelHint").textContent=`Floor ${S.floor}: typical ${S.kind==="boss"?"Boss":"Mob"} Level ${rowTxt(r)} → ${DICE_ROWS[rowOfLevel(S.level)]?.dice??1}d damage dice at Level ${S.level}.`;
  if(rebuildStats)renderStatsInputs(); else updatePtsOnly();
  renderBlock();const A=renderAnalysis();renderFlags(A);persist();nameFields();
  // refresh auto dice placeholders
  root.querySelectorAll('#attacks [data-f="override"]').forEach((inp,i)=>{if(S.attacks[i])inp.placeholder="auto "+diceFor({...S.attacks[i],override:""});});
}
function updatePtsOnly(){
  const st=stats(),k=kindInfo(),total=STATS.reduce((a,s)=>a+st[s],0),target=k.base*5+pool(),diff=target-total;
  $("ptsLine").innerHTML=`Points: <b>${total}</b> / ${target} ${diff===0?'<span class="v-ok">✓ exact</span>':diff>0?`<span class="v-warn">${diff} unspent</span>`:`<span class="v-bad">${-diff} over budget</span>`}`;
  root.querySelectorAll("#statGrid .statbox").forEach((b,i)=>b.querySelector(".m").textContent="mod +"+MOD(st[STATS[i]]));
}

// ---------- Export ----------
function toMarkdown(plain){
  const d=blockData(),F=S.floor,b=plain?s=>s:s=>`**${s}**`,it=plain?s=>s:s=>`*${s}*`;
  const L=[];
  L.push(`${b(S.name||"Unnamed")} — ${kindLabel()}; ${SIZES[S.size-1]} (${S.size})${S.type?", "+S.type:""}`);
  L.push(`HB: ${d.slots} slots of ${d.cm} (${pct(d.slots).join("% / ")}%)`);
  L.push(`Level ${S.level} · Surprise ${d.sur}+F · Evade ${d.eva}+F · Move ${S.move} · DR ${d.dr}`);
  L.push(STATS.map(s=>`${s} ${d.st[s]} (+${MOD(d.st[s])})`).join(" · "));
  d.atks.forEach(a=>L.push(`${b((a.name||"Attack")+":")} ${a.to}+F to hit, ${a.n}d${a.die}+${a.mod} ${a.dmgType}, ${a.range||"melee"}.${a.effect?" "+it(a.effect):""}`));
  const rv=[S.resist&&`Resistant: ${S.resist}`,S.immune&&`Immune: ${S.immune}`,S.vuln&&`Vulnerable: ${S.vuln}`].filter(Boolean);
  if(rv.length)L.push(rv.join(" · "));
  L.push(`${b("Actions:")} ${d.k.actions}.`);
  if(S.notes)L.push(`${b("Notes:")} ${S.notes}`);
  L.push(`${it(`Floor ${F}: Surprise ${d.sur+F} · Evade ${d.eva+F} · `+d.atks.map(a=>`${a.name} ${a.to+F} to hit`).join(" · "))}`);
  return plain?L.join("\n"):L.map(x=>"> "+x).join("\n>\n");
}
async function copy(text,msg){
  try{await navigator.clipboard.writeText(text);toast(msg||"Copied");}
  catch(e){$("rosterJson").value=text;openRoster();toast("Clipboard blocked — text placed in the box");}
}
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),1600);}

// ---------- Roster ----------
function getRoster(){try{return JSON.parse(localStorage.getItem("dccmm_roster")||"[]").map(clean);}catch(e){return [];}}
function setRoster(r){try{localStorage.setItem("dccmm_roster",JSON.stringify(r));return true;}catch(e){toast("Browser storage unavailable");return false;}}
function openRoster(){renderRoster();$("rosterModal").classList.add("on");}
function renderRoster(){
  const r=getRoster();
  $("rosterList").innerHTML=r.length?r.map((m,i)=>`<div class="roster-item"><span><b>${esc(m.name)}</b> <span class="pill">${m.kind==="boss"?m.bossTier+" Boss":m.kind} · L${m.level} · F${m.floor}</span></span>
    <span><button class="small" data-load="${i}">Load</button> <button class="small danger" data-rm="${i}">Delete</button></span></div>`).join("")
    :`<div class="hint">Nothing saved yet. Use “Save to roster” under the stat block.</div>`;
  $("rosterList").querySelectorAll("[data-load]").forEach(b=>b.onclick=()=>{S=clean(r[+b.dataset.load]);syncInputs();renderAttacks();update();$("rosterModal").classList.remove("on");toast("Loaded");});
  $("rosterList").querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{r.splice(+b.dataset.rm,1);setRoster(r);renderRoster();});
}

// ---------- Wiring ----------
function wire(){
  const num=["floor","level","size","armor","caster","crAtk","crDmg","crDex","crCon","crDR","party","partyLvl","crAP"];
  ["name","bossTier","size","type","floor","level","archetype","armor","caster","homeFloor","move","resist","immune","vuln","notes","crAtk","crDmg","crDex","crCon","crDR","party","partyLvl","crAP"].forEach(k=>{
    const el=$(k);el.addEventListener(el.tagName==="SELECT"?"change":"input",()=>{
      let v=el.value;if(num.includes(k))v=v===""?0:+v;
      if(k==="floor"){v=clamp(v||1,1,18);Object.assign(S,crawlerDefaults(v));S.floor=v;syncCr();}
      if(k==="level")v=Math.max(1,v||1);
      S[k]=v;const restat=["level","bossTier","archetype"].includes(k);
      if(restat&&S.mode==="manual"&&k!=="archetype"){} // keep manual stats
      update(restat||k==="floor");
      if(k==="level")renderAttacks();
    });
  });
  $("kindSeg").onclick=e=>{const v=e.target.dataset.v;if(!v)return;S.kind=v;segSet("kindSeg",v);update();renderAttacks();};
  $("modeSeg").onclick=e=>{const v=e.target.dataset.v;if(!v)return;if(v==="manual")S.stats={...stats()};S.mode=v;segSet("modeSeg",v);update();};
  $("addAtk").onclick=()=>{S.attacks.push({name:"New attack",stat:"STR",die:6,kind:S.attacks.length?"extra":"main",dmgType:"Bludgeoning",range:"melee",effect:"",override:""});renderAttacks();update(false);};
  $("btnNew").onclick=()=>{S=blank();syncInputs();renderAttacks();update();};
  $("btnExample").onclick=()=>{S=example();syncInputs();renderAttacks();update();toast("Example loaded");};
  $("crDefaults").onclick=()=>{Object.assign(S,crawlerDefaults(S.floor));syncCr();update(false);};
  $("copyMd").onclick=()=>copy(toMarkdown(false),"Markdown copied");
  $("copyTxt").onclick=()=>copy(toMarkdown(true),"Text copied");
  $("saveRoster").onclick=()=>{const r=getRoster();const i=r.findIndex(m=>m.name===S.name);const snap={...S,stats:stats()};if(i>=0)r[i]=snap;else r.push(snap);if(setRoster(r))toast(i>=0?"Roster entry updated":"Saved to roster");};
  $("btnRoster").onclick=openRoster;
  $("closeRoster").onclick=()=>$("rosterModal").classList.remove("on");
  $("rosterModal").onclick=e=>{if(e.target.id==="rosterModal")$("rosterModal").classList.remove("on");};
  $("exportRoster").onclick=()=>copy(JSON.stringify(getRoster(),null,1),"Roster JSON copied");
  $("importRoster").onclick=()=>{try{const v=JSON.parse($("rosterJson").value);const arr=Array.isArray(v)?v:[v];const r=getRoster();arr.filter(m=>m&&m.name).map(clean).forEach(m=>{if(m){const i=r.findIndex(x=>x.name===m.name);if(i>=0)r[i]=m;else r.push(m);}});setRoster(r);renderRoster();toast(`Imported ${arr.length}`);}catch(e){toast("That isn't valid roster JSON");}};
}
function syncCr(){["crAtk","crDmg","crDex","crCon","crDR"].forEach(k=>$(k).value=S[k]);}

buildStatic();S=load();syncInputs();renderAttacks();wire();update();
});
