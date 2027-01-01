/* Vị trí thật của thủ đô, địa danh và điểm tham quan để hiện dần khi người chơi zoom vào bản đồ.
   Tên và lời giải nghĩa lấy từ content/*.js và glossary.js, ở đây chỉ ghi kinh độ, vĩ độ. */
WQ.CAP = { VN: [105.85, 21.03], TH: [100.5, 13.75], JP: [139.7, 35.68], KR: [127, 37.55], FR: [2.35, 48.86], IT: [12.5, 41.9], EG: [31.24, 30.04], GR: [23.73, 37.98], KE: [36.82, -1.29], IN: [77.21, 28.61], US: [-77.04, 38.9], MX: [-99.13, 19.43], PE: [-77.04, -12.05], BR: [-47.88, -15.79], AU: [149.13, -35.28], CA: [-75.7, 45.42] };
/* địa danh trong Guess the Landmark */
WQ.LMPOS = {
  halong: ['VN', 107.05, 20.9], khuevan: ['VN', 105.83, 21.03], watarun: ['TH', 100.49, 13.74], floating: ['TH', 99.96, 13.52], fuji: ['JP', 138.73, 35.36], torii: ['JP', 132.32, 34.3], gyeongbok: ['KR', 126.98, 37.58], seoultower: ['KR', 126.99, 37.55], eiffel: ['FR', 2.29, 48.86], montsm: ['FR', -1.51, 48.64], colosseum: ['IT', 12.49, 41.89], pisa: ['IT', 10.4, 43.72],
  giza: ['EG', 31.13, 29.98], abusimbel: ['EG', 31.63, 22.34], parthenon: ['GR', 23.73, 37.97], santorini: ['GR', 25.38, 36.46], mara: ['KE', 35.1, -1.5], fortjesus: ['KE', 39.68, -4.06], taj: ['IN', 78.04, 27.17], hawa: ['IN', 75.83, 26.92], liberty: ['US', -74.04, 40.69], goldengate: ['US', -122.48, 37.82], chichen: ['MX', -88.57, 20.68], bellas: ['MX', -99.14, 19.44], machu: ['PE', -72.54, -13.16], nazca: ['PE', -75.13, -14.74], cristo: ['BR', -43.21, -22.95], iguazu: ['BR', -54.44, -25.69], opera: ['AU', 151.21, -33.86], uluru: ['AU', 131.04, -25.34], cntower: ['CA', -79.39, 43.64], moraine: ['CA', -116.18, 51.32]
};
/* điểm tham quan có hình động trong glossary */
WQ.SIGHT = {
  'Bến Thành Market': ['VN', 106.7, 10.77], 'Imperial City': ['VN', 107.58, 16.47], 'Covered Bridge': ['VN', 108.33, 15.88], 'Phong Nha caves': ['VN', 106.28, 17.59], 'Grand Palace': ['TH', 100.49, 13.75], 'White Temple': ['TH', 99.76, 19.82], 'Doi Suthep': ['TH', 98.92, 18.8], 'Maya Bay': ['TH', 98.77, 7.68],
  'Golden Pavilion': ['JP', 135.73, 35.04], 'Free-roaming deer': ['JP', 135.84, 34.69], 'Dōtonbori neon signs': ['JP', 135.5, 34.67], 'Skytree': ['JP', 139.81, 35.71], 'Haeundae Beach': ['KR', 129.16, 35.16], 'Bulguksa Temple': ['KR', 129.33, 35.79], 'Hallasan volcano': ['KR', 126.53, 33.36], 'Hwaseong Fortress': ['KR', 127.01, 37.29],
  'The Louvre': ['FR', 2.34, 48.86], 'Promenade des Anglais': ['FR', 7.25, 43.69], 'The Old Port': ['FR', 5.37, 43.29], 'European Parliament': ['FR', 7.77, 48.6], 'Grand Canal': ['IT', 12.33, 45.44], 'Brunelleschi\'s dome': ['IT', 11.26, 43.77], 'Trevi Fountain': ['IT', 12.48, 41.9], 'The Last Supper': ['IT', 9.17, 45.47]
};
/* tên châu lục, chỉ hiện khi nhìn từ xa */
WQ.CONT = [['Europe', 'Châu Âu', 24, 56], ['Asia', 'Châu Á', 92, 52], ['Africa', 'Châu Phi', 16, 12], ['North America', 'Bắc Mỹ', -104, 46], ['South America', 'Nam Mỹ', -60, -24], ['Oceania', 'Châu Đại Dương', 122, -32], ['Antarctica', 'Châu Nam Cực', 60, -62.4]];
