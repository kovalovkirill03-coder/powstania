const FL_RED = ['#cc2222'], FL_WHITE = ['#ffffff', '#2255aa', '#cc2222'];
CAMPAIGNS.push({
  id: '1920ua', years: '1919–1922', region: 'UA', flagP: ['#111111', '#2f6fd0', '#f2cc30'], flagE: FL_RED, gold0: 280,
  recruit: ['pow_ua', 'koz_konni', 'taczanka', 'ua_km'],
  title: N('Chołodny Jar', 'Kholodny Yar', 'Холодний Яр'),
  intro: N(
    'Chołodny Jar — wielki las na Czehryńszczyźnie, kolebka kozackich i hajdamackich tradycji. W 1919 roku chłopi z okolicznych wsi tworzą tu Republikę Chołodnojarską pod czarnym sztandarem z napisem „Wola Ukrainy albo śmierć”. Walczą z białymi Denikina, potem z Armią Czerwoną i Czeka — długo po tym, jak regularna armia URL opuściła Ukrainę.',
    'Kholodny Yar — a great forest in the Chyhyryn region, cradle of Cossack and haidamak traditions. In 1919 peasants from the surrounding villages create the Kholodny Yar Republic here under a black banner reading "Ukraine’s freedom or death". They fight Denikin’s Whites, then the Red Army and the Cheka — long after the regular UPR army has left Ukraine.',
    'Холодний Яр — великий ліс на Чигиринщині, колиска козацьких і гайдамацьких традицій. 1919 року селяни з навколишніх сіл утворюють тут Холодноярську республіку під чорним прапором із написом «Воля України або смерть». Вони воюють із білими Денікіна, потім із Червоною армією та ЧК — довго після того, як регулярна армія УНР покинула Україну.'),
  about: N(
    '<p>Republika Chołodnojarska (1919–1922) była jednym z najdłużej trwających ośrodków ukraińskiego oporu zbrojnego. Jej centrum była wieś Melnyky, a przywódcami — Wasyl Czuczupak i jego bracia, a później otamani Iwan Derkacz, Kost Pestuszko i inni. Oddziały liczyły od kilkuset do kilku tysięcy ludzi.</p><p>Powstańcy uznawali władzę URL i Symona Petlury. Walczyli z białymi, Armią Czerwoną i oddziałami Czeka, stosując zasadzki i rajdy taczankowe.</p><p>Historię Chołodnego Jaru spopularyzowała powieść-wspomnienie Jurija Horlis-Horskiego „Chołodny Jar”.</p>',
    '<p>The Kholodny Yar Republic (1919–1922) was one of the longest-lasting centres of Ukrainian armed resistance. Its centre was the village of Melnyky and its leaders were Vasyl Chuchupak and his brothers, later otamans Ivan Derkach, Kost Pestushko and others. Its units numbered from a few hundred to several thousand men.</p><p>The insurgents recognised the authority of the UPR and Symon Petliura. They fought the Whites, the Red Army and the Cheka, using ambushes and tachanka raids.</p><p>The story of Kholodny Yar was popularised by Yuri Horlis-Horsky’s memoir-novel "Kholodny Yar".</p>',
    '<p>Холодноярська республіка (1919–1922) — один із найдовших осередків українського збройного опору. Її центром було село Мельники, а провідниками — Василь Чучупак і його брати, згодом отамани Іван Деркач, Кость Пестушко та інші. Загони налічували від кількох сотень до кількох тисяч осіб.</p><p>Повстанці визнавали владу УНР і Симона Петлюри. Вони воювали з білими, Червоною армією та ЧК, застосовуючи засідки й тачанкові рейди.</p><p>Історію Холодного Яру популяризував роман-спогад Юрія Горліс-Горського «Холодний Яр».</p>'),
  outro: N(
    'Jesienią 1922 roku Czeka zwabiła otamanów Chołodnego Jaru na rzekome spotkanie z podziemiem w Zwenyhorodce i aresztowała ich. W lutym 1923 roku więźniowie wywołali bunt w kijowskim więzieniu Łukjaniwka i zginęli w walce ze strażnikami. Chołodny Jar stał się w Ukrainie symbolem nieugiętego oporu.',
    'In autumn 1922 the Cheka lured the otamans of Kholodny Yar to a supposed meeting with the underground in Zvenyhorodka and arrested them. In February 1923 the prisoners rose up in Kyiv’s Lukianivka prison and died fighting the guards. In Ukraine Kholodny Yar became a symbol of unbending resistance.',
    'Восени 1922 року ЧК заманила отаманів Холодного Яру на нібито зустріч із підпіллям у Звенигородці й заарештувала їх. У лютому 1923 року в’язні підняли бунт у київській Лук’янівській в’язниці й загинули в бою з охороною. В Україні Холодний Яр став символом незламного опору.'),
  battles: [
    {
      id: 'zasadzka1919', date: '1919-10-15', ll: [49.13, 32.35], hres: 'win',
      name: N('Zasadzka na białych', 'Ambush on the Whites', 'Засідка на білих'),
      brief: N(
        'Kolumna Armii Ochotniczej Denikina maszeruje drogą przez las ku Czehryniowi. Hajdamacy Chołodnego Jaru czekają w gęstwinie. Zatrzymaj kolumnę ogniem taczanek, a potem dobij ją jazdą.',
        'A column of Denikin’s Volunteer Army marches along the forest road towards Chyhyryn. The haidamaks of Kholodny Yar wait in the thickets. Stop the column with tachanka fire, then finish it with cavalry.',
        'Колона Добровольчої армії Денікіна марширує лісовим шляхом на Чигирин. Гайдамаки Холодного Яру чекають у хащах. Зупини колону вогнем тачанок, а потім добий її кіннотою.'),
      hist: N(
        'Jesienią 1919 roku, gdy armia Denikina zajęła większość Ukrainy, oddziały Chołodnego Jaru prowadziły przeciw niej wojnę podjazdową — zasadzki na drogach, napady na garnizony i pociągi. Biali przeprowadzili kilka ekspedycji karnych, paląc m.in. wieś Melnyky, lecz nie zdołali opanować lasu.',
        'In autumn 1919, when Denikin’s army held most of Ukraine, the Kholodny Yar units waged guerrilla war against it — road ambushes, raids on garrisons and trains. The Whites mounted several punitive expeditions, burning among others the village of Melnyky, but could not master the forest.',
        'Восени 1919 року, коли армія Денікіна захопила більшу частину України, загони Холодного Яру вели проти неї партизанську війну — засідки на шляхах, напади на гарнізони й потяги. Білі влаштували кілька каральних експедицій, спаливши, зокрема, село Мельники, але не змогли опанувати ліс.'),
      map: { w: 42, h: 26, seed: 321, f: [['forest', 12, 6, 7, .9], ['forest', 24, 20, 7, .9], ['forest', 30, 5, 5], ['forest', 6, 20, 4], ['road', [[42, 13], [0, 13]]], ['hill', 20, 8, 2], ['field', 36, 20, 4]] },
      home: 'n',
      P: [['pow_ua', 13, 9, { mor: 70 }], ['pow_ua', 22, 17, { mor: 70 }], ['pow_ua', 18, 18, { mor: 70 }], ['taczanka', 18, 9], ['taczanka', 26, 17], ['koz_konni', 6, 6], ['cmd', 10, 6, { name: N('Wasyl Czuczupak', 'Vasyl Chuchupak', 'Василь Чучупак') }]],
      E: [['bialy_kaw', 33, 13, { ai: 'attack', goal: [1, 13] }], ['bialy', 36, 12, { ai: 'attack', goal: [1, 12], mor: 60 }], ['bialy', 39, 14, { ai: 'attack', goal: [1, 14], mor: 60 }], ['czerw_km', 41, 13, { ai: 'attack', goal: [2, 13] }]],
      flagE: FL_WHITE,
      obj: { type: 'rout', limit: 540 },
    },
    {
      id: 'melnyky', date: '1920-04-12', ll: [49.13, 32.38], hres: 'loss',
      name: N('Obrona Melnyków', 'Defence of Melnyky', 'Оборона Мельників'),
      brief: N(
        'Czerwona konnica otoczyła Melnyky, gdzie przebywa otaman Wasyl Czuczupak ze sztabem. Przebij się z oddziałem do lasu na wschodzie — wyprowadź przynajmniej połowę ludzi.',
        'Red cavalry has surrounded Melnyky, where otaman Vasyl Chuchupak is with his staff. Break through to the forest in the east — get at least half your men out.',
        'Червона кіннота оточила Мельники, де перебуває отаман Василь Чучупак зі штабом. Прорвися з загоном до лісу на сході — виведи щонайменше половину людей.'),
      hist: N(
        'W kwietniu 1920 roku czerwona kawaleria niespodziewanie otoczyła Melnyky. Wasyl Czuczupak z kilkoma towarzyszami bronił się w zabudowaniach, a gdy sytuacja stała się beznadziejna, zastrzelił się, by nie wpaść w ręce wroga. Opór Chołodnego Jaru trwał jednak dalej pod wodzą jego braci.',
        'In April 1920 Red cavalry suddenly surrounded Melnyky. Vasyl Chuchupak and a few comrades defended themselves in the buildings, and when the situation became hopeless he shot himself rather than fall into enemy hands. Kholodny Yar’s resistance continued under his brothers.',
        'У квітні 1920 року червона кіннота несподівано оточила Мельники. Василь Чучупак із кількома побратимами оборонявся в будівлях, а коли становище стало безнадійним, застрелився, щоб не потрапити до рук ворога. Проте опір Холодного Яру тривав під проводом його братів.'),
      map: { w: 40, h: 26, seed: 332, f: [['village', 14, 13, 5, .45], ['forest', 37, 6, 5], ['forest', 37, 20, 5], ['field', 26, 6, 5], ['field', 26, 20, 5], ['road', [[0, 13], [40, 13]]], ['swamp', 26, 13, 2]] },
      home: 'w',
      P: [['pow_ua', 13, 11], ['pow_ua', 15, 15], ['koz_konni', 12, 14], ['taczanka', 16, 12], ['cmd', 14, 13, { name: N('Wasyl Czuczupak', 'Vasyl Chuchupak', 'Василь Чучупак') }]],
      E: [['czerw_kaw', 26, 3, { ai: 'attack', wakeT: 25 }], ['czerw_kaw', 26, 23, { ai: 'attack', wakeT: 35 }], ['czerw', 1, 9, { ai: 'attack', wakeT: 45 }], ['czerw', 1, 17, { ai: 'attack', wakeT: 55 }], ['czerw_km', 33, 5, { ai: 'hold' }]],
      R: [{ t: 90, side: 'E', u: [['czerw_kaw', 14, 25, { ai: 'attack' }]] }],
      obj: { type: 'escape', edge: 'e', min: .4 },
    },
    {
      id: 'chjar1921', date: '1921-07-20', ll: [49.15, 32.4], hres: 'draw',
      name: N('Bój w Chołodnym Jarze', 'Battle in Kholodny Yar', 'Бій у Холодному Яру'),
      brief: N(
        'Armia Czerwona i oddziały Czeka przeczesują las, by raz na zawsze skończyć z „bandytyzmem”. Otamani przygotowali okopy przy Monasterze Motronińskim. Odeprzyj obławę i rozbij oddziały wroga.',
        'The Red Army and Cheka units comb the forest to finish "banditry" once and for all. The otamans have prepared trenches by the Motronynskyi Monastery. Beat off the dragnet and destroy the enemy units.',
        'Червона армія та загони ЧК прочісують ліс, щоб раз і назавжди покінчити з «бандитизмом». Отамани приготували шанці біля Мотронинського монастиря. Відбий облаву й розбий ворожі загони.'),
      hist: N(
        'W 1921 roku władze sowieckie prowadziły wielkie operacje przeciw powstańcom w Chołodnym Jarze, łącząc siłę wojskową z amnestiami i infiltracją. Powstańcy wygrywali wiele potyczek, ale tracili zaplecze we wsiach, gdzie bolszewicy brali zakładników. Ruch słabł, aż w 1922 roku Czeka podstępem pojmała ostatnich przywódców.',
        'In 1921 the Soviet authorities mounted large operations against the insurgents of Kholodny Yar, combining military force with amnesties and infiltration. The insurgents won many skirmishes, but lost their support in the villages, where the Bolsheviks took hostages. The movement weakened until in 1922 the Cheka captured the last leaders by deceit.',
        '1921 року радянська влада проводила великі операції проти повстанців Холодного Яру, поєднуючи військову силу з амністіями й інфільтрацією. Повстанці вигравали чимало сутичок, але втрачали опору в селах, де більшовики брали заручників. Рух слабшав, аж у 1922 році ЧК підступно схопила останніх провідників.'),
      map: { w: 40, h: 26, seed: 343, f: [['forest', 10, 13, 9, .85], ['rect', 8, 11, 10, 13, 'h'], ['trench', [[16, 6], [17, 13], [16, 20]]], ['field', 30, 8, 6], ['field', 30, 19, 6], ['road', [[18, 13], [40, 13]]], ['village', 34, 13, 2.5], ['hill', 20, 13, 2]] },
      P: [['pow_ua', 16, 9], ['pow_ua', 16, 17], ['pow_ua', 13, 13], ['taczanka', 17, 13], ['koz_konni', 8, 20], ['ua_km', 15, 6], ['cmd', 9, 13, { name: N('Otaman Iwan Derkacz', 'Otaman Ivan Derkach', 'Отаман Іван Деркач') }]],
      E: [['czerw', 30, 8, { ai: 'attack' }], ['czerw', 30, 18, { ai: 'attack' }], ['czerw_km', 30, 13, { ai: 'attack' }], ['czerw_kaw', 35, 3, { ai: 'attack', wakeT: 60 }]],
      R: [{ t: 180, side: 'E', u: [['czerw', 39, 10, { ai: 'attack' }]] }],
      obj: { type: 'rout' },
    },
  ],
});
