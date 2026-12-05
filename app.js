'use strict';

// Interface translations are separate from the bilingual checklist maintained in data/.
const strings = {
  company:['EgyptAir','مصر للطيران'], subtitle:['Cybersecurity Audit Checklist','قائمة تدقيق الأمن السيبراني'],
  intro:['A simulated cybersecurity assessment of EgyptAir, Egypt’s national airline.','تقييم محاكاة للأمن السيبراني لشركة مصر للطيران، الناقل الوطني المصري.'],
  total:['Total items','إجمالي البنود'], pass:['Control in place','الضابط مطبّق'],
  gap:['Gap found','فجوة قائمة'], open:['Open','مفتوح'], progress:['Gap found','فجوة قائمة'], closed:['Control in place','الضابط مطبّق'], audited:['Audited','تم تدقيقه'],
  viewSource:['Open source','فتح المصدر'],
  checklist:['Checklist','قائمة التدقيق'], register:['Gap Register','سجل الفجوات'],
  order:['Highest risk first, then shortest deadline.','الأعلى خطورة أولًا، ثم الأقرب موعدًا.'],
  confirmPassTitle:['Confirm: control in place','تأكيد: الضابط قائم'], confirmGapTitle:['Confirm: gap found','تأكيد: فجوة قائمة'],
  confirmPassAsk:['Are you sure this control is in place?','هل أنت متأكد أن هذا الضابط قائم؟'], confirmGapAsk:['Are you sure this control is lacking?','هل أنت متأكد أن هذا الضابط غير مطبَّق؟'],
  verifyLabel:['What was verified','ما تم التحقق منه'], remedyLabel:['Remedy if the control is lacking','المعالجة عند غياب الضابط'],
  confirmPassYes:['Yes, control in place','نعم، الضابط قائم'], confirmGapYes:['Yes, record the gap','نعم، سجّل الفجوة'], says:['says','يقول'], clarify:['Should I clarify?','هل أوضّح؟'], hideClarify:['Got it','فهمت'], preflight:['Pre-flight check','فحص ما قبل الإقلاع'], passLamp:['Control verified','الضابط مُتحقَّق منه'], gapLamp:['Gap flagged','تم رصد فجوة'], checkLine:['Check','الفحص'], fixLine:['Fix','المعالجة'],
  responsible:['Responsible','المسؤول'], exportPdf:['Export PDF','تصدير PDF'], accountability:['Accountability','المساءلة'],
  reportTitle:['Information Security Audit: Action Plan','تدقيق أمن المعلومات: خطة العمل'], reportFile:['EgyptAir-Action-Plan','خطة-العمل-مصر-للطيران'],
  preparedOn:['Prepared on','تاريخ الإعداد'], preparedBy:['Audit team','فريق التدقيق'], gapsLabel:['Gaps','الفجوات'], deadlineLabel:['Deadline','الموعد'],
  findingsTitle:['Findings and required actions','النتائج والإجراءات المطلوبة'], accountTitle:['Accountability matrix','مصفوفة المساءلة'],
  stakeholderCol:['Stakeholder','الجهة المسؤولة'], itemsCol:['Items','البنود'], reviewedBy:['Reviewed by (CISO)','راجعه (رئيس أمن المعلومات)'], signDate:['Date','التاريخ'],
  reportNote:['Every action is assigned to a responsible stakeholder and linked to a recognized industry standard.','كل إجراء مسند إلى جهة مسؤولة ومرتبط بمعيار صناعي معتمد.'],
  whyRole: ['Why this role', 'لماذا هذا الدور'],
  noGaps:['No active gaps recorded.','لا توجد فجوات نشطة مسجّلة.'],
  empty:['No checklist items to show.','لا توجد بنود لعرضها.'], 
  hide:['Hide completed','إخفاء البنود المكتملة'], doneBtn:['View completed items','عرض البنود المكتملة'], doneTitle:['Completed items','البنود المكتملة'], reopen:['Mark uncompleted','إعادة فتح البند'], pasteStd:['Paste standard procedure','لصق الإجراء القياسي'], noneDone:['Nothing is marked complete yet.','لا توجد بنود مكتملة بعد.'], milky:['Meh, even Milky would understand it','عادي، حتى ميلكي هتفهمها'], details:['Justification','المبرر'],
  example:['Clarification example','مثال توضيحي'], actions:['Action items','الإجراءات المطلوبة'],
  why:['Justification','المبرر'], standard:['Standard & Control','المعيار والضابط'],
  comment:['Comments','التعليقات'], result:['Audit result','نتيجة التدقيق'], goToItem:['Go to item','انتقل إلى البند'],
  gapPlaceholder:['What did the client fail to show?','ما الذي عجز العميل عن إثباته؟'],
  risk:['Risk','الخطورة'], urgency:['Urgency','الأولوية الزمنية'], high:['High','مرتفعة'],
  medium:['Medium','متوسطة'], low:['Low','منخفضة'], immediate:['Immediate','فوري'],
  days:['days','يومًا'], sixPlus:['6+ months','أكثر من 6 أشهر'], title:['Title','العنوان'], domain:['Domain','المجال'], question:['Audit question','سؤال التدقيق'],
  id:['Item ID','معرّف البند'], name:['Standard name and edition','اسم المعيار وإصداره'],
  clause:['Clause / control ID','رقم البند أو الضابط'], excerpt:['Relevant excerpt','المقتطف ذي الصلة'],
  url:['Source URL','رابط المصدر'], type:['Excerpt status','حالة المقتطف'],
  paraphrase:['Paraphrase','إعادة صياغة'],
  source:['Open ICAO source excerpt','فتح مصدر المقتطف من الإيكاو'], publication:['Full publication URL','رابط الإصدار الكامل'], full:['View full publication','عرض الإصدار الكامل'], close:['Close','إغلاق'], save:['Save','حفظ'],
  cancel:['Cancel','إلغاء'], gapText:['Gap description','وصف الفجوة'], follow:['Follow-up action','إجراء المتابعة'],
  loadError:['Could not load the checklist. Refresh to try again.','تعذّر تحميل القائمة. أعد تحميل الصفحة للمحاولة مرة أخرى.'],
  storageError:['Browser storage is unavailable. Changes will only last while this page is open.','تخزين المتصفح غير متاح. تستمر التغييرات ما دامت هذه الصفحة مفتوحة.'],
  allDomains:['All Domains','كل المجالات'], filterBy:['Filter by domain','التصفية حسب المجال'],
  askAuditor:['Who would you like to assist you today?','مَن تودّ أن يساعدك اليوم؟'], everyone:['Whole Team','الفريق كله'],
  auditorTag:['Auditor','المدقق'], noAuditorItems:['No items are assigned to this auditor yet.','لا توجد بنود مُسندة لهذا المدقق بعد.'],
  other:['Other','أخرى'],
  noMatch:['No items in the selected domains match the current view.','لا توجد بنود مطابقة في المجالات المحددة.'],
  plan:['Action plan','خطة العمل'],
  tabChecklist:['Checklist','قائمة التدقيق'], tabInfo:['Extra information','معلومات إضافية'],
  tabChecklistSub:['Flight deck','قمرة القيادة'], tabInfoSub:['Navigation chart','خريطة الملاحة'],
  moreInfo:['Extra information','معلومات إضافية'],
  infoTitle:['Extra information','معلومات إضافية'],
  infoIntro:['Every domain, standard and control used by this checklist, with its definition and exact wording.','كل المجالات والمعايير والضوابط المستخدمة في هذه القائمة، مع تعريفها وصياغتها الحرفية.'],
  baggageTitle:['Baggage claim','استلام الأمتعة'], baggageSub:['Unpacking this ticket: its domain and its standard.','نفتح حقيبة هذا البند: مجاله ومعياره.'],
  altitude:['Altitude','الارتفاع'], altShort:['ALT','ارتفاع'], feet:['ft','قدم'], alsoLabel:['Also:','وأيضًا:'], crewSign:['— Your flight crew','— طاقم الرحلة'], outOrder:['OUT OF ORDER','معطّل'], outOrderSub:['Crew selection works on the Checklist page only.','اختيار الطاقم متاح في صفحة القائمة فقط.'],
  fullRef:['Open full reference','فتح المرجع الكامل'], definition:['Definition','التعريف'], standardCol:['Standard','المعيار'], controlCol:['Control','الضابط'],
  infoDomains:['Domains','المجالات'], infoStandards:['Standards and controls','المعايير والضوابط'],
  wording:['Exact wording','الصياغة الحرفية'], usedBy:['Used by items','البنود التي تستخدمه'], openSource:['Open source','فتح المصدر'],
  sortBy:['Sort by priority','الترتيب حسب الأولوية'], sortFlow:['Most appropriate flow','التسلسل الأنسب'], sortDesc:['Highest priority first','الأعلى أولوية أولًا'], sortAsc:['Lowest priority first','الأقل أولوية أولًا'],
  questionsLabel:['Questions to ask','أسئلة للطرح'], evidenceLabel:['Evidence to request (tick when seen)','الأدلة المطلوب طلبها (علّم عند الاطلاع)'], skip:['Skip','تخطَّ'],
  splashLine:['Boarding the audit…','جارٍ الصعود إلى رحلة التدقيق…']
};
const storageKey = 'egyptair-audit-v2';
const modal = document.querySelector('#modal');
const notice = document.querySelector('#notice');
const rank = {high: 3, medium: 2, low: 1};
let state;
let storageFailed = false;
let openedDetails = new Set();
// Entrance animations run on first load and after a language switch, never after routine edits.
let animateEntrance = true;
// The item whose outcome or review state just changed gets a departure-board flip.
let flipId = null;
// Domain definitions load from data/domains.json on every visit; items reference them by key.
let domains = [];
let auditors = [];
let standards = [];
let stakeholders = [];
// Filtering replays only the card entrance, not the counters or the runway.
let animateCards = false;
// The domain menu stays open across rerenders so several domains can be ticked in a row.
let filterOpen = false;
let scrollTarget = '';
// Rerendering replaces every button, so remember which control to refocus afterward.
let refocus = '';
// The page the visitor is on: the checklist or the Extra information reference. Navigation follows the URL hash.
let view = location.hash === '#info' ? 'info' : 'checklist';
let highlight = null;
let highlightScroll = false;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Escape all user-entered text before inserting markup. Restrict references to web URLs.
const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const direction = lang => lang === 'ar' ? 'rtl' : 'ltr';
const t = key => strings[key][state.lang === 'ar' ? 1 : 0];
const localized = pair => escape(pair?.[state.lang]);
function webUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
}

// The checklist always loads from data/, so updating the JSON updates every visitor. Each browser
// stores only its own progress: outcomes, gaps, comments, and the interface choices.
const progressKeys = ['outcome','gapText','follow','comment','risk','days','evidenceDone'];
let baseItems = [];
const pickProgress = (item, base) => Object.fromEntries(progressKeys
  .filter(key => item[key] !== undefined && !(base && item[key] === base[key]))
  .map(key => [key, item[key]]));

async function start() {
  try {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch { storageFailed = true; }
    const [domainResponse, itemResponse, auditorResponse, standardResponse, stakeholderResponse] = await Promise.all([fetch('./data/domains.json'), fetch('./data/checklist.json'), fetch('./data/auditors.json'), fetch('./data/standards.json'), fetch('./data/stakeholders.json')]);
    if (!domainResponse.ok || !itemResponse.ok || !auditorResponse.ok || !standardResponse.ok || !stakeholderResponse.ok) throw new Error('Checklist fetch failed');
    standards = await standardResponse.json();
    stakeholders = await stakeholderResponse.json();
    domains = await domainResponse.json();
    auditors = await auditorResponse.json();
    baseItems = await itemResponse.json();
    // Earlier versions saved whole items; keep their progress and drop the copied content.
    const progress = saved?.progress ?? Object.fromEntries((saved?.items ?? []).map(item =>
      [item.id, pickProgress(item, baseItems.find(base => base.id === item.id))]));
    state = {lang: saved?.lang === 'ar' ? 'ar' : 'en', hide: !!saved?.hide,
      selected: Array.isArray(saved?.selected) ? saved.selected : [],
      auditor: auditors.some(person => person.key === saved?.auditor) ? saved.auditor : '',
      sort: ['flow','desc','asc'].includes(saved?.sortMode) ? saved.sortMode : 'flow',
      items: baseItems.map(base => ({...base, ...progress[base.id]}))};
    // The old "needs evidence" result is gone: those items simply return to Open.
    for (const item of state.items) if (item.outcome !== 'pass' && item.outcome !== 'gap') delete item.outcome;
    render();
  } catch {
    notice.textContent = strings.loadError.join(' / ');
    notice.hidden = false;
  }
}

// A single save operation keeps checklist, summary, and register in sync.
function persist() {
  const {lang, hide, selected, auditor, sort: sortMode} = state;
  const progress = Object.fromEntries(state.items.map(item => [item.id, pickProgress(item, baseItems.find(base => base.id === item.id))]));
  try { localStorage.setItem(storageKey, JSON.stringify({lang, hide, selected, auditor, sortMode, progress})); }
  catch { storageFailed = true; }
}
function save() {
  persist();
  render();
}

const button = (action, key, id = '', classes = '') =>
  `<button type="button" data-action="${action}" data-id="${escape(id)}" class="${classes}">${t(key)}</button>`;
const deadline = days => days === 0 ? t('immediate') : days >= 365 ? t('sixPlus') : `${days} ${t('days')}`;
const label = (key, value) => `<section><small>${t(key)}</small><p class="preserve">${value}</p></section>`;
// Workflow status follows the audit result: nothing recorded is Open, a gap is In progress until it
// is remediated, and a control confirmed in place is Closed.
const outcomeClass = outcome => outcome ? `${outcome}-tone` : '';
const statusOf = item => item.outcome === 'pass' ? 'closed' : item.outcome === 'gap' ? 'progress' : 'open';
const status = item => `<span class="pill st-${statusOf(item)} ${item.id === flipId ? 'flip' : ''}"><i></i>${t(statusOf(item))}</span>`;
const auditorPill = item => {
  const who = auditors.find(person => person.key === item.auditor);
  return who ? `<span class="pill who">${t('auditorTag')} · ${localized(who.name)}</span>` : '';
};
// Every item is assigned to one accountable stakeholder, shown as a rubber stamp on the ticket.
const ownerIcons = {
  ciso:'<path d="M12 3 4.5 6v5.5c0 4.4 3.1 7.6 7.5 9 4.4-1.4 7.5-4.6 7.5-9V6Z"/><path d="m8.8 12 2.3 2.3 4.2-4.6"/>',
  secmgr:'<rect x="5" y="4.5" width="14" height="16.5" rx="2"/><path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 14h7M8.5 17.5h4"/>',
  itadmin:'<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
  analyst:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 6 6"/>',
  vendor:'<path d="M3 21h18M5 21V8l7-4 7 4v13M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',
  hr:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>',
  procure:'<path d="M6 3h9l4 4v14H6Z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>',
  compliance:'<path d="M12 4v16M7 20h10M5 8h14"/><path d="m5 8-3 6a3 3 0 0 0 6 0ZM19 8l-3 6a3 3 0 0 0 6 0Z"/>',
  appdev:'<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
  avionics:'<path d="M21 15v-2l-8-5V4a1.5 1.5 0 0 0-3 0v4l-8 5v2l8-2v4l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4Z"/>',
  dpo:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>',
  airops:'<path d="M3 9h18v11H3ZM8 9V5h8v4M12 13v4"/>'
};
const ownerIcon = key => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ownerIcons[key] || ownerIcons.itadmin}</svg>`;
const stakeholderOf = item => stakeholders.find(who => who.key === item.owner);
const ownerStamp = (item, small = false) => {
  const who = stakeholderOf(item);
  return who ? `<button type="button" class="stamp ${small ? 'small' : ''}" data-action="owner" data-key="${escape(who.key)}" data-id="${escape(item.id)}" data-owner="${escape(who.key)}" aria-label="${t('responsible')}: ${localized(who.name)}" title="${localized(who.name)}">${ownerIcon(who.key)}<span class="stamp-in"><small>${t('responsible')}</small><b>${localized(who.short)}</b></span></button>` : '';
};
// Colors follow heat: red for Immediate and Critical, yellow for High, calmer blue for the rest.
const urgencyLevel = days => days === 0 ? 'now' : days <= 14 ? 'soon' : days <= 90 ? 'mid' : 'later';
const badge = (key, value, level) => `<span class="pill lv-${level}"><i></i>${t(key)} · ${value}</span>`;
const riskBadge = item => badge('risk', t(item.risk), riskKey(item.risk));
const urgencyBadge = item => badge('urgency', deadline(item.days), urgencyLevel(item.days));
const pixelPlane = '<svg viewBox="0 0 16 12" shape-rendering="crispEdges" aria-hidden="true" focusable="false"><path fill="#8fb0d4" d="M7 1h3v2H7zM8 3h3v2H8zM7 7h3v2H7zM8 9h3v2H8zM1 2h2v3H1z"/><path fill="#e4eefb" d="M2 5h12v2H2zM14 6h1v1h-1z"/><path fill="#2f6fd0" d="M11 5h1v1h-1zM9 5h1v1H9zM13 5h1v1h-1z"/></svg>';
const planeIcon = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#plane"/></svg>';
const riskKey = risk => rank[risk] ? risk : 'medium';

// The stub names the standard and control only; wording and sources live on the Extra information page.
function stub(item) {
  const ref = item.standard || {};
  const [name] = String(localized(ref.name || {})).split(' — ');
  const clause = /^(.*?)\s*\((.*)\)\s*$/.exec(String(ref.clause || ''));
  const number = escape(clause ? clause[1] : ref.clause);
  return `<button type="button" class="stub" data-action="info" data-id="${escape(item.id)}">
    <span class="stub-label">${t('standard')}</span>
    <span class="stub-name">${name}</span>
    <span class="stub-clause"><bdi>${number}</bdi></span>
    <span class="stub-says">${localized(ref.summary)}</span>${ref.also ? `<span class="stub-also"><bdi>${t('alsoLabel')} ${localized(ref.also)}</bdi></span>` : ''}
    <span class="stub-go">${t('moreInfo')}<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    <span class="barcode" aria-hidden="true"></span></button>`;
}

// The three audit results sit on the ticket itself; a gap opens its two notes right underneath.
const resultIcons = {
  pass:'<path d="m4 12 5 5L20 6"/>',
  gap:'<path d="M12 4 2.5 20h19Z"/><path d="M12 10v4.5M12 17.5v.5"/>'
};
const followOf = item => item.follow ?? '';
// An item counts as completed once it has a result; a gap also needs both notes written, so it stays in view while they are filled in.
const isDone = item => item.outcome === 'pass' || (item.outcome === 'gap' && !!String(item.gapText ?? '').trim() && !!String(followOf(item)).trim());
function resultBar(item) {
  const buttons = ['pass','gap'].map(key => `<button type="button" class="res res-${key}" data-action="result" data-id="${escape(item.id)}" data-value="${key}"
    aria-pressed="${item.outcome === key}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${resultIcons[key]}</svg>${t(key)}</button>`).join('');
  const notes = item.outcome === 'gap' ? `<div class="gap-fields">
    <label class="field">${t('gapText')}<textarea rows="2" dir="auto" data-gap="gapText" data-id="${escape(item.id)}" placeholder="${t('gapPlaceholder')}">${escape(item.gapText ?? '')}</textarea></label>
    <div class="field"><span class="field-head"><label for="follow-${escape(item.id)}">${t('follow')}</label><button type="button" class="paste" data-action="paste" data-id="${escape(item.id)}">${t('pasteStd')}</button></span><textarea id="follow-${escape(item.id)}" rows="2" dir="auto" data-gap="follow" data-id="${escape(item.id)}">${escape(followOf(item))}</textarea></div></div>` : '';
  return `<div class="result" role="group" aria-label="${t('result')}"><span class="result-label">${t('result')}:</span>${buttons}</div>${notes}`;
}

// The auditor offers to clarify; pressing the avatar or the small bubble opens the full example.
let openSay = new Set();
function sayBubble(item) {
  const who = auditors.find(person => person.key === item.auditor) || auditors[0];
  if (!who) return '';
  const said = String(localized(item.example) || '').trim() || t('milky');
  const open = openSay.has(item.id);
  return `<div class="say ${open ? 'open' : ''}"><button type="button" class="mini" data-action="say" data-id="${escape(item.id)}" aria-expanded="${open}" aria-label="${t('clarify')}">${person(who, false, '16 14 108 96')}</button>
    <span class="trail" aria-hidden="true"><i></i><i></i></span>
    <button type="button" class="say-text ask" data-action="say" data-id="${escape(item.id)}" aria-expanded="${open}">${t('clarify')}</button>
    <div class="say-text full"><small>${localized(who.name)} ${t('says')}</small><span class="preserve">${escape(said)}</span>
      <button type="button" class="say-close" data-action="say" data-id="${escape(item.id)}">${t('hideClarify')}</button></div></div>`;
}

function card(item, index = 0) {
  return `<div class="ticket"><article class="card ${animateEntrance || animateCards ? 'enter' : ''}" data-item="${escape(item.id)}" data-risk="${riskKey(item.risk)}" style="--i:${Math.min(index, 8)}">
    <div class="pass-main">
    <div class="row pass-head"><small class="pass-id">${planeIcon}<bdi>${escape(item.id)}</bdi></small>${status(item)}</div>
    <h4>${localized(item.title)}</h4>
    <p class="question">${localized(item.question)}</p>
    <div class="meta">${riskBadge(item)}${urgencyBadge(item)}${state.auditor ? '' : auditorPill(item)}${ownerStamp(item)}</div>
    <div class="lower"><div class="lower-main">
      <details data-record="${escape(item.id)}" ${openedDetails.has(item.id) ? 'open' : ''}><summary>${t('details')}</summary>
        <section><p class="preserve">${localized(item.why)}</p></section>
      </details>
      ${resultBar(item)}
    </div>${sayBubble(item)}</div>
    </div>
    ${stub(item)}
  </article></div>`;
}

// Choosing a result asks for confirmation and shows the sheet's action items for that choice.
// Sheet text becomes numbered check lines so the dialog reads like a cockpit checklist.
const toLines = text => String(text || '').split(/\n+|(?<=[.;؛۔])\s+(?=[A-Z\u0600-\u06FF])/).map(line => line.trim()).filter(Boolean);
function confirmResult(item, value) {
  const pass = value === 'pass';
  const lines = toLines(localized(pass ? item.verify : item.remedy)).map((line, index) =>
    `<li><span class="bay">${String(index + 1).padStart(2, '0')}</span><span class="preserve">${escape(line)}</span></li>`).join('');
  const evidence = pass ? (item.evidence?.[state.lang] || []) : [];
  const done = new Set(item.evidenceDone || []);
  const evidenceBlock = evidence.length ? `<section class="checks evidence"><small>${t('evidenceLabel')}</small><ul>${evidence.map((line, index) =>
    `<li><label><input type="checkbox" data-evidence="${index}" data-id="${escape(item.id)}" ${done.has(index) ? 'checked' : ''}><span class="preserve">${escape(line)}</span></label></li>`).join('')}</ul></section>` : '';
  dialog(t('preflight'), `<div class="dialog-content confirm">
    <div class="panel-top"><span class="lamp" aria-hidden="true"></span><span class="lamp-text">${t(pass ? 'passLamp' : 'gapLamp')}</span><span class="panel-id"><bdi>${escape(item.id)}</bdi></span></div>
    <h3>${localized(item.title)}</h3>
    <p class="ask-line"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${resultIcons[value]}</svg><strong>${t(pass ? 'confirmPassAsk' : 'confirmGapAsk')}</strong></p>
    <section class="checks"><small>${t(pass ? 'questionsLabel' : 'remedyLabel')}</small><ol>${lines}</ol></section>${evidenceBlock}
    <div class="row dialog-actions">${button('close','cancel')}<button type="button" class="confirm-yes" data-action="confirm" data-id="${escape(item.id)}" data-value="${value}">${t(pass ? 'confirmPassYes' : 'confirmGapYes')}</button></div></div>`, value);
  modal.querySelector('[data-action="confirm"]').focus();
}

// Numeric deadlines and risk enums make sorting independent of display language.
const gapList = items => items.filter(item => item.outcome === 'gap').sort((a,b) =>
  rank[b.risk] - rank[a.risk] || a.days - b.days || a.id.localeCompare(b.id, 'en'));

// Priority sort: highest risk first, then shortest deadline. Urgency and risk usually move together.
const byPriority = (a, b) => rank[b.risk] - rank[a.risk] || a.days - b.days || a.id.localeCompare(b.id, 'en');

// The action plan lists every gap, highest risk first, so it can be handed to the client.
function showPlan() {
  const gaps = gapList(state.items);
  const matrix = gaps.length ? `<div class="owner-matrix" aria-label="${t('accountability')}">${stakeholders.map(who => {
    const count = gaps.filter(item => item.owner === who.key).length;
    return `<div class="om" data-owner="${escape(who.key)}" ${count ? '' : 'data-zero'} title="${localized(who.name)}">${ownerIcon(who.key)}<span>${localized(who.short)}</span><b>${count}</b></div>`;
  }).join('')}</div>` : '';
  const exportBtn = gaps.length ? `<button type="button" class="reopen export" data-action="export"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></svg>${t('exportPdf')}</button>` : '';
  dialog(t('plan'), `<div class="dialog-content plan-list"><div class="plan-bar"><p class="lcd plan-lcd">&gt; ${t('order')}</p>${exportBtn}</div>${matrix}
    ${gaps.map(gapCard).join('') || `<p class="muted">${t('noGaps')}</p>`}</div>`, 'plan');
}

// The action plan leaves as a printable report: the browser's print dialog saves it as a PDF.
function exportPlan() {
  const gaps = gapList(state.items);
  if (!gaps.length) return;
  const ar = state.lang === 'ar';
  const date = new Date().toLocaleDateString(ar ? 'ar-EG' : 'en-GB', {day:'numeric', month:'long', year:'numeric'});
  const team = auditors.map(person => localized(person.name)).join(ar ? '، ' : ', ');
  const domainName = item => localized((domains.find(domain => domain.key === item.domainKey) || {name:{}}).name);
  const risks = Object.keys(rank).sort((a, b) => rank[b] - rank[a]).map(key => [key, gaps.filter(item => riskKey(item.risk) === key).length]).filter(([, count]) => count);
  const rows = stakeholders.map(who => {
    const mine = gaps.filter(item => item.owner === who.key);
    return mine.length ? `<tr><td><b>${localized(who.name)}</b><small>${localized(who.role)}</small></td><td class="num">${mine.length}</td><td class="ids"><bdi>${mine.map(item => escape(item.id)).join(' · ')}</bdi></td></tr>` : '';
  }).join('');
  const block = item => {
    const ref = item.standard || {}, [name] = String(localized(ref.name || {})).split(' — '), who = stakeholderOf(item);
    return `<article class="rp-item" data-risk="${riskKey(item.risk)}"><header><span class="rp-id"><bdi>${escape(item.id)}</bdi></span><h3>${localized(item.title)}</h3></header>
      <div class="rp-meta"><span class="rp-chip" data-risk="${riskKey(item.risk)}">${t('risk')}: ${t(item.risk)}</span><span class="rp-chip">${t('deadlineLabel')}: ${deadline(item.days)}</span><span class="rp-chip">${t('domain')}: ${domainName(item)}</span></div>
      <dl><div><dt>${t('responsible')}</dt><dd><span class="rp-owner" data-owner="${escape(item.owner)}"><b>${who ? localized(who.name) : ''}</b></span></dd></div>
      <div><dt>${t('standard')}</dt><dd>${name} · <bdi>${escape(ref.clause || '')}</bdi></dd></div>
      <div class="wide"><dt>${t('gapText')}</dt><dd><bdi>${escape(item.gapText || '—')}</bdi></dd></div>
      <div class="wide"><dt>${t('follow')}</dt><dd><bdi>${escape(followOf(item) || '—')}</bdi></dd></div></dl></article>`;
  };
  const root = document.createElement('div');
  root.id = 'print-report'; root.lang = state.lang; root.dir = ar ? 'rtl' : 'ltr';
  root.innerHTML = `<header class="rp-head"><div><small>EgyptAir · BINF 711</small><h1>${t('reportTitle')}</h1></div>
      <p>${t('preparedOn')}: <b>${date}</b><br>${t('preparedBy')}: <b>${team}</b></p></header>
    <section class="rp-sum"><div><b>${gaps.length}</b><span>${t('gapsLabel')}</span></div>${risks.map(([key, count]) => `<div data-risk="${key}"><b>${count}</b><span>${t('risk')} · ${t(key)}</span></div>`).join('')}</section>
    <h2>${t('accountTitle')}</h2>
    <table class="rp-table"><thead><tr><th>${t('stakeholderCol')}</th><th class="num">${t('gapsLabel')}</th><th>${t('itemsCol')}</th></tr></thead><tbody>${rows}</tbody></table>
    <h2>${t('findingsTitle')}</h2>${gaps.map(block).join('')}
    <p class="rp-note">${t('reportNote')}</p>
    <div class="rp-sign"><span>${t('reviewedBy')}</span><span>${t('signDate')}</span></div>`;
  document.body.append(root);
  const previous = document.title;
  document.title = t('reportFile');
  const cleanup = () => { root.remove(); document.title = previous; window.removeEventListener('afterprint', cleanup); };
  window.addEventListener('afterprint', cleanup);
  window.print();
}

// Brief look at everything already marked done, with a way to take an item back out of that list.
function showDone() {
  const done = state.items.filter(isDone).sort(byPriority);
  dialog(t('doneTitle'), `<div class="dialog-content done-list">${done.map(item => `<article class="done-row done-${item.outcome}">
      <div class="panel-top"><span class="lamp" aria-hidden="true"></span><span class="lamp-text">${t(item.outcome === 'pass' ? 'passLamp' : 'gapLamp')}</span><span class="panel-id"><bdi>${escape(item.id)}</bdi></span></div>
      <p>${localized(item.question)}</p>
      <button type="button" class="reopen" data-action="reopen" data-id="${escape(item.id)}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3.2 2.4 20h19.2Z" fill="#ffd36b" stroke="#061a30" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9.5v5.2M12 17.4v.4" stroke="#061a30" stroke-width="2.2" stroke-linecap="round"/></svg>${t('reopen')}</button></article>`).join('') || `<p class="muted">${t('noneDone')}</p>`}</div>`, 'done');
}

function gapCard(item, index) {
  const sec = (key, text) => `<div class="gc-sec"><span>${t(key)}</span><p><bdi>${escape(text)}</bdi></p></div>`;
  return `<article class="gap-card ${animateEntrance ? 'enter' : ''}" data-risk="${riskKey(item.risk)}">
    <div class="panel-top"><span class="lamp" aria-hidden="true"></span><span class="lamp-text">${t('gapLamp')}</span><span class="panel-id"><bdi>${escape(item.id)}</bdi></span></div>
    <div class="gc-body"><h3>${localized(item.title)}</h3><div class="meta">${riskBadge(item)}${urgencyBadge(item)}${ownerStamp(item, true)}</div>
      ${sec('gapText', item.gapText || '—')}${sec('follow', followOf(item) || '—')}
      <button type="button" class="reopen goto" data-action="goto" data-id="${escape(item.id)}">${t('goToItem')}</button></div></article>`;
}

// Items point at a domain by key. Anything unmatched falls into an "Other" group instead of vanishing.
const otherDomain = () => ({key:'other', name:{en:strings.other[0], ar:strings.other[1]}, description:null});
const domainKeyOf = item => domains.some(d => d.key === item.domainKey) ? item.domainKey : 'other';
// Each domain gets a drawn icon; unknown domains fall back to a shield.
const domainIcons = {
  access:'<circle cx="8" cy="15" r="4"/><path d="M11 12.5 20 4M16 8l3 3M14 10l2.5 2.5"/>',
  risk:'<path d="M12 3v17M5 20h14M5 7h14"/><path d="M5 7 2.5 13a3 3 0 0 0 5 0Zm14 0-2.5 6a3 3 0 0 0 5 0Z"/>',
  network:'<circle cx="12" cy="5" r="2.3"/><circle cx="5" cy="19" r="2.3"/><circle cx="19" cy="19" r="2.3"/><path d="M11 7 6 17M13 7l5 10M7.5 19h9"/>',
  asset:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
  incident:'<path d="M6 19v-6a6 6 0 0 1 12 0v6M4 19h16"/><path d="M12 3v2M4.5 6l1.4 1.4M19.5 6l-1.4 1.4"/>',
  data:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  vendor:'<path d="M2 6.5h11v10H2z"/><path d="M13 9.5h4l3.5 3.5v3.5H13"/><circle cx="6.5" cy="17.5" r="1.9"/><circle cx="16.5" cy="17.5" r="1.9"/>',
  training:'<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v6"/>',
  aircraft:'<path d="M21 3 3 10l6 3 3 6Z"/><path d="m9 13 5-5"/>',
  application:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  threat:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  other:'<path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'
};
const domainIcon = key => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${domainIcons[key] || domainIcons.other}</svg>`;
function countText(n) {
  if (state.lang !== 'ar') return `${n} ${n === 1 ? 'item' : 'items'}`;
  if (n === 1) return 'بند واحد';
  if (n === 2) return 'بندان';
  return `${n} ${n <= 10 ? 'بنود' : 'بندًا'}`;
}

// Each auditor is drawn from a few traits so the desk character always matches the person selected.
const looks = {
  youssef:{skin:'#ebc6a2', hair:'#2a1d16', shirt:'#2f6fd0', glasses:'round'},
  fareed:{skin:'#dfb48b', hair:'#1f1712', shirt:'#2a9d8f', glasses:'square'},
  zaina:{skin:'#f2d0ae', hair:'#3a2418', shirt:'#e07a5f'},
  jana:{skin:'#ebc6a2', hair:'#2a1d16', shirt:'#6c5aa8', scarf:'#d4789a'}
};
function person(auditor, pop, viewBox = '0 0 140 170') {
  const look = looks[auditor.key] || looks.youssef;
  const female = auditor.gender === 'female', hijab = auditor.hijab;
  const face = `<ellipse cx="70" cy="62" rx="${hijab ? 18 : 24}" ry="${hijab ? 22 : 28}" fill="${look.skin}"/>`;
  const hair = hijab ? '' : female
    ? `<path d="M43 64C37 22 103 22 97 64L102 112C88 106 52 106 38 112Z" fill="${look.hair}"/>`
    : '';
  const fringe = hijab ? '' : female
    ? `<path d="M45 56C49 33 91 33 95 56C84 45 58 43 45 56Z" fill="${look.hair}"/>`
    : `<path d="M45 58C42 28 98 28 95 58C90 44 50 44 45 58Z" fill="${look.hair}"/>`;
  const scarf = hijab ? `<path d="M70 26C42 26 38 52 41 72C41 90 34 102 20 118C50 130 90 130 120 118C106 102 99 90 99 72C102 52 98 26 70 26Z" fill="${look.scarf}"/>` : '';
  const neck = hijab ? '' : `<rect x="60" y="88" width="20" height="20" rx="8" fill="${look.skin}"/>`;
  const frames = {
    round:'<circle cx="61" cy="63" r="8"/><circle cx="79" cy="63" r="8"/><path d="M69 63h2"/>',
    square:'<rect x="52" y="56" width="17" height="13" rx="3"/><rect x="71" y="56" width="17" height="13" rx="3"/><path d="M69 62h2"/>'
  };
  const glasses = look.glasses ? `<g fill="none" stroke="#1f2937" stroke-width="2">${frames[look.glasses]}</g>` : '';
  return `<div class="person ${pop ? 'pop' : ''}"><svg viewBox="${viewBox}" focusable="false">
    ${hijab ? '' : hair}
    <path d="M12 170C12 124 38 102 70 102C102 102 128 124 128 170Z" fill="${look.shirt}"/>
    ${scarf}${neck}
    ${hijab ? '' : `<path d="M57 102 70 118 83 102" fill="#fff"/>`}
    ${face}${fringe}
    <g class="eyes" fill="#1b2a3a"><circle cx="62" cy="64" r="2.6"/><circle cx="78" cy="64" r="2.6"/></g>${glasses}
    <path d="M62 76Q70 83 78 76" fill="none" stroke="#7a3b2e" stroke-width="2.2" stroke-linecap="round"/>
    <g class="tag"><rect x="70" y="116" width="56" height="26" rx="5" fill="#fff" stroke="#c9d9ea"/><rect x="70" y="116" width="56" height="7" rx="3.5" fill="#c8283d"/>
      <text x="98" y="137" text-anchor="middle" font-size="12" font-weight="800" fill="#0b2a4a">${localized(auditor.name)}</text></g>
  </svg></div>`;
}

// The picker doubles as a filter: the chosen auditor sits behind the statistics bar as if it were their desk.
function deskScene(counts) {
  const chosen = auditors.find(person => person.key === state.auditor);
  const pop = animateCards || animateEntrance;
  const bubble = chosen ? (state.lang === 'ar'
    ? `أهلًا، أنا ${localized(chosen.name)} — ${countText(counts[chosen.key] || 0)} على مكتبي.`
    : `Hi, I’m ${localized(chosen.name)} — ${countText(counts[chosen.key] || 0)} on my desk.`) : '';
  return `<div class="stage ${chosen ? 'solo' : ''}" aria-hidden="true">${chosen ? person(chosen, pop) + `<p class="bubble">${bubble}</p>` : auditors.map(person_ => person(person_, pop)).join('')}</div>`;
}

// One cockpit panel: page switches and the altimeter on top, the auditor switches under a pilots' sticky note.
function cockpit(counts, total, audited) {
  const share = total ? audited / total : 0;
  const feet = Math.round(share * 35000 / 100) * 100;
  const deg = -135 + share * 270;
  const sw = (attrs, small, name, on) => `<button type="button" ${attrs} aria-pressed="${on}"><i class="tab-lamp" aria-hidden="true"></i><span>${small ? `<small>${small}</small>` : ''}<b>${name}</b></span><i class="tab-lever" aria-hidden="true"></i></button>`;
  const pages = ['checklist','info'].map(key => sw(`data-action="tab" data-id="${key}"`, t(key === 'info' ? 'tabInfoSub' : 'tabChecklistSub'), t(key === 'info' ? 'tabInfo' : 'tabChecklist'), view === key)).join('');
  const ticks = Array.from({length:10}, (_, i) => {
    const r = (-135 + i * 30) * Math.PI / 180, c = n => (60 + n * Math.sin(r)).toFixed(1), d = n => (60 - n * Math.cos(r)).toFixed(1);
    return `<line x1="${c(44)}" y1="${d(44)}" x2="${c(50)}" y2="${d(50)}"/><text x="${c(35)}" y="${(Number(d(35)) + 3.5).toFixed(1)}" text-anchor="middle">${i}</text>`;
  }).join('');
  const gauge = `<div class="gauge" role="img" aria-label="${t('altitude')}: ${feet.toLocaleString('en-US')} ${t('feet')}">
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><circle cx="60" cy="60" r="57" class="g-bezel"/><circle cx="60" cy="60" r="50" class="g-face"/>
      <g class="g-ticks">${ticks}</g><text x="60" y="84" text-anchor="middle" class="g-label">${t('altShort')}</text>
      <line x1="60" y1="60" x2="60" y2="22" class="g-needle" style="transform:rotate(${deg}deg);transform-origin:60px 60px"/><circle cx="60" cy="60" r="4" class="g-hub"/></svg>
    <div class="alt-read"><bdi>${feet.toLocaleString('en-US')}</bdi> <small>${t('feet')}</small></div></div>`;
  const off = view !== 'checklist';
  const bank = [['', t('everyone')], ...auditors.map(who => [who.key, localized(who.name)])]
    .map(([key, name]) => sw(`data-action="auditor" data-id="${key}"${off ? ' disabled tabindex="-1"' : ''}`, '', name, !off && state.auditor === key)).join('');
  const crew = `<div class="cp-auditors${off ? ' cp-off' : ''}"><p class="sticky"><span>${t('askAuditor')}</span><small>${t('crewSign')}</small></p>
    <div class="cp-bank">${bank}${off ? `<p class="oo-note" role="status"><b>${t('outOrder')}</b><span>${t('outOrderSub')}</span></p>` : ''}</div></div>`;
  const mini = [['LAND',1],['TAXI',1],['NAV',1],['STRB',0]].map(([name, up]) => `<span class="deco-cell"><i class="mini-sw ${up ? 'up' : ''}"></i><em>${name}</em></span>`).join('');
  const knobs = [['BRT','-50deg'],['VOL','35deg']].map(([name, rot]) => `<span class="deco-cell"><i class="knob" style="--r:${rot}"></i><em>${name}</em></span>`).join('');
  const deco = `<div class="cp-deco" dir="ltr" aria-hidden="true"><div class="deco-group">${mini}</div><div class="deco-group">${knobs}</div>
    <div class="deco-group leds"><span class="deco-cell"><i class="led g"></i><em>PWR</em></span><span class="deco-cell"><i class="led a"></i><em>FUEL</em></span><span class="deco-cell"><i class="led r"></i><em>WARN</em></span></div></div>`;
  return `<div class="cp-top"><div class="cp-bank">${pages}</div>${deco}${gauge}</div>${crew}`;
}

function domainsCount(n) {
  if (state.lang !== 'ar') return `${n} domains`;
  return n === 2 ? 'مجالان' : `${n} ${n <= 10 ? 'مجالات' : 'مجالًا'}`;
}
function domainSummary(groups) {
  const picked = groups.filter(({domain}) => state.selected.includes(domain.key));
  if (!picked.length) return t('allDomains');
  return picked.length === 1 ? localized(picked[0].domain.name) : domainsCount(picked.length);
}

// A multi-select dropdown scales to any number of domains without taking up page space.
function filterMenu(groups, total) {
  const rows = groups.map(({domain, all}) => `<label class="menu-row"><input type="checkbox" data-domain="${escape(domain.key)}"
    ${state.selected.includes(domain.key) ? 'checked' : ''}><span class="menu-icon" aria-hidden="true">${domainIcon(domain.key)}</span><span class="menu-text">${localized(domain.name)}</span><span class="chip-count">${all.length}</span></label>`).join('');
  return `<div class="filter-menu"><button type="button" class="menu-toggle" data-action="menu" aria-haspopup="true"
    aria-expanded="${filterOpen}" aria-controls="domain-menu"><span class="menu-label">${t('filterBy')}</span>
    <span class="menu-value"><b aria-hidden="true">&gt;</b> ${domainSummary(groups)}<i class="cursor" aria-hidden="true"></i></span>
    <svg class="chev" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="menu" id="domain-menu" role="group" aria-label="${t('filterBy')}" ${filterOpen ? '' : 'hidden'}>
      <label class="menu-row"><input type="checkbox" data-domain-all ${state.selected.length ? '' : 'checked'}><span class="menu-text">${t('allDomains')}</span>
        <span class="chip-count">${total}</span></label>${rows}</div></div>`;
}
function setMenu(open) {
  filterOpen = open;
  const menu = document.querySelector('#domain-menu'), toggle = document.querySelector('.menu-toggle');
  if (!menu || !toggle) return;
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}

function domainGroup({domain, shown}, order) {
  return `<section class="domain-group" aria-labelledby="dg-${escape(domain.key)}">
    <div class="domain-head"><span class="gate" aria-hidden="true">${domainIcon(domain.key)}</span>
      <div class="domain-title"><h3 id="dg-${escape(domain.key)}">${localized(domain.name)}</h3>
        ${domain.description ? `<p>${localized(domain.description)}</p>` : ''}</div>
      <span class="count-badge">${countText(shown.length)}</span></div>
    ${(state.sort === 'flow' ? shown : [...shown].sort((p, q) => state.sort === 'asc' ? byPriority(q, p) : byPriority(p, q))).map(item => card(item, order.next++)).join('')}</section>`;
}

function render() {
  // Preserve expanded clarification panels when the interface rerenders.
  for (const detail of document.querySelectorAll('details[data-record]')) {
    if (detail.open) openedDetails.add(detail.dataset.record);
    else openedDetails.delete(detail.dataset.record);
  }
  document.documentElement.lang = state.lang;
  document.documentElement.dir = direction(state.lang);
  document.title = `${t('company')} | ${t('subtitle')}`;
  notice.hidden = !storageFailed;
  notice.textContent = storageFailed ? t('storageError') : '';
  document.querySelector('#hero').innerHTML = `<div><h1>${t('company')}</h1><p class="subtitle">${t('subtitle')}</p>
    <p>${t('intro')}</p></div><div class="switch" dir="ltr">
    <button lang="en" data-action="lang" data-id="en" aria-pressed="${state.lang==='en'}">English</button>
    <button lang="ar" data-action="lang" data-id="ar" aria-pressed="${state.lang==='ar'}">العربية</button></div>`;
  document.body.classList.toggle('nightview', view === 'info');
  // The cockpit panel and the statistics follow the chosen auditor; the action plan always covers the whole team.
  const items = state.auditor ? state.items.filter(item => item.auditor === state.auditor) : state.items;
  const counts = {};
  for (const item of state.items) counts[item.auditor] = (counts[item.auditor] || 0) + 1;
  // The runway fills for any recorded result, since each one means the item has been audited.
  const audited = items.filter(item => statusOf(item) !== 'open').length;
  document.querySelector('#tabs').innerHTML = cockpit(counts, items.length, audited);
  if (view === 'info') {
    document.querySelector('#summary').innerHTML = '';
    document.querySelector('#checklist').innerHTML = infoPage();
    animateEntrance = false; animateCards = false; flipId = null;
    const hit = document.querySelector('tr.ctl.hl') || document.querySelector('tr.hl');
    if (hit && highlightScroll) hit.scrollIntoView({block:'center', behavior: reducedMotion.matches ? 'auto' : 'smooth'});
    highlightScroll = false;
    return;
  }
  // Numeric deadlines and risk enums make sorting independent of display language.
  const teamGaps = gapList(state.items);
  const metrics = ['total','open','progress','closed'].map(key => [key, key === 'total' ? items.length : items.filter(item => statusOf(item) === key).length]);
  document.querySelector('#summary').innerHTML = `${deskScene(counts)}<div class="status-panel"><div class="metrics">
    ${metrics.map(([key,count])=>`<div class="metric ${outcomeClass(key)}"><span>${t(key)}</span><strong data-count="${count}">${count}</strong></div>`).join('')}
    </div><div class="progress"><span>${t('audited')} <bdi>${audited} / ${items.length}</bdi></span>
    <div class="runway" role="progressbar" aria-label="${t('audited')}" aria-valuemin="0" aria-valuemax="${items.length}" aria-valuenow="${audited}"
      style="--p:${items.length ? Math.round(audited / items.length * 100) : 0}%">
      <div class="runway-track"><div class="runway-fill ${animateEntrance ? 'grow' : ''}"></div></div>
      <span class="runway-plane ${animateEntrance ? 'grow' : ''}">${pixelPlane}</span></div></div></div>`;
  // Group items by domain in the order domains.json lists them. Empty domains get no chip or section.
  const known = [...domains];
  if (items.some(item => domainKeyOf(item) === 'other')) known.push(otherDomain());
  const groups = known.map(domain => {
    const all = items.filter(item => domainKeyOf(item) === domain.key);
    return {domain, all, shown:all.filter(item => !state.hide || !isDone(item))};
  }).filter(group => group.all.length);
  state.selected = state.selected.filter(key => groups.some(group => group.domain.key === key));
  const chosen = groups.filter(group => (!state.selected.length || state.selected.includes(group.domain.key)) && group.shown.length);
  // Domains stay as sections, but follow the sort too: the section holding the top (or lowest) priority item comes first.
  const level = item => rank[item.risk] * 1000 - item.days;
  const edge = group => state.sort === 'asc' ? Math.min(...group.shown.map(level)) : Math.max(...group.shown.map(level));
  if (state.sort !== 'flow') chosen.sort((g, h) => state.sort === 'asc' ? edge(g) - edge(h) : edge(h) - edge(g));
  const order = {next:0};
  const sortKey = {flow:'sortFlow', desc:'sortDesc', asc:'sortAsc'}[state.sort];
  document.querySelector('#checklist').innerHTML = `<h2 class="section-title">${t('checklist')}</h2>
    <div class="toolbar">${filterMenu(groups, items.length)}<div class="tools">
      <div class="tool sort-tool"><span class="tool-name">${t('sortBy')}</span><div class="sort-rig">
        <button type="button" class="arrow ${state.sort === 'desc' ? 'on' : ''}" data-action="sortset" data-value="desc" title="${t('sortDesc')}" aria-label="${t('sortDesc')}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v10M3.5 8 8 13l4.5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <button type="button" class="slider ${state.sort}" data-action="sort" role="slider" aria-valuemin="0" aria-valuemax="2" aria-valuenow="${{desc:0,flow:1,asc:2}[state.sort]}" aria-valuetext="${t(sortKey)}" aria-label="${t('sortBy')}"><i></i></button>
        <button type="button" class="arrow ${state.sort === 'asc' ? 'on' : ''}" data-action="sortset" data-value="asc" title="${t('sortAsc')}" aria-label="${t('sortAsc')}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14V4M3.5 8 8 3l4.5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
        <span class="lcd" aria-live="polite">&gt; ${t(sortKey)}</span></div>
      <div class="tool"><span class="tool-name">${t('hide')}</span><div class="sort-rig"><i class="lamp-dot ${state.hide ? 'on' : ''}"></i>
        <button type="button" class="toggle ${state.hide ? 'up' : ''}" data-action="hide" role="switch" aria-checked="${state.hide}" aria-label="${t('hide')}"><i></i></button>
        <button type="button" class="peek" data-action="done" aria-label="${t('doneBtn')}" title="${t('doneBtn')}"><svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3 5h14M3 10h14M3 15h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><b>${items.filter(isDone).length}</b></button></div></div>
      <button type="button" class="notebook" data-action="plan"><svg viewBox="0 0 40 48" aria-hidden="true" focusable="false"><rect x="6" y="3" width="30" height="42" rx="3" fill="#1d4f91" stroke="#0a1a2e" stroke-width="2"/><rect x="11" y="9" width="21" height="14" rx="1.5" fill="#fdfaf0"/><path d="M14 14h15M14 18h10" stroke="#8a93a0" stroke-width="1.4"/><g fill="#d7dee8" stroke="#0a1a2e" stroke-width="1.2"><circle cx="6" cy="10" r="2.4"/><circle cx="6" cy="19" r="2.4"/><circle cx="6" cy="28" r="2.4"/><circle cx="6" cy="37" r="2.4"/></g></svg>
        <span class="nb-text">${t('plan')}</span><span class="nb-count">${teamGaps.length}</span></button>
</div></div>
    ${chosen.map(group => domainGroup(group, order)).join('') || `<p class="card muted">${t(items.length ? 'noMatch' : state.auditor ? 'noAuditorItems' : 'empty')}</p>`}`;
  if (animateEntrance && !reducedMotion.matches) flipCounters();
  animateEntrance = false;
  animateCards = false;
  flipId = null;
  if (refocus) { document.querySelector(refocus)?.focus(); refocus = ''; }
  if (scrollTarget) { document.querySelector(`[data-item="${scrollTarget}"]`)?.scrollIntoView({block:'center', behavior: reducedMotion.matches ? 'auto' : 'smooth'}); scrollTarget = ''; }
}

// The reference page lists every domain, standard and control the checklist uses. Arriving from a ticket
// highlights that ticket's domain, standard and control.
function infoPage() {
  const chips = list => list.map(item => `<button type="button" class="id-chip" data-action="goto" data-id="${escape(item.id)}"><bdi>${escape(item.id)}</bdi></button>`).join('');
  const known = [...domains];
  if (state.items.some(item => domainKeyOf(item) === 'other')) known.push(otherDomain());
  const domainRows = known.map(domain => {
    const used = state.items.filter(item => domainKeyOf(item) === domain.key);
    if (!used.length) return '';
    return `<tr class="${highlight?.domain === domain.key ? 'hl' : ''}"><td><div class="dname"><span class="gate" aria-hidden="true">${domainIcon(domain.key)}</span><strong>${localized(domain.name)}</strong></div></td>
      <td>${domain.description ? localized(domain.description) : ''}</td></tr>`;
  }).join('');
  const names = [...new Set(state.items.map(item => item.standard?.name?.en))].filter(Boolean);
  const standardRows = names.map(nameEn => {
    const users = state.items.filter(item => item.standard?.name?.en === nameEn);
    const info = standards.find(entry => entry.key === nameEn) || {name:users[0].standard.name, description:null, url:''};
    const clauses = [...new Set(users.map(item => item.standard.clause))];
    const link = webUrl(info.url);
    return clauses.map((clause, index) => {
      const using = users.filter(item => item.standard.clause === clause);
      const ref = using[0].standard, url = webUrl(ref.url);
      const hit = highlight?.std === nameEn && highlight?.clause === clause;
      const first = index === 0 ? `<td class="std" rowspan="${clauses.length}"><strong>${localized(info.name)}</strong>${info.description ? `<p>${localized(info.description)}</p>` : ''}</td>` : '';
      return `<tr class="ctl ${hit ? 'hl' : ''}">${first}<td><span class="stub-clause"><bdi>${escape(clause)}</bdi></span>${ref.summary ? `<span class="tag">${localized(ref.summary)}</span>` : ''}${ref.also ? `<span class="tag also"><bdi>${t('alsoLabel')} ${localized(ref.also)}</bdi></span>` : ''}</td>
        <td><blockquote class="preserve"><bdi>${localized(ref.excerpt)}</bdi></blockquote>${url ? `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${t('openSource')}</a>` : ''}</td>
      </tr>`;
    }).join('');
  }).join('');
  return `<h2 class="section-title">${t('infoTitle')}</h2><p class="muted info-intro">${t('infoIntro')}</p>
    <h3 class="table-title">${t('infoStandards')}</h3>
    <div class="table-wrap"><table class="info-table standards"><thead><tr><th>${t('standardCol')}</th><th>${t('controlCol')}</th><th>${t('wording')}</th></tr></thead><tbody>${standardRows}</tbody></table></div>
    <h3 class="table-title">${t('infoDomains')}</h3>
    <div class="table-wrap"><table class="info-table domains"><thead><tr><th>${t('domain')}</th><th>${t('definition')}</th></tr></thead><tbody>${domainRows}</tbody></table></div>`;
}

// A small jet crosses the top of the page on tab switches;.
function flyBy() {
  if (reducedMotion.matches) return;
  const jet = document.createElement('div');
  jet.className = 'flyby'; jet.setAttribute('aria-hidden', 'true');
  jet.innerHTML = planeIcon;
  jet.addEventListener('animationend', () => jet.remove());
  document.body.append(jet);
}
function setView(next, scroll = true) {
  if (view === next) return;
  view = next;
  if (next !== 'info') highlight = null;
  history.pushState(null, '', next === 'info' ? '#info' : location.pathname + location.search);
  flyBy();
  render();
  if (scroll && next === 'checklist') window.scrollTo({top:0, behavior:'auto'});
}
window.addEventListener('popstate', () => {
  if (!state) return;
  view = location.hash === '#info' ? 'info' : 'checklist';
  if (view !== 'info') highlight = null;
  render();
});

// Metric tiles tick up from zero like a departure board settling on its values.
function flipCounters() {
  for (const tile of document.querySelectorAll('.metric strong')) {
    const target = Number(tile.dataset.count);
    tile.classList.add('flip');
    if (!target) continue;
    const started = performance.now();
    const step = now => {
      const progress = Math.min((now - started) / 700, 1);
      tile.textContent = Math.round(target * progress);
      if (progress < 1) requestAnimationFrame(step);
    };
    tile.textContent = 0;
    requestAnimationFrame(step);
  }
}

// SMIL motion ignores CSS, so pause the flight path when the visitor asks for reduced motion.
function syncFlight() {
  for (const svg of document.querySelectorAll('.emblem svg')) {
    if (!svg.pauseAnimations) continue;
    if (reducedMotion.matches) { svg.pauseAnimations(); svg.setCurrentTime(6); }
    else svg.unpauseAnimations();
  }
}
reducedMotion.addEventListener?.('change', syncFlight);
syncFlight();

// Native dialog supplies modal focus handling and Escape-to-close.
// Baggage-claim pop-up: the domain bag (closed) and the standard bag (open) side by side, with a belt of bags underneath.
function showInfo(item) {
  if (!item) return;
  const domain = domains.find(d => d.key === domainKeyOf(item)) || otherDomain();
  const ref = item.standard || {}, url = webUrl(ref.url);
  const O = 'stroke="#0b2a4a" stroke-width="2.5" stroke-linejoin="round"';
  const bags = [
    `<rect x="7" y="14" width="44" height="29" rx="6" fill="#c9822f" ${O}/><path d="M21 14v-4a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v4" fill="none" ${O}/><rect x="7" y="24" width="44" height="5" fill="#ffd36b" ${O}/>`,
    `<rect x="3" y="20" width="52" height="23" rx="11" fill="#2e8b6a" ${O}/><path d="M17 20c2-8 22-8 24 0" fill="none" ${O}/><path d="M29 22v19" stroke="#0b2a4a" stroke-width="2"/>`,
    `<rect x="12" y="8" width="34" height="35" rx="11" fill="#b8453d" ${O}/><rect x="17" y="26" width="24" height="12" rx="4" fill="#ffd36b" ${O}/><path d="M22 8c0-5 14-5 14 0" fill="none" ${O}/>`,
    `<path d="M5 20 29 8l24 12" fill="#ffd36b" ${O}/><rect x="7" y="20" width="44" height="23" rx="5" fill="#2f6fd0" ${O}/><path d="M16 20v10M42 20v10" stroke="#fff" stroke-width="2.5"/>`,
    `<path d="M2 24 8 9l22 8 22-8 6 15" fill="#e7c9a0" ${O}/><rect x="3" y="24" width="52" height="19" rx="8" fill="#7a4fb5" ${O}/><circle cx="29" cy="33" r="3" fill="#ffd36b"/>`,
    `<rect x="8" y="12" width="42" height="31" rx="4" fill="#c3ccd6" ${O}/><path d="M24 12V8h10v4" fill="none" ${O}/><path d="M8 22h42M8 33h42" stroke="#0b2a4a" stroke-width="2"/>`
  ];
  const belt = [0,2,3,1,5,4,3,0,4,2,1,5].map(n => `<svg viewBox="0 0 58 46" aria-hidden="true" focusable="false">${bags[n]}</svg>`).join('');
  dialog(t('baggageTitle'), `<p class="muted baggage-sub">${t('baggageSub')}</p>
    <div class="info-pop">
      <article class="pop-card bag-closed"><small>${t('domain')}</small>
        <div class="dname"><span class="gate" aria-hidden="true">${domainIcon(domain.key)}</span><h3>${localized(domain.name)}</h3></div>
        ${domain.description ? `<p>${localized(domain.description)}</p>` : ''}</article>
      <article class="pop-card bag-open"><small>${t('standard')}</small>
        <h3>${localized(ref.name || {})}</h3><span class="stub-clause"><bdi>${escape(ref.clause || '')}</bdi></span>
        ${ref.excerpt ? `<blockquote class="preserve"><bdi>${localized(ref.excerpt)}</bdi></blockquote>` : ''}
        ${ref.also ? `<p class="also-line"><bdi>${t('alsoLabel')} ${localized(ref.also)}</bdi></p>` : ''}
        ${url ? `<p><a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${t('openSource')}</a></p>` : ''}</article>
    </div>
    <div class="belt" aria-hidden="true"><div class="belt-track">${belt}${belt}</div></div>
    <p class="pop-actions">${button('fullinfo','fullRef',item.id)}</p>`, 'info');
}

// Professional characters for each stakeholder, drawn like the auditor avatars but dressed for the job.
const roleLooks = {
  ciso:{skin:'#dfb48b',hair:'#8d9199',hairStyle:'sidepart',beard:'goatee',rx:26,ry:30,brow:'thick',mouth:'neutral',jacket:'#1b2a4a',tie:'#c8283d',glasses:'square',extra:'pin'},
  secmgr:{skin:'#f2d0ae',hair:'#4a2a1a',hairStyle:'bob',rx:23,ry:27,mouth:'smile',jacket:'#24406b',lanyard:true},
  itadmin:{skin:'#b9825a',hair:'#17110d',hairStyle:'curly',beard:'stubble',rx:25,ry:28,brow:'thick',mouth:'grin',jacket:'#2a9d8f',lanyard:true,extra:'headset'},
  analyst:{skin:'#8f5c3e',hair:'#120d0a',hairStyle:'buzz',beard:'goatee',rx:24,ry:29,mouth:'neutral',jacket:'#3a3f4b',glasses:'round'},
  vendor:{skin:'#ebc6a2',hair:'#9a6b3c',hairStyle:'sidepart',beard:'mustache',rx:22,ry:29,mouth:'smile',jacket:'#6b7280',tie:'#2a9d8f',extra:'visitor'},
  hr:{skin:'#e0b48a',hair:'#8a3b1e',hairStyle:'ponytail',rx:22,ry:27,mouth:'grin',jacket:'#8a2f4a',lanyard:true},
  procure:{skin:'#e3bb93',hair:'#1f1712',hairStyle:'sidepart',beard:'beard',rx:25,ry:28,brow:'thick',mouth:'smile',jacket:'#5b4636',tie:'#d8b04a',extra:'clipboard',glasses:'square'},
  compliance:{skin:'#f2d0ae',hair:'#5a3322',hairStyle:'wavy',rx:22,ry:28,mouth:'neutral',jacket:'#22252d',extra:'pin',glasses:'round'},
  appdev:{skin:'#7b4d33',hair:'#0e0a08',hairStyle:'afro',rx:24,ry:27,mouth:'grin',jacket:'#4b5563',extra:'phones',casual:true},
  avionics:{skin:'#d9a679',hair:'#4a3020',hairStyle:'hat',beard:'beard',rx:26,ry:29,brow:'thick',mouth:'smile',jacket:'#2f5fb0',extra:'hardhat',vest:true},
  dpo:{skin:'#ebc6a2',hair:'#b9bdc6',hairStyle:'pixie',rx:21,ry:27,mouth:'smile',jacket:'#2f3e5c',glasses:'square',extra:'lock'},
  airops:{skin:'#c68d5f',hair:'#1a1210',hairStyle:'cap',rx:22,ry:27,mouth:'grin',jacket:'#17325c',extra:'uniform'}
};
const roleExtras = {
  pin:'<circle cx="98" cy="128" r="5" fill="#d8b04a"/>',
  lock:'<rect x="93" y="125" width="10" height="8" rx="2" fill="#6c5aa8"/><path d="M95 125v-3a3 3 0 0 1 6 0v3" fill="none" stroke="#6c5aa8" stroke-width="2"/>',
  visitor:'<rect x="90" y="122" width="24" height="15" rx="2" fill="#fff" stroke="#9fb3c8"/><text x="102" y="133" text-anchor="middle" font-size="8" font-weight="800" fill="#c8283d">EXT</text>',
  clipboard:'<rect x="92" y="124" width="26" height="36" rx="3" fill="#8a6a45"/><rect x="95" y="129" width="20" height="28" fill="#fff"/><path d="M98 137h14M98 142h14M98 147h9" stroke="#9fb3c8"/>',
  phones:'<path d="M49 98C49 118 91 118 91 98" fill="none" stroke="#111827" stroke-width="5"/><rect x="45" y="96" width="9" height="15" rx="3" fill="#111827"/><rect x="86" y="96" width="9" height="15" rx="3" fill="#111827"/>',
  headset:'<path d="M44 60C40 26 100 26 96 60" fill="none" stroke="#1f2937" stroke-width="3"/><rect x="38" y="57" width="8" height="15" rx="3" fill="#1f2937"/><path d="M42 72 53 85" stroke="#1f2937" stroke-width="2.5"/><circle cx="54" cy="86" r="3.2" fill="#1f2937"/>',
  uniform:'<path d="M57 104 70 124 83 104Z" fill="#c8283d"/><rect x="24" y="116" width="22" height="6" rx="1" fill="#d8b04a" transform="rotate(-20 35 119)"/><rect x="94" y="116" width="22" height="6" rx="1" fill="#d8b04a" transform="rotate(20 105 119)"/>'
};
const hairBase = c => `<path d="M44 60C37 14 103 14 96 60C94 50 90 45 83 43C75 40 63 40 55 43C49 46 45 50 44 60Z" fill="${c}"/>`;
const hairArt = {
  bald:{back:() => '', front:c => `<path d="M46 64C43 52 45 44 50 41L51 62Z" fill="${c}"/><path d="M94 64C97 52 95 44 90 41L89 62Z" fill="${c}"/>`},
  buzz:{back:() => '', front:hairBase},
  sidepart:{back:() => '', front:c => `<path d="M44 60C37 12 103 12 96 60C95 50 90 43 80 41C70 38 56 44 48 54C46 56 45 58 44 60Z" fill="${c}"/><path d="M60 32C72 27 84 30 89 40" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="2.2" stroke-linecap="round"/>`},
  curly:{back:() => '', front:c => [[48,50],[53,39],[63,33],[75,32],[86,37],[92,47],[70,38]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`).join('')},
  afro:{back:c => `<circle cx="70" cy="50" r="38" fill="${c}"/>`, front:c => `<path d="M47 52C50 38 90 38 93 52C84 44 56 44 47 52Z" fill="${c}"/>`},
  bob:{back:c => `<path d="M41 62C35 22 105 22 99 62L101 102C90 97 50 97 39 102Z" fill="${c}"/>`, front:c => `<path d="M44 60C48 30 94 30 96 54C86 48 62 42 44 60Z" fill="${c}"/>`},
  ponytail:{back:c => `<path d="M92 40C122 44 124 84 108 114C108 88 100 72 92 62Z" fill="${c}"/>`, front:hairBase},
  wavy:{back:c => `<path d="M40 60C34 18 106 18 100 60C108 76 106 92 100 100C96 108 86 106 82 98L58 98C54 106 44 108 40 100C34 92 32 76 40 60Z" fill="${c}"/>`, front:c => `<path d="M43 62C38 18 102 18 97 62C94 50 84 40 70 38C56 40 46 50 43 62Z" fill="${c}"/><path d="M70 38C62 42 52 50 46 60" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2"/>`},
  pixie:{back:() => '', front:c => `<path d="M42 62C33 14 107 10 98 58C96 48 90 40 78 38C62 34 48 44 42 62Z" fill="${c}"/>`},
  hat:{back:() => '', front:() => ''},
  cap:{back:c => `<path d="M92 46C120 52 120 88 106 112C104 86 98 68 92 58Z" fill="${c}"/>`, front:() => `<path d="M44 50C44 20 96 20 96 50Z" fill="#17325c"/><path d="M46 50Q70 44 94 50L100 56Q70 62 40 56Z" fill="#0f2442"/><circle cx="70" cy="36" r="5" fill="#d8b04a"/>`}
};
const beardArt = {
  beard:c => `<path d="M46 64C45 100 95 100 94 64C90 82 80 88 70 88C60 88 50 82 46 64Z" fill="${c}"/>`,
  stubble:c => `<path d="M46 64C45 98 95 98 94 64C90 80 80 86 70 86C60 86 50 80 46 64Z" fill="${c}" opacity=".3"/>`,
  goatee:c => `<path d="M60 80C61 94 79 94 80 80C76 85 64 85 60 80Z" fill="${c}"/>`,
  mustache:c => `<path d="M57 74C63 69 68 73 70 74C72 73 77 69 83 74C78 79 72 77 70 76C68 77 62 79 57 74Z" fill="${c}"/>`
};
const mouths = {smile:'M62 77Q70 84 78 77', grin:'M60 75Q70 88 80 75Z', neutral:'M63 79Q70 80 77 79'};
function roleFigure(key) {
  const look = roleLooks[key] || roleLooks.itadmin, rx = look.rx || 24, ry = look.ry || 28, ink = look.hair;
  const art = hairArt[look.hairStyle] || hairArt.buzz;
  const frames = {round:'<circle cx="61" cy="63" r="8"/><circle cx="79" cy="63" r="8"/><path d="M69 63h2"/>', square:'<rect x="52" y="56" width="17" height="13" rx="3"/><rect x="71" y="56" width="17" height="13" rx="3"/><path d="M69 62h2"/>'};
  const glasses = look.glasses ? `<g fill="none" stroke="#1f2937" stroke-width="2">${frames[look.glasses]}</g>` : '';
  const inner = look.casual ? '' : `<path d="M57 102 70 124 83 102Z" fill="#fff"/><path d="M57 102 70 128 50 150M83 102 70 128 90 150" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="2"/>`;
  const tie = look.tie ? `<path d="M66 108h8l1 6-5 4-5-4Z" fill="${look.tie}"/><path d="M66 114h8l3 30-7 7-7-7Z" fill="${look.tie}"/>` : '';
  const vest = look.vest ? '<path d="M30 170 40 120 57 106 58 170Z M110 170 100 120 83 106 82 170Z" fill="#ff8a1f"/><path d="M36 150h22M82 150h22" stroke="#e8ff6b" stroke-width="4"/>' : '';
  const lanyard = look.lanyard ? '<path d="M58 104 66 140M82 104 74 140" stroke="#c8283d" stroke-width="3"/><rect x="63" y="138" width="14" height="18" rx="2" fill="#fff" stroke="#9fb3c8"/><rect x="66" y="142" width="8" height="3" fill="#c8283d"/>' : '';
  const hardhat = look.extra === 'hardhat' ? '<path d="M42 50C42 20 98 20 98 50Z" fill="#f4f6f9" stroke="#c4cfdc"/><rect x="37" y="47" width="66" height="7" rx="3.5" fill="#e6ebf2" stroke="#c4cfdc"/><rect x="65" y="20" width="10" height="14" fill="#e6ebf2"/>' : '';
  const extra = look.extra === 'hardhat' ? '' : (roleExtras[look.extra] || '');
  const brow = look.brow === 'thick' ? 4 : 2.4;
  const beard = look.beard ? beardArt[look.beard](ink) : '';
  const mouthColor = ['beard'].includes(look.beard) ? '#f1d4bd' : '#7a3b2e';
  return `<div class="person role-fig"><svg viewBox="0 0 140 170" focusable="false" aria-hidden="true">
    ${art.back(ink)}
    <path d="M12 170C12 124 38 102 70 102C102 102 128 124 128 170Z" fill="${look.jacket}"/>
    ${vest}<rect x="60" y="88" width="20" height="20" rx="8" fill="${look.skin}"/>${inner}${tie}${lanyard}
    <circle cx="${70 - rx}" cy="64" r="5" fill="${look.skin}"/><circle cx="${70 + rx}" cy="64" r="5" fill="${look.skin}"/>
    <ellipse cx="70" cy="62" rx="${rx}" ry="${ry}" fill="${look.skin}"/>${art.front(ink)}${beard}
    <path d="M54 55q6-4 12 0M74 55q6-4 12 0" fill="none" stroke="${ink}" stroke-width="${brow}" stroke-linecap="round"/>
    <g fill="#1b2a3a"><circle cx="62" cy="64" r="2.6"/><circle cx="78" cy="64" r="2.6"/></g>${glasses}
    <path d="M70 66v7q-3 2-6 0" fill="none" stroke="rgba(90,50,30,.45)" stroke-width="1.8" stroke-linecap="round"/>
    <path d="${mouths[look.mouth] || mouths.smile}" fill="${look.mouth === 'grin' ? '#fff' : 'none'}" stroke="${mouthColor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    ${hardhat}${extra}
  </svg></div>`;
}
function showOwner(key, itemId) {
  const who = stakeholders.find(entry => entry.key === key);
  if (!who) return;
  const why = (state.items.find(entry => entry.id === itemId) || {}).ownerWhy;
  dialog(t('responsible'), `<div class="owner-pop" data-owner="${escape(who.key)}"><div class="op-fig">${roleFigure(who.key)}</div>
    <div class="op-body"><h3>${localized(who.name)}</h3><p>${localized(who.role)}</p>${why ? `<div class="op-why"><small>${t('whyRole')}</small><p>${localized(why)}</p></div>` : ''}</div></div>`, 'owner');
}

function dialog(title, content, kind = '') {
  modal.dataset.kind = kind;
  modal.innerHTML = `<div class="row"><h2 id="dialog-title">${title}</h2>${button('close','close')}</div>${content}`;
  // Opening a form from inside the action plan reuses the dialog that is already open.
  if (!modal.open) modal.showModal();
}

// Clicking the dimmed background closes any pop-up.
modal.addEventListener('click', event => {
  if (event.target !== modal) return;
  const box = modal.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) modal.close();
});

// Delegate actions because cards are replaced after every saved state change.
document.addEventListener('click', event => {
  if (filterOpen && !event.target.closest('.filter-menu')) setMenu(false);
  const control = event.target.closest('button[data-action]');
  if (!control || !state) return;
  const {action,id} = control.dataset;
  const item = state.items.find(candidate=>candidate.id===id);
  switch (action) {
    case 'lang': if (state.lang !== id) animateEntrance = true; state.lang = id; save(); break;
    case 'menu': setMenu(!filterOpen); break;
    case 'auditor': state.auditor = id; animateCards = true; refocus = `button[data-action="auditor"][data-id="${id}"]`; save(); break;
    case 'owner': showOwner(control.dataset.key, id); break;
    case 'plan': showPlan(); break;
    case 'export': exportPlan(); break;
    case 'done': showDone(); break;
    case 'paste': {
      // Drops the item's standard remedy into the follow-up box; existing text is kept above it.
      const box = control.closest('.field').querySelector('textarea'), std = item.remedy?.[state.lang] ?? '';
      if (!box.value.includes(std)) box.value = box.value.trim() ? box.value.trim() + '\n\n' + std : std;
      const was = isDone(item); item.follow = box.value.trim();
      if (state.hide && !was && isDone(item)) { flipId = item.id; save(); } else { persist(); box.focus(); }
      break;
    }
    case 'reopen': item.outcome = undefined; flipId = item.id; save(); showDone(); break;
    case 'sortset': state.sort = state.sort === control.dataset.value ? 'flow' : control.dataset.value; animateCards = true; refocus = `button[data-value="${control.dataset.value}"]`; save(); break;
    case 'sort': {
      // Click on the track moves the knob one notch toward the side clicked; keyboard presses ping-pong through the notches.
      const box = control.getBoundingClientRect(), rtl = document.documentElement.dir === 'rtl';
      const toward = (event.clientX - box.left) / box.width < .5 !== rtl ? 'desc' : 'asc';
      if (!event.detail) state.sort = state.sort === 'flow' ? (state.lastSide === 'desc' ? 'asc' : 'desc') : 'flow';
      else state.sort = state.sort === 'flow' ? toward : state.sort === toward ? toward : 'flow';
      if (state.sort !== 'flow') state.lastSide = state.sort;
      animateCards = true; refocus = 'button[data-action="sort"]'; save(); break;
    }
    case 'hide': state.hide = !state.hide; refocus = 'button[data-action="hide"]'; save(); break;
    case 'tab': setView(id); break;
    case 'info': showInfo(item); break;
    case 'fullinfo':
      // Open the full reference tables with this item's rows highlighted.
      highlight = {domain:item.domainKey, std:item.standard?.name?.en, clause:item.standard?.clause};
      highlightScroll = true; modal.close();
      if (view === 'info') render(); else setView('info');
      break;
    case 'close': modal.close(); break;
    case 'say': {
      const wrap = control.closest('.say');
      const nowOpen = !wrap.classList.contains('open');
      wrap.classList.toggle('open', nowOpen);
      wrap.querySelectorAll('[aria-expanded]').forEach(node => node.setAttribute('aria-expanded', nowOpen));
      nowOpen ? openSay.add(id) : openSay.delete(id);
      break;
    }
    case 'result':
      if (item.outcome === control.dataset.value) {
        // Clicking the active result undoes it without a prompt.
        item.outcome = undefined; flipId = item.id;
        refocus = `button[data-action="result"][data-id="${id}"][data-value="${control.dataset.value}"]`; save();
      } else confirmResult(item, control.dataset.value);
      break;
    case 'confirm': {
      const value = control.dataset.value;
      modal.close(); item.outcome = value; flipId = item.id;
      refocus = value === 'gap' ? `textarea[data-gap="gapText"][data-id="${id}"]` : `button[data-action="result"][data-id="${id}"][data-value="${value}"]`;
      save(); break;
    }
    case 'goto':
      // Jump to the item from the action plan, clearing filters that could hide it.
      modal.close(); state.auditor = ''; state.selected = []; scrollTarget = id;
      if (view !== 'checklist') { view = 'checklist'; highlight = null; history.pushState(null, '', location.pathname + location.search); }
      save(); break;
  }
});
document.addEventListener('change',event=>{
  const box = event.target;
  if (!state) return;
  if (box.dataset.gap) {
    // Notes save quietly so typing is never interrupted by a rerender.
    const note = state.items.find(candidate => candidate.id === box.dataset.id);
    if (note) {
      const was = isDone(note); note[box.dataset.gap] = box.value.trim();
      // With completed items hidden, an item leaves the list the moment its second note is filled in.
      if (state.hide && was !== isDone(note)) { flipId = note.id; save(); } else persist();
    }
    return;
  }
  if (box.dataset.evidence !== undefined) {
    // Evidence ticks save quietly; the dialog stays open and untouched.
    const holder = state.items.find(candidate => candidate.id === box.dataset.id);
    if (holder) {
      const done = new Set(holder.evidenceDone || []);
      box.checked ? done.add(Number(box.dataset.evidence)) : done.delete(Number(box.dataset.evidence));
      holder.evidenceDone = [...done].sort((a, b) => a - b); persist();
    }
    return;
  }
  if (box.id === 'sort') {
    state.sort = box.value; animateCards = true; refocus = '#sort'; save();
    return;
  }
  if (box.id === 'hide') {
    state.hide = box.checked;
    save();
  } else if (box.dataset.domain) {
    // Domains toggle independently, so any combination can be shown together.
    const key = box.dataset.domain;
    state.selected = box.checked ? [...new Set([...state.selected, key])] : state.selected.filter(selected => selected !== key);
    animateCards = true; refocus = `input[data-domain="${key}"]`; save();
  } else if ('domainAll' in box.dataset) {
    state.selected = [];
    animateCards = true; refocus = 'input[data-domain-all]'; save();
  }
});
// Close the menu from the keyboard, or when focus moves to another control.
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && filterOpen) { setMenu(false); document.querySelector('.menu-toggle')?.focus(); }
});
document.addEventListener('focusout', event => {
  if (filterOpen && event.relatedTarget && !event.relatedTarget.closest?.('.filter-menu')) setMenu(false);
});
start();
