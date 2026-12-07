CAMPAIGNS.push({
  id: '1830', years: '1830–1831', region: 'PL', flagP: FL_PL, flagE: FL_RU, gold0: 360,
  recruit: ['pol_pie19', 'strzelcy', 'ulani', 'krakusi', 'pol_art', 'kosy'],
  title: N('Powstanie listopadowe', 'November Uprising', 'Листопадове повстання'),
  intro: N(
    'Noc 29 listopada 1830 roku. Spiskowcy ze Szkoły Podchorążych atakują Belweder, a lud Warszawy zdobywa Arsenał. Królestwo Polskie, związane unią z Rosją, wypowiada posłuszeństwo carowi Mikołajowi I. Sejm detronizuje cara, a polska armia — jedna z najlepiej wyszkolonych w Europie — staje do wojny z potęgą rosyjską.',
    'The night of 29 November 1830. Conspirators from the Officer Cadet School attack the Belweder palace, and the people of Warsaw seize the Arsenal. The Kingdom of Poland, joined to Russia by personal union, rises against Tsar Nicholas I. The Sejm dethrones the Tsar, and the Polish army — one of the best-trained in Europe — goes to war against Russian might.',
    'Ніч на 29 листопада 1830 року. Змовники зі Школи підхорунжих атакують Бельведер, а люд Варшави захоплює Арсенал. Королівство Польське, пов’язане унією з Росією, виступає проти царя Миколи I. Сейм детронізує царя, і польська армія — одна з найкраще вишколених у Європі — стає до війни з російською потугою.'),
  about: N(
    '<p>Powstanie listopadowe (1830–1831) było wojną Królestwa Polskiego z Rosją. Wybuchło w Warszawie w nocy 29 listopada 1830 roku. W styczniu 1831 roku Sejm ogłosił detronizację Mikołaja I. Polska armia, licząca początkowo ok. 30 tysięcy żołnierzy, rozrosła się do ponad 70 tysięcy.</p><p>Polacy odnieśli wiele zwycięstw — pod Stoczkiem, Wawrem, Dębem Wielkim i Iganiami — ale wahania dowództwa i brak zdecydowanej strategii zmarnowały szanse. Zryw objął także Litwę i Wołyń. Po upadku Warszawy we wrześniu 1831 roku armia przekroczyła granicę pruską.</p><p>Po klęsce nastąpiły represje, likwidacja konstytucji i Wielka Emigracja, w której znaleźli się m.in. Adam Mickiewicz, Fryderyk Chopin i Joachim Lelewel.</p>',
    '<p>The November Uprising (1830–1831) was a war between the Kingdom of Poland and Russia. It broke out in Warsaw on the night of 29 November 1830. In January 1831 the Sejm declared Nicholas I dethroned. The Polish army, about 30,000 strong at first, grew to over 70,000.</p><p>The Poles won many victories — at Stoczek, Wawer, Dębe Wielkie and Iganie — but hesitant leadership and the lack of a decisive strategy wasted their chances. The revolt also spread to Lithuania and Volhynia. After the fall of Warsaw in September 1831 the army crossed into Prussia.</p><p>Defeat brought repression, the abolition of the constitution and the Great Emigration, which included Adam Mickiewicz, Frédéric Chopin and Joachim Lelewel.</p>',
    '<p>Листопадове повстання (1830–1831) — війна Королівства Польського з Росією. Воно спалахнуло у Варшаві в ніч на 29 листопада 1830 року. У січні 1831 року Сейм оголосив детронізацію Миколи I. Польська армія, спершу близько 30 тисяч вояків, зросла до понад 70 тисяч.</p><p>Поляки здобули чимало перемог — під Сточком, Вавром, Дембом-Великим та Іганями, — але вагання командування й брак рішучої стратегії змарнували шанси. Повстання охопило також Литву й Волинь. Після падіння Варшави у вересні 1831 року армія перейшла прусський кордон.</p><p>Поразка принесла репресії, скасування конституції та Велику еміграцію, до якої належали Адам Міцкевич, Фридерик Шопен та Йоахим Лелевель.</p>'),
  outro: N(
    '8 września 1831 roku Warszawa skapitulowała. Resztki armii przeszły do Prus, a kilkanaście tysięcy uczestników powstania udało się na emigrację. Konstytucję Królestwa zastąpił Statut Organiczny, uniwersytety w Warszawie i Wilnie zamknięto, a majątki powstańców skonfiskowano. Na stokach Cytadeli Warszawskiej, wzniesionej po powstaniu, przez dziesięciolecia więziono i stracono wielu polskich patriotów.',
    'On 8 September 1831 Warsaw capitulated. The remnants of the army crossed into Prussia, and more than ten thousand insurgents went into exile. The Kingdom’s constitution was replaced by the Organic Statute, the universities of Warsaw and Vilnius were closed and insurgents’ estates confiscated. In the Warsaw Citadel, built after the uprising, many Polish patriots were imprisoned and executed for decades.',
    '8 вересня 1831 року Варшава капітулювала. Рештки армії перейшли до Пруссії, а понад десять тисяч учасників повстання подалися на еміграцію. Конституцію Королівства замінив Органічний статут, університети у Варшаві й Вільні закрили, маєтки повстанців конфіскували. У Варшавській цитаделі, зведеній після повстання, десятиліттями ув’язнювали й страчували польських патріотів.'),
  battles: [
    {
      id: 'stoczek', date: '1831-02-14', ll: [51.96, 21.97], hres: 'win',
      name: N('Stoczek', 'Stoczek', 'Сточек'),
      brief: N(
        'Generał Józef Dwernicki z korpusem jazdy wyszedł naprzeciw dywizji generała Geismara. Rosyjscy dragoni idą rozciągnięci w marszu. Uderz jazdą, zanim zdążą się sformować, a artylerią konną rozbij ich baterie.',
        'General Józef Dwernicki and his cavalry corps have marched to meet General Geismar’s division. The Russian dragoons are strung out on the march. Strike with the cavalry before they can form up, and break their batteries with horse artillery.',
        'Генерал Юзеф Дверницький зі своїм кінним корпусом вийшов назустріч дивізії генерала Ґейсмара. Російські драгуни розтягнулися на марші. Вдар кіннотою, поки вони не встигли вишикуватися, а кінною артилерією розбий їхні батареї.'),
      hist: N(
        '14 lutego 1831 roku pod Stoczkiem jazda Dwernickiego rozbiła dragonów Geismara, zdobywając 8 dział. Było to pierwsze zwycięstwo wojny 1831 roku. Wiadomość o nim podniosła na duchu całe Królestwo — Polacy uwierzyli, że mogą pokonać armię carską.',
        'On 14 February 1831 at Stoczek Dwernicki’s cavalry routed Geismar’s dragoons and captured 8 guns. It was the first victory of the 1831 war. The news lifted the spirits of the whole Kingdom — the Poles came to believe they could beat the Tsar’s army.',
        '14 лютого 1831 року під Сточком кіннота Дверницького розбила драгунів Ґейсмара й захопила 8 гармат. Це була перша перемога війни 1831 року. Звістка про неї підняла дух усього Королівства — поляки повірили, що можуть перемогти царську армію.'),
      map: { w: 40, h: 26, seed: 115, winter: true, f: [['forest', 4, 4, 5], ['forest', 6, 22, 4], ['hill', 14, 13, 3], ['field', 24, 13, 7], ['village', 34, 13, 3], ['road', [[0, 13], [40, 13]]], ['forest', 26, 2, 3], ['swamp', 22, 23, 3]] },
      P: [['ulani', 10, 9], ['ulani', 10, 17], ['ulani', 12, 13], ['krakusi', 7, 5], ['pol_art', 14, 12, { men: 12 }], ['pol_pie19', 9, 13, { men: 60 }], ['cmd', 6, 13, { name: N('Józef Dwernicki', 'Józef Dwernicki', 'Юзеф Дверницький') }]],
      E: [['ros_drag', 25, 10, { ai: 'attack' }], ['ros_drag', 26, 16, { ai: 'attack' }], ['ros_drag', 30, 13, { ai: 'attack', wakeT: 30 }], ['ros_art', 29, 11], ['ros_art', 29, 15], ['ros_kozak', 33, 5, { ai: 'attack', wakeT: 45 }], ['ros_pie19', 34, 13]],
      obj: { type: 'rout' },
    },
    {
      id: 'olszynka', date: '1831-02-25', ll: [52.245, 21.13], hres: 'draw',
      name: N('Olszynka Grochowska', 'Olszynka Grochowska', 'Ольшинка Гроховська'),
      brief: N(
        'Armia feldmarszałka Dybicza podchodzi pod Warszawę. Klucz do naszej pozycji to Olszynka — olchowy lasek na przedpolu Pragi. Utrzymaj go do końca czasu. Gdy jazda rosyjska rzuci się na nasze linie, odpowiedz kontratakiem.',
        'Field Marshal Diebitsch’s army approaches Warsaw. The key to our position is the Olszynka — an alder grove before Praga. Hold it until time runs out. When the Russian cavalry throws itself at our lines, counterattack.',
        'Армія фельдмаршала Дибича підходить до Варшави. Ключ до нашої позиції — Ольшинка, вільховий гай на передпіллі Праги. Утримай його до кінця часу. Коли російська кіннота кинеться на наші лінії, контратакуй.'),
      hist: N(
        '25 lutego 1831 roku około 40 tysięcy Polaków broniło się przed blisko 60 tysiącami Rosjan. Olszynka kilkakrotnie przechodziła z rąk do rąk; ranny został generał Józef Chłopicki. Pod wieczór Polacy wycofali się na Pragę, ale Rosjanie, wyczerpani stratami, nie odważyli się szturmować Warszawy. Bitwa była taktycznie nierozstrzygnięta.',
        'On 25 February 1831 about 40,000 Poles defended against nearly 60,000 Russians. The alder grove changed hands several times; General Józef Chłopicki was wounded. In the evening the Poles withdrew to Praga, but the Russians, exhausted by their losses, did not dare to storm Warsaw. The battle was tactically indecisive.',
        '25 лютого 1831 року близько 40 тисяч поляків оборонялися від майже 60 тисяч росіян. Вільшаник кілька разів переходив з рук у руки; був поранений генерал Юзеф Хлопицький. Надвечір поляки відступили на Прагу, але росіяни, виснажені втратами, не наважилися штурмувати Варшаву. Битва була тактично нерозв’язною.'),
      map: { w: 40, h: 26, seed: 126, winter: true, f: [['forest', 17, 13, 4.5, .9], ['swamp', 12, 4, 3], ['swamp', 12, 22, 3], ['field', 28, 8, 6], ['field', 28, 19, 6], ['road', [[0, 13], [40, 13]]], ['village', 34, 13, 2.5], ['trench', [[14, 9], [15, 13], [14, 17]]]] },
      P: [['pol_pie19', 17, 11], ['pol_pie19', 17, 15], ['pol_pie19', 14, 9], ['pol_pie19', 14, 17], ['strzelcy', 20, 13], ['pol_art', 11, 11], ['pol_art', 11, 15], ['ulani', 7, 6], ['ulani', 7, 20], ['cmd', 9, 13, { name: N('Józef Chłopicki', 'Józef Chłopicki', 'Юзеф Хлопицький') }]],
      E: [['ros_pie19', 30, 9, { ai: 'attack' }], ['ros_pie19', 30, 13, { ai: 'attack' }], ['ros_pie19', 30, 17, { ai: 'attack' }], ['ros_gwar', 34, 13, { ai: 'attack', wakeT: 90 }], ['ros_art', 27, 11, { ai: 'attack' }], ['ros_art', 27, 15, { ai: 'attack' }], ['ros_art', 33, 9]],
      R: [{ t: 120, side: 'E', u: [['ros_pie19', 39, 6, { ai: 'attack' }], ['ros_pie19', 39, 20, { ai: 'attack' }]] }, { t: 210, side: 'E', u: [['ros_drag', 39, 12, { ai: 'attack' }], ['ros_drag', 39, 14, { ai: 'attack' }]], msg: N('Szarża kirasjerów rosyjskich!', 'The Russian cuirassiers charge!', 'Атака російських кірасирів!') }],
      obj: { type: 'hold', x: 17, y: 13, r: 4.5, time: 330 },
    },
    {
      id: 'iganie', date: '1831-04-10', ll: [52.14, 22.36], hres: 'win',
      name: N('Iganie', 'Iganie', 'Ігане'),
      brief: N(
        'Generał Ignacy Prądzyński prowadzi śmiały manewr na tyły korpusu Rosena. Rosjanie bronią przeprawy przez Muchawiec i grobli w Iganiach. Przejdź most, rozbij baterie i przegoń korpus.',
        'General Ignacy Prądzyński leads a daring manoeuvre into the rear of Rosen’s corps. The Russians defend the crossing of the Muchawka and the dike at Iganie. Cross the bridge, smash the batteries and drive the corps away.',
        'Генерал Ігнацій Прондзинський веде сміливий маневр у тил корпусу Розена. Росіяни обороняють переправу через Мухавку й греблю в Іганях. Перейди міст, розбий батареї й прожени корпус.'),
      hist: N(
        '10 kwietnia 1831 roku Prądzyński pokonał pod Iganiami korpus barona Rosena. Polacy zdobyli przeprawę na Muchawce i wzięli do niewoli około 2 tysięcy jeńców. Zwycięstwo mogło otworzyć drogę do rozbicia całej armii rosyjskiej, ale naczelny wódz Jan Skrzynecki nie wykorzystał sukcesu.',
        'On 10 April 1831 Prądzyński defeated Baron Rosen’s corps at Iganie. The Poles seized the crossing on the Muchawka and took about 2,000 prisoners. The victory could have opened the way to destroying the whole Russian army, but the commander-in-chief Jan Skrzynecki failed to exploit it.',
        '10 квітня 1831 року Прондзинський розбив під Іганями корпус барона Розена. Поляки здобули переправу на Мухавці й узяли в полон близько 2 тисяч осіб. Перемога могла відкрити шлях до розгрому всієї російської армії, але головнокомандувач Ян Скшинецький не скористався успіхом.'),
      map: { w: 40, h: 26, seed: 137, f: [['river', [[19, 0], [20, 8], [19, 16], [20, 26]], 2], ['swamp', 19, 5, 3], ['swamp', 20, 20, 3], ['road', [[0, 13], [40, 13]]], ['village', 26, 12, 3], ['field', 10, 8, 5], ['field', 32, 20, 5], ['forest', 6, 21, 4], ['hill', 30, 8, 2.5]] },
      P: [['pol_pie19', 12, 11], ['pol_pie19', 12, 15], ['pol_pie19', 9, 13], ['strzelcy', 15, 13], ['pol_art', 13, 9], ['ulani', 7, 6], ['ulani', 7, 20], ['cmd', 6, 13, { name: N('Ignacy Prądzyński', 'Ignacy Prądzyński', 'Ігнацій Прондзинський') }]],
      E: [['ros_pie19', 22, 13, { mor: 62 }], ['ros_pie19', 26, 10, { mor: 62 }], ['ros_pie19', 27, 16, { mor: 62 }], ['ros_art', 30, 8], ['ros_kozak', 32, 18, { wake: 6 }], ['ros_drag', 34, 12, { wake: 6 }]],
      obj: { type: 'rout' },
    },
    {
      id: 'wola1831', legend: true, date: '1831-09-06', ll: [52.235, 20.96], hres: 'loss',
      name: N('Reduta Wolska', 'The Wola Redoubt', 'Вольський редут'),
      brief: N(
        'Armia Paskiewicza szturmuje zachodnie przedpola Warszawy. Generał Józef Sowiński, inwalida z drewnianą nogą, broni reduty przy kościele na Woli. W pobliskiej reducie nr 54 stoi artyleria Juliana Ordona. Utrzymaj szańce jak najdłużej.',
        'Paskevich’s army storms the western approaches of Warsaw. General Józef Sowiński, an invalid with a wooden leg, defends the redoubt by the church in Wola. Julian Ordon’s artillery holds the nearby Redoubt 54. Hold the earthworks as long as you can.',
        'Армія Паскевича штурмує західні підступи до Варшави. Генерал Юзеф Совінський, інвалід із дерев’яною ногою, обороняє редут біля костелу на Волі. У сусідньому редуті № 54 стоїть артилерія Юліана Ордона. Утримуй шанці якнайдовше.'),
      hist: N(
        '6 września 1831 roku Rosjanie zdobyli Wolę. W reducie 54 doszło do wybuchu prochowni — legendę o jej obronie uwiecznił Adam Mickiewicz w wierszu „Reduta Ordona”. Generał Sowiński zginął przy kościele wolskim, broniąc się do końca. Dwa dni później Warszawa skapitulowała.',
        'On 6 September 1831 the Russians took Wola. In Redoubt 54 the powder magazine exploded — the legend of its defence was immortalised by Adam Mickiewicz in the poem "Ordon’s Redoubt". General Sowiński died by the Wola church, fighting to the end. Two days later Warsaw capitulated.',
        '6 вересня 1831 року росіяни захопили Волю. У редуті № 54 вибухнув пороховий склад — легенду про його оборону увічнив Адам Міцкевич у вірші «Редут Ордона». Генерал Совінський загинув біля вольського костелу, борючись до кінця. Через два дні Варшава капітулювала.'),
      map: { w: 40, h: 26, seed: 148, f: [['fort', 10, 4, 15, 9], ['fort', 10, 15, 16, 21], ['village', 6, 13, 3], ['field', 26, 8, 7], ['field', 26, 19, 7], ['road', [[0, 13], [40, 13]]], ['tile', 13, 18, 'h'], ['tile', 12, 7, 'h']] },
      P: [['pol_pie19', 12, 6], ['pol_pie19', 13, 18], ['pol_pie19', 9, 12], ['pol_art', 14, 6], ['pol_art', 14, 17], ['pol_art', 12, 19], ['strzelcy', 18, 12], ['cmd', 12, 17, { name: N('Józef Sowiński', 'Józef Sowiński', 'Юзеф Совінський') }]],
      E: [['ros_pie19', 30, 6, { ai: 'attack' }], ['ros_pie19', 30, 13, { ai: 'attack' }], ['ros_pie19', 30, 20, { ai: 'attack' }], ['ros_gwar', 34, 13, { ai: 'attack', wakeT: 60 }], ['ros_art', 26, 9, { ai: 'attack' }], ['ros_art', 26, 17, { ai: 'attack' }], ['ros_art', 33, 4]],
      R: [{ t: 100, side: 'E', u: [['ros_pie19', 39, 8, { ai: 'attack' }], ['ros_gwar', 39, 18, { ai: 'attack' }], ['ros_art', 39, 13, { ai: 'attack' }]] }, { t: 200, side: 'E', u: [['ros_pie19', 39, 4, { ai: 'attack' }], ['ros_pie19', 39, 22, { ai: 'attack' }]] }],
      obj: { type: 'hold', x: 13, y: 13, r: 7, time: 300 },
    },
  ],
});
