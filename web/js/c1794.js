const FL_RU = ['#ffffff', '#2255aa', '#cc2222'], FL_PR = ['#ffffff', '#111111'], FL_PL = ['#ffffff', '#cc2222'];
CAMPAIGNS.push({
  id: '1794', years: '1794', region: 'PL', flagP: FL_PL, flagE: FL_RU, gold0: 320,
  recruit: ['kosy', 'pol_pie', 'strzelcy', 'krakusi', 'pol_art'],
  title: N('Insurekcja kościuszkowska', 'Kościuszko Uprising', 'Повстання Костюшка'),
  intro: N(
    '24 marca 1794 roku na krakowskim Rynku Tadeusz Kościuszko składa przysięgę Naczelnika. Po drugim rozbiorze Rzeczpospolita jest okrojona i zależna od Rosji, a jej armia ma zostać rozwiązana. Kościuszko wzywa pod broń żołnierzy, mieszczan i chłopów — z kosami osadzonymi na sztorc. Poprowadź insurekcję.',
    'On 24 March 1794 on Kraków’s Market Square Tadeusz Kościuszko takes the oath as Commander-in-Chief. After the Second Partition the Commonwealth is truncated and dependent on Russia, and its army is to be disbanded. Kościuszko calls soldiers, townsmen and peasants to arms — with scythes straightened into pikes. Lead the insurrection.',
    '24 березня 1794 року на краківському Ринку Тадеуш Костюшко складає присягу Начальника. Після другого поділу Річ Посполита обкроєна й залежна від Росії, а її армію мають розпустити. Костюшко кличе до зброї вояків, міщан і селян — із косами, насадженими сторч. Поведи повстання.'),
  about: N(
    '<p>Insurekcja kościuszkowska (marzec–listopad 1794) była zbrojnym zrywem przeciw Rosji i Prusom po drugim rozbiorze. Na jej czele stanął Tadeusz Kościuszko, weteran wojny o niepodległość Stanów Zjednoczonych. Po raz pierwszy na tak wielką skalę wezwano do walki chłopów; Uniwersał połaniecki ograniczył pańszczyznę i dał chłopom wolność osobistą.</p><p>Symbolem powstania stali się kosynierzy spod Racławic. W miastach do walki stanęli mieszczanie — w Warszawie pod przywództwem szewca Jana Kilińskiego, w Wilnie pod wodzą Jakuba Jasińskiego.</p><p>Klęska pod Maciejowicami i rzeź Pragi zakończyły zryw, a w 1795 roku trzeci rozbiór wymazał Rzeczpospolitą z mapy Europy na 123 lata.</p>',
    '<p>The Kościuszko Uprising (March–November 1794) was an armed revolt against Russia and Prussia after the Second Partition. It was led by Tadeusz Kościuszko, a veteran of the American War of Independence. For the first time peasants were called to fight on such a scale; the Proclamation of Połaniec limited serfdom and gave peasants personal freedom.</p><p>The scythemen of Racławice became the symbol of the uprising. In the cities townsfolk took up arms — in Warsaw led by the shoemaker Jan Kiliński, in Vilnius under Jakub Jasiński.</p><p>Defeat at Maciejowice and the massacre of Praga ended the revolt, and in 1795 the Third Partition erased the Commonwealth from the map of Europe for 123 years.</p>',
    '<p>Повстання Костюшка (березень–листопад 1794) — збройний виступ проти Росії та Пруссії після другого поділу. Його очолив Тадеуш Костюшко, ветеран війни за незалежність США. Уперше в такому масштабі до боротьби закликали селян; Поланецький універсал обмежив панщину й дав селянам особисту свободу.</p><p>Символом повстання стали косинери з-під Рацлавиць. У містах до зброї стали міщани — у Варшаві на чолі з шевцем Яном Кілінським, у Вільні — з Якубом Ясінським.</p><p>Поразка під Мацейовицями й різанина Праги завершили повстання, а 1795 року третій поділ стер Річ Посполиту з мапи Європи на 123 роки.</p>'),
  outro: N(
    'Po Maciejowicach dowództwo objął Tomasz Wawrzecki, lecz 4 listopada wojska Suworowa zdobyły warszawską Pragę, mordując tysiące obrońców i mieszkańców. Warszawa skapitulowała. W 1795 roku Rosja, Prusy i Austria dokonały trzeciego rozbioru. Kościuszko wyszedł z rosyjskiego więzienia w 1796 roku i do końca życia pozostał symbolem walki o wolność.',
    'After Maciejowice Tomasz Wawrzecki took command, but on 4 November Suvorov’s troops stormed Warsaw’s Praga district, killing thousands of defenders and residents. Warsaw capitulated. In 1795 Russia, Prussia and Austria carried out the Third Partition. Kościuszko left Russian prison in 1796 and remained a symbol of the fight for freedom for the rest of his life.',
    'Після Мацейовиць командування перебрав Томаш Вавжецький, але 4 листопада війська Суворова здобули варшавську Прагу, вбивши тисячі оборонців і мешканців. Варшава капітулювала. 1795 року Росія, Пруссія та Австрія здійснили третій поділ. Костюшко вийшов з російської в’язниці 1796 року й до кінця життя залишився символом боротьби за свободу.'),
  battles: [
    {
      id: 'raclawice', date: '1794-04-04', ll: [50.27, 20.23], hres: 'win',
      name: N('Racławice', 'Racławice', 'Рацлавиці'),
      brief: N(
        'Korpus generała Tormasowa zagradza nam drogę do Warszawy. Rosyjskie działa stoją na wzgórzu, a piechota osłania je w zaroślach. Kościuszko osobiście poprowadzi kosynierów krakowskich na baterię. Zdobądź lub zniszcz działa wroga.',
        'General Tormasov’s corps bars our way to Warsaw. Russian guns stand on the hill, screened by infantry in the thickets. Kościuszko will personally lead the Kraków scythemen against the battery. Capture or destroy the enemy guns.',
        'Корпус генерала Тормасова заступає нам шлях до Варшави. Російські гармати стоять на пагорбі, а піхота прикриває їх у заростях. Костюшко особисто поведе краківських косинерів на батарею. Захопи або знищ ворожі гармати.'),
      hist: N(
        '4 kwietnia 1794 roku pod Racławicami około 320 kosynierów, prowadzonych przez Kościuszkę, szturmem zdobyło rosyjską baterię 12 dział. Wsławił się Wojciech Bartosz Głowacki, który czapką zgasił lont armaty. Rosjanie się wycofali. Zwycięstwo nie miało wielkiego znaczenia wojskowego, ale porwało naród — kosynierzy stali się legendą.',
        'On 4 April 1794 at Racławice about 320 scythemen led by Kościuszko stormed a Russian battery of 12 guns. Wojciech Bartosz Głowacki became famous for snuffing out a cannon’s fuse with his cap. The Russians withdrew. The victory had little military weight, but it electrified the nation — the scythemen became a legend.',
        '4 квітня 1794 року під Рацлавицями близько 320 косинерів на чолі з Костюшком штурмом захопили російську батарею з 12 гармат. Прославився Войцех Бартош Гловацький, який шапкою загасив ґніт гармати. Росіяни відступили. Перемога не мала великого військового значення, але запалила народ — косинери стали легендою.'),
      map: { w: 40, h: 26, seed: 71, f: [['hill', 29, 11, 5], ['forest', 24, 7, 3, .7], ['forest', 24, 16, 3, .7], ['village', 7, 13, 3], ['road', [[0, 13], [40, 13]]], ['field', 14, 6, 5], ['field', 16, 20, 5], ['river', [[0, 22], [10, 23], [20, 25]], 1], ['trees', 15]] },
      P: [['kosy', 7, 11], ['kosy', 7, 15], ['kosy', 9, 18], ['pol_pie', 8, 7], ['pol_pie', 7, 19], ['pol_art', 5, 13], ['ulani', 9, 3], ['cmd', 5, 15, { name: N('Tadeusz Kościuszko', 'Tadeusz Kościuszko', 'Тадеуш Костюшко') }]],
      E: [['ros_art', 29, 10], ['ros_art', 30, 12], ['ros_art', 29, 14], ['ros_pie', 25, 8], ['ros_pie', 25, 16], ['ros_pie', 26, 12], ['ros_strz', 21, 13], ['ros_pie', 32, 12], ['ros_drag', 34, 6, { wake: 7 }], ['ros_kozak', 34, 20, { wake: 7 }]],
      obj: { type: 'guns' },
    },
    {
      id: 'warszawa1794', date: '1794-04-17', ll: [52.245, 21.01], hres: 'win',
      name: N('Insurekcja warszawska', 'Warsaw Insurrection', 'Варшавське повстання 1794'),
      brief: N(
        'Wielki Czwartek, świt. Rosyjski garnizon ambasadora Igelströma ma rozbroić polskie oddziały. Uprzedzamy go: żołnierze i mieszczanie Jana Kilińskiego wychodzą na ulice. Zdobądź pałac ambasady przy Miodowej.',
        'Maundy Thursday, dawn. Ambassador Igelström’s Russian garrison is about to disarm the Polish troops. We strike first: soldiers and Jan Kiliński’s townsmen take to the streets. Capture the embassy palace on Miodowa Street.',
        'Великий четвер, світанок. Російський гарнізон посла Ігельстрьома має роззброїти польські частини. Випереджаємо його: вояки й міщани Яна Кілінського виходять на вулиці. Здобудь палац посольства на Медовій.'),
      hist: N(
        '17–18 kwietnia 1794 roku w Warszawie wybuchło powstanie. Walki uliczne trwały dwa dni; Rosjanie stracili kilka tysięcy zabitych, rannych i jeńców. Igelström wymknął się z miasta, a ambasada została zdobyta wraz z tajnym archiwum dowodzącym przekupstwa polskich polityków. Szewc Jan Kiliński stał się bohaterem stolicy.',
        'On 17–18 April 1794 an uprising broke out in Warsaw. Street fighting lasted two days; the Russians lost several thousand killed, wounded and captured. Igelström slipped out of the city, and the embassy was taken together with its secret archive proving the bribery of Polish politicians. The shoemaker Jan Kiliński became the hero of the capital.',
        '17–18 квітня 1794 року у Варшаві спалахнуло повстання. Вуличні бої тривали два дні; росіяни втратили кілька тисяч убитими, пораненими й полоненими. Ігельстрьом вислизнув з міста, а посольство здобули разом із таємним архівом, що доводив підкуп польських політиків. Швець Ян Кілінський став героєм столиці.'),
      map: { w: 40, h: 26, seed: 82, urban: true, base: 't', f: [['town', 0, 0, 33, 25, 0, 5, 4], ['river', [[37, 0], [36, 13], [37, 26]], 4], ['rect', 15, 10, 19, 15, 't'], ['street', [[0, 13], [33, 13]], 2], ['street', [[17, 0], [17, 25]], 2]] },
      P: [['pol_pie', 3, 9], ['pol_pie', 3, 17], ['mieszczanie', 5, 5], ['mieszczanie', 6, 13], ['mieszczanie', 5, 21], ['pol_art', 2, 13], ['cmd', 3, 13, { name: N('Jan Kiliński', 'Jan Kiliński', 'Ян Кілінський') }]],
      E: [['ros_pie', 17, 9], ['ros_pie', 17, 17], ['ros_pie', 26, 12], ['ros_pie', 12, 5, { ai: 'attack', wakeT: 15 }], ['ros_art', 22, 13], ['ros_art', 13, 20], ['ros_kozak', 29, 18, { wake: 6 }]],
      obj: { type: 'capture', x: 26, y: 13, r: 3, hold: 40 },
    },
    {
      id: 'szczekociny', legend: true, date: '1794-06-06', ll: [50.63, 19.82], hres: 'loss',
      name: N('Szczekociny', 'Szczekociny', 'Щекоцини'),
      brief: N(
        'Do Rosjan Denisowa dołączyła armia pruska pod osobistym dowództwem króla Fryderyka Wilhelma II. Przewaga wroga jest ogromna. Utrzymaj pozycję na wzgórzach do końca czasu, by armia mogła wycofać się w porządku.',
        'Denisov’s Russians have been joined by the Prussian army under King Frederick William II himself. The enemy is far stronger. Hold the hills until time runs out so the army can withdraw in good order.',
        'До росіян Денисова приєдналася прусська армія під особистим командуванням короля Фрідріха Вільгельма II. Перевага ворога величезна. Утримай позицію на пагорбах до кінця часу, щоб армія могла відступити в порядку.'),
      hist: N(
        '6 czerwca 1794 roku pod Szczekocinami około 15 tysięcy powstańców starło się z blisko 26 tysiącami Prusaków i Rosjan. Polacy przegrali, ponosząc ciężkie straty; polegli generałowie Józef Wodzicki i Jan Grochowski. Kościuszko wycofał się ku Warszawie, a kilka dni później Prusacy zajęli Kraków.',
        'On 6 June 1794 at Szczekociny about 15,000 insurgents clashed with nearly 26,000 Prussians and Russians. The Poles were defeated with heavy losses; Generals Józef Wodzicki and Jan Grochowski fell. Kościuszko withdrew towards Warsaw, and a few days later the Prussians took Kraków.',
        '6 червня 1794 року під Щекоцинами близько 15 тисяч повстанців зіткнулися з майже 26 тисячами пруссаків і росіян. Поляки зазнали поразки з тяжкими втратами; загинули генерали Юзеф Водзицький і Ян Гроховський. Костюшко відступив до Варшави, а за кілька днів пруссаки зайняли Краків.'),
      map: { w: 40, h: 26, seed: 93, f: [['hill', 11, 8, 4], ['hill', 12, 18, 4], ['forest', 4, 13, 3], ['field', 24, 8, 6], ['field', 24, 19, 6], ['village', 30, 13, 3], ['road', [[0, 13], [40, 13]]], ['river', [[20, 0], [19, 26]], 1], ['bridge', 19, 13, 'h'], ['ford', 20, 4, 1.2]] },
      P: [['pol_pie', 12, 7], ['pol_pie', 12, 18], ['pol_pie', 14, 13], ['kosy', 9, 10], ['kosy', 9, 16], ['pol_art', 11, 9], ['pol_art', 11, 17], ['ulani', 6, 13], ['cmd', 8, 13, { name: N('Tadeusz Kościuszko', 'Tadeusz Kościuszko', 'Тадеуш Костюшко') }]],
      E: [['prus_pie', 30, 7, { ai: 'attack', flag: 1 }], ['prus_pie', 30, 19, { ai: 'attack' }], ['prus_pie', 33, 13, { ai: 'attack' }], ['prus_art', 27, 10, { ai: 'attack' }], ['prus_art', 27, 16, { ai: 'attack' }], ['prus_hus', 35, 4, { ai: 'attack', wakeT: 60 }], ['ros_pie', 33, 22, { ai: 'attack' }], ['ros_kozak', 36, 24, { ai: 'attack', wakeT: 40 }]],
      R: [{ t: 90, side: 'E', u: [['prus_pie', 39, 12, { ai: 'attack' }], ['prus_art', 39, 15, { ai: 'attack' }], ['prus_hus', 39, 3, { ai: 'attack' }]] }],
      flagE: FL_PR,
      obj: { type: 'hold', x: 12, y: 13, r: 6, time: 300 },
    },
    {
      id: 'maciejowice', legend: true, date: '1794-10-10', ll: [51.69, 21.56], hres: 'loss',
      name: N('Maciejowice', 'Maciejowice', 'Мацейовиці'),
      brief: N(
        'Kościuszko chce nie dopuścić do połączenia korpusów Fersena i Suworowa. Czeka na nas tylko część wojska — dywizja Adama Ponińskiego ma nadejść z północy. Broń wzgórza przy dworze do końca czasu.',
        'Kościuszko wants to stop the corps of Fersen and Suvorov from joining. Only part of our army is here — Adam Poniński’s division is to arrive from the north. Defend the hills by the manor until time runs out.',
        'Костюшко хоче не допустити з’єднання корпусів Ферзена й Суворова. З нами лише частина війська — дивізія Адама Понінського має підійти з півночі. Обороняй пагорби біля двору до кінця часу.'),
      hist: N(
        '10 października 1794 roku pod Maciejowicami około 7 tysięcy Polaków walczyło z 12–14 tysiącami Rosjan generała Fersena. Dywizja Ponińskiego nie zdążyła na pole bitwy. Wojsko polskie zostało rozbite, a ranny Kościuszko dostał się do niewoli. Klęska przesądziła o losie powstania.',
        'On 10 October 1794 at Maciejowice about 7,000 Poles fought 12–14,000 Russians under General Fersen. Poniński’s division did not reach the battlefield in time. The Polish army was routed and the wounded Kościuszko was taken prisoner. The defeat sealed the fate of the uprising.',
        '10 жовтня 1794 року під Мацейовицями близько 7 тисяч поляків билися з 12–14 тисячами росіян генерала Ферзена. Дивізія Понінського не встигла на поле бою. Польське військо було розбите, а поранений Костюшко потрапив у полон. Поразка вирішила долю повстання.'),
      map: { w: 40, h: 26, seed: 104, f: [['hill', 10, 13, 5], ['village', 6, 13, 2.5], ['swamp', 20, 5, 4], ['swamp', 22, 21, 4], ['field', 28, 13, 6], ['forest', 36, 4, 4], ['forest', 36, 22, 4], ['road', [[0, 13], [40, 13]]], ['trench', [[13, 8], [14, 13], [13, 18]]]] },
      P: [['pol_pie', 13, 9], ['pol_pie', 14, 13], ['pol_pie', 13, 17], ['kosy', 10, 11], ['kosy', 10, 16], ['pol_art', 11, 9], ['pol_art', 11, 17], ['ulani', 6, 9], ['cmd', 8, 13, { name: N('Tadeusz Kościuszko', 'Tadeusz Kościuszko', 'Тадеуш Костюшко') }]],
      E: [['ros_pie', 30, 8, { ai: 'attack' }], ['ros_pie', 30, 13, { ai: 'attack' }], ['ros_pie', 30, 18, { ai: 'attack' }], ['ros_art', 26, 11, { ai: 'attack' }], ['ros_art', 26, 15, { ai: 'attack' }], ['ros_drag', 35, 3, { ai: 'attack', wakeT: 50 }], ['ros_kozak', 35, 23, { ai: 'attack', wakeT: 30 }]],
      R: [{ t: 80, side: 'E', u: [['ros_pie', 39, 10, { ai: 'attack' }], ['ros_pie', 39, 16, { ai: 'attack' }], ['ros_art', 39, 13, { ai: 'attack' }]] }, { t: 160, side: 'E', u: [['ros_drag', 15, 25, { ai: 'attack' }], ['ros_kozak', 20, 0, { ai: 'attack' }]] }],
      ev: [{ t: 120, type: 'msg', msg: N('Wieści z północy: dywizja Ponińskiego nie zdąży.', 'News from the north: Poniński’s division will not arrive in time.', 'Вісті з півночі: дивізія Понінського не встигне.'), cls: 'bad' }],
      obj: { type: 'hold', x: 11, y: 13, r: 6, time: 330 },
    },
  ],
});
