const FL_WEI = ['#111111', '#cc2222', '#e8c440'];
CAMPAIGNS.push({
  id: '1919sl', years: '1919–1921', region: 'PL', flagP: FL_PL, flagE: FL_WEI, gold0: 340,
  recruit: ['pow_sl', 'km', 'art18', 'pociag'],
  title: N('Powstania śląskie', 'Silesian Uprisings', 'Сілезькі повстання'),
  intro: N(
    'Górny Śląsk po I wojnie światowej. Region węgla i stali zamieszkują Polacy i Niemcy, a traktat wersalski zapowiada plebiscyt. Polscy górnicy i hutnicy, zorganizowani przez Polską Organizację Wojskową Górnego Śląska i Wojciecha Korfantego, trzykrotnie chwytają za broń, by przesądzić o przynależności swojej ziemi.',
    'Upper Silesia after the First World War. The region of coal and steel is home to Poles and Germans, and the Treaty of Versailles promises a plebiscite. Polish miners and steelworkers, organised by the Polish Military Organisation of Upper Silesia and Wojciech Korfanty, take up arms three times to decide where their land belongs.',
    'Верхня Сілезія після Першої світової війни. Край вугілля й сталі населяють поляки й німці, а Версальський договір передбачає плебісцит. Польські шахтарі й металурги, організовані Польською військовою організацією Верхньої Сілезії та Войцехом Корфантим, тричі беруться за зброю, щоб вирішити, кому належатиме їхня земля.'),
  about: N(
    '<p>Trzy powstania śląskie (1919, 1920 i 1921) toczyły się o przynależność Górnego Śląska. Pierwsze, w sierpniu 1919 roku, zostało szybko stłumione przez niemiecki Grenzschutz. Drugie, w sierpniu 1920 roku, doprowadziło do rozwiązania niemieckiej policji bezpieczeństwa i utworzenia mieszanej policji plebiscytowej.</p><p>W plebiscycie 20 marca 1921 roku większość głosów padła za Niemcami, choć w wielu powiatach przemysłowych przeważali zwolennicy Polski. Gdy pojawiły się zapowiedzi niekorzystnego podziału, 3 maja 1921 roku wybuchło trzecie, największe powstanie pod kierownictwem Wojciecha Korfantego.</p><p>Walki o Górę Świętej Anny i Kędzierzyn należały do najcięższych. Ostatecznie Rada Ambasadorów przyznała Polsce mniejszą część obszaru plebiscytowego, ale z większością kopalń i hut.</p>',
    '<p>The three Silesian Uprisings (1919, 1920 and 1921) were fought over the future of Upper Silesia. The first, in August 1919, was quickly crushed by the German Grenzschutz. The second, in August 1920, led to the disbanding of the German security police and the creation of a mixed plebiscite police.</p><p>In the plebiscite of 20 March 1921 most votes went to Germany, though in many industrial districts supporters of Poland prevailed. When an unfavourable partition seemed likely, the third and largest uprising broke out on 3 May 1921 under Wojciech Korfanty.</p><p>The battles for St Anne’s Mountain and Kędzierzyn were among the hardest. In the end the Conference of Ambassadors gave Poland the smaller part of the plebiscite area, but with most of its mines and steelworks.</p>',
    '<p>Три сілезькі повстання (1919, 1920 і 1921) точилися за належність Верхньої Сілезії. Перше, у серпні 1919 року, швидко придушив німецький Ґренцшуц. Друге, у серпні 1920 року, привело до розпуску німецької поліції безпеки й створення змішаної плебісцитної поліції.</p><p>На плебісциті 20 березня 1921 року більшість голосів віддали за Німеччину, хоча в багатьох промислових повітах переважали прихильники Польщі. Коли постала загроза невигідного поділу, 3 травня 1921 року спалахнуло третє, найбільше повстання під керівництвом Войцеха Корфанти.</p><p>Бої за гору Святої Анни й Кендзежин були одними з найважчих. Зрештою Рада послів передала Польщі меншу частину плебісцитної території, але з більшістю шахт і металургійних заводів.</p>'),
  outro: N(
    'W październiku 1921 roku Rada Ambasadorów podzieliła Górny Śląsk. Polsce przypadła mniejsza część terytorium, ale z Katowicami, większością kopalń węgla i hut. W czerwcu 1922 roku wojsko polskie uroczyście wkroczyło na Śląsk. Województwo śląskie otrzymało szeroką autonomię i własny Sejm Śląski.',
    'In October 1921 the Conference of Ambassadors divided Upper Silesia. Poland received the smaller part of the territory, but with Katowice and most of the coal mines and steelworks. In June 1922 the Polish Army solemnly entered Silesia. The Silesian Voivodeship received broad autonomy and its own Silesian Sejm.',
    'У жовтні 1921 року Рада послів поділила Верхню Сілезію. Польща отримала меншу частину території, але з Катовіцами, більшістю вугільних шахт і металургійних заводів. У червні 1922 року польське військо урочисто вступило до Сілезії. Сілезьке воєводство отримало широку автономію й власний Сілезький сейм.'),
  battles: [
    {
      id: 'pszczyna1919', date: '1919-08-17', ll: [49.98, 18.95], hres: 'loss',
      name: N('I powstanie — ziemia pszczyńska', 'First Uprising — Pszczyna district', 'Перше повстання — Пщинщина'),
      brief: N(
        'Po strzelaninie w kopalni „Mysłowice” wybucha pierwsze powstanie. Najsilniejsze jest w powiecie pszczyńskim i rybnickim. Zajmij wieś przy kopalni i utrzymaj ją, zanim nadejdzie Grenzschutz.',
        'After the shooting at the Mysłowice mine the first uprising breaks out. It is strongest in the Pszczyna and Rybnik districts. Take the village by the mine and hold it before the Grenzschutz arrives.',
        'Після стрілянини на шахті «Мисловіце» спалахує перше повстання. Найсильніше воно в Пщинському й Рибницькому повітах. Займи село біля шахти й утримай його, доки не надійде Ґренцшуц.'),
      hist: N(
        'Pierwsze powstanie śląskie trwało od 16/17 do 24 sierpnia 1919 roku. Słabo uzbrojeni powstańcy nie mieli szans z silnym niemieckim Grenzschutzem. Około 2,5 tysiąca powstańców schroniło się z rodzinami w Polsce. Mimo klęski zryw pokazał światu, że Ślązacy chcą należeć do Polski.',
        'The first Silesian Uprising lasted from 16/17 to 24 August 1919. Poorly armed insurgents stood no chance against the strong German Grenzschutz. About 2,500 insurgents took refuge in Poland with their families. Despite defeat, the revolt showed the world that many Silesians wanted to belong to Poland.',
        'Перше сілезьке повстання тривало з 16/17 до 24 серпня 1919 року. Погано озброєні повстанці не мали шансів проти сильного німецького Ґренцшуцу. Близько 2,5 тисячі повстанців знайшли притулок із родинами в Польщі. Попри поразку, повстання показало світові, що сілезці хочуть належати до Польщі.'),
      map: { w: 40, h: 26, seed: 291, f: [['village', 20, 12, 5, .5], ['rect', 25, 7, 28, 9, 'h'], ['rail', [[0, 20], [40, 18]]], ['road', [[0, 12], [40, 12]]], ['forest', 6, 4, 4], ['forest', 34, 22, 4], ['field', 10, 18, 4], ['hill', 30, 6, 2]] },
      P: [['pow_sl', 8, 10, { men: 60 }], ['pow_sl', 8, 15, { men: 60 }], ['pow_sl', 11, 12, { men: 60 }], ['km', 9, 8]],
      E: [['niem18', 21, 11], ['niem_km18', 20, 14]],
      R: [{ t: 90, side: 'E', u: [['niem18', 39, 10, { ai: 'attack' }], ['niem18', 39, 15, { ai: 'attack' }], ['niem_km18', 39, 12, { ai: 'attack' }]] }, { t: 170, side: 'E', u: [['niem_art18', 39, 6, { ai: 'attack' }], ['panc_auto', 39, 12, { ai: 'attack' }]] }],
      obj: { type: 'hold', x: 20, y: 12, r: 5, time: 270 },
    },
    {
      id: 'kedzierzyn', date: '1921-05-04', ll: [50.35, 18.21], hres: 'win',
      name: N('Kędzierzyn', 'Kędzierzyn', 'Кендзежин'),
      brief: N(
        'III powstanie. Węzeł kolejowy Kędzierzyn to klucz do zachodniej części okręgu. Nasz improwizowany pociąg pancerny wjedzie na stację, a piechota zaatakuje z flank. Zajmij dworzec.',
        'The Third Uprising. The Kędzierzyn rail junction is the key to the western part of the district. Our improvised armoured train will roll into the station while the infantry attacks the flanks. Take the station.',
        'Третє повстання. Залізничний вузол Кендзежин — ключ до західної частини округу. Наш саморобний бронепоїзд в’їде на станцію, а піхота вдарить із флангів. Займи вокзал.'),
      hist: N(
        'W pierwszych dniach III powstania, na początku maja 1921 roku, powstańcy opanowali Kędzierzyn, ważny węzeł kolejowy. Dużą rolę odegrały improwizowane pociągi pancerne, budowane w śląskich zakładach. Kędzierzyn stał się jednym z punktów zapalnych walk z niemieckim Selbstschutzem.',
        'In the first days of the Third Uprising, in early May 1921, the insurgents took Kędzierzyn, an important rail junction. Improvised armoured trains built in Silesian factories played a major role. Kędzierzyn became one of the flashpoints of the fighting with the German Selbstschutz.',
        'У перші дні Третього повстання, на початку травня 1921 року, повстанці опанували Кендзежин — важливий залізничний вузол. Велику роль відіграли саморобні бронепоїзди, збудовані на сілезьких заводах. Кендзежин став однією з гарячих точок боїв із німецьким Зельбстшуцом.'),
      map: { w: 42, h: 26, seed: 302, f: [['rail', [[0, 13], [42, 13]]], ['rail', [[24, 13], [42, 3]]], ['town', 22, 15, 34, 23, 0, 4, 4], ['rect', 25, 11, 30, 12, 't'], ['tile', 27, 11, 'h'], ['tile', 28, 11, 'h'], ['road', [[0, 18], [42, 18]]], ['forest', 8, 4, 5], ['field', 10, 21, 4], ['river', [[16, 0], [17, 26]], 1], ['bridge', 16, 13, 'h'], ['bridge', 17, 18, 'h']] },
      P: [['pociag', 4, 13], ['pow_sl', 7, 9], ['pow_sl', 7, 17], ['pow_sl', 10, 20], ['km', 9, 11], ['cmd', 4, 16, { name: N('Dowódca grupy „Wschód”', 'Commander of Group East', 'Командир групи «Схід»') }]],
      E: [['niem18', 26, 10], ['niem18', 28, 15], ['niem_km18', 27, 12], ['niem_km18', 30, 18], ['niem_art18', 36, 13], ['panc_auto', 33, 18, { wake: 8 }]],
      obj: { type: 'capture', x: 27.5, y: 12, r: 3, hold: 30 },
    },
    {
      id: 'goraanny', legend: true, date: '1921-05-21', ll: [50.45, 18.17], hres: 'loss',
      name: N('Góra Świętej Anny', 'St Anne’s Mountain', 'Гора Святої Анни'),
      brief: N(
        'Niemiecki Selbstschutz, wzmocniony ochotnikami z całych Niemiec, uderza na Górę Świętej Anny. Wzgórze z klasztorem panuje nad okolicą. Broń go jak najdłużej.',
        'The German Selbstschutz, reinforced by volunteers from all over Germany, attacks St Anne’s Mountain. The hill with its monastery dominates the area. Defend it as long as you can.',
        'Німецький Зельбстшуц, посилений добровольцями з усієї Німеччини, атакує гору Святої Анни. Пагорб із монастирем панує над околицею. Обороняй його якнайдовше.'),
      hist: N(
        '21 maja 1921 roku Selbstschutz zaatakował i do 23 maja zajął Górę Świętej Anny. Powstańcy kontratakowali, a ciężkie walki trwały pod Zdzieszowicami i Olszową aż do czerwca. Zawieszenie broni w lipcu 1921 roku zakończyło III powstanie.',
        'On 21 May 1921 the Selbstschutz attacked and by 23 May had taken St Anne’s Mountain. The insurgents counterattacked, and heavy fighting continued near Zdzieszowice and Olszowa until June. A ceasefire in July 1921 ended the Third Uprising.',
        '21 травня 1921 року Зельбстшуц атакував і до 23 травня захопив гору Святої Анни. Повстанці контратакували, а важкі бої тривали під Здзешовіцами й Ольшовою аж до червня. Перемир’я в липні 1921 року завершило Третє повстання.'),
      map: { w: 40, h: 26, seed: 313, f: [['hill', 14, 13, 6], ['rect', 13, 12, 15, 14, 'h'], ['forest', 10, 6, 3], ['forest', 10, 20, 3], ['forest', 30, 4, 4], ['village', 27, 18, 3], ['field', 28, 11, 5], ['road', [[0, 13], [40, 14]]], ['trench', [[18, 8], [19, 13], [18, 18]]]] },
      P: [['pow_sl', 17, 10], ['pow_sl', 17, 16], ['pow_sl', 14, 13], ['km', 18, 12], ['km', 18, 15], ['art18', 10, 13]],
      E: [['niem18', 32, 9, { ai: 'attack' }], ['niem18', 32, 17, { ai: 'attack' }], ['niem18', 35, 13, { ai: 'attack' }], ['niem_km18', 30, 12, { ai: 'attack' }], ['niem_art18', 37, 9, { ai: 'attack' }], ['niem_art18', 37, 17, { ai: 'attack' }]],
      R: [{ t: 100, side: 'E', u: [['niem18', 25, 0, { ai: 'attack' }], ['niem18', 25, 25, { ai: 'attack' }], ['panc_auto', 39, 14, { ai: 'attack' }]] }, { t: 200, side: 'E', u: [['niem18', 39, 6, { ai: 'attack' }], ['niem18', 39, 20, { ai: 'attack' }]] }],
      obj: { type: 'hold', x: 14, y: 13, r: 5, time: 300 },
    },
  ],
});
