const FL_UA = ['#2f6fd0', '#f2cc30'], FL_HET = ['#d8d8d8', '#5a5a5a'];
CAMPAIGNS.push({
  id: '1918ua', years: '1918', region: 'UA', flagP: FL_UA, flagE: FL_HET, gold0: 320,
  recruit: ['sicz', 'pow_ua', 'koz_konni', 'ua_km', 'ua_art'],
  title: N('Powstanie antyhetmańskie', 'Anti-Hetman Uprising', 'Антигетьманське повстання'),
  intro: N(
    'Listopad 1918 roku. Niemcy przegrywają wojnę światową, a wspierany przez nich hetman Pawło Skoropadski ogłasza federację z przyszłą „białą” Rosją. Ukraińskie partie tworzą Dyrektoriat i wzywają do powstania w obronie niepodległej Ukraińskiej Republiki Ludowej. Na czele stają Strzelcy Siczowi Jewhena Konowalca.',
    'November 1918. Germany is losing the World War, and Hetman Pavlo Skoropadsky, whom it supported, proclaims federation with a future "White" Russia. Ukrainian parties form the Directorate and call for an uprising to defend the independent Ukrainian People’s Republic. At its head stand Yevhen Konovalets’s Sich Riflemen.',
    'Листопад 1918 року. Німеччина програє світову війну, а підтримуваний нею гетьман Павло Скоропадський проголошує федерацію з майбутньою «білою» Росією. Українські партії утворюють Директорію й закликають до повстання на захист незалежної Української Народної Республіки. На чолі стають Січові стрільці Євгена Коновальця.'),
  about: N(
    '<p>Powstanie antyhetmańskie (listopad–grudzień 1918) było zbrojnym wystąpieniem Dyrektoriatu Ukraińskiej Republiki Ludowej przeciw Hetmanatowi Pawła Skoropadskiego. Dyrektoriat, kierowany przez Wołodymyra Wynnyczenkę i Symona Petlurę, ogłosił powstanie 14 listopada 1918 roku w Białej Cerkwi.</p><p>Trzonem sił powstańczych byli Strzelcy Siczowi — byli jeńcy armii austro-węgierskiej, Ukraińcy z Galicji. Do powstania przyłączyły się dziesiątki tysięcy chłopów niezadowolonych z polityki agrarnej hetmana i niemieckich rekwizycji. Wojska niemieckie, dążące do powrotu do kraju, zachowały neutralność.</p><p>14 grudnia 1918 roku Skoropadski abdykował, a Dyrektoriat wkroczył do Kijowa. Odnowiona URL musiała wkrótce walczyć z bolszewikami, białymi i Polską.</p>',
    '<p>The Anti-Hetman Uprising (November–December 1918) was an armed revolt of the Directorate of the Ukrainian People’s Republic against Pavlo Skoropadsky’s Hetmanate. The Directorate, led by Volodymyr Vynnychenko and Symon Petliura, proclaimed the uprising on 14 November 1918 in Bila Tserkva.</p><p>The core of the insurgent forces were the Sich Riflemen — former prisoners of the Austro-Hungarian army, Ukrainians from Galicia. Tens of thousands of peasants angry at the Hetman’s land policy and German requisitions joined. The German troops, eager to go home, stayed neutral.</p><p>On 14 December 1918 Skoropadsky abdicated and the Directorate entered Kyiv. The restored UPR soon had to fight the Bolsheviks, the Whites and Poland.</p>',
    '<p>Антигетьманське повстання (листопад–грудень 1918) — збройний виступ Директорії Української Народної Республіки проти Гетьманату Павла Скоропадського. Директорія на чолі з Володимиром Винниченком і Симоном Петлюрою проголосила повстання 14 листопада 1918 року в Білій Церкві.</p><p>Кістяком повстанських сил були Січові стрільці — колишні полонені австро-угорської армії, українці з Галичини. До повстання пристали десятки тисяч селян, невдоволених аграрною політикою гетьмана й німецькими реквізиціями. Німецькі війська, що прагнули повернутися додому, зберігали нейтралітет.</p><p>14 грудня 1918 року Скоропадський зрікся влади, і Директорія вступила до Києва. Відновлена УНР незабаром мусила воювати з більшовиками, білими й Польщею.</p>'),
  outro: N(
    'Dyrektoriat przejął władzę w Kijowie, a 22 stycznia 1919 roku proklamowano Akt Zjednoczenia URL z Zachodnioukraińską Republiką Ludową. Niepodległość trwała jednak krótko: już w lutym 1919 roku bolszewicy zajęli Kijów. Długa wojna o Ukrainę zakończyła się w 1921 roku jej podziałem między Polskę i Rosję Sowiecką.',
    'The Directorate took power in Kyiv, and on 22 January 1919 the Act of Unification of the UPR with the West Ukrainian People’s Republic was proclaimed. Independence was short-lived: in February 1919 the Bolsheviks took Kyiv. The long war for Ukraine ended in 1921 with its partition between Poland and Soviet Russia.',
    'Директорія взяла владу в Києві, а 22 січня 1919 року проголосили Акт Злуки УНР із Західноукраїнською Народною Республікою. Проте незалежність тривала недовго: уже в лютому 1919 року більшовики зайняли Київ. Довга війна за Україну завершилася 1921 року її поділом між Польщею та Радянською Росією.'),
  battles: [
    {
      id: 'bilacerkwa', date: '1918-11-15', ll: [49.8, 30.11], hres: 'win',
      name: N('Biała Cerkiew', 'Bila Tserkva', 'Біла Церква'),
      brief: N(
        'Dyrektoriat ogłosił powstanie w Białej Cerkwi, gdzie stacjonują Strzelcy Siczowi. Hetmańska załoga trzyma dworzec kolejowy. Zajmij dworzec, zanim z Kijowa przyjdą posiłki.',
        'The Directorate has proclaimed the uprising in Bila Tserkva, where the Sich Riflemen are stationed. The Hetman’s garrison holds the railway station. Take the station before reinforcements arrive from Kyiv.',
        'Директорія проголосила повстання в Білій Церкві, де стоять Січові стрільці. Гетьманська залога тримає залізничну станцію. Займи станцію, перш ніж із Києва прийдуть підкріплення.'),
      hist: N(
        '14–15 listopada 1918 roku Strzelcy Siczowi w Białej Cerkwi rozbroili hetmańską załogę i opanowali miasto. Z Białej Cerkwi wyruszyli na Kijów, a po drodze dołączały do nich tysiące chłopskich ochotników.',
        'On 14–15 November 1918 the Sich Riflemen in Bila Tserkva disarmed the Hetman’s garrison and took control of the town. From Bila Tserkva they set out for Kyiv, joined along the way by thousands of peasant volunteers.',
        '14–15 листопада 1918 року Січові стрільці в Білій Церкві роззброїли гетьманську залогу й опанували місто. З Білої Церкви вони рушили на Київ, а дорогою до них приєднувалися тисячі селян-добровольців.'),
      map: { w: 40, h: 26, seed: 231, urban: true, f: [['town', 4, 3, 22, 23, 0, 5, 4], ['rail', [[24, 0], [26, 13], [40, 22]]], ['rect', 25, 11, 29, 15, 't'], ['tile', 27, 12, 'h'], ['tile', 28, 12, 'h'], ['river', [[0, 25], [12, 24], [22, 26]], 2], ['field', 34, 6, 5]] },
      P: [['sicz', 8, 8], ['sicz', 8, 17], ['sicz', 12, 13], ['pow_ua', 5, 6], ['pow_ua', 5, 20], ['cmd', 6, 13, { name: N('Jewhen Konowalec', 'Yevhen Konovalets', 'Євген Коновалець') }]],
      E: [['serdiuk', 26, 12], ['serdiuk', 28, 15], ['hetm_km', 27, 13], ['hetm_ofic', 19, 9, { men: 40 }]],
      R: [{ t: 150, side: 'E', u: [['hetm_ofic', 39, 21, { ai: 'attack' }], ['hetm_km', 39, 22, { ai: 'attack' }]] }],
      obj: { type: 'capture', x: 27, y: 13, r: 3, hold: 30 },
    },
    {
      id: 'motowilowka', date: '1918-11-18', ll: [50.17, 30.08], hres: 'win',
      name: N('Motowiłówka', 'Motovilivka', 'Мотовилівка'),
      brief: N(
        'Hetman wysłał przeciw nam pociągiem pancernym drużyny oficerskie i Serdiuków. Zajęliśmy pozycje przy stacji Motowiłówka. Rozbij desant, a pociąg zatrzymaj ogniem dział.',
        'The Hetman has sent officer druzhynas and Serdiuks against us with an armoured train. We hold positions by Motovilivka station. Destroy the landing force and stop the train with artillery fire.',
        'Гетьман вислав проти нас бронепоїздом офіцерські дружини й сердюків. Ми зайняли позиції біля станції Мотовилівка. Розбий десант, а поїзд зупини гарматним вогнем.'),
      hist: N(
        '18 listopada 1918 roku pod Motowiłówką Strzelcy Siczowi rozbili wysłane przeciw nim oddziały hetmańskie, złożone w dużej części z rosyjskich oficerów. Zwycięstwo otworzyło drogę na Kijów i przekonało wahających się, że hetman przegra.',
        'On 18 November 1918 at Motovilivka the Sich Riflemen routed the Hetman’s units sent against them, many of them made up of Russian officers. The victory opened the road to Kyiv and convinced waverers that the Hetman would lose.',
        '18 листопада 1918 року під Мотовилівкою Січові стрільці розгромили вислані проти них гетьманські частини, значною мірою складені з російських офіцерів. Перемога відкрила шлях на Київ і переконала тих, хто вагався, що гетьман програє.'),
      map: { w: 42, h: 26, seed: 242, f: [['rail', [[42, 13], [0, 13]]], ['village', 12, 8, 3], ['village', 30, 19, 3], ['forest', 6, 20, 4], ['forest', 22, 4, 4], ['field', 20, 20, 5], ['hill', 10, 15, 2.5], ['road', [[0, 6], [42, 8]]]] },
      P: [['sicz', 11, 11], ['sicz', 11, 16], ['sicz', 14, 8], ['pow_ua', 8, 18], ['ua_km', 12, 14], ['ua_art', 6, 13], ['cmd', 7, 10, { name: N('Jewhen Konowalec', 'Yevhen Konovalets', 'Євген Коновалець') }]],
      E: [['hetm_poc', 34, 13, { ai: 'attack', goal: [12, 13] }], ['hetm_ofic', 30, 10, { ai: 'attack' }], ['hetm_ofic', 30, 16, { ai: 'attack' }], ['serdiuk', 34, 9, { ai: 'attack' }], ['hetm_art', 38, 11, { ai: 'attack' }]],
      obj: { type: 'rout' },
    },
    {
      id: 'kijow1918', date: '1918-12-14', ll: [50.45, 30.52], hres: 'win',
      name: N('Kijów', 'Kyiv', 'Київ'),
      brief: N(
        'Wojska Dyrektoriatu otoczyły Kijów. Ostatni obrońcy hetmana — oficerskie drużyny — trzymają się w centrum miasta. Niemiecki garnizon zachowuje neutralność. Zajmij centrum.',
        'The Directorate’s troops have surrounded Kyiv. The Hetman’s last defenders — the officer druzhynas — hold out in the city centre. The German garrison stays neutral. Take the centre.',
        'Війська Директорії оточили Київ. Останні оборонці гетьмана — офіцерські дружини — тримаються в центрі міста. Німецький гарнізон зберігає нейтралітет. Займи центр.'),
      hist: N(
        '14 grudnia 1918 roku hetman Skoropadski abdykował i potajemnie opuścił Kijów wraz z Niemcami. Wojska Dyrektoriatu wkroczyły do miasta, a 19 grudnia odbyła się uroczysta defilada na placu przed Soborem Sofijskim.',
        'On 14 December 1918 Hetman Skoropadsky abdicated and secretly left Kyiv with the Germans. The Directorate’s troops entered the city, and on 19 December a solemn parade was held on the square before St Sophia’s Cathedral.',
        '14 грудня 1918 року гетьман Скоропадський зрікся влади й таємно виїхав із Києва разом із німцями. Війська Директорії вступили до міста, а 19 грудня відбувся урочистий парад на площі перед Софійським собором.'),
      map: { w: 40, h: 26, seed: 253, urban: true, winter: true, base: 't', f: [['town', 0, 0, 34, 25, 0, 5, 4], ['river', [[38, 0], [37, 13], [38, 26]], 4], ['rect', 21, 10, 25, 15, 't'], ['tile', 23, 12, 'h'], ['street', [[0, 13], [34, 13]], 2]] },
      P: [['sicz', 3, 8], ['sicz', 3, 17], ['sicz', 6, 13], ['pow_ua', 2, 4], ['pow_ua', 2, 22], ['koz_konni', 1, 13], ['ua_art', 1, 10], ['cmd', 2, 15, { name: N('Jewhen Konowalec', 'Yevhen Konovalets', 'Євген Коновалець') }]],
      E: [['hetm_ofic', 22, 11], ['hetm_ofic', 24, 14], ['hetm_ofic', 15, 7, { ai: 'attack', wakeT: 40 }], ['serdiuk', 16, 18], ['hetm_km', 23, 13], ['hetm_km', 18, 12], ['hetm_art', 28, 13]],
      obj: { type: 'capture', x: 23, y: 12.5, r: 3, hold: 40 },
    },
  ],
});
