// Shared bilingual chapter intro copy and timing for the three illustrated spreads:
// 1 / prologue (castle), 2 / departure (workshop), 3 / onward (journey).
// Chapter names use English everywhere; Chinese & English lines stay aligned on Row 2.
export const chapterIntroTiming={
 fadeIn:500,
 hold:1350,
 castleHold:2200,
 workshopHold:2400,
 fadeOut:550,
 // Castle verse ("拿起畫筆和針線 / 將心中的喜愛化為現實") fades in after 1 / prologue lingers,
 // still completing before 1 / prologue begins fading out.
 castleVerseLeadStart:1950,
 castleVerseLeadDuration:600,
 // Journey "3 / onward" stays permanently visible and triggers the run after its intro beat.
 journeyLeadDuration:1100,
};
export const chapterIntroDuration=
 chapterIntroTiming.fadeIn+chapterIntroTiming.hold+chapterIntroTiming.fadeOut;
export const chapterIntroHoldFor=chapterId=>
 chapterId==='castle'?chapterIntroTiming.castleHold
  :chapterId==='workshop'?chapterIntroTiming.workshopHold
  :chapterIntroTiming.hold;
export const chapterIntroDurationFor=chapterId=>
 chapterIntroTiming.fadeIn+chapterIntroHoldFor(chapterId)+chapterIntroTiming.fadeOut;

export const chapterIntros={
 castle:{
  number:'1',
  'zh-TW':{
   name:'prologue',
   label:'1 / prologue',
   line:'日常，也值得寫成童話',
  },
  en:{
   name:'prologue',
   label:'1 / prologue',
   line:'Everyday life deserves a fairytale, too',
  },
 },
 workshop:{
  number:'2',
  'zh-TW':{
   name:'departure',
   label:'2 / departure',
   line:'推開門扉，朝心裡的光出發',
  },
  en:{
   name:'departure',
   label:'2 / departure',
   line:'Step through the door, toward the light within',
  },
 },
 journey:{
  number:'3',
  persistLabel:true,
  'zh-TW':{
   name:'onward',
   label:'3 / onward',
   line:'',
  },
  en:{
   name:'onward',
   label:'3 / onward',
   line:'',
  },
 },
};
