{
const $=id=>document.getElementById(id);
const T={
ru:{name:'Мухамедали',nav1:'Что делаю',nav2:'Проекты',nav3:'Написать',
 h1:'Делаю сайты и ботов для бизнеса в Казахстане',
 lead:'Я fullstack-разработчик из Семея. Днём пишу системы для банков, а для малого бизнеса делаю то, что приносит заявки и экономит время.',
 cta:'Написать мне в Telegram',meta:'В чате рядом можно задать вопрос. Отвечу коротко, как в переписке.',
 online:'обычно отвечаю в течение дня',typing:'печатает…',
 doH:'Что я делаю',expH:'Где я этому научился',big:'2,5+',
 cap:'года в B-APPS, на системах, через которые банки ежедневно проводят документы и процессы',
 intro:'Основная работа у меня DamuBPM, платформа бизнес-процессов для банков и финансовых компаний. Пишу и фронтенд, и бэкенд. На проекте ERAS веду команду младших разработчиков.',
 projH:'Проекты',howH:'Как будем работать',cH:'Расскажите, что нужно сделать',
 cP:'Пары предложений о задаче уже хватит. Я отвечу в течение дня, задам вопросы и назову цену со сроками.',
 title:'Мухамедали — разработчик сайтов и Telegram-ботов в Семее',fName:'Как вас зовут',fContact:'Телефон или Telegram для ответа',fMsg:'Что нужно сделать',fSend:'Отправить заявку',fSending:'Отправляю…',fOk:'Спасибо! Заявка у меня, отвечу в течение дня.',fErr:'Не получилось отправить. Напишите мне в Telegram, ссылка рядом.',fFill:'Заполните все три поля, пожалуйста.',fCopied:'Текст заявки скопирован. Вставьте его в открывшийся чат Telegram.',fLead:'Заявка с сайта',
 note:'Telegram, WhatsApp и Threads пока заглушки.',foot:'Мухамедали Кайрашов, Семей, 2026',
 projH1:'Пет-проект',openSite:'Открыть сайт',openCode:'Код на GitHub',draftMark:'черновик',
 do:[['Сайты и лендинги','Страница под рекламу в Threads или Instagram, сайт компании, каталог. Заявки с формы сразу приходят вам в Telegram.','от нескольких дней'],
  ['Telegram-боты','Запись клиентов, приём заказов, напоминания, ответы на частые вопросы. Можно с мини-приложением внутри Telegram.','бот или Mini App'],
  ['Веб-приложения','Личный кабинет, CRM, админка для учёта заказов. Подходит, если сейчас всё держится на Excel и одном сотруднике.','React, Angular, FastAPI'],
  ['ИИ в вашем деле','Бот, который отвечает клиентам по вашим прайсам и правилам. Я уже собирал такого ассистента для корпоративной системы.','LLM API'],
  ['Интеграции и данные','Связать сайт с 1С или другой системой, настроить отчёты, ускорить медленную базу.','PostgreSQL, REST, SOAP']],
 exp:[['ИИ-ассистент внутри DamuBPM','Сначала модель понимает, о чём вопрос, потом отвечает. Есть роли, права доступа и библиотека промптов.'],
  ['Контроль сроков (SLA)','Сроки считаются в рабочих минутах по производственному календарю, руководитель видит просрочки.'],
  ['Интеграции с 1С и Казпочтой','Данные уходят и приходят сами, статус отправки виден в интерфейсе.'],
  ['Электронный архив','Дерево подразделений и дел, выгрузка в Word, автоархивация раз в год.'],
  ['Электронная подпись','Проверка ЭЦП при подписании: срок действия, отзыв сертификата, право подписи.']],
 steps:[['Вы пишете','Своими словами, без технического задания. Я переспрошу, если что-то непонятно.'],
  ['Договариваемся','Что входит, сколько стоит и к какому числу будет готово. Цена потом не растёт.'],
  ['Я делаю','Раз в несколько дней показываю, что получилось, и вы можете поправить курс.'],
  ['Запускаем','Выкладываю на сервер, подключаю домен, показываю, как пользоваться. После запуска остаюсь на связи.']],
 start:['Салем! Я Мухамедали, разработчик из Семея.','Сделать сайт сложно?','Нет, если понятно, зачем он нужен. Выберите вопрос ниже.'],
 qa:[['Что ты делаешь?','Сайты, ботов в Telegram и веб-приложения. Чаще всего ко мне приходят, когда заявки теряются в директе или учёт ведётся в Excel.'],
  ['Сколько стоит?','Зависит от задачи. Напишите пару слов, что нужно, и в тот же день я скажу цену и сроки.'],
  ['Как быстро?','Простой лендинг займёт несколько дней. Бот или личный кабинет дольше. Точнее скажу, когда пойму задачу.'],
  ['Где посмотреть работы?','Листайте ниже. Самое большое из того, что я делаю, это система для банков, с ней я работаю каждый день.'],
  ['Как с тобой связаться?','Лучше в Telegram, ссылка внизу страницы. WhatsApp тоже подойдёт.']]},
kk:{name:'Мұхамедали',nav1:'Не істеймін',nav2:'Жобалар',nav3:'Жазу',
 h1:'Қазақстандағы бизнеске сайттар мен боттар жасаймын',
 lead:'Мен Семейдегі fullstack-әзірлеушімін. Күндіз банктерге жүйелер жазамын, ал шағын бизнеске өтінім әкелетін және уақытты үнемдейтін шешімдер жасаймын.',
 cta:'Telegram-да жазу',meta:'Қасындағы чатта сұрақ қоюға болады. Хат алмасқандай қысқа жауап беремін.',
 online:'әдетте бір күн ішінде жауап беремін',typing:'жазып жатыр…',
 doH:'Не істеймін',expH:'Мұны қайда үйрендім',big:'2,5+',
 cap:'жыл B-APPS-та, банктер күн сайын құжаттары мен процестерін жүргізетін жүйелерде',
 intro:'Негізгі жұмысым DamuBPM: банктер мен қаржы компанияларына арналған бизнес-процестер платформасы. Фронтендті де, бэкендті де жазамын. ERAS жобасында кіші әзірлеушілер командасын басқарамын.',
 projH:'Жобалар',howH:'Қалай жұмыс істейміз',cH:'Не істеу керек екенін айтыңыз',
 cP:'Тапсырма туралы бір-екі сөйлем жеткілікті. Бір күн ішінде жауап беріп, сұрақтарымды қойып, баға мен мерзімді айтамын.',
 title:'Мұхамедали — Семейдегі сайт пен Telegram-бот әзірлеушісі',fName:'Атыңыз',fContact:'Жауап беру үшін телефон немесе Telegram',fMsg:'Не істеу керек',fSend:'Өтінім жіберу',fSending:'Жіберіп жатырмын…',fOk:'Рақмет! Өтініміңіз келді, бір күн ішінде жауап беремін.',fErr:'Жіберу мүмкін болмады. Telegram-ға жазыңыз, сілтеме қасында.',fFill:'Үш өрісті де толтырыңыз.',fCopied:'Өтінім мәтіні көшірілді. Ашылған Telegram чатына қойыңыз.',fLead:'Сайттан өтінім',
 note:'Telegram, WhatsApp және Threads сілтемелері әзірге уақытша.',foot:'Мұхамедали Қайрашов, Семей, 2026',
 projH1:'Жеке жоба',openSite:'Сайтты ашу',openCode:'GitHub-тағы код',draftMark:'жоба нұсқасы',
 do:[['Сайттар мен лендингтер','Threads не Instagram жарнамасына арналған бет, компания сайты, каталог. Формадағы өтінімдер бірден Telegram-ыңызға келеді.','бірнеше күннен'],
  ['Telegram-боттар','Клиенттерді жазу, тапсырыс қабылдау, еске салу, жиі қойылатын сұрақтарға жауап. Telegram ішіндегі мини-қосымшамен де жасауға болады.','бот немесе Mini App'],
  ['Веб-қосымшалар','Жеке кабинет, CRM, тапсырыстарды есепке алатын админка. Қазір бәрі Excel мен бір қызметкерге сүйеніп тұрса, сізге керек нәрсе осы.','React, Angular, FastAPI'],
  ['Ісіңізге жасанды интеллект','Сіздің прайс пен ережелеріңіз бойынша клиенттерге жауап беретін бот. Мұндай ассистентті корпоративтік жүйе үшін жасап көргенмін.','LLM API'],
  ['Интеграциялар мен деректер','Сайтты 1С-пен немесе басқа жүйемен байланыстыру, есептерді баптау, баяу дерекқорды жылдамдату.','PostgreSQL, REST, SOAP']],
 exp:[['DamuBPM ішіндегі ЖИ-ассистент','Модель алдымен сұрақтың не туралы екенін анықтайды, содан кейін жауап береді. Рөлдер, қолжетімділік құқықтары және промпттар кітапханасы бар.'],
  ['Мерзімдерді бақылау (SLA)','Мерзімдер өндірістік күнтізбе бойынша жұмыс минуттарымен есептеледі, басшы мерзімі өткен тапсырмаларды көреді.'],
  ['1С және Қазпоштамен интеграция','Деректер өздігінен жіберіліп, қабылданады, жіберу мәртебесі интерфейсте көрінеді.'],
  ['Электрондық мұрағат','Бөлімшелер мен істер ағашы, Word-қа жүктеу, жылына бір рет автоматты мұрағаттау.'],
  ['Электрондық қолтаңба','Қол қою кезінде ЭЦҚ-ны тексеру: мерзімі, сертификаттың кері қайтарылуы, қол қою құқығы.']],
 steps:[['Сіз жазасыз','Өз сөзіңізбен, техникалық тапсырмасыз. Түсініксіз жері болса, қайта сұраймын.'],
  ['Келісеміз','Не кіреді, қанша тұрады және қай күнге дайын болады. Баға кейін өспейді.'],
  ['Мен жасаймын','Бірнеше күн сайын не дайын болғанын көрсетемін, сіз бағытты түзете аласыз.'],
  ['Іске қосамыз','Серверге шығарамын, доменді қосамын, қалай қолдану керегін көрсетемін. Іске қосқаннан кейін де байланыста боламын.']],
 start:['Сәлем! Мен Мұхамедали, Семейдегі әзірлеушімін.','Сайт жасау қиын ба?','Не үшін керек екені түсінікті болса, қиын емес. Төменнен сұрақ таңдаңыз.'],
 qa:[['Не істейсің?','Сайттар, Telegram-боттар және веб-қосымшалар жасаймын. Көбіне өтінімдер директте жоғалып жатқанда немесе есеп Excel-де жүргізілгенде хабарласады.'],
  ['Қанша тұрады?','Тапсырмаға байланысты. Не керек екенін бір-екі сөзбен жазыңыз, сол күні бағасы мен мерзімін айтамын.'],
  ['Қанша уақыт кетеді?','Қарапайым лендинг бірнеше күн алады. Бот немесе жеке кабинет ұзағырақ. Тапсырманы түсінген соң нақтырақ айтамын.'],
  ['Жұмыстарыңды қайдан көремін?','Төмен қарай айналдырыңыз. Ең үлкені банктерге арналған жүйе, онымен күн сайын жұмыс істеймін.'],
  ['Саған қалай хабарласамын?','Telegram-ға жазған дұрыс, сілтеме беттің төменгі жағында. WhatsApp та болады.']]},
en:{name:'Mukhamedali',nav1:'What I do',nav2:'Projects',nav3:'Contact',
 h1:'I build websites and bots for businesses in Kazakhstan',
 lead:"I'm a fullstack developer from Semey. By day I build systems for banks. For small businesses I make things that bring in leads and save time.",
 cta:'Message me on Telegram',meta:"Ask me something in the chat. I'll keep it short, like a real conversation.",
 online:'usually replies within a day',typing:'typing…',
 doH:'What I do',expH:'Where I learned this',big:'2.5+',
 cap:'years at B-APPS, on systems banks use every day to run their documents and processes',
 intro:'My main work is DamuBPM, a business process platform for banks and financial companies. I write both the frontend and the backend. On the ERAS project I lead a team of junior developers.',
 projH:'Projects',howH:"How we'll work",cH:'Tell me what you need',
 cP:"A couple of sentences about the task is enough. I'll reply within a day, ask a few questions and give you a price and a deadline.",
 title:'Mukhamedali — websites and Telegram bots, Semey',fName:'Your name',fContact:'Phone or Telegram for my reply',fMsg:'What do you need',fSend:'Send request',fSending:'Sending…',fOk:"Thanks! I've got your request and will reply within a day.",fErr:"Couldn't send it. Please message me on Telegram, the link is next to the form.",fFill:'Please fill in all three fields.',fCopied:'Your request is copied. Paste it into the Telegram chat that just opened.',fLead:'Request from the website',
 note:'Telegram, WhatsApp and Threads links are placeholders for now.',foot:'Mukhamedali Kairashov, Semey, 2026',
 projH1:'Side project',openSite:'Open the site',openCode:'Code on GitHub',draftMark:'draft',
 do:[['Websites and landing pages','A page for your Threads or Instagram ads, a company site, a catalog. Form requests land straight in your Telegram.','from a few days'],
  ['Telegram bots','Client booking, order intake, reminders, answers to common questions. Can include a mini app inside Telegram.','bot or Mini App'],
  ['Web apps','Client portals, CRM, an admin panel for orders. Useful when everything currently runs on Excel and one employee.','React, Angular, FastAPI'],
  ['AI for your business','A bot that answers clients using your prices and rules. I have already built an assistant like this for a corporate system.','LLM API'],
  ['Integrations and data','Connect your site to 1C or another system, set up reports, speed up a slow database.','PostgreSQL, REST, SOAP']],
 exp:[['AI assistant inside DamuBPM',"The model first works out what the question is about, then answers. It has roles, access permissions and a prompt library."],
  ['Deadline tracking (SLA)','Deadlines are counted in working minutes against the business calendar, and managers see what is overdue.'],
  ['1C and Kazpost integrations','Data goes out and comes in on its own, and the sending status shows in the interface.'],
  ['Electronic archive','A tree of departments and case files, export to Word, automatic archiving once a year.'],
  ['E-signatures','Checks at signing time: certificate expiry, revocation and signing authority.']],
 steps:[['You write to me',"In your own words, no technical spec needed. I'll ask if something is unclear."],
  ['We agree',"What's included, what it costs and when it'll be ready. The price doesn't grow later."],
  ['I build','Every few days I show you what is done, so you can steer.'],
  ['We launch','I deploy it, connect the domain and show you how to use it. I stay in touch after launch.']],
 start:["Hi! I'm Mukhamedali, a developer from Semey.",'Is building a website hard?',"Not if it's clear what it's for. Pick a question below."],
 qa:[['What do you do?','Websites, Telegram bots and web apps. People usually come to me when leads get lost in DMs or the bookkeeping lives in Excel.'],
  ['How much does it cost?',"Depends on the task. Send me a few words about what you need and I'll give you a price and timeline the same day."],
  ['How long does it take?',"A simple landing page takes a few days. A bot or a client portal takes longer. I'll be more precise once I understand the task."],
  ['Where can I see your work?','Scroll down. The biggest thing I work on is a system for banks, every day.'],
  ['How do I reach you?','Telegram is best, the link is at the bottom of the page. WhatsApp works too.']]}
};

const pics={
 hub:'<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#17222a"/><rect x="34" y="30" width="252" height="150" rx="12" fill="#22313b"/><rect x="34" y="30" width="252" height="22" rx="12" fill="#2d404c"/><circle cx="50" cy="41" r="4" fill="#ffcc33"/><rect x="50" y="68" width="70" height="96" rx="8" fill="#0f4c5c"/><rect x="132" y="68" width="138" height="12" rx="6" fill="#ffcc33"/><rect x="132" y="90" width="110" height="8" rx="4" fill="#7c9aa3"/><rect x="132" y="106" width="124" height="8" rx="4" fill="#7c9aa3"/><rect x="132" y="130" width="138" height="34" rx="10" fill="#d9ecef"/><rect x="144" y="143" width="70" height="8" rx="4" fill="#17222a"/></svg>',
 taxi:'<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#ffcc33"/><path d="M-10 150 C70 120 120 170 200 140 S300 110 330 130" stroke="#fff3c4" stroke-width="16" fill="none"/><rect x="118" y="16" width="84" height="170" rx="16" fill="#17222a"/><rect x="125" y="30" width="70" height="132" rx="8" fill="#d9ecef"/><path d="M138 140 C150 110 172 118 182 70" stroke="#0f4c5c" stroke-width="4" fill="none" stroke-dasharray="6 5"/><circle cx="138" cy="140" r="6" fill="#17222a"/><path d="M182 52 a10 10 0 0 1 10 10 c0 9 -10 18 -10 18 s-10 -9 -10 -18 a10 10 0 0 1 10 -10z" fill="#ffcc33" stroke="#17222a" stroke-width="3"/></svg>',
 map:'<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#d9ecef"/><g stroke="#fff" stroke-width="7"><path d="M0 40h320M0 160h320M80 0v200M240 0v200M0 100h120"/></g><path d="M-10 80 C80 70 130 140 220 116 C270 104 300 130 330 124" stroke="#0f4c5c" stroke-width="26" fill="none" opacity=".85"/><path d="M150 46 a14 14 0 0 1 28 0 c0 13 -14 26 -14 26 s-14 -13 -14 -26z" fill="#17222a"/><circle cx="164" cy="46" r="5" fill="#ffcc33"/><circle cx="262" cy="150" r="8" fill="#ffcc33" stroke="#17222a" stroke-width="3"/><circle cx="66" cy="140" r="8" fill="#ffcc33" stroke="#17222a" stroke-width="3"/></svg>'
};

/* Проекты. Чтобы добавить проект:
   1. Скопируйте запись-черновик ниже и заполните тексты на трёх языках: [название, описание, стек].
   2. Скриншот положите в папку img/projects/ (лучше 1600×1000, формат .webp или .jpg) и укажите путь в img.
      Без скриншота показывается рисунок из pics по ключу pic.
   3. site и code: ссылки на сайт и на код. Пустая строка = кнопка не показывается.
   4. Уберите draft:true, чтобы проект появился на сайте.
   Черновики видны только по адресу с ?draft в конце, например /portfolio/?draft */
const P=[
 {pic:'taxi',img:'',site:'',code:'',
  ru:['Жол такси','Тренировочный клон Яндекс Go: заказ, карта, маршрут. Делаю для себя, чтобы разобраться в мобильной разработке.','Android, карты'],
  kk:['Жол такси','Яндекс Go-ның жаттығу көшірмесі: тапсырыс, карта, маршрут. Мобильді әзірлеуді меңгеру үшін өзіме жасап жүрмін.','Android, карталар'],
  en:['Zhol Taxi','A practice clone of Yandex Go: ordering, map, route. I build it for myself to learn mobile development.','Android, maps']},
 {draft:true,pic:'hub',img:'',site:'https://kokonaihub.com',code:'',
  ru:['kokonaihub.com','ЗАПОЛНИТЬ: что это за проект, для кого и какую задачу решает. Два предложения.','ЗАПОЛНИТЬ: стек'],
  kk:['kokonaihub.com','ТОЛТЫРУ: жоба не туралы, кімге арналған, қандай мәселені шешеді.','ТОЛТЫРУ: стек'],
  en:['kokonaihub.com','TO FILL: what the project is, who it is for and what problem it solves.','TO FILL: stack']},
 {draft:true,pic:'map',img:'',site:'',code:'',
  ru:['Название проекта','ЗАПОЛНИТЬ: проект для клиента или свой. Что сделали и какой результат получил заказчик.','ЗАПОЛНИТЬ: стек'],
  kk:['Жоба атауы','ТОЛТЫРУ: клиентке не өзіңізге арналған жоба. Не жасалды, тапсырыс беруші қандай нәтиже алды.','ТОЛТЫРУ: стек'],
  en:['Project name','TO FILL: client or own project. What was built and what result the client got.','TO FILL: stack']}
];
const showDrafts=new URLSearchParams(location.search).has('draft');
const projects=()=>P.filter(p=>showDrafts||!p.draft);
const projCard=(p,t)=>{
  const [title,desc,stack]=p[L];
  const pic=p.img?`<img src="${p.img}" alt="${title}" loading="lazy" width="1600" height="1000">`:pics[p.pic]||'';
  const links=[p.site&&`<a class="go" href="${p.site}" target="_blank" rel="noopener">${t.openSite}</a>`,p.code&&`<a class="go" href="${p.code}" target="_blank" rel="noopener">${t.openCode}</a>`].filter(Boolean).join('');
  return `<article class="p${p.draft?' draft':''}"><div class="pic">${pic}</div><div>${p.draft?`<span class="tag">${t.draftMark}</span>`:''}<h3>${title}</h3><p>${desc}</p><div class="stack">${stack}</div>${links?`<div class="golinks">${links}</div>`:''}</div></article>`;
};

const msgs=$('msgs'),chips=$('chips');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let L='ru',busy=false,timer=0;
const add=(t,c)=>{const d=document.createElement('div');d.className='m '+c;d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d};

function render(lang){
  L=T[lang]?lang:'ru';const t=T[L];
  document.documentElement.lang=L==='kk'?'kk':L;
  document.title=t.title;
  for(const el of document.querySelectorAll('[data-i]'))if(t[el.dataset.i]!=null)el.textContent=t[el.dataset.i];
  for(const b of document.querySelectorAll('#lang button'))b.setAttribute('aria-pressed',b.dataset.l===L);
  $('doList').innerHTML=t.do.map(d=>`<div class="row"><h3>${d[0]}</h3><p>${d[1]}</p><span>${d[2]}</span></div>`).join('');
  $('expList').innerHTML=t.exp.map(e=>`<li><b>${e[0]}</b><span>${e[1]}</span></li>`).join('');
  const pr=projects();
  $('projH').textContent=pr.length>1?t.projH:t.projH1;
  $('projList').innerHTML=pr.map(p=>projCard(p,t)).join('');
  $('steps').innerHTML=t.steps.map(s=>`<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join('');
  clearTimeout(timer);busy=false;msgs.textContent='';
  add(t.start[0],'a');add(t.start[1],'q');add(t.start[2],'a');
  chips.innerHTML=t.qa.map((x,i)=>`<button type="button" id="q${i}" data-i2="${i}">${x[0]}</button>`).join('');
  try{localStorage.setItem('lang',L)}catch(e){}
}

chips.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||busy||b.disabled)return;
  const [q,a]=T[L].qa[+b.dataset.i2];b.disabled=true;busy=true;
  add(q,'q');
  if(calm){add(a,'a');busy=false;return}
  const tp=add(T[L].typing,'a t');
  timer=setTimeout(()=>{tp.remove();add(a,'a');busy=false},700);
});
$('lang').addEventListener('click',e=>{const b=e.target.closest('button');if(b)render(b.dataset.l)});

/* Форма заявки */
const form=$('leadForm'),fstat=$('formStatus');
const TG='https://t.me/username';
form.addEventListener('submit',async e=>{
  e.preventDefault();const t=T[L];
  const d=Object.fromEntries(new FormData(form));
  if(d.website)return; // бот заполнил скрытое поле
  for(const k of ['name','contact','message'])d[k]=(d[k]||'').trim();
  if(!d.name||!d.contact||!d.message){fstat.className='status err';fstat.textContent=t.fFill;return}
  const btn=form.querySelector('button');
  const ep=form.dataset.endpoint;
  if(!ep){
    const text=`${t.fLead}\n${d.name}\n${d.contact}\n\n${d.message}`;
    try{await navigator.clipboard.writeText(text)}catch(_){}
    window.open(TG,'_blank','noopener');
    fstat.className='status ok';fstat.textContent=t.fCopied;return;
  }
  btn.disabled=true;btn.textContent=t.fSending;fstat.className='status';fstat.textContent='';
  try{
    const r=await fetch(ep,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:d.name,contact:d.contact,message:d.message,lang:L,page:location.href})});
    if(!r.ok)throw new Error(r.status);
    form.reset();fstat.className='status ok';fstat.textContent=t.fOk;
  }catch(_){fstat.className='status err';fstat.textContent=t.fErr}
  finally{btn.disabled=false;btn.textContent=t.fSend}
});

let saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
render(saved||'ru');
}
