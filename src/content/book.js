// Page copy and sequence are data; paper geometry and controls do not own it.
export const sequence={opening:1800,firstPause:500*2/3,leafTurn:1050,mixedPause:500,riffling:2000};
export const pageHint={delay:1000,unfurl:1200,interval:3000,pulse:900};
export const readingViewCopy={
 'zh-TW':{overview:'看整本書',detail:'回到近景',pan:'按住書頁左右拖曳可移動近景。'},
 en:{overview:'View full book',detail:'Return to close-up',pan:'Hold and drag the page left or right to move the close-up view.'},
};
export const copy={
 'zh-TW':{coverEyebrow:'故事仍在書寫',coverHeading:'把生活剪裁成喜歡的樣子',coverMotto:'Turn the page to your loveliest chapter.',title:'Peiry Tale｜把生活剪裁成喜歡的樣子',description:'翻開 Peiry Tale，讓日常，也值得寫成童話。',open:'走進童話',openHelp:'點擊翻開故事書',language:'English',musicOn:'開啟音樂',musicOff:'關閉音樂',contents:'書頁',contentsChapters:'故事章節',bindingLeaves:'扉頁與書葉',close:'關閉',cover:'回到封面',previous:'上一頁',next:'下一頁',rotateBook:'旋轉書本',rotateHelp:'拖曳或使用方向鍵旋轉封面，Home 重設角度；Enter 翻開書。',playing:'開場播放中',complete:'Prologue - 夢想的城堡',chapters:[
  {id:'endpapers',label:'黑色扉頁',left:'black',right:'black'},
  {id:'first-leaf',label:'第一張白頁',left:'black',right:'white'},
  {id:'title-page',leftLeaves:6,label:'Peiry Tale',left:'white',right:'white',heading:'peiry tale',subtitle:'把生活剪裁成喜歡的樣子'},
  {id:'castle',leftLeaves:7,label:'Prologue - 夢想的城堡',left:'white',right:'white'},
  {id:'workshop',leftLeaves:8,label:'Departure - 裁縫工坊',left:'white',right:'white'},
  {id:'journey',leftLeaves:9,label:'Onward - 旅程還在繼續',left:'white',right:'white'}]},
 en:{coverEyebrow:'A Story Still Unfolding',coverHeading:'Shape everyday life into what you love',coverMotto:'Turn the page to your loveliest chapter.',title:'Peiry Tale | Shape everyday life into what you love',description:'Open Peiry Tale. Everyday life deserves a fairytale, too.',open:'Enter the fairytale',openHelp:'Click to open the storybook',language:'繁體中文',musicOn:'Turn music on',musicOff:'Turn music off',contents:'Pages',contentsChapters:'Chapters',bindingLeaves:'Endpapers',close:'Close',cover:'Back to cover',previous:'Previous page',next:'Next page',rotateBook:'Rotate the book',rotateHelp:'Drag or use arrow keys to rotate the cover. Home resets the angle; Enter opens the book.',playing:'Introduction playing',complete:'Prologue - Castle of Dreams',chapters:[
  {id:'endpapers',label:'Black endpapers',left:'black',right:'black'},
  {id:'first-leaf',label:'First white leaf',left:'black',right:'white'},
  {id:'title-page',leftLeaves:6,label:'Peiry Tale',left:'white',right:'white',heading:'peiry tale',subtitle:'Shape everyday life into what you love',lines:['Shape everyday life','into what you love']},
  {id:'castle',leftLeaves:7,label:'Prologue - Castle of Dreams',left:'white',right:'white'},
  {id:'workshop',leftLeaves:8,label:'Departure - Atelier of Dreams',left:'white',right:'white'},
  {id:'journey',leftLeaves:9,label:'Onward - The Journey Continues',left:'white',right:'white'}]}
};

export const pageTypography={
 family:'"Iansui", "Noto Sans CJK TC", sans-serif',weight:500,
 label:{desktop:42,mobile:69},heading:{desktop:68,mobile:98},englishHeading:{desktop:67,mobile:90},
 layout:{x:530,labelY:554,headingY:690,lineHeight:80,maxWidth:820,labelColor:'#9a6a8c',headingColor:'#5a3552'}
};
export const pageTextRows=page=>({label:page.eyebrow||page.heading||'',text:page.subtitle||page.heading||'',lines:page.lines||[page.subtitle||page.heading||'']});
export const pageStackAmount=page=>(page.leftLeaves||0)/40;

// Existing shared links (#blank and former #prologue) resolve to the canonical castle chapter.
export const chapterIndex=(lang,hash)=>{
 const id=hash.replace(/^#/, '');
 const target=id==='blank'||id==='prologue'?'castle':id;
 return copy[lang].chapters.findIndex(page=>page.id===target);
};

export const edgeCopy={
 'zh-TW':{left:'向左看，點選衣櫥裡的洋裝',right:'向右看，探索書櫃和布捲'},
 en:{left:'Look left to choose a dress in the wardrobe',right:'Look right for books and fabric rolls'},
};
