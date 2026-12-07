import os
os.chdir(os.path.expanduser('~/Documents/Powstania/web/js'))
def rp(p, pairs):
    s=open(p).read()
    for a,b in pairs:
        assert a in s, (p,a[:70]); s=s.replace(a,b)
    open(p,'w').write(s)
rp('units.js',[
 ("cls: 'train', men: 30, rng: 12, fire: .28, at: 25, mel: 0, spd: .6, mor: 75, rel: 2.5, col: '#5a4a4a', arm: 280","cls: 'train', men: 30, rng: 12, fire: .22, at: 25, mel: 0, spd: .6, mor: 70, rel: 3, col: '#5a4a4a', arm: 150"),
 ("cls: 'at', men: 6, rng: 5, fire: .02, at: 30,","cls: 'at', men: 6, rng: 5, fire: .02, at: 40,"),
 ("cls: 'tank', men: 5, rng: 9, fire: .25, at: 60, mel: 0, spd: .55, mor: 84, rel: 4, col: '#5d6450', arm: 220","cls: 'tank', men: 5, rng: 9, fire: .22, at: 60, mel: 0, spd: .5, mor: 84, rel: 4, col: '#5d6450', arm: 180"),
])
rp('c1768.js',[
 ("E: [['ros_drag', 32, 14, { ai: 'attack' }], ['ros_kozak', 34, 8, { ai: 'attack' }]","E: [['ros_drag', 32, 14, { ai: 'attack' }], ['ros_kozak', 22, 3, { ai: 'attack' }], ['ros_pie', 14, 4, { ai: 'hold' }], ['ros_pie', 27, 5, { ai: 'hold' }]"),
])
rp('c1794.js',[
 ("P: [['kosy', 13, 11], ['kosy', 13, 15], ['kosy', 15, 18], ['pol_pie', 12, 7], ['pol_pie', 11, 19], ['pol_art', 10, 13], ['ulani', 14, 3], ['cmd', 11, 13,","P: [['kosy', 7, 11], ['kosy', 7, 15], ['kosy', 9, 18], ['pol_pie', 8, 7], ['pol_pie', 7, 19], ['pol_art', 5, 13], ['ulani', 9, 3], ['cmd', 5, 15,"),
 ("['ros_pie', 25, 8], ['ros_pie', 25, 16], ['ros_pie', 32, 12],","['ros_pie', 25, 8], ['ros_pie', 25, 16], ['ros_pie', 26, 12], ['ros_strz', 21, 13], ['ros_pie', 32, 12],"),
])
rp('c1830.js',[
 ("E: [['ros_pie19', 22, 13], ['ros_pie19', 26, 10], ['ros_pie19', 27, 16], ['ros_art', 24, 12], ['ros_art', 30, 8],","E: [['ros_pie19', 22, 13, { mor: 62 }], ['ros_pie19', 26, 10, { mor: 62 }], ['ros_pie19', 27, 16, { mor: 62 }], ['ros_art', 30, 8],"),
])
rp('c1848.js',[
 ("['prus_pie19', 32, 13, { ai: 'attack', wakeT: 40 }], ['prus_art', 31, 9, { ai: 'attack' }], ['prus_hus', 34, 4, { ai: 'attack', wakeT: 70 }], ['prus_hus', 35, 22, { ai: 'attack', wakeT: 70 }]]","['prus_art', 31, 9, { ai: 'attack' }], ['prus_hus', 34, 4, { ai: 'attack', wakeT: 70 }]]"),
])
rp('c1863.js',[
 ("E: [['ros_art', 27, 10], ['ros_art', 27, 13], ['ros_art', 28, 16], ['ros_pie19', 24, 9, { ai: 'attack', wakeT: 60 }], ['ros_pie19', 24, 18, { ai: 'attack', wakeT: 40 }], ['ros_kozak', 32, 6, { ai: 'attack', wakeT: 90 }], ['ros_pie19', 8, 24, { ai: 'attack', wakeT: 20 }]]",
  "E: [['ros_art', 12, 4], ['ros_art', 17, 4], ['ros_art', 27, 11], ['ros_pie19', 14, 2], ['ros_pie19', 24, 9, { ai: 'attack', wakeT: 60 }], ['ros_kozak', 32, 6, { ai: 'attack', wakeT: 90 }], ['ros_pie19', 8, 24, { ai: 'attack', wakeT: 20 }]]"),
 ("['hill', 27, 11, 4], ['road', [[0, 14], [40, 14]]], ['road', [[14, 0], [14, 26]]], ['forest', 6, 3, 5]","['hill', 27, 11, 4], ['hill', 15, 4, 3], ['road', [[0, 14], [40, 14]]], ['road', [[14, 0], [14, 26]]], ['forest', 4, 6, 3]"),
 ("['ros_art', 40, 14, { ai: 'attack', goal: [2, 14] }], ['ros_art', 41, 13, { ai: 'attack', goal: [2, 13] }], ['ros_strz', 36, 15, { ai: 'attack', goal: [1, 15] }]]","['ros_art', 40, 14, { ai: 'attack', goal: [2, 14] }], ['ros_art', 41, 13, { ai: 'attack', goal: [2, 13] }]]"),
])
rp('c1918ua.js',[
 ("['hetm_ofic', 30, 10, { ai: 'attack' }], ['hetm_ofic', 30, 16, { ai: 'attack' }], ['serdiuk', 34, 9, { ai: 'attack' }], ['hetm_km', 33, 17, { ai: 'attack' }], ['hetm_art', 38, 11, { ai: 'attack' }]]","['hetm_ofic', 30, 10, { ai: 'attack' }], ['hetm_ofic', 30, 16, { ai: 'attack' }], ['serdiuk', 34, 9, { ai: 'attack' }], ['hetm_art', 38, 11, { ai: 'attack' }]]"),
])
rp('c1918pl.js',[
 ("u: [['pociag', 39, 4, { ai: 'attack', goal: [22, 12] }], ['niem18', 39, 15, { ai: 'attack' }], ['niem18', 39, 10, { ai: 'attack' }]], msg: N('Kontratak niemiecki z pociągiem pancernym!', 'German counterattack with an armoured train!', 'Німецька контратака з бронепоїздом!')",
  "u: [['panc_auto', 39, 13, { ai: 'attack' }], ['niem18', 39, 10, { ai: 'attack' }]], msg: N('Niemiecki kontratak z samochodem pancernym!', 'German counterattack with an armoured car!', 'Німецька контратака з бронеавтомобілем!')"),
 ("Zdobądź miasto i odeprzyj kontratak z pociągu pancernego.","Zdobądź miasto i odeprzyj kontratak."),
 ("Take the town and beat off the counterattack supported by an armoured train.","Take the town and beat off the counterattack."),
 ("Здобудь місто й відбий контратаку з бронепоїздом.","Здобудь місто й відбий контратаку."),
])
rp('c1920ua.js',[
 ("E: [['bialy_kaw', 33, 13, { ai: 'attack', goal: [1, 13] }], ['bialy', 36, 12, { ai: 'attack', goal: [1, 12] }], ['bialy', 38, 14, { ai: 'attack', goal: [1, 14] }], ['czerw_km', 39, 13, { ai: 'attack', goal: [2, 13] }], ['bialy', 41, 13, { ai: 'attack', goal: [1, 13] }]]",
  "E: [['bialy_kaw', 33, 13, { ai: 'attack', goal: [1, 13] }], ['bialy', 36, 12, { ai: 'attack', goal: [1, 12], mor: 60 }], ['bialy', 39, 14, { ai: 'attack', goal: [1, 14], mor: 60 }], ['czerw_km', 41, 13, { ai: 'attack', goal: [2, 13] }]]"),
 ("P: [['pow_ua', 13, 9], ['pow_ua', 22, 17], ['taczanka', 18, 9], ['taczanka', 26, 17], ['koz_konni', 6, 6],","P: [['pow_ua', 13, 9, { mor: 70 }], ['pow_ua', 22, 17, { mor: 70 }], ['pow_ua', 18, 18, { mor: 70 }], ['taczanka', 18, 9], ['taczanka', 26, 17], ['koz_konni', 6, 6],"),
 ("E: [['czerw_kaw', 24, 6, { ai: 'attack' }], ['czerw_kaw', 24, 20, { ai: 'attack' }], ['czerw', 4, 9, { ai: 'attack' }], ['czerw', 4, 17, { ai: 'attack' }], ['czerw_km', 30, 13, { ai: 'hold' }], ['czerw_kaw', 14, 1, { ai: 'attack', wakeT: 40 }]]",
  "E: [['czerw_kaw', 26, 3, { ai: 'attack', wakeT: 25 }], ['czerw_kaw', 26, 23, { ai: 'attack', wakeT: 35 }], ['czerw', 3, 9, { ai: 'attack' }], ['czerw', 3, 17, { ai: 'attack' }], ['czerw_km', 31, 13, { ai: 'hold' }]]"),
 ("R: [{ t: 120, side: 'E', u: [['czerw', 39, 10, { ai: 'attack' }], ['czeka', 39, 16, { ai: 'attack' }], ['sow_art', 39, 13, { ai: 'attack' }]] }],\n      obj: { type: 'rout' },","R: [{ t: 150, side: 'E', u: [['czerw', 39, 10, { ai: 'attack' }], ['sow_art', 39, 13, { ai: 'attack' }]] }],\n      obj: { type: 'rout' },"),
 ("['czerw_kaw', 35, 3, { ai: 'attack', wakeT: 60 }], ['czerw', 35, 23, { ai: 'attack', wakeT: 40 }]]","['czerw_kaw', 35, 3, { ai: 'attack', wakeT: 60 }]]"),
])
rp('c1943upa.js',[
 ("P: [['upa', 14, 10], ['upa', 16, 17], ['upa_km', 18, 10], ['upa_at', 20, 16], ['upa', 8, 13]]","P: [['upa', 14, 10], ['upa', 16, 17], ['upa', 12, 16], ['upa_km', 18, 10], ['upa_km', 14, 18], ['upa_at', 20, 16], ['upa_at', 20, 10], ['upa', 8, 13]]"),
 ("['de_gren', 41, 13, { ai: 'attack', goal: [2, 13] }], ['de_mg', 41, 15, { ai: 'attack', goal: [3, 14] }]]","['de_mg', 41, 15, { ai: 'attack', goal: [3, 14] }]]"),
 ("P: [['upa', 18, 12], ['upa', 22, 14], ['upa', 20, 16], ['upa_km', 19, 10], ['upa_at', 23, 11],","P: [['upa', 18, 12], ['upa', 22, 14], ['upa', 20, 16], ['upa', 17, 15], ['upa', 23, 17], ['upa_km', 19, 10], ['upa_km', 21, 11], ['upa_at', 23, 11],"),
 ("E: [['nkvd', 14, 3, { ai: 'attack' }], ['nkvd', 26, 3, { ai: 'attack' }], ['nkvd_km', 20, 2, { ai: 'hold' }], ['nkvd', 4, 13, { ai: 'attack' }], ['nkvd', 36, 13, { ai: 'attack' }], ['sow_panc', 20, 25, { ai: 'attack' }], ['sow_art', 34, 24]]",
  "E: [['nkvd', 12, 2, { ai: 'hold' }], ['nkvd', 28, 2, { ai: 'hold' }], ['nkvd', 3, 13, { ai: 'attack', wakeT: 30 }], ['nkvd', 37, 13, { ai: 'attack', wakeT: 30 }], ['sow_panc', 20, 25, { ai: 'attack' }], ['sow_art', 34, 24]]"),
 ("R: [{ t: 90, side: 'E', u: [['nkvd', 39, 6, { ai: 'attack' }], ['nkvd', 0, 6, { ai: 'attack' }], ['sow_panc', 39, 20, { ai: 'attack' }]] }],\n      obj: { type: 'escape', edge: 'n', min: .4 },","R: [{ t: 120, side: 'E', u: [['nkvd', 39, 6, { ai: 'attack' }], ['nkvd_km', 20, 0, { ai: 'hold' }]] }],\n      obj: { type: 'escape', edge: 'n', min: .4 },"),
 ("P: [['upa', 20, 11, { men: 12, name: N('Ochrona i kurierzy', 'Guards and couriers', 'Охорона й кур’єри') }], ['upa', 22, 13, { men: 10 }],","P: [['upa', 20, 11, { men: 16, name: N('Ochrona i kurierzy', 'Guards and couriers', 'Охорона й кур’єри') }], ['upa', 22, 13, { men: 14 }], ['upa_km', 21, 10],"),
 ("E: [['nkvd', 14, 8, { ai: 'attack', men: 30 }], ['nkvd', 14, 15, { ai: 'attack', men: 30 }], ['nkvd', 28, 8, { ai: 'attack', men: 30 }], ['nkvd', 28, 15, { ai: 'attack', men: 30 }], ['nkvd_km', 10, 11, { ai: 'hold' }], ['nkvd', 20, 2, { ai: 'attack', men: 30 }], ['nkvd', 20, 20, { ai: 'attack', men: 30 }]]",
  "E: [['nkvd', 12, 6, { ai: 'hold', men: 20 }], ['nkvd', 12, 17, { ai: 'hold', men: 20 }], ['nkvd', 29, 8, { ai: 'attack', men: 25 }], ['nkvd', 29, 15, { ai: 'attack', men: 25 }], ['nkvd', 20, 2, { ai: 'attack', men: 20, wakeT: 20 }]]"),
])
rp('c1944.js',[
 ("E: [['de_pol', 25, 10], ['de_pol', 25, 13], ['de_ss', 28, 11], ['de_mg', 24, 9], ['de_mg', 29, 14], ['de_mortar', 33, 12]]","E: [['de_pol', 25, 10, { mor: 60 }], ['de_pol', 25, 13, { mor: 60 }], ['de_ss', 28, 11], ['de_mg', 24, 9]]"),
 ("P: [['ak_szt', 16, 9], ['ak_szt', 16, 15], ['ak_strz', 12, 6], ['ak_strz', 12, 18], ['ak_at', 18, 12], ['ak_km', 13, 12],","P: [['ak_szt', 16, 9], ['ak_szt', 16, 15], ['ak_szt', 18, 12], ['ak_strz', 12, 6], ['ak_strz', 12, 18], ['ak_at', 18, 14], ['ak_km', 13, 12], ['ak_km', 13, 9],"),
 ("P: [['ak_strz', 15, 6], ['ak_strz', 15, 12], ['ak_strz', 15, 18], ['ak_km', 16, 9], ['ak_km', 16, 15], ['ak_at', 14, 13], ['ak_szt', 11, 10],","P: [['ak_strz', 15, 6, { men: 40 }], ['ak_strz', 15, 12, { men: 40 }], ['ak_strz', 15, 18, { men: 40 }], ['ak_km', 16, 9], ['ak_km', 16, 15], ['ak_at', 14, 13], ['ak_at', 14, 8], ['ak_szt', 11, 10], ['ak_szt', 11, 16],"),
 ("R: [{ t: 100, side: 'E', u: [['de_ss', 33, 4, { ai: 'attack' }], ['de_ss', 33, 22, { ai: 'attack' }], ['de_tank', 33, 14, { ai: 'attack' }]] }, { t: 200, side: 'E', u: [['de_gren', 33, 9, { ai: 'attack' }], ['de_mg', 33, 13, { ai: 'attack' }]] }],","R: [{ t: 120, side: 'E', u: [['de_ss', 33, 4, { ai: 'attack' }], ['de_ss', 33, 22, { ai: 'attack' }]] }],"),
 ("P: [['ak_strz', 24, 8], ['ak_strz', 24, 17], ['ak_szt', 22, 12], ['ak_km', 25, 13], ['ak_at', 26, 10],","P: [['ak_strz', 24, 8, { men: 40 }], ['ak_strz', 24, 17, { men: 40 }], ['ak_szt', 22, 12], ['ak_szt', 22, 15], ['ak_km', 25, 13], ['ak_km', 25, 10], ['ak_at', 26, 10],"),
 ("E: [['de_gren', 8, 6, { ai: 'attack' }], ['de_gren', 8, 13, { ai: 'attack' }], ['de_gren', 8, 20, { ai: 'attack' }], ['de_tank', 5, 12, { ai: 'attack' }], ['de_mortar', 3, 8, { ai: 'attack' }], ['de_ss', 15, 0, { ai: 'attack' }], ['de_ss', 15, 25, { ai: 'attack' }]]",
  "E: [['de_gren', 8, 6, { ai: 'attack' }], ['de_gren', 8, 13, { ai: 'attack' }], ['de_gren', 8, 20, { ai: 'attack' }], ['de_tank', 5, 12, { ai: 'attack' }], ['de_mortar', 3, 8, { ai: 'attack' }]]"),
 ("{ t: 120, side: 'E', u: [['de_gren', 0, 5, { ai: 'attack' }], ['de_gren', 0, 20, { ai: 'attack' }], ['de_tank', 0, 13, { ai: 'attack' }]] }],","{ t: 140, side: 'E', u: [['de_ss', 0, 5, { ai: 'attack' }], ['de_ss', 0, 20, { ai: 'attack' }]] }],"),
])
print('ok')
