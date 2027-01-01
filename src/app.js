const LOGO = IMG.logo;

const SECTIONS = [
  {id:'about', label:'האיגוד', c:'--c-red', t:'w'},
  {id:'services', label:'שירותים', c:'--c-brown', t:'w'},
  {id:'agreements', label:'הסדרים ותנאי עבודה', c:'--c-olive', t:'w'},
  {id:'news', label:'מה קורה באיגוד', short:'מה קורה', c:'--c-forest', t:'w'},
  {id:'faq', label:'שאלות נפוצות', c:'--c-brown', t:'w'},
  {id:'join', label:'הצטרפות', c:'--hot', t:'k'}
];
const HTILES = [
  {id:'about', html:'האיגוד', c:'--c-red'}, {id:'agreements', html:'הסדרים<br>ותנאי עבודה', c:'--c-olive'},
  {id:'services', html:'שירותים', c:'--c-brown'}, {id:'news', html:'מה קורה<br>באיגוד', c:'--c-forest'},
  {id:'events', html:'אירועים', c:'--c-sky'}, {id:'newsletter', html:'ניוזלטר', c:'--c-mag'},
  {id:'calls', html:'קולות<br>קוראים', c:'--c-blue'}
];
const SEC = Object.fromEntries(SECTIONS.map(s=>[s.id,s]));

SEC.members = {id:'members', label:'אינדקס היוצרים.ות', c:'--pink', t:'k'};
const tc = t => t==='w' ? 'var(--w)' : 'var(--k)';
const BYSLUG = Object.fromEntries(MEMBERS.map(m=>[m.slug,m]));

/* ---------- events (from the posters) ---------- */
const upcoming = EVENTS.filter(e=>new Date(e.date)>=today).sort((a,b)=>a.date.localeCompare(b.date));
const openCalls = CALLS.filter(c=>new Date(c.deadline)>=today).sort((a,b)=>a.deadline.localeCompare(b.deadline));
const closedCalls = CALLS.filter(c=>new Date(c.deadline)<today);
function callHTML(c){
  const days = Math.round((new Date(c.deadline)-today)/864e5), open = days>=0;
  const count = !open ? '' : days===0 ? '<span class="count"><b>היום</b> היום האחרון להגשה</span>' : `<span class="count"><b>${days}</b> ${days===1?'יום':'ימים'} להגשה</span>`;
  return `<article class="call"><div class="call-poster"><button class="poster-btn" data-poster="${c.poster}" aria-label="הגדלת הפוסטר של ${c.title}"><img src="${IMG[c.poster]}" alt="פוסטר: ${c.title}"></button></div>
  <div class="call-body"><div class="call-strips"><span class="strip" style="background:${open?'var(--hot)':'var(--line)'}">${open?'תאריך אחרון להגשה':'ההגשה נסגרה'}: ${c.deadlineLabel}</span>${count}</div>
  <div class="kind">${c.partner}</div><h3>${c.title}</h3><p class="lead">${c.sub}</p><div class="measure">${c.body.map(p=>`<p>${p}</p>`).join('')}</div>
  <p class="mono" style="font-size:15px">${c.when}</p>${open?`<a class="join-btn" href="${c.url}" target="_blank" rel="noopener">לפרטים ולהגשה</a>`:''}</div></article>`;
}
const NEWSBY = Object.fromEntries(NEWS.map(n=>[n.id,n]));
const tagStyle = n => `background:var(${n.sc||'--yellow'});color:${n.st==='w'?'var(--w)':'var(--k)'}`;
const plain = h => h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
function excerpt(n){ const t=plain(n.lede||n.body.find(b=>typeof b==='string')); return t.length>175 ? t.slice(0,t.lastIndexOf(' ',170))+'…' : t; }
function newsCard(n,feat){
  return `<a class="ncard${feat?' feat':''}" href="#n-${n.id}"><div class="nimg"><img src="${IMG[n.img]}" alt="" loading="lazy"></div><div class="nmeta"><span class="strip" style="${tagStyle(n)}">${n.tag}</span>${n.date?`<span class="mono">${n.date}</span>`:''}</div><h3>${n.title}</h3><p>${excerpt(n)}</p><span class="more">להמשך קריאה</span></a>`;
}
function newsPage(n){
  const others = NEWS.filter(x=>x!==n).slice(0,3);
  return `<article class="art"><div class="wrap"><a class="more" href="#news">לכל החדשות והעדכונים</a>
    <div class="top"><span class="strip" style="${tagStyle(n)}">${n.tag}</span>${n.date?`<span class="mono">${n.date}</span>`:''}</div>
    <h1>${n.title}</h1>
    <figure><img src="${IMG[n.img]}" alt="${n.alt||''}">${n.credit?`<figcaption>${n.credit}</figcaption>`:''}</figure>
    <div class="body">${n.lede?`<p class="lede">${n.lede}</p>`:''}${n.body.map(b=>b&&b.file?fileCard(FILES[b.file],FILETITLE[b.file]):Array.isArray(b)?`<ul>${b.map(li=>`<li>${li}</li>`).join('')}</ul>`:`<p>${b}</p>`).join('')}${n.cta?`<p style="margin-top:28px"><a class="join-btn" href="${n.cta[1]}">${n.cta[0]}</a></p>`:''}</div>
  </div></article>
  <section class="blk" style="border-top:1.5px solid var(--ink)"><div class="wrap"><div class="blk-head"><h2>עוד חדשות</h2><a class="more" href="#news">לכל החדשות</a></div><div class="ngrid">${others.map(x=>newsCard(x)).join('')}</div></div></section>`;
}
const past = EVENTS.filter(e=>new Date(e.date)<today).sort((a,b)=>b.date.localeCompare(a.date));

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const main = $('#main');
function pageHead(id, title, intro){
  PAGEDESC = intro||'';
  const s = SEC[id] || {c:'--c-forest'};
  return `<header class="evband"><div class="wrap evwrap"><span class="tri" aria-hidden="true" style="background:var(${s.c})"></span><h1>${title}</h1>${intro?`<p>${intro}</p>`:''}</div></header>`;
}
function tileHTML(m){
  return `<div class="tile" style="--c:var(${m.c});--tc:${tc(m.t)};--dc:${m.t==='w'?'rgba(250,250,246,.5)':'rgba(26,26,26,.5)'}"><div class="dots"></div><span class="ini" aria-hidden="true">${m.ini}</span><span class="cred">צילום: ${m.photo}</span></div>`;
}
function evRow(e){
  return `<article class="ev"><div class="when"><span class="strip alt" style="--sc:var(${e.sc||'--yellow'})">${e.label}</span></div>
  <div class="body"><div class="kind">${e.kind}</div><h3>${e.title}</h3><div class="meta">${e.sub}</div><div class="meta mono" style="margin-top:6px;font-size:14px">${e.meta}</div>${e.people?`<p class="people">${e.people}</p>`:''}${e.link?`<a class="more" href="${e.link[1]}" style="display:inline-block;margin-top:4px">${e.link[0]}</a>`:''}</div>
  <button class="poster-btn" data-poster="${e.poster}" aria-label="הגדלת הפוסטר של ${e.title}"><img src="${IMG[e.poster]}" alt="פוסטר: ${e.kind} ${e.title}"></button></article>`;
}
function archHTML(list){
  return `<div class="arch">${list.map(e=>`<figure><button class="poster-btn" data-poster="${e.poster}" aria-label="הגדלת הפוסטר של ${e.title}"><img src="${IMG[e.poster]}" alt="פוסטר: ${e.kind} ${e.title}" loading="lazy"></button><figcaption><span class="mono">${e.label}</span><b>${e.kind}: ${e.title}</b>${e.sub}</figcaption></figure>`).join('')}</div>`;
}
const joinBand = (h='ככל שיותר יוצרות ויוצרים יצטרפו לאיגוד, כך נוכל לייצג את הקהילה שלנו בצורה חזקה, מגוונת ומשפיעה יותר.') =>
  `<section class="join-band grainy"><div class="wrap"><h2>${h}</h2><a class="join-btn" href="#join">להצטרפות לאת״י</a></div></section>`;

/* ---------- pages ---------- */
/* ---------- unified feed ---------- */
const TAGS = {
  calls:{l:'קולות קוראים', c:'--c-blue', t:'w'},
  events:{l:'אירועים', c:'--c-sky', t:'k'},
  newsletter:{l:'ניוזלטר', c:'--c-mag', t:'k'},
  arrangements:{l:'הסדרים ותנאי עבודה', c:'--c-olive', t:'w'},
  policy:{l:'מדיניות תרבות', c:'--c-brown', t:'w'},
  union:{l:'האיגוד', c:'--c-red', t:'k'}
};
const MI = {'ינואר':1,'פברואר':2,'מרץ':3,'אפריל':4,'מאי':5,'יוני':6,'יולי':7,'אוגוסט':8,'ספטמבר':9,'אוקטובר':10,'נובמבר':11,'דצמבר':12};
NEWS.forEach(n=>{ n.body=(n.body||[]).map(b=>typeof b==='string'&&b.startsWith('__FILE_')?{file:b.slice(7,-2)}:b); });
const ITEMS = [];
NEWS.filter(n=>n.id!=='biennale').forEach(n=>ITEMS.push({...n, tags:[NEWS_TAG[n.id]], sort:NEWS_SORT[n.id], show:n.date||''}));
EVENTS.filter(e=>e.poster!=='biennale').forEach(e=>ITEMS.push({id:'ev-'+e.poster.replace('_','-'), tags:['events'], sort:e.date, show:e.label,
  title:`${e.kind}: ${e.title}`, img:e.poster, poster:true, alt:`פוסטר: ${e.kind} ${e.title}`, lede:e.sub, meta:e.meta, body:e.people?[e.people]:[], upcoming:new Date(e.date)>=today}));
CALLS.forEach(c=>{ const ev=EVENTS.find(e=>e.poster===c.poster), open=!c.deadline || new Date(c.deadline)>=today;
  ITEMS.push({id:'call-'+c.id, tags: open ? (ev?['calls','events']:['calls']) : (ev?['events']:['calls']), sort: c.sort || ((open||!ev) ? c.deadline : ev.date), show: !c.deadline ? (c.showLabel||'') : open ? 'הגשה עד '+c.deadlineLabel : (ev ? ev.label : 'ההגשה נסגרה ב-'+c.deadlineLabel), title:c.title, img:c.poster, poster:true,
    alt:'פוסטר: '+c.title, kicker:c.partner, lede:c.sub, body:c.body, meta:c.when, deadline:c.deadline, cta: c.url ? [c.cta||'לפרטים ולהגשה',c.url] : null,
    upcoming: open || (ev && new Date(ev.date)>=today)}); });
NEWSLETTERS.forEach(x=>{ const m=String(MI[x.month]).padStart(2,'0');
  ITEMS.push({id:`nl-${x.year}-${m}`, tags:['newsletter'], sort:`${x.year}-${m}-01`, show:`${x.month} ${x.year}`, title:`ניוזלטר ${x.month} ${x.year}`, nl:x,
    lede:'העדכון החודשי של את״י: מאבקים, הישגים, אירועים וקולות קוראים.',
    body:['הגיליון המלא, עם כל הטקסטים, התמונות והקישורים, זמין לקריאה בגרסת המייל.'],
    cta2:['לקריאת הגיליון המלא', x.url]}); });
(()=>{ const it=ITEMS.find(i=>i.id==='ev-sym3'); if(!it) return; Object.assign(it, {img:'n_sym3', poster:false, credit:'צילום: אפרת מזור', alt:'שולחנות ארוכים ונרות על הבמה בערב הסימפוזיון',
  lede:'איזו תקופה משוגעת. אנחנו נעים.ות בין ייאוש לתקווה, מנסים.ות להיאחז במה שטוב ובאחד בשנייה.',
  body:['רגע לפני הבחירות זכינו באחד הערבים המרגשים של הסימפוזיון: ״ועדת הצנזורה״. סלון של יצירה ושותפות, משפחה של אמנים ואמניות, הרבה ערק, ענבים, סיפורים, ידע וכישרון. ערב חד פעמי שהזכיר לנו לרגע איך יכול להיראות כאן אחרת.',
   'יומיים אחרי הבחירות, אנחנו עדיין בוחרים.ות להאמין בשינוי. בחופש היצירה, בכוח של שותפות ובאפשרות לבנות כאן מציאות טובה יותר.',
   'תודה לפורום מוסדות תרבות ואמנות ולתיאטרון תמונע על ההזמנה והאירוח, ולכל המשתתפות והמשתתפים: סופי אבו שקרה, שרון אברהם-וייס, בני אלדר, אריאל ברונז, איתי דורון, עלא דקה, אופירה הניג, שרה וינו אלעד, איתי זבולון, יורם טולדנו, רחל לאה ג׳ונס, איתי מאוטנר, אחינועם ניני, גיל דור ויוסי צברי.']}); })();
/* ---------- events: designer's list + event page ---------- */
const DAYS=['יום ראשון','יום שני','יום שלישי','יום רביעי','יום חמישי','יום שישי','שבת'];
const fmtD = iso => iso.split('-').reverse().join('.');
const evDate = v => v.dateLabel || fmtD(v.date);
const itemHref = it => it.nl ? `href="${it.nl.url}" target="_blank" rel="noopener"` : `href="#n-${it.id}"`;
const picOf = (it, lazy) => it.nl || !(it.ev&&it.ev.poster) && !it.img ? media(it) : `<img src="${IMG[(it.ev&&it.ev.poster)||it.img]}" alt=""${lazy?' loading="lazy"':''}>`;
ITEMS.push(...EXTRA_ITEMS);
ITEMS.forEach(it=>{ if(OVR[it.id]) Object.assign(it, OVR[it.id]); });
ITEMS.forEach(it=>{ const v=EVINFO[it.id]; if(v){ it.ev=v; it.title=v.t; } });
const ITEMSBY = Object.fromEntries(ITEMS.map(i=>[i.id,i]));
const byDesc = (a,b)=>b.sort.localeCompare(a.sort);
const nowKey = i => (i.ev && i.ev.date) || i.deadline || ('9'+String(99999999-Number(i.sort.replace(/-/g,''))));
const nowItems = () => ITEMS.filter(i=>i.upcoming).sort((a,b)=>nowKey(a).localeCompare(nowKey(b)));
const pastItems = () => ITEMS.filter(i=>!i.upcoming).sort(byDesc);
const tagStrip = t => { const g=TAGS[t]; return `<span class="tg" style="--c:var(${g.c})"><i aria-hidden="true"></i>${g.l}</span>`; };
const yrTile = big => `<div class="${big?'nlhero':'nimg'} yrtile" role="img" aria-label="2026 מתחלף ל-2027"><span class="yrt-k mono">סיכום שנה</span><span class="yrt-n mono" dir="ltr"><i>2</i><i>0</i><i>2</i><span class="yrt-roll"><span><i>6</i><i>7</i><i>6</i></span></span></span><span class="yrt-s"></span></div>`;
function media(it, big){
  if(it.special==='year') return yrTile(big);
  if(!it.nl && !it.img){ const g=TAGS[it.tags[0]]; return `<div class="${big?'nlhero':'nimg nlimg'} txtile" style="--c:var(${g.c});--tc:${tc(g.t)}"><span class="nlm">${it.kicker||g.l}</span><span class="nly">${it.show||''}</span></div>`; }
  if(it.nl){ const g=TAGS.newsletter; return `<div class="${big?'nlhero':'nimg nlimg'}" style="--c:var(${g.c});--tc:${tc(g.t)}"><span class="nlm">${it.nl.month}</span><span class="nly">${it.nl.year}</span></div>`; }
  if(big) return `<figure${it.poster?' class="pfig"':''}><img src="${IMG[it.img]}" alt="${it.alt||''}">${it.credit?`<figcaption>${it.credit}</figcaption>`:''}</figure>`;
  return `<div class="nimg${it.poster?' poster':''}" style="--c:var(${TAGS[it.tags[0]].c})"><img src="${IMG[it.img]}" alt="" loading="lazy"></div>`;
}
function badge(it){
  if(it.deadline){ const d=Math.round((new Date(it.deadline)-today)/864e5); if(d>=0) return `<span class="cnt">${d===0?'היום האחרון להגשה':`עוד ${d} ${d===1?'יום':'ימים'} להגשה`}</span>`; }
  if(it.upcoming && it.ev) return `<span class="cnt">בקרוב</span>`;
  return '';
}
function itemExcerpt(it){ const src = it.lede || (it.body||[]).find(b=>typeof b==='string'); if(!src) return ''; const t=plain(src); return t.length>175 ? t.slice(0,t.lastIndexOf(' ',170))+'…' : t; }
function itemCard(it, feat){
  const ex=itemExcerpt(it);
  return `<a class="ncard${feat?' feat':''}" ${itemHref(it)}>${media(it)}<div class="nmeta">${it.tags.map(tagStrip).join('')}${it.show?`<span class="mono">${it.show}</span>`:''}${badge(it)}</div><h3>${it.title}</h3>${ex?`<p>${ex}</p>`:''}<span class="more">להמשך קריאה</span></a>`;
}
function itemDetail(n){
  const tagsTxt=n.tags.map(t=>TAGS[t].l).join(', '), isCall=!!n.deadline, open=isCall && new Date(n.deadline)>=today;
  let rows;
  if(n.nl) rows=[['ניוזלטר את״י', `${n.nl.month} ${n.nl.year}`]];
  else if(isCall){ const d=Math.round((new Date(n.deadline)-today)/864e5); rows=[[n.kicker||tagsTxt, n.show],[open?(d===0?'היום האחרון להגשה':`עוד ${d} ${d===1?'יום':'ימים'} להגשה`):'ההגשה נסגרה', n.meta||'']]; }
  else if(n.tags.includes('calls')) rows=[[n.kicker||tagsTxt, n.show],[n.meta||'']];
  else rows=[[tagsTxt, n.show]];
  rows=rows.filter(r=>r.some(Boolean));
  const rowHTML = rows.map((r,i)=>{ r=r.filter(Boolean); const cls=r.length<2?'r3':(i===0?'r1':'r2');
    return `<div class="evinfo"><div class="wrap evwrap ${cls}">${r.map((c,j)=>`<div${(r.length>1&&((i===0&&j===1)||(i===1&&j===0)))?' class="nw"':''}>${c}</div>`).join('')}</div></div>`; }).join('');
  const visual = n.nl ? `<div class="wrap evwrap evd-nl">${media(n,true)}</div>`
    : !n.img ? `<div class="wrap evwrap evd-nl">${media(n,true)}</div>` : n.img ? `<figure class="evd-img"><img src="${IMG[n.img]}" alt="${n.alt||''}"></figure>${n.credit?`<p class="wrap evwrap evcredit">${n.credit}</p>`:''}` : '';
  const ext = u => /^http/.test(u)?' target="_blank" rel="noopener"':'';
  const back = n.nl ? ['לכל הגיליונות','#newsletter'] : isCall ? ['לכל הקולות הקוראים','#calls'] : ['לכל העדכונים','#news'];
  const cta = n.cta && !(isCall && !open) ? n.cta : null;
  return `<header class="evband"><div class="wrap evwrap"><h1>${n.title}</h1></div></header>${rowHTML}${visual}
  <div class="wrap evd-body">${n.lede?`<p class="lede">${n.lede}</p>`:''}${(n.body||[]).map(b=>b&&b.file?fileCard(FILES[b.file],FILETITLE[b.file]):Array.isArray(b)?`<ul>${b.map(li=>`<li>${li}</li>`).join('')}</ul>`:`<p>${b}</p>`).join('')}${n.cta2?`<p><a class="more" href="${n.cta2[1]}"${ext(n.cta2[1])}>${n.cta2[0]}</a></p>`:''}</div>
  <div class="evd-foot">${cta?`<a class="obtn" href="${cta[1]}"${ext(cta[1])}>${cta[0]}</a>`:''}<a class="evback" href="${back[1]}">${back[0]}</a></div>
  ${n.nl?signHTML('i'):''}`;
}
function itemPage(n){
  if(n.ev) return eventDetail(n);
  return itemDetail(n);
  const t0=n.tags[0];
  let others = ITEMS.filter(x=>x!==n && x.tags.includes(t0)).sort(byDesc);
  if(others.length<3) others = others.concat(pastItems().filter(x=>x!==n && !others.includes(x)));
  others = others.slice(0,3);
  const ext = u => /^http/.test(u) ? ' target="_blank" rel="noopener"' : '';
  return `<article class="art"><div class="wrap"><a class="more" href="#news">לכל החדשות והעדכונים</a>
    <div class="top">${n.tags.map(tagStrip).join('')}${n.show?`<span class="mono">${n.show}</span>`:''}${badge(n)}</div>
    <h1>${n.title}</h1>${n.kicker?`<p class="kicker">${n.kicker}</p>`:''}
    ${media(n,true)}
    <div class="body">${n.lede?`<p class="lede">${n.lede}</p>`:''}${(n.body||[]).map(b=>b&&b.file?fileCard(FILES[b.file],FILETITLE[b.file]):Array.isArray(b)?`<ul>${b.map(li=>`<li>${li}</li>`).join('')}</ul>`:`<p>${b}</p>`).join('')}
    ${n.meta?`<p class="mono" style="font-size:15px">${n.meta}</p>`:''}
    ${n.cta && !(n.deadline && new Date(n.deadline)<today)?`<p style="margin-top:28px"><a class="join-btn" href="${n.cta[1]}"${ext(n.cta[1])}>${n.cta[0]}</a></p>`:''}
    ${n.cta2?`<p><a class="more" href="${n.cta2[1]}"${ext(n.cta2[1])}>${n.cta2[0]}</a></p>`:''}</div>
    ${n.nl?`<div class="nl-inline"><h2>הרשמה לניוזלטר</h2>${nlForm('i')}</div>`:''}
  </div></article>
  <section class="blk" style="border-top:1.5px solid var(--ink)"><div class="wrap"><div class="blk-head"><h2>עוד עדכונים</h2><a class="more" href="#news">לכל העדכונים</a></div><div class="ngrid">${others.map(x=>itemCard(x)).join('')}</div></div></section>`;
}
const FEEDK = {news:'', events:'events', calls:'calls', newsletter:'newsletter', policy:'policy', arrangements:'arrangements', union:'union'};
let feedFilter = '';
const filterbarHTML = () => `<div class="filterbar"><div class="wrap"><div class="fchips" role="group" aria-label="סינון לפי סוג עדכון"><button class="chip ftag" data-f="" aria-pressed="${!feedFilter}">הכול</button>${Object.entries(TAGS).map(([k,g])=>`<button class="chip ftag" data-f="${k}" aria-pressed="${k===feedFilter}" style="--c:var(${g.c})"><i aria-hidden="true"></i>${g.l}</button>`).join('')}</div></div></div>`;
function evUp(it){
  const v=it.ev, open=it.deadline && new Date(it.deadline)>=today;
  const btn = open ? 'לקול הקורא ולהגשה' : v.url ? 'לפרטים ולהרשמה' : 'לפרטים';
  return `<article class="evup"><div class="evup-txt"><div class="evtop"><span class="evdate">${fmtD(v.date)}</span></div>
    <h3 class="evt"><a href="#n-${it.id}">${v.t}</a></h3><p class="evsub">${v.who}</p>${v.line?`<p class="evsub">${v.line}</p>`:''}${it.lede?`<p class="evsub">${it.lede}</p>`:''}
    <a class="obtn" href="#n-${it.id}">${btn}</a></div>
    <a class="evimg" href="#n-${it.id}" tabindex="-1" aria-hidden="true"><img src="${IMG[v.poster||it.img]}" alt=""></a></article>`;
}
const evArch = it => { const v=it.ev; return `<a class="eva" href="#n-${it.id}"><h3 class="evt">${v.t}</h3><div class="evrow"><span>${v.who}</span><span class="d">${fmtD(v.date)}</span></div><div class="evimg"><img src="${IMG[v.poster||it.img]}" alt="" loading="lazy"></div></a>`; };
function eventsPage(){
  const evs=ITEMS.filter(i=>i.ev);
  const up=evs.filter(i=>new Date(i.ev.date)>=today).sort((a,b)=>a.ev.date.localeCompare(b.ev.date));
  const past=evs.filter(i=>new Date(i.ev.date)<today).sort((a,b)=>b.ev.date.localeCompare(a.ev.date));
  return `<header class="evband"><div class="wrap evwrap"><span class="tri" aria-hidden="true"></span><h1>אירועים</h1><p>מאסטרקלאסים, סימפוזיונים, הביאנלה ומפגשים של הקהילה המקצועית.</p></div></header>
  ${filterbarHTML()}
  <div class="evbar"><div class="wrap evwrap"><h2>אירועים קרובים</h2></div></div>
  <div class="wrap evwrap">${up.length ? up.map(evUp).join('') : '<p class="empty">אירועים חדשים יפורסמו כאן ובניוזלטר.</p>'}</div>
  <div class="evbar"><div class="wrap evwrap"><h2>ארכיון</h2></div></div>
  <div class="wrap evwrap"><div class="evarch">${past.map(evArch).join('')}</div></div>`;
}
function eventDetail(n){
  const v=n.ev, d=new Date(v.date), up=d>=today;
  const body = v.body || [n.lede, ...(n.body||[])].filter(Boolean);
  const cta = (n.deadline && new Date(n.deadline)>=today && n.cta) ? n.cta : (up && v.url ? [v.ctaLabel||'לינק להרשמה', v.url] : null);
  return `<header class="evband"><div class="wrap evwrap"><h1>${v.t}</h1></div></header>
  <div class="evinfo"><div class="wrap evwrap r1"><div>${v.who}</div><div class="nw">${v.dateLabel ? v.dateLabel : `<span>${DAYS[d.getDay()]}</span>&nbsp;&nbsp;&nbsp;<span class="mono">${fmtD(v.date)}</span>`}</div></div></div>
  <div class="evinfo"><div class="wrap evwrap ${v.time?'r2':'r3'}">${v.time?`<div class="nw">${v.time}</div>`:''}<div>${v.place}</div></div></div>
  <figure class="evd-img"><img src="${IMG[n.img]}" alt="${n.alt||''}"></figure>${n.credit?`<p class="wrap evwrap evcredit">${n.credit}</p>`:''}
  <div class="wrap evd-body">${body.map(p=>p.startsWith('<')?p:`<p>${p}</p>`).join('')}</div>
  ${v.gallery?`<div class="wrap evwrap evgal">${v.gallery.map(([k,c])=>`<figure><button class="poster-btn" data-poster="${k}" aria-label="הגדלת התמונה: ${c}"><img src="${IMG[k]}" alt="${c}" loading="lazy"></button>${c!=='מתוך הערב'?`<figcaption>${c}</figcaption>`:''}</figure>`).join('')}</div>${n.credit?`<p class="wrap evwrap evcredit">${n.credit}</p>`:''}`:''}
  <div class="evd-foot">${cta?`<a class="obtn" href="${cta[1]}"${/^http/.test(cta[1])?' target="_blank" rel="noopener"':''}>${cta[0]}</a>`:''}<a class="evback" href="#events">לכל האירועים</a></div>`;
}
const FEEDHEAD = {
  '':['מה קורה באיגוד','חדשות, אירועים, קולות קוראים והניוזלטר החודשי, במקום אחד ולפי סדר הזמן.','--c-forest','עכשיו ובקרוב','כל העדכונים',''],
  events:['אירועים','מאסטרקלאסים, סימפוזיונים, הביאנלה ומפגשים של הקהילה המקצועית.','--c-sky','אירועים קרובים','ארכיון','אירועים חדשים יפורסמו כאן ובניוזלטר.'],
  calls:['מה קורה באיגוד','קולות קוראים: הזדמנויות מקצועיות ליוצרות וליוצרים, של האיגוד, של קרנות, פסטיבלים ומוסדות.','--c-blue','פתוחים להגשה','ההגשה הסתיימה','כרגע אין קולות קוראים פתוחים. קולות קוראים חדשים מתפרסמים כאן, בקבוצת העדכונים בוואטסאפ ובניוזלטר החודשי.'],
  newsletter:['ניוזלטר','העדכון החודשי של את״י: מאבקים, הישגים, אירועים וקולות קוראים.','--c-mag','','כל הגיליונות',''],
  policy:['מה קורה באיגוד','מדיניות תרבות: קואליציית התרבות והיצירה, מתווה ״תרבות 2026-2036״ והמאבק על מקומה של התרבות בסדר העדיפויות הלאומי.','--c-brown','עכשיו ובקרוב','כל העדכונים',''],
  arrangements:['מה קורה באיגוד','הסדרים ותנאי עבודה: הסדרי בימוי מורשים ותנאי עבודה במוסדות: מה נחתם ומה בדרך.','--c-olive','עכשיו ובקרוב','כל העדכונים',''],
  union:['מה קורה באיגוד','האיגוד: עדכונים על האיגוד, הקהילה והכלים שאנחנו בונים.','--c-red','עכשיו ובקרוב','כל העדכונים','']
};
const barHTML = (t, extra='') => `<div class="evbar"><div class="wrap evwrap"><h2>${t}</h2>${extra}</div></div>`;
const signHTML = id => `${barHTML('הרשמה לניוזלטר')}<div class="wrap evwrap evd-sign"><p>פעם בחודש, ישר למייל.</p>${nlForm(id)}</div>`;
function rowUp(it){
  const v=it.ev, g=TAGS[it.tags[0]], open=it.deadline && new Date(it.deadline)>=today;
  const date = v ? evDate(v) : (it.show||'');
  const btn = open ? 'לקול הקורא ולהגשה' : v ? (v.url?'לפרטים ולהרשמה':'לפרטים') : it.tags.includes('calls') ? 'לפרטים' : 'להמשך קריאה';
  const subs = (v ? [v.who, v.line, it.lede] : [it.kicker, itemExcerpt(it)]).filter(Boolean);
  const pic = it.special==='year' ? yrTile() : picOf(it);
  return `<article class="evup"><div class="evup-txt"><div class="evtop">${badge(it)}${date?`<span class="evdate" style="background:var(${g.c});color:${tc(g.t)}">${date}</span>`:''}</div>
    ${!feedFilter?`<div class="evtg">${it.tags.map(tagStrip).join('')}</div>`:''}
    <h3 class="evt"><a href="#n-${it.id}">${it.title}</a></h3>${subs.map(x=>`<p class="evsub">${x}</p>`).join('')}
    <a class="obtn" href="#n-${it.id}">${btn}</a></div><a class="evimg" href="#n-${it.id}" tabindex="-1" aria-hidden="true">${pic}</a></article>`;
}
function rowArch(it){
  const v=it.ev, date = v ? evDate(v) : (it.show||'');
  const lab = v ? v.who : it.nl ? 'העדכון החודשי של את״י' : it.kicker || it.tags.map(t=>TAGS[t].l).join(', ');
  const pic = it.special==='year' ? yrTile() : picOf(it, true);
  return `<a class="eva" ${itemHref(it)}><h3 class="evt">${it.title}</h3><div class="evrow"><span>${lab}</span><span class="d">${date}</span></div><div class="evimg">${pic}</div></a>`;
}
function feedPage(){
  const f=feedFilter, H=FEEDHEAD[f]||FEEDHEAD[''], ok=it=>!f||it.tags.includes(f);
  const up=nowItems().filter(ok), rest=pastItems().filter(ok);
  const showUp = f!=='newsletter' && (up.length || H[5]);
  return `<header class="evband"><div class="wrap evwrap"><span class="tri" aria-hidden="true" style="background:var(${H[2]})"></span><h1>${H[0]}</h1><p>${H[1]}</p></div></header>
  ${filterbarHTML()}
  ${f==='newsletter'?signHTML('a'):''}
  ${showUp?`${barHTML(H[3])}<div class="wrap evwrap">${up.length?up.map(rowUp).join(''):`<p class="empty">${H[5]}</p>`}</div>`:''}
  ${rest.length?`${barHTML(H[4]).replace('class="evbar"','class="evbar evbar-big"')}<div class="wrap evwrap"><div class="evarch">${rest.map(rowArch).join('')}</div></div>`:''}
  ${signHTML('b')}`;
}
function drawFeed(){
  const f=feedFilter, ok=it=>!f||it.tags.includes(f);
  document.querySelectorAll('.ftag').forEach(b=>b.setAttribute('aria-pressed', b.dataset.f===f?'true':'false'));
  const on0=document.querySelector('.ftag[aria-pressed="true"]'), bar0=document.querySelector('.fchips');
  if(on0&&bar0) bar0.scrollLeft += on0.getBoundingClientRect().left - bar0.getBoundingClientRect().left - (bar0.clientWidth-on0.offsetWidth)/2;
  if(!$('#feed')) return;
  const now=nowItems().filter(ok), rest=pastItems().filter(ok);
  $('#feed-now').innerHTML=now.map(i=>itemCard(i)).join(''); $('#feed-now-sec').hidden=!now.length;
  $('#feed').innerHTML=rest.map(i=>itemCard(i)).join(''); $('#feed-empty').hidden=!!(rest.length||now.length);
  $('#feed-title').textContent = f ? TAGS[f].l : 'כל העדכונים';
  $('#nltop').hidden = f!=='newsletter';
  const on=document.querySelector('.ftag[aria-pressed="true"]'), bar=document.querySelector('.fchips');
  if(on&&bar) bar.scrollLeft += on.getBoundingClientRect().left - bar.getBoundingClientRect().left - (bar.clientWidth-on.offsetWidth)/2;
}

/* ---------- home composition (after the designer's layout) ---------- */
// [type, color-or-tile, mobile x, mobile y, desktop x, desktop y, scroll speed, scroll rotation]
const COMP = [
 ['sq','--c-olive', 0,1.79, 0,1.4, -.12,0], ['tri-r','--c-blue', 1.28,1.71, 1.3,1.32, -.06,.08],
 ['ci','--c-forest', 6.46,.53, 7.6,.4, .1,0], ['ci','--c-mag', 6.46,1.47, 7.6,1.35, .16,0],
 ['lab','about', 12,2.1, 20,1.0, -.03,0], ['sq','--c-blue', 11.04,3.55, 19.05,2.45, .08,0],
 ['tri-l','--c-brown', 2.8,5.97, 3.4,4.4, -.1,-.08], ['ci','--c-sky', 3.72,6.07, 4.32,4.5, .14,0],
 ['lab','agreements', 8,7.12, 14,4.0, .03,0],
 ['tri-d','--c-mag', 13.36,9.97, 12.6,6.9, -.14,.1],
 ['logo','', 1.04,10.8, 1.0,6.4, 0,0],
 ['lab','services', 12,14.65, 20,6.9, -.03,0],
 ['ci','--c-red', 7.39,15.99, 16.4,8.4, .12,0], ['ci','--c-brown', 8.12,16.6, 17.12,9.0, -.08,0],
 ['lab','news', 0,18.4, 0,10.6, .02,0], ['lab','events', 4,19.87, 4,12.05, .02,0],
 ['tri-d','--c-blue', 13.26,19.9, 11.6,10.2, -.12,-.12], ['sq','--c-forest', 13.36,20.9, 11.7,11.2, .1,0],
 ['ci','--c-olive', 2.75,24.25, 9.2,12.4, -.1,0], ['ci','--c-red', 3.7,24.25, 10.15,12.4, .08,0],
 ['lab','newsletter', 8,24.57, 16,11.3, .02,0], ['sq','--c-brown', 12,26.02, 15.05,12.75, -.1,0]
];
function compHTML(){
  return `<section class="comp" aria-label="ניווט">${COMP.map(([t,c,mx,my,dx,dy,k,r])=>{
    const pos=`--mx:${mx};--my:${my};--dx:${dx};--dy:${dy};--k:${k};--r:${r}`;
    if(t==='lab'){ const h=HTILES.find(x=>x.id===c); return `<a class="lab" href="#${h.id}" style="${pos};--c:var(${h.c})"><span>${h.html}</span></a>`; }
    if(t==='logo') return `<div class="lockup" style="${pos}"><button class="disc" type="button" aria-label="מעבר בין מצב בהיר לכהה"><span class="lg" role="img" aria-label="את״י" style="-webkit-mask-image:url(${LOGO});mask-image:url(${LOGO})"></span></button><div class="ltxt"><span>איגוד אמני.ות התיאטרון בישראל</span><span>ARTISTS WITH INTEGRITY</span><span>اتّحاد المسرحيّين</span></div></div>`;
    return `<i class="sh ${t}" aria-hidden="true" style="${pos};--c:var(${c})"></i>`;
  }).join('')}</section>`;
}

/* ---------- home: what's going on + achievements ---------- */
// עריכה: מזהי עדכונים שיופיעו ראשונים ב״מה קורה באיגוד?״, לפי הסדר. אחריהם: אירועים קרובים, ואז העדכונים האחרונים.
const HOME_PIN = ['summary-2026','call-biennale','ev-prologue27','NL_LATEST']; /* NL_LATEST = הגיליון האחרון של הניוזלטר */
let homeFilter='';
function homeItems(f){
  const ok = it => !f || it.tags.includes(f);
  const nlLast = ITEMS.filter(i=>i.nl).sort((x,y)=>y.sort.localeCompare(x.sort))[0];
  const pinned = HOME_PIN.map(id=>id==='NL_LATEST'?nlLast:ITEMSBY[id]).filter(it=>it && ok(it));
  let nc=0; const rest = [...nowItems(), ...pastItems()].filter(it=>ok(it) && !pinned.includes(it))
    .filter(it=>f || !it.tags.includes('calls') || ++nc<=2); /* ב״הכול״: עד 2 קולות קוראים, כדי שיישאר מקום לשאר העדכונים */
  return [...pinned, ...rest].slice(0,6);
}
function drawHome(){
  const g=$('#home-feed'); if(!g) return;
  const list=homeItems(homeFilter);
  g.innerHTML = list.length ? list.map((it,i)=>itemCard(it, i===0 && !homeFilter)).join('') : '<p class="empty">אין כרגע עדכונים בקטגוריה הזו.</p>';
  document.querySelectorAll('.htag').forEach(b=>b.setAttribute('aria-pressed', b.dataset.f===homeFilter?'true':'false'));
  $('#home-more').setAttribute('href', '#'+(homeFilter||'news'));
  $('#home-more').textContent = homeFilter ? 'לכל ה'+TAGS[homeFilter].l : 'לכל העדכונים';
}

/* ---------- site search ---------- */
let SIDX=null;
function buildIndex(){
  const idx=[];
  [['about','האיגוד'],['services','שירותים'],['agreements','הסדרים ותנאי עבודה'],['join','הצטרפות']].forEach(([k,l])=>idx.push({t:l, h:'#'+k, k:'עמוד באתר', x:plain(PAGES[k]())}));
  FAQ.forEach(g=>g.qs.forEach(q=>idx.push({t:q[0], h:'#faq', k:'שאלות נפוצות', x:plain(q[1].join(' '))})));
  ITEMS.forEach(it=>idx.push({t:it.title, h:it.nl?it.nl.url:'#n-'+it.id, k:it.tags.map(t=>TAGS[t].l).join(', ')+(it.show?', '+it.show:''), x:plain([it.kicker||'', it.lede||'', ...(it.body||[]).flat(), it.meta||''].join(' '))}));
  return idx;
}
const escH = t => t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const escR = w => w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function runSearch(q){
  SIDX = SIDX || buildIndex();
  const words=q.trim().toLowerCase().split(/\s+/).filter(w=>w.length>1), box=$('#sres');
  if(!words.length){ box.innerHTML=''; return; }
  const res=SIDX.map(e=>{ const T=e.t.toLowerCase(), X=e.x.toLowerCase();
    if(!words.every(w=>T.includes(w)||X.includes(w))) return null;
    return {e, score:words.reduce((s,w)=>s+(T.includes(w)?3:0)+(X.includes(w)?1:0),0)}; }).filter(Boolean).sort((a,b)=>b.score-a.score).slice(0,24);
  if(!res.length){ box.innerHTML='<p class="sempty">לא נמצאו תוצאות. נסו מילה אחרת.</p>'; return; }
  const re=new RegExp('('+words.map(escR).join('|')+')','gi'), hl=t=>escH(t).replace(re,'<mark>$1</mark>');
  box.innerHTML=res.map(({e})=>{ const i=Math.max(0,e.x.toLowerCase().indexOf(words[0])), st=Math.max(0,i-60);
    const snip=(st?'…':'')+e.x.slice(st,st+170)+(e.x.length>st+170?'…':'');
    return `<a class="sr" href="${e.h}"><small>${e.k}</small><b>${hl(e.t)}</b><p>${hl(snip)}</p></a>`; }).join('');
}

const PAGES = {};

PAGES.home = () => {
  const s = SECTIONS.filter(x=>x.id!=='join');
  return `${compHTML()}
  <section class="blk intro"><div class="wrap ig2">
    <div class="itxt"><p class="lead">את״י הוא האיגוד המקצועי של אמני ואמניות התיאטרון בישראל: בימוי, מחזאות, דרמטורגיה, עיצוב, כוריאוגרפיה ומוזיקה. אנחנו פועלים יחד למען שכר הוגן, זכויות יוצרים, תנאי עבודה ראויים וחופש היצירה.</p></div>
    <div class="iact"><a class="join-btn" href="#join">להצטרפות לאת״י</a><a class="ghost" href="#services">מה האיגוד מציע לי?</a></div>
  </div></section>

  <section class="blk"><div class="wrap"><div class="blk-head"><h2>מה קורה באיגוד?</h2><a class="more" id="home-more" href="#news">לכל העדכונים</a></div>
    <div class="fchips home-chips" role="group" aria-label="סינון עדכונים">${[['','הכול']].concat(Object.entries(TAGS).map(([k,g])=>[k,g.l])).map(([k,l])=>`<button class="chip htag" data-f="${k}" aria-pressed="${k?'false':'true'}"${k?` style="--c:var(${TAGS[k].c})"`:''}>${k?'<i aria-hidden="true"></i>':''}${l}</button>`).join('')}</div>
    <div class="ngrid" id="home-feed"></div></div></section>

  <section class="blk ach"><div class="wrap"><div class="blk-head"><h2>מה עשינו בשבילכם.ן</h2></div>
    <p class="measure" style="margin-bottom:34px">ההישגים של את״י בשנים האחרונות: לא רק מה אנחנו רוצים לשנות, אלא מה כבר השתנה.</p>
    <div class="achs">${ACH.map(a=>`<a class="ach-i" href="${a.h}" style="--c:var(${a.c})"><b dir="${a.ltr?'ltr':'rtl'}">${a.n}</b><span>${a.t}</span></a>`).join('')}</div></div></section>

  <section class="blk"><div class="wrap cols">
    <div class="home-group"><img src="${IMG.group}" alt="צילום קבוצתי של חברות וחברי את״י" loading="lazy"><span class="strip">31.05.2026</span></div>
    <div class="measure"><h2 style="font-size:clamp(34px,4.4vw,60px);margin-bottom:20px">מבת״י לאת״י</h2>
      <p class="lead">איגוד במאי ובמאיות התיאטרון, שהוקם ב-1982, הרחיב את שורותיו לכלל יוצרות ויוצרי התיאטרון.</p>
      <p>המעבר אינו רק שינוי שם. הוא מבטא את ההבנה שהיצירה התיאטרונית נוצרת מתוך שותפות בין מקצועות, ושאת האתגרים המשותפים לנו ניתן לשנות רק באמצעות קהילה מקצועית רחבה ומאוחדת. מבדידות לסולידריות; ממאבק אישי לפעולה משותפת.</p>
      <a class="more" href="#about">החזון, המטרות וההיסטוריה</a></div>
  </div></section>

    ${joinBand()}`;
};

const ABOUT_SECS = [['vision','החזון'],['goals','המטרות'],['history','מבת״י לאת״י'],['board','הוועד המנהל']];
PAGES.about = () => `${pageHead('about','האיגוד','את״י הוא האיגוד המקצועי של אמני ואמניות התיאטרון בישראל. הבית המקצועי של יוצרות ויוצרי התיאטרון.')}
  <nav class="subnav" aria-label="ניווט בעמוד האיגוד"><div class="wrap">${ABOUT_SECS.map(([h,l])=>`<a href="#${h}" data-sec="${h}">${l}</a>`).join('')}</div></nav>
  <section class="blk anchor" id="vision"><div class="wrap cols">
    <div><h2 style="font-size:clamp(34px,4.4vw,60px)">החזון שלנו</h2></div>
    <div class="measure">
      <p class="lead">לבנות, לפתח ולתחזק קהילה מקצועית חזקה, מגוונת וסולידרית של יוצרות ויוצרי תיאטרון.</p>
      <p>האיגוד מאגד תחת קורת גג אחת יוצרות ויוצרים מכל תחומי התיאטרון, בהם בימוי, מחזאות, דרמטורגיה, עיצוב, כוריאוגרפיה ומוזיקה. את״י פועל כדי להגן על זכויות חבריו וחברותיו, לשפר את תנאי העבודה והיצירה שלהם, לחזק את מעמדם המקצועי ולהבטיח שקולם יישמע במקומות שבהם מתקבלות החלטות הנוגעות לעתיד התיאטרון והתרבות בישראל.</p>
      <p>קהילה שמגינה על חבריה, מנסחת יחד נורמות עבודה ראויות, מקדמת שכר הוגן וזכויות יוצרים, ונאבקת למען חופש היצירה והביטוי. קהילה שיודעת כי יוצר או יוצרת אינם צריכים לעמוד לבד מול מוסדות, מעסיקים ומערכות ציבוריות. כוחנו נובע מן היכולת להתאגד, לפעול יחד ולשאת באחריות משותפת לעתידו של המקצוע.</p>
      <p>לא תמיד נסכים על הכול. זה טבעה של קהילה יוצרת. אבל המשותף גדול מן המפריד: המחויבות לתיאטרון חופשי, חי, ביקורתי ומגוון, ולמציאות מקצועית שמאפשרת לאנשים היוצרים אותו להתפרנס, להתפתח ולהעז.</p>
    </div>
  </div></section>

  <section class="blk anchor" id="goals"><div class="wrap">
    <div class="blk-head"><h2>המטרות שלנו</h2></div>
    <div class="goals">
      ${[
       ['--blue','קהילה, סולידריות ושיתוף ידע','לחבר בין יוצרות ויוצרים מתחומים, דורות, קהילות וצורות עבודה שונות, וליצור מרחב לשיתוף ידע, להתייעצות, ללמידה ולשיתופי פעולה. אנחנו מבקשים להחליף את הבדידות המקצועית ברשת של אחריות וערבות הדדית.'],
       ['--yellow','הגנה על זכויות ותנאי עבודה','לפעול למען שכר ראוי, הסכמים הוגנים, זכויות יוצרים, ביטחון תעסוקתי ותנאי עבודה ויצירה נאותים. האיגוד מבקש לקבוע אמות מידה מקצועיות ורף בסיסי מחייב, כדי שאף יוצר או יוצרת לא יידרשו להיאבק לבדם על התנאים המאפשרים להם לעשות את עבודתם.'],
       ['--pink','ייצוג מקצועי והשפעה ציבורית','להבטיח ייצוג משמעותי ליוצרות וליוצרי התיאטרון במוסדות, בוועדות ובפורומים שבהם מתקבלות החלטות בנושאי תקצוב, מדיניות תרבות, תמיכות ציבוריות, מינויים ותנאי העסקה. האנשים שיוצרים את התיאטרון צריכים להיות שותפים בעיצוב עתידו.'],
       ['--red','חופש היצירה והביטוי','להגן על זכותם של אמנים ואמניות ליצור בחופשיות, לבקר, לשאול שאלות ולהשמיע קולות מורכבים, גם כשהם אינם נוחים או מוסכמים. תיאטרון חופשי הוא תנאי הכרחי לחברה דמוקרטית, ביקורתית וחיה.'],
       ['--green','קידום היצירה המקומית','לעודד מחזאות ישראלית מקורית, לטפח יצירה בעברית ובערבית, לקדם דור חדש של יוצרות ויוצרים ולחזק את התיאטרון העצמאי, הניסיוני, הקהילתי, הרפרטוארי ותיאטרון הילדים והנוער.'],
       ['--wine','אתיקה ונאותות מקצועית','לגבש ולקדם כללי התנהלות מקצועיים המבוססים על כבוד, הגינות, שותפות ואחריות. האיגוד יפעל ליצירת קוד אתי ולביסוס נורמות ראויות ביחסי העבודה ובתהליכי היצירה וההפקה.'],
       ['--hot','שותפות עם ארגונים נוספים','לפתח קשרי עבודה עם איגודים מקצועיים, מוסדות תרבות, גופי ציבור וארגונים בארץ ובעולם, מתוך הבנה ששינוי משמעותי דורש פעולה משותפת.']
      ].map(([c,h,p])=>`<div class="goal" style="--c:var(${c})"><h3>${h}</h3><p>${p}</p></div>`).join('')}
    </div>
  </div></section>

  <figure class="group-fig anchor" id="history"><img src="${IMG.group}" alt="צילום קבוצתי של חברות וחברי את״י" loading="lazy"><figcaption>מבת״י לאת״י</figcaption></figure>
  <section class="blk"><div class="wrap cols">
    <div><h2 style="font-size:clamp(34px,4.4vw,60px);margin-bottom:24px">מבת״י לאת״י</h2>
      <div class="big-date">1982</div><div class="big-date" style="opacity:.35">2009</div><div class="big-date" style="color:var(--hot)">2026</div></div>
    <div class="measure">
      <p class="lead">שורשיו של את״י נטועים בבת״י, איגוד במאי ובמאיות התיאטרון בישראל, שהוקם ב-18 באוקטובר 1982.</p>
      <p class="names">מייסדי האיגוד: עודד קוטלר, עמרי ניצן, אילן רונן, חנוך לוין, דוד לוין, מיכאל גורביץ, עמית גזית וחנן שניר.</p>
      <p>לאחר מספר שנות פעילות הפסיק האיגוד את עבודתו ונכנס לתקופת הקפאה. במאי 2009 חודשה פעילותו במסגרת אספה כללית רחבה של במאי ובמאיות התיאטרון בישראל.</p>
      <p class="names">בין מחדשי האיגוד: סיני פתר, אורי אגוז, עודד קוטלר, נעם שמואל, מיכה לבינסון, נויה לנצט, רוני ניניו ואלון אופיר.</p>
      <p>בת״י פעל לקידום אמנות התיאטרון, להגנה על זכויות הבמאים והבמאיות ולחיזוק מעמד הבמאי כיוצר מוביל וכשותף מרכזי בתהליכי קבלת ההחלטות.</p>
      <p>ב-31 במאי 2026 נפתח פרק חדש בתולדות האיגוד. בת״י הפך לאת״י, אמני ואמניות התיאטרון בישראל, והרחיב את שורותיו לכלל יוצרות ויוצרי התיאטרון. זהו מעבר מקבוצות מקצועיות נפרדות לקהילה אחת. מבדידות לסולידריות. ממאבק אישי לפעולה משותפת.</p>
      <p class="lead">בלי אמני ואמניות התיאטרון אין תיאטרון. אנחנו הלב הפועם של המדיום הזה, ואנחנו חזקים יותר כשאנחנו עומדים יחד.</p>
    </div>
  </div></section>

  <section class="blk anchor" id="board"><div class="wrap">
    <div class="blk-head"><h2>הוועד המנהל 2027</h2></div>
    <p class="measure">הוועד המנהל נבחר כדי לייצג את חברות וחברי האיגוד, לקדם את מטרותיו ולהוביל את פעילותו המקצועית והציבורית. חברות וחברי הוועד מגיעים מתחומי יצירה שונים, ועבודתו נעשית מתוך מחויבות לשקיפות, לאחריות משותפת ולייצוג המגוון הקיים בקהילת התיאטרון.</p>
    ${BOARD_GROUPS.map(([g,label])=>`<div class="bgroup"><h3 class="bgh">${label}</h3><div class="bgrid">${BOARD.filter(b=>b.g===g).map(b=>`<figure class="bcard" style="--c:var(${b.c})"><div class="bph"><img src="${IMG['p_'+b.id]}" alt="${b.n}" loading="lazy"></div><figcaption><b>${b.n}</b>${b.r?`<small>${b.r}</small>`:''}${b.note?`<small class="bnote">${b.note}</small>`:''}</figcaption></figure>`).join('')}</div></div>`).join('')}
  </div></section>
  ${joinBand()}`;

PAGES.services = () => `${pageHead('services','שירותים','מה האיגוד מעמיד לרשות חברותיו וחבריו.')}
  <section class="blk"><div class="wrap">
    <div class="blk-head"><h2>השירותים לחברות ולחברי האיגוד</h2></div>
    <p class="measure" style="margin-bottom:34px">השירותים ניתנים לחברות ולחברי האיגוד במסגרת החברות. על אופן הפנייה לכל שירות, ראו <a href="#faq">שאלות נפוצות</a>.</p>
    <div>
      <article class="svc" style="--c:var(--green)"><div class="mark"></div><div class="measure"><h2>ייעוץ משפטי</h2>
        <p>חברי וחברות האיגוד יכולים לקבל ייעוץ משפטי במסגרת החברות, ללא תשלום נוסף.</p>
        <ul><li>מעבר על הסכמים וחוזים</li><li>סיוע בדילמות משפטיות</li><li>ייעוץ במקרים מורכבים ובסכסוכי עבודה</li></ul>
        <p><b>איך פונים:</b> במייל ${MAIL}. בגוף המייל אפשר לפרט את המקרה ולצרף את הקבצים הרלוונטיים: חוזה, הסכם, מחזה, תכתובות וכיוצא באלה.</p></div></article>
      <article class="svc" style="--c:var(--yellow)"><div class="mark"></div><div class="measure"><h2>ייעוץ מקצועי וליווי אמנותי</h2>
        <p>ייעוץ מקצועי, ליווי אמנותי וייעוץ קולגיאלי מחברות וחברי הוועד המנהל, שמגיעים.ות ממגוון תחומים: תיאטרון רפרטוארי ועצמאי, פרינג׳, תיאטרון ילדים, בתי ספר למשחק, קבוצות תיאטרון, ניהול אמנותי, מחזאות ועוד.</p>
        <p><b>איך פונים:</b> במייל ${MAIL}, עם הכותרת ״בקשה לייעוץ מקצועי״. בגוף המייל מפרטים את התחום ומתארים בקצרה את הייעוץ המבוקש, ואנחנו נקשר אתכם.ן לחבר.ת הוועד הרלוונטי.ת.</p></div></article>
      <article class="svc" style="--c:var(--pink)"><div class="mark"></div><div class="measure"><h2>סדנאות ומאסטרקלאסים</h2>
        <p>סדרת master class, מפגשים חד פעמיים עם יוצרות ויוצרים מובילים בתחומם: עד כה בעיצוב תאורה עם פליס רוס, בעיצוב תפאורה עם רוני תורן, ובקרוב בעיצוב תלבושות עם עמית אפשטיין. לצד הסדרה, סדנאות, ימי עיון ומפגשי הכשרה.</p>
        <p><a class="more" href="#events">לוח האירועים</a></p></div></article>
    </div>
  </div></section>
  <section class="blk"><div class="wrap">
    <div class="blk-head"><h2>שאלות נפוצות על השירותים</h2><a class="more" href="#faq">לכל השאלות והתשובות</a></div>
    <div class="faq-list measure" style="max-width:none">${FAQ[2].qs.slice(3,6).map((q,j)=>faqItem(q,'s'+j,FAQ[2])).join('')}</div>
  </div></section>
  ${joinBand('השירותים פתוחים לחברות ולחברי האיגוד.')}`;

PAGES.members = () => {
  const tags = [...new Set(MEMBERS.flatMap(m=>m.tags))];
  return `${pageHead('members','אינדקס היוצרים.ות','במאיות ובמאים, מחזאיות ומחזאים, מעצבות ומעצבים, יוצרות ויוצרים: חברות וחברי את״י.')}
  <section class="blk"><div class="wrap">
    <div class="tools"><label class="sr" for="q" style="position:absolute;left:-999px">חיפוש לפי שם או מילה</label>
      <input class="search" id="q" type="search" placeholder="חיפוש לפי שם או מילה">
      <div class="checks" role="group" aria-label="סינון לפי תחום">
        <button class="chip" data-tag="" aria-pressed="true">כל התחומים</button>
        ${tags.map(t=>`<button class="chip" data-tag="${t}" aria-pressed="false">${t}</button>`).join('')}
      </div></div>
    <div class="mgrid" id="mgrid"></div>
    <p class="gal-note" style="margin-top:34px">הפרופילים נבנים מתוך טופס האינדקס. התמונות יוטמעו בגרסה הבאה, בטיפול הדו־גווני של שפת האיגוד.</p>
  </div></section>`;
};
function drawMembers(){
  const q = ($('#q')?.value||'').trim(), tag = document.querySelector('.chip[aria-pressed="true"]')?.dataset.tag||'';
  const list = MEMBERS.filter(m=>(!tag||m.tags.includes(tag)) && (!q || (m.name+m.short+m.bio.join(' ')).includes(q)));
  $('#mgrid').innerHTML = list.length ? list.map(m=>`<a class="mcard" href="#m-${m.slug}">${tileHTML(m)}<h3>${m.name}</h3><p>${m.tags.join(', ')}</p></a>`).join('')
    : `<p class="empty">אין תוצאות לחיפוש הזה. נסו שם אחר או בחרו ״כל התחומים״.</p>`;
}

function memberPage(m){
  return `<div class="wrap"><article class="profile">
    <div class="side">${tileHTML(m)}
      <div class="links">${m.email?`<a href="mailto:${m.email}">${m.email}</a>`:''}${m.links.map(([l,u])=>`<a href="${u}" target="_blank" rel="noopener">${l}</a>`).join('')}</div></div>
    <div class="measure">
      <h1>${m.name}</h1>
      <div class="tags">${m.tags.map(t=>`<span>${t}</span>`).join('')}</div>
      <p class="lead">${m.short}</p>
      <h2 class="sub">ביוגרפיה</h2>${m.bio.map(p=>`<p>${p}</p>`).join('')}
      <h2 class="sub">עבודות</h2>
      ${m.works.length?`<ol class="works">${m.works.map(w=>`<li><span class="y">${w.y}</span><span><b>${w.t}</b><br>${w.d}${w.u?`<br><a href="${w.u}" target="_blank" rel="noopener">צפייה</a>`:''}</span></li>`).join('')}</ol>`:`<p>${m.worksNote||''}</p>`}
      ${m.gallery?`<h2 class="sub">מתוך העבודות</h2><div class="gal">${Array.from({length:m.gallery},(_,i)=>`<div class="grainy" style="--c:var(${['--yellow','--blue','--pink','--green','--red'][i]})"></div>`).join('')}</div><p class="gal-note">כאן ייטענו התמונות שהועלו לטופס האינדקס.</p>`:''}
      ${m.recs.length?`<h2 class="sub">ממליצים.ות על</h2>${m.recs.map(r=>`<blockquote class="rec"><cite>${r.who}</cite>${r.txt}</blockquote>`).join('')}`:''}
      <a class="back" href="#members">לכל היוצרים.ות</a>
    </div></article></div>`;
}

const faqItem = (q,id,g) => `<div class="faq-item" style="--c:var(${g.c});--mk:${tc(g.t)}"><h3 style="margin:0"><button class="faq-q" aria-expanded="false" aria-controls="fa${id}" id="fb${id}"><span>${q[0]}</span><span class="mk" aria-hidden="true"></span></button></h3><div class="faq-a" id="fa${id}" role="region" aria-labelledby="fb${id}"><div><div class="in">${q[1].map(p=>`<p>${p}</p>`).join('')}${q[2]?`<a class="go" href="${q[2][1]}">${q[2][0]}</a>`:''}</div></div></div></div>`;
PAGES.faq = () => `${pageHead('faq','שאלות נפוצות','יש לכם.ן שאלה? יכול להיות שהתשובה כבר כאן.')}
  <section class="blk"><div class="wrap">
    <p class="measure">ריכזנו את השאלות הנפוצות ביותר בנושאי חברות באת״י, תשלומים, השירותים שאנחנו מציעים.ות והאינדקס ליוצרים ויוצרות. לחצו על שאלה כדי לפתוח את התשובה.</p>
    <div class="faq-tools"><input class="search" id="fq" type="search" placeholder="חיפוש שאלה" aria-label="חיפוש בשאלות הנפוצות">
      <div class="checks" role="group" aria-label="מעבר לנושא">${FAQ.map((g,i)=>`<button class="chip faq-jump" data-to="fg${i}">${g.short}</button>`).join('')}</div></div>
    ${FAQ.map((g,i)=>`<div class="faq-group" id="fg${i}" style="--c:var(${g.c})"><h2><i aria-hidden="true"></i>${g.g}</h2><div class="faq-list">${g.qs.map((q,j)=>faqItem(q,i+'-'+j,g)).join('')}</div></div>`).join('')}
    <p class="empty" id="faq-empty" hidden>אין שאלה שמתאימה לחיפוש. נסו מילה אחרת, או כתבו לנו בכתובת ${MAIL}.</p>
  </div></section>
  <section class="join-band grainy" style="background:var(--yellow)"><div class="wrap"><h2>לא מצאתם.ן את התשובה שחיפשתם.ן? אנחנו כאן בשבילכם.ן.</h2><a class="join-btn" style="background:var(--k);color:var(--yellow);box-shadow:3px 3px 0 var(--pink)" href="mailto:directorsunion@gmail.com">כתבו לנו</a></div></section>`;
function filterFaq(){
  const q=($('#fq').value||'').trim(); let any=false;
  document.querySelectorAll('.faq-group').forEach(g=>{ let vis=0;
    g.querySelectorAll('.faq-item').forEach(it=>{ const hit=!q||it.textContent.includes(q); it.hidden=!hit; if(hit) vis++;
      if(q.length>1){ it.classList.toggle('open',hit); it.querySelector('.faq-q').setAttribute('aria-expanded',hit); } });
    g.hidden=!vis; if(vis) any=true; });
  $('#faq-empty').hidden=any;
}

const FILES = {tariff:'/files/tarifon-bimui.pdf', sela:'/files/hesder-sela.pdf', nissan:'/files/hesder-nissan-nativ.pdf', seminar:'/files/hesder-seminar-hakibbutzim.pdf'};
const FILETITLE = {sela:'הסדר הבימוי החתום עם סל״ה', nissan:'הסדר הבימוי החתום עם ניסן נתיב', seminar:'הסדר הבימוי החתום עם סמינר הקיבוצים'};
const pdfBtn = (href,label='הורדת PDF') => `<a class="dl ok" href="${href}" target="_blank" rel="noopener" download>${label}</a>`;
const fileCard = (href,title) => `<a class="filecard" href="${href}" target="_blank" rel="noopener" download><span><b>${title}</b><small>קובץ PDF, ההסדר החתום</small></span><span class="fc-dl">הורדה</span></a>`;
PAGES.agreements = () => `${pageHead('agreements','הסדרים ותנאי עבודה','תעריפונים, הסכמים ומידע על זכויות: הרף המקצועי שאנחנו מבקשים לקבוע יחד.')}
  <section class="blk"><div class="wrap">
    <div class="blk-head"><h2>תעריפון בימוי</h2></div>
    <p class="measure">תעריפון הבימוי הוא תעריפון מחירי המינימום המומלצים של בת״י, איגוד הבמאיות והבמאים בישראל, שהפך לאת״י. התעריפון עובר בימים אלו עדכון מתמשך דרך ההסדרים שאנחנו חותמים עם המוסדות: בבתי ספר למשחק שחתמו על הסדר בימוי מורשה את״י חלים תנאי ההסדר, ובבתי ספר שטרם הושג עמם הסדר יש לעבוד לפי התעריפון.</p>
    <div class="docs"><div class="doc"><span><b>תעריפון בימוי</b><small>מחירי מינימום מומלצים, לא כולל מע״מ ונסיעות: בתי ספר למשחק, פרינג׳, תיאטרון ילדים, הפקות פרטיות, תיאטרון רפרטוארי, תיאטרון קהילתי ופסטיבלים.</small></span><span class="st"></span><div class="acts">${pdfBtn(FILES.tariff)}</div></div></div>
    <p class="measure" style="margin-top:22px">תעריפונים לתחומים נוספים יעלו לאתר בהמשך. עד אז ניתן לפנות לאיגוד בכתובת ${MAIL}, ואנחנו נקשר אתכם.ן לחבר.ת ועד רלוונטי.ת.</p>
  </div></section>
  <section class="blk"><div class="wrap">
    <div class="blk-head"><h2>הסדר בימוי מורשה את״י</h2></div>
    <p class="measure">ההסדר המורשה מייצר סטנדרט מקצועי ברור לעבודת הבימוי בבתי הספר למשחק, והוא חל על הפקות המוסד לצד ההסכם האישי של הבמאי.ת. במקרה של סתירה, חלים התנאים המיטיבים עם הבמאי.ת. עיקרי ההסדר:</p>
    <ul class="measure hes-points">
      <li><b>תמורה מדורגת לפי ותק,</b> בתוספת מע״מ: 14,000 ₪ לבמאי.ת בתחילת דרכו.ה (עד 4 הפקות מול קהל קונה כרטיס), 17,000 ₪ לבמאי.ת מבוסס.ת (מעל 4 הפקות) ו-20,000 ₪ לבמאי.ת מאסטר.ית (מעל 10 הפקות). התשלום בשלושה תשלומים שווים, וחזרות ריענון וחילוף בתשלום נוסף.</li>
      <li><b>נאותות הפקה:</b> מסגרת תקציב ידועה מראש, לוח זמנים מפורט שמוסכם לפני תחילת החזרות, חדר חזרות מותאם, וללא חזרות בסופי שבוע ובחגים, למעט חריגים מוגדרים.</li>
      <li><b>זכויות יוצרים:</b> הבמאי.ת בעל.ת הזכויות בבימוי. המוסד מקבל רישיון להעלאת ההצגה לשנתיים, ושם הבמאי.ת מופיע בכל פרסום.</li>
      <li><b>שיקול דעת אמנותי:</b> המוסד לא יצרף במאים.ות נוספים.ות ללא הסכמת הבמאי.ת, ושינויים בבימוי נעשים בהסכמה ובתיאום.</li>
      <li><b>ביטולים ושינויים:</b> הפסקת עבודה מסיבות שאינן תלויות בבמאי.ת מזכה בתשלום יחסי או מלא, לפי השלב, ודחיית בכורה מעבר ל-14 יום מתואמת מחדש.</li>
      <li><b>תוקף:</b> שנתיים מיום החתימה, עם חידוש שנתי אוטומטי אלא אם אחד הצדדים ביקש לעדכן.</li>
    </ul>
    <div class="docs" style="margin-top:30px">
      <div class="doc"><span><b>סל״ה, הסטודיו למשחק מיסודו של יורם לוינשטיין</b><small>המוסד הראשון שחתם, בספטמבר 2026. שכר הבימוי בהפקות שנה ג׳ עולה ב-40% עד 100%, בהתאם לוותק. דרגת המאסטר.ית מיושמת החל משנת הלימודים 2027-2028.</small></span><span class="st signed">נחתם</span><div class="acts"><a class="dl ok" href="#n-sela">לפרטים</a>${pdfBtn(FILES.sela)}</div></div>
      <div class="doc"><span><b>ניסן נתיב, ירושלים-אל קודס ותל אביב-יאפא</b><small>המוסד השני שחתם, באוקטובר 2026. דרגת המאסטר.ית מיושמת החל משנת הלימודים 2028-2029.</small></span><span class="st signed">נחתם</span><div class="acts"><a class="dl ok" href="#n-nissan-nativ">לפרטים</a>${pdfBtn(FILES.nissan)}</div></div>
      <div class="doc"><span><b>מכללת סמינר הקיבוצים</b><small>המוסד השלישי שחתם, בנובמבר 2026, והראשון שיצא איתנו לדרך.</small></span><span class="st signed">נחתם</span><div class="acts"><a class="dl ok" href="#n-seminar">לפרטים</a>${pdfBtn(FILES.seminar)}</div></div>
    </div>
    <p class="measure" style="margin-top:22px">בבתי ספר למשחק שטרם נחתם עמם הסדר, יש לעבוד לפי תעריפון הבימוי, סעיף 1.</p>
  </div></section>
  <section class="blk"><div class="wrap measure">
    <div class="blk-head"><h2>שאלה על זכויות או על חוזה?</h2></div>
    <p>כל מקרה שונה, ולכן אין כאן תשובות כלליות. חברות וחברי האיגוד מקבלים ייעוץ משפטי אישי ללא תשלום נוסף: מעבר על חוזים והסכמים, סיוע בדילמות משפטיות וליווי בסכסוכי עבודה.</p>
    <p style="margin-top:22px"><a class="join-btn" href="#services">לייעוץ המשפטי</a></p>
  </div></section>`;

PAGES.news = () => `${pageHead('news','חדשות ועדכונים','מאבקים, הישגים ועדכונים מהשדה.')}
  <section class="blk"><div class="wrap">${newsCard(NEWS[0],true)}<div class="ngrid">${NEWS.slice(1).map(n=>newsCard(n)).join('')}</div></div></section>`;

PAGES.events = () => `${pageHead('events','אירועים','מאסטרקלאסים, סימפוזיונים, הביאנלה ומפגשים של הקהילה המקצועית.')}
  <section class="blk"><div class="wrap">
    <div class="blk-head"><h2>אירועים קרובים</h2></div>
    ${upcoming.length?`<div class="ev-list">${upcoming.map(evRow).join('')}</div>`:`<p class="empty">אירועים חדשים יפורסמו כאן ובניוזלטר.</p>`}
  </div></section>
  <section class="blk"><div class="wrap">
    <div class="blk-head"><h2>ארכיון</h2></div>
    ${archHTML(past)}
  </div></section>`;

PAGES.calls = () => `${pageHead('calls','קולות קוראים','הזדמנויות מקצועיות ליוצרות וליוצרים: קולות קוראים של האיגוד, של קרנות, פסטיבלים ומוסדות.')}
  <section class="blk"><div class="wrap">
    <div class="blk-head"><h2>פתוחים להגשה</h2></div>
    ${openCalls.length?openCalls.map(callHTML).join(''):`<p class="empty">כרגע אין קולות קוראים פתוחים.</p>`}
  </div></section>
  ${closedCalls.length?`<section class="blk"><div class="wrap"><div class="blk-head"><h2>ההגשה הסתיימה</h2></div>${closedCalls.map(callHTML).join('')}</div></section>`:''}
  <section class="blk"><div class="wrap"><p class="measure">קולות קוראים חדשים מתפרסמים כאן, בקבוצת העדכונים בוואטסאפ ובניוזלטר החודשי. <a href="#newsletter">לארכיון הניוזלטרים</a></p></div></section>`;

const NLC = ['--yellow','--pink','--blue','--green','--red','--wine'];
const nlForm = id => `<div class="nlbox"><form class="nl-sign" novalidate><div class="field" style="flex:1;min-width:240px"><label for="nl-${id}">כתובת מייל</label><input type="email" id="nl-${id}" dir="ltr" autocomplete="email"><div class="err"></div></div><div aria-hidden="true" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap"><input type="text" name="hp" tabindex="-1" autocomplete="off" value=""></div><button class="join-btn" type="submit">הרשמה</button></form><p class="gal-note" role="status">פעם בחודש. אפשר להסיר את ההרשמה בכל עת, בקישור שבתחתית כל גיליון.</p></div>`;
PAGES.newsletter = () => `${pageHead('newsletter','ניוזלטר','העדכון החודשי של את״י: מאבקים, הישגים, אירועים וקולות קוראים.')}
  <section class="nl-top"><div class="wrap cols"><div><h2 style="font-size:clamp(28px,3vw,40px)">הרשמה לניוזלטר</h2><p style="margin:8px 0 0">פעם בחודש, ישר למייל.</p></div>${nlForm('a')}</div></section>
  <section class="blk"><div class="wrap">
    <div class="blk-head"><h2>כל הגיליונות</h2></div>
    <p class="measure" style="margin-bottom:30px">מהגיליון העדכני ואחורה. כל גיליון נפתח בחלון חדש.</p>
    <div class="nl-grid">${NEWSLETTERS.map((x,i)=>{ const c=NLC[i%NLC.length], t=['--blue','--green','--wine'].includes(c)?'w':'k';
      return `<a class="nl${i===0?' nl-latest':''}${x.month?'':' nl-missing'}" href="${x.url}" target="_blank" rel="noopener" style="--c:var(${c});--tc:${tc(t)}" aria-label="ניוזלטר ${x.month||'חודש לעדכון'} ${x.year}"><span class="shape grainy"></span><span class="no">${x.month||'חודש'}</span><span class="mo">${i===0?'<small>הגיליון האחרון</small>':''}<span class="yr">${x.year||'שנה'}</span></span></a>`; }).join('')}</div>
  </div></section>
  <section class="blk"><div class="wrap cols">
    <div><h2 style="font-size:clamp(34px,4.4vw,60px)">הרשמה לניוזלטר</h2><p style="margin-top:14px">פעם בחודש, ישר למייל.</p></div>
    ${nlForm('b')}
  </div></section>`;
function bindNl(){
  document.querySelectorAll('.nl-sign').forEach(f=>f.addEventListener('submit',e=>{ e.preventDefault();
    const m=f.querySelector('input[type=email]').value.trim(), err=f.querySelector('.err'), btn=f.querySelector('button');
    if(f.querySelector('input[name=hp]').value) return;
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)){ err.textContent='כתבו כתובת מייל תקינה, למשל name@mail.com.'; return; }
    err.textContent=''; btn.disabled=true; btn.textContent='שולח…';
    const safe=m.replace(/[<>&]/g,''), box=f.closest('.nlbox');
    const fail=msg=>{ btn.disabled=false; btn.textContent='הרשמה'; err.innerHTML=msg; };
    const cb='mc_cb_'+Date.now(), s=document.createElement('script');
    const t=setTimeout(()=>{ cleanup(); fail('ההרשמה לא הושלמה. נסו שוב בעוד רגע, או כתבו לנו ל-'+MAIL+'.'); },12000);
    function cleanup(){ clearTimeout(t); delete window[cb]; s.remove(); }
    window[cb]=r=>{ cleanup();
      if(r && r.result==='success'){ box.innerHTML=`<div class="done" role="status"><h2>כמעט סיימנו</h2><p>שלחנו מייל לאישור ההרשמה אל ${safe}. ההרשמה תושלם אחרי לחיצה על הקישור שבו.</p></div>`; return; }
      const msg=String((r&&r.msg)||'');
      if(/already subscribed|is already/i.test(msg)){ box.innerHTML=`<div class="done" role="status"><h2>הכתובת כבר רשומה</h2><p>${safe} כבר נמצאת ברשימת התפוצה, והגיליון הבא יגיע אליה.</p></div>`; return; }
      if(/too many/i.test(msg)){ fail('נשלחו כמה ניסיונות הרשמה מהכתובת הזו. נסו שוב מאוחר יותר.'); return; }
      fail('לא הצלחנו לרשום את הכתובת. בדקו שהיא נכונה, או כתבו לנו ל-'+MAIL+'.'); };
    const q=new URLSearchParams({u:MAILCHIMP.u,id:MAILCHIMP.id,f_id:MAILCHIMP.f_id,EMAIL:m,c:cb}); q.set('b_'+MAILCHIMP.u+'_'+MAILCHIMP.id,'');
    s.src=MAILCHIMP.base+'/subscribe/post-json?'+q.toString(); s.onerror=()=>{ cleanup(); fail('ההרשמה לא הושלמה. נסו שוב בעוד רגע, או כתבו לנו ל-'+MAIL+'.'); };
    document.body.appendChild(s);
  }));
}

PAGES.join = () => `${pageHead('join','הצטרפות','יוצר או יוצרת אינם צריכים לעמוד לבד מול מוסדות, מעסיקים ומערכות ציבוריות.')}
  <section class="blk"><div class="wrap cols">
    <div class="why">
      <h2 style="font-size:clamp(34px,4.4vw,60px)">למה להצטרף${DRAFT}</h2>
      <div><h3>כוח משותף</h3><p>ככל שיותר יוצרות ויוצרים יצטרפו, כך נוכל לייצג את הקהילה בצורה חזקה, מגוונת ומשפיעה יותר מול מוסדות, ועדות וקובעי מדיניות.</p></div>
      <div><h3><a href="#services">שירותים</a></h3><p>ייעוץ משפטי ללא תשלום נוסף, ייעוץ מקצועי וליווי אמנותי מחברות וחברי הוועד, סדנאות, ימי עיון ומפגשי הכשרה.</p></div>
      <div><h3>קהילה</h3><p>מפגשים, מאסטרקלאסים, ימי עיון ושיתופי פעולה בין תחומים ודורות.</p></div>
      <div><h3>דמי חבר</h3><p>65 ש״ח לחודש. קיימות הנחות לחברות וחברים באיגוד נוסף ולחברות וחברים ותיקים. <a href="#faq">שאלות נפוצות על חברות ותשלומים</a></p></div>
    </div>
    <div id="joinbox"><div class="steps-box"><h3>איך מצטרפים${DRAFT}</h3><ol class="steps"><li><b>ממלאים את הטופס</b> כאן, בכמה דקות.</li><li><b>מזכירות האיגוד חוזרת אליכם.ן</b> תוך כמה ימי עבודה, במייל או בטלפון.</li><li><b>משלימים את ההצטרפות</b> ואת הסדרת דמי החבר. ההצטרפות לא מסתיימת באתר עצמו.</li></ol></div>
      <form class="form" id="jform" name="join" method="POST" action="/join/" data-netlify="true" netlify-honeypot="bot-field" novalidate>
        <input type="hidden" name="form-name" value="join"><input type="hidden" name="fields" id="f-fields"><p hidden><label>לא למלא: <input name="bot-field"></label></p>
        <div class="field"><label for="f-name">שם מלא</label><input type="text" id="f-name" name="name" autocomplete="name"><div class="err" id="e-name"></div></div>
        <div class="field"><label for="f-mail">מייל</label><input type="email" id="f-mail" name="email" autocomplete="email" dir="ltr"><div class="err" id="e-mail"></div></div>
        <div class="field"><label for="f-tel">טלפון (לא חובה)</label><input type="text" id="f-tel" name="phone" autocomplete="tel" inputmode="tel" dir="ltr"></div>
        <fieldset class="field"><legend>תחום היצירה שלך</legend><div class="checks">
          ${['בימוי','מחזאות','דרמטורגיה','עיצוב תפאורה','עיצוב תלבושות','עיצוב תאורה','מוזיקה ועיצוב פסקול','כוריאוגרפיה','אחר'].map(t=>`<label><input type="checkbox" name="d" value="${t}">${t}</label>`).join('')}
        </div><div class="err" id="e-d"></div></fieldset>
        <div class="field"><label for="f-url">קישור לעבודות או לאתר (לא חובה)</label><input type="url" id="f-url" name="links" dir="ltr" placeholder="https://"></div>
        <div class="field"><label for="f-msg">ספרו לנו בכמה מילים על העשייה שלכם.ן (לא חובה)</label><textarea id="f-msg" name="about"></textarea></div>
        <label class="consent"><input type="checkbox" id="f-ok" name="consent" value="מאשר.ת יצירת קשר">אני מאשר.ת לאת״י ליצור איתי קשר בנוגע להצטרפות ולפעילות האיגוד.</label><div class="err" id="e-ok"></div>
        <div><button class="join-btn" type="submit">שליחת בקשת הצטרפות</button></div>
        <p class="gal-note" id="j-status" role="status">הפרטים נשלחים למזכירות האיגוד בלבד, ומשמשים רק לטיפול בבקשת ההצטרפות.</p>
      </form>
    </div>
  </div></section>`;

/* ---------- hero grid ---------- */
const DECO = ['--yellow','--pink','--blue','--green','--wine','--red'];
let heroTimer=null, heroIO=null;
function buildHero(){
  const g = $('#hgrid'); if(!g) return;
  g.querySelectorAll('.cell:not(.headline)').forEach(n=>n.remove());
  const cols = getComputedStyle(g).gridTemplateColumns.split(' ').length;
  const rows = cols>=8 ? 4 : 8;
  const headCells = cols>=8 ? 15 : 8;
  const free = cols*rows - headCells;
  const navs = HTILES;
  const slots = Array(free).fill('d');
  const navPos = cols>=8 ? [0,4,8,9,11,13,16] : [0,2,5,7,9,12,14];
  navPos.forEach((p,i)=>{ if(navs[i]) slots[p]='n'+i; });
  [cols>=8?7:3, cols>=8?12:10].forEach(p=>{ if(slots[p]==='d') slots[p]='lg'; });
  let html='';
  slots.forEach((s,i)=>{
    if(s.startsWith('n')){ const n=navs[+s.slice(1)];
      html+=`<a class="cell navtile sq" href="#${n.id}" style="--c:var(${n.c});--tc:${tc(n.t)}"><div class="shape"></div><span class="lbl">${n.short||n.label}</span></a>`;
    } else if(s==='lg'){ html+=`<div class="cell lg bl" aria-hidden="true"><div class="shape"></div><img src="${LOGO}" alt=""></div>`; }
    else html+=`<div class="cell deco ${randType()}" aria-hidden="true" style="--c:var(${pick(DECO)})"><div class="shape"></div></div>`;
  });
  g.insertAdjacentHTML('beforeend',html);
  startHero();
}
const pick = a => a[Math.floor(Math.random()*a.length)];
const randType = () => pick(['sq','sq','ci','ci','bl']);
function tick(){
  const decos=[...document.querySelectorAll('#hgrid .deco')];
  for(let k=0;k<3;k++){ const d=pick(decos); if(!d) return;
    d.classList.remove('sq','ci','bl'); d.classList.add(randType()); d.style.setProperty('--c',`var(${pick(DECO)})`); }
  const lgs=[...document.querySelectorAll('#hgrid .lg')];
  if(lgs.length && Math.random()<.35){ const l=pick(lgs); const on=Math.random()<.5;
    l.classList.toggle('bl',!on); l.classList.toggle('sq',on); l.classList.toggle('on-c',on); l.style.setProperty('--c',`var(${pick(['--yellow','--pink'])})`); }
}
function startHero(){}

/* ---------- router ---------- */
function navHTML(){ return '<a href="#home" style="--c:var(--ink)">בית</a>'+SECTIONS.filter(s=>s.id!=='join').map(s=>`<a href="#${s.id}" style="--c:var(${s.c})">${s.label}</a>`).join(''); }
$('#nav').innerHTML = navHTML(); $('#fnav').innerHTML = navHTML()+'<a href="#join">הצטרפות</a>';
/* content pages: each section's title becomes a full-width bar, as in the designer's events flow */
function barify(){
  main.querySelectorAll(':scope > section.blk').forEach(sec=>{
    const wrap=sec.querySelector(':scope > .wrap'); if(!wrap) return;
    const head=wrap.querySelector(':scope > .blk-head'); let h2=head && head.querySelector('h2');
    if(!h2 && wrap.classList.contains('cols')){ const f=wrap.firstElementChild && wrap.firstElementChild.firstElementChild; if(f && f.tagName==='H2') h2=f; }
    if(!h2) return;
    const more = head && head.querySelector('.more');
    const bar=document.createElement('div'); bar.className='evbar';
    bar.innerHTML=`<div class="wrap"><h2>${h2.innerHTML}</h2></div>`;
    if(more) bar.firstElementChild.appendChild(more);
    const prev=sec.previousElementSibling;
    (prev && prev.matches('figure.group-fig') ? prev : sec).before(bar);
    if(head) head.remove();
    else { const col=h2.parentElement; h2.remove(); if(!col.children.length && !col.textContent.trim()){ col.remove(); wrap.classList.remove('cols'); } }
  });
}

/* ==========================================================
   סיכום שנה 2026 ותוכנית 2027: עמוד גלילה מיוחד (/news/summary-2026/)
   התוכן נמצא ב-YEAR26 ב-content.js
   ========================================================== */
const yrShapes = (n, seed) => { const C=['--c-red','--c-blue','--c-olive','--c-brown','--c-mag','--c-sky','--c-forest'], K=['c','s','t','c','s'];
  let r=seed; const rnd=()=>{ r=(r*9301+49297)%233280; return r/233280; };
  return Array.from({length:n},(_,i)=>{ const k=K[i%K.length], sz=18+Math.round(rnd()*46);
    return `<i class="ysh ysh-${k}" style="--x:${Math.round(rnd()<.5?rnd()*14:84+rnd()*12)}%;--y:${Math.round(4+rnd()*86)}%;--s:${sz}px;--c:var(${C[i%C.length]});--v:${(rnd()*2-1).toFixed(2)};--r:${Math.round(rnd()*360)}deg"></i>`; }).join(''); };
const yrNum = (v, lab, opt={}) => `<div class="ynum ${opt.cls||''}"><b class="ycount" data-to="${v}"${opt.dir?` dir="${opt.dir}"`:''}>${v}</b><span>${lab}</span></div>`;
const yrHead = (k, t, s) => `<header class="yhd yrv"><span class="ykick mono">${k}</span><h2>${t}</h2>${s?`<p>${s}</p>`:''}</header>`;

function yearPage(){
  const Y = YEAR26;
  const S = (cls, inner, opt={}) => `<section class="ysl ${cls}"${opt.label?` aria-label="${opt.label}"`:''}>${opt.shapes?`<div class="yshapes" aria-hidden="true">${yrShapes(opt.shapes,opt.seed||3)}</div>`:''}<div class="yin">${inner}</div></section>`;
  const K = t => `<span class="ykick mono a">${t}</span>`;
  const col = (c,d0=2) => `<div class="ycol"><span class="yyear mono a" style="--d:${d0}">${c.y}</span>${c.items.map(([h,p],i)=>`<div class="yrow a" style="--d:${d0+1+i}"><h3>${h}</h3>${p?`<p>${p}</p>`:''}</div>`).join('')}</div>`;
  const slides = [
    S('y-ink yhero', `${K(Y.hero.kicker)}<h1 class="ybig" aria-label="2026">${'2026'.split('').map((c,i)=>`<span class="a a-drop" style="--d:${i}">${c}</span>`).join('')}</h1><p class="ysub a" style="--d:5">${Y.hero.title}</p><p class="ymeta mono a" style="--d:6">${Y.hero.meta}</p>`, {shapes:24, seed:7}),
    S('y-paper yname', `<div class="ysplit"><div>${K(Y.name.kicker)}<h2 class="yname-h"><span class="yold a">בת״י</span><span class="ynew a a-scale" style="--d:3">את״י</span></h2>${Y.name.dates.map(([d,t],i)=>`<div class="ydate a" style="--d:${5+i*2}"><b class="mono" dir="ltr">${d}</b><span>${t}</span></div>`).join('')}<p class="yshift a" style="--d:9">מאיגוד בלעדי <s>לבמאים.ות</s><br>לאיגוד של <em>מקצועות היצירה בתיאטרון</em></p></div><div class="yname-img a a-spin" style="--d:2"><img src="${IMG.yr_grid}" alt="קיר של לוגואים צבעוניים של את״י"></div></div>`),
    S('y-blue ycenter', `${K(Y.members.kicker)}<b class="yhuge mono ycount a a-scale" data-to="${Y.members.nums[0][0]}">${Y.members.nums[0][0]}</b><p class="ycap a" style="--d:3">${Y.members.nums[0][1]}</p>`, {shapes:10, seed:11}),
    S('y-sky', `<h2 class="a">${Y.members.title}</h2><div class="ynums">${Y.members.nums.slice(1).map((n,i)=>`<div class="ynum a" style="--d:${2+i*2}"><b class="ycount mono" data-to="${n[0]}" dir="ltr">${n[0]}</b><span>${n[1]}</span></div>`).join('')}</div><p class="ynote a" style="--d:7">${Y.members.note}</p>`),
    S('y-rose ycenter', `${K(Y.coalition.kicker)}<h2 class="a">${Y.coalition.title}</h2><div class="ymorph a" style="--d:2"><span class="m-from mono" dir="ltr">0.15%</span><span class="m-to mono" dir="ltr">1%</span></div><p class="ycap a" style="--d:4">הדרישה המרכזית: מ-0.15% ל-1% מתקציב המדינה לתרבות.</p>`),
    S('y-rose2', `${K('הדרישות')}<p class="ylead a">${Y.coalition.lead}</p><ol class="ydemands">${Y.coalition.demands.map((d,i)=>`<li class="a a-side" style="--d:${2+i}">${d}</li>`).join('')}</ol>`),
    S('y-red', `${K('ההישגים')}<div class="ywins">${Y.coalition.wins.map((w,i)=>`<p class="a" style="--d:${1+i*2}">${w}</p>`).join('')}</div>`, {shapes:8, seed:19}),
    S('y-forest', `${K(Y.agreements.kicker)}<h2 class="a">${Y.agreements.title}</h2><div class="ycards">${Y.agreements.signed.map(([m,n,h],i)=>`<a class="ycard a a-flip" style="--d:${3+i*2}" href="${h}"><span class="mono">${m}</span><b>${n}</b><small>הסדר חתום</small></a>`).join('')}</div>`),
    S('y-olive ycenter', `<b class="yhuge mono a a-scale" dir="ltr">40%–100%</b><p class="ycap a" style="--d:3">${Y.agreements.raise}</p><p class="ymeta a" style="--d:4">${Y.agreements.covers}</p>`, {shapes:9, seed:23}),
    S('y-sky ycenter', `${K('בדרך')}<h2 class="a">${Y.agreements.next}</h2><p class="ycap a" style="--d:3">משא ומתן בשלבים מתקדמים.</p><p class="ymeta a" style="--d:5">${Y.agreements.parallel}</p><a class="obtn a" style="--d:6" href="#agreements">להסדרים ותנאי עבודה</a>`),
    S('y-paper', `${K(Y.admin.kicker)}<h2 class="a">${Y.admin.title}</h2><div class="ytiles">${Y.admin.items.map(([h,p],i)=>`<div class="ytile a a-up" style="--d:${3+i};--c:var(${['--c-forest','--c-blue','--c-brown','--c-olive'][i%4]})"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`),
    S('y-ink', `${K(Y.model.kicker)}<h2 class="a">${Y.model.title}</h2><div class="yprof">${Y.model.profs.map(([h,p,c],i)=>`<div class="a a-up" style="--d:${3+i*2};--c:var(${c})"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`, {shapes:8, seed:5}),
    S('y-ink2', `<h2 class="a">איך אנחנו עובדים?</h2><ol class="ysteps">${Y.model.steps.map((s,i)=>`<li class="a a-up" style="--d:${2+i*2}"><span class="mono">0${i+1}</span>${s}</li>`).join('')}</ol><p class="ynote2 a" style="--d:11">${Y.model.playwrights}</p>`),
    S('y-paper', `${K(Y.rights.kicker)}<h2 class="a">${Y.rights.title}</h2><div class="ytwo">${col(Y.rights.a)}${col(Y.rights.b,4)}</div>`),
    S('y-brown', `<div class="ysplit"><div>${K(Y.enrich.kicker)}<h2 class="a">${Y.enrich.title}</h2><ul class="ylist">${Y.enrich.items.map((x,i)=>`<li class="a" style="--d:${3+i}">${x}</li>`).join('')}</ul></div><div class="yposters">${Y.enrich.posters.map((p,i)=>`<img class="a a-deal" src="${IMG[p]}" alt="" style="--i:${i};--d:${2+i*2}">`).join('')}</div></div>`),
    S('y-olive', `${K(Y.community.kicker)}<h2 class="a">${Y.community.title}</h2><div class="ytwo">${col(Y.community.a)}${col(Y.community.b,5)}</div>`),
    S('y-paper', `${K(Y.next.kicker)}<h2 class="a">${Y.next.title}</h2><div class="ytiles">${Y.next.items.map(([h,p],i)=>`<div class="ytile yline a a-up" style="--d:${3+i}"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`),
    S('y-black', `<div class="ysplit"><div>${K(Y.biennale.kicker)}<h2 class="a">${Y.biennale.title}</h2><div class="ynums ynums-col">${Y.biennale.nums.map((n,i)=>`<div class="ynum a" style="--d:${3+i*2}"><b class="ycount mono" data-to="${n[0]}"${n[2]?` dir="${n[2]}"`:''}>${n[0]}</b><span>${n[1]}</span></div>`).join('')}</div><a class="join-btn a" style="--d:9" href="#n-call-biennale">לפרטים ולכרטיסים</a></div><a class="ybien-img a a-spin" style="--d:2" href="#n-call-biennale"><img src="${IMG.biennale}" alt="כרזת הביאנלה הראשונה לעיצוב בתיאטרון"></a></div>`),
    S('y-paper', `${K('2027')}<h2 class="a">הוועד המנהל והמנכ״לית</h2><div class="yfaces">${BOARD.filter(b=>b.g!=='adv').map((b,i)=>`<a class="yface a a-pop" href="#board" style="--d:${2+i*.6};--c:var(${b.c})"><img src="${IMG['p_'+b.id]}" alt=""><b>${b.n}</b><small>${b.r}</small></a>`).join('')}</div>${BOARD.filter(b=>b.g==='adv').map(b=>`<a class="yadv a" style="--d:9" href="#board"><img src="${IMG['p_'+b.id]}" alt=""><span><small>יועץ לסקטור המוזיקאים, אינו חבר הוועד</small><b>${b.n}</b></span></a>`).join('')}`),
    S('y-ink yend ycenter', `${K('2027')}<p class="yend-he a">נמשיך לבנות את האיגוד.<br>אנחנו יחד בזה.</p><p class="yend-ar a" style="--d:3" lang="ar" dir="rtl">سنواصل بناء النقابة.<br>نحن معًا في هذا المسعى.</p><div class="yend-cta a" style="--d:5"><a class="join-btn" href="#join">להצטרפות לאת״י</a><a class="ghost" href="#news">למה קורה באיגוד</a></div>`, {shapes:16, seed:31})
  ];
  return `<article class="yr26" id="yr26" aria-label="סיכום שנה 2026">
  <div class="ybar" aria-hidden="true">${slides.map(()=>'<i></i>').join('')}</div>
  <a class="yclose" href="#news" aria-label="סגירה וחזרה למה קורה באיגוד">✕</a>
  <div class="ynav" aria-hidden="true"><button class="yprev" type="button" tabindex="-1">↑</button><button class="ynext" type="button" tabindex="-1">↓</button></div>
  ${slides.join('\n')}
</article>`;
}

let yrCleanup = null;
function initYear(){
  if(yrCleanup) yrCleanup();
  const root = document.getElementById('yr26'); if(!root) return;
  document.documentElement.classList.add('ysnap'); document.body.classList.add('yr-mode');
  const still = reduceMotion; root.classList.toggle('ystill', still);
  const sl=[...root.querySelectorAll('.ysl')], bars=[...root.querySelectorAll('.ybar i')];
  const counted=new WeakSet();
  const count = el => { if(counted.has(el)) return; counted.add(el);
    const raw=el.dataset.to, m=raw.match(/^([^\d]*)([\d.,]+)(.*)$/); if(!m||still) return;
    const end=parseFloat(m[2].replace(/,/g,'')), dec=(m[2].split('.')[1]||'').length, t0=performance.now()+350, dur=1400;
    el.textContent=m[1]+(0).toFixed(dec)+m[3];
    const step=t=>{ const k=Math.max(0,Math.min(1,(t-t0)/dur)), e=1-Math.pow(1-k,3); el.textContent=m[1]+(end*e).toFixed(dec)+m[3]; if(k<1) requestAnimationFrame(step); else el.textContent=raw; };
    requestAnimationFrame(step); };
  let cur=0;
  const setCur = i => { cur=i; bars.forEach((b,j)=>{ b.classList.toggle('ypast',j<i); b.classList.toggle('ynow',j===i); }); };
  const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ const s=e.target, i=sl.indexOf(s); s.classList.add('act'); setCur(i);
      s.querySelectorAll('.ycount').forEach(count); const mo=s.querySelector('.ymorph'); if(mo) setTimeout(()=>mo.classList.add('go'), still?0:1300); } }),{threshold:.55});
  sl.forEach(s=>io.observe(s));
  const goTo = i => { i=Math.max(0,Math.min(sl.length-1,i)); sl[i].scrollIntoView({behavior: still?'auto':'smooth'}); };
  const prev=root.querySelector('.yprev'), next=root.querySelector('.ynext');
  const onPrev=()=>goTo(cur-1), onNext=()=>goTo(cur+1);
  prev.addEventListener('click',onPrev); next.addEventListener('click',onNext);
  if(still) sl.forEach(s=>{ s.classList.add('act'); const mo=s.querySelector('.ymorph'); if(mo) mo.classList.add('go'); });
  yrCleanup = () => { io.disconnect(); document.documentElement.classList.remove('ysnap'); document.body.classList.remove('yr-mode'); yrCleanup=null; };
}

/* ---- animated biennale poster: rotating circles behind the poster text ---- */
const BIEN_RINGS = [
  {c:'240,222,40', o:.55, x:330, y:340, r:[720,600,480,360,240]},
  {c:'214,118,50', o:.4, x:520, y:1300, r:[880,740,600,460,320,180]},
  {c:'236,82,110', o:.36, x:1010, y:950, r:[760,630,500,370,240]}];
function bienPoster(){
  const rings = BIEN_RINGS.map((g,gi)=>`<g class="bg-g">${g.r.map((r,i)=>{ const d=(i%2?-1:1)*(gi%2?-1:1), off=90+i*38, dur=11+i*3+gi*2.5;
    return `<circle cx="${g.x}" cy="${g.y}" r="${r}" fill="rgba(${g.c},${g.o})" style="transform-origin:${g.x+off}px ${g.y+off*.4}px;animation-duration:${dur}s;animation-direction:${d>0?'normal':'reverse'}"/>`; }).join('')}</g>`).join('');
  return `<div class="bpost" role="img" aria-label="כרזת הביאנלה הראשונה לעיצוב בתיאטרון, 14 בינואר 2027"><svg viewBox="0 0 1280 1600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1280" height="1600" fill="#F6F1E6"/>${rings}</svg><img src="/img/bien_overlay.webp" alt=""><div class="btk" aria-hidden="true"><i></i></div></div>`;
}
function animateBien(root){
  (root||document).querySelectorAll('main img[src$="/img/biennale.jpg"]').forEach(img=>{
    if(img.closest('.evgal,.poster-btn,dialog,.bpost')) return;
    const t=document.createElement('div'); t.innerHTML=bienPoster(); img.replaceWith(t.firstChild); });
}

/* ---- real-path routing (SEO): '#key' links are rewritten to clean paths ---- */
let PAGEDESC='';
const SITE='https://atiunion.org.il';
function pathFor(key){
  key=String(key||'').replace(/^#/,'');
  if(!key||key==='home') return '/';
  if(key==='main') return null;
  if(typeof ABOUT_SECS!=='undefined' && ABOUT_SECS.some(a=>a[0]===key)) return '/about/#'+key;
  if(key.startsWith('n-')) return '/news/'+key.slice(2)+'/';
  if(key.startsWith('m-')) return '/members/'+key.slice(2)+'/';
  if(key==='news') return '/news/';
  return '/'+key+'/';
}
function keyFromPath(){
  const p=decodeURIComponent(location.pathname).replace(/index\.html$/,'').replace(/^\/+|\/+$/g,'');
  if(!p) return 'home';
  const seg=p.split('/');
  if(seg[0]==='news' && seg[1]) return 'n-'+seg[1];
  if(seg[0]==='members' && seg[1]) return 'm-'+seg[1];
  return seg[0];
}
function fixLinks(root){
  (root||document).querySelectorAll('a[href^="#"]').forEach(a=>{
    if(a.closest('.subnav')||a.id==='skip') return;
    const h=a.getAttribute('href'); if(h==='#'||h==='#main') return;
    const p=pathFor(h); if(p) a.setAttribute('href',p);
  });
}
function go(target,replace){
  const p = target.startsWith('#') ? pathFor(target) : target;
  if(!p) return;
  if(p===location.pathname+location.hash) { render(); return; }
  history[replace?'replaceState':'pushState'](null,'',p); render();
}
new MutationObserver(ms=>{ for(const m of ms){ if(m.type==='attributes'){ const a=m.target; if(a.tagName==='A'&&/^#./.test(a.getAttribute('href')||'')) fixLinks(a.parentNode||document);} else m.addedNodes.forEach(n=>{ if(n.nodeType===1){ if(n.matches('a[href^="#"]')) fixLinks(n.parentNode); else fixLinks(n); if(typeof animateBien==='function' && (n.matches('img[src$="/img/biennale.jpg"]')||n.querySelector('img[src$="/img/biennale.jpg"]'))) animateBien(n.parentNode||document);} }); } })
  .observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
  const a=e.target.closest('a[href]'); if(!a||a.target==='_blank'||a.hasAttribute('download')) return;
  if(a.closest('.subnav')||a.id==='skip') return;
  if(a.matches('.comp .lab')) return; /* handled by the shuffle animation */
  const u=new URL(a.href,location.href); if(u.origin!==location.origin) return;
  if(/\.(pdf|png|jpe?g|zip)$/i.test(u.pathname)) return;
  e.preventDefault(); history.pushState(null,'',u.pathname+u.hash); render();
},true);
window.addEventListener('popstate',render);
function setMeta(title,desc,path){
  const set=(sel,attr,val,make)=>{ let el=document.head.querySelector(sel); if(!el){ el=document.createElement(make[0]); Object.entries(make[1]).forEach(([k,v])=>el.setAttribute(k,v)); document.head.appendChild(el);} el.setAttribute(attr,val); };
  const url=SITE+path;
  set('meta[name="description"]','content',desc,['meta',{name:'description'}]);
  set('link[rel="canonical"]','href',url,['link',{rel:'canonical'}]);
  set('meta[property="og:title"]','content',title,['meta',{property:'og:title'}]);
  set('meta[property="og:description"]','content',desc,['meta',{property:'og:description'}]);
  set('meta[property="og:url"]','content',url,['meta',{property:'og:url'}]);
}
const plainTxt = h => String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const clip = (t,n=155) => t.length>n ? t.slice(0,t.lastIndexOf(' ',n-1)>60?t.lastIndexOf(' ',n-1):n-1)+'…' : t;
const HOME_DESC='את״י, איגוד אמני ואמניות התיאטרון בישראל (לשעבר בת״י, איגוד הבמאיות והבמאים): האיגוד המקצועי של יוצרות ויוצרי התיאטרון. בימוי, מחזאות, דרמטורגיה, עיצוב, כוריאוגרפיה ומוזיקה.';
function render(){
  if(location.pathname==='/'||/index\.html$/.test(location.pathname)){ const h=location.hash.slice(1); if(h && h!=='main'){ const p=pathFor(h); if(p && p!=='/'){ history.replaceState(null,'',p); } } }
  let key = keyFromPath();
  if(key==='about' && location.hash.length>1 && ABOUT_SECS.some(a=>a[0]===location.hash.slice(1))) key=location.hash.slice(1);
  PAGEDESC='';
  let html, active=key, title='', anchor='';
  if(key.startsWith('m-') && BYSLUG[key.slice(2)]){ const m=BYSLUG[key.slice(2)]; html=memberPage(m); active='members'; title=m.name; }
  else if(key.startsWith('n-') && ITEMSBY[key.slice(2)]){ const n=ITEMSBY[key.slice(2)]; html=n.special==='year'?yearPage():itemPage(n); active='news'; title=n.title; }
  else if(key in FEEDK){ feedFilter=FEEDK[key]; html=feedPage(); active='news'; const fh=FEEDHEAD[feedFilter]; const lab={calls:'קולות קוראים',policy:'מדיניות תרבות',arrangements:'הסדרים ותנאי עבודה',union:'עדכוני האיגוד'}[feedFilter]; title = lab ? lab+' | מה קורה באיגוד' : fh[0]; PAGEDESC=fh[1]; }
  else if(ABOUT_SECS.some(a=>a[0]===key)){ html=PAGES.about(); active='about'; title='האיגוד'; anchor=key; }
  else if(PAGES[key]){ html=PAGES[key](); title = key==='home' ? '' : (SEC[key]?.label||''); }
  else { key='home'; html=PAGES.home(); }
  clearInterval(heroTimer); heroIO&&heroIO.disconnect();
  main.innerHTML = html;
  main.classList.toggle('is-home', key==='home');
  document.body.classList.toggle('home', key==='home');
  if(key!=='home') barify();
  document.title = (title?title+' | ':'')+'את״י, איגוד אמני ואמניות התיאטרון בישראל';
  { const it = key.startsWith('n-') ? ITEMSBY[key.slice(2)] : null; const m = key.startsWith('m-') ? BYSLUG[key.slice(2)] : null;
    let d = key==='home' ? HOME_DESC : it ? plainTxt(it.lede || (it.body||[]).filter(b=>typeof b==='string').join(' ') || it.title) : m ? (m.name+': '+(m.tags||[]).join(', ')+'. חבר.ת את״י, איגוד אמני ואמניות התיאטרון בישראל.') : plainTxt(PAGEDESC);
    if(!d) d=HOME_DESC; d=clip(d);
    const canon = key==='home' ? '/' : (ABOUT_SECS.some(a=>a[0]===key) ? '/about/' : pathFor(key));
    setMeta(document.title, d, canon); }
  document.querySelectorAll('#nav a').forEach(a=>a.setAttribute('aria-current', (a.getAttribute('href')==='#'+active||a.getAttribute('href')===pathFor(active))?'page':'false'));
  $('#nav').classList.remove('open'); $('.menu-btn').setAttribute('aria-expanded','false');
  if(key==='home'){ homeFilter=''; drawHome(); }
  if(key==='members') drawMembers();
  if(key==='join') bindJoin();
  if(active==='news' && $('#feed')) drawFeed();
  if(document.querySelector('.nl-sign')) bindNl();
  animateBien();
  if(yrCleanup) yrCleanup();
  if(document.getElementById('yr26')) initYear();
  if(active==='about') watchSubnav();
  currentKey = key;
  if(anchor){ const el=document.getElementById(anchor); requestAnimationFrame(()=>el&&el.scrollIntoView()); } else window.scrollTo(0,0);
  watchJoin(); updateFloat();
}
window.addEventListener('hashchange',()=>{ const h=location.hash.slice(1); if(keyFromPath()==='about'&&ABOUT_SECS.some(a=>a[0]===h)) return; if(h&&h!=='main') go('#'+h,true); });
let lastCols=0;
window.addEventListener('resize',()=>{ const g=$('#hgrid'); if(!g) return; const c=getComputedStyle(g).gridTemplateColumns.split(' ').length; if(c!==lastCols){lastCols=c;buildHero();} });

document.addEventListener('click',e=>{
  const ht=e.target.closest('.htag');
  if(ht){ homeFilter=ht.dataset.f; drawHome(); return; }
  const lb=e.target.closest('.comp .lab');
  if(lb && (reduceMotion || e.metaKey || e.ctrlKey || e.shiftKey)){ if(!(e.metaKey||e.ctrlKey||e.shiftKey)){ e.preventDefault(); go(lb.getAttribute('href')); } return; }
  if(lb){ e.preventDefault(); shuffleShapes(); setTimeout(()=>{ go(lb.getAttribute('href')); },420); return; }
  const pb=e.target.closest('.poster-btn');
  if(pb){ const d=$('#dlg'); d.querySelector('img').src=IMG[pb.dataset.poster]; d.querySelector('img').alt=pb.querySelector('img').alt; d.showModal(); return; }
  const fq=e.target.closest('.faq-q');
  if(fq){ const it=fq.closest('.faq-item'); const o=it.classList.toggle('open'); fq.setAttribute('aria-expanded',o); return; }
  const fj=e.target.closest('.faq-jump');
  if(fj){ document.getElementById(fj.dataset.to).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); return; }
  const ft=e.target.closest('.ftag');
  if(ft){ go('#'+(ft.dataset.f||'news')); return; }
  const sn=e.target.closest('.subnav a');
  if(sn){ e.preventDefault(); const el=document.getElementById(sn.dataset.sec); el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); history.replaceState(null,'','/about/#'+sn.dataset.sec); return; }
  const ch=e.target.closest('.chip');
  if(ch){ document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===ch?'true':'false')); drawMembers(); }
});
$('#dlg').addEventListener('click',e=>{ if(e.target.id==='dlg') e.target.close(); });
document.addEventListener('input',e=>{ if(e.target.id==='q') drawMembers(); if(e.target.id==='fq') filterFaq(); });
$('.menu-btn').addEventListener('click',e=>{ const o=$('#nav').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded',o); });
$('#skip').addEventListener('click',e=>{ e.preventDefault(); main.focus(); });

function bindJoin(){
  $('#jform').addEventListener('submit',e=>{
    e.preventDefault();
    const name=$('#f-name').value.trim(), mail=$('#f-mail').value.trim(), ds=[...document.querySelectorAll('input[name=d]:checked')], ok=$('#f-ok').checked;
    $('#e-name').textContent = name?'':'כתבו שם מלא.';
    $('#e-mail').textContent = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)?'':'כתבו כתובת מייל תקינה, למשל name@mail.com.';
    $('#e-d').textContent = ds.length?'':'בחרו לפחות תחום אחד.';
    $('#e-ok').textContent = ok?'':'כדי שנוכל לחזור אליכם.ן, סמנו את האישור.';
    if(name && $('#e-mail').textContent==='' && ds.length && ok){
      const f=$('#jform'); $('#f-fields').value=ds.map(x=>x.value||x.parentElement.textContent.trim()).join(', ');
      const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='שולח…';
      const fd=new FormData(f); fd.delete('d');
      fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(fd).toString()})
      .then(r=>{ if(!r.ok) throw 0; showJoinDone(name,mail); })
      .catch(()=>{ btn.disabled=false; btn.textContent='שליחת בקשת הצטרפות'; $('#j-status').innerHTML='השליחה לא הצליחה. נסו שוב בעוד רגע, או כתבו לנו ל-'+MAIL+'.'; });
    }
  });
}
function showJoinDone(name,mail){ {
      $('#joinbox').innerHTML=`<div class="done" role="status"><h2>בקשת ההצטרפות נשלחה</h2><p>תודה, ${name.replace(/[<>&]/g,'')}.</p><p><b>מה קורה עכשיו:</b> הבקשה מגיעה למזכירות האיגוד, ותוך כמה ימי עבודה נחזור אלייך לכתובת ${mail.replace(/[<>&]/g,'')} או בטלפון, כדי להשלים את ההצטרפות ואת הסדרת דמי החבר. אין צורך לעשות דבר נוסף באתר.</p></div>`;
  }
}

$('#searchT').addEventListener('click',()=>{ $('#sdlg').showModal(); $('#sq').focus(); $('#sq').select(); });
$('#sq').addEventListener('input',e=>runSearch(e.target.value));
$('#sdlg .sclose').addEventListener('click',()=>$('#sdlg').close());
$('#sdlg').addEventListener('click',e=>{ if(e.target.id==='sdlg' || e.target.closest('.sr')) $('#sdlg').close(); });

function isDark(){ const r=document.documentElement; return r.dataset.theme ? r.dataset.theme==='dark' : matchMedia('(prefers-color-scheme: dark)').matches; }
function syncTheme(){ const d=isDark(); $('#themeT .tl').textContent = d?'בהיר':'כהה'; $('#themeT').setAttribute('aria-label', d?'מעבר למצב בהיר':'מעבר למצב כהה'); }
function toggleTheme(){ document.documentElement.dataset.theme = isDark()?'light':'dark'; syncTheme(); }
$('#themeT').addEventListener('click',toggleTheme);
document.addEventListener('click',e=>{ if(e.target.closest('.comp .disc')){ toggleTheme(); if(typeof shuffleShapes==='function') shuffleShapes(); } });
syncTheme();

/* scroll: hero tiles move with the scroll, floating join appears once the in-page calls to join are out of view */
let currentKey='', scrollAcc=0, lastY=window.scrollY, joinVis=false;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const joinIO = new IntersectionObserver(es=>{ es.forEach(en=>{ en.target._v=en.isIntersecting; }); joinVis=[...document.querySelectorAll('[data-joinwatch]')].some(el=>el._v); updateFloat(); });
function watchJoin(){ joinIO.disconnect(); joinVis=false; document.querySelectorAll('.headline .join-btn, .intro .join-btn, .join-band, #joinbox').forEach(el=>{ el.dataset.joinwatch='1'; joinIO.observe(el); }); }
function updateFloat(){ $('.float-join').classList.toggle('show', window.scrollY>360 && !joinVis && currentKey!=='join'); }
let subIO=null;
function watchSubnav(){ subIO&&subIO.disconnect(); const links=[...document.querySelectorAll('.subnav a')];
  subIO=new IntersectionObserver(es=>{ es.forEach(en=>{ if(en.isIntersecting) links.forEach(a=>a.classList.toggle('on', a.dataset.sec===en.target.id)); }); },{rootMargin:'-45% 0px -50% 0px'});
  ABOUT_SECS.forEach(([id])=>{ const el=document.getElementById(id); el&&subIO.observe(el); }); }
window.addEventListener('scroll',()=>{ const y=window.scrollY; scrollAcc+=Math.abs(y-lastY); lastY=y;
  if(scrollAcc>60){ scrollAcc=0; if(!reduceMotion && $('#hgrid')) tick(); }
  const comp=document.querySelector('.comp'); if(comp && !reduceMotion) comp.style.setProperty('--s', y);
  updateFloat(); },{passive:true});

/* hovering, focusing or pressing a label sends the small shapes somewhere else for a moment */
function shuffleShapes(){
  if(reduceMotion) return;
  const sh=document.querySelectorAll('.comp .sh');
  sh.forEach(el=>{ el.style.setProperty('--jx',(Math.random()*6-3).toFixed(2)); el.style.setProperty('--jy',(Math.random()*4-2).toFixed(2)); el.style.setProperty('--jr',Math.round(Math.random()*240-120)); });
  clearTimeout(shuffleShapes.t);
  shuffleShapes.t=setTimeout(()=>sh.forEach(el=>{ el.style.setProperty('--jx',0); el.style.setProperty('--jy',0); el.style.setProperty('--jr',0); }),700);
}
document.addEventListener('mouseover',e=>{ const l=e.target.closest('.comp .lab'); if(l && !l.contains(e.relatedTarget)) shuffleShapes(); });
document.addEventListener('focusin',e=>{ if(e.target.closest('.comp .lab')) shuffleShapes(); });
fixLinks(document);
render();
lastCols = $('#hgrid') ? getComputedStyle($('#hgrid')).gridTemplateColumns.split(' ').length : 0;
