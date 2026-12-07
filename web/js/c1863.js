CAMPAIGNS.push({
  id: '1863', years: '1863–1864', region: 'PL', flagP: FL_PL, flagE: FL_RU, gold0: 300,
  recruit: ['kosy', 'powst63', 'strzelcy', 'jazda63', 'zuawi'],
  title: N('Powstanie styczniowe', 'January Uprising', 'Січневе повстання'),
  intro: N(
    'Noc z 22 na 23 stycznia 1863 roku. Władze carskie ogłosiły brankę — przymusowy pobór do wojska, wymierzony w młodych patriotów. Tymczasowy Rząd Narodowy wzywa do powstania. Nie mamy armii ani twierdz — tylko partie powstańcze w lasach, myśliwskie strzelby i kosy. Prowadzimy wojnę partyzancką przeciw największej armii Europy.',
    'The night of 22–23 January 1863. The Tsarist authorities have announced a conscription round-up aimed at young patriots. The Provisional National Government calls for an uprising. We have no army and no fortresses — only insurgent bands in the forests, hunting guns and scythes. We wage a partisan war against the largest army in Europe.',
    'Ніч на 23 січня 1863 року. Царська влада оголосила бранку — примусовий набір до війська, спрямований проти молодих патріотів. Тимчасовий Національний уряд закликає до повстання. У нас немає армії чи фортець — лише повстанські партії в лісах, мисливські рушниці й коси. Ми ведемо партизанську війну проти найбільшої армії Європи.'),
  about: N(
    '<p>Powstanie styczniowe (1863–1864) było najdłużej trwającym polskim zrywem narodowym. Wybuchło w Królestwie Polskim i objęło też Litwę, Białoruś i częściowo Ukrainę. Stoczono ponad tysiąc bitew i potyczek, głównie partyzanckich.</p><p>Na czele stało podziemne państwo — Rząd Narodowy, z własnymi podatkami, pocztą i policją. Powstańcy walczyli kosami i strzelbami myśliwskimi przeciw regularnej armii rosyjskiej. W walkach brali udział także ochotnicy z Francji, Włoch, Węgier i Rosji, m.in. żuawi śmierci François Rochebrune’a.</p><p>W Ukrainie, na Kijowszczyźnie i Wołyniu, wystąpiła polska szlachta, jednak chłopi ukraińscy w większości nie poparli powstania. Ostatni dyktator, Romuald Traugutt, został stracony w sierpniu 1864 roku.</p>',
    '<p>The January Uprising (1863–1864) was the longest Polish national revolt. It broke out in the Kingdom of Poland and spread to Lithuania, Belarus and parts of Ukraine. Over a thousand battles and skirmishes were fought, mostly partisan actions.</p><p>It was led by an underground state — the National Government, with its own taxes, post and police. Insurgents fought with scythes and hunting guns against the regular Russian army. Volunteers from France, Italy, Hungary and Russia also took part, among them François Rochebrune’s Zouaves of Death.</p><p>In Ukraine, in the Kyiv region and Volhynia, Polish gentry rose up, but most Ukrainian peasants did not support the uprising. The last dictator, Romuald Traugutt, was executed in August 1864.</p>',
    '<p>Січневе повстання (1863–1864) — найтриваліше польське національне повстання. Воно спалахнуло в Королівстві Польському й охопило також Литву, Білорусь і частково Україну. Відбулося понад тисячу битв і сутичок, переважно партизанських.</p><p>Його очолювала підпільна держава — Національний уряд із власними податками, поштою та поліцією. Повстанці воювали косами й мисливськими рушницями проти регулярної російської армії. Брали участь і добровольці з Франції, Італії, Угорщини та Росії, зокрема «зуави смерті» Франсуа Рошбрюна.</p><p>В Україні, на Київщині й Волині, виступила польська шляхта, проте українські селяни переважно не підтримали повстання. Останнього диктатора, Ромуальда Траугутта, стратили в серпні 1864 року.</p>'),
  outro: N(
    '5 sierpnia 1864 roku na stokach Cytadeli Warszawskiej powieszono Romualda Traugutta i czterech członków Rządu Narodowego. Ostatnie oddziały walczyły do jesieni 1864, a ksiądz Stanisław Brzóska — do 1865 roku. Represje objęły dziesiątki tysięcy ludzi zesłanych na Syberię. Car uwłaszczył chłopów w Królestwie, a samą nazwę Królestwa Polskiego zastąpiono „Krajem Przywiślańskim”.',
    'On 5 August 1864 Romuald Traugutt and four members of the National Government were hanged on the slopes of the Warsaw Citadel. The last units fought until autumn 1864, and the priest Stanisław Brzóska until 1865. Tens of thousands were exiled to Siberia. The Tsar granted land to the peasants of the Kingdom, and the very name of the Kingdom of Poland was replaced by the "Vistula Land".',
    '5 серпня 1864 року на схилах Варшавської цитаделі повісили Ромуальда Траугутта й чотирьох членів Національного уряду. Останні загони воювали до осені 1864 року, а ксьондз Станіслав Бжуска — до 1865-го. Десятки тисяч людей заслали до Сибіру. Цар наділив селян Королівства землею, а саму назву Королівства Польського замінили «Привіслянським краєм».'),
  battles: [
    {
      id: 'wegrow', date: '1863-02-03', ll: [52.4, 22.02], hres: 'win',
      name: N('Węgrów', 'Węgrów', 'Венгрув'),
      brief: N(
        'Oddziały powstańcze zebrały się w Węgrowie. Rosjanie podeszli od strony Sokołowa i ustawili działa na wzgórzu za miastem, zamykając drogę. Kosynierzy Władysława Jabłonowskiego uderzą na baterię, by reszta oddziału mogła się wymknąć. Wyprowadź co najmniej połowę ludzi przez północny skraj mapy.',
        'The insurgent bands have gathered in Węgrów. The Russians came from Sokołów and placed their guns on a hill beyond the town, closing the road. Władysław Jabłonowski’s scythemen will charge the battery so the rest can slip away. Get at least half your men out through the northern map edge.',
        'Повстанські загони зібралися у Венгруві. Росіяни підійшли з боку Соколова й поставили гармати на пагорбі за містом, перекривши шлях. Косинери Владислава Яблоновського вдарять на батарею, щоб решта загону змогла вислизнути. Виведи щонайменше половину людей через північний край мапи.'),
      hist: N(
        '3 lutego 1863 roku kosynierzy pod Węgrowem zaatakowali rosyjską baterię w samobójczej szarży. Większość z nich zginęła od kartaczy, ale ich poświęcenie pozwoliło głównym siłom wycofać się z miasta. Bitwa stała się jednym z symboli powstania; opisał ją m.in. Stefan Żeromski.',
        'On 3 February 1863 the scythemen at Węgrów attacked a Russian battery in a suicidal charge. Most were cut down by canister, but their sacrifice allowed the main force to withdraw from the town. The battle became one of the symbols of the uprising; Stefan Żeromski among others wrote about it.',
        '3 лютого 1863 року косинери під Венгрувом кинулися на російську батарею в самогубній атаці. Більшість із них загинула від картечі, але їхня жертва дала змогу головним силам відступити з міста. Битва стала одним із символів повстання; її описав, зокрема, Стефан Жеромський.'),
      map: { w: 40, h: 26, seed: 181, winter: true, f: [['village', 14, 19, 5, .5], ['hill', 27, 11, 4], ['hill', 15, 5, 3], ['road', [[0, 14], [40, 14]]], ['road', [[14, 0], [14, 26]]], ['forest', 4, 6, 3], ['forest', 30, 2, 4], ['field', 24, 21, 5], ['swamp', 4, 22, 3]] },
      home: 's',
      P: [['kosy', 17, 16], ['kosy', 12, 16], ['powst63', 13, 19], ['powst63', 16, 20], ['powst63', 10, 20], ['jazda63', 11, 22], ['cmd', 13, 21, { name: N('Władysław Jabłonowski', 'Władysław Jabłonowski', 'Владислав Яблоновський') }]],
      E: [['ros_art', 12, 5], ['ros_art', 17, 5], ['ros_art', 27, 11], ['ros_pie19', 9, 6, { ai: 'hold' }], ['ros_pie19', 14, 3, { ai: 'hold' }], ['ros_pie19', 20, 6, { ai: 'hold' }], ['ros_strz', 5, 3, { ai: 'hold' }], ['ros_strz', 24, 3, { ai: 'hold' }], ['ros_pie19', 24, 9, { ai: 'attack', wakeT: 60 }], ['ros_kozak', 32, 6, { ai: 'attack', wakeT: 90 }], ['ros_pie19', 8, 25, { ai: 'attack', wakeT: 20 }]],
      obj: { type: 'escape', edge: 'n', min: .5 },
    },
    {
      id: 'malogoszcz', legend: true, date: '1863-02-24', ll: [50.81, 20.26], hres: 'loss',
      name: N('Małogoszcz', 'Małogoszcz', 'Малогощ'),
      brief: N(
        'Oddział Mariana Langiewicza zajął Małogoszcz. Rosjanie nadchodzą z dwóch stron. Utrzymaj miasteczko do zmroku, by oddział mógł wycofać się w porządku.',
        'Marian Langiewicz’s force has occupied Małogoszcz. The Russians are approaching from two sides. Hold the town until nightfall so the force can withdraw in good order.',
        'Загін Маріана Лангевича зайняв Малогощ. Росіяни підходять із двох боків. Утримай містечко до смерку, щоб загін зміг відступити в порядку.'),
      hist: N(
        '24 lutego 1863 roku pod Małogoszczem oddział Langiewicza stoczył jedną z największych bitew powstania. Po kilkugodzinnej walce, w której zginęło kilkuset powstańców, Polacy wycofali się w stronę Pińczowa. Rosjanie, mszcząc się, spalili część miasteczka.',
        'On 24 February 1863 Langiewicz’s force fought one of the largest battles of the uprising at Małogoszcz. After several hours of combat in which some hundreds of insurgents died, the Poles withdrew towards Pińczów. In revenge the Russians burned part of the town.',
        '24 лютого 1863 року під Малогощем загін Лангевича провів одну з найбільших битв повстання. Після кількагодинного бою, у якому загинуло кілька сотень повстанців, поляки відступили до Пінчува. Мстячись, росіяни спалили частину містечка.'),
      map: { w: 40, h: 26, seed: 192, winter: true, f: [['village', 18, 13, 5, .5], ['hill', 12, 6, 3], ['road', [[0, 13], [40, 13]]], ['road', [[18, 0], [18, 26]]], ['forest', 4, 20, 5], ['field', 30, 8, 5], ['field', 30, 19, 5], ['trees', 12]] },
      P: [['powst63', 17, 11], ['powst63', 19, 15], ['kosy', 15, 14], ['kosy', 20, 12], ['strzelcy', 12, 6], ['jazda63', 8, 20], ['cmd', 14, 13, { name: N('Marian Langiewicz', 'Marian Langiewicz', 'Маріан Лангевич') }]],
      E: [['ros_pie19', 32, 10, { ai: 'attack' }], ['ros_pie19', 32, 16, { ai: 'attack' }], ['ros_art', 29, 13, { ai: 'attack' }], ['ros_strz', 18, 1, { ai: 'attack', wakeT: 30 }], ['ros_pie19', 20, 1, { ai: 'attack', wakeT: 40 }], ['ros_kozak', 36, 22, { ai: 'attack', wakeT: 70 }]],
      R: [{ t: 110, side: 'E', u: [['ros_pie19', 39, 13, { ai: 'attack' }], ['ros_art', 39, 9, { ai: 'attack' }]] }],
      obj: { type: 'hold', x: 18, y: 13, r: 5, time: 270 },
    },
    {
      id: 'grochowiska', date: '1863-03-18', ll: [50.47, 20.63], hres: 'win',
      name: N('Grochowiska', 'Grochowiska', 'Гроховиська'),
      brief: N(
        'Langiewicz, ogłoszony dyktatorem powstania, stoi pod Grochowiskami. Rosjanie atakują jego obóz. Żuawi śmierci Rochebrune’a czekają na znak do kontrataku na bagnety. Odeprzyj natarcie i rozbij wroga.',
        'Langiewicz, proclaimed dictator of the uprising, stands at Grochowiska. The Russians attack his camp. Rochebrune’s Zouaves of Death await the signal for a bayonet counterattack. Beat off the assault and break the enemy.',
        'Лангевич, проголошений диктатором повстання, стоїть під Гроховиськами. Росіяни атакують його табір. «Зуави смерті» Рошбрюна чекають сигналу до багнетної контратаки. Відбий наступ і розбий ворога.'),
      hist: N(
        '18 marca 1863 roku pod Grochowiskami powstańcy odparli Rosjan, a szarża żuawów śmierci przesądziła o zwycięstwie. Mimo sukcesu Langiewicz kilka dni później rozwiązał oddział i przeszedł do Galicji, gdzie został internowany przez Austriaków. Dyktatura upadła po zaledwie tygodniu.',
        'On 18 March 1863 at Grochowiska the insurgents repelled the Russians, and the charge of the Zouaves of Death decided the victory. Despite the success Langiewicz disbanded his force a few days later and crossed into Galicia, where the Austrians interned him. His dictatorship collapsed after barely a week.',
        '18 березня 1863 року під Гроховиськами повстанці відбили росіян, а атака «зуавів смерті» вирішила перемогу. Попри успіх, Лангевич за кілька днів розпустив загін і перейшов до Галичини, де його інтернували австрійці. Диктатура впала лише за тиждень.'),
      map: { w: 40, h: 26, seed: 203, f: [['hill', 12, 13, 4], ['forest', 6, 5, 4], ['forest', 6, 21, 4], ['village', 18, 20, 2.5], ['field', 27, 13, 7], ['road', [[0, 13], [40, 13]]], ['forest', 34, 4, 3]] },
      P: [['powst63', 13, 10], ['powst63', 13, 16], ['zuawi', 10, 13], ['kosy', 9, 8], ['kosy', 9, 18], ['strzelcy', 15, 13], ['jazda63', 5, 13], ['cmd', 8, 13, { name: N('Marian Langiewicz', 'Marian Langiewicz', 'Маріан Лангевич') }]],
      E: [['ros_pie19', 30, 9, { ai: 'attack' }], ['ros_pie19', 30, 13, { ai: 'attack' }], ['ros_pie19', 30, 17, { ai: 'attack' }], ['ros_art', 27, 11, { ai: 'attack' }], ['ros_strz', 33, 6, { ai: 'attack' }], ['ros_kozak', 34, 21, { ai: 'attack', wakeT: 60 }]],
      obj: { type: 'rout' },
    },
    {
      id: 'zyrzyn', date: '1863-08-08', ll: [51.5, 22.1], hres: 'win',
      name: N('Żyrzyn', 'Żyrzyn', 'Жижин'),
      brief: N(
        'Michał Heydenreich „Kruk” przygotował zasadzkę na rosyjski konwój wiozący pieniądze z Lublina do Warszawy. Nasi strzelcy kryją się w zaroślach przy trakcie. Gdy kolumna wejdzie w pułapkę — rozbij ją.',
        'Michał Heydenreich "Kruk" has set an ambush for a Russian convoy carrying money from Lublin to Warsaw. Our riflemen hide in the thickets by the road. When the column enters the trap — destroy it.',
        'Міхал Гайденрайх «Крук» влаштував засідку на російський конвой, що везе гроші з Любліна до Варшави. Наші стрільці ховаються в заростях біля шляху. Коли колона ввійде в пастку — розбий її.'),
      hist: N(
        '8 sierpnia 1863 roku pod Żyrzynem powstańcy Heydenreicha rozbili silną kolumnę rosyjską eskortującą transport pieniędzy. Zdobyto dwa działa i około 200 tysięcy rubli, które trafiły do skarbu Rządu Narodowego. Było to jedno z największych zwycięstw powstania.',
        'On 8 August 1863 at Żyrzyn Heydenreich’s insurgents destroyed a strong Russian column escorting a money transport. They captured two guns and about 200,000 roubles, which went to the National Government’s treasury. It was one of the greatest victories of the uprising.',
        '8 серпня 1863 року під Жижином повстанці Гайденрайха розбили сильну російську колону, що супроводжувала грошовий транспорт. Здобули дві гармати й близько 200 тисяч рублів, які потрапили до скарбниці Національного уряду. Це була одна з найбільших перемог повстання.'),
      map: { w: 42, h: 26, seed: 214, f: [['road', [[42, 14], [0, 14]]], ['forest', 14, 7, 5, .85], ['forest', 22, 21, 5, .85], ['forest', 6, 5, 3], ['field', 30, 6, 5], ['field', 8, 21, 5], ['swamp', 34, 21, 3], ['trees', 10]] },
      home: 'n',
      P: [['strzelcy', 14, 10], ['strzelcy', 20, 18], ['powst63', 17, 9], ['powst63', 24, 18], ['kosy', 10, 10], ['jazda63', 5, 6], ['cmd', 12, 7, { name: N('Michał Heydenreich „Kruk”', 'Michał Heydenreich "Kruk"', 'Міхал Гайденрайх «Крук»') }]],
      E: [['ros_kozak', 34, 14, { ai: 'attack', goal: [1, 14] }], ['ros_pie19', 37, 13, { ai: 'attack', goal: [1, 13] }], ['ros_pie19', 39, 15, { ai: 'attack', goal: [1, 15] }], ['ros_art', 40, 14, { ai: 'attack', goal: [2, 14] }], ['ros_art', 41, 13, { ai: 'attack', goal: [2, 13] }]],
      obj: { type: 'rout', limit: 600 },
    },
  ],
});
