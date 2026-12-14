{
const $=id=>document.getElementById(id);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const WA='77077922930';

/* Сроки по услугам. Цены на сайте не указываются: «Цена по задаче». */
const PRICE={
  bot:{from:60000,ru:'3–7 дней',kk:'3–7 күн',en:'3–7 days'},
  botPay:{from:150000,ru:'2–3 недели',kk:'2–3 апта',en:'2–3 weeks'},
  site:{from:80000,ru:'5–7 дней',kk:'5–7 күн',en:'5–7 days'},
  ai:{from:120000,ru:'1–2 недели',kk:'1–2 апта',en:'1–2 weeks'},
  app:{from:300000,ru:'от 4 недель',kk:'4 аптадан',en:'4+ weeks'}
};
const money=(n,l)=>n.toLocaleString(l==='en'?'en-US':'ru-RU').replace(/,/g,l==='en'?',':' ')+' ₸';

/* Отзывы. Добавьте сюда, и блок «Отзывы» появится сам:
   {ru:['Текст отзыва','Имя, бизнес'], kk:[...], en:[...]} */
const REVIEWS=[];

const T={
ru:{name:'Мухамедали',role:'сайты и боты для бизнеса',nav1:'Услуги',nav2:'Работы',nav3:'Сроки',nav4:'Вопросы',waShort:'WhatsApp',
 title:'Telegram-боты и сайты для бизнеса в Казахстане — Мухамедали, Семей',
 eyebrow:'Семей · работаю по всему Казахстану онлайн',
 h1:'Боты и сайты, которые принимают заказы, пока вы заняты делом',
 lead:'Telegram-боты, лендинги под рекламу и личные кабинеты для малого бизнеса. Делаю сам, без менеджеров и посредников, поэтому быстрее и дешевле студии.',
 ctaWa:'Обсудить в WhatsApp',ctaWork:'Посмотреть работы',ctaSticky:'Написать в WhatsApp',
 waText:'Здравствуйте! Пишу с сайта. Хочу обсудить задачу:',
 facts:[['2,5+','года пишу системы для банков'],['1 день','и вы знаете цену и сроки'],['1 человек','ведёт проект от заявки до запуска']],
 botName:'Кондитерская «Бал»',botSub:'бот · онлайн',demoMark:'Пример. Так бот кондитерской принимает заказ.',
 chat:[['u','Здравствуйте! Есть торт на субботу?'],['b','Салем! Да, на субботу есть места. На сколько человек?'],['kb',['6','12','20'],1],['b','Бисквитный на 12 персон: 18 000 ₸. Доставка по Семею 1 000 ₸.'],['u','Беру, с доставкой'],['b','Итого 19 000 ₸. Оплатить можно в Kaspi:'],['pay','Оплатить 19 000 ₸ в Kaspi'],['ok','Оплата получена. Заказ №1042 передан кондитеру ✓']],
 typing:'печатает…',
 painH:'Знакомо?',
 pains:[['Заявки теряются в директе','Клиент написал вечером, вы ответили утром, а он уже купил у соседа.'],['Администратор отвечает на одно и то же','«Сколько стоит?», «Есть доставка?», «Вы работаете в воскресенье?» по сто раз в день.'],['Реклама есть, продаж нет','Трафик приходит на Instagram-страницу, где непонятно, что делать дальше.']],
 svcH:'Что я делаю',svcP:'Каждая услуга под понятный результат. Стоимость считаю под вашу задачу и называю до начала работы.',pTxt:'Цена по задаче',
 from:'от',time:'срок',ask:'Обсудить',
 svc:[{k:'bot',tag:'Telegram',h:'Бот, который принимает заказы',p:'Клиент сам выбирает товар или время, бот считает сумму и присылает заказ вам.',li:['Каталог, корзина, запись на время','Уведомления вам и напоминания клиентам','Рассылки по базе клиентов']},
  {k:'site',tag:'Сайт',h:'Лендинг под рекламу',p:'Одна страница, которая объясняет, почему вы, и приводит человека к заявке.',li:['Тексты и структура под вашу нишу','Заявки сразу в Telegram или WhatsApp','Быстро открывается с телефона']},
  {k:'ai',tag:'ИИ',h:'ИИ-ассистент для клиентов',p:'Отвечает по вашему прайсу и правилам днём и ночью, а сложные вопросы передаёт вам.',li:['Обучаю на ваших ценах и FAQ','Работает в Telegram или на сайте','Не выдумывает: отвечает только по вашим данным']},
  {k:'app',tag:'Веб-приложение',h:'CRM и личный кабинет',p:'Когда учёт держится на Excel и одном сотруднике. Заказы, клиенты и отчёты в одном месте.',li:['Статусы заказов и роли сотрудников','Связка с 1С и другими системами','Отчёты, которые собираются сами']}],
 caseH:'Работы',caseP:'Банковская платформа, на которой я работаю каждый день, и свои проекты.',
 c1k:'Основная работа · B-APPS',c1h:'DamuBPM: платформа процессов для банков',c1p:'Через неё банки и финансовые компании ежедневно проводят документы и согласования. Пишу фронтенд и бэкенд, на проекте ERAS веду команду младших разработчиков.',c1n:'года в B-APPS',
 c1li:[['ИИ-ассистент','с ролями, правами доступа и библиотекой промптов'],['Контроль сроков (SLA)','в рабочих минутах по производственному календарю'],['Интеграции с 1С и Казпочтой','данные ходят сами, статус виден в интерфейсе'],['Электронная подпись','проверка ЭЦП, срока действия и права подписи']],
 pet:'Свой проект',openSite:'Открыть сайт',openCode:'Код на GitHub',allGh:'Все проекты на GitHub →',
 revH:'Отзывы',
 priceH:'Сроки',priceP:'Цена зависит от задачи, поэтому считаю её индивидуально. Вот сколько обычно занимает работа.',
 prices:[['bot','Telegram-бот','заказы, запись, рассылки'],['botPay','Бот с оплатой и админкой','оплата, панель для сотрудников'],['site','Лендинг под рекламу','тексты, дизайн, заявки в мессенджер'],['ai','ИИ-ассистент','ответы по вашему прайсу 24/7'],['app','CRM или личный кабинет','под ваши процессы']],
 pnote:'Домен и хостинг оплачиваются отдельно, обычно это до 15 000 ₸ в год.',
 howH:'Как работаем',
 steps:[['Вы пишете','В WhatsApp, своими словами. Техзадание не нужно.'],['Смета за день','Что входит, сколько стоит и к какому числу будет готово.'],['Делаю и показываю','Раз в несколько дней показываю результат, можно поправить курс.'],['Запуск и поддержка','Выкладываю, подключаю домен, учу пользоваться. Остаюсь на связи.']],
 faqH:'Частые вопросы',
 faq:[['Сколько стоит?','Цена не фиксированная: зависит от количества экранов, интеграций и того, нужна ли оплата внутри бота. Напишите пару слов о задаче, и в тот же день я назову стоимость и сроки.'],
  ['Как проходит оплата?','Условия оплаты обсуждаем вместе со сметой. Крупные проекты можно оплачивать по этапам.'],
  ['Что если бот сломается после запуска?','Я остаюсь на связи и помогаю. О поддержке договариваемся заранее, чтобы вы знали, к кому обращаться.'],
  ['Как с вами связаться?','Удобнее всего в WhatsApp или Telegram. Кнопки есть на каждом экране.'],
  ['Работаете только с Семеем?','Нет, со всем Казахстаном. Всё обсуждаем в WhatsApp или по видеосвязи.'],
  ['Нужно ли техзадание?','Нет. Опишите задачу своими словами, остальные вопросы задам сам.']],
 finH:'Расскажите задачу. В тот же день отвечу с ценой и сроками',finP:'Пары предложений своими словами достаточно.',
 foot:'Мухамедали Кайрашов · Семей, 2026'},

kk:{name:'Мұхамедали',role:'бизнеске сайттар мен боттар',nav1:'Қызметтер',nav2:'Жұмыстар',nav3:'Мерзімдер',nav4:'Сұрақтар',waShort:'WhatsApp',
 title:'Бизнеске Telegram-боттар мен сайттар — Мұхамедали, Семей',
 eyebrow:'Семей · бүкіл Қазақстанмен онлайн жұмыс істеймін',
 h1:'Сіз ісіңізбен айналысқанда тапсырыс қабылдайтын боттар мен сайттар',
 lead:'Шағын бизнеске Telegram-боттар, жарнамаға арналған лендингтер және жеке кабинеттер. Менеджерсіз, делдалсыз өзім жасаймын, сондықтан студиядан жылдам әрі арзан.',
 ctaWa:'WhatsApp-та талқылау',ctaWork:'Жұмыстарды көру',ctaSticky:'WhatsApp-қа жазу',
 waText:'Сәлеметсіз бе! Сайттан жазып отырмын. Тапсырманы талқылағым келеді:',
 facts:[['2,5+','жыл банктерге жүйелер жазамын'],['1 күн','және сіз баға мен мерзімді білесіз'],['1 адам','жобаны өтінімнен іске қосуға дейін жүргізеді']],
 botName:'«Бал» кондитерлігі',botSub:'бот · онлайн',demoMark:'Мысал. Кондитерлік боты тапсырысты осылай қабылдайды.',
 chat:[['u','Сәлеметсіз бе! Сенбіге торт бар ма?'],['b','Сәлем! Иә, сенбіге орын бар. Неше адамға?'],['kb',['6','12','20'],1],['b','12 адамға бисквит торт: 18 000 ₸. Семей бойынша жеткізу 1 000 ₸.'],['u','Аламын, жеткізумен'],['b','Барлығы 19 000 ₸. Kaspi арқылы төлеуге болады:'],['pay','Kaspi-де 19 000 ₸ төлеу'],['ok','Төлем алынды. №1042 тапсырыс кондитерге жіберілді ✓']],
 typing:'жазып жатыр…',
 painH:'Таныс па?',
 pains:[['Өтінімдер директте жоғалады','Клиент кешке жазды, сіз таңертең жауап бердіңіз, ал ол көршіден сатып алып қойған.'],['Әкімші бір сұраққа жауап береді','«Қанша тұрады?», «Жеткізу бар ма?», «Жексенбіде жұмыс істейсіз бе?» күніне жүз рет.'],['Жарнама бар, сату жоқ','Трафик Instagram-беттке келеді, бірақ ары қарай не істеу керегі түсініксіз.']],
 svcH:'Не істеймін',svcP:'Әр қызмет нақты нәтижеге арналған. Құнын тапсырмаңызға қарай есептеп, жұмыс басталғанға дейін айтамын.',pTxt:'Баға тапсырмаға қарай',
 from:'бастап',time:'мерзім',ask:'Талқылау',
 svc:[{k:'bot',tag:'Telegram',h:'Тапсырыс қабылдайтын бот',p:'Клиент тауарды не уақытты өзі таңдайды, бот соманы есептеп, тапсырысты сізге жібереді.',li:['Каталог, себет, уақытқа жазылу','Сізге хабарлама, клиентке еске салу','Клиенттер базасына хабарлама тарату']},
  {k:'site',tag:'Сайт',h:'Жарнамаға арналған лендинг',p:'Неге сіз екеніңізді түсіндіріп, адамды өтінімге жеткізетін бір бет.',li:['Сіздің салаңызға мәтін мен құрылым','Өтінімдер бірден Telegram не WhatsApp-қа','Телефоннан тез ашылады']},
  {k:'ai',tag:'ЖИ',h:'Клиенттерге ЖИ-ассистент',p:'Күндіз-түні сіздің прайс пен ережелер бойынша жауап береді, күрделі сұрақты сізге береді.',li:['Сіздің баға мен FAQ бойынша үйретемін','Telegram-да не сайтта жұмыс істейді','Ойдан шығармайды: тек сіздің деректеріңізбен']},
  {k:'app',tag:'Веб-қосымша',h:'CRM және жеке кабинет',p:'Есеп Excel мен бір қызметкерге сүйенсе. Тапсырыстар, клиенттер, есептер бір жерде.',li:['Тапсырыс мәртебелері мен рөлдер','1С және басқа жүйелермен байланыс','Өздігінен жиналатын есептер']}],
 caseH:'Жұмыстар',caseP:'Күнде жұмыс істейтін банк платформасы және өз жобаларым.',
 c1k:'Негізгі жұмыс · B-APPS',c1h:'DamuBPM: банктерге арналған процестер платформасы',c1p:'Банктер мен қаржы компаниялары ол арқылы күн сайын құжаттар мен келісімдерді өткізеді. Фронтенд пен бэкенд жазамын, ERAS жобасында кіші әзірлеушілер командасын басқарамын.',c1n:'жыл B-APPS-та',
 c1li:[['ЖИ-ассистент','рөлдер, қолжетімділік құқықтары және промпт кітапханасымен'],['Мерзімді бақылау (SLA)','өндірістік күнтізбе бойынша жұмыс минуттарымен'],['1С және Қазпоштамен интеграция','деректер өздігінен жүреді'],['Электрондық қолтаңба','ЭЦҚ, мерзімі мен қол қою құқығын тексеру']],
 pet:'Өз жобам',openSite:'Сайтты ашу',openCode:'GitHub-тағы код',allGh:'GitHub-тағы барлық жобалар →',
 revH:'Пікірлер',
 priceH:'Мерзімдер',priceP:'Баға тапсырмаға байланысты, сондықтан жеке есептеймін. Жұмыс әдетте осынша уақыт алады.',
 prices:[['bot','Telegram-бот','тапсырыс, жазылу, тарату'],['botPay','Төлемі мен әкімшілігі бар бот','төлем, қызметкерлер панелі'],['site','Жарнамаға лендинг','мәтін, дизайн, өтінім мессенджерге'],['ai','ЖИ-ассистент','прайсыңыз бойынша 24/7 жауап'],['app','CRM не жеке кабинет','сіздің процестеріңізге']],
 pnote:'Домен мен хостинг бөлек төленеді, әдетте жылына 15 000 ₸-ге дейін.',
 howH:'Қалай жұмыс істейміз',
 steps:[['Сіз жазасыз','WhatsApp-қа, өз сөзіңізбен. Техтапсырма керек емес.'],['Бір күнде смета','Не кіреді, қанша тұрады, қай күнге дайын болады.'],['Жасап, көрсетемін','Бірнеше күн сайын нәтижені көрсетемін.'],['Іске қосу мен қолдау','Серверге шығарамын, доменді қосамын, үйретемін. Байланыста қаламын.']],
 faqH:'Жиі қойылатын сұрақтар',
 faq:[['Қанша тұрады?','Баға тұрақты емес: экран саны мен интеграцияларға, боттың ішінде төлем керек пе екеніне байланысты. Тапсырманы жазыңыз, сол күні құны мен мерзімін айтамын.'],
  ['Төлем қалай өтеді?','Төлем шарттарын сметамен бірге талқылаймыз. Үлкен жобаны кезеңдермен төлеуге болады.'],
  ['Іске қосқаннан кейін бот бұзылса?','Байланыста қаламын және көмектесемін. Қолдау туралы алдын ала келісеміз.'],
  ['Сізбен қалай байланысуға болады?','WhatsApp не Telegram арқылы. Батырмалар әр экранда бар.'],
  ['Тек Семеймен жұмыс істейсіз бе?','Жоқ, бүкіл Қазақстанмен. Бәрін WhatsApp-та не бейнебайланыста талқылаймыз.'],
  ['Техтапсырма керек пе?','Жоқ. Тапсырманы өз сөзіңізбен жазыңыз, қалған сұрақтарды өзім қоямын.']],
 finH:'Тапсырманы айтыңыз. Сол күні баға мен мерзіммен жауап беремін',finP:'Өз сөзіңізбен бірер сөйлем жеткілікті.',
 foot:'Мұхамедали Қайрашов · Семей, 2026'},

en:{name:'Mukhamedali',role:'websites and bots for business',nav1:'Services',nav2:'Work',nav3:'Timelines',nav4:'FAQ',waShort:'WhatsApp',
 title:'Telegram bots and websites for business in Kazakhstan — Mukhamedali, Semey',
 eyebrow:'Semey · working with all of Kazakhstan online',
 h1:'Bots and websites that take orders while you run your business',
 lead:'Telegram bots, ad landing pages and client portals for small businesses. I build them myself, with no managers or middlemen, so it is faster and cheaper than a studio.',
 ctaWa:'Discuss on WhatsApp',ctaWork:'See my work',ctaSticky:'Message on WhatsApp',
 waText:'Hello! I found you on your website. I would like to discuss a project:',
 facts:[['2.5+','years building banking systems'],['1 day','to get a price and a deadline'],['1 person','runs the project from request to launch']],
 botName:'“Bal” bakery',botSub:'bot · online',demoMark:'Example. This is how a bakery bot takes an order.',
 chat:[['u','Hi! Do you have a cake for Saturday?'],['b','Hello! Yes, Saturday is open. For how many people?'],['kb',['6','12','20'],1],['b','Sponge cake for 12: 18,000 ₸. Delivery in Semey is 1,000 ₸.'],['u','I’ll take it, with delivery'],['b','19,000 ₸ in total. You can pay with Kaspi:'],['pay','Pay 19,000 ₸ with Kaspi'],['ok','Payment received. Order #1042 sent to the baker ✓']],
 typing:'typing…',
 painH:'Sound familiar?',
 pains:[['Requests get lost in DMs','A client wrote in the evening, you replied in the morning, and they already bought elsewhere.'],['Your admin answers the same questions','“How much?”, “Do you deliver?”, “Open on Sunday?” a hundred times a day.'],['Ads bring traffic, not sales','Visitors land on an Instagram page and don’t know what to do next.']],
 svcH:'What I do',svcP:'Each service is built for a clear result. I price each project individually and name the cost before work starts.',pTxt:'Price on request',
 from:'from',time:'time',ask:'Discuss',
 svc:[{k:'bot',tag:'Telegram',h:'A bot that takes orders',p:'Clients pick a product or a time, the bot adds up the total and sends the order to you.',li:['Catalog, cart, booking','Alerts for you, reminders for clients','Broadcasts to your client base']},
  {k:'site',tag:'Website',h:'A landing page for ads',p:'One page that explains why you and leads the visitor to a request.',li:['Copy and structure for your niche','Requests go straight to Telegram or WhatsApp','Loads fast on phones']},
  {k:'ai',tag:'AI',h:'An AI assistant for clients',p:'Answers from your price list and rules day and night, and hands tricky questions to you.',li:['Trained on your prices and FAQ','Works in Telegram or on your site','Doesn’t make things up: uses only your data']},
  {k:'app',tag:'Web app',h:'CRM and client portal',p:'For when your records live in Excel and one employee’s head. Orders, clients and reports in one place.',li:['Order statuses and staff roles','Links to 1C and other systems','Reports that build themselves']}],
 caseH:'Work',caseP:'The banking platform I work on every day, and my own projects.',
 c1k:'Main job · B-APPS',c1h:'DamuBPM: a process platform for banks',c1p:'Banks and financial companies run documents and approvals through it every day. I write frontend and backend, and lead a team of junior developers on the ERAS project.',c1n:'years at B-APPS',
 c1li:[['AI assistant','with roles, access rights and a prompt library'],['Deadline control (SLA)','in working minutes by the business calendar'],['1C and Kazpost integrations','data flows on its own, status visible in the UI'],['Digital signatures','checks the certificate, its validity and signing rights']],
 pet:'Own project',openSite:'Open site',openCode:'Code on GitHub',allGh:'All projects on GitHub →',
 revH:'Reviews',
 priceH:'Timelines',priceP:'The price depends on the task, so I quote each project individually. Here is how long the work usually takes.',
 prices:[['bot','Telegram bot','orders, booking, broadcasts'],['botPay','Bot with payments and admin','payments, staff panel'],['site','Ad landing page','copy, design, requests to messenger'],['ai','AI assistant','24/7 answers from your price list'],['app','CRM or client portal','built around your processes']],
 pnote:'Domain and hosting are paid separately, usually up to 15,000 ₸ a year.',
 howH:'How we work',
 steps:[['You write','On WhatsApp, in your own words. No spec needed.'],['Quote in a day','What’s included, the price and the delivery date.'],['I build and show','Every few days I show progress so you can steer.'],['Launch and support','I deploy, connect the domain and show you how to use it. I stay in touch.']],
 faqH:'FAQ',
 faq:[['How much does it cost?','Prices aren’t fixed: they depend on screens, integrations and whether the bot takes payments. Tell me about the task and I’ll give you a price and a deadline the same day.'],
  ['How does payment work?','We agree on payment terms together with the quote. Big projects can be paid in stages.'],
  ['What if the bot breaks after launch?','I stay in touch and help. We agree on support in advance so you know who to contact.'],
  ['How do I contact you?','WhatsApp or Telegram is easiest. The buttons are on every screen.'],
  ['Do you only work in Semey?','No, all of Kazakhstan. We talk on WhatsApp or video calls.'],
  ['Do I need a spec?','No. Describe the task in your own words and I’ll ask the rest.']],
 finH:'Tell me about your task. I’ll reply the same day with a price and a deadline',finP:'A couple of sentences in your own words is enough.',
 foot:'Mukhamedali Kairashov · Semey, 2026'}
};

/* Свои проекты. Чтобы добавить: скопируйте запись, заполните тексты, уберите draft:true.
   Черновики видны только по адресу с ?draft */
const pics={
 taxi:'<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#0f2a35"/><path d="M-10 150 C70 120 120 170 200 140 S300 110 330 130" stroke="#1d4d5a" stroke-width="16" fill="none"/><rect x="118" y="16" width="84" height="170" rx="16" fill="#07121a"/><rect x="125" y="30" width="70" height="132" rx="8" fill="#d9ecef"/><path d="M138 140 C150 110 172 118 182 70" stroke="#0f4c5c" stroke-width="4" fill="none" stroke-dasharray="6 5"/><circle cx="138" cy="140" r="6" fill="#17222a"/><path d="M182 52 a10 10 0 0 1 10 10 c0 9 -10 18 -10 18 s-10 -9 -10 -18 a10 10 0 0 1 10 -10z" fill="#ffcc33" stroke="#17222a" stroke-width="3"/></svg>',
 hub:'<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#0f2a35"/><rect x="34" y="30" width="252" height="150" rx="12" fill="#17323f"/><rect x="34" y="30" width="252" height="22" rx="12" fill="#22414f"/><circle cx="50" cy="41" r="4" fill="#ffcc33"/><rect x="50" y="68" width="70" height="96" rx="8" fill="#a855f7" opacity=".5"/><rect x="132" y="68" width="138" height="12" rx="6" fill="#ffcc33"/><rect x="132" y="90" width="110" height="8" rx="4" fill="#7c9aa3"/><rect x="132" y="106" width="124" height="8" rx="4" fill="#7c9aa3"/></svg>'
};
const P=[
 {img:'img/projects/saldo.webp',site:'https://saldo.kokonaihub.com',code:'https://github.com/iamkokonai/saldo',
  ru:['Сальдо — кабинет бухгалтера','Веб-сервис для бухгалтеров Казахстана. Сам рассчитывает сроки сдачи отчётов и уплаты налогов по каждому клиенту, собирает документы от клиентов по ссылке, считает налог по форме 910. Сейчас идёт бесплатная бета.','Next.js, TypeScript, Turso'],
  kk:['Сальдо — бухгалтер кабинеті','Қазақстан бухгалтерлеріне арналған веб-сервис. Әр клиент бойынша есеп тапсыру мен салық төлеу мерзімдерін өзі есептейді, клиенттерден құжаттарды сілтеме арқылы жинайды, 910 нысаны бойынша салықты есептейді. Қазір тегін бета жүріп жатыр.','Next.js, TypeScript, Turso'],
  en:['Saldo — an accountant’s workspace','A web service for accountants in Kazakhstan. It works out filing and tax payment deadlines for every client, collects documents from clients through a link and calculates tax on form 910. Free beta is open now.','Next.js, TypeScript, Turso']},
 {pic:'taxi',img:'',site:'',code:'',
  ru:['Жол такси','Приложение такси по мотивам больших сервисов: заказ, карта, маршрут. Делаю, чтобы освоить мобильную разработку.','Android, карты'],
  kk:['Жол такси','Ірі сервистер үлгісіндегі такси қосымшасы: тапсырыс, карта, маршрут. Мобильді әзірлеуді меңгеру үшін жасап жүрмін.','Android, карталар'],
  en:['Zhol Taxi','A taxi app inspired by the big services: ordering, map, route. I’m building it to learn mobile development.','Android, maps']}
];
const showDrafts=new URLSearchParams(location.search).has('draft');

/* Мост Семея с фиолетовой подсветкой */
function bridge(){
  const s=$('bridge');if(!s)return;
  const W=1440,wl=168,deck=146,px=[430,1010],top=18;
  const q=(x0,y0,cx,cy,x1,y1)=>`M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`;
  const mid=(px[0]+px[1])/2,sag=deck-14;
  const main=q(px[0],top,mid,2*sag-top,px[1],top),
        left=q(px[0],top,px[0]-260,deck-10,-40,deck-4),
        right=q(px[1],top,px[1]+260,deck-10,W+40,deck-4);
  const yAt=(x0,y0,cx,cy,x1,y1,x)=>{const a=x0-2*cx+x1,b=2*(cx-x0),c=x0-x;let t=a===0?-c/b:(-b+Math.sqrt(b*b-4*a*c))/(2*a);return (1-t)**2*y0+2*(1-t)*t*cy+t*t*y1};
  let hang='';
  for(let x=px[0]+20;x<px[1];x+=20)hang+=`M${x} ${yAt(px[0],top,mid,2*sag-top,px[1],top,x).toFixed(1)}V${deck}`;
  for(let x=px[0]-20;x>-40;x-=24)hang+=`M${x} ${yAt(-40,deck-4,px[0]-260,deck-10,px[0],top,x).toFixed(1)}V${deck}`;
  for(let x=px[1]+20;x<W+40;x+=24)hang+=`M${x} ${yAt(px[1],top,px[1]+260,deck-10,W+40,deck-4,x).toFixed(1)}V${deck}`;
  let city='';const r=n=>{const x=Math.sin(n*99.7)*43758.5;return x-Math.floor(x)};
  for(let i=0;i<46;i++){const x=i*32-10,h=14+r(i)*38;city+=`<rect x="${x}" y="${deck-h}" width="${20+r(i+7)*10}" height="${h}" fill="#0d2230"/>`;if(r(i+3)>.45)city+=`<rect x="${x+6}" y="${deck-h+6}" width="3" height="3" fill="#ffcc33" opacity=".8"/>`}
  const cables=`<path d="${main} ${left} ${right}" fill="none"/>`;
  const pyl=px.map(x=>`<path d="M${x-8} ${wl}V${top}M${x+8} ${wl}V${top}" />`).join('');
  s.innerHTML=`<defs><filter id="gl" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07121a" stop-opacity="0"/><stop offset="1" stop-color="#07121a"/></linearGradient></defs>
<g opacity=".7">${city}</g>
<g class="glow" stroke="#a855f7" stroke-width="7" fill="none" filter="url(#gl)" opacity=".75"><g>${cables}</g>${pyl}</g>
<g stroke="#2b4652" stroke-width="1" fill="none"><path d="${hang}"/></g>
<g stroke="#e2c6ff" stroke-width="2" fill="none">${cables}</g>
<g stroke="#c9a2ff" stroke-width="3">${pyl}</g>
<rect x="0" y="${deck}" width="${W}" height="5" fill="#122a36"/>
<path d="M0 ${deck+2}H${W}" stroke="#ffcc33" stroke-width="2" stroke-dasharray="2 14" opacity=".8"/>
<rect x="0" y="${wl}" width="${W}" height="60" fill="#081a24"/>
<g opacity=".45" stroke="#a855f7" stroke-width="3">${px.map(x=>`<path d="M${x-8} ${wl+6}v40M${x+8} ${wl+10}v34" stroke-dasharray="10 6"/>`).join('')}</g>
<g stroke="#c9a2ff" stroke-width="2" opacity=".25" stroke-dasharray="30 18"><path d="M60 ${wl+14}H1400M200 ${wl+26}H1300"/></g>
<rect x="0" y="${wl-10}" width="${W}" height="62" fill="url(#fade)"/>`;
}

/* Чат в телефоне */
let L='ru',chatRun=0;
function runChat(){
  const box=$('chat'),run=++chatRun,t=T[L];box.textContent='';
  const put=html=>{box.insertAdjacentHTML('beforeend',html);while(box.scrollHeight>box.clientHeight+2&&box.children.length>1)box.firstElementChild.remove()};
  const nb=x=>String(x).replace(/(\d) (\d{3})/g,'$1\u00a0$2').replace(/ ₸/g,'\u00a0₸');
  const msg=(c,txt)=>put(`<div class="m ${c}">${esc(nb(txt))}</div>`);
  if(calm){for(const m of t.chat){if(m[0]==='kb')put(`<div class="kb">${m[1].map((x,i)=>`<span class="${i===m[2]?'on':''}">${esc(x)}</span>`).join('')}</div>`);else msg(m[0]==='u'?'u':m[0]==='b'?'b':'b '+m[0],m[1])}return}
  let i=0;
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  (async()=>{
    while(run===chatRun){
      const m=t.chat[i];
      if(m[0]==='u'){await wait(900);if(run!==chatRun)return;msg('u',m[1])}
      else if(m[0]==='kb'){put(`<div class="kb">${m[1].map(x=>`<span>${esc(x)}</span>`).join('')}</div>`);await wait(1100);if(run!==chatRun)return;const k=box.querySelector('.kb:last-of-type span:nth-child('+(m[2]+1)+')');if(k)k.classList.add('on');await wait(500);if(run!==chatRun)return;msg('u',m[1][m[2]])}
      else{put(`<div class="m b t">${esc(t.typing)}</div>`);const tp=box.lastElementChild;await wait(m[0]==='b'?1100:700);if(run!==chatRun)return;tp.remove();msg(m[0]==='b'?'b':'b '+m[0],m[1])}
      await wait(m[0]==='ok'?3600:700);if(run!==chatRun)return;
      i++;if(i>=t.chat.length){i=0;box.textContent=''}
    }
  })();
}

function render(lang){
  L=T[lang]?lang:'ru';const t=T[L];
  document.documentElement.lang=L;
  document.title=t.title;
  for(const el of document.querySelectorAll('[data-i]'))if(t[el.dataset.i]!=null)el.textContent=t[el.dataset.i];
  for(const b of document.querySelectorAll('#lang button'))b.setAttribute('aria-pressed',b.dataset.l===L);
  const wa=`https://wa.me/${WA}?text=${encodeURIComponent(t.waText+' ')}`;
  for(const a of document.querySelectorAll('[data-wa]'))a.href=wa;
  const waFor=h=>`https://wa.me/${WA}?text=${encodeURIComponent(t.waText+' '+h)}`;
  $('facts').innerHTML=t.facts.map(f=>`<li><b>${esc(f[0])}</b><span>${esc(f[1])}</span></li>`).join('');
  $('pains').innerHTML=t.pains.map(p=>`<li><b>${esc(p[0])}</b><span>${esc(p[1])}</span></li>`).join('');
  $('svc').innerHTML=t.svc.map(s=>{const pr=PRICE[s.k];return `<article class="card rv"><span class="tag">${esc(s.tag)}</span><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p><ul>${s.li.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="cf"><span class="price">${esc(t.pTxt)}<small>${esc(t.time+': '+pr[L])}</small></span><a href="${waFor(s.h)}" target="_blank" rel="noopener">${esc(t.ask)} →</a></div></article>`}).join('');
  const pr=P.filter(p=>showDrafts||!p.draft);
  $('caseList').innerHTML=`<article class="case rv"><div class="pic"><div class="bigN">${L==='en'?'2.5+':'2,5+'}</div><small>${esc(t.c1n)}</small></div><div><span class="kind">${esc(t.c1k)}</span><h3>${esc(t.c1h)}</h3><p>${esc(t.c1p)}</p><ul>${t.c1li.map(x=>`<li><b>${esc(x[0])}</b> — ${esc(x[1])}</li>`).join('')}</ul></div></article>`+
   pr.map(p=>{const x=p[L];return `<article class="case rv"><div class="pic full">${p.img?`<img src="${esc(p.img)}" alt="${esc(x[0])}" loading="lazy">`:pics[p.pic]}</div><div><span class="kind">${esc(t.pet)} · ${esc(x[2])}</span><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p><div class="links">${p.site?`<a href="${esc(p.site)}" target="_blank" rel="noopener">${esc(t.openSite)} →</a>`:''}${p.code?`<a href="${esc(p.code)}" target="_blank" rel="noopener">${esc(t.openCode)} →</a>`:''}<a href="https://github.com/iamkokonai" target="_blank" rel="noopener">${esc(t.allGh)}</a></div></div></article>`}).join('');
  $('reviews').hidden=!REVIEWS.length;
  $('revList').innerHTML=REVIEWS.map(r=>`<figure class="rev rv"><q>${esc(r[L][0])}</q><small>${esc(r[L][1])}</small></figure>`).join('');
  $('ptable').innerHTML=t.prices.map(p=>`<div class="prow rv"><b>${esc(p[1])}</b><span>${esc(p[2])}</span><em>${esc(PRICE[p[0]][L])}</em></div>`).join('');
  $('steps').innerHTML=t.steps.map(s=>`<li class="rv"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`).join('');
  $('faqList').innerHTML=t.faq.map(f=>`<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('');
  try{localStorage.setItem('lang',L)}catch(e){}
  observe();runChat();
}

/* Появление блоков */
let io=null;
function observe(){
  const els=document.querySelectorAll('.rv:not(.in)');
  if(calm||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  io=io||new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));
}

/* Липкая кнопка прячется, когда видна другая кнопка WhatsApp */
const sticky=document.querySelector('.sticky');
if(sticky&&'IntersectionObserver' in window){
  const seen=new Set();
  const so=new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?seen.add(e.target):seen.delete(e.target);sticky.classList.toggle('hide',seen.size>0)});
  document.querySelectorAll('.hero .btn.wa,.final .btn.wa').forEach(b=>so.observe(b));
}

$('lang').addEventListener('click',e=>{const b=e.target.closest('button');if(b)render(b.dataset.l)});
bridge();
let saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
render(saved||'ru');
}
