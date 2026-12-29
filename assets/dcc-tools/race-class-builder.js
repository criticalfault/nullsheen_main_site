// Each tool lives in its own shadow root, so the site's Bootstrap styles and
// this tool's styles can't affect each other. Query `root`, not `document`.
document.querySelectorAll('[data-dcc-tool="race-builder"],[data-dcc-tool="class-builder"]').forEach(host=>{
let root=host.shadowRoot;
if(!root){ // browsers without declarative shadow DOM
  root=host.attachShadow({mode:"open"});
  const t=host.querySelector("template");if(t)root.appendChild(t.content);
}
const KIND=host.dataset.dccTool==="class-builder"?"class":"race";
const $=s=>root.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const STATS=['STR','INT','CON','DEX','CHA'],SN={STR:'Strength',INT:'Intelligence',CON:'Constitution',DEX:'Dexterity',CHA:'Charisma'};
// name, stat, kind (u utility, a attack, s spell), passive, limited, group
const SK=[['Acute Ears','INT','u',1],['Aiming','DEX','u',1],['Alchemy','INT'],['Ambush','INT'],['Animal Handling','CHA'],['Arcane','INT'],['Attack of Opportunity','STR','u',1],['Backfire','INT','u',0,1],['Balance','DEX','u',0,0,'mv'],['Basic Science','INT'],['Bomb Surgeon','INT'],['Calligraphy','DEX'],['Cartography','INT'],['Cat-Like Reflexes','DEX','u',0,1],['Catcher','CON','u',1],['Cesta Punta','DEX','u',0,1],['Character Actor','CHA','u',1,1],['Chopper Pilot','DEX','u',0,0,'mv'],['Climbing','STR','u',0,0,'mv'],['Cockroach','CON','u',0,1],['Cooking','INT'],['Deception','CHA'],['Detect Lies','INT'],['Detect Trap','INT'],['Determine Value','INT','u',1],['Diplomacy','CHA'],['Dodge','DEX','u',1],['Double Tap','DEX','u',1],['Driving','DEX','u',0,0,'mv'],['Dumpster Diving','INT'],['Endurance','CON'],['Engineering','INT'],['Escape Artist','DEX'],['Escape Plan','INT','u',1],['Explosives Handling','INT'],['Fabricate','INT'],['Find Crawler','INT','u',1],['Find Trap','INT','u',1],['First Aid','INT'],['Gear Head','INT','u',0,1],['Goblin Explosives','INT'],['Good First Impression','CHA'],['Hide in Shadows','DEX'],['Improvised Explosive Device','INT'],['Incendiary Device Handling','INT'],['Infusion','INT'],['Intimidate','STR'],['Investigation','INT'],['Iron Stomach','CON'],['Jumping','STR','u',0,0,'mv'],['Leadership','CHA'],['Light on Your Feet','DEX','u',0,1],['Lockpicking','DEX'],['Lore','INT'],['Negotiation','CHA'],['Pathfinder','INT','u',1],['Perception','INT'],['Performance','CHA'],['Persuasion','CHA'],['Regeneration','CON','u',1],['Religion','INT'],['Repair','INT'],['Riding','DEX','u',0,0,'mv'],['Ropework','DEX'],['Running','DEX','u',0,0,'mv'],['Salvage','INT'],['Scutelliphily','INT','u',0,1],['Shield Block','STR'],['Sleight of Hand','DEX'],['Smithing','STR'],['Stealth','DEX'],['Streetwise','CHA'],['Survival','CON'],['Swimming','STR','u',0,0,'mv'],['Tactics','INT'],['Tattoo Artistry','DEX'],['Taunt','CHA'],['Throwing','STR'],['Tracking','INT'],['Trap Engineer','INT'],['Zone of Control','STR','u',1],
['Back Claw','STR','a',0,0,'Animal'],['Bite','STR','a',0,0,'Animal'],['Slice Attack','DEX','a',0,0,'Animal'],['Club','STR','a',0,0,'Bashing'],['Improvised Weapons','STR','a',0,0,'Bashing'],['Warhammer','STR','a',0,0,'Bashing'],['Axe','STR','a',0,0,'Edged'],['Dagger','DEX','a',0,0,'Edged'],['Longsword','STR','a',0,0,'Edged'],['Rapier','DEX','a',0,0,'Edged'],['Foot Soldier','STR','a',0,0,'Hand-to-hand'],['Noggin Nocker','STR','a',0,0,'Hand-to-hand'],['Pugilism','DEX','a',0,0,'Hand-to-hand'],['Unarmed Combat','STR','a',0,0,'Hand-to-hand'],["Wrasslin'",'STR','a',0,0,'Hand-to-hand'],['Bow','DEX','a',0,0,'Ranged'],['Crossbow','DEX','a',0,0,'Ranged'],['Handgun','DEX','a',0,0,'Ranged'],['Javelin','DEX','a',0,0,'Ranged'],['Shotgun','DEX','a',0,0,'Ranged'],['Shuriken','DEX','a',0,0,'Ranged'],['Slingshot','DEX','a',0,0,'Ranged'],['Herding Weapons','STR','a',0,0,'Reach'],['Lance','STR','a',0,0,'Reach'],['Polearm','STR','a',0,0,'Reach'],['Quarterstaff','STR','a',0,0,'Reach'],['A Weapon Skill of choice','STR','a'],
['Choke Out','STR','d',1],['Dirty Fighting','STR','d',1],['Iron Punch','STR','d',1],['Powerful Strike','STR','d',1],['Skullcracker','STR','d',1],['Smush','STR','d',1],['Toss','STR','d',1]];
const SPP=['Air Buddy','Astral Paw','Bang Bro','Clockwork Triplicate','Confusing Fog','Heal','Heal Critter','Heal Others','Heal Self','Hole','Hot Stuff Aura','Intimate Touches',"Nature's Breath",'Oakhide','Ping','Protective Shell','Puddle Jumper','Second Chance','Shield','Torch','Tripper','Twinkle Toes','Wall of Fire','Water Breathing','Wisp Armor'];
const SPA=['Bad Faith','Dirt Clod','Drain Life','Earworm','Fear','Fireball','Fire Fingers','Frost Scar','Grand Illusion','Holy Aura','Ice Blast','Icicles','Lightning Bolt','Magic Missile','Mind Tickle','Minion Army',"Paladin's Smite",'Panty Dropper','Rise, Dead Minion!','Rootfoot','Shock Treatment','Solsplash','Soul Collector','Thunderlash','Turn Undead','Unnecessary Force','Vine Porn','Web',"Wilbur's Slow-Build Fireblast"];
const SKILLS={};SK.forEach(([n,st,k='u',p=0,l=0,g=''])=>SKILLS[n]={n,st,k,p:!!p,l:!!l,g});SPP.forEach(n=>SKILLS[n+' Spell']={n:n+' Spell',k:'s',p:true});SPA.forEach(n=>SKILLS[n+' Spell']={n:n+' Spell',k:'s',p:false});
const GROUPS={};STATS.forEach(s=>GROUPS['All '+SN[s]+' Skills']=Object.values(SKILLS).filter(x=>x.st===s&&x.k!=='s'&&!x.p&&!x.l&&x.k!=='d'&&x.n.indexOf('choice')<0).map(x=>x.n));
GROUPS['Movement Skills']=Object.values(SKILLS).filter(x=>x.g==='mv').map(x=>x.n);
['Animal','Bashing','Edged','Hand-to-hand','Ranged','Reach'].forEach(g=>GROUPS[g+' weapons']=Object.values(SKILLS).filter(x=>x.g===g).map(x=>x.n));
GROUPS['Explosives Skills']=['Explosives Handling','Goblin Explosives','Incendiary Device Handling','Improvised Explosive Device','Bomb Surgeon'];
GROUPS['Crafting Skills']=['Alchemy','Arcane','Calligraphy','Engineering','Fabricate','Smithing','Tattoo Artistry','Trap Engineer','Infusion'];
// ---------- Custom Skills ----------
// The book lets a table invent Skills. Each build carries its own definitions in b.custom
// ({st,k,p,l,d}: stat, kind, passive, special to this Race/Class, what it does), and
// 'forge-custom' remembers them so they show up in the Skill list for the next build.
const own=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k);
const KINDS={u:'Utility',a:'Attack',s:'Spell'};
let myCustom=store.get('forge-custom',{});if(!myCustom||typeof myCustom!=='object')myCustom={};
const isCustom=n=>!own(SKILLS,n);
const skillOf=(b,n)=>own(SKILLS,n)?SKILLS[n]:own(b.custom,n)?b.custom[n]:{};
const customsIn=b=>Object.keys(b.skills).filter(isCustom);
const customFacts=k=>[k.k==='s'?'':SN[k.st],(k.p?'Passive ':'')+(KINDS[k.k]||'Utility'),k.l?`only from this ${KIND==='race'?'Race':'Class'}`:''].filter(Boolean).join(', ');
const shortName=n=>n.replace(/ Spell$/,'');
const gCost=g=>GROUPS[g].length>=6?6:4;
const B=[ // benefits [id,tier cost,label,needs detail,limit]
[1,'club','Membership in Club Desperado or Club Vanquisher'],[1,'adv1','+1 to one Skill\'s end-of-floor Advancement Checks',1],[1,'r20','One Skill can be raised to Rank 20',1],[1,'mod2nc','Add a Stat Mod twice for a non-combat Skill in a common situation',1],[1,'cond','A benefit with a condition (e.g. Advantage attacking stone creatures)',1],[1,'dark','See in total darkness, or make your own light'],[1,'mana1','Double Mana regeneration in a specific environment',1],[1,'far','See twice as far as most creatures'],[1,'table','A tier-1 crafting table (appears in your personal space)',1],[1,'room','A free room in saferooms'],[1,'shop','Store discount, sales bonus or interest (+1 per category)',1],[1,'session','A non-combat perk once per session in very specific conditions',1],
[2,'heal','Heal 1 slot when you damage or kill with a specific attack (max 5 per combat)',1],[2,'mod2c','Add a Stat Mod twice on attacks in a common situation',1],[2,'advA','Advantage on one Skill\'s Advancement Checks',1],[2,'advG','+1 to a linked group\'s end-of-floor Advancement Checks',1],[2,'dtype','Change your damage type at the start of each combat'],[2,'dr','+1 DR Buff (max +3)',0,3],[2,'guild','Access any guild of one type (e.g. any Weapon Training Guild)',1],[2,'mana2','Double Mana regeneration anywhere'],[2,'clubs','Membership in all professional and social clubs'],[2,'book','Membership in the Dungeon Book of the Floor Club'],[2,'g20','A linked group of Skills can be raised to Rank 20',1],[2,'gold','Mobs drop 1 × Floor gold when killed by a specific attack',1],[2,'pop','Gain Popularity from specific actions or attacks',1],[2,'patron','Patron benefit',1],[2,'resU','Resistance to an uncommon damage type',1],[2,'resE','Resistance to environmental damage (falling, drowning, traps…)',1],[2,'swap','Use a different Stat for an ability (e.g. CHA for Intimidate)',1],[2,'mod+','Add a second Stat Mod to specific Skills',1],[2,'wpn','Use one weapon type\'s Skills with another weapon type',1],[2,'heal+','Your healing Spells heal 1 extra slot'],[2,'terrain','Cross a terrain type without Skill Checks',1],[2,'burrow','Burrow'],[2,'water','Breathe underwater'],[2,'temp','+1 to all Skills for up to an hour',1],[2,'nat6','Natural attack: 1d6 + Stat Mod, Rank = Floor, +1d6 at Ranks 5/10/15',1],[2,'reassign','Reassign this build\'s Stat bonuses once per floor on a Long Rest'],
[3,'manager','Significant assistance, like the Manager benefit',1],[3,'pet','A friendly Pet or Mount',1],[3,'petbuff','A Buff worth up to 4 points for all your Pets or Mounts',1],[3,'encounter','Once a day, dramatically change an encounter (e.g. make enemies fight each other)',1],[3,'def1','Once a day, a defense like negating one attack\'s damage',1],[3,'party','Once a day, Buff the whole party (regeneration, extra DR…)',1],[3,'flyL','Flight, with some limits',1],[3,'nobreath','Survive without breathing; immune to inhaled toxins'],[3,'rage','Rage: melee attacks deal +1 damage per HB slot you\'ve lost'],[3,'small','Size Small (2) or less'],[3,'move','+5 ft Move'],[3,'stepB','+5 ft Step'],[3,'d4','Add 1d4 to Evade, or to Stat Checks for one Stat',1],[3,'nat8','Natural attack: 1d8 + Stat Mod, Rank = Floor, +1d8 at Ranks 5/10/15',1],[3,'advS','Advantage with one non-combat Skill or Spell',1],[3,'x2','Situational ×2 damage for one round',1],[3,'hbstat','Use another Stat instead of CON for Health slot value',1],[3,'climb','Climb movement (most surfaces, even ceilings)'],
[4,'statAdv','Advantage on all Stat Checks for one Stat',1],[4,'g20b','All Skills in a linked group of up to 6 can reach Rank 20',1],[4,'poison','Immunity to Poison'],[4,'resC','Resistance to a common damage type',1],[4,'dur','Double the duration of your Rank 5-and-lower Spells'],[4,'advNC','Advantage on all Skills in a limited non-combat situation',1],[4,'arm','An extra functional arm'],[4,'dopp','Doppelgänger shape-changing'],
[6,'all20','All Skills can be raised to Rank 20'],[6,'bigdef','A big defense: Immunity to a common type, or half damage from the first 9 attacks each day',1],[6,'limb','Limb Regeneration'],[6,'advW','Advantage on all Skills in wide-ranging circumstances',1],[6,'disease','Immunity to Poison and all diseases'],[6,'evadeA','Advantage on Evade Checks'],[6,'swapRace','Take on another Race\'s Stat or Skill bonuses (Changeling-style)',1],[6,'shift','Changeling shapeshifting'],[6,'statAll','Advantage on all Skill Checks for one Stat',1],[6,'fly','Flight with no limits']];
const D=[[1,'club','Can\'t choose it because of a club membership',1],[1,'mana','+1 Mana to cast Spells your Class doesn\'t favor'],[1,'disC','Disadvantage with a linked group of Skills under a condition',1],[1,'must','Must worship a deity'],[1,'cannot','Cannot worship a deity'],[1,'advP','−1 on Advancement Checks at Rank 5+ for a Skill this build gives',1],[1,'vulU','Vulnerability to an uncommon damage type',1],[1,'halve','You halve one broad damage type that isn\'t your focus (e.g. Spell damage for a Barbarian)',1],[1,'weak2','A weakness with two conditions',1],[1,'allstat','−1 to every Skill under one Stat',1],[1,'delay','A bonus delayed until Level 50 or the Sixth Floor',1],
[2,'weak1','A weakness with one broad condition (e.g. Disadvantage in all social situations)',1],[2,'descend','A Skill only rises when you go down to the next floor',1],[2,'wpns','Limited choice of weapons',1],[2,'nomod','No Stat Mod on a Weapon Skill this build gives',1],[2,'mana3','+3 Mana for a class of Spells this build gives',1],[2,'disG','Disadvantage with a linked group of Skills',1],[2,'items','Can\'t use a wide category of useful items',1],
[3,'cap','One Stat is capped at 10, even with gear and potions',1],[3,'vulC','Vulnerability to a common damage type',1]];
const TIERS={1:'Minor',2:'Moderate',3:'Major',4:'Extreme',6:'Epic'};
const TYPES=['Arcanist','Barbarian','Bard','Cleric','Druid','Fighter','Mage','Merchant','Monk','Necromancer','Paladin','Rogue'];
const blank=kind=>({kind,name:'',desc:'',size:'Medium',pre:'',earth:true,types:[],stats:{STR:0,INT:0,CON:0,DEX:0,CHA:0},skills:{},groups:{},picks:[],dets:[],skp:0});
const EX={
race:{kind:'race',name:'Glasswing',desc:'Moth-winged folk from a world of permanent dusk. They love light they can\'t safely touch.',size:'Small',pre:'',earth:false,types:[],stats:{STR:0,INT:2,CON:-2,DEX:4,CHA:0},skills:{'Perception':2,'Hide in Shadows':2,'Stealth':1},groups:{},picks:[{id:'dark',d:''},{id:'far',d:''},{id:'flyL',d:'glide or flutter up to your Move; can\'t hover in wind'},{id:'small',d:''},{id:'resU',d:'Holy'},{id:'pop',d:'+1 Popularity when you put out a light in front of an enemy (once per scene)'},{id:'adv1',d:'Hide in Shadows'}],dets:[{id:'vulC',d:'Fire'}],skp:0},
class:{kind:'class',name:'Strip-Mall Exorcist',desc:'You cleanse cursed storefronts for cash and coupons, and you can smell a fake miracle across a parking lot.',size:'Medium',pre:'',earth:false,types:['Cleric','Rogue'],stats:{STR:0,INT:1,CON:1,DEX:0,CHA:3},skills:{'Religion':3,'Turn Undead Spell':2,'Investigation':2,'Negotiation':1},groups:{},picks:[{id:'advS',d:'Detect Lies'},{id:'shop',d:'10% off at any shop run by a deity\'s followers'},{id:'dr',d:''},{id:'gold',d:'Turn Undead'},{id:'heal+',d:''}],dets:[{id:'must',d:'a god of thresholds and clean sales floors'}],skp:0}};
// Both builders share one saved draft, so the Class page can check the Race you're working on.
const copyOf=o=>JSON.parse(JSON.stringify(o));
let tab=KIND,builds=store.get('forge-cur',{});
if(!builds||typeof builds!=='object')builds={};
if(!builds[KIND])builds[KIND]=copyOf(EX[KIND]);
const cur=()=>builds[KIND];
function calc(b){
  const base=b.kind==='race'?25:30;let spent=0,det=0;const lines=[];
  STATS.forEach(s=>{const v=b.stats[s];if(v>0)spent+=v});
  const neg=STATS.reduce((a,s)=>a+Math.max(0,-b.stats[s]),0);det+=Math.floor(neg/2);
  let passive=0;Object.entries(b.skills).forEach(([n,r])=>{const k=skillOf(b,n);spent+=r*(k.l?4:2);if(k.p)passive+=r});
  Object.entries(b.groups).forEach(([g,r])=>spent+=r*gCost(g));
  b.picks.forEach(p=>{const m=B.find(x=>x[1]===p.id);spent+=p.cost??(m?m[0]:0)});
  b.dets.forEach(p=>{const m=D.find(x=>x[1]===p.id);det+=m?m[0]:0});det+=Math.floor(b.skp/2);
  const detUsed=Math.min(5,det);const budget=base+detUsed;
  const w=[];const dr=b.picks.filter(p=>p.id==='dr').length;
  if(spent>budget)w.push(`Over budget by ${spent-budget}. Drop something or add a detriment.`);
  if(det>5)w.push(`Detriments are worth ${det}, but only 5 count.`);
  if(b.kind==='class'&&passive>5)w.push(`${passive} Ranks of Passive Skills and Spells: a Class build allows 5.`);
  if(dr>3)w.push('DR Buff is capped at +3.');
  Object.entries(b.skills).forEach(([n,r])=>{if(r>10)w.push(`${n} at +${r}: nothing goes above Rank 10 during Race and Class selection.`)});
  if(b.kind==='race'&&['Tiny','Small'].includes(b.size)&&!b.picks.some(p=>p.id==='small'))w.push('Size Small or less is a Major benefit (3 points): add it from the menu.');
  if(b.skills['Heal Spell'])w.push('Heal can\'t go above Rank 1, and every crawler already has it.');
  if(b.kind==='class'&&b.earth&&builds.race&&!builds.race.earth&&builds.race.name!==EX.race.name)w.push('Earth Classes need an Earth Race, and your current build in the Race Builder is an alien Race.');
  b.picks.forEach(p=>{const m=B.find(x=>x[1]===p.id);if(m&&m[3]&&!p.d)w.push(`Say what "${m[2]}" applies to.`)});
  const cust=customsIn(b);cust.forEach(n=>{if(!skillOf(b,n).d)w.push(`Say what your Custom Skill "${shortName(n)}" does.`)});
  if(!w.length&&spent<budget)w.push({ok:1,t:`${budget-spent} point${budget-spent>1?'s':''} unspent. Leftover points are lost.`});
  if(!w.length)w.push({ok:1,t:'Exactly on budget. Ready for your GM.'});
  if(cust.length)w.push({gm:1,t:cust.length>1?`${cust.length} Custom Skills need GM approval.`:'1 Custom Skill needs GM approval.'});
  return{base,spent,det,detUsed,budget,left:budget-spent,passive,w}}
const warnHTML=c=>c.w.map(x=>typeof x==='string'?`<li>${esc(x)}</li>`:`<li class="${x.gm?'gm':'ok'}">${esc(x.t)}</li>`).join('');
function render(){
  const b=cur(),c=calc(b),isR=b.kind==='race';
  $('#conceptTitle').textContent=isR?'Race concept':'Class concept';
  $('#conceptHint').textContent=isR?'Earth Races get a Silver Earth Box (an Earth Hobby Potion, 3 Ranks) and can take Earth Classes. Alien Races can\'t take Earth Classes; the book gives them Popularity perks instead.':'Pick its Class Types. An Earth Class needs an Earth Race and comes with a Silver Earth Box.';
  $('#sizeWrap').hidden=!isR;
  $('#bName').value=b.name;$('#bDesc').value=b.desc;$('#bSize').value=b.size;$('#bPre').value=b.pre;
  $('#originBox').innerHTML=(isR?['Earth Race','Alien Race']:['Earth Class','Standard Class']).map((t,i)=>`<button class="chip" type="button" data-origin="${i}" aria-pressed="${(i===0)===b.earth}">${t}</button>`).join('');
  $('#typesBox').innerHTML=isR?'':`<div class="small" style="margin-bottom:6px">Class Types</div><div class="toggle">${TYPES.map(t=>`<button class="chip" type="button" data-type="${t}" aria-pressed="${b.types.includes(t)}">${t}</button>`).join('')}</div>`;
  $('#stats').innerHTML=STATS.map(s=>`<div class="stat"><span>${SN[s]}</span><b>${b.stats[s]>0?'+':''}${b.stats[s]}</b><div class="step"><button type="button" data-st="${s}" data-v="-1" aria-label="${SN[s]} down">−</button><button type="button" data-st="${s}" data-v="1" aria-label="${SN[s]} up">+</button></div></div>`).join('');
  $('#passiveNote').textContent=isR?'':`Passive Ranks used: ${c.passive} of 5.`;
  $('#skills').innerHTML=Object.entries(b.skills).map(([n,r])=>{const k=skillOf(b,n),cu=isCustom(n);return`<div class="rowl"><span><b>+${r}</b> ${esc(n)}${cu?' <span class="cs">Custom Skill</span>':''}${k.p?' <span class="small">passive</span>':''}${k.l?' <span class="small">racial/limited</span>':''}${cu?`<input data-cd="${esc(n)}" value="${esc(k.d)}" maxlength="400" aria-label="What ${esc(n)} does" placeholder="What does it do? Keep it narrow." style="margin-top:6px">`:''}</span><span class="c">${r*(k.l?4:2)} pts</span><span class="step"><button type="button" data-sk="${esc(n)}" data-v="-1" aria-label="Less">−</button><button type="button" data-sk="${esc(n)}" data-v="1" aria-label="More">+</button></span></div>`}).join('')||'<p class="small">No Skills yet.</p>';
  $('#groups').innerHTML=Object.entries(b.groups).map(([g,r])=>`<div class="rowl"><span><b>+${r}</b> ${esc(g)} <span class="small">(${GROUPS[g].length}: ${esc(GROUPS[g].join(', '))})</span></span><span class="c">${r*gCost(g)} pts</span><span class="step"><button type="button" data-gr="${esc(g)}" data-v="-1">−</button><button type="button" data-gr="${esc(g)}" data-v="1">+</button></span></div>`).join('');
  const pk=(arr,list,cls,attr)=>arr.map((p,i)=>{const m=list.find(x=>x[1]===p.id);if(!m)return'';const cost=p.cost??m[0];return`<div class="rowl"><span><span class="cost ${cls}">${cls?'+':''}${cost}</span> ${esc(m[2])}${m[3]?`<input data-${attr}d="${i}" value="${esc(p.d)}" placeholder="Which one? How exactly?" style="margin-top:6px">`:''}</span><span></span><button class="x" type="button" data-${attr}x="${i}" aria-label="Remove">✕</button></div>`}).join('');
  $('#picked').innerHTML=pk(b.picks,B,'','p');$('#dpicked').innerHTML=pk(b.dets,D,'det','q');
  $('#skpv').textContent=b.skp?'−'+b.skp:'0';
  // meter
  $('#left').textContent=c.left;$('#left').style.color=c.left<0?'var(--red)':c.left===0?'var(--green)':'';
  $('#sum').innerHTML=`${c.spent} spent of ${c.budget}<br>${c.base} base + ${c.detUsed} from detriments`;
  const cells=Math.max(c.budget,c.spent,35);$('#bar').innerHTML=Array.from({length:Math.min(cells,40)},(_,i)=>`<i class="${i<Math.min(c.spent,c.budget)?(i>=c.base?'d':'s'):i<c.spent?'o':''}"></i>`).join('');
  $('#warn').innerHTML=warnHTML(c);
  // GM approval
  const cust=customsIn(b);$('#gm').hidden=!cust.length;
  $('#gmList').innerHTML=cust.map(n=>{const k=skillOf(b,n);return`<li><b>${esc(shortName(n))}</b> +${b.skills[n]} <span class="cs">Custom Skill</span><div class="small">${esc(customFacts(k))}</div><div>${k.d?esc(k.d):'<i>No description yet.</i>'}</div></li>`}).join('');
  // entry
  const L=[];const pos=STATS.filter(s=>b.stats[s]>0),ng=STATS.filter(s=>b.stats[s]<0);
  const grp=(arr,f)=>{const m={};arr.forEach(s=>{(m[f(s)]=m[f(s)]||[]).push(s)});return m};
  Object.entries(grp(pos,s=>b.stats[s])).sort((a,b)=>b[0]-a[0]).forEach(([v,ss])=>L.push([`+${v} ${ss.map(s=>SN[s]).join(' and ')}`]));
  Object.entries(grp(ng,s=>b.stats[s])).forEach(([v,ss])=>L.push([`${v} ${ss.map(s=>SN[s]).join(' and ')}`,1]));
  Object.entries(grp(Object.keys(b.skills).filter(n=>!isCustom(n)),n=>b.skills[n])).sort((a,b)=>b[0]-a[0]).forEach(([v,ns])=>{const sp=ns.filter(n=>/ Spell$/.test(n)),sk=ns.filter(n=>!/ Spell$/.test(n));if(sk.length)L.push([`+${v} ${sk.join(', ').replace(/, ([^,]*)$/,' and $1')} Skill${sk.length>1?'s':''}`]);if(sp.length)L.push([`+${v} ${sp.map(n=>n.replace(/ Spell$/,'')).join(', ').replace(/, ([^,]*)$/,' and $1')} Spell${sp.length>1?'s':''}`])});
  cust.forEach(n=>L.push([`+${b.skills[n]} ${shortName(n)} ${skillOf(b,n).k==='s'?'Spell':'Skill'}`,0,1]));
  Object.entries(b.groups).forEach(([g,r])=>L.push([`+${r} to ${g}`]));
  const dr=b.picks.filter(p=>p.id==='dr').length;if(dr)L.push([`+${dr} DR`]);
  b.picks.filter(p=>p.id!=='dr'&&!(isR&&p.id==='small')).forEach(p=>{const m=B.find(x=>x[1]===p.id);if(m)L.push([p.d?`${m[2].replace(/\s*\(.*\)$/,'')}: ${p.d}`:m[2]])});
  if(b.skp)L.push([`−${b.skp} spread across Skills you already have (GM and player pick which)`,1]);
  b.dets.forEach(p=>{const m=D.find(x=>x[1]===p.id);if(m)L.push([p.d?`${m[2].replace(/\s*\(.*\)$/,'')}: ${p.d}`:m[2],1])});
  if(b.earth)L.push(['Silver Earth Box, with a guaranteed Earth Hobby Potion']);
  $('#entry').innerHTML=`<h2>${esc(b.name||(isR?'Unnamed Race':'Unnamed Class'))}${b.earth?'<span class="earth" title="Earth"></span>':''}</h2>
   <div class="ty">${isR?(b.earth?'Earth Race':'Alien Race'):'Class Type: '+(b.types.length?esc(b.types.join(', ')):'—')}</div>
   ${b.desc?`<p class="ds">${esc(b.desc)}</p>`:''}
   ${b.pre?`<p><b>Prerequisites:</b> ${esc(b.pre)}</p>`:''}
   <ul>${isR?`<li>Size: ${esc(b.size)} (${['Tiny','Small','Petite','Medium','Large','Huge'].indexOf(b.size)+1})</li>`:''}${L.map(([t,n,cu])=>`<li class="${n?'neg':''}">${esc(t)}${cu?' <span class="cs">Custom Skill</span>':''}</li>`).join('')}</ul>`;
  root.querySelectorAll('[role=tab]').forEach(t=>t.setAttribute('aria-selected',t.id==='tab-build'));
  store.set('forge-cur',builds)}
// Fill in the Custom Skills part of the Skill list, and the list of remembered ones.
function customMenu(){
  const names=Object.keys(myCustom).sort(),g=$('#myCustom');
  if(g){g.innerHTML=names.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('');g.hidden=!names.length;}
  $('#customKept').innerHTML=names.length?'<p class="hint" style="margin-top:12px">Remembered in this browser, and listed under Your Custom Skills above. Forgetting one doesn\'t change builds that use it.</p><div class="toggle">'+names.map(n=>`<span class="kept">${esc(n)}<button type="button" data-forget="${esc(n)}" aria-label="Forget ${esc(n)}">✕</button></span>`).join('')+'</div>':''}
function addRank(b,n){if(isCustom(n)&&!own(b.custom,n)){b.custom=b.custom||{};b.custom[n]=copyOf(myCustom[n])}b.skills[n]=(own(b.skills,n)?b.skills[n]:0)+1}
function addCustom(b){
  const say=m=>{$('#cMsg').textContent=m;},kind=$('#cKind').value;
  let n=$('#cName').value.replace(/\s+/g,' ').trim().replace(/ (skill|spell)$/i,'');
  if(!n||n==='__proto__'){say('Give your Custom Skill a name first.');$('#cName').focus();return}
  if(kind==='s')n+=' Spell';
  const same=o=>Object.keys(o||{}).find(x=>x.toLowerCase()===n.toLowerCase()),book=same(SKILLS),had=same(b.custom);
  if(book){addRank(b,book);say(`${book} is already in the book, so I added the book's version.`)}
  else if(had&&own(b.skills,had)){addRank(b,had);say(`${had} is already in this build, so it went up a Rank.`)}
  else{const kept=same(myCustom);if(kept)n=kept;
    const def={st:kind==='s'?'':$('#cStat').value,k:kind,p:$('#cPassive').checked,l:$('#cLimited').checked,d:$('#cDo').value.trim()};
    if(!def.d&&kept)def.d=myCustom[kept].d||'';
    b.custom=b.custom||{};b.custom[n]=def;myCustom[n]=copyOf(def);store.set('forge-custom',myCustom);customMenu();b.skills[n]=1;
    say(`Added ${n} at +1. It's marked for GM approval.`)}
  $('#cName').value='';$('#cDo').value='';$('#cPassive').checked=$('#cLimited').checked=false}
function menus(){
  const mk=(list,cls,attr)=>Object.keys(TIERS).map(t=>{const items=list.filter(x=>x[0]==t);if(!items.length)return'';return`<details class="tier"><summary><span class="cost ${cls}">${cls?'+':''}${t}</span> ${TIERS[t]} (${items.length})</summary><div class="menu">${items.map(m=>`<div class="mi"><span>${esc(m[2])}</span><button type="button" data-${attr}="${m[1]}">Add</button></div>`).join('')}</div></details>`}).join('');
  $('#benefits').innerHTML=mk(B,'','add');$('#detriments').innerHTML=mk(D,'det','addd');
  $('#skillPick').innerHTML='<optgroup id="myCustom" label="Your Custom Skills"></optgroup><optgroup label="Utility">'+SK.filter(s=>(s[2]||'u')==='u').map(s=>`<option>${esc(s[0])}</option>`).join('')+'</optgroup><optgroup label="Attack">'+SK.filter(s=>s[2]==='a').map(s=>`<option>${esc(s[0])}</option>`).join('')+'</optgroup><optgroup label="Hand-to-hand Damage Effects">'+SK.filter(s=>s[2]==='d').map(s=>`<option>${esc(s[0])}</option>`).join('')+'</optgroup><optgroup label="Spells">'+[...SPP,...SPA].sort().map(n=>`<option value="${esc(n)} Spell">${esc(n)}</option>`).join('')+'</optgroup>';
  customMenu();
  $('#groupPick').innerHTML=Object.keys(GROUPS).map(g=>`<option value="${esc(g)}">${esc(g)} (${GROUPS[g].length}) · ${gCost(g)} pts</option>`).join('')}
function show(t){tab=t;const sv=t==='saved';$('#builder').hidden=sv;$('#savedView').hidden=!sv;if(sv){renderSaved();root.querySelectorAll('[role=tab]').forEach(x=>x.setAttribute('aria-selected',x.id==='tab-saved'))}else render()}
function text(b){const c=calc(b);const e=$('#entry').cloneNode(true);return[b.name||'Unnamed',(b.kind==='race'?(b.earth?'Earth Race':'Alien Race'):'Class Type: '+(b.types.join(', ')||'—')),b.desc,b.pre?'Prerequisites: '+b.pre:'',...[...e.querySelectorAll('li')].map(l=>{const c=l.querySelector('.cs');if(c)c.textContent='[Custom Skill]';return'• '+l.textContent}),
  ...(customsIn(b).length?['NEEDS GM APPROVAL',...customsIn(b).map(n=>{const k=skillOf(b,n);return`• Custom Skill: ${shortName(n)} +${b.skills[n]} (${customFacts(k)}). ${k.d||'No description yet.'}`})]:[]),`(${c.spent} of ${c.budget} Build Points: ${c.base} base + ${c.detUsed} from detriments)`].filter(Boolean).join('\n')}
function renderSaved(){const s=store.get('forge-saved',[]);$('#savedList').innerHTML=s.some(b=>b.kind===KIND)?s.map((b,i)=>b.kind!==KIND?'':`<div class="sv"><span><b>${esc(b.name||'Unnamed')}</b> <span class="small">${calc(b).spent}/${calc(b).budget} pts</span></span><button class="btn ghost" type="button" data-load="${i}">Open</button><button class="x" type="button" data-del="${i}" aria-label="Delete">✕</button></div>`).join(''):'<p class="small">Nothing saved yet.</p>'}
root.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const b=cur();const d=t.dataset;
  if(t.id==='tab-build')return show(KIND);if(t.id==='tab-saved')return show('saved');
  if(d.origin!==undefined)b.earth=d.origin==='0';
  else if(d.type){b.types=b.types.includes(d.type)?b.types.filter(x=>x!==d.type):[...b.types,d.type]}
  else if(d.st)b.stats[d.st]=Math.max(-10,Math.min(20,b.stats[d.st]+ +d.v));
  else if(d.sk){b.skills[d.sk]=(b.skills[d.sk]||0)+ +d.v;if(b.skills[d.sk]<=0)delete b.skills[d.sk]}
  else if(d.gr){b.groups[d.gr]=(b.groups[d.gr]||0)+ +d.v;if(b.groups[d.gr]<=0)delete b.groups[d.gr]}
  else if(d.add)b.picks.push({id:d.add,d:''});else if(d.addd)b.dets.push({id:d.addd,d:''});
  else if(d.px!==undefined)b.picks.splice(+d.px,1);else if(d.qx!==undefined)b.dets.splice(+d.qx,1);
  else if(d.skp)b.skp=Math.max(0,b.skp+ +d.skp);
  else if(t.id==='addSkill'){const n=$('#skillPick').value;if(n)addRank(b,n)}
  else if(t.id==='addCustom')addCustom(b);
  else if(d.forget!==undefined){delete myCustom[d.forget];store.set('forge-custom',myCustom);return customMenu()}
  else if(t.id==='addGroup'){const g=$('#groupPick').value;b.groups[g]=(b.groups[g]||0)+1}
  else if(t.id==='newB')builds[KIND]=blank(KIND);
  else if(t.id==='exB'){builds[KIND]=copyOf(EX[KIND])}
  else if(t.id==='save'){const s=store.get('forge-saved',[]);const i=s.findIndex(x=>x.name===b.name&&x.kind===b.kind);if(i>=0)s[i]=JSON.parse(JSON.stringify(b));else s.push(JSON.parse(JSON.stringify(b)));store.set('forge-saved',s);t.textContent='Saved';setTimeout(()=>t.textContent='Save build',1000);return}
  else if(t.id==='copy'){navigator.clipboard.writeText(text(b)).then(()=>t.textContent='Copied',()=>t.textContent='Copy blocked');setTimeout(()=>t.textContent='Copy as text',1200);return}
  else if(d.load!==undefined){const x=store.get('forge-saved',[])[+d.load];if(x){builds[x.kind]=JSON.parse(JSON.stringify(x));return show(x.kind)}}
  else if(d.del!==undefined){const s=store.get('forge-saved',[]);s.splice(+d.del,1);store.set('forge-saved',s);return renderSaved()}
  else return;render()});
root.addEventListener('change',e=>{if(e.target.id==='cKind')$('#cStatWrap').hidden=e.target.value==='s'});
root.addEventListener('input',e=>{const t=e.target,b=cur();if(t.id==='bName')b.name=t.value;else if(t.id==='bDesc')b.desc=t.value;else if(t.id==='bSize')b.size=t.value;else if(t.id==='bPre')b.pre=t.value;else if(t.dataset.pd!==undefined)b.picks[+t.dataset.pd].d=t.value;else if(t.dataset.qd!==undefined)b.dets[+t.dataset.qd].d=t.value;
  else if(t.dataset.cd!==undefined){const n=t.dataset.cd;b.custom[n].d=t.value;if(own(myCustom,n)){myCustom[n].d=t.value;store.set('forge-custom',myCustom)}}
  else return;
  const c=calc(b);$('#left').textContent=c.left;$('#warn').innerHTML=warnHTML(c);
  const keep=root.activeElement,at=keep&&keep.selectionStart;render();if(keep&&keep.id){$('#'+keep.id)?.focus()}else if(keep&&keep.dataset){const k=keep.dataset.pd!==undefined?`[data-pd="${keep.dataset.pd}"]`:keep.dataset.qd!==undefined?`[data-qd="${keep.dataset.qd}"]`:keep.dataset.cd!==undefined?`[data-cd="${CSS.escape(keep.dataset.cd)}"]`:null;if(k){const el=$(k);el.focus();el.setSelectionRange(at,at)}}});
// Keep the sticky points meter clear of the site's own sticky nav bar.
const nav=document.querySelector('#navbar');
if(nav){const fit=()=>host.style.setProperty('--sticky',nav.offsetHeight+12+'px');fit();addEventListener('resize',fit);addEventListener('load',fit);addEventListener('scroll',fit,{passive:true})}
menus();show(KIND);
});
