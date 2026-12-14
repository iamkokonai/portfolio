{
const $=id=>document.getElementById(id);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const T={
ru:{name:'Мухамедали',nav1:'Что делаю',nav2:'Проекты',nav3:'Написать',
 h1:'Делаю сайты и ботов для бизнеса в Казахстане',
 lead:'Я fullstack-разработчик из Семея. Днём пишу системы для банков, а для малого бизнеса делаю то, что приносит заявки и экономит время.',
 night:'Семей засыпает. Ваш бот продолжает принимать заявки.',mf:'Сайт, который просто висит в интернете, ничего не даёт. Я делаю так, чтобы он приводил клиентов, отвечал им даже ночью и экономил ваше время.',faqH:'Спросите сами',ghH:'Код на GitHub',ghLoad:'Загружаю репозитории…',ghAll:'Все репозитории на GitHub',cta:'Рассказать о задаче',meta:'В чате можно задать вопрос. Отвечу коротко, как в переписке.',where:'Семей, Казахстан · беру заказы',doLead:'Нажмите на услугу, откроется живой пример.',fHello:'Салем! Как вас зовут и чем помочь?',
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
  ['Где посмотреть работы?','Листайте ниже, там живые примеры. Самое большое из того, что я делаю, это система для банков, с ней я работаю каждый день.'],
  ['Как с тобой связаться?','Лучше в Telegram, ссылка внизу страницы. WhatsApp тоже подойдёт.']]},
kk:{name:'Мұхамедали',nav1:'Не істеймін',nav2:'Жобалар',nav3:'Жазу',
 h1:'Қазақстандағы бизнеске сайттар мен боттар жасаймын',
 lead:'Мен Семейдегі fullstack-әзірлеушімін. Күндіз банктерге жүйелер жазамын, ал шағын бизнеске өтінім әкелетін және уақытты үнемдейтін шешімдер жасаймын.',
 night:'Семей ұйықтап жатыр. Ал сіздің ботыңыз өтінім қабылдауды жалғастырады.',mf:'Интернетте жай ғана тұрған сайт ештеңе бермейді. Мен оның клиент әкелуін, түнде де жауап беруін және уақытыңызды үнемдеуін қамтамасыз етемін.',faqH:'Өзіңіз сұраңыз',ghH:'GitHub-тағы код',ghLoad:'Репозиторийлерді жүктеп жатырмын…',ghAll:'GitHub-тағы барлық репозиторий',cta:'Тапсырма туралы айту',meta:'Чатта сұрақ қоюға болады. Хат алмасқандай қысқа жауап беремін.',where:'Семей, Қазақстан · тапсырыс қабылдаймын',doLead:'Қызметті басыңыз, тірі мысал ашылады.',fHello:'Сәлем! Атыңыз кім және немен көмектесейін?',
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
 night:'Semey falls asleep. Your bot keeps taking orders.',mf:'A website that just sits on the internet does nothing for you. I make sure it brings in clients, answers them even at night and saves your time.',faqH:'Ask me yourself',ghH:'Code on GitHub',ghLoad:'Loading repositories…',ghAll:'All repositories on GitHub',cta:'Tell me about your task',meta:"Ask me something in the chat. I'll keep it short, like a real conversation.",where:'Semey, Kazakhstan · taking orders',doLead:'Click a service to open a live example.',fHello:'Hi! What is your name and how can I help?',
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
 taxi:'<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#123540"/><path d="M-10 150 C70 120 120 170 200 140 S300 110 330 130" stroke="#1d4d5a" stroke-width="16" fill="none"/><rect x="118" y="16" width="84" height="170" rx="16" fill="#17222a"/><rect x="125" y="30" width="70" height="132" rx="8" fill="#d9ecef"/><path d="M138 140 C150 110 172 118 182 70" stroke="#0f4c5c" stroke-width="4" fill="none" stroke-dasharray="6 5"/><circle cx="138" cy="140" r="6" fill="#17222a"/><path d="M182 52 a10 10 0 0 1 10 10 c0 9 -10 18 -10 18 s-10 -9 -10 -18 a10 10 0 0 1 10 -10z" fill="#ffcc33" stroke="#17222a" stroke-width="3"/></svg>',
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
/* Репозитории с GitHub: подтягиваются сами, без форков. Кэш на час. */
const GH_USER='iamkokonai';
let ghRepos=null;
async function loadGh(){
  try{const c=JSON.parse(localStorage.getItem('gh')||'null');if(c&&Date.now()-c.t<36e5){ghRepos=c.r;return}}catch(_){}
  try{const r=await fetch(`https://api.github.com/users/${GH_USER}/repos?sort=pushed&per_page=30`);if(!r.ok)throw 0;
    ghRepos=(await r.json()).filter(x=>!x.fork&&!x.archived&&x.name.toLowerCase()!==GH_USER).map(x=>({n:x.name,d:x.description||'',l:x.language||'',s:x.stargazers_count,u:x.html_url,h:x.homepage||'',p:x.pushed_at}));
    try{localStorage.setItem('gh',JSON.stringify({t:Date.now(),r:ghRepos}))}catch(_){}}catch(_){ghRepos=[]}
}
function ghRender(){
  const box=$('ghList');if(!box)return;const t=T[L];
  if(ghRepos===null){box.innerHTML=`<p class="ghmute">${esc(t.ghLoad)}</p>`;return}
  if(!ghRepos.length){box.innerHTML=`<p class="ghmute"><a href="https://github.com/${GH_USER}">${esc(t.ghAll)}</a></p>`;return}
  const loc=L==='en'?'en-GB':L==='kk'?'kk-KZ':'ru-RU';
  box.innerHTML=ghRepos.map(r=>`<a class="ghrow" href="${esc(r.h||r.u)}" target="_blank" rel="noopener"><span class="ghn">${esc(r.n)}</span><span class="ghd">${esc(r.d)}</span><span class="ghm">${esc([r.l,r.s?'★ '+r.s:'',new Date(r.p).toLocaleDateString(loc,{month:'short',year:'numeric'})].filter(Boolean).join(' · '))}</span></a>`).join('')+`<a class="ghall" href="https://github.com/${GH_USER}" target="_blank" rel="noopener">${esc(t.ghAll)} →</a>`;
}
loadGh().then(ghRender);
const showDrafts=new URLSearchParams(location.search).has('draft');
const projects=()=>P.filter(p=>showDrafts||!p.draft);
const projCard=(p,t)=>{
  const [title,desc,stack]=p[L];
  const pic=p.img?`<img src="${p.img}" alt="${title}" loading="lazy" width="1600" height="1000">`:pics[p.pic]||'';
  const links=[p.site&&`<a class="go" href="${p.site}" target="_blank" rel="noopener">${t.openSite}</a>`,p.code&&`<a class="go" href="${p.code}" target="_blank" rel="noopener">${t.openCode}</a>`].filter(Boolean).join('');
  return `<article class="p${p.draft?' draft':''}"><div class="pic">${pic}</div><div>${p.draft?`<span class="tag">${t.draftMark}</span>`:''}<h3>${title}</h3><p>${desc}</p><div class="stack">${stack.split(', ').map(x=>`<span>${x}</span>`).join('')}</div>${links?`<div class="golinks">${links}</div>`:''}</div></article>`;
};

/* Живые примеры услуг. Данные выдуманы, это демонстрация. */
const D={
ru:{mark:'Пример, данные выдуманы.',
 site:{url:'tort-semey.kz',h:'Торты на заказ в Семее',p:'Оставьте заявку, перезвоним за 10 минут.',name:'Айгерим',what:'Торт на 12 человек, на субботу',send:'Отправить заявку',tt:'Новая заявка с сайта',tx:'Айгерим: торт на 12 человек, на субботу',cap:'Лендинг кондитерской. Заявка сразу прилетает владельцу в Telegram.'},
 bot:{url:'Telegram · @barber_semey_bot',hi:'Здравствуйте! На какое время записать вас на стрижку?',times:['10:00','12:30','15:00','18:30'],ok:'Записал вас на {t}. Напомню за час до визита.',again:'Записаться ещё раз',cap:'Бот барбершопа: запись без звонков и напоминания клиентам.'},
 app:{url:'crm.example.kz/orders',h:'Заказы на сегодня',rows:[['#1041','Айгерим','Торт, 12 персон'],['#1042','Данияр','Капкейки, 24 шт'],['#1043','Алия','Торт, 8 персон'],['#1044','Ерлан','Чизкейк']],st:['Новый','В работе','Готов'],done:'Готово {n} из {m}',cap:'Мини-CRM вместо Excel. Нажмите на статус заказа, чтобы его сменить.'},
 ai:{url:'Telegram · ассистент кондитерской',price:[['Бисквитный торт, за персону','1 500 ₸'],['Доставка по Семею','1 000 ₸'],['Надпись на торте','бесплатно']],qs:[['Сколько будет торт на 12 человек с доставкой?','По прайсу: 12 × 1 500 ₸ = 18 000 ₸ и доставка 1 000 ₸. Итого 19 000 ₸.'],['Можно надпись «С днём рождения»?','Да, надпись бесплатная. Укажите текст в заказе.']],cap:'Бот отвечает клиентам по вашему прайсу и правилам, а не выдумывает.'},
 integ:{url:'Сайт ↔ 1С',a:'Сайт',as:'заказы',b:'1С',bs:'учёт',btn:'Синхронизировать',log:['Заказ #1041 → 1С','Остатки ← 1С','Заказ #1042 → 1С'],ok:'готово',idle:'Нажмите кнопку, и заказы с сайта уйдут в 1С.',cap:'Данные ходят между системами сами, руками ничего переносить не нужно.'}},
kk:{mark:'Мысал, деректер ойдан алынған.',
 site:{url:'tort-semey.kz',h:'Семейде тапсырыспен торттар',p:'Өтінім қалдырыңыз, 10 минутта хабарласамыз.',name:'Айгерім',what:'12 адамға торт, сенбіге',send:'Өтінім жіберу',tt:'Сайттан жаңа өтінім',tx:'Айгерім: 12 адамға торт, сенбіге',cap:'Кондитерлік лендингі. Өтінім иесінің Telegram-ына бірден келеді.'},
 bot:{url:'Telegram · @barber_semey_bot',hi:'Сәлеметсіз бе! Шаш алуға қай уақытқа жазайын?',times:['10:00','12:30','15:00','18:30'],ok:'Сізді {t}-ге жаздым. Келуіңізге бір сағат қалғанда еске саламын.',again:'Қайта жазылу',cap:'Барбершоп боты: қоңыраусыз жазылу және клиенттерге еске салу.'},
 app:{url:'crm.example.kz/orders',h:'Бүгінгі тапсырыстар',rows:[['#1041','Айгерім','Торт, 12 адам'],['#1042','Данияр','Капкейк, 24 дана'],['#1043','Әлия','Торт, 8 адам'],['#1044','Ерлан','Чизкейк']],st:['Жаңа','Жұмыста','Дайын'],done:'{m} тапсырыстың {n} дайын',cap:'Excel-дің орнына шағын CRM. Мәртебені ауыстыру үшін оны басыңыз.'},
 ai:{url:'Telegram · кондитерлік ассистенті',price:[['Бисквит торт, бір адамға','1 500 ₸'],['Семей бойынша жеткізу','1 000 ₸'],['Торттағы жазу','тегін']],qs:[['12 адамға торт жеткізумен қанша болады?','Прайс бойынша: 12 × 1 500 ₸ = 18 000 ₸ және жеткізу 1 000 ₸. Барлығы 19 000 ₸.'],['«Туған күніңмен» деп жазуға бола ма?','Иә, жазу тегін. Мәтінін тапсырысқа жазыңыз.']],cap:'Бот клиенттерге ойдан емес, сіздің прайс пен ережелеріңіз бойынша жауап береді.'},
 integ:{url:'Сайт ↔ 1С',a:'Сайт',as:'тапсырыстар',b:'1С',bs:'есеп',btn:'Синхрондау',log:['Тапсырыс #1041 → 1С','Қалдықтар ← 1С','Тапсырыс #1042 → 1С'],ok:'дайын',idle:'Батырманы басыңыз, сайттағы тапсырыстар 1С-ке кетеді.',cap:'Деректер жүйелер арасында өздігінен жүреді, қолмен көшірудің қажеті жоқ.'}},
en:{mark:'Example, the data is made up.',
 site:{url:'tort-semey.kz',h:'Custom cakes in Semey',p:"Leave a request and we'll call back in 10 minutes.",name:'Aigerim',what:'Cake for 12 people, for Saturday',send:'Send request',tt:'New request from the website',tx:'Aigerim: cake for 12 people, for Saturday',cap:'A bakery landing page. Requests land in the owner’s Telegram right away.'},
 bot:{url:'Telegram · @barber_semey_bot',hi:'Hello! What time should I book your haircut for?',times:['10:00','12:30','15:00','18:30'],ok:"You're booked for {t}. I'll remind you an hour before.",again:'Book again',cap:'A barbershop bot: booking without phone calls, plus reminders.'},
 app:{url:'crm.example.kz/orders',h:"Today's orders",rows:[['#1041','Aigerim','Cake, 12 people'],['#1042','Daniyar','Cupcakes, 24 pcs'],['#1043','Aliya','Cake, 8 people'],['#1044','Yerlan','Cheesecake']],st:['New','In progress','Done'],done:'{n} of {m} done',cap:'A small CRM instead of Excel. Click an order status to change it.'},
 ai:{url:'Telegram · bakery assistant',price:[['Sponge cake, per person','1,500 ₸'],['Delivery in Semey','1,000 ₸'],['Writing on the cake','free']],qs:[['How much is a cake for 12 with delivery?','By the price list: 12 × 1,500 ₸ = 18,000 ₸ plus 1,000 ₸ delivery. 19,000 ₸ in total.'],['Can you write “Happy birthday” on it?','Yes, writing is free. Add the text to your order.']],cap:'The bot answers clients from your price list and rules instead of making things up.'},
 integ:{url:'Website ↔ 1C',a:'Website',as:'orders',b:'1C',bs:'accounting',btn:'Sync now',log:['Order #1041 → 1C','Stock ← 1C','Order #1042 → 1C'],ok:'done',idle:'Press the button and website orders go to 1C.',cap:'Data moves between systems on its own, nobody copies it by hand.'}}
};
const SV=['site','bot','app','ai','integ'];
const ICO={
 site:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/></svg>',
 bot:'<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9 12h.01M12 12h.01M15 12h.01"/></svg>',
 app:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
 ai:'<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>',
 integ:'<svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>'
};
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cur='site',appSt=[2,1,0,0];
const bar=u=>`<div class="bar"><i></i><i></i><i></i><u>${esc(u)}</u></div>`;
const tgMsg=(t,c)=>`<div class="m ${c}">${esc(t)}</div>`;
function demo(){
  const d=D[L],k=cur,x=d[k];let h='';
  if(k==='site')h=`<div class="dbody"><h4>${esc(x.h)}</h4><p>${esc(x.p)}</p><input class="inp" id="dName" value="${esc(x.name)}" aria-label="name"><input class="inp" id="dWhat" value="${esc(x.what)}" aria-label="order"><button class="dbtn" id="dSend">${esc(x.send)}</button></div>`;
  if(k==='bot')h=`<div class="dbody"><div class="tg" id="dChat">${tgMsg(x.hi,'a')}<div class="row2" id="dTimes">${x.times.map(t=>`<button class="dbtn alt" data-t="${t}">${t}</button>`).join('')}</div></div></div>`;
  if(k==='app'){const n=appSt.filter(v=>v===2).length;h=`<div class="dbody"><h4>${esc(x.h)}</h4><div class="meter"><b style="width:${n/appSt.length*100}%"></b></div><p>${esc(x.done.replace('{n}',n).replace('{m}',appSt.length))}</p><div class="tbl">${x.rows.map((r,i)=>`<div class="tr"><small>${r[0]}</small><span>${esc(r[1])} · ${esc(r[2])}</span><button class="pill s${appSt[i]}" data-r="${i}">${esc(x.st[appSt[i]])}</button></div>`).join('')}</div></div>`}
  if(k==='ai')h=`<div class="dbody"><div class="price">${x.price.map(p=>`<div><span>${esc(p[0])}</span><b>${esc(p[1])}</b></div>`).join('')}</div><div class="tg" id="dChat"></div><div class="row2">${x.qs.map((q,i)=>`<button class="dbtn alt" data-q="${i}">${esc(q[0])}</button>`).join('')}</div></div>`;
  if(k==='integ')h=`<div class="dbody"><div class="nodes"><div class="node">${esc(x.a)}<small>${esc(x.as)}</small></div><div class="pipe" id="dPipe"><b></b><b></b><b></b></div><div class="node">${esc(x.b)}<small>${esc(x.bs)}</small></div></div><button class="dbtn" id="dSync">${esc(x.btn)}</button><div class="log" id="dLog"><div>${esc(x.idle)}</div></div></div>`;
  $('win').innerHTML=bar(x.url)+h;
  $('dcap').innerHTML=`<b>${esc(x.cap)}</b> ${esc(d.mark)}`;
}
let dt=0;
document.addEventListener('click',e=>{
  if(!e.target.closest('#win'))return;const b=e.target.closest('button');if(!b)return;const x=D[L][cur];clearTimeout(dt);
  if(b.id==='dSend'){$('win').querySelector('.toast')?.remove();$('win').insertAdjacentHTML('beforeend',`<div class="toast"><i>✈</i><div><small>Telegram · ${esc(x.tt)}</small>${esc($('dName').value)}: ${esc($('dWhat').value)}</div></div>`);}
  if(b.dataset.t){const c=$('dChat');$('dTimes').remove();c.insertAdjacentHTML('beforeend',tgMsg(b.dataset.t,'q'));dt=setTimeout(()=>{c.insertAdjacentHTML('beforeend',tgMsg(x.ok.replace('{t}',b.dataset.t),'a')+`<div class="row2"><button class="dbtn alt" id="dAgain">${esc(x.again)}</button></div>`)},calm?0:600)}
  if(b.id==='dAgain')demo();
  if(b.dataset.r){appSt[+b.dataset.r]=(appSt[+b.dataset.r]+1)%3;demo();$('win').querySelector(`[data-r="${b.dataset.r}"]`).focus()}
  if(b.dataset.q){const [q,a]=x.qs[+b.dataset.q],c=$('dChat');c.innerHTML=tgMsg(q,'q')+tgMsg(T[L].typing,'a t');dt=setTimeout(()=>{c.innerHTML=tgMsg(q,'q')+tgMsg(a,'a')},calm?0:800)}
  if(b.id==='dSync'){const p=$('dPipe'),lg=$('dLog');p.classList.add('go');b.disabled=true;lg.innerHTML='';let i=0;
    const step=()=>{if(i<x.log.length){lg.insertAdjacentHTML('beforeend',`<div>${esc(x.log[i])} · <b>${esc(x.ok)}</b></div>`);i++;dt=setTimeout(step,calm?0:700)}else{p.classList.remove('go');b.disabled=false}};dt=setTimeout(step,calm?0:500)}
});
function tabs(t){
  $('tabs').innerHTML=SV.map((k,i)=>`<div class="srow${k===cur?' on':''}"><button type="button" class="shead" id="tab-${k}" data-k="${k}" aria-expanded="${k===cur}"><span class="sname">${esc(t.do[i][0])}</span><span class="sstack">${esc(t.do[i][2])}</span></button>${k===cur?`<div class="spanel"><p class="sdesc">${esc(t.do[i][1])}</p><div><div class="win" id="win"></div><p class="dcap" id="dcap"></p></div></div>`:''}</div>`).join('');
}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('.shead');if(!b)return;cur=b.dataset.k;clearTimeout(dt);tabs(T[L]);demo();b.focus;$('tab-'+cur).focus({preventScroll:true});$('tab-'+cur).scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})});

/* Сцена в первом экране: Иртыш и мост, рисуется кодом */
{
  const ns='http://www.w3.org/2000/svg',el=(t,a)=>{const n=document.createElementNS(ns,t);for(const k in a)n.setAttribute(k,a[k]);return n};
  let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
  const sc=$('scene'),fit=()=>sc.setAttribute('preserveAspectRatio',innerWidth<700?'xMaxYMax slice':'xMidYMax slice');fit();addEventListener('resize',fit);
  const st=$('stars');for(let i=0;i<70;i++)st.appendChild(el('circle',{cx:rnd()*1440,cy:260+rnd()*300,r:rnd()*1.6+.4,opacity:.4+rnd()*.6}));
  const city=$('city');let x=40;
  while(x<420){const w=18+rnd()*34,h=20+rnd()*60;city.appendChild(el('rect',{x,y:640-h,width:w,height:h+16}));
    for(let wy=640-h+8;wy<630;wy+=12)for(let wx=x+5;wx<x+w-6;wx+=10)if(rnd()<.35)$('lights').appendChild(el('rect',{x:wx,y:wy,width:4,height:5}));x+=w+4}
  const br=$('bridge'),deck=662,pl=[470,970],top=355;
  const cy=(x0,y0,cx,cyy,x1,y1,t)=>[(1-t)**2*x0+2*(1-t)*t*cx+t*t*x1,(1-t)**2*y0+2*(1-t)*t*cyy+t*t*y1];
  const spans=[[0,520,235,640,pl[0],top],[pl[0],top,720,655,pl[1],top],[pl[1],top,1205,640,1440,520]];
  for(const s of spans){br.appendChild(el('path',{d:`M${s[0]} ${s[1]} Q${s[2]} ${s[3]} ${s[4]} ${s[5]}`,'stroke-width':4}));
    for(let t=.04;t<1;t+=.045){const [hx,hy]=cy(...s,t);if(hy<deck-4)br.appendChild(el('line',{x1:hx,y1:hy,x2:hx,y2:deck,'stroke-width':1.4,opacity:.8}))}}
  br.appendChild(el('path',{d:`M0 ${deck} H1440`,'stroke-width':9}));
  for(const p of pl){br.appendChild(el('path',{d:`M${p-16} ${deck+40} L${p-9} ${top-14} M${p+16} ${deck+40} L${p+9} ${top-14} M${p-12} ${top+40} H${p+12} M${p-14} ${top+150} H${p+14}`,'stroke-width':9}));
    br.appendChild(el('path',{d:`M${p-26} ${deck+60} H${p+26}`,'stroke-width':14}))}
  /* Фиолетовая подсветка моста, включается в сумерках */
  const lit=el('g',{id:'lit',fill:'none','stroke-linecap':'round',opacity:0});br.after(lit);
  for(const s of spans){const d=`M${s[0]} ${s[1]} Q${s[2]} ${s[3]} ${s[4]} ${s[5]}`;
    lit.appendChild(el('path',{d,stroke:'#a855f7','stroke-width':14,opacity:.22}));lit.appendChild(el('path',{d,stroke:'#e2c6ff','stroke-width':2.5}))}
  for(const p of pl){for(const sx of [-1,1]){const d=`M${p+sx*16} ${deck+40} L${p+sx*9} ${top-14}`;
    lit.appendChild(el('path',{d,stroke:'#a855f7','stroke-width':16,opacity:.25}));lit.appendChild(el('path',{d,stroke:'#d8b4fe','stroke-width':3}))}}
  lit.appendChild(el('path',{d:`M0 ${deck+5} H1440`,stroke:'#e9d5ff','stroke-width':3,'stroke-dasharray':'2 16'}));
  const litR=el('g',{id:'litR',opacity:0});$('refl').after(litR);
  for(const p of pl)for(let i=0;i<12;i++){const w=34-i*2;litR.appendChild(el('rect',{class:'shim',x:p-w/2+(rnd()-.5)*10,y:684+i*14,width:w,height:4,rx:2,fill:'#b46cff',opacity:.6-i*.045}))}
  for(let i=0;i<40;i++)litR.appendChild(el('rect',{class:'shim',x:i*36+rnd()*12,y:690+rnd()*14,width:10+rnd()*10,height:3,rx:1.5,fill:'#d8b4fe',opacity:.35}));
  const rf=$('refl');for(let i=0;i<14;i++){const w=160-i*9+rnd()*30;rf.appendChild(el('rect',{class:'shim',x:1080-w/2+(rnd()-.5)*30,y:676+i*11,width:w,height:4,rx:2,fill:'var(--glow)',opacity:.55-i*.03}))}
  const rd=$('reeds');for(let i=0;i<26;i++){const rx=20+i*22+rnd()*10,h=40+rnd()*50,bend=(rnd()-.3)*20;rd.appendChild(el('path',{d:`M${rx} ${805+rnd()*20} q${bend/2} ${-h/2} ${bend} ${-h}`,fill:'none'}))}
}

/* Сценарий прокрутки: закат над Иртышом, проявление текста по словам, плавное появление разделов */
{
  const root=document.documentElement,reduce=calm;
  if(!reduce){root.classList.add('fx');
    const mq=matchMedia('(min-height:480px)');
    const setPin=()=>root.classList.toggle('pinned',mq.matches);setPin();mq.addEventListener('change',setPin);
    const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>'#'+hex(a).map((v,i)=>Math.round(v+(hex(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
    const DAY={sky1:'#0b3a47',sky2:'#3c8794',sky3:'#f2b450',hill1:'#3f8c95',hill2:'#21606c',land:'#0c3a45',wat1:'#2b7685',wat2:'#0d4553'};
    const NIGHT={sky1:'#04141a',sky2:'#0a2a35',sky3:'#1d4a57',hill1:'#0e3540',hill2:'#0a2a33',land:'#051820',wat1:'#0a2c37',wat2:'#041319'};
    const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)};
    const hero=$('hero'),pin=$('pin'),grid=hero.querySelector('.hgrid');
    const words=(box,p,a,b)=>{const ws=box.querySelectorAll('.w'),n=ws.length;ws.forEach((w,i)=>w.style.setProperty('--o',sm(p,a+(b-a)*i/n,a+(b-a)*(i+1.6)/n).toFixed(3)))};
    let raf=0;
    window.fxTick=()=>{raf=0;const vh=innerHeight;
      const r=pin.getBoundingClientRect(),pinned=root.classList.contains('pinned');
      const p=cl(pinned?-r.top/(r.height-vh):-r.top/Math.max(1,r.height-vh*.3));
      const k=sm(p,0,pinned?.55:1);
      for(const n in DAY)hero.style.setProperty('--'+n,mix(DAY[n],NIGHT[n],k));
      $('sun').setAttribute('cy',560+k*190);$('glowC').style.opacity=1-k*.85;
      $('stars').style.opacity=sm(p,.25,.6);$('moon').style.opacity=sm(p,.35,.65);
      $('lights').style.opacity=sm(p,.12,.4);$('lit').style.opacity=sm(p,.15,.42);$('litR').style.opacity=sm(p,.2,.5);$('refl').style.opacity=1-sm(p,.1,.5);
      if(pinned){const f=sm(p,.42,.6);grid.style.opacity=1-f;grid.style.transform=`translateY(${-f*60}px)`;grid.style.pointerEvents=f>.5?'none':'';words($('night'),p,.55,.95)}
      else{grid.style.opacity='';grid.style.transform='';}
      const m=$('mf').getBoundingClientRect();words($('mfText'),cl(-m.top/(m.height-vh)),.05,.85);
    };
    addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(fxTick)},{passive:true});
    addEventListener('resize',()=>fxTick());
    const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
      if(e.target.classList.contains('big'))count(e.target)}},{threshold:.15,rootMargin:'0px 0px -8% 0px'});
    window.fxObserve=()=>{document.querySelectorAll('[data-rv],.exp li,.route,.route li,.projects .p').forEach((n,i)=>{if(!n.classList.contains('in')){n.style.setProperty('--i',[...n.parentNode.children].indexOf(n));io.observe(n)}})};
    const count=el=>{const txt=el.textContent,num=parseFloat(txt.replace(',','.')),sep=txt.includes(',')?',':'.',t0=performance.now();
      const step=now=>{const t=cl((now-t0)/1400),v=(num*(1-(1-t)**3)).toFixed(1).replace('.',sep);el.textContent=v+'+';if(t<1)requestAnimationFrame(step);else el.textContent=txt};requestAnimationFrame(step)};
  }
}

const msgs=$('msgs'),chips=$('chips');
let L='ru',busy=false,timer=0;
const add=(t,c)=>{const d=document.createElement('div');d.className='m '+c;d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d};

function render(lang){
  L=T[lang]?lang:'ru';const t=T[L];
  document.documentElement.lang=L==='kk'?'kk':L;
  document.title=t.title;
  for(const el of document.querySelectorAll('[data-i]'))if(t[el.dataset.i]!=null)el.textContent=t[el.dataset.i];
  for(const b of document.querySelectorAll('#lang button'))b.setAttribute('aria-pressed',b.dataset.l===L);
  tabs(t);demo();
  const split=s=>s.split(' ').map(w=>`<span class="w">${esc(w)}</span>`).join(' ');
  $('night').innerHTML=split(t.night);$('mfText').innerHTML=split(t.mf);if(window.fxTick)fxTick();
  $('expList').innerHTML=t.exp.map(e=>`<li><b>${e[0]}</b><span>${e[1]}</span></li>`).join('');
  const pr=projects();
  $('projH').textContent=pr.length>1?t.projH:t.projH1;
  $('projList').innerHTML=pr.map(p=>projCard(p,t)).join('');
  ghRender();
  $('steps').innerHTML=t.steps.map((s,i)=>`<li data-n="${i+1}"><b>${s[0]}</b><span>${s[1]}</span></li>`).join('');
  clearTimeout(timer);busy=false;msgs.textContent='';
  add(t.start[0],'a');add(t.start[1],'q');add(t.start[2],'a');
  chips.innerHTML=t.qa.map((x,i)=>`<button type="button" id="q${i}" data-i2="${i}">${x[0]}</button>`).join('');
  try{localStorage.setItem('lang',L)}catch(e){}
  if(window.fxObserve)fxObserve();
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
const TG='https://t.me/kaiirashoov';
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
  const lbl=btn.querySelector('span')||btn;btn.disabled=true;lbl.textContent=t.fSending;fstat.className='status';fstat.textContent='';
  try{
    const r=await fetch(ep,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:d.name,contact:d.contact,message:d.message,lang:L,page:location.href})});
    if(!r.ok)throw new Error(r.status);
    form.reset();fstat.className='status ok';fstat.textContent=t.fOk;
  }catch(_){fstat.className='status err';fstat.textContent=t.fErr}
  finally{btn.disabled=false;lbl.textContent=t.fSend}
});

let saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
render(saved||'ru');
if(window.fxObserve)fxObserve();if(window.fxTick)fxTick();
}
