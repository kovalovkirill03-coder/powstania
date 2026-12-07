const FL_DE = ['#111111', '#ffffff', '#cc2222'];
CAMPAIGNS.push({
  id: '1918pl', years: '1918–1919', region: 'PL', flagP: FL_PL, flagE: FL_DE, gold0: 340,
  recruit: ['pow18', 'km', 'art18', 'samolot'],
  title: N('Powstanie wielkopolskie', 'Greater Poland Uprising', 'Великопольське повстання'),
  intro: N(
    '27 grudnia 1918 roku. Do Poznania przyjechał Ignacy Jan Paderewski, a tłumy witają go biało-czerwonymi flagami. Niemieccy żołnierze z 6. pułku grenadierów zrywają polskie i alianckie flagi — padają strzały. Wybucha powstanie, przygotowane od miesięcy przez Polską Organizację Wojskową Zaboru Pruskiego.',
    '27 December 1918. Ignacy Jan Paderewski has arrived in Poznań, and crowds greet him with white-and-red flags. German soldiers of the 6th Grenadier Regiment tear down Polish and Allied flags — shots ring out. The uprising begins, prepared for months by the Polish Military Organisation of the Prussian Partition.',
    '27 грудня 1918 року. До Познані приїхав Ігнацій Ян Падеревський, і натовпи вітають його біло-червоними прапорами. Німецькі солдати 6-го гренадерського полку зривають польські та союзницькі прапори — лунають постріли. Спалахує повстання, яке місяцями готувала Польська військова організація Прусського загарбання.'),
  about: N(
    '<p>Powstanie wielkopolskie (27 grudnia 1918 – 16 lutego 1919) jest jednym z niewielu zwycięskich polskich powstań. Wybuchło w Poznaniu po przyjeździe Paderewskiego i w ciągu kilku tygodni objęło niemal całą Wielkopolskę.</p><p>Powstańcy, często weterani armii niemieckiej, byli dobrze wyszkoleni. Dowództwo objął kapitan Stanisław Taczak, a od połowy stycznia 1919 roku generał Józef Dowbor-Muśnicki. Zdobycie lotniska Ławica dało im dziesiątki samolotów.</p><p>Rozejm w Trewirze z 16 lutego 1919 roku zatrzymał walki, a traktat wersalski przyznał większość Wielkopolski Polsce.</p>',
    '<p>The Greater Poland Uprising (27 December 1918 – 16 February 1919) is one of the few victorious Polish uprisings. It broke out in Poznań after Paderewski’s arrival and within weeks covered almost all of Greater Poland.</p><p>The insurgents, often veterans of the German army, were well trained. Command was taken by Captain Stanisław Taczak and from mid-January 1919 by General Józef Dowbor-Muśnicki. The capture of Ławica airfield gave them dozens of aircraft.</p><p>The Armistice of Trier on 16 February 1919 halted the fighting, and the Treaty of Versailles awarded most of Greater Poland to Poland.</p>',
    '<p>Великопольське повстання (27 грудня 1918 – 16 лютого 1919) — одне з небагатьох переможних польських повстань. Воно спалахнуло в Познані після приїзду Падеревського й за кілька тижнів охопило майже всю Великопольщу.</p><p>Повстанці, часто ветерани німецької армії, були добре вишколені. Командування перебрав капітан Станіслав Тачак, а з середини січня 1919 року — генерал Юзеф Довбор-Мусніцький. Здобуття аеродрому Ławica дало їм десятки літаків.</p><p>Перемир’я в Трірі 16 лютого 1919 року зупинило бої, а Версальський договір передав більшу частину Великопольщі Польщі.</p>'),
  outro: N(
    'Rozejm w Trewirze rozciągnął zawieszenie broni między Ententą a Niemcami na front wielkopolski. Traktat wersalski z 28 czerwca 1919 roku przyznał Polsce niemal całą Wielkopolskę. Armia Wielkopolska, licząca kilkadziesiąt tysięcy żołnierzy, weszła w skład Wojska Polskiego i walczyła w wojnie z bolszewikami.',
    'The Armistice of Trier extended the ceasefire between the Entente and Germany to the Greater Poland front. The Treaty of Versailles of 28 June 1919 gave almost all of Greater Poland to Poland. The Greater Poland Army, several tens of thousands strong, became part of the Polish Army and fought in the war against the Bolsheviks.',
    'Перемир’я в Трірі поширило припинення вогню між Антантою й Німеччиною на великопольський фронт. Версальський договір від 28 червня 1919 року передав Польщі майже всю Великопольщу. Великопольська армія чисельністю кілька десятків тисяч вояків увійшла до складу Війська Польського й воювала в польсько-більшовицькій війні.'),
  battles: [
    {
      id: 'poznan', date: '1918-12-28', ll: [52.41, 16.93], hres: 'win',
      name: N('Walki w Poznaniu', 'Fighting in Poznań', 'Бої в Познані'),
      brief: N(
        'Po strzałach pod hotelem Bazar powstańcy zajmują kolejne gmachy miasta. Niemcy bronią się w koszarach i na dworcu. Zdobądź Dworzec Główny i utrzymaj go.',
        'After the shots outside the Bazar Hotel the insurgents seize one building after another. The Germans hold out in their barracks and at the station. Take the Main Railway Station and hold it.',
        'Після пострілів біля готелю «Базар» повстанці займають будівлю за будівлею. Німці обороняються в казармах і на вокзалі. Здобудь Головний вокзал і втримай його.'),
      hist: N(
        '27–28 grudnia 1918 roku powstańcy opanowali większość Poznania: dworzec, pocztę, prezydium policji i koszary. 6 stycznia 1919 roku zdobyli Cytadelę. Ofiarą pierwszego dnia walk był m.in. Franciszek Ratajczak, uznawany za pierwszego poległego powstańca.',
        'On 27–28 December 1918 the insurgents took control of most of Poznań: the station, the post office, the police headquarters and the barracks. On 6 January 1919 they captured the Citadel. Among the victims of the first day was Franciszek Ratajczak, regarded as the first insurgent to fall.',
        '27–28 грудня 1918 року повстанці опанували більшу частину Познані: вокзал, пошту, управління поліції й казарми. 6 січня 1919 року вони здобули Цитадель. Серед загиблих першого дня був Францішек Ратайчак, якого вважають першим полеглим повстанцем.'),
      map: { w: 40, h: 26, seed: 261, urban: true, winter: true, base: 't', f: [['town', 0, 0, 39, 25, 0, 5, 4], ['rail', [[30, 0], [31, 26]]], ['rect', 27, 10, 29, 16, 't'], ['tile', 28, 12, 'h'], ['tile', 28, 14, 'h'], ['street', [[0, 13], [39, 13]], 2]] },
      P: [['pow18', 4, 8], ['pow18', 4, 17], ['pow18', 8, 13], ['pow18', 3, 4], ['km', 6, 11]],
      E: [['niem18', 27, 11], ['niem18', 27, 15], ['niem_km18', 28, 13], ['niem18', 18, 6, { ai: 'attack', wakeT: 50 }], ['niem_km18', 17, 20], ['niem18', 34, 20, { wake: 6 }]],
      obj: { type: 'capture', x: 28, y: 13, r: 3, hold: 35 },
    },
    {
      id: 'lawica', date: '1919-01-06', ll: [52.42, 16.83], hres: 'win',
      name: N('Lotnisko Ławica', 'Ławica Airfield', 'Аеродром Лавиця'),
      brief: N(
        'Oddział Andrzeja Kopy otoczył niemieckie lotnisko Ławica. W hangarach stoją dziesiątki samolotów. Ostrzelaj obronę i zajmij hangary, zanim Niemcy zdążą je zniszczyć.',
        'Andrzej Kopa’s unit has surrounded the German airfield at Ławica. Dozens of aircraft stand in the hangars. Bombard the defences and take the hangars before the Germans can destroy them.',
        'Загін Анджея Копи оточив німецький аеродром Лавиця. В ангарах стоять десятки літаків. Обстріляй оборону й займи ангари, перш ніж німці встигнуть їх знищити.'),
      hist: N(
        '6 stycznia 1919 roku powstańcy pod dowództwem Andrzeja Kopy zdobyli lotnisko Ławica. Po krótkim ostrzale artyleryjskim Niemcy skapitulowali. W ręce Polaków wpadły dziesiątki samolotów, które stały się zalążkiem lotnictwa wielkopolskiego; już kilka dni później polscy lotnicy zbombardowali lotnisko we Frankfurcie nad Odrą.',
        'On 6 January 1919 insurgents under Andrzej Kopa captured Ławica airfield. After a short artillery bombardment the Germans surrendered. Dozens of aircraft fell into Polish hands and became the nucleus of the Greater Poland air force; a few days later Polish airmen bombed the airfield at Frankfurt an der Oder.',
        '6 січня 1919 року повстанці під командуванням Анджея Копи здобули аеродром Лавиця. Після короткого артобстрілу німці капітулювали. До рук поляків потрапили десятки літаків, що стали зародком великопольської авіації; уже за кілька днів польські льотчики збомбардували аеродром у Франкфурті-на-Одері.'),
      map: { w: 40, h: 26, seed: 272, winter: true, f: [['rect', 22, 6, 36, 20, 'g'], ['rect', 30, 8, 33, 9, 'h'], ['rect', 30, 11, 33, 12, 'h'], ['rect', 30, 14, 33, 15, 'h'], ['trench', [[23, 6], [23, 20]]], ['road', [[0, 13], [22, 13]]], ['village', 8, 6, 3], ['forest', 7, 21, 4], ['field', 14, 18, 4]] },
      P: [['pow18', 14, 10], ['pow18', 14, 16], ['pow18', 10, 13], ['km', 16, 13], ['art18', 6, 13], ['cmd', 8, 13, { name: N('Andrzej Kopa', 'Andrzej Kopa', 'Анджей Копа') }]],
      E: [['niem18', 24, 10], ['niem18', 24, 16], ['niem_km18', 24, 13], ['niem18', 29, 13], ['niem_km18', 34, 10]],
      obj: { type: 'capture', x: 31.5, y: 11.5, r: 3, hold: 30 },
    },
    {
      id: 'szubin', date: '1919-01-11', ll: [53.0, 17.74], hres: 'win',
      name: N('Szubin', 'Szubin', 'Шубін'),
      brief: N(
        'Na północnym froncie Grenzschutz próbuje odzyskać inicjatywę. Szubin jest ważnym węzłem dróg nad Notecią. Zdobądź miasto i odeprzyj kontratak.',
        'On the northern front the German Grenzschutz is trying to regain the initiative. Szubin is a key road junction near the Noteć. Take the town and beat off the counterattack.',
        'На північному фронті німецький Ґренцшуц намагається перехопити ініціативу. Шубін — важливий вузол доріг біля Нотеці. Здобудь місто й відбий контратаку.'),
      hist: N(
        'W styczniu 1919 roku o Szubin toczyły się zacięte walki; 11 stycznia powstańcy opanowali miasto. Front północny nad Notecią był jednym z najtrudniejszych — Niemcy dysponowali tam artylerią i pociągami pancernymi, a walki trwały aż do rozejmu w Trewirze.',
        'In January 1919 there was fierce fighting for Szubin; on 11 January the insurgents took the town. The northern front along the Noteć was one of the hardest — the Germans had artillery and armoured trains there, and fighting continued right up to the Armistice of Trier.',
        'У січні 1919 року за Шубін точилися запеклі бої; 11 січня повстанці опанували місто. Північний фронт над Нотеццю був одним із найважчих — німці мали там артилерію й бронепоїзди, а бої тривали аж до перемир’я в Трірі.'),
      map: { w: 40, h: 26, seed: 283, winter: true, f: [['village', 20, 13, 5, .55], ['rail', [[40, 4], [25, 9], [20, 26]]], ['road', [[0, 13], [40, 13]]], ['river', [[0, 22], [14, 21], [40, 23]], 1], ['forest', 5, 5, 4], ['field', 32, 18, 5], ['swamp', 34, 8, 3]] },
      P: [['pow18', 8, 10], ['pow18', 8, 16], ['pow18', 11, 13], ['km', 10, 8], ['art18', 4, 13], ['cmd', 5, 15, { name: N('Dowódca frontu północnego', 'Northern front commander', 'Командир північного фронту') }]],
      E: [['niem18', 19, 11], ['niem18', 21, 15], ['niem_km18', 20, 13], ['niem_art18', 27, 13]],
      R: [{ t: 130, side: 'E', u: [['panc_auto', 39, 13, { ai: 'attack' }], ['niem18', 39, 10, { ai: 'attack' }]], msg: N('Niemiecki kontratak z samochodem pancernym!', 'German counterattack with an armoured car!', 'Німецька контратака з бронеавтомобілем!') }],
      obj: { type: 'rout' },
    },
  ],
});
