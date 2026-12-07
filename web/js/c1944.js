CAMPAIGNS.push({
  id: '1944', years: '1944', region: 'PL', flagP: FL_PL, flagE: FL_WH, gold0: 320,
  recruit: ['ak_strz', 'ak_szt', 'ak_km', 'ak_at'],
  title: N('Powstanie warszawskie', 'Warsaw Uprising', 'Варшавське повстання'),
  intro: N(
    '1 sierpnia 1944 roku, godzina 17.00 — „Godzina W”. Armia Czerwona stoi na przedpolach Pragi, a Niemcy szykują Warszawę do obrony. Komenda Główna Armii Krajowej wydaje rozkaz: wyzwolić stolicę własnymi siłami, zanim wkroczą Sowieci. Do walki staje kilkadziesiąt tysięcy żołnierzy podziemia — ale broń ma tylko co któryś z nich.',
    '1 August 1944, 5 p.m. — "W-Hour". The Red Army stands on the approaches to Praga, and the Germans are preparing Warsaw for defence. Home Army headquarters gives the order: liberate the capital with our own forces before the Soviets enter. Tens of thousands of underground soldiers go into battle — but only a fraction of them have weapons.',
    '1 серпня 1944 року, 17:00 — «Година W». Червона армія стоїть на підступах до Праги, а німці готують Варшаву до оборони. Головне командування Армії Крайової наказує: визволити столицю власними силами, перш ніж увійдуть радянські війська. До бою стають десятки тисяч підпільників — але зброя є лише в небагатьох.'),
  about: N(
    '<p>Powstanie warszawskie (1 sierpnia – 2 października 1944) było największą akcją zbrojną podziemia w okupowanej Europie. Armia Krajowa chciała wyzwolić stolicę przed wkroczeniem Armii Czerwonej i pokazać, że Polska jest suwerennym gospodarzem własnego kraju.</p><p>Powstańcy opanowali dużą część miasta, ale nie zdobyli kluczowych mostów ani lotniska. Armia Czerwona zatrzymała się na prawym brzegu Wisły, a Stalin długo odmawiał zgody na lądowanie samolotów alianckich z pomocą. Niemcy odpowiedzieli masowymi mordami — w rzezi Woli zginęło kilkadziesiąt tysięcy cywilów.</p><p>Po 63 dniach walk powstanie skapitulowało. Zginęło ok. 16–18 tysięcy powstańców i ok. 150–200 tysięcy cywilów. Po kapitulacji Niemcy wysiedlili ludność i systematycznie zburzyli miasto.</p>',
    '<p>The Warsaw Uprising (1 August – 2 October 1944) was the largest armed action of any underground movement in occupied Europe. The Home Army wanted to liberate the capital before the Red Army arrived and to show that Poland was the sovereign master of its own country.</p><p>The insurgents took much of the city but failed to capture the key bridges or the airfield. The Red Army halted on the right bank of the Vistula, and Stalin long refused to let Allied supply planes land. The Germans responded with mass killings — tens of thousands of civilians died in the Wola massacre.</p><p>After 63 days of fighting the uprising capitulated. About 16–18 thousand insurgents and 150–200 thousand civilians died. After the capitulation the Germans expelled the population and systematically razed the city.</p>',
    '<p>Варшавське повстання (1 серпня – 2 жовтня 1944) — наймасштабніша збройна акція підпілля в окупованій Європі. Армія Крайова прагнула визволити столицю до вступу Червоної армії й показати, що Польща — суверенний господар своєї землі.</p><p>Повстанці опанували значну частину міста, але не здобули ключових мостів чи аеродрому. Червона армія зупинилася на правому березі Вісли, а Сталін довго не дозволяв союзницьким літакам із допомогою приземлятися. Німці відповіли масовими вбивствами — у різанині на Волі загинули десятки тисяч цивільних.</p><p>Після 63 днів боїв повстання капітулювало. Загинули близько 16–18 тисяч повстанців і 150–200 тисяч цивільних. Після капітуляції німці виселили населення й планомірно зруйнували місто.</p>'),
  outro: N(
    '2 października 1944 roku generał Tadeusz Bór-Komorowski podpisał akt kapitulacji. Żołnierze AK zostali uznani za kombatantów i poszli do niewoli; ludność cywilną wypędzono z miasta, a Niemcy wysadzali dom po domu. Gdy w styczniu 1945 roku Armia Czerwona weszła do Warszawy, miasto było morzem ruin. Pamięć o powstaniu przez lata była w PRL tłumiona.',
    'On 2 October 1944 General Tadeusz Bór-Komorowski signed the act of capitulation. Home Army soldiers were recognised as combatants and went into captivity; the civilian population was driven out of the city and the Germans blew up house after house. When the Red Army entered Warsaw in January 1945, the city was a sea of ruins. For years the memory of the uprising was suppressed in communist Poland.',
    '2 жовтня 1944 року генерал Тадеуш Бур-Коморовський підписав акт капітуляції. Вояків АК визнали комбатантами, і вони пішли в полон; цивільне населення вигнали з міста, а німці висаджували будинок за будинком. Коли в січні 1945 року Червона армія увійшла до Варшави, місто було морем руїн. Пам’ять про повстання в ПНР роками придушували.'),
  battles: [
    {
      id: 'gesiowka', date: '1944-08-05', ll: [52.247, 20.99], hres: 'win',
      name: N('Gęsiówka', 'Gęsiówka', 'Ґенсювка'),
      brief: N(
        'Batalion „Zośka” zdobył dwa niemieckie czołgi Pantera. Jeden z nich, „Magda”, poprowadzi natarcie na obóz koncentracyjny przy ulicy Gęsiej, gdzie Niemcy więżą Żydów z całej Europy. Zdobądź obóz i uwolnij więźniów.',
        'The "Zośka" battalion has captured two German Panther tanks. One of them, "Magda", will lead the attack on the concentration camp on Gęsia Street, where the Germans hold Jews from all over Europe. Take the camp and free the prisoners.',
        'Батальйон «Зоська» захопив два німецькі танки «Пантера». Один із них, «Маґда», поведе наступ на концтабір на вулиці Ґенсі, де німці тримають євреїв з усієї Європи. Здобудь табір і звільни в’язнів.'),
      hist: N(
        '5 sierpnia 1944 roku żołnierze batalionu „Zośka”, wspierani przez zdobyczną Panterę, zdobyli obóz Gęsiówka. Uwolniono 348 więźniów, głównie Żydów z różnych krajów Europy; wielu z nich wstąpiło do powstania. Akcją dowodził Ryszard Białous „Jerzy”, a czołgiem — Wacław Micuta „Wacek”.',
        'On 5 August 1944 soldiers of the "Zośka" battalion, supported by a captured Panther, took the Gęsiówka camp. They freed 348 prisoners, mostly Jews from various European countries; many of them joined the uprising. The action was commanded by Ryszard Białous "Jerzy", and the tank by Wacław Micuta "Wacek".',
        '5 серпня 1944 року вояки батальйону «Зоська» за підтримки трофейної «Пантери» здобули табір Ґенсювка. Звільнили 348 в’язнів, переважно євреїв із різних країн Європи; багато з них приєдналися до повстання. Акцією керував Ришард Бялоус «Єжи», а танком — Вацлав Міцута «Вацек».'),
      map: { w: 40, h: 26, seed: 381, urban: true, base: 't', f: [['town', 0, 0, 39, 25, .45, 5, 4], ['rect', 25, 7, 35, 18, 't'], ['rect', 25, 7, 35, 7, 'W'], ['rect', 25, 18, 35, 18, 'W'], ['rect', 35, 7, 35, 18, 'W'], ['rect', 25, 7, 25, 11, 'W'], ['rect', 25, 14, 25, 18, 'W'], ['rect', 28, 9, 32, 10, 'h'], ['rect', 28, 15, 32, 16, 'h'], ['tile', 26, 8, 'o'], ['tile', 34, 17, 'o'], ['street', [[0, 12], [25, 12]], 2]] },
      P: [['pantera', 6, 12], ['ak_szt', 8, 9], ['ak_szt', 8, 15], ['ak_szt', 5, 6], ['ak_strz', 4, 18], ['ak_km', 6, 14], ['cmd', 3, 12, { name: N('Ryszard Białous „Jerzy”', 'Ryszard Białous "Jerzy"', 'Ришард Бялоус «Єжи»') }]],
      E: [['de_ss', 27, 11], ['de_ss', 27, 14], ['de_mg', 26, 8], ['de_mg', 34, 17], ['de_gren', 30, 12], ['de_gren', 17, 6, { wake: 6 }]],
      obj: { type: 'capture', x: 30, y: 12.5, r: 3.5, hold: 30 },
    },
    {
      id: 'past', date: '1944-08-20', ll: [52.233, 21.004], hres: 'win',
      name: N('Zdobycie PAST-y', 'Capture of the PAST building', 'Здобуття будинку PAST'),
      brief: N(
        'Gmach Polskiej Akcyjnej Spółki Telefonicznej przy ulicy Zielnej to niemiecka twierdza w środku Śródmieścia. Ogień z jej wieży nęka powstańców od tygodni. Batalion „Kiliński” przygotował szturm z miotaczami ognia i ładunkami. Zdobądź budynek.',
        'The Polish Telephone Company building on Zielna Street is a German fortress in the heart of the city centre. Fire from its tower has harassed the insurgents for weeks. The "Kiliński" battalion has prepared an assault with flamethrowers and charges. Take the building.',
        'Будинок Польської телефонної акціонерної компанії на вулиці Зельній — німецька фортеця в самому центрі міста. Вогонь із його вежі тижнями дошкуляє повстанцям. Батальйон «Кілінський» підготував штурм із вогнеметами й зарядами. Здобудь будинок.'),
      hist: N(
        '20 sierpnia 1944 roku, po kilku nieudanych próbach, żołnierze batalionu „Kiliński” i innych oddziałów zdobyli gmach PAST-y. Do niewoli wzięto ponad 100 Niemców, zdobyto broń i amunicję. Nad wieżą zawisła biało-czerwona flaga — był to jeden z największych sukcesów powstania.',
        'On 20 August 1944, after several failed attempts, soldiers of the "Kiliński" battalion and other units took the PAST building. Over 100 Germans were captured, along with weapons and ammunition. A white-and-red flag was raised over the tower — one of the greatest successes of the uprising.',
        '20 серпня 1944 року, після кількох невдалих спроб, вояки батальйону «Кілінський» та інших підрозділів здобули будинок PAST. У полон узяли понад 100 німців, захопили зброю й набої. Над вежею замайорів біло-червоний прапор — один із найбільших успіхів повстання.'),
      map: { w: 38, h: 24, seed: 392, urban: true, base: 't', f: [['town', 0, 0, 37, 23, .35, 5, 4], ['rect', 23, 8, 30, 15, 'o'], ['rect', 24, 9, 29, 14, 'h'], ['rect', 26, 11, 27, 12, 't'], ['street', [[0, 12], [23, 12]], 2]] },
      P: [['ak_szt', 16, 9], ['ak_szt', 16, 15], ['ak_szt', 18, 12], ['ak_strz', 12, 6], ['ak_strz', 12, 18], ['ak_at', 18, 14], ['ak_km', 13, 12], ['ak_km', 13, 9], ['cmd', 9, 12, { name: N('Batalion „Kiliński”', '"Kiliński" battalion', 'Батальйон «Кілінський»') }]],
      E: [['de_pol', 25, 10, { mor: 60 }], ['de_pol', 25, 13, { mor: 60 }], ['de_ss', 28, 11], ['de_mg', 24, 9]],
      obj: { type: 'capture', x: 26.5, y: 11.5, r: 3, hold: 30 },
    },
    {
      id: 'staremiasto', legend: true, date: '1944-08-25', ll: [52.25, 21.012], hres: 'loss',
      name: N('Obrona Starego Miasta', 'Defence of the Old Town', 'Оборона Старого Міста'),
      brief: N(
        'Grupa „Północ” broni Starego Miasta przed oddziałami Reinefartha. Niemcy atakują czołgami, piechotą i moździerzami, a Stuki bombardują kamienice. Utrzymaj barykady jak najdłużej.',
        'Group "North" defends the Old Town against Reinefarth’s troops. The Germans attack with tanks, infantry and mortars while Stukas bomb the tenements. Hold the barricades as long as you can.',
        'Група «Північ» обороняє Старе Місто від частин Райнефарта. Німці атакують танками, піхотою й мінометами, а «Штуки» бомблять кам’яниці. Утримуй барикади якнайдовше.'),
      hist: N(
        'Stare Miasto broniło się od 7 sierpnia do 2 września 1944 roku. Po zbombardowaniu i ostrzale dzielnica obróciła się w gruzy. W nocy z 1 na 2 września ok. 5 tysięcy powstańców wycofało się kanałami do Śródmieścia i na Żoliborz. Niemcy zamordowali tysiące rannych i cywilów, którzy pozostali.',
        'The Old Town held out from 7 August to 2 September 1944. After bombing and shelling the district was reduced to rubble. On the night of 1–2 September about 5,000 insurgents withdrew through the sewers to the city centre and Żoliborz. The Germans murdered thousands of wounded and civilians who remained.',
        'Старе Місто оборонялося з 7 серпня до 2 вересня 1944 року. Після бомбардувань і обстрілів район перетворився на руїни. У ніч на 2 вересня близько 5 тисяч повстанців відступили каналізацією до Середмістя й на Жолібож. Німці вбили тисячі поранених і цивільних, що залишилися.'),
      map: { w: 40, h: 26, seed: 403, urban: true, base: 't', f: [['town', 0, 0, 34, 25, .55, 4, 4], ['river', [[38, 0], [37, 13], [38, 26]], 3], ['trench', [[18, 4], [18, 21]]], ['tile', 18, 8, 't'], ['tile', 18, 16, 't'], ['ruins', 24, 13, 6, .7]] },
      P: [['ak_strz', 15, 6, { men: 40 }], ['ak_strz', 15, 12, { men: 40 }], ['ak_strz', 15, 18, { men: 40 }], ['ak_km', 16, 9], ['ak_km', 16, 15], ['ak_at', 14, 13], ['ak_at', 14, 8], ['ak_szt', 11, 10], ['ak_szt', 11, 16], ['cmd', 9, 13, { name: N('Grupa „Północ”', 'Group "North"', 'Група «Північ»') }]],
      E: [['de_gren', 30, 6, { ai: 'attack' }], ['de_gren', 30, 13, { ai: 'attack' }], ['de_gren', 30, 20, { ai: 'attack' }], ['de_tank', 32, 12, { ai: 'attack' }], ['de_mortar', 34, 8, { ai: 'attack' }], ['de_mortar', 34, 18, { ai: 'attack' }]],
      R: [{ t: 120, side: 'E', u: [['de_ss', 33, 4, { ai: 'attack' }], ['de_ss', 33, 22, { ai: 'attack' }]] }],
      obj: { type: 'hold', x: 13, y: 13, r: 6, time: 300 },
    },
    {
      id: 'czerniakow', date: '1944-09-16', ll: [52.21, 21.05], hres: 'loss',
      name: N('Przyczółek czerniakowski', 'The Czerniaków bridgehead', 'Чернякувський плацдарм'),
      brief: N(
        'Zgrupowanie „Radosław” broni wąskiego skrawka nad Wisłą. Przez rzekę przeprawiają się żołnierze 1. Armii Wojska Polskiego. Niemcy zaciskają pierścień. Utrzymaj przyczółek do końca czasu, by osłonić przeprawę.',
        'The "Radosław" group defends a narrow strip by the Vistula. Soldiers of the 1st Polish Army are crossing the river. The Germans are tightening the ring. Hold the bridgehead until time runs out to cover the crossing.',
        'Угруповання «Радослав» обороняє вузьку смугу над Віслою. Через річку переправляються вояки 1-ї армії Війська Польського. Німці стискають кільце. Утримай плацдарм до кінця часу, щоб прикрити переправу.'),
      hist: N(
        'W połowie września 1944 roku na przyczółek czerniakowski przeprawiło się kilkuset żołnierzy 1. Armii Wojska Polskiego, walczącej u boku Sowietów. Pozbawieni wsparcia, ponieśli ciężkie straty razem z powstańcami. 23 września przyczółek upadł; nielicznym udało się przepłynąć na prawy brzeg, a część zgrupowania „Radosław” przeszła kanałami na Mokotów.',
        'In mid-September 1944 several hundred soldiers of the 1st Polish Army, fighting alongside the Soviets, crossed to the Czerniaków bridgehead. Lacking support, they suffered heavy losses together with the insurgents. On 23 September the bridgehead fell; few managed to swim to the right bank, while part of the "Radosław" group escaped through the sewers to Mokotów.',
        'У середині вересня 1944 року на чернякувський плацдарм переправилися кілька сотень вояків 1-ї армії Війська Польського, що воювала пліч-о-пліч із радянськими військами. Без підтримки вони зазнали важких втрат разом із повстанцями. 23 вересня плацдарм упав; небагатьом вдалося переплисти на правий берег, а частина угруповання «Радослав» пройшла каналами на Мокотув.'),
      map: { w: 40, h: 26, seed: 414, urban: true, base: 't', f: [['town', 0, 0, 30, 25, .6, 4, 4], ['river', [[37, 0], [36, 13], [37, 26]], 5], ['rect', 31, 0, 33, 25, 'g'], ['ruins', 20, 13, 7, .5]] },
      home: 'e',
      P: [['ak_strz', 24, 8, { men: 40 }], ['ak_strz', 24, 17, { men: 40 }], ['ak_szt', 22, 12], ['ak_szt', 22, 15], ['ak_km', 25, 13], ['ak_km', 25, 10], ['ak_at', 26, 10], ['cmd', 29, 13, { name: N('Jan Mazurkiewicz „Radosław”', 'Jan Mazurkiewicz "Radosław"', 'Ян Мазуркевич «Радослав»') }]],
      E: [['de_gren', 8, 6, { ai: 'attack' }], ['de_gren', 8, 13, { ai: 'attack' }], ['de_gren', 8, 20, { ai: 'attack' }], ['de_tank', 5, 12, { ai: 'attack' }], ['de_mortar', 3, 8, { ai: 'attack' }]],
      R: [{ t: 40, side: 'P', u: [['ak_strz', 32, 10, { name: N('1. Armia WP (berlingowcy)', '1st Polish Army ("Berlingites")', '1-ша армія ВП («берлінгівці»)') }], ['ak_strz', 32, 16, { name: N('1. Armia WP (berlingowcy)', '1st Polish Army ("Berlingites")', '1-ша армія ВП («берлінгівці»)') }]], msg: N('Przez Wisłę przeprawiają się żołnierze 1. Armii WP!', 'Soldiers of the 1st Polish Army are crossing the Vistula!', 'Через Віслу переправляються вояки 1-ї армії ВП!') }, { t: 140, side: 'E', u: [['de_ss', 0, 5, { ai: 'attack' }], ['de_ss', 0, 20, { ai: 'attack' }]] }],
      obj: { type: 'hold', x: 26, y: 13, r: 6, time: 270 },
    },
  ],
});
