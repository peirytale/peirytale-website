// Bilingual copy, road waypoints and official links for the "旅程還在繼續" spread.
export const journeyConfig={
 asset:'journey-page.webp',
 size:[960,672],
 entryClip:[20,17,940,655],
 duration:4.0,
 sceneFadeDuration:.9,
 fadeStart:.65,
 cornerRadius:28,
 perspectiveSpeedPower:1.35,
 arrivalSlowdown:.15,
 strideMultiplier:1.35,
 lean:.05,
 // Centerline of the upward cobblestone path on journey-page.webp: [x, y, height].
 // Start just below entryClip[3] so the crown of her head emerges from the bottom edge first.
 route:[
  [434,878,204],
  [438,740,182],
  [444,650,160],
  [488,600,138],
  [514,545,114],
  [474,498,92],
  [432,464,74],
  [452,434,58],
  [494,412,44],
 ],
};

export const journeyLinks={
 social:[
  {
   id:'instagram',
   icon:'icon-instagram.svg',
   href:'https://www.instagram.com/peirytale2026',
   name:'Instagram',
   label:{'zh-TW':'前往 Instagram（@peirytale2026）','en':'Visit Instagram (@peirytale2026)'},
  },
  {
   id:'threads',
   icon:'icon-threads.svg',
   href:'https://www.threads.com/@peirytale2026',
   name:'Threads',
   label:{'zh-TW':'前往 Threads（@peirytale2026）','en':'Visit Threads (@peirytale2026)'},
  },
  {
   id:'facebook',
   icon:'icon-facebook.svg',
   href:'https://www.facebook.com/profile.php?id=61590696807509',
   name:'Facebook',
   label:{'zh-TW':'前往 Facebook','en':'Visit Facebook'},
  },
 ],
 shop:[
  {
   id:'myship',
   icon:'icon-myship.svg',
   href:'https://myship.7-11.com.tw/general/detail/GM2609267004119',
   name:'7-ELEVEN 賣貨便',
   label:{'zh-TW':'前往 7-ELEVEN 賣貨便賣場','en':'Visit 7-ELEVEN MYSHIP store'},
  },
 ],
};

export const journeyCopy={
 'zh-TW':{
  title:'旅程，還在繼續',
  subtitle:'在日常裡，繼續遇見 Peiry Tale',
  description:'藍天白雲下，一條溫暖的石板小路從書頁下方蜿蜒向上延伸至開滿粉紅花朵的山丘遠方。',
  running:'旅程，還在繼續。她沿著蜿蜒小路跑向藍天白雲的遠方，身影漸漸融入光裡。',
  finished:'在日常裡，繼續遇見 Peiry Tale，社群與賣貨便連結已顯示於下方道路。',
  socialTitle:'社群日常',
  shopTitle:'手作小店',
 },
 en:{
  title:'The journey continues',
  subtitle:'Keep following Peiry\u00a0Tale in everyday life',
  description:'Beneath a hand-drawn blue sky and fluffy white clouds, a pastel cobblestone path winds upward from the open book toward flower-dotted hills.',
  running:'The journey continues. She runs upward along the winding path toward the blue sky and clouds, fading gently into the light.',
  finished:'Keep following Peiry Tale in everyday life. Social and handmade shop links are now shown over the path.',
  socialTitle:'Follow Us',
  shopTitle:'Handmade Shop',
 },
};
