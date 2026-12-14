const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/controller-wWWkGHFx.js","assets/regions-DdP6oCu0.js","assets/controller-C8pRaPOO.js","assets/proportions-CtUD8Yfu.js","assets/route-BeSreZq1.js","assets/travel-BEbd-QA-.js","assets/chapter-VJtCs06s.js","assets/navigation-BGItEHR-.js","assets/actor-motion-CUaGWYes.js","assets/ui-DOVEu4L-.js","assets/collection-viewer-B1mMkfsO.js","assets/collection-viewer-DnLdONJ8.css","assets/journey-BeJyRR72.css","assets/chapter-D8yTMqdH.js","assets/journey-DLEn4yW5.js","assets/ui-C_22hAcJ.js","assets/fallback-N1NM9QrN.js","assets/fallback-DsJ8GwDt.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const lf="modulepreload",cf=function(i){return"/peirytale-website/"+i},Bc={},Gn=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let a=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));r=a(t.map(c=>{if(c=cf(c),c in Bc)return;Bc[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const u=document.createElement("link");if(u.rel=h?"stylesheet":lf,h||(u.as="script"),u.crossOrigin="",u.href=c,l&&u.setAttribute("nonce",l),document.head.appendChild(u),h)return new Promise((f,g)=>{u.addEventListener("load",f),u.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};let mu=()=>!1,gu=-1/0;const ba=[],as=[];function Go(){requestAnimationFrame(()=>{const i=()=>{if(document.hidden||performance.now()-gu<350||mu()){setTimeout(Go,100);return}const e=as.shift()||ba.shift();(ba.length||as.length)&&Go(),e()};window.requestIdleCallback?requestIdleCallback(i,{timeout:as.length?100:800}):setTimeout(i,16)})}function hf(i){mu=i;for(const e of["pointerdown","pointermove","keydown","wheel"])window.addEventListener(e,t=>{(e!=="pointermove"||t.buttons)&&(gu=performance.now())},{passive:!0,capture:!0})}function An(i=!1){return new Promise(e=>{const t=ba.length+as.length;(i?as:ba).push(e),t||Go()})}const Rr={opening:1800,firstPause:500*2/3,leafTurn:1050,mixedPause:500,riffling:2e3},yi={delay:1e3,unfurl:1200,interval:3e3,pulse:900},kc={"zh-TW":{overview:"看整本書",detail:"回到近景",pan:"按住書頁左右拖曳可移動近景。"},en:{overview:"View full book",detail:"Return to close-up",pan:"Hold and drag the page left or right to move the close-up view."}},Qt={"zh-TW":{coverEyebrow:"故事仍在書寫",coverHeading:"把生活剪裁成喜歡的樣子",coverMotto:"Turn the page to your loveliest chapter.",title:"Peiry Tale｜把生活剪裁成喜歡的樣子",description:"翻開 Peiry Tale，讓日常，也值得寫成童話。",open:"走進童話",openHelp:"點擊翻開故事書",language:"English",musicOn:"開啟音樂",musicOff:"關閉音樂",contents:"書頁",contentsChapters:"故事章節",bindingLeaves:"扉頁與書葉",close:"關閉",cover:"回到封面",previous:"上一頁",next:"下一頁",rotateBook:"旋轉書本",rotateHelp:"拖曳或使用方向鍵旋轉封面，Home 重設角度；Enter 翻開書。",playing:"開場播放中",complete:"Prologue - 夢想的城堡",chapters:[{id:"endpapers",label:"黑色扉頁",left:"black",right:"black"},{id:"first-leaf",label:"第一張白頁",left:"black",right:"white"},{id:"title-page",leftLeaves:6,label:"Peiry Tale",left:"white",right:"white",heading:"peiry tale",subtitle:"把生活剪裁成喜歡的樣子"},{id:"castle",leftLeaves:7,label:"Prologue - 夢想的城堡",left:"white",right:"white"},{id:"workshop",leftLeaves:8,label:"Departure - 裁縫工坊",left:"white",right:"white"},{id:"journey",leftLeaves:9,label:"Onward - 旅程還在繼續",left:"white",right:"white"}]},en:{coverEyebrow:"A Story Still Unfolding",coverHeading:"Shape everyday life into what you love",coverMotto:"Turn the page to your loveliest chapter.",title:"Peiry Tale | Shape everyday life into what you love",description:"Open Peiry Tale. Everyday life deserves a fairytale, too.",open:"Enter the fairytale",openHelp:"Click to open the storybook",language:"繁體中文",musicOn:"Turn music on",musicOff:"Turn music off",contents:"Pages",contentsChapters:"Chapters",bindingLeaves:"Endpapers",close:"Close",cover:"Back to cover",previous:"Previous page",next:"Next page",rotateBook:"Rotate the book",rotateHelp:"Drag or use arrow keys to rotate the cover. Home resets the angle; Enter opens the book.",playing:"Introduction playing",complete:"Prologue - Castle of Dreams",chapters:[{id:"endpapers",label:"Black endpapers",left:"black",right:"black"},{id:"first-leaf",label:"First white leaf",left:"black",right:"white"},{id:"title-page",leftLeaves:6,label:"Peiry Tale",left:"white",right:"white",heading:"peiry tale",subtitle:"Shape everyday life into what you love",lines:["Shape everyday life","into what you love"]},{id:"castle",leftLeaves:7,label:"Prologue - Castle of Dreams",left:"white",right:"white"},{id:"workshop",leftLeaves:8,label:"Departure - Atelier of Dreams",left:"white",right:"white"},{id:"journey",leftLeaves:9,label:"Onward - The Journey Continues",left:"white",right:"white"}]}},Fn={family:'"Iansui", "Noto Sans CJK TC", sans-serif',weight:500,label:{desktop:42,mobile:69},heading:{desktop:68,mobile:98},englishHeading:{desktop:67,mobile:90},layout:{x:530,labelY:554,headingY:690,lineHeight:80,maxWidth:820,labelColor:"#9a6a8c",headingColor:"#5a3552"}},_u=i=>({label:i.eyebrow||i.heading||"",text:i.subtitle||i.heading||"",lines:i.lines||[i.subtitle||i.heading||""]}),Qa=i=>(i.leftLeaves||0)/40,vu=(i,e)=>{const t=e.replace(/^#/,""),n=t==="blank"||t==="prologue"?"castle":t;return Qt[i].chapters.findIndex(r=>r.id===n)},uf={"zh-TW":{left:"向左看，點選衣櫥裡的洋裝",right:"向右看，探索書櫃和布捲"},en:{left:"Look left to choose a dress in the wardrobe",right:"Look right for books and fabric rolls"}},xu=[300.6,67.8],Su="M87.2 27.6C86.5 27.5 84.8 27.4 83.2 27.6C81.8 27.8 80.0 28.3 78.2 28.9C76.5 29.4 74.1 30.3 73.0 30.9C71.9 31.4 72.0 31.7 71.9 32.2C71.7 32.8 71.6 33.5 72.0 34.1C72.4 34.8 74.0 35.3 74.5 36.0C75.0 36.7 75.1 36.4 75.2 38.1C75.4 39.9 75.5 44.6 75.4 46.5C75.2 48.4 75.0 48.7 74.5 49.5C74.0 50.3 73.1 50.7 72.6 51.2C72.2 51.8 71.9 52.2 71.9 52.8C71.9 53.3 72.1 53.9 72.5 54.4C72.9 54.9 72.7 55.3 74.1 55.6C75.6 56.0 78.7 56.5 81.1 56.5C83.6 56.5 87.2 56.1 88.9 55.6C90.6 55.1 90.8 54.2 91.2 53.6C91.7 53.0 91.8 52.8 91.4 52.1C91.0 51.4 89.4 50.2 88.9 49.4C88.4 48.5 88.4 50.6 88.2 47.1C88.1 43.6 88.2 31.5 88.0 28.2C87.8 25.0 88.0 27.7 87.2 27.6Z M121.0 28.6C120.1 28.0 118.3 27.5 117.2 27.4C116.2 27.2 115.4 27.5 114.8 27.8C114.1 28.0 113.8 28.0 113.1 28.6C112.4 29.2 111.0 31.0 110.5 31.5C110.0 32.0 110.1 31.5 109.9 31.5L108.4 27.8C107.3 27.6 106.9 27.2 105.2 27.4C103.6 27.5 100.4 28.1 98.5 28.8C96.6 29.4 94.9 30.3 94.0 31.0C93.1 31.7 93.1 32.5 93.0 33.0C92.9 33.5 93.0 33.6 93.5 34.1C94.0 34.7 95.5 35.7 96.0 36.2C96.5 36.8 96.4 35.9 96.5 37.2C96.6 38.6 96.6 42.2 96.5 44.1C96.4 46.0 96.4 47.2 95.8 48.5C95.1 49.8 93.3 51.0 92.9 51.9C92.4 52.8 92.7 53.2 93.1 53.9C93.6 54.5 93.9 55.2 95.5 55.6C97.1 56.1 99.9 56.5 102.5 56.5C105.1 56.5 109.2 56.1 111.0 55.8C112.8 55.4 112.7 55.0 113.1 54.6C113.6 54.3 113.7 54.2 113.8 53.6C113.8 53.1 113.7 52.1 113.6 51.4C112.5 50.8 111.1 50.1 110.4 49.5C109.6 48.9 109.5 49.4 109.2 47.6C109.0 45.8 108.9 40.3 109.1 38.6C109.3 36.9 110.0 37.9 110.5 37.5C111.5 38.2 112.5 39.1 113.4 39.6C114.2 40.1 114.9 40.4 115.6 40.5C116.4 40.6 117.1 40.7 118.0 40.4C118.9 40.1 120.4 39.3 121.1 38.6C121.9 38.0 122.3 37.3 122.6 36.4C123.0 35.5 123.2 34.2 123.2 33.2C123.2 32.3 123.0 31.6 122.6 30.9C122.2 30.1 121.9 29.2 121.0 28.6Z M160.2 28.1C159.7 27.8 159.5 27.6 158.0 27.5C156.5 27.4 152.8 27.5 151.4 27.8C149.9 28.0 149.7 28.4 149.2 28.9C148.8 29.4 148.4 30.2 148.5 30.9C148.6 31.6 149.4 32.2 149.6 33.1C149.9 34.0 150.0 35.3 150.0 36.1C150.0 36.9 149.9 37.3 149.5 37.9C149.1 38.5 148.3 39.1 147.8 39.8C147.3 39.6 146.9 39.9 146.4 39.4C145.9 38.9 145.2 37.8 144.8 36.9C144.3 36.0 143.9 34.8 143.9 34.0C143.9 33.2 144.6 32.6 144.8 31.9C144.9 31.2 145.2 30.6 144.9 29.9C144.5 29.2 143.8 28.2 142.6 27.8C141.5 27.3 140.1 27.2 138.1 27.2C136.1 27.2 132.5 27.5 130.8 27.8C129.0 28.0 128.7 28.1 127.9 28.5C127.0 28.9 126.2 29.4 125.8 29.9C125.3 30.4 125.2 31.1 125.2 31.6C125.3 32.1 125.4 32.6 125.9 33.0C126.3 33.4 127.2 33.5 128.0 34.2C128.8 35.0 128.7 33.9 130.5 37.5C132.3 41.1 137.6 52.4 138.9 56.0C140.2 59.6 138.5 58.0 138.4 59.0C137.8 59.2 137.2 59.7 136.8 59.8C136.3 59.8 136.0 59.8 135.6 59.1C135.3 58.5 135.0 56.8 134.6 56.0C134.2 55.2 133.9 55.0 133.1 54.6C132.4 54.3 131.2 53.8 130.2 53.9C129.3 54.0 128.3 54.5 127.6 55.1C126.9 55.8 126.3 57.0 126.0 57.6C125.7 58.3 125.7 58.5 125.8 59.1C125.8 59.7 125.9 60.4 126.2 61.1C126.6 61.9 127.0 62.9 127.9 63.6C128.8 64.4 130.1 65.2 131.8 65.5C133.4 65.8 136.1 65.9 137.9 65.6C139.6 65.3 141.0 64.5 142.2 63.6C143.5 62.8 144.3 62.0 145.4 60.6C146.4 59.3 146.7 59.7 148.5 55.5C150.3 51.3 154.6 39.1 156.1 35.5C157.6 31.9 156.6 34.5 157.4 34.0C158.1 33.5 159.8 32.9 160.5 32.4C161.2 31.9 161.3 31.6 161.5 31.1C161.7 30.6 161.7 29.9 161.5 29.4C161.3 28.9 160.8 28.4 160.2 28.1Z M290.2 27.9C288.7 27.4 286.3 27.1 284.5 27.1C282.7 27.1 280.8 27.5 279.2 28.0C277.7 28.5 276.6 29.0 275.2 30.1C273.9 31.3 271.9 33.7 271.0 34.9C270.1 36.1 270.2 36.2 269.9 37.4C269.6 38.5 269.1 40.1 269.1 41.6C269.1 43.2 269.4 45.3 269.9 46.8C270.3 48.2 270.8 49.1 271.9 50.4C272.9 51.7 274.6 53.6 276.2 54.6C277.9 55.6 280.1 56.2 281.9 56.5C283.6 56.8 284.9 56.9 286.8 56.5C288.6 56.1 291.4 55.2 293.0 54.4C294.6 53.5 295.9 52.2 296.6 51.2C297.4 50.3 297.5 49.3 297.4 48.5C297.2 47.7 296.4 47.2 295.9 46.6C295.2 46.7 294.9 46.4 293.9 46.8C292.9 47.1 291.2 48.3 290.0 48.6C288.8 49.0 287.9 48.9 286.9 48.8C285.9 48.6 284.7 48.1 283.9 47.5C283.0 46.9 282.1 45.7 281.8 45.0C281.4 44.3 281.5 43.9 281.6 43.5C281.7 43.1 279.8 43.0 282.2 42.9C284.7 42.8 293.8 43.1 296.4 42.8C299.0 42.4 297.6 41.8 298.0 41.0C298.4 40.2 298.7 39.2 298.6 38.0C298.5 36.8 298.1 35.3 297.4 34.0C296.6 32.7 295.2 31.0 294.0 30.0C292.8 29.0 291.8 28.4 290.2 27.9Z M282.2 33.4C282.7 32.9 283.2 32.6 283.9 32.5C284.6 32.4 285.8 32.5 286.4 32.9C287.0 33.2 287.4 33.9 287.6 34.5C287.8 35.1 287.5 35.9 287.5 36.6C287.0 36.9 287.0 37.4 286.1 37.5C285.2 37.6 283.5 37.4 282.2 37.4C281.9 36.8 281.2 36.3 281.2 35.6C281.2 35.0 281.8 33.9 282.2 33.4Z M218.0 31.0C216.5 32.0 216.1 33.2 215.8 34.1C215.4 35.0 215.7 35.7 215.9 36.2C216.1 36.8 216.6 37.2 217.0 37.5C217.4 37.8 217.3 37.9 218.0 37.9C218.7 37.9 219.7 38.4 221.0 37.5C222.3 36.6 224.8 33.5 225.9 32.6C226.9 31.7 226.8 32.1 227.2 32.0C227.7 31.9 228.0 32.0 228.4 32.2C228.8 32.5 229.2 32.5 229.5 33.4C229.8 34.2 230.2 36.5 230.1 37.5C230.1 38.5 229.5 38.9 229.1 39.6C227.6 39.7 226.1 39.5 224.6 39.8C223.1 40.0 221.2 40.5 220.1 40.9C219.1 41.2 219.1 41.1 218.2 41.8C217.4 42.4 215.7 43.9 215.0 44.9C214.3 45.9 214.0 47.0 213.9 47.9C213.7 48.8 213.8 49.5 214.0 50.2C214.2 51.0 214.4 51.5 214.9 52.2C215.4 53.0 216.1 54.0 217.0 54.6C217.9 55.3 218.9 55.8 220.1 56.1C221.4 56.4 223.2 56.6 224.5 56.5C225.8 56.4 226.7 56.1 227.9 55.6C229.0 55.2 230.2 54.5 231.4 53.9C232.6 54.6 233.8 55.7 235.0 56.1C236.2 56.6 237.5 56.6 238.6 56.5C239.7 56.4 240.5 56.1 241.5 55.5C242.5 54.9 244.0 53.6 244.8 52.6C245.5 51.7 245.7 50.5 245.8 49.9C245.8 49.2 245.6 49.1 245.2 48.9C244.9 48.6 244.3 48.7 243.9 48.4C243.5 48.1 243.0 49.4 242.8 47.1C242.5 44.9 242.6 37.4 242.4 34.9C242.2 32.4 241.9 32.8 241.5 32.0C241.1 31.2 240.7 30.7 239.8 30.0C238.8 29.3 237.4 28.2 235.6 27.8C233.9 27.3 231.2 27.1 229.4 27.1C227.5 27.1 226.5 27.2 224.6 27.9C222.7 28.5 219.5 30.0 218.0 31.0Z M229.0 43.9C229.5 44.0 230.1 44.4 230.2 45.1C230.4 45.9 230.3 47.4 230.1 48.2C229.9 49.1 229.4 49.7 229.0 50.0C228.6 50.3 228.0 50.2 227.5 50.2C226.9 49.6 226.0 48.9 225.8 48.2C225.5 47.6 225.5 46.9 225.8 46.2C226.0 45.6 226.8 44.5 227.4 44.1C227.9 43.7 228.5 43.7 229.0 43.9Z M52.6 27.6C50.8 28.1 48.9 28.9 47.2 30.1C45.6 31.4 43.8 33.8 42.9 35.0C42.0 36.2 42.2 36.2 41.9 37.2C41.6 38.3 41.1 39.8 41.1 41.4C41.1 43.0 41.7 45.7 42.0 47.0C42.3 48.3 42.3 48.1 43.0 49.1C43.7 50.1 44.8 51.9 46.0 53.0C47.2 54.1 49.0 55.0 50.4 55.6C51.7 56.2 52.6 56.4 54.0 56.5C55.4 56.6 57.5 56.6 58.9 56.5C60.3 56.4 61.1 56.2 62.4 55.6C63.7 55.1 65.6 54.0 66.6 53.2C67.6 52.5 68.0 52.0 68.5 51.4C69.0 50.7 69.4 50.1 69.4 49.4C69.4 48.7 68.9 47.7 68.6 47.2C68.4 46.8 68.3 46.7 67.9 46.6C67.5 46.5 67.2 46.3 66.2 46.6C65.2 47.0 63.2 48.3 61.9 48.6C60.5 49.0 59.0 48.8 58.0 48.6C57.0 48.5 56.6 48.1 56.0 47.6C55.4 47.2 54.8 46.7 54.4 46.0C54.0 45.3 53.9 44.3 53.6 43.5C53.8 43.3 51.6 43.0 54.1 42.9C56.6 42.7 66.2 42.8 68.8 42.6C71.3 42.5 69.3 42.4 69.6 41.9C69.9 41.4 70.4 40.7 70.5 39.8C70.6 38.8 70.5 37.2 70.4 36.2C70.2 35.3 70.0 35.1 69.5 34.2C69.0 33.4 68.0 32.0 67.1 31.1C66.2 30.2 64.9 29.3 64.1 28.8C63.3 28.2 63.2 28.1 62.2 27.9C61.2 27.6 59.7 27.2 58.1 27.1C56.5 27.1 54.4 27.1 52.6 27.6Z M55.0 32.8C55.4 32.5 56.0 32.4 56.5 32.4C57.0 32.4 57.7 32.4 58.2 32.8C58.8 33.1 59.4 33.8 59.6 34.5C59.8 35.2 59.6 36.2 59.4 36.8C59.1 37.2 59.1 37.4 58.2 37.5C57.4 37.6 55.6 37.3 54.2 37.2C53.9 36.7 53.3 36.2 53.2 35.6C53.2 35.1 53.6 34.4 53.9 33.9C54.2 33.4 54.6 33.0 55.0 32.8Z M263.1 16.8C261.9 16.7 261.1 16.5 259.5 16.6C257.9 16.8 255.1 17.2 253.2 17.8C251.4 18.3 249.4 19.1 248.4 19.8C247.3 20.4 247.1 20.8 246.9 21.5C246.6 22.2 246.4 22.7 247.0 23.8C247.6 24.8 249.9 26.6 250.6 27.9C251.3 29.1 251.1 27.7 251.1 31.1C251.1 34.5 251.0 45.1 250.8 48.2C250.5 51.4 250.4 49.6 249.9 50.2C249.4 50.9 248.4 51.6 247.6 52.2C247.7 52.9 247.5 53.6 247.9 54.1C248.2 54.7 248.4 55.1 249.8 55.5C251.1 55.9 253.9 56.4 255.9 56.5C257.9 56.6 260.1 56.4 261.6 56.2C263.2 56.1 264.2 56.0 265.1 55.5C266.0 55.0 266.4 54.1 267.0 53.4C266.8 52.8 267.0 52.4 266.5 51.8C266.0 51.1 264.2 52.7 263.8 49.2C263.3 45.8 263.5 36.1 263.6 31.1C263.7 26.1 264.5 21.6 264.4 19.2C264.3 16.9 263.5 17.6 263.1 16.8Z M36.6 19.6C35.3 18.7 33.0 17.5 31.4 16.9C29.8 16.3 29.6 16.1 27.0 16.1C24.4 16.1 19.4 16.8 15.9 16.9C12.4 17.0 7.9 16.7 5.9 16.8C3.8 16.8 4.2 17.0 3.6 17.2C3.0 17.5 2.6 17.9 2.4 18.1C2.1 18.4 2.0 18.5 2.0 18.9C2.0 19.3 1.7 19.9 2.4 20.6C3.1 21.3 5.5 22.2 6.2 23.0C7.0 23.8 6.9 21.1 7.0 25.1C7.1 29.1 7.1 43.0 7.0 47.0C6.9 51.0 6.9 48.7 6.4 49.4C5.9 50.0 4.4 50.6 3.9 51.0C3.4 51.4 3.2 51.4 3.2 52.0C3.2 52.6 3.4 53.9 3.9 54.5C4.4 55.1 4.4 55.3 6.1 55.6C7.8 56.0 11.7 56.5 14.1 56.5C16.6 56.5 19.3 56.0 20.9 55.6C22.4 55.3 22.8 54.9 23.4 54.4C23.9 53.8 23.9 53.0 24.1 52.2C23.7 51.7 23.4 51.1 22.9 50.6C22.3 50.1 21.3 49.9 20.9 49.4C20.4 48.8 20.2 48.5 20.1 47.2C20.0 46.0 20.1 43.6 20.1 41.8C20.7 41.5 20.8 41.2 21.9 41.1C23.0 41.1 25.0 41.6 26.6 41.5C28.2 41.4 29.8 41.2 31.4 40.6C32.9 40.1 34.9 39.0 36.0 38.2C37.1 37.5 37.4 37.1 38.1 36.1C38.8 35.1 39.9 33.9 40.2 32.2C40.6 30.6 40.7 27.9 40.5 26.2C40.3 24.6 39.8 23.6 39.1 22.5C38.5 21.4 37.9 20.6 36.6 19.6Z M21.4 22.5C22.1 22.5 23.9 22.5 24.8 22.9C25.6 23.2 26.0 23.6 26.5 24.5C27.0 25.4 27.6 26.8 27.8 28.0C27.9 29.2 27.6 30.6 27.4 31.5C27.1 32.4 26.6 33.0 26.1 33.5C25.6 34.0 25.3 34.4 24.5 34.6C23.7 34.8 22.1 34.9 21.4 34.8C20.6 34.6 20.4 35.4 20.1 33.6C19.9 31.9 20.0 25.9 20.0 24.1C20.0 22.4 20.1 23.4 20.4 23.1C20.6 22.9 20.6 22.5 21.4 22.5Z M212.6 16.9C211.8 15.9 212.0 15.8 210.6 15.8C209.2 15.7 208.4 16.4 204.4 16.5C200.3 16.6 190.1 16.6 186.4 16.5C182.6 16.4 182.8 15.8 181.8 15.9C180.7 15.9 180.6 16.2 180.0 16.8C179.4 17.2 178.7 17.9 178.0 18.9C177.3 19.9 176.3 21.6 175.9 22.6C175.4 23.7 175.4 24.3 175.2 25.1C175.1 26.0 175.1 26.9 175.2 27.6C175.4 28.4 175.9 29.2 176.4 29.8C176.8 30.2 177.3 30.5 178.0 30.6C178.7 30.7 179.6 30.8 180.4 30.4C181.2 30.0 181.9 29.3 182.8 28.4C183.6 27.4 185.0 25.4 185.6 24.8C186.3 24.1 186.2 24.2 186.6 24.2C187.0 24.3 187.5 24.5 187.9 24.9C188.2 25.2 188.5 24.2 188.6 26.5C188.7 28.8 188.6 35.5 188.5 38.9C188.4 42.3 188.0 45.2 187.8 46.9C187.5 48.5 187.4 48.2 186.8 48.8C186.1 49.3 184.7 49.7 184.0 50.1C183.3 50.6 183.2 51.0 182.8 51.5C182.9 52.0 182.9 52.6 183.1 53.1C183.4 53.6 183.8 54.1 184.4 54.5C185.0 54.9 184.8 55.3 186.9 55.6C189.0 56.0 194.0 56.5 197.0 56.5C200.0 56.5 203.0 55.9 204.6 55.5C206.2 55.1 206.1 55.0 206.6 54.4C207.1 53.8 207.3 52.7 207.6 51.9C207.2 51.2 207.1 50.6 206.4 50.0C205.7 49.4 204.0 48.8 203.4 48.1C202.8 47.5 202.8 49.9 202.6 46.2C202.5 42.6 202.5 29.6 202.6 26.0C202.8 22.4 203.0 25.0 203.4 24.8C203.7 24.5 204.3 24.4 204.8 24.2C205.3 24.6 205.8 24.7 206.4 25.4C206.9 26.1 207.5 27.6 208.1 28.4C208.8 29.2 209.4 29.9 210.2 30.2C211.1 30.6 212.4 30.7 213.2 30.6C214.1 30.5 214.6 30.2 215.1 29.6C215.6 29.1 216.2 28.2 216.4 27.4C216.6 26.5 216.5 25.5 216.4 24.5C216.2 23.5 216.2 22.9 215.6 21.6C215.0 20.4 213.5 17.9 212.6 16.9Z M90.5 2.6C89.4 2.2 88.0 2.1 87.1 2.1C86.2 2.1 85.9 2.3 85.0 2.8C84.1 3.2 82.8 4.2 81.6 4.9C80.6 4.2 79.7 3.2 78.5 2.8C77.3 2.3 75.6 2.1 74.6 2.1C73.7 2.1 73.5 2.3 72.8 2.8C72.0 3.2 71.0 4.0 70.4 4.6C69.8 5.3 69.4 5.8 69.1 6.8C68.9 7.7 68.5 8.9 68.8 10.4C69.0 11.9 69.9 14.0 70.9 15.6C71.9 17.2 73.2 18.5 74.9 20.0C76.5 21.5 79.6 23.7 80.9 24.5C82.2 25.3 81.6 25.1 82.6 24.6C83.6 24.1 85.3 22.9 86.8 21.6C88.2 20.4 90.4 18.4 91.5 17.1C92.6 15.8 93.1 14.7 93.6 13.8C94.1 12.8 94.5 12.6 94.6 11.4C94.8 10.2 94.7 7.7 94.5 6.6C94.3 5.5 94.2 5.5 93.5 4.9C92.8 4.2 91.6 3.1 90.5 2.6Z";let zc;function Vc(i="brand-wordmark-svg"){const[e,t]=xu;return`<svg class="${i}" viewBox="0 0 ${e} ${t}" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="${Su}"/></svg>`}function df(i,e,t,n,r){const[s,a]=xu,o=n/s,l=a*o;zc??(zc=new Path2D(Su)),i.save(),i.translate(e-n/2,t-l/2),i.scale(o,o),i.fillStyle=r,i.fill(zc,"evenodd"),i.restore()}class ff{constructor(e){this.side="left",this.visited=!1;const t=this.hint=document.createElement("span");t.className="workshop-edge",t.hidden=!0,t.setAttribute("role","img"),t.innerHTML=`<svg aria-hidden="true" viewBox="0 0 64 42">
      <defs>
        <linearGradient id="workshop-ink" gradientUnits="userSpaceOnUse" x1="8" y1="21" x2="55" y2="21">
          <stop stop-color="#df789e"/>
          <stop offset=".58" stop-color="#ee94b2"/>
          <stop offset="1" stop-color="#c49bc9"/>
        </linearGradient>
      </defs>
      <path d="M8 21H55"/>
      <path d="M21 10 8 21l12 11.5"/>
    </svg>`,e.append(t),e.addEventListener("workshop:wardrobe",()=>{this.visited||(this.visited=!0,this.side="right",t.hidden=!0)})}moved(){this.hint.hidden||(this.side=null,this.hint.hidden=!0)}sync(e,t){const n=this.hint,r=!!(e&&this.side);n.hidden===r&&(n.hidden=!r),!(!r||this.lastLang===t&&n.dataset.side===this.side)&&(this.lastLang=t,n.dataset.side=this.side,n.setAttribute("aria-label",uf[t][this.side]))}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vl="186",pf=0,Hc=1,mf=2,pa=1,Mu=2,jr=3,Ki=0,gn=1,Qn=2,ti=0,os=1,Gc=2,Wc=3,Xc=4,gf=5,br=100,_f=101,vf=102,xf=103,Sf=104,Mf=200,yf=201,bf=202,Ef=203,yu=204,bu=205,wf=206,Tf=207,Cf=208,Af=209,Rf=210,Pf=211,Lf=212,Df=213,If=214,Wo=0,Xo=1,qo=2,ps=3,Yo=4,$o=5,Zo=6,Jo=7,Eu=0,Uf=1,Nf=2,ni=0,wu=1,Tu=2,Cu=3,Au=4,Ru=5,Pu=6,Lu=7,Du=300,Qi=301,Ur=302,ma=303,ja=304,Oa=306,Ko=1e3,ui=1001,Ea=1002,Ot=1003,Ff=1004,ks=1005,Ht=1006,eo=1007,Gi=1008,bn=1009,Iu=1010,Uu=1011,ms=1012,Hl=1013,ii=1014,jn=1015,_n=1016,Gl=1017,Wl=1018,gs=1020,Nu=35902,Fu=35899,Ou=1021,Bu=1022,Wn=1023,_i=1026,Wi=1027,ku=1028,Xl=1029,ji=1030,ql=1031,Yl=1033,ga=33776,_a=33777,va=33778,xa=33779,Qo=35840,jo=35841,el=35842,tl=35843,nl=36196,il=37492,rl=37496,sl=37488,al=37489,wa=37490,ol=37491,ll=37808,cl=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,_l=37817,vl=37818,xl=37819,Sl=37820,Ml=37821,yl=36492,bl=36494,El=36495,wl=36283,Tl=36284,Ta=36285,Cl=36286,Of=3200,Al=0,Bf=1,zn="",Zt="srgb",Nr="srgb-linear",Ca="linear",Mt="srgb",to=7680,kf=519,zf=512,Vf=513,Hf=514,$l=515,Gf=516,Wf=517,Zl=518,Xf=519,qf=35044,Jl=35048,qc="300 es",ei=2e3,_s=2001;function Yf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $f(){const i=vs("canvas");return i.style.display="block",i}const Yc={};function $c(...i){const e="THREE."+i.shift();console.log(e,...i)}function zu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=zu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=zu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Pr(...i){const e=i.join(" ");e in Yc||(Yc[e]=!0,Ye(...i))}function Zf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Jf={[Wo]:Xo,[qo]:Zo,[Yo]:Jo,[ps]:$o,[Xo]:Wo,[Zo]:qo,[Jo]:Yo,[$o]:ps};class ir{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zc=1234567;const ls=Math.PI/180,xs=180/Math.PI;function rr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Kl(i,e){return(i%e+e)%e}function Kf(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Qf(i,e,t){return i!==e?(t-i)/(e-i):0}function cs(i,e,t){return(1-t)*i+t*e}function jf(i,e,t,n){return cs(i,e,1-Math.exp(-t*n))}function ep(i,e=1){return e-Math.abs(Kl(i,e*2)-e)}function tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function np(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ip(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rp(i,e){return i+Math.random()*(e-i)}function sp(i){return i*(.5-Math.random())}function ap(i){i!==void 0&&(Zc=i);let e=Zc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function op(i){return i*ls}function lp(i){return i*xs}function cp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function hp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function up(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dp(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Er(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function on(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const dn={DEG2RAD:ls,RAD2DEG:xs,generateUUID:rr,clamp:tt,euclideanModulo:Kl,mapLinear:Kf,inverseLerp:Qf,lerp:cs,damp:jf,pingpong:ep,smoothstep:tp,smootherstep:np,randInt:ip,randFloat:rp,randFloatSpread:sp,seededRandom:ap,degToRad:op,radToDeg:lp,isPowerOfTwo:cp,ceilPowerOfTwo:hp,floorPowerOfTwo:up,setQuaternionFromProperEuler:dp,normalize:on,denormalize:Er},bc=class bc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bc.prototype.isVector2=!0;let ae=bc;class Ii{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],u=s[a+0],f=s[a+1],g=s[a+2],S=s[a+3];if(d!==S||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*S;m<0&&(u=-u,f=-f,g=-g,S=-S,m=-m);let p=1-o;if(m<.9995){const y=Math.acos(m),w=Math.sin(y);p=Math.sin(p*y)/w,o=Math.sin(o*y)/w,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+S*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+S*o;const y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),u=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ec=class Ec{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return no.copy(this).projectOnVector(e),this.sub(no)}reflect(e){return this.sub(no.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ec.prototype.isVector3=!0;let D=Ec;const no=new D,Jc=new Ii,wc=class wc{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],S=r[0],m=r[3],p=r[6],y=r[1],w=r[4],x=r[7],b=r[2],E=r[5],A=r[8];return s[0]=a*S+o*y+l*b,s[3]=a*m+o*w+l*E,s[6]=a*p+o*x+l*A,s[1]=c*S+h*y+d*b,s[4]=c*m+h*w+d*E,s[7]=c*p+h*x+d*A,s[2]=u*S+f*y+g*b,s[5]=u*m+f*w+g*E,s[8]=u*p+f*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,g=t*d+n*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/g;return e[0]=d*S,e[1]=(r*c-h*n)*S,e[2]=(o*n-r*a)*S,e[3]=u*S,e[4]=(h*t-r*l)*S,e[5]=(r*s-o*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(io.makeScale(e,t)),this}rotate(e){return Pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(io.makeRotation(-e)),this}translate(e,t){return Pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wc.prototype.isMatrix3=!0;let Je=wc;const io=new Je,Kc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fp(){const i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Mt&&(r.r=mi(r.r),r.g=mi(r.g),r.b=mi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(r.r=Lr(r.r),r.g=Lr(r.g),r.b=Lr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zn?Ca:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Pr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Pr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:e,whitePoint:n,transfer:Ca,toXYZ:Kc,fromXYZ:Qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Kc,fromXYZ:Qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}const lt=fp();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let lr;class pp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=vs("canvas")),lr.width=e.width,lr.height=e.height;const r=lr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=mi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mp=0;class Ql{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ro(r[a].image)):s.push(ro(r[a]))}else s=ro(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let gp=0;const so=new D;class Gt extends ir{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=ui,r=ui,s=Ht,a=Gi,o=Wn,l=bn,c=Gt.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=rr(),this.name="",this.source=new Ql(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ko:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ko:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Du;Gt.DEFAULT_ANISOTROPY=1;const Tc=class Tc{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,x=(f+1)/2,b=(p+1)/2,E=(h+u)/4,A=(d+S)/4,v=(g+m)/4;return w>x&&w>b?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=E/n,s=A/n):x>b?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=E/r,s=v/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=A/s,r=v/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-S)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tc.prototype.isVector4=!0;let Lt=Tc;class _p extends ir{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},s=new Gt(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ql(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends _p{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vu extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vp extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Fa=class Fa{constructor(e,t,n,r,s,a,o,l,c,h,d,u,f,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,d,u,f,g,S,m)}set(e,t,n,r,s,a,o,l,c,h,d,u,f,g,S,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,S=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,S=c*d;t[0]=u+S*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=S+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,S=c*d;t[0]=u-S*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,S=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+S,t[1]=l*d,t[5]=S*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,g=o*l,S=o*c;t[0]=l*h,t[4]=S-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-S*d}else if(e.order==="XZY"){const u=a*l,f=a*c,g=o*l,S=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+S,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xp,e,Sp)}lookAt(e,t,n){const r=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),bi.crossVectors(n,vn),bi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),bi.crossVectors(n,vn)),bi.normalize(),zs.crossVectors(vn,bi),r[0]=bi.x,r[4]=zs.x,r[8]=vn.x,r[1]=bi.y,r[5]=zs.y,r[9]=vn.y,r[2]=bi.z,r[6]=zs.z,r[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],S=n[6],m=n[10],p=n[14],y=n[3],w=n[7],x=n[11],b=n[15],E=r[0],A=r[4],v=r[8],C=r[12],R=r[1],I=r[5],k=r[9],G=r[13],F=r[2],z=r[6],$=r[10],q=r[14],re=r[3],Y=r[7],j=r[11],ie=r[15];return s[0]=a*E+o*R+l*F+c*re,s[4]=a*A+o*I+l*z+c*Y,s[8]=a*v+o*k+l*$+c*j,s[12]=a*C+o*G+l*q+c*ie,s[1]=h*E+d*R+u*F+f*re,s[5]=h*A+d*I+u*z+f*Y,s[9]=h*v+d*k+u*$+f*j,s[13]=h*C+d*G+u*q+f*ie,s[2]=g*E+S*R+m*F+p*re,s[6]=g*A+S*I+m*z+p*Y,s[10]=g*v+S*k+m*$+p*j,s[14]=g*C+S*G+m*q+p*ie,s[3]=y*E+w*R+x*F+b*re,s[7]=y*A+w*I+x*z+b*Y,s[11]=y*v+w*k+x*$+b*j,s[15]=y*C+w*G+x*q+b*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],S=e[7],m=e[11],p=e[15],y=l*f-c*u,w=o*f-c*d,x=o*u-l*d,b=a*f-c*h,E=a*u-l*h,A=a*d-o*h;return t*(S*y-m*w+p*x)-n*(g*y-m*b+p*E)+r*(g*w-S*b+p*A)-s*(g*x-S*E+m*A)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],S=e[13],m=e[14],p=e[15],y=t*o-n*a,w=t*l-r*a,x=t*c-s*a,b=n*l-r*o,E=n*c-s*o,A=r*c-s*l,v=h*S-d*g,C=h*m-u*g,R=h*p-f*g,I=d*m-u*S,k=d*p-f*S,G=u*p-f*m,F=y*G-w*k+x*I+b*R-E*C+A*v;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/F;return e[0]=(o*G-l*k+c*I)*z,e[1]=(r*k-n*G-s*I)*z,e[2]=(S*A-m*E+p*b)*z,e[3]=(u*E-d*A-f*b)*z,e[4]=(l*R-a*G-c*C)*z,e[5]=(t*G-r*R+s*C)*z,e[6]=(m*x-g*A-p*w)*z,e[7]=(h*A-u*x+f*w)*z,e[8]=(a*k-o*R+c*v)*z,e[9]=(n*R-t*k-s*v)*z,e[10]=(g*E-S*x+p*y)*z,e[11]=(d*x-h*E-f*y)*z,e[12]=(o*C-a*I-l*v)*z,e[13]=(t*I-n*C+r*v)*z,e[14]=(S*w-g*b-m*y)*z,e[15]=(h*b-d*w+u*y)*z,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,g=s*d,S=a*h,m=a*d,p=o*d,y=l*c,w=l*h,x=l*d,b=n.x,E=n.y,A=n.z;return r[0]=(1-(S+p))*b,r[1]=(f+x)*b,r[2]=(g-w)*b,r[3]=0,r[4]=(f-x)*E,r[5]=(1-(u+p))*E,r[6]=(m+y)*E,r[7]=0,r[8]=(g+w)*A,r[9]=(m-y)*A,r[10]=(1-(u+S))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length();const o=cr.set(r[4],r[5],r[6]).length(),l=cr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),In.copy(this);const c=1/a,h=1/o,d=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=ei,l=!1){const c=this.elements,h=2*s/(t-e),d=2*s/(n-r),u=(t+e)/(t-e),f=(n+r)/(n-r);let g,S;if(l)g=s/(a-s),S=a*s/(a-s);else if(o===ei)g=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===_s)g=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ei,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-r),u=-(t+e)/(t-e),f=-(n+r)/(n-r);let g,S;if(l)g=1/(a-s),S=a/(a-s);else if(o===ei)g=-2/(a-s),S=-(a+s)/(a-s);else if(o===_s)g=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Fa.prototype.isMatrix4=!0;let Dt=Fa;const cr=new D,In=new Dt,xp=new D(0,0,0),Sp=new D(1,1,1),bi=new D,zs=new D,vn=new D,jc=new Dt,eh=new Ii;class vi{constructor(e=0,t=0,n=0,r=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eh.setFromEuler(this),this.setFromQuaternion(eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class jl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mp=0;const th=new D,hr=new Ii,si=new Dt,Vs=new D,Gr=new D,yp=new D,bp=new Ii,nh=new D(1,0,0),ih=new D(0,1,0),rh=new D(0,0,1),sh={type:"added"},Ep={type:"removed"},ur={type:"childadded",child:null},ao={type:"childremoved",child:null};class jt extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new D,t=new vi,n=new Ii,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Je}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(nh,e)}rotateY(e){return this.rotateOnAxis(ih,e)}rotateZ(e){return this.rotateOnAxis(rh,e)}translateOnAxis(e,t){return th.copy(e).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nh,e)}translateY(e){return this.translateOnAxis(ih,e)}translateZ(e){return this.translateOnAxis(rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vs.copy(e):Vs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Gr,Vs,this.up):si.lookAt(Vs,Gr,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(si),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sh),ur.child=e,this.dispatchEvent(ur),ur.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ep),ao.child=e,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sh),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}jt.DEFAULT_UP=new D(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xi extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wp={type:"move"};class oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const m=t.getJointPose(S,n),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function lo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class it{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=Kl(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=lo(a,s,e+1/3),this.g=lo(a,s,e),this.b=lo(a,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function n(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const n=Hu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return lt.workingToColorSpace(nn.copy(this),e),Math.round(tt(nn.r*255,0,255))*65536+Math.round(tt(nn.g*255,0,255))*256+Math.round(tt(nn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(nn.copy(this),t);const n=nn.r,r=nn.g,s=nn.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Zt){lt.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,r=nn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(Hs);const n=cs(Ei.h,Hs.h,t),r=cs(Ei.s,Hs.s,t),s=cs(Ei.l,Hs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new it;it.NAMES=Hu;class Rl extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Un=new D,ai=new D,co=new D,oi=new D,dr=new D,fr=new D,ah=new D,ho=new D,uo=new D,fo=new D,po=new Lt,mo=new Lt,go=new Lt;class Vn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Un.subVectors(e,t),r.cross(Un);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Un.subVectors(r,t),ai.subVectors(n,t),co.subVectors(e,t);const a=Un.dot(Un),o=Un.dot(ai),l=Un.dot(co),c=ai.dot(ai),h=ai.dot(co),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(e,t),mo.fromBufferAttribute(e,n),go.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(po,s.x),a.addScaledVector(mo,s.y),a.addScaledVector(go,s.z),a}static isFrontFacing(e,t,n,r){return Un.subVectors(n,t),ai.subVectors(e,t),Un.cross(ai).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Un.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Vn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;dr.subVectors(r,n),fr.subVectors(s,n),ho.subVectors(e,n);const l=dr.dot(ho),c=fr.dot(ho);if(l<=0&&c<=0)return t.copy(n);uo.subVectors(e,r);const h=dr.dot(uo),d=fr.dot(uo);if(h>=0&&d<=h)return t.copy(r);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(dr,a);fo.subVectors(e,s);const f=dr.dot(fo),g=fr.dot(fo);if(g>=0&&f<=g)return t.copy(s);const S=f*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(fr,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return ah.subVectors(s,r),o=(d-h)/(d-h+(f-g)),t.copy(r).addScaledVector(ah,o);const p=1/(m+S+u);return a=S*p,o=u*p,t.copy(n).addScaledVector(dr,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class kr{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(s,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wr),Ws.subVectors(this.max,Wr),pr.subVectors(e.a,Wr),mr.subVectors(e.b,Wr),gr.subVectors(e.c,Wr),wi.subVectors(mr,pr),Ti.subVectors(gr,mr),Fi.subVectors(pr,gr);let t=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Fi.z,Fi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Fi.z,0,-Fi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Fi.y,Fi.x,0];return!_o(t,pr,mr,gr,Ws)||(t=[1,0,0,0,1,0,0,0,1],!_o(t,pr,mr,gr,Ws))?!1:(Xs.crossVectors(wi,Ti),t=[Xs.x,Xs.y,Xs.z],_o(t,pr,mr,gr,Ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const li=[new D,new D,new D,new D,new D,new D,new D,new D],Nn=new D,Gs=new kr,pr=new D,mr=new D,gr=new D,wi=new D,Ti=new D,Fi=new D,Wr=new D,Ws=new D,Xs=new D,Oi=new D;function _o(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Oi.fromArray(i,s);const o=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),l=e.dot(Oi),c=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const zt=new D,qs=new ae;let Tp=0;class Jt extends ir{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qf,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qs.fromBufferAttribute(this,t),qs.applyMatrix3(e),this.setXY(t,qs.x,qs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Er(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Er(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Er(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Er(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Gu extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wu extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class At extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Cp=new kr,Xr=new D,vo=new D;class ec{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Cp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);const t=Xr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Xr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(vo)),this.expandByPoint(Xr.copy(e.center).sub(vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ap=0;const Cn=new Dt,xo=new jt,_r=new D,xn=new kr,qr=new kr,Yt=new D;class qt extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yf(e)?Wu:Gu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ec);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(xn.min,qr.min),xn.expandByPoint(Yt),Yt.addVectors(xn.max,qr.max),xn.expandByPoint(Yt)):(xn.expandByPoint(qr.min),xn.expandByPoint(qr.max))}xn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Yt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yt.fromBufferAttribute(o,c),l&&(_r.fromBufferAttribute(e,c),Yt.add(_r)),r=Math.max(r,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new D,l[v]=new D;const c=new D,h=new D,d=new D,u=new ae,f=new ae,g=new ae,S=new D,m=new D;function p(v,C,R){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(s,v),f.fromBufferAttribute(s,C),g.fromBufferAttribute(s,R),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(S.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[v].add(S),o[C].add(S),o[R].add(S),l[v].add(m),l[C].add(m),l[R].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let v=0,C=y.length;v<C;++v){const R=y[v],I=R.start,k=R.count;for(let G=I,F=I+k;G<F;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const w=new D,x=new D,b=new D,E=new D;function A(v){b.fromBufferAttribute(r,v),E.copy(b);const C=o[v];w.copy(C),w.sub(b.multiplyScalar(b.dot(C))).normalize(),x.crossVectors(E,C);const I=x.dot(l[v])<0?-1:1;a.setXYZW(v,w.x,w.y,w.z,I)}for(let v=0,C=y.length;v<C;++v){const R=y[v],I=R.start,k=R.count;for(let G=I,F=I+k;G<F;G+=3)A(e.getX(G+0)),A(e.getX(G+1)),A(e.getX(G+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const r=new D,s=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Jt(u,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const So=new D,Rp=new D,Pp=new Je;class Pi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=So.subVectors(n,t).cross(Rp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(So),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Pp.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Lp=0;class Ps extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=os,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yu,this.blendDst=bu,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ci=new D,Mo=new D,Ys=new D,$s=new D;class Xu{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Mo.copy(e).add(t).multiplyScalar(.5),Ys.copy(t).sub(e).normalize(),$s.copy(this.origin).sub(Mo);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ys),o=$s.dot(this.direction),l=-$s.dot(Ys),c=$s.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const S=1/h;d*=S,u*=S,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Mo).addScaledVector(Ys,u),f}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);const n=ci.dot(this.direction),r=ci.dot(ci)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,S=t.y-a.y,m=t.z-a.z,p=n.x-a.x,y=n.y-a.y,w=n.z-a.z,x=Math.abs(l),b=Math.abs(c),E=Math.abs(h);let A,v,C,R,I,k,G,F,z,$,q,re;if(x>=b&&x>=E?(C=l,k=d,z=g,re=p,l>=0?(A=c,v=h,R=u,I=f,G=S,F=m,$=y,q=w):(A=h,v=c,R=f,I=u,G=m,F=S,$=w,q=y)):b>=E?(C=c,k=u,z=S,re=y,c>=0?(A=h,v=l,R=f,I=d,G=m,F=g,$=w,q=p):(A=l,v=h,R=d,I=f,G=g,F=m,$=p,q=w)):(C=h,k=f,z=m,re=w,h>=0?(A=l,v=c,R=d,I=u,G=g,F=S,$=p,q=y):(A=c,v=l,R=u,I=d,G=S,F=g,$=y,q=p)),C===0)return null;const Y=A/C,j=v/C,ie=1/C,Ue=R-Y*k,Ae=I-j*k,mt=G-Y*z,st=F-j*z,dt=$-Y*re,K=q-j*re,te=dt*st-K*mt,Me=Ue*K-Ae*dt,We=mt*Ae-st*Ue;if(r){if(te<0||Me<0||We<0)return null}else if((te<0||Me<0||We<0)&&(te>0||Me>0||We>0))return null;const we=te+Me+We;if(we===0)return null;const Xe=ie*(te*k+Me*z+We*re);return(we>0?Xe<0:Xe>0)?null:this.at(Xe/we,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qu extends Ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const oh=new Dt,Bi=new Xu,Zs=new ec,lh=new D,Js=new D,Ks=new D,Qs=new D,yo=new D,js=new D,ch=new D,ea=new D;class It extends jt{constructor(e=new qt,t=new qu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){js.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(yo.fromBufferAttribute(d,e),a?js.addScaledVector(yo,h):js.addScaledVector(yo.sub(t),h))}t.add(js)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),Bi.copy(e.ray).recast(e.near),!(Zs.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Zs,lh)===null||Bi.origin.distanceToSquared(lh)>(e.far-e.near)**2))&&(oh.copy(s).invert(),Bi.copy(e.ray).applyMatrix4(oh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){const m=u[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,b=w;x<b;x+=3){const E=o.getX(x),A=o.getX(x+1),v=o.getX(x+2);r=ta(this,p,e,n,c,h,d,E,A,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let m=g,p=S;m<p;m+=3){const y=o.getX(m),w=o.getX(m+1),x=o.getX(m+2);r=ta(this,a,e,n,c,h,d,y,w,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){const m=u[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,b=w;x<b;x+=3){const E=x,A=x+1,v=x+2;r=ta(this,p,e,n,c,h,d,E,A,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let m=g,p=S;m<p;m+=3){const y=m,w=m+1,x=m+2;r=ta(this,a,e,n,c,h,d,y,w,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Dp(i,e,t,n,r,s,a,o){let l;if(e.side===gn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Ki,o),l===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:i}}function ta(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Js),i.getVertexPosition(l,Ks),i.getVertexPosition(c,Qs);const h=Dp(i,e,t,n,Js,Ks,Qs,ch);if(h){const d=new D;Vn.getBarycoord(ch,Js,Ks,Qs,d),r&&(h.uv=Vn.getInterpolatedAttribute(r,o,l,c,d,new ae)),s&&(h.uv1=Vn.getInterpolatedAttribute(s,o,l,c,d,new ae)),a&&(h.normal=Vn.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};Vn.getNormal(Js,Ks,Qs,u.normal),h.face=u,h.barycoord=d}return h}class Yu extends Gt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Ot,h=Ot,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ki=new ec,Ip=new ae(.5,.5),na=new D;class tc{constructor(e=new Pi,t=new Pi,n=new Pi,r=new Pi,s=new Pi,a=new Pi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],S=s[9],m=s[10],p=s[11],y=s[12],w=s[13],x=s[14],b=s[15];if(r[0].setComponents(c-a,f-h,p-g,b-y).normalize(),r[1].setComponents(c+a,f+h,p+g,b+y).normalize(),r[2].setComponents(c+o,f+d,p+S,b+w).normalize(),r[3].setComponents(c-o,f-d,p-S,b-w).normalize(),n)r[4].setComponents(l,u,m,x).normalize(),r[5].setComponents(c-l,f-u,p-m,b-x).normalize();else if(r[4].setComponents(c-l,f-u,p-m,b-x).normalize(),t===ei)r[5].setComponents(c+l,f+u,p+m,b+x).normalize();else if(t===_s)r[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);const t=Ip.distanceTo(e.center);return ki.radius=.7071067811865476+t,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(na.x=r.normal.x>0?e.max.x:e.min.x,na.y=r.normal.y>0?e.max.y:e.min.y,na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class I1 extends Gt{constructor(e,t,n,r,s=Ht,a=Ht,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class $u extends Gt{constructor(e=[],t=Qi,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class es extends Gt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ss extends Gt{constructor(e,t,n=ii,r,s,a,o=Ot,l=Ot,c,h=_i,d=1){if(h!==_i&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ql(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Up extends Ss{constructor(e,t=ii,n=Qi,r,s,a=Ot,o=Ot,l,c=_i){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zu extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ls extends qt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(d,2));function g(S,m,p,y,w,x,b,E,A,v,C){const R=x/A,I=b/v,k=x/2,G=b/2,F=E/2,z=A+1,$=v+1;let q=0,re=0;const Y=new D;for(let j=0;j<$;j++){const ie=j*I-G;for(let Ue=0;Ue<z;Ue++){const Ae=Ue*R-k;Y[S]=Ae*y,Y[m]=ie*w,Y[p]=F,c.push(Y.x,Y.y,Y.z),Y[S]=0,Y[m]=0,Y[p]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(Ue/A),d.push(1-j/v),q+=1}}for(let j=0;j<v;j++)for(let ie=0;ie<A;ie++){const Ue=u+ie+z*j,Ae=u+ie+z*(j+1),mt=u+(ie+1)+z*(j+1),st=u+(ie+1)+z*j;l.push(Ue,Ae,st),l.push(Ae,mt,st),re+=6}o.addGroup(f,re,C),f+=re,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const h=n[r],u=n[r+1]-h,f=(a-h)/u;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ae:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,r=[],s=[],a=[],o=new D,l=new Dt;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(tt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(tt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class nc extends ri{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Np extends nc{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ic(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,r(a,o,u,f)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const hh=new D,uh=new D,bo=new ic,Eo=new ic,wo=new ic;class rc extends ri{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(uh.subVectors(r[0],r[1]).add(r[0]),c=uh);const d=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(hh.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=hh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),bo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,S,m),Eo.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,S,m),wo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(bo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Eo.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),wo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(bo.calc(l),Eo.calc(l),wo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function dh(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Fp(i,e){const t=1-i;return t*t*e}function Op(i,e){return 2*(1-i)*i*e}function Bp(i,e){return i*i*e}function hs(i,e,t,n){return Fp(i,e)+Op(i,t)+Bp(i,n)}function kp(i,e){const t=1-i;return t*t*t*e}function zp(i,e){const t=1-i;return 3*t*t*i*e}function Vp(i,e){return 3*(1-i)*i*i*e}function Hp(i,e){return i*i*i*e}function us(i,e,t,n,r){return kp(i,e)+zp(i,t)+Vp(i,n)+Hp(i,r)}class Ju extends ri{constructor(e=new ae,t=new ae,n=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ae){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(us(e,r.x,s.x,a.x,o.x),us(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gp extends ri{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(us(e,r.x,s.x,a.x,o.x),us(e,r.y,s.y,a.y,o.y),us(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ku extends ri{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qu extends ri{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ju extends ri{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(hs(e,r.x,s.x,a.x),hs(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ed extends ri{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(hs(e,r.x,s.x,a.x),hs(e,r.y,s.y,a.y),hs(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class td extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(dh(o,l.x,c.x,h.x,d.x),dh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ae().fromArray(r))}return this}}var Aa=Object.freeze({__proto__:null,ArcCurve:Np,CatmullRomCurve3:rc,CubicBezierCurve:Ju,CubicBezierCurve3:Gp,EllipseCurve:nc,LineCurve:Ku,LineCurve3:Qu,QuadraticBezierCurve:ju,QuadraticBezierCurve3:ed,SplineCurve:td});class Wp extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Aa[r.type]().fromJSON(r))}return this}}class fh extends Wp{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ku(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new ju(this.currentPoint.clone(),new ae(e,t),new ae(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){const o=new Ju(this.currentPoint.clone(),new ae(e,t),new ae(n,r),new ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new td(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){const c=new nc(e,t,n,r,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class sc extends fh{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new fh().fromJSON(r))}return this}}function Xp(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=nd(i,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Jp(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<r;u+=t){const f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ms(s,a,t,o,l,c,0),a}function nd(i,e,t,n,r){let s;if(r===om(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=ph(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=ph(a/n|0,i[a],i[a+1],s);return s&&Fr(s,s.next)&&(bs(s),s=s.next),s}function er(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||Ut(t.prev,t,t.next)===0)){if(bs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ms(i,e,t,n,r,s,a){if(!i)return;!a&&s&&tm(i,n,r,s);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Yp(i,n,r,s):qp(i)){e.push(l.i,i.i,c.i),bs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$p(er(i),e),Ms(i,e,t,n,r,s,2)):a===2&&Zp(i,e,t,n,r,s):Ms(er(i),e,t,n,r,s,1);break}}}function qp(i){const e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;const r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(r,s,a),d=Math.min(o,l,c),u=Math.max(r,s,a),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&ts(r,o,s,l,a,c,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Yp(i,e,t,n){const r=i.prev,s=i,a=i.next;if(Ut(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),S=Math.max(o,l,c),m=Math.max(h,d,u),p=Pl(f,g,e,t,n),y=Pl(S,m,e,t,n);let w=i.prevZ,x=i.nextZ;for(;w&&w.z>=p&&x&&x.z<=y;){if(w.x>=f&&w.x<=S&&w.y>=g&&w.y<=m&&w!==r&&w!==a&&ts(o,h,l,d,c,u,w.x,w.y)&&Ut(w.prev,w,w.next)>=0||(w=w.prevZ,x.x>=f&&x.x<=S&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&ts(o,h,l,d,c,u,x.x,x.y)&&Ut(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=S&&w.y>=g&&w.y<=m&&w!==r&&w!==a&&ts(o,h,l,d,c,u,w.x,w.y)&&Ut(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=S&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&ts(o,h,l,d,c,u,x.x,x.y)&&Ut(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function $p(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Fr(n,r)&&rd(n,t,t.next,r)&&ys(n,r)&&ys(r,n)&&(e.push(n.i,t.i,r.i),bs(t),bs(t.next),t=i=r),t=t.next}while(t!==i);return er(t)}function Zp(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rm(a,o)){let l=sd(a,o);a=er(a,a.next),l=er(l,l.next),Ms(a,e,t,n,r,s,0),Ms(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Jp(i,e,t,n){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=nd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(im(c))}r.sort(Kp);for(let s=0;s<r.length;s++)t=Qp(r[s],t);return t}function Kp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Qp(i,e){const t=jp(i,e);if(!t)return e;const n=sd(t,i);return er(n,n.next),er(t,t.next)}function jp(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,a;if(Fr(i,t))return t;do{if(Fr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&id(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const d=Math.abs(r-t.y)/(n-t.x);ys(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&em(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function em(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function tm(i,e,t,n){let r=i;do r.z===0&&(r.z=Pl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,nm(r)}function nm(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Pl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function im(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function id(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function ts(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&id(i,e,t,n,r,s,a,o)}function rm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sm(i,e)&&(ys(i,e)&&ys(e,i)&&am(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||Fr(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fr(i,e){return i.x===e.x&&i.y===e.y}function rd(i,e,t,n){const r=ra(Ut(i,e,t)),s=ra(Ut(i,e,n)),a=ra(Ut(t,n,i)),o=ra(Ut(t,n,e));return!!(r!==s&&a!==o||r===0&&ia(i,t,e)||s===0&&ia(i,n,e)||a===0&&ia(t,i,n)||o===0&&ia(t,e,n))}function ia(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ra(i){return i>0?1:i<0?-1:0}function sm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ys(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function am(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sd(i,e){const t=Ll(i.i,i.x,i.y),n=Ll(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ph(i,e,t,n){const r=Ll(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function bs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ll(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function om(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class lm{static triangulate(e,t,n=2){return Xp(e,t,n)}}class di{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return di.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];mh(e),gh(n,e);let a=e.length;t.forEach(mh);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,gh(n,t[l]);const o=lm.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function mh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ac extends qt{constructor(e=new sc([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new At(r,3)),this.setAttribute("uv",new At(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:cm;let w,x=!1,b,E,A,v;if(p){w=p.getSpacedPoints(h),x=!0,u=!1;const ne=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(h,ne),E=new D,A=new D,v=new D}u||(m=0,f=0,g=0,S=0);const C=o.extractPoints(c);let R=C.shape;const I=C.holes;if(!di.isClockWise(R)){R=R.reverse();for(let ne=0,oe=I.length;ne<oe;ne++){const le=I[ne];di.isClockWise(le)&&(I[ne]=le.reverse())}}function G(ne){const le=10000000000000001e-36;let ce=ne[0];for(let pe=1;pe<=ne.length;pe++){const Ve=pe%ne.length,ze=ne[Ve],qe=ze.x-ce.x,Ze=ze.y-ce.y,P=qe*qe+Ze*Ze,_t=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(ce.x),Math.abs(ce.y)),at=le*_t*_t;if(P<=at){ne.splice(Ve,1),pe--;continue}ce=ze}}G(R),I.forEach(G);const F=I.length,z=R;for(let ne=0;ne<F;ne++){const oe=I[ne];R=R.concat(oe)}function $(ne,oe,le){return oe||ht("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(oe,le)}const q=R.length;function re(ne,oe,le){let ce,pe,Ve;const ze=ne.x-oe.x,qe=ne.y-oe.y,Ze=le.x-ne.x,P=le.y-ne.y,_t=ze*ze+qe*qe,at=ze*P-qe*Ze;if(Math.abs(at)>Number.EPSILON){const T=Math.sqrt(_t),_=Math.sqrt(Ze*Ze+P*P),O=oe.x-qe/T,W=oe.y+ze/T,Z=le.x-P/_,he=le.y+Ze/_,de=((Z-O)*P-(he-W)*Ze)/(ze*P-qe*Ze);ce=O+ze*de-ne.x,pe=W+qe*de-ne.y;const J=ce*ce+pe*pe;if(J<=2)return new ae(ce,pe);Ve=Math.sqrt(J/2)}else{let T=!1;ze>Number.EPSILON?Ze>Number.EPSILON&&(T=!0):ze<-Number.EPSILON?Ze<-Number.EPSILON&&(T=!0):Math.sign(qe)===Math.sign(P)&&(T=!0),T?(ce=-qe,pe=ze,Ve=Math.sqrt(_t)):(ce=ze,pe=qe,Ve=Math.sqrt(_t/2))}return new ae(ce/Ve,pe/Ve)}const Y=[];for(let ne=0,oe=z.length,le=oe-1,ce=ne+1;ne<oe;ne++,le++,ce++)le===oe&&(le=0),ce===oe&&(ce=0),Y[ne]=re(z[ne],z[le],z[ce]);const j=[];let ie,Ue=Y.concat();for(let ne=0,oe=F;ne<oe;ne++){const le=I[ne];ie=[];for(let ce=0,pe=le.length,Ve=pe-1,ze=ce+1;ce<pe;ce++,Ve++,ze++)Ve===pe&&(Ve=0),ze===pe&&(ze=0),ie[ce]=re(le[ce],le[Ve],le[ze]);j.push(ie),Ue=Ue.concat(ie)}let Ae;if(m===0)Ae=di.triangulateShape(z,I);else{const ne=[],oe=[];for(let le=0;le<m;le++){const ce=le/m,pe=f*Math.cos(ce*Math.PI/2),Ve=g*Math.sin(ce*Math.PI/2)+S;for(let ze=0,qe=z.length;ze<qe;ze++){const Ze=$(z[ze],Y[ze],Ve);Me(Ze.x,Ze.y,-pe),ce===0&&ne.push(Ze)}for(let ze=0,qe=F;ze<qe;ze++){const Ze=I[ze];ie=j[ze];const P=[];for(let _t=0,at=Ze.length;_t<at;_t++){const T=$(Ze[_t],ie[_t],Ve);Me(T.x,T.y,-pe),ce===0&&P.push(T)}ce===0&&oe.push(P)}}Ae=di.triangulateShape(ne,oe)}const mt=Ae.length,st=g+S;for(let ne=0;ne<q;ne++){const oe=u?$(R[ne],Ue[ne],st):R[ne];x?(A.copy(b.normals[0]).multiplyScalar(oe.x),E.copy(b.binormals[0]).multiplyScalar(oe.y),v.copy(w[0]).add(A).add(E),Me(v.x,v.y,v.z)):Me(oe.x,oe.y,0)}for(let ne=1;ne<=h;ne++)for(let oe=0;oe<q;oe++){const le=u?$(R[oe],Ue[oe],st):R[oe];x?(A.copy(b.normals[ne]).multiplyScalar(le.x),E.copy(b.binormals[ne]).multiplyScalar(le.y),v.copy(w[ne]).add(A).add(E),Me(v.x,v.y,v.z)):Me(le.x,le.y,d/h*ne)}for(let ne=m-1;ne>=0;ne--){const oe=ne/m,le=f*Math.cos(oe*Math.PI/2),ce=g*Math.sin(oe*Math.PI/2)+S;for(let pe=0,Ve=z.length;pe<Ve;pe++){const ze=$(z[pe],Y[pe],ce);Me(ze.x,ze.y,d+le)}for(let pe=0,Ve=I.length;pe<Ve;pe++){const ze=I[pe];ie=j[pe];for(let qe=0,Ze=ze.length;qe<Ze;qe++){const P=$(ze[qe],ie[qe],ce);x?Me(P.x,P.y+w[h-1].y,w[h-1].x+le):Me(P.x,P.y,d+le)}}}dt(),K();function dt(){const ne=r.length/3;if(u){let oe=0,le=q*oe;for(let ce=0;ce<mt;ce++){const pe=Ae[ce];We(pe[2]+le,pe[1]+le,pe[0]+le)}oe=h+m*2,le=q*oe;for(let ce=0;ce<mt;ce++){const pe=Ae[ce];We(pe[0]+le,pe[1]+le,pe[2]+le)}}else{for(let oe=0;oe<mt;oe++){const le=Ae[oe];We(le[2],le[1],le[0])}for(let oe=0;oe<mt;oe++){const le=Ae[oe];We(le[0]+q*h,le[1]+q*h,le[2]+q*h)}}n.addGroup(ne,r.length/3-ne,0)}function K(){const ne=r.length/3;let oe=0;te(z,oe),oe+=z.length;for(let le=0,ce=I.length;le<ce;le++){const pe=I[le];te(pe,oe),oe+=pe.length}n.addGroup(ne,r.length/3-ne,1)}function te(ne,oe){let le=ne.length;for(;--le>=0;){const ce=le;let pe=le-1;pe<0&&(pe=ne.length-1);for(let Ve=0,ze=h+m*2;Ve<ze;Ve++){const qe=q*Ve,Ze=q*(Ve+1),P=oe+ce+qe,_t=oe+pe+qe,at=oe+pe+Ze,T=oe+ce+Ze;we(P,_t,at,T)}}}function Me(ne,oe,le){l.push(ne),l.push(oe),l.push(le)}function We(ne,oe,le){Xe(ne),Xe(oe),Xe(le);const ce=r.length/3,pe=y.generateTopUV(n,r,ce-3,ce-2,ce-1);St(pe[0]),St(pe[1]),St(pe[2])}function we(ne,oe,le,ce){Xe(ne),Xe(oe),Xe(ce),Xe(oe),Xe(le),Xe(ce);const pe=r.length/3,Ve=y.generateSideWallUV(n,r,pe-6,pe-3,pe-2,pe-1);St(Ve[0]),St(Ve[1]),St(Ve[3]),St(Ve[1]),St(Ve[2]),St(Ve[3])}function Xe(ne){r.push(l[ne*3+0]),r.push(l[ne*3+1]),r.push(l[ne*3+2])}function St(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hm(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Aa[r.type]().fromJSON(r)),new ac(n,e.options)}}const cm={generateTopUV:function(i,e,t,n,r){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new ae(s,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[r*3],f=e[r*3+1],g=e[r*3+2],S=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-d),new ae(u,1-g),new ae(S,1-p)]:[new ae(o,1-l),new ae(h,1-d),new ae(f,1-g),new ae(m,1-p)]}};function hm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class tr extends qt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],S=[],m=[];for(let p=0;p<h;p++){const y=p*u-a;for(let w=0;w<c;w++){const x=w*d-s;g.push(x,-y,0),S.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const w=y+c*p,x=y+c*(p+1),b=y+1+c*(p+1),E=y+1+c*p;f.push(w,x,E),f.push(x,b,E)}this.setIndex(f),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(S,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.width,e.height,e.widthSegments,e.heightSegments)}}class oc extends qt{constructor(e=new sc([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(s,3)),this.setAttribute("uv",new At(a,2));function c(h){const d=r.length/3,u=h.extractPoints(t);let f=u.shape;const g=u.holes;di.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];di.isClockWise(y)===!0&&(g[m]=y.reverse())}const S=di.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=S.length;m<p;m++){const y=S[m],w=y[0]+d,x=y[1]+d,b=y[2]+d;n.push(w,x,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return um(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=t[e.shapes[r]];n.push(a)}return new oc(n,e.curveSegments)}}function um(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class lc extends qt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new D,u=new D,f=[],g=[],S=[],m=[];for(let p=0;p<=n;p++){const y=[],w=p/n,x=a+w*o,b=e*Math.cos(x),E=Math.sqrt(e*e-b*b);let A=0;p===0&&a===0?A=.5/t:p===n&&l===Math.PI&&(A=-.5/t);for(let v=0;v<=t;v++){const C=v/t,R=r+C*s;d.x=-E*Math.cos(R),d.y=b,d.z=E*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),m.push(C+A,1-w),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const w=h[p][y+1],x=h[p][y],b=h[p+1][y],E=h[p+1][y+1];(p!==0||a>0)&&f.push(w,x,E),(p!==n-1||l<Math.PI)&&f.push(x,b,E)}this.setIndex(f),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(S,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class cc extends qt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],h=[],d=[],u=new D,f=new D,g=new D;for(let S=0;S<=n;S++){const m=a+S/n*o;for(let p=0;p<=r;p++){const y=p/r*s;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/r),d.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=r;m++){const p=(r+1)*S+m-1,y=(r+1)*(S-1)+m-1,w=(r+1)*(S-1)+m,x=(r+1)*S+m;l.push(p,y,x),l.push(y,w,x)}this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class hc extends qt{constructor(e=new ed(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,l=new D,c=new ae;let h=new D;const d=[],u=[],f=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new At(d,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(f,2));function S(){for(let w=0;w<t;w++)m(w);m(s===!1?t:0),y(),p()}function m(w){h=e.getPointAt(w/t,h);const x=a.normals[w],b=a.binormals[w];for(let E=0;E<=r;E++){const A=E/r*Math.PI*2,v=Math.sin(A),C=-Math.cos(A);l.x=C*x.x+v*b.x,l.y=C*x.y+v*b.y,l.z=C*x.z+v*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=t;w++)for(let x=1;x<=r;x++){const b=(r+1)*(w-1)+(x-1),E=(r+1)*w+(x-1),A=(r+1)*w+x,v=(r+1)*(w-1)+x;g.push(b,E,v),g.push(E,A,v)}}function y(){for(let w=0;w<=t;w++)for(let x=0;x<=r;x++)c.x=w/t,c.y=x/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new hc(new Aa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Or(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(_h(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(_h(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function ln(i){const e={};for(let t=0;t<i.length;t++){const n=Or(i[t]);for(const r in n)e[r]=n[r]}return e}function _h(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ad(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const fm={clone:Or,merge:ln};var pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends Ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(r.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(r.value);break;case"v3":this.uniforms[n].value=new D().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gm extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Li extends Ps{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sa extends Li{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class _m extends Ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vm extends Ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const To={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(vh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!vh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function vh(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class xm{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Sm=new xm;class uc{constructor(e){this.manager=e!==void 0?e:Sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}uc.DEFAULT_MATERIAL_NAME="__DEFAULT";const vr=new WeakMap;class Mm extends uc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=To.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=vr.get(a);d===void 0&&(d=[],vr.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=vs("img");function l(){h(),t&&t(this);const d=vr.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}vr.delete(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),To.remove(`image:${e}`);const u=vr.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(d)}vr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),To.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class U1 extends uc{constructor(e){super(e)}load(e,t,n,r){const s=new Gt,a=new Mm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class od extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ym extends od{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Co=new Dt,xh=new D,Sh=new D;class bm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;xh.setFromMatrixPosition(e.matrixWorld),t.position.copy(xh),Sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Co.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Co,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Co)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const aa=new D,oa=new Ii,$n=new D;class dc extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(aa,oa,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(aa,oa,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,$n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new D,Mh=new ae,yh=new ae;class Bn extends dc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Mh,yh),t.subVectors(yh,Mh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ls*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ba extends dc{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Em extends bm{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wm extends od{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Em}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const xr=-90,Sr=1;class Tm extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Bn(xr,Sr,e,t);r.layers=this.layers,this.add(r);const s=new Bn(xr,Sr,e,t);s.layers=this.layers,this.add(s);const a=new Bn(xr,Sr,e,t);a.layers=this.layers,this.add(a);const o=new Bn(xr,Sr,e,t);o.layers=this.layers,this.add(o);const l=new Bn(xr,Sr,e,t);l.layers=this.layers,this.add(l);const c=new Bn(xr,Sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Cm extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const bh=new Dt;class Am{constructor(e,t,n=0,r=1/0){this.ray=new Xu(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(e,t=!0,n=[]){return Dl(e,this,n,t),n.sort(Eh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Dl(e[r],this,n,t);return n.sort(Eh),n}}function Eh(i,e){return i.distance-e.distance}function Dl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)Dl(s[a],e,t,!0)}}const Cc=class Cc{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Cc.prototype.isMatrix2=!0;let wh=Cc;function Th(i,e,t,n){const r=Rm(n);switch(t){case Ou:return i*e;case ku:return i*e/r.components*r.byteLength;case Xl:return i*e/r.components*r.byteLength;case ji:return i*e*2/r.components*r.byteLength;case ql:return i*e*2/r.components*r.byteLength;case Bu:return i*e*3/r.components*r.byteLength;case Wn:return i*e*4/r.components*r.byteLength;case Yl:return i*e*4/r.components*r.byteLength;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:case tl:return Math.max(i,16)*Math.max(e,8)/4;case Qo:case el:return Math.max(i,8)*Math.max(e,8)/2;case nl:case il:case sl:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rl:case wa:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yl:case bl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wl:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ta:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rm(i){switch(i){case bn:case Iu:return{byteLength:1,components:1};case ms:case Uu:case _n:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case ii:case Hl:case jn:return{byteLength:4,components:1};case Nu:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vl}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ld(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Pm(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],S=d[f];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++u,d[u]=S)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const S=d[f];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Xm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,tg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ng=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,bg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Pg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,g0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,w0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,T0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,B0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,k0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,z0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,X0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,q0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,J0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Q0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,j0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,n_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,a_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,o_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,h_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:Lm,alphahash_pars_fragment:Dm,alphamap_fragment:Im,alphamap_pars_fragment:Um,alphatest_fragment:Nm,alphatest_pars_fragment:Fm,aomap_fragment:Om,aomap_pars_fragment:Bm,batching_pars_vertex:km,batching_vertex:zm,begin_vertex:Vm,beginnormal_vertex:Hm,bsdfs:Gm,iridescence_fragment:Wm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Zm,color_fragment:Jm,color_pars_fragment:Km,color_pars_vertex:Qm,color_vertex:jm,common:eg,cube_uv_reflection_fragment:tg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:rg,emissivemap_fragment:sg,emissivemap_pars_fragment:ag,colorspace_fragment:og,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:dg,envmap_physical_pars_fragment:bg,envmap_vertex:fg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:_g,gradientmap_pars_fragment:vg,lightmap_pars_fragment:xg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:Mg,lights_pars_begin:yg,lights_toon_fragment:Eg,lights_toon_pars_fragment:wg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Rg,lights_fragment_begin:Pg,lights_fragment_maps:Lg,lights_fragment_end:Dg,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:kg,map_particle_fragment:zg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Wg,morphcolor_vertex:Xg,morphnormal_vertex:qg,morphtarget_pars_vertex:Yg,morphtarget_vertex:$g,normal_fragment_begin:Zg,normal_fragment_maps:Jg,normal_pars_fragment:Kg,normal_pars_vertex:Qg,normal_vertex:jg,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:r0,opaque_fragment:s0,packing:a0,premultiplied_alpha_fragment:o0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:_0,skinning_pars_vertex:v0,skinning_vertex:x0,skinnormal_vertex:S0,specularmap_fragment:M0,specularmap_pars_fragment:y0,tonemapping_fragment:b0,tonemapping_pars_fragment:E0,transmission_fragment:w0,transmission_pars_fragment:T0,uv_pars_fragment:C0,uv_pars_vertex:A0,uv_vertex:R0,worldpos_vertex:P0,background_vert:L0,background_frag:D0,backgroundCube_vert:I0,backgroundCube_frag:U0,cube_vert:N0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distance_vert:k0,distance_frag:z0,equirect_vert:V0,equirect_frag:H0,linedashed_vert:G0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:$0,meshmatcap_vert:Z0,meshmatcap_frag:J0,meshnormal_vert:K0,meshnormal_frag:Q0,meshphong_vert:j0,meshphong_frag:e_,meshphysical_vert:t_,meshphysical_frag:n_,meshtoon_vert:i_,meshtoon_frag:r_,points_vert:s_,points_frag:a_,shadow_vert:o_,shadow_frag:l_,sprite_vert:c_,sprite_frag:h_},Se={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Kn={basic:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:ln([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:ln([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new it(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:ln([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:ln([Se.points,Se.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:ln([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:ln([Se.common,Se.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:ln([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:ln([Se.sprite,Se.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:ln([Se.common,Se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:ln([Se.lights,Se.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Kn.physical={uniforms:ln([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const la={r:0,b:0,g:0},u_=new Dt,cd=new Je;cd.set(-1,0,0,0,1,0,0,0,1);function d_(i,e,t,n,r,s){const a=new it(0);let o=r===!0?0:1,l,c,h=null,d=0,u=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){const x=y.backgroundBlurriness>0;w=e.get(w,x)}return w}function g(y){let w=!1;const x=f(y);x===null?m(a,o):x&&x.isColor&&(m(x,1),w=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(y,w){const x=f(w);x&&(x.isCubeTexture||x.mapping===Oa)?(c===void 0&&(c=new It(new Ls(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Or(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u_.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cd),c.material.toneMapped=lt.getTransfer(x.colorSpace)!==Mt,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new It(new tr(2,2),new cn({name:"BackgroundMaterial",uniforms:Or(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=lt.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(la,ad(i)),t.buffers.color.setClear(la.r,la.g,la.b,w,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:S,dispose:p}}function f_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o(I,k,G,F,z){let $=!1;const q=d(I,F,G,k);s!==q&&(s=q,c(s.object)),$=f(I,F,G,z),$&&g(I,F,G,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,x(I,k,G,F),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,k,G,F){const z=F.wireframe===!0;let $=n[k.id];$===void 0&&($={},n[k.id]=$);const q=I.isInstancedMesh===!0?I.id:0;let re=$[q];re===void 0&&(re={},$[q]=re);let Y=re[G.id];Y===void 0&&(Y={},re[G.id]=Y);let j=Y[z];return j===void 0&&(j=u(l()),Y[z]=j),j}function u(I){const k=[],G=[],F=[];for(let z=0;z<t;z++)k[z]=0,G[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:G,attributeDivisors:F,object:I,attributes:{},index:null}}function f(I,k,G,F){const z=s.attributes,$=k.attributes;let q=0;const re=G.getAttributes();for(const Y in re)if(re[Y].location>=0){const ie=z[Y];let Ue=$[Y];if(Ue===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(Ue=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(Ue=I.instanceColor)),ie===void 0||ie.attribute!==Ue||Ue&&ie.data!==Ue.data)return!0;q++}return s.attributesNum!==q||s.index!==F}function g(I,k,G,F){const z={},$=k.attributes;let q=0;const re=G.getAttributes();for(const Y in re)if(re[Y].location>=0){let ie=$[Y];ie===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor));const Ue={};Ue.attribute=ie,ie&&ie.data&&(Ue.data=ie.data),z[Y]=Ue,q++}s.attributes=z,s.attributesNum=q,s.index=F}function S(){const I=s.newAttributes;for(let k=0,G=I.length;k<G;k++)I[k]=0}function m(I){p(I,0)}function p(I,k){const G=s.newAttributes,F=s.enabledAttributes,z=s.attributeDivisors;G[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),z[I]!==k&&(i.vertexAttribDivisor(I,k),z[I]=k)}function y(){const I=s.newAttributes,k=s.enabledAttributes;for(let G=0,F=k.length;G<F;G++)k[G]!==I[G]&&(i.disableVertexAttribArray(G),k[G]=0)}function w(I,k,G,F,z,$,q){q===!0?i.vertexAttribIPointer(I,k,G,z,$):i.vertexAttribPointer(I,k,G,F,z,$)}function x(I,k,G,F){S();const z=F.attributes,$=G.getAttributes(),q=k.defaultAttributeValues;for(const re in $){const Y=$[re];if(Y.location>=0){let j=z[re];if(j===void 0&&(re==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),re==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){const ie=j.normalized,Ue=j.itemSize,Ae=e.get(j);if(Ae===void 0)continue;const mt=Ae.buffer,st=Ae.type,dt=Ae.bytesPerElement,K=st===i.INT||st===i.UNSIGNED_INT||j.gpuType===Hl;if(j.isInterleavedBufferAttribute){const te=j.data,Me=te.stride,We=j.offset;if(te.isInstancedInterleavedBuffer){for(let we=0;we<Y.locationSize;we++)p(Y.location+we,te.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let we=0;we<Y.locationSize;we++)m(Y.location+we);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let we=0;we<Y.locationSize;we++)w(Y.location+we,Ue/Y.locationSize,st,ie,Me*dt,(We+Ue/Y.locationSize*we)*dt,K)}else{if(j.isInstancedBufferAttribute){for(let te=0;te<Y.locationSize;te++)p(Y.location+te,j.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let te=0;te<Y.locationSize;te++)m(Y.location+te);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let te=0;te<Y.locationSize;te++)w(Y.location+te,Ue/Y.locationSize,st,ie,Ue*dt,Ue/Y.locationSize*te*dt,K)}}else if(q!==void 0){const ie=q[re];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Y.location,ie);break;case 3:i.vertexAttrib3fv(Y.location,ie);break;case 4:i.vertexAttrib4fv(Y.location,ie);break;default:i.vertexAttrib1fv(Y.location,ie)}}}}y()}function b(){C();for(const I in n){const k=n[I];for(const G in k){const F=k[G];for(const z in F){const $=F[z];for(const q in $)h($[q].object),delete $[q];delete F[z]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;const k=n[I.id];for(const G in k){const F=k[G];for(const z in F){const $=F[z];for(const q in $)h($[q].object),delete $[q];delete F[z]}}delete n[I.id]}function A(I){for(const k in n){const G=n[k];for(const F in G){const z=G[F];if(z[I.id]===void 0)continue;const $=z[I.id];for(const q in $)h($[q].object),delete $[q];delete z[I.id]}}}function v(I){for(const k in n){const G=n[k],F=I.isInstancedMesh===!0?I.id:0,z=G[F];if(z!==void 0){for(const $ in z){const q=z[$];for(const re in q)h(q[re].object),delete q[re];delete z[$]}delete G[F],Object.keys(G).length===0&&delete n[k]}}}function C(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:A,initAttributes:S,enableAttribute:m,disableUnusedAttributes:y}}function p_(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function m_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==Wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const v=A===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==bn&&A!==jn&&!v&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:x,maxSamples:b,samples:E}}function g_(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Pi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||r;return r=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:n,w=y*4;let x=p.clippingState||null;l.value=x,x=h(g,u,w,f);for(let b=0;b!==w;++b)x[b]=t[b];p.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const S=d!==null?d.length:0;let m=null;if(S!==0){if(m=l.value,g!==!0||m===null){const p=f+S*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,x=f;w!==S;++w,x+=4)a.copy(d[w]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}const Tr=4,__=6,v_=20,x_=256,Yr=new Ba,Ch=new it;let Ao=null,Ro=0,Po=0,Lo=!1;const S_=new D,zi=new D;class Ah{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=S_}=s;Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ao,Ro,Po),this._renderer.xr.enabled=Lo,e.scissorTest=!1,Mr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:_n,format:Wn,colorSpace:Nr,depthBuffer:!1},r=Rh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rh(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=M_(s)),this._blurMaterial=b_(s,e,t),this._ggxMaterial=y_(s,e,t)}return r}_compileMaterial(e){const t=new It(new qt,e);this._renderer.compile(t,Yr)}_sceneToCubeUV(e,t,n,r,s){const l=new Bn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Ch),d.toneMapping=ni,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new It(new Ls,new qu({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1})));const S=this._backgroundBox,m=S.material;let p=!1;const y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,p=!0):(m.color.copy(Ch),p=!0);for(let w=0;w<6;w++){const x=w%3;x===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[w],s.y,s.z)):x===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[w]));const b=this._cubeSize;Mr(r,x*b,w>2?b:0,b,b),d.setRenderTarget(r),p&&d.render(S,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Qi||e.mapping===Ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Mr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Yr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,S=this._sizeLods[n],m=3*S*(n>g-Tr?n-g+Tr:0),p=4*(this._cubeSize-S);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,Mr(s,m,p,3*S,2*S),r.setRenderTarget(s),r.render(o,Yr),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,Mr(e,m,p,3*S,2*S),r.setRenderTarget(e),r.render(o,Yr)}_blur(e,t,n,r){const s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,n,a),this._blurPass(s,e,n,n,a)}_blurPass(e,t,n,r,s){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-n;const h=this._sizeLods[r],d=3*h*(r>this._lodMax-Tr?r-this._lodMax+Tr:0),u=4*(this._cubeSize-h);Mr(t,d,u,3*h,2*h),a.setRenderTarget(t),a.render(l,Yr)}}function M_(i){const e=[],t=[];let n=i;const r=i-Tr+1+__;for(let s=0;s<r;s++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),S=new Float32Array(f*u*d);for(let p=0;p<d;p++){const y=p%3*2/3-1,w=p>2?0:-1,x=[y,w,0,y+2/3,w,0,y+2/3,w+1,0,y,w,0,y+2/3,w+1,0,y,w+1,0];g.set(x,f*u*p);for(let b=0;b<u;b++){const E=h[b*2]*2-1,A=h[b*2+1]*2-1;p===0?zi.set(1,A,E):p===1?zi.set(-E,1,-A):p===2?zi.set(-E,A,1):p===3?zi.set(-1,A,-E):p===4?zi.set(-E,-1,A):zi.set(E,A,-1),zi.toArray(S,(p*u+b)*f)}}const m=new qt;m.setAttribute("position",new Jt(g,f)),m.setAttribute("outputDirection",new Jt(S,f)),t.push(new It(m,null)),n>Tr&&n--}return{lodMeshes:t,sizeLods:e}}function Rh(i,e,t){const n=new sn(i,e,t);return n.texture.mapping=Oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function y_(i,e,t){return new cn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:x_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ka(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function b_(i,e,t){return new cn({name:"SphericalGaussianBlur",defines:{SAMPLES:v_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ka(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Ph(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Lh(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function ka(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class hd extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new $u(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ls(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:Or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:ti});s.uniforms.tEquirect.value=t;const a=new It(r,s),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Ht),new Tm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}function E_(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){const f=u.mapping;if(f===ma||f===ja)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const S=new hd(g.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const f=u.mapping,g=f===ma||f===ja,S=f===Qi||f===Ur;if(g||S){let m=t.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ah(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const y=u.image;return g&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new Ah(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===ma?u.mapping=Qi:f===ja&&(u.mapping=Ur),u}function l(u){let f=0;const g=6;for(let S=0;S<g;S++)u[S]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function w_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Pr("WebGLRenderer: "+n+" extension not supported."),r}}}function T_(i,e,t,n){const r={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let S=0;if(g===void 0)return;if(f!==null){const y=f.array;S=f.version;for(let w=0,x=y.length;w<x;w+=3){const b=y[w+0],E=y[w+1],A=y[w+2];u.push(b,E,E,A,A,b)}}else{const y=g.array;S=g.version;for(let w=0,x=y.length/3-1;w<x;w+=3){const b=w+0,E=w+1,A=w+2;u.push(b,E,E,A,A,b)}}const m=new(g.count>=65535?Wu:Gu)(u,1);m.version=S;const p=s.get(d);p&&e.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function C_(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,s,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,s,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,f);let S=0;for(let m=0;m<f;m++)S+=u[m];t.update(S,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function A_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function R_(i,e,t){const n=new WeakMap,r=new Lt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let C=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let w=0;f===!0&&(w=1),g===!0&&(w=2),S===!0&&(w=3);let x=o.attributes.position.count*w,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const E=new Float32Array(x*b*4*d),A=new Vu(E,x,b,d);A.type=jn,A.needsUpdate=!0;const v=w*4;for(let R=0;R<d;R++){const I=m[R],k=p[R],G=y[R],F=x*b*4*R;for(let z=0;z<I.count;z++){const $=z*v;f===!0&&(r.fromBufferAttribute(I,z),E[F+$+0]=r.x,E[F+$+1]=r.y,E[F+$+2]=r.z,E[F+$+3]=0),g===!0&&(r.fromBufferAttribute(k,z),E[F+$+4]=r.x,E[F+$+5]=r.y,E[F+$+6]=r.z,E[F+$+7]=0),S===!0&&(r.fromBufferAttribute(G,z),E[F+$+8]=r.x,E[F+$+9]=r.y,E[F+$+10]=r.z,E[F+$+11]=G.itemSize===4?r.w:1)}}u={count:d,texture:A,size:new ae(x,b)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function P_(i,e,t,n,r){let s=new WeakMap;function a(c){const h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const L_={[wu]:"LINEAR_TONE_MAPPING",[Tu]:"REINHARD_TONE_MAPPING",[Cu]:"CINEON_TONE_MAPPING",[Au]:"ACES_FILMIC_TONE_MAPPING",[Pu]:"AGX_TONE_MAPPING",[Lu]:"NEUTRAL_TONE_MAPPING",[Ru]:"CUSTOM_TONE_MAPPING"};function D_(i,e,t,n,r,s){const a=new sn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new qt;c.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new At([0,2,0,0,2,0],2));const h=new gm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new It(c,h),u=new Ba(-1,1,1,-1,0,1);let f=null,g=null,S=!1,m,p=null,y=[],w=!1;this.setSize=function(x,b){a.setSize(x,b),o!==null&&o.setSize(x,b),l!==null&&l.setSize(x,b);for(let E=0;E<y.length;E++){const A=y[E];A.setSize&&A.setSize(x,b)}},this.setEffects=function(x){y=x,w=y.length>0&&y[0].isRenderPass===!0;const b=a.width,E=a.height;y.length>0&&o===null&&(o=new sn(b,E,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new sn(b,E,{type:_n,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<y.length;A++){const v=y[A];v.setSize&&v.setSize(b,E)}},this.begin=function(x,b){if(S||x.toneMapping===ni&&y.length===0)return!1;if(p=b,b!==null){const E=b.width,A=b.height;(a.width!==E||a.height!==A)&&this.setSize(E,A)}return w===!1&&x.setRenderTarget(a),m=x.toneMapping,x.toneMapping=ni,!0},this.hasRenderPass=function(){return w},this.end=function(x,b){x.toneMapping=m,S=!0;let E=a,A=o;for(let v=0;v<y.length;v++){const C=y[v];C.enabled!==!1&&(C.render(x,A,E,b),C.needsSwap!==!1&&(E=A,A=A===o?l:o))}if(f!==x.outputColorSpace||g!==x.toneMapping){f=x.outputColorSpace,g=x.toneMapping,h.defines={},lt.getTransfer(f)===Mt&&(h.defines.SRGB_TRANSFER="");const v=L_[g];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(p),x.render(d,u),p=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const ud=new Gt,Il=new Ss(1,1),dd=new Vu,fd=new vp,pd=new $u,Dh=[],Ih=[],Uh=new Float32Array(16),Nh=new Float32Array(9),Fh=new Float32Array(4);function zr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Dh[r];if(s===void 0&&(s=new Float32Array(r),Dh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function za(i,e){let t=Ih[e];t===void 0&&(t=new Int32Array(e),Ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function N_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function F_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function O_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Fh.set(n),i.uniformMatrix2fv(this.addr,!1,Fh),Xt(t,n)}}function B_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Nh.set(n),i.uniformMatrix3fv(this.addr,!1,Nh),Xt(t,n)}}function k_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Uh.set(n),i.uniformMatrix4fv(this.addr,!1,Uh),Xt(t,n)}}function z_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function H_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function G_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function W_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function q_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Y_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function $_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Il.compareFunction=t.isReversedDepthBuffer()?Zl:$l,s=Il):s=ud,t.setTexture2D(e||s,r)}function Z_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||fd,r)}function J_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||pd,r)}function K_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||dd,r)}function Q_(i){switch(i){case 5126:return I_;case 35664:return U_;case 35665:return N_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return k_;case 5124:case 35670:return z_;case 35667:case 35671:return V_;case 35668:case 35672:return H_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return K_}}function j_(i,e){i.uniform1fv(this.addr,e)}function ev(i,e){const t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function tv(i,e){const t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function nv(i,e){const t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function iv(i,e){const t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rv(i,e){const t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sv(i,e){const t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function av(i,e){i.uniform1iv(this.addr,e)}function ov(i,e){i.uniform2iv(this.addr,e)}function lv(i,e){i.uniform3iv(this.addr,e)}function cv(i,e){i.uniform4iv(this.addr,e)}function hv(i,e){i.uniform1uiv(this.addr,e)}function uv(i,e){i.uniform2uiv(this.addr,e)}function dv(i,e){i.uniform3uiv(this.addr,e)}function fv(i,e){i.uniform4uiv(this.addr,e)}function pv(i,e,t){const n=this.cache,r=e.length,s=za(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Il:a=ud;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function mv(i,e,t){const n=this.cache,r=e.length,s=za(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||fd,s[a])}function gv(i,e,t){const n=this.cache,r=e.length,s=za(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||pd,s[a])}function _v(i,e,t){const n=this.cache,r=e.length,s=za(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||dd,s[a])}function vv(i){switch(i){case 5126:return j_;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return rv;case 35676:return sv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return hv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return _v}}class xv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q_(t.type)}}class Sv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vv(t.type)}}class Mv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function Oh(i,e){i.seq.push(e),i.map[e.id]=e}function yv(i,e,t){const n=i.name,r=n.length;for(Do.lastIndex=0;;){const s=Do.exec(n),a=Do.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Oh(t,c===void 0?new xv(o,i,e):new Sv(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Mv(o),Oh(t,d)),t=d}}}class Sa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);yv(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Bh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const bv=37297;let Ev=0;function wv(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const kh=new Je;function Tv(i){lt._getMatrix(kh,lt.workingColorSpace,i);const e=`mat3( ${kh.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Ca:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+wv(i.getShaderSource(e),o)}else return s}function Cv(i,e){const t=Tv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Av={[wu]:"Linear",[Tu]:"Reinhard",[Cu]:"Cineon",[Au]:"ACESFilmic",[Pu]:"AgX",[Lu]:"Neutral",[Ru]:"Custom"};function Rv(i,e){const t=Av[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ca=new D;function Pv(){lt.getLuminanceCoefficients(ca);const i=ca.x.toFixed(4),e=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function Dv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Iv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ns(i){return i!==""}function Vh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(Uv,Fv)}const Nv=new Map;function Fv(i,e){let t=et[e];if(t===void 0){const n=Nv.get(e);if(n!==void 0)t=et[n],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ul(t)}const Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(Ov,Bv)}function Bv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const kv={[pa]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function zv(i){return kv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Vv={[Qi]:"ENVMAP_TYPE_CUBE",[Ur]:"ENVMAP_TYPE_CUBE",[Oa]:"ENVMAP_TYPE_CUBE_UV"};function Hv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Vv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Gv={[Ur]:"ENVMAP_MODE_REFRACTION"};function Wv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Xv={[Eu]:"ENVMAP_BLENDING_MULTIPLY",[Uf]:"ENVMAP_BLENDING_MIX",[Nf]:"ENVMAP_BLENDING_ADD"};function qv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xv[i.combine]||"ENVMAP_BLENDING_NONE"}function Yv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $v(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=zv(t),c=Hv(t),h=Wv(t),d=qv(t),u=Yv(t),f=Lv(t),g=Dv(s),S=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ns).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ns).join(`
`),p.length>0&&(p+=`
`)):(m=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),p=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?et.tonemapping_pars_fragment:"",t.toneMapping!==ni?Rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Cv("linearToOutputTexel",t.outputColorSpace),Pv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ns).join(`
`)),a=Ul(a),a=Vh(a,t),a=Hh(a,t),o=Ul(o),o=Vh(o,t),o=Hh(o,t),a=Gh(a),o=Gh(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=y+m+a,x=y+p+o,b=Bh(r,r.VERTEX_SHADER,w),E=Bh(r,r.FRAGMENT_SHADER,x);r.attachShader(S,b),r.attachShader(S,E),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function A(I){if(i.debug.checkShaderErrors){const k=r.getProgramInfoLog(S)||"",G=r.getShaderInfoLog(b)||"",F=r.getShaderInfoLog(E)||"",z=k.trim(),$=G.trim(),q=F.trim();let re=!0,Y=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,S,b,E);else{const j=zh(r,b,"vertex"),ie=zh(r,E,"fragment");ht("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+j+`
`+ie)}else z!==""?Ye("WebGLProgram: Program Info Log:",z):($===""||q==="")&&(Y=!1);Y&&(I.diagnostics={runnable:re,programLog:z,vertexShader:{log:$,prefix:m},fragmentShader:{log:q,prefix:p}})}r.deleteShader(b),r.deleteShader(E),v=new Sa(r,S),C=Iv(r,S)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(S,bv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ev++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=b,this.fragmentShader=E,this}let Zv=0;class Jv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Kv(e),t.set(e,n)),n}}class Kv{constructor(e){this.id=Zv++,this.code=e,this.usedTimes=0}}function Qv(i){return i===ji||i===wa||i===Ta}function jv(i,e,t,n,r,s){const a=new jl,o=new Jv,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function S(v,C,R,I,k,G){const F=I.fog,z=k.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,re=e.get(v.envMap||$,q),Y=re&&re.mapping===Oa?re.image.height:null,j=f[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const ie=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ue=ie!==void 0?ie.length:0;let Ae=0;z.morphAttributes.position!==void 0&&(Ae=1),z.morphAttributes.normal!==void 0&&(Ae=2),z.morphAttributes.color!==void 0&&(Ae=3);let mt,st,dt,K;if(j){const wt=Kn[j];mt=wt.vertexShader,st=wt.fragmentShader}else{mt=v.vertexShader,st=v.fragmentShader;const wt=o.getVertexShaderStage(v),vt=o.getFragmentShaderStage(v);o.update(v,wt,vt),dt=wt.id,K=vt.id}const te=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),We=k.isInstancedMesh===!0,we=k.isBatchedMesh===!0,Xe=!!v.map,St=!!v.matcap,ne=!!re,oe=!!v.aoMap,le=!!v.lightMap,ce=!!v.bumpMap&&v.wireframe===!1,pe=!!v.normalMap,Ve=!!v.displacementMap,ze=!!v.emissiveMap,qe=!!v.metalnessMap,Ze=!!v.roughnessMap,P=v.anisotropy>0,_t=v.clearcoat>0,at=v.dispersion>0,T=v.retroreflectivity>0,_=v.iridescence>0,O=v.sheen>0,W=v.transmission>0,Z=P&&!!v.anisotropyMap,he=_t&&!!v.clearcoatMap,de=_t&&!!v.clearcoatNormalMap,J=_t&&!!v.clearcoatRoughnessMap,ee=_&&!!v.iridescenceMap,me=_&&!!v.iridescenceThicknessMap,Ne=O&&!!v.sheenColorMap,xe=O&&!!v.sheenRoughnessMap,ge=!!v.specularMap,Fe=!!v.specularColorMap,He=!!v.specularIntensityMap,Qe=W&&!!v.transmissionMap,U=W&&!!v.thicknessMap,_e=!!v.gradientMap,Q=!!v.alphaMap,ve=v.alphaTest>0,Ee=!!v.alphaHash,se=!!v.extensions;let Oe=ni;v.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Oe=i.toneMapping);const Le={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:mt,fragmentShader:st,defines:v.defines,customVertexShaderID:dt,customFragmentShaderID:K,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:we,batchingColor:we&&k._colorsTexture!==null,instancing:We,instancingColor:We&&k.instanceColor!==null,instancingMorph:We&&k.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Xe,matcap:St,envMap:ne,envMapMode:ne&&re.mapping,envMapCubeUVHeight:Y,aoMap:oe,lightMap:le,bumpMap:ce,normalMap:pe,displacementMap:Ve,emissiveMap:ze,normalMapObjectSpace:pe&&v.normalMapType===Bf,normalMapTangentSpace:pe&&v.normalMapType===Al,packedNormalMap:pe&&v.normalMapType===Al&&Qv(v.normalMap.format),metalnessMap:qe,roughnessMap:Ze,anisotropy:P,anisotropyMap:Z,clearcoat:_t,clearcoatMap:he,clearcoatNormalMap:de,clearcoatRoughnessMap:J,dispersion:at,retroreflection:T,iridescence:_,iridescenceMap:ee,iridescenceThicknessMap:me,sheen:O,sheenColorMap:Ne,sheenRoughnessMap:xe,specularMap:ge,specularColorMap:Fe,specularIntensityMap:He,transmission:W,transmissionMap:Qe,thicknessMap:U,gradientMap:_e,opaque:v.transparent===!1&&v.blending===os&&v.alphaToCoverage===!1,alphaMap:Q,alphaTest:ve,alphaHash:Ee,combine:v.combine,mapUv:Xe&&g(v.map.channel),aoMapUv:oe&&g(v.aoMap.channel),lightMapUv:le&&g(v.lightMap.channel),bumpMapUv:ce&&g(v.bumpMap.channel),normalMapUv:pe&&g(v.normalMap.channel),displacementMapUv:Ve&&g(v.displacementMap.channel),emissiveMapUv:ze&&g(v.emissiveMap.channel),metalnessMapUv:qe&&g(v.metalnessMap.channel),roughnessMapUv:Ze&&g(v.roughnessMap.channel),anisotropyMapUv:Z&&g(v.anisotropyMap.channel),clearcoatMapUv:he&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:xe&&g(v.sheenRoughnessMap.channel),specularMapUv:ge&&g(v.specularMap.channel),specularColorMapUv:Fe&&g(v.specularColorMap.channel),specularIntensityMapUv:He&&g(v.specularIntensityMap.channel),transmissionMapUv:Qe&&g(v.transmissionMap.channel),thicknessMapUv:U&&g(v.thicknessMap.channel),alphaMapUv:Q&&g(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pe||P),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!z.attributes.uv&&(Xe||Q),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&pe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Ae,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Xe&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:ze&&v.emissiveMap.isVideoTexture===!0&&lt.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Qn,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:se&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&v.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function m(v){const C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)C.push(R),C.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(C,v),y(C,v),C.push(i.outputColorSpace)),C.push(v.customProgramCacheKey),C.join()}function p(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapCubeUVHeight),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.morphAttributeCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbes),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function y(v,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function w(v){const C=f[v.type];let R;if(C){const I=Kn[C];R=fm.clone(I.uniforms)}else R=v.uniforms;return R}function x(v,C){let R=h.get(C);return R!==void 0?++R.usedTimes:(R=new $v(i,C,v,r),c.push(R),h.set(C,R)),R}function b(v){if(--v.usedTimes===0){const C=c.indexOf(v);c[C]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function A(){o.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:w,acquireProgram:x,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:A}}function ex(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function tx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qh(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,S,m,p){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:p},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=S,y.renderOrder=u.renderOrder,y.z=m,y.group=p),e++,y}function l(u,f,g,S,m,p,y){y.reversedDepth===!0&&(m=-m);const w=o(u,f,g,S,m,p);g.transmission>0?n.push(w):g.transparent===!0?r.push(w):t.push(w)}function c(u,f,g,S,m,p){const y=o(u,f,g,S,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?r.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||tx),n.length>1&&n.sort(f||Xh),r.length>1&&r.sort(f||Xh)}function d(){for(let u=e,f=i.length;u<f;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function nx(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new qh,i.set(n,[a])):r>=s.length?(a=new qh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ix(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new it};break;case"SpotLight":t={position:new D,direction:new D,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function rx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let sx=0;function ax(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ox(i){const e=new ix,t=rx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const r=new D,s=new Dt,a=new Dt;function o(c){let h=0,d=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,g=0,S=0,m=0,p=0,y=0,w=0,x=0,b=0,E=0,A=0,v=0,C=0,R=0;c.sort(ax);for(let k=0,G=c.length;k<G;k++){const F=c[k],z=F.color,$=F.intensity,q=F.distance;let re=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ji?re=F.shadow.map.texture:re=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=z.r*$,d+=z.g*$,u+=z.b*$;else if(F.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(F.sh.coefficients[Y],$);R++}else if(F.isSunLight){const Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const j=F.shadow,ie=t.get(F);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=ie,n.sunShadowMap[g]=re;const Ue=j.getViewportCount();for(let Ae=0;Ae<Ue;Ae++)n.sunShadowMatrix[S+Ae]=j.getMatrix(Ae),n.sunShadowCascade[S+Ae]=j._cascadeData[Ae];S+=Ue,g++}n.sun[f]=Y,f++}else if(F.isDirectionalLight){const Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const j=F.shadow,ie=t.get(F);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=F.shadow.matrix,b++}n.directional[m]=Y,m++}else if(F.isSpotLight){const Y=e.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(z).multiplyScalar($),Y.distance=q,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,n.spot[y]=Y;const j=F.shadow;if(F.map&&(n.spotLightMap[v]=F.map,v++,j.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[y]=j.matrix,F.castShadow){const ie=t.get(F);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,n.spotShadow[y]=ie,n.spotShadowMap[y]=re,A++}y++}else if(F.isRectAreaLight){const Y=e.get(F);Y.color.copy(z).multiplyScalar($),Y.halfWidth.set(F.width*.5,0,0),Y.halfHeight.set(0,F.height*.5,0),n.rectArea[w]=Y,w++}else if(F.isPointLight){const Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){const j=F.shadow,ie=t.get(F);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,n.pointShadow[p]=ie,n.pointShadowMap[p]=re,n.pointShadowMatrix[p]=F.shadow.matrix,E++}n.point[p]=Y,p++}else if(F.isHemisphereLight){const Y=e.get(F);Y.skyColor.copy(F.color).multiplyScalar($),Y.groundColor.copy(F.groundColor).multiplyScalar($),n.hemi[x]=Y,x++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==y||I.rectAreaLength!==w||I.hemiLength!==x||I.numSunShadows!==g||I.numDirectionalShadows!==b||I.numPointShadows!==E||I.numSpotShadows!==A||I.numSpotMaps!==v||I.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=p,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=y,I.rectAreaLength=w,I.hemiLength=x,I.numSunShadows=g,I.numDirectionalShadows=b,I.numPointShadows=E,I.numSpotShadows=A,I.numSpotMaps=v,I.numLightProbes=R,n.version=sx++)}function l(c,h){let d=0,u=0,f=0,g=0,S=0,m=0;const p=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){const x=c[y];if(x.isSunLight){const b=n.sun[d];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(p),d++}else if(x.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),u++}else if(x.isSpotLight){const b=n.spot[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),g++}else if(x.isRectAreaLight){const b=n.rectArea[S];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),a.identity(),s.copy(x.matrixWorld),s.premultiply(p),a.extractRotation(s),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),S++}else if(x.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Yh(i){const e=new ox(i),t=[],n=[],r=[];function s(u){d.camera=u,t.length=0,n.length=0,r.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){r.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function lx(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Yh(i),e.set(r,[o])):s>=a.length?(o=new Yh(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ux=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],dx=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],$h=new Dt,$r=new D,Io=new D;function fx(i,e,t){let n=new tc;const r=new ae,s=new ae,a=new Lt,o=new _m,l=new vm,c={},h=t.maxTextureSize,d={[Ki]:gn,[gn]:Ki,[Qn]:Qn},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:cx,fragmentShader:hx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new qt;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new It(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pa;let p=this.type;this.render=function(E,A,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Mu&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pa);const C=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ti),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=p!==this.type;G&&A.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(z=>z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,z=E.length;F<z;F++){const $=E[F],q=$.shadow;if(q===void 0){Ye("WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const re=q.getFrameExtents();r.multiply(re),s.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/re.x),r.x=s.x*re.x,q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/re.y),r.y=s.y*re.y,q.mapSize.y=s.y));const Y=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||G===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===jr){if($.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new sn(r.x,r.y,{format:ji,type:_n,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),q.map.texture.name=$.name+".shadowMap",q.map.depthTexture=new Ss(r.x,r.y,jn),q.map.depthTexture.name=$.name+".shadowMapDepth",q.map.depthTexture.format=_i,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ot,q.map.depthTexture.magFilter=Ot}else $.isPointLight?(q.map=new hd(r.x),q.map.depthTexture=new Up(r.x,ii)):(q.map=new sn(r.x,r.y),q.map.depthTexture=new Ss(r.x,r.y,ii)),q.map.depthTexture.name=$.name+".shadowMap",q.map.depthTexture.format=_i,this.type===pa?(q.map.depthTexture.compareFunction=Y?Zl:$l,q.map.depthTexture.minFilter=Ht,q.map.depthTexture.magFilter=Ht):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ot,q.map.depthTexture.magFilter=Ot);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);const j=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();$.isPointLight!==!0&&q.updateMatrices($,v);for(let ie=0;ie<j;ie++){const Ue=q.getCamera(ie);if($.isPointLight){const Ae=q.camera,mt=q.matrix,st=$.distance||Ae.far;st!==Ae.far&&(Ae.far=st,Ae.updateProjectionMatrix()),$r.setFromMatrixPosition($.matrixWorld),Ae.position.copy($r),Io.copy(Ae.position),Io.add(ux[ie]),Ae.up.copy(dx[ie]),Ae.lookAt(Io),Ae.updateMatrixWorld(),mt.makeTranslation(-$r.x,-$r.y,-$r.z),$h.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),q._frustum.setFromProjectionMatrix($h,Ae.coordinateSystem,Ae.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(q.map),i.clear());const Ae=q.getViewport(ie);a.set(s.x*Ae.x,s.y*Ae.y,s.x*Ae.z,s.y*Ae.w),k.viewport(a)}n=q.getFrustum(ie),x(A,v,Ue,$,this.type)}q.isPointLightShadow!==!0&&this.type===jr&&y(q,v),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,I)};function y(E,A){const v=e.update(S);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new sn(r.x,r.y,{format:ji,type:_n}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,v,u,S,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,v,f,S,null)}function w(E,A,v,C){let R=null;const I=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)R=I;else if(R=v.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const k=R.uuid,G=A.uuid;let F=c[k];F===void 0&&(F={},c[k]=F);let z=F[G];z===void 0&&(z=R.clone(),F[G]=z,A.addEventListener("dispose",b)),R=z}if(R.visible=A.visible,R.wireframe=A.wireframe,C===jr?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:d[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const k=i.properties.get(R);k.light=v}return R}function x(E,A,v,C,R){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===jr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);const G=e.update(E),F=E.material;if(Array.isArray(F)){const z=G.groups;for(let $=0,q=z.length;$<q;$++){const re=z[$],Y=F[re.materialIndex];if(Y&&Y.visible){const j=w(E,Y,C,R);E.onBeforeShadow(i,E,A,v,G,j,re),i.renderBufferDirect(v,null,G,j,E,re),E.onAfterShadow(i,E,A,v,G,j,re)}}}else if(F.visible){const z=w(E,F,C,R);E.onBeforeShadow(i,E,A,v,G,z,null),i.renderBufferDirect(v,null,G,z,E,null),E.onAfterShadow(i,E,A,v,G,z,null)}}const k=E.children;for(let G=0,F=k.length;G<F;G++)x(k[G],A,v,C,R)}function b(E){E.target.removeEventListener("dispose",b);for(const v in c){const C=c[v],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function px(i,e){function t(){let U=!1;const _e=new Lt;let Q=null;const ve=new Lt(0,0,0,0);return{setMask:function(Ee){Q!==Ee&&!U&&(i.colorMask(Ee,Ee,Ee,Ee),Q=Ee)},setLocked:function(Ee){U=Ee},setClear:function(Ee,se,Oe,Le,wt){wt===!0&&(Ee*=Le,se*=Le,Oe*=Le),_e.set(Ee,se,Oe,Le),ve.equals(_e)===!1&&(i.clearColor(Ee,se,Oe,Le),ve.copy(_e))},reset:function(){U=!1,Q=null,ve.set(-1,0,0,0)}}}function n(){let U=!1,_e=!1,Q=null,ve=null,Ee=null;return{setReversed:function(se){if(_e!==se){const Oe=e.get("EXT_clip_control");se?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),_e=se;const Le=Ee;Ee=null,this.setClear(Le)}},getReversed:function(){return _e},setTest:function(se){se?te(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(se){Q!==se&&!U&&(i.depthMask(se),Q=se)},setFunc:function(se){if(_e&&(se=Jf[se]),ve!==se){switch(se){case Wo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=se}},setLocked:function(se){U=se},setClear:function(se){Ee!==se&&(Ee=se,_e&&(se=1-se),i.clearDepth(se))},reset:function(){U=!1,Q=null,ve=null,Ee=null,_e=!1}}}function r(){let U=!1,_e=null,Q=null,ve=null,Ee=null,se=null,Oe=null,Le=null,wt=null;return{setTest:function(vt){U||(vt?te(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(vt){_e!==vt&&!U&&(i.stencilMask(vt),_e=vt)},setFunc:function(vt,Dn,qn){(Q!==vt||ve!==Dn||Ee!==qn)&&(i.stencilFunc(vt,Dn,qn),Q=vt,ve=Dn,Ee=qn)},setOp:function(vt,Dn,qn){(se!==vt||Oe!==Dn||Le!==qn)&&(i.stencilOp(vt,Dn,qn),se=vt,Oe=Dn,Le=qn)},setLocked:function(vt){U=vt},setClear:function(vt){wt!==vt&&(i.clearStencil(vt),wt=vt)},reset:function(){U=!1,_e=null,Q=null,ve=null,Ee=null,se=null,Oe=null,Le=null,wt=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},d={},u={},f=new WeakMap,g=[],S=null,m=!1,p=null,y=null,w=null,x=null,b=null,E=null,A=null,v=new it(0,0,0),C=0,R=!1,I=null,k=null,G=null,F=null,z=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,re=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=re>=2);let j=null,ie={};const Ue=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),mt=new Lt().fromArray(Ue),st=new Lt().fromArray(Ae);function dt(U,_e,Q,ve){const Ee=new Uint8Array(4),se=i.createTexture();i.bindTexture(U,se),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Q;Oe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(_e+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return se}const K={};K[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(ps),ce(!1),pe(Hc),te(i.CULL_FACE),oe(ti);function te(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Me(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function We(U,_e){return u[U]!==_e?(i.bindFramebuffer(U,_e),u[U]=_e,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function we(U,_e){let Q=g,ve=!1;if(U){Q=f.get(_e),Q===void 0&&(Q=[],f.set(_e,Q));const Ee=U.textures;if(Q.length!==Ee.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Oe=Ee.length;se<Oe;se++)Q[se]=i.COLOR_ATTACHMENT0+se;Q.length=Ee.length,ve=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ve=!0);ve&&i.drawBuffers(Q)}function Xe(U){return S!==U?(i.useProgram(U),S=U,!0):!1}const St={[br]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[vf]:i.FUNC_REVERSE_SUBTRACT};St[xf]=i.MIN,St[Sf]=i.MAX;const ne={[Mf]:i.ZERO,[yf]:i.ONE,[bf]:i.SRC_COLOR,[yu]:i.SRC_ALPHA,[Rf]:i.SRC_ALPHA_SATURATE,[Cf]:i.DST_COLOR,[wf]:i.DST_ALPHA,[Ef]:i.ONE_MINUS_SRC_COLOR,[bu]:i.ONE_MINUS_SRC_ALPHA,[Af]:i.ONE_MINUS_DST_COLOR,[Tf]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[If]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(U,_e,Q,ve,Ee,se,Oe,Le,wt,vt){if(U===ti){m===!0&&(Me(i.BLEND),m=!1);return}if(m===!1&&(te(i.BLEND),m=!0),U!==gf){if(U!==p||vt!==R){if((y!==br||b!==br)&&(i.blendEquation(i.FUNC_ADD),y=br,b=br),vt)switch(U){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",U);break}else switch(U){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wc:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",U);break}w=null,x=null,E=null,A=null,v.set(0,0,0),C=0,p=U,R=vt}return}Ee=Ee||_e,se=se||Q,Oe=Oe||ve,(_e!==y||Ee!==b)&&(i.blendEquationSeparate(St[_e],St[Ee]),y=_e,b=Ee),(Q!==w||ve!==x||se!==E||Oe!==A)&&(i.blendFuncSeparate(ne[Q],ne[ve],ne[se],ne[Oe]),w=Q,x=ve,E=se,A=Oe),(Le.equals(v)===!1||wt!==C)&&(i.blendColor(Le.r,Le.g,Le.b,wt),v.copy(Le),C=wt),p=U,R=!1}function le(U,_e){U.side===Qn?Me(i.CULL_FACE):te(i.CULL_FACE);let Q=U.side===gn;_e&&(Q=!Q),ce(Q),U.blending===os&&U.transparent===!1?oe(ti):oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const ve=U.stencilWrite;o.setTest(ve),ve&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ze(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function pe(U){U!==pf?(te(i.CULL_FACE),U!==k&&(U===Hc?i.cullFace(i.BACK):U===mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),k=U}function Ve(U){U!==G&&(q&&i.lineWidth(U),G=U)}function ze(U,_e,Q){U?(te(i.POLYGON_OFFSET_FILL),(F!==_e||z!==Q)&&(F=_e,z=Q,a.getReversed()&&(_e=-_e),i.polygonOffset(_e,Q))):Me(i.POLYGON_OFFSET_FILL)}function qe(U){U?te(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function Ze(U){U===void 0&&(U=i.TEXTURE0+$-1),j!==U&&(i.activeTexture(U),j=U)}function P(U,_e,Q){Q===void 0&&(j===null?Q=i.TEXTURE0+$-1:Q=j);let ve=ie[Q];ve===void 0&&(ve={type:void 0,texture:void 0},ie[Q]=ve),(ve.type!==U||ve.texture!==_e)&&(j!==Q&&(i.activeTexture(Q),j=Q),i.bindTexture(U,_e||K[U]),ve.type=U,ve.texture=_e)}function _t(){const U=ie[j];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function T(){try{i.compressedTexImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function _(){try{i.texSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function O(){try{i.texSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function Z(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function he(){try{i.texStorage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function de(){try{i.texStorage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function J(){try{i.texImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function ee(){try{i.texImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function me(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function Ne(U,_e){d[U]!==_e&&(i.pixelStorei(U,_e),d[U]=_e)}function xe(U){mt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),mt.copy(U))}function ge(U){st.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),st.copy(U))}function Fe(U,_e){let Q=c.get(_e);Q===void 0&&(Q=new WeakMap,c.set(_e,Q));let ve=Q.get(U);ve===void 0&&(ve=i.getUniformBlockIndex(_e,U.name),Q.set(U,ve))}function He(U,_e){const ve=c.get(_e).get(U);l.get(_e)!==ve&&(i.uniformBlockBinding(_e,ve,U.__bindingPointIndex),l.set(_e,ve))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ie={},u={},f=new WeakMap,g=[],S=null,m=!1,p=null,y=null,w=null,x=null,b=null,E=null,A=null,v=new it(0,0,0),C=0,R=!1,I=null,k=null,G=null,F=null,z=null,mt.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:te,disable:Me,bindFramebuffer:We,drawBuffers:we,useProgram:Xe,setBlending:oe,setMaterial:le,setFlipSided:ce,setCullFace:pe,setLineWidth:Ve,setPolygonOffset:ze,setScissorTest:qe,activeTexture:Ze,bindTexture:P,unbindTexture:_t,compressedTexImage2D:at,compressedTexImage3D:T,texImage2D:J,texImage3D:ee,pixelStorei:Ne,getParameter:me,updateUBOMapping:Fe,uniformBlockBinding:He,texStorage2D:he,texStorage3D:de,texSubImage2D:_,texSubImage3D:O,compressedTexSubImage2D:W,compressedTexSubImage3D:Z,scissor:xe,viewport:ge,reset:Qe}}function mx(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,d=new Set;let u;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(T,_){return g?new OffscreenCanvas(T,_):vs("canvas")}function m(T,_,O){let W=1;const Z=at(T);if((Z.width>O||Z.height>O)&&(W=O/Math.max(Z.width,Z.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const he=Math.floor(W*Z.width),de=Math.floor(W*Z.height);u===void 0&&(u=S(he,de));const J=_?S(he,de):u;return J.width=he,J.height=de,J.getContext("2d").drawImage(T,0,0,he,de),Ye("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+he+"x"+de+")."),J}else return"data"in T&&Ye("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function p(T){return T.generateMipmaps}function y(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(T,_,O,W,Z,he=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let de;W&&(de=e.get("EXT_texture_norm16"),de||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=_;if(_===i.RED&&(O===i.FLOAT&&(J=i.R32F),O===i.HALF_FLOAT&&(J=i.R16F),O===i.UNSIGNED_BYTE&&(J=i.R8),O===i.UNSIGNED_SHORT&&de&&(J=de.R16_EXT),O===i.SHORT&&de&&(J=de.R16_SNORM_EXT)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.R8UI),O===i.UNSIGNED_SHORT&&(J=i.R16UI),O===i.UNSIGNED_INT&&(J=i.R32UI),O===i.BYTE&&(J=i.R8I),O===i.SHORT&&(J=i.R16I),O===i.INT&&(J=i.R32I)),_===i.RG&&(O===i.FLOAT&&(J=i.RG32F),O===i.HALF_FLOAT&&(J=i.RG16F),O===i.UNSIGNED_BYTE&&(J=i.RG8),O===i.UNSIGNED_SHORT&&de&&(J=de.RG16_EXT),O===i.SHORT&&de&&(J=de.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RG8UI),O===i.UNSIGNED_SHORT&&(J=i.RG16UI),O===i.UNSIGNED_INT&&(J=i.RG32UI),O===i.BYTE&&(J=i.RG8I),O===i.SHORT&&(J=i.RG16I),O===i.INT&&(J=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGB8UI),O===i.UNSIGNED_SHORT&&(J=i.RGB16UI),O===i.UNSIGNED_INT&&(J=i.RGB32UI),O===i.BYTE&&(J=i.RGB8I),O===i.SHORT&&(J=i.RGB16I),O===i.INT&&(J=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),O===i.UNSIGNED_INT&&(J=i.RGBA32UI),O===i.BYTE&&(J=i.RGBA8I),O===i.SHORT&&(J=i.RGBA16I),O===i.INT&&(J=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_SHORT&&de&&(J=de.RGB16_EXT),O===i.SHORT&&de&&(J=de.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),_===i.RGBA){const ee=he?Ca:lt.getTransfer(Z);O===i.FLOAT&&(J=i.RGBA32F),O===i.HALF_FLOAT&&(J=i.RGBA16F),O===i.UNSIGNED_BYTE&&(J=ee===Mt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&de&&(J=de.RGBA16_EXT),O===i.SHORT&&de&&(J=de.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function b(T,_){let O;return T?_===null||_===ii||_===gs?O=i.DEPTH24_STENCIL8:_===jn?O=i.DEPTH32F_STENCIL8:_===ms&&(O=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ii||_===gs?O=i.DEPTH_COMPONENT24:_===jn?O=i.DEPTH_COMPONENT32F:_===ms&&(O=i.DEPTH_COMPONENT16),O}function E(T,_){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ot&&T.minFilter!==Ht?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function A(T){const _=T.target;_.removeEventListener("dispose",A),C(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&d.delete(_)}function v(T){const _=T.target;_.removeEventListener("dispose",v),I(_)}function C(T){const _=n.get(T);if(_.__webglInit===void 0)return;const O=T.source,W=f.get(O);if(W){const Z=W[_.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&R(T),Object.keys(W).length===0&&f.delete(O)}n.remove(T)}function R(T){const _=n.get(T);i.deleteTexture(_.__webglTexture);const O=T.source,W=f.get(O);delete W[_.__cacheKey],a.memory.textures--}function I(T){const _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let Z=0;Z<_.__webglFramebuffer[W].length;Z++)i.deleteFramebuffer(_.__webglFramebuffer[W][Z]);else i.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)i.deleteFramebuffer(_.__webglFramebuffer[W]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const O=T.textures;for(let W=0,Z=O.length;W<Z;W++){const he=n.get(O[W]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(O[W])}n.remove(T)}let k=0;function G(){k=0}function F(){return k}function z(T){k=T}function $(){const T=k;return T>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,T}function q(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function re(T,_){const O=n.get(T);if(T.isVideoTexture&&P(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){const W=T.image;if(W===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(O,T,_);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function Y(T,_){const O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){Me(O,T,_);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function j(T,_){const O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){Me(O,T,_);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function ie(T,_){const O=n.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&O.__version!==T.version){We(O,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}const Ue={[Ko]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},Ae={[Ot]:i.NEAREST,[Ff]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[eo]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},mt={[zf]:i.NEVER,[Xf]:i.ALWAYS,[Vf]:i.LESS,[$l]:i.LEQUAL,[Hf]:i.EQUAL,[Zl]:i.GEQUAL,[Gf]:i.GREATER,[Wf]:i.NOTEQUAL};function st(T,_){if(_.type===jn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ht||_.magFilter===eo||_.magFilter===ks||_.magFilter===Gi||_.minFilter===Ht||_.minFilter===eo||_.minFilter===ks||_.minFilter===Gi)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Ue[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ue[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ue[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ae[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ae[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,mt[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ot||_.minFilter!==ks&&_.minFilter!==Gi||_.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function dt(T,_){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",A));const W=_.source;let Z=f.get(W);Z===void 0&&(Z={},f.set(W,Z));const he=q(_);if(he!==T.__cacheKey){Z[he]===void 0&&(Z[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[he].usedTimes++;const de=Z[T.__cacheKey];de!==void 0&&(Z[T.__cacheKey].usedTimes--,de.usedTimes===0&&R(_)),T.__cacheKey=he,T.__webglTexture=Z[he].texture}return O}function K(T,_,O){return Math.floor(Math.floor(T/O)/_)}function te(T,_,O,W){const he=T.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,W,_.data);else{he.sort((Ne,xe)=>Ne.start-xe.start);let de=0;for(let Ne=1;Ne<he.length;Ne++){const xe=he[de],ge=he[Ne],Fe=xe.start+xe.count,He=K(ge.start,_.width,4),Qe=K(xe.start,_.width,4);ge.start<=Fe+1&&He===Qe&&K(ge.start+ge.count-1,_.width,4)===He?xe.count=Math.max(xe.count,ge.start+ge.count-xe.start):(++de,he[de]=ge)}he.length=de+1;const J=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Ne=0,xe=he.length;Ne<xe;Ne++){const ge=he[Ne],Fe=Math.floor(ge.start/4),He=Math.ceil(ge.count/4),Qe=Fe%_.width,U=Math.floor(Fe/_.width),_e=He,Q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Qe,U,_e,Q,O,W,_.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function Me(T,_,O){let W=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=i.TEXTURE_3D);const Z=dt(T,_),he=_.source;t.bindTexture(W,T.__webglTexture,i.TEXTURE0+O);const de=n.get(he);if(he.version!==de.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const Q=lt.getPrimaries(lt.workingColorSpace),ve=_.colorSpace===zn?null:lt.getPrimaries(_.colorSpace),Ee=_.colorSpace===zn||Q===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ee=m(_.image,!1,r.maxTextureSize);ee=_t(_,ee);const me=s.convert(_.format,_.colorSpace),Ne=s.convert(_.type);let xe=x(_.internalFormat,me,Ne,_.normalized,_.colorSpace,_.isVideoTexture);st(W,_);let ge;const Fe=_.mipmaps,He=_.isVideoTexture!==!0,Qe=de.__version===void 0||Z===!0,U=he.dataReady,_e=E(_,ee);if(_.isDepthTexture)xe=b(_.format===Wi,_.type),Qe&&(He?t.texStorage2D(i.TEXTURE_2D,1,xe,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,xe,ee.width,ee.height,0,me,Ne,null));else if(_.isDataTexture)if(Fe.length>0){He&&Qe&&t.texStorage2D(i.TEXTURE_2D,_e,xe,Fe[0].width,Fe[0].height);for(let Q=0,ve=Fe.length;Q<ve;Q++)ge=Fe[Q],He?U&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ge.width,ge.height,me,Ne,ge.data):t.texImage2D(i.TEXTURE_2D,Q,xe,ge.width,ge.height,0,me,Ne,ge.data);_.generateMipmaps=!1}else He?(Qe&&t.texStorage2D(i.TEXTURE_2D,_e,xe,ee.width,ee.height),U&&te(_,ee,me,Ne)):t.texImage2D(i.TEXTURE_2D,0,xe,ee.width,ee.height,0,me,Ne,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){He&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,xe,Fe[0].width,Fe[0].height,ee.depth);for(let Q=0,ve=Fe.length;Q<ve;Q++)if(ge=Fe[Q],_.format!==Wn)if(me!==null)if(He){if(U)if(_.layerUpdates.size>0){const Ee=Th(ge.width,ge.height,_.format,_.type);for(const se of _.layerUpdates){const Oe=ge.data.subarray(se*Ee/ge.data.BYTES_PER_ELEMENT,(se+1)*Ee/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,se,ge.width,ge.height,1,me,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ge.width,ge.height,ee.depth,me,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,xe,ge.width,ge.height,ee.depth,0,ge.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ge.width,ge.height,ee.depth,me,Ne,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,xe,ge.width,ge.height,ee.depth,0,me,Ne,ge.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{He&&Qe&&t.texStorage2D(i.TEXTURE_2D,_e,xe,Fe[0].width,Fe[0].height);for(let Q=0,ve=Fe.length;Q<ve;Q++)ge=Fe[Q],_.format!==Wn?me!==null?He?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,xe,ge.width,ge.height,0,ge.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?U&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ge.width,ge.height,me,Ne,ge.data):t.texImage2D(i.TEXTURE_2D,Q,xe,ge.width,ge.height,0,me,Ne,ge.data)}else if(_.isDataArrayTexture)if(He){if(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,xe,ee.width,ee.height,ee.depth),U)if(_.layerUpdates.size>0){const Q=Th(ee.width,ee.height,_.format,_.type);for(const ve of _.layerUpdates){const Ee=ee.data.subarray(ve*Q/ee.data.BYTES_PER_ELEMENT,(ve+1)*Q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,ee.width,ee.height,1,me,Ne,Ee)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,Ne,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,ee.width,ee.height,ee.depth,0,me,Ne,ee.data);else if(_.isData3DTexture)He?(Qe&&t.texStorage3D(i.TEXTURE_3D,_e,xe,ee.width,ee.height,ee.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,Ne,ee.data)):t.texImage3D(i.TEXTURE_3D,0,xe,ee.width,ee.height,ee.depth,0,me,Ne,ee.data);else if(_.isFramebufferTexture){if(Qe)if(He)t.texStorage2D(i.TEXTURE_2D,_e,xe,ee.width,ee.height);else{let Q=ee.width,ve=ee.height;for(let Ee=0;Ee<_e;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,xe,Q,ve,0,me,Ne,null),Q>>=1,ve>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){const Q=i.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),ee.parentNode!==Q){Q.appendChild(ee),d.add(_),Q.onpaint=ve=>{const Ee=ve.changedElements;for(const se of d)Ee.includes(se.image)&&(se.needsUpdate=!0)},Q.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{const Ee=i.RGBA,se=i.RGBA,Oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ee,se,Oe,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Fe.length>0){if(He&&Qe){const Q=at(Fe[0]);t.texStorage2D(i.TEXTURE_2D,_e,xe,Q.width,Q.height)}for(let Q=0,ve=Fe.length;Q<ve;Q++)ge=Fe[Q],He?U&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,me,Ne,ge):t.texImage2D(i.TEXTURE_2D,Q,xe,me,Ne,ge);_.generateMipmaps=!1}else if(He){if(Qe){const Q=at(ee);t.texStorage2D(i.TEXTURE_2D,_e,xe,Q.width,Q.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ne,ee)}else t.texImage2D(i.TEXTURE_2D,0,xe,me,Ne,ee);p(_)&&y(W),de.__version=he.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function We(T,_,O){if(_.image.length!==6)return;const W=dt(T,_),Z=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);const he=n.get(Z);if(Z.version!==he.__version||W===!0){t.activeTexture(i.TEXTURE0+O);const de=lt.getPrimaries(lt.workingColorSpace),J=_.colorSpace===zn?null:lt.getPrimaries(_.colorSpace),ee=_.colorSpace===zn||de===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const me=_.isCompressedTexture||_.image[0].isCompressedTexture,Ne=_.image[0]&&_.image[0].isDataTexture,xe=[];for(let se=0;se<6;se++)!me&&!Ne?xe[se]=m(_.image[se],!0,r.maxCubemapSize):xe[se]=Ne?_.image[se].image:_.image[se],xe[se]=_t(_,xe[se]);const ge=xe[0],Fe=s.convert(_.format,_.colorSpace),He=s.convert(_.type),Qe=x(_.internalFormat,Fe,He,_.normalized,_.colorSpace),U=_.isVideoTexture!==!0,_e=he.__version===void 0||W===!0,Q=Z.dataReady;let ve=E(_,ge);st(i.TEXTURE_CUBE_MAP,_);let Ee;if(me){U&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Qe,ge.width,ge.height);for(let se=0;se<6;se++){Ee=xe[se].mipmaps;for(let Oe=0;Oe<Ee.length;Oe++){const Le=Ee[Oe];_.format!==Wn?Fe!==null?U?Q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,0,0,Le.width,Le.height,Fe,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,Qe,Le.width,Le.height,0,Le.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,0,0,Le.width,Le.height,Fe,He,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,Qe,Le.width,Le.height,0,Fe,He,Le.data)}}}else{if(Ee=_.mipmaps,U&&_e){Ee.length>0&&ve++;const se=at(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Qe,se.width,se.height)}for(let se=0;se<6;se++)if(Ne){U?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,xe[se].width,xe[se].height,Fe,He,xe[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Qe,xe[se].width,xe[se].height,0,Fe,He,xe[se].data);for(let Oe=0;Oe<Ee.length;Oe++){const wt=Ee[Oe].image[se].image;U?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,0,0,wt.width,wt.height,Fe,He,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,Qe,wt.width,wt.height,0,Fe,He,wt.data)}}else{U?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Fe,He,xe[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Qe,Fe,He,xe[se]);for(let Oe=0;Oe<Ee.length;Oe++){const Le=Ee[Oe];U?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,0,0,Fe,He,Le.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,Qe,Fe,He,Le.image[se])}}}p(_)&&y(i.TEXTURE_CUBE_MAP),he.__version=Z.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function we(T,_,O,W,Z,he){const de=s.convert(O.format,O.colorSpace),J=s.convert(O.type),ee=x(O.internalFormat,de,J,O.normalized,O.colorSpace),me=n.get(_),Ne=n.get(O);if(Ne.__renderTarget=_,!me.__hasExternalTextures){const xe=Math.max(1,_.width>>he),ge=Math.max(1,_.height>>he);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,he,ee,xe,ge,_.depth,0,de,J,null):t.texImage2D(Z,he,ee,xe,ge,0,de,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ze(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,Z,Ne.__webglTexture,0,qe(_)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,Z,Ne.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(T,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){const W=_.depthTexture,Z=W&&W.isDepthTexture?W.type:null,he=b(_.stencilBuffer,Z),de=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ze(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(_),he,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(_),he,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,he,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,T)}else{const W=_.textures;for(let Z=0;Z<W.length;Z++){const he=W[Z],de=s.convert(he.format,he.colorSpace),J=s.convert(he.type),ee=x(he.internalFormat,de,J,he.normalized,he.colorSpace);Ze(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(_),ee,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(_),ee,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ee,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(T,_,O){const W=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=n.get(_.depthTexture);if(Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,_.depthTexture.addEventListener("dispose",A)),Z.__webglTexture===void 0){Z.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),st(i.TEXTURE_CUBE_MAP,_.depthTexture);const me=s.convert(_.depthTexture.format),Ne=s.convert(_.depthTexture.type);let xe;_.depthTexture.format===_i?xe=i.DEPTH_COMPONENT24:_.depthTexture.format===Wi&&(xe=i.DEPTH24_STENCIL8);for(let ge=0;ge<6;ge++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,xe,_.width,_.height,0,me,Ne,null)}}else re(_.depthTexture,0);const he=Z.__webglTexture,de=qe(_),J=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ee=_.depthTexture.format===Wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===_i)Ze(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,J,he,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,ee,J,he,0);else if(_.depthTexture.format===Wi)Ze(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,J,he,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,ee,J,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(T){const _=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const W=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){const Z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",Z)};W.addEventListener("dispose",Z),_.__depthDisposeCallback=Z}_.__boundDepthTexture=W}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let W=0;W<6;W++)St(_.__webglFramebuffer[W],T,W);else{const W=T.texture.mipmaps;W&&W.length>0?St(_.__webglFramebuffer[0],T,0):St(_.__webglFramebuffer,T,0)}else if(O){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=i.createRenderbuffer(),Xe(_.__webglDepthbuffer[W],T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,he)}}else{const W=T.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Xe(_.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,he)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(T,_,O){const W=n.get(T);_!==void 0&&we(W.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ne(T)}function le(T){const _=T.texture,O=n.get(T),W=n.get(_);T.addEventListener("dispose",v);const Z=T.textures,he=T.isWebGLCubeRenderTarget===!0,de=Z.length>1;if(de||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=_.version,a.memory.textures++),he){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let ee=0;ee<_.mipmaps.length;ee++)O.__webglFramebuffer[J][ee]=i.createFramebuffer()}else O.__webglFramebuffer[J]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)O.__webglFramebuffer[J]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(de)for(let J=0,ee=Z.length;J<ee;J++){const me=n.get(Z[J]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Ze(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<Z.length;J++){const ee=Z[J];O.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[J]);const me=s.convert(ee.format,ee.colorSpace),Ne=s.convert(ee.type),xe=x(ee.internalFormat,me,Ne,ee.normalized,ee.colorSpace,T.isXRRenderTarget===!0),ge=qe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,xe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,O.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),st(i.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps&&_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)we(O.__webglFramebuffer[J][ee],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else we(O.__webglFramebuffer[J],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);p(_)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let J=0,ee=Z.length;J<ee;J++){const me=Z[J],Ne=n.get(me);let xe=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Ne.__webglTexture),st(xe,me),we(O.__webglFramebuffer,T,me,i.COLOR_ATTACHMENT0+J,xe,0),p(me)&&y(xe)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,W.__webglTexture),st(J,_),_.mipmaps&&_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)we(O.__webglFramebuffer[ee],T,_,i.COLOR_ATTACHMENT0,J,ee);else we(O.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,J,0);p(_)&&y(J),t.unbindTexture()}T.depthBuffer&&ne(T)}function ce(T){const _=T.textures;for(let O=0,W=_.length;O<W;O++){const Z=_[O];if(p(Z)){const he=w(T),de=n.get(Z).__webglTexture;t.bindTexture(he,de),y(he),t.unbindTexture()}}}const pe=[],Ve=[];function ze(T){if(T.samples>0){if(Ze(T)===!1){const _=T.textures,O=T.width,W=T.height;let Z=i.COLOR_BUFFER_BIT;const he=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(T),J=_.length>1;if(J)for(let me=0;me<_.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);const ee=T.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let me=0;me<_.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[me]);const Ne=n.get(_[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,O,W,0,0,O,W,Z,i.NEAREST),l===!0&&(pe.length=0,Ve.length=0,pe.push(i.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&(pe.push(he),Ve.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<_.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,de.__webglColorRenderbuffer[me]);const Ne=n.get(_[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function qe(T){return Math.min(r.maxSamples,T.samples)}function Ze(T){const _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function P(T){const _=a.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function _t(T,_){const O=T.colorSpace,W=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Nr&&O!==zn&&(lt.getTransfer(O)===Mt?(W!==Wn||Z!==bn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",O)),_}function at(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=G,this.getTextureUnits=F,this.setTextureUnits=z,this.setTexture2D=re,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=ie,this.rebindTextures=oe,this.setupRenderTarget=le,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ze,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function gx(i,e){function t(n,r=zn){let s;const a=lt.getTransfer(r);if(n===bn)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Iu)return i.BYTE;if(n===Uu)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===Bu)return i.RGB;if(n===Wn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===ku)return i.RED;if(n===Xl)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===ql)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===ga||n===_a||n===va||n===xa)if(a===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===jo||n===el||n===tl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===rl||n===sl||n===al||n===wa||n===ol)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nl||n===il)return a===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===rl)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===sl)return s.COMPRESSED_R11_EAC;if(n===al)return s.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return s.COMPRESSED_RG11_EAC;if(n===ol)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===vl||n===xl||n===Sl||n===Ml)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ll)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dl)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===bl||n===El)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===yl)return a===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Tl||n===Ta||n===Cl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===wl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class xx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new cn({vertexShader:_x,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sx extends ir{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const S=typeof XRWebGLBinding<"u",m=new xx,p={},y=t.getContextAttributes();let w=null,x=null;const b=[],E=[],A=new ae;let v=null,C=null;const R=new Bn;R.viewport=new Lt;const I=new Bn;I.viewport=new Lt;const k=[R,I],G=new Cm;let F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=b[K];return te===void 0&&(te=new oo,b[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=b[K];return te===void 0&&(te=new oo,b[K]=te),te.getGripSpace()},this.getHand=function(K){let te=b[K];return te===void 0&&(te=new oo,b[K]=te),te.getHandSpace()};function $(K){const te=E.indexOf(K.inputSource);if(te===-1)return;const Me=b[te];Me!==void 0&&(Me.update(K.inputSource,K.frame,c||a),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",re);for(let K=0;K<b.length;K++){const te=E[K];te!==null&&(E[K]=null,b[K].disconnect(te))}F=null,z=null,m.reset();for(const K in p)delete p[K];if(e.setRenderTarget(w),f=null,u=null,d=null,r=null,x=null,dt.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(A.width,A.height,!1),C!==null){const K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",q),r.addEventListener("inputsourceschange",re),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(A),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,We=null,we=null;y.depth&&(we=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=y.stencil?Wi:_i,We=y.stencil?gs:ii);const Xe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Xe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new sn(u.textureWidth,u.textureHeight,{format:Wn,type:bn,depthTexture:new Ss(u.textureWidth,u.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new sn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),dt.setContext(r),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(K){for(let te=0;te<K.removed.length;te++){const Me=K.removed[te],We=E.indexOf(Me);We>=0&&(E[We]=null,b[We].disconnect(Me))}for(let te=0;te<K.added.length;te++){const Me=K.added[te];let We=E.indexOf(Me);if(We===-1){for(let Xe=0;Xe<b.length;Xe++)if(Xe>=E.length){E.push(Me),We=Xe;break}else if(E[Xe]===null){E[Xe]=Me,We=Xe;break}if(We===-1)break}const we=b[We];we&&we.connect(Me)}}const Y=new D,j=new D;function ie(K,te,Me){Y.setFromMatrixPosition(te.matrixWorld),j.setFromMatrixPosition(Me.matrixWorld);const We=Y.distanceTo(j),we=te.projectionMatrix.elements,Xe=Me.projectionMatrix.elements,St=we[14]/(we[10]-1),ne=we[14]/(we[10]+1),oe=(we[9]+1)/we[5],le=(we[9]-1)/we[5],ce=(we[8]-1)/we[0],pe=(Xe[8]+1)/Xe[0],Ve=St*ce,ze=St*pe,qe=We/(-ce+pe),Ze=qe*-ce;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ze),K.translateZ(qe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),we[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const P=St+qe,_t=ne+qe,at=Ve-Ze,T=ze+(We-Ze),_=oe*ne/_t*P,O=le*ne/_t*P;K.projectionMatrix.makePerspective(at,T,_,O,P,_t),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ue(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let te=K.near,Me=K.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),G.near=I.near=R.near=te,G.far=I.far=R.far=Me,(F!==G.near||z!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),F=G.near,z=G.far),G.layers.mask=K.layers.mask|6,R.layers.mask=G.layers.mask&-5,I.layers.mask=G.layers.mask&-3;const We=K.parent,we=G.cameras;Ue(G,We);for(let Xe=0;Xe<we.length;Xe++)Ue(we[Xe],We);we.length===2?ie(G,R,I):G.projectionMatrix.copy(R.projectionMatrix),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),Ae(K,G,We)};function Ae(K,te,Me){Me===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=xs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(K){return p[K]};let mt=null;function st(K,te){if(h=te.getViewerPose(c||a),g=te,h!==null){const Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let We=!1;Me.length!==G.cameras.length&&(G.cameras.length=0,We=!0);for(let ne=0;ne<Me.length;ne++){const oe=Me[ne];let le=null;if(f!==null)le=f.getViewport(oe);else{const pe=d.getViewSubImage(u,oe);le=pe.viewport,ne===0&&(e.setRenderTargetTextures(x,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(x))}let ce=k[ne];ce===void 0&&(ce=new Bn,ce.layers.enable(ne),ce.viewport=new Lt,k[ne]=ce),ce.matrix.fromArray(oe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(oe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(le.x,le.y,le.width,le.height),ne===0&&(G.matrix.copy(ce.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),We===!0&&G.cameras.push(ce)}const we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=n.getBinding();const ne=d.getDepthInformation(Me[0]);ne&&ne.isValid&&ne.texture&&m.init(ne,r.renderState)}if(we&&we.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let ne=0;ne<Me.length;ne++){const oe=Me[ne].camera;if(oe){let le=p[oe];le||(le=new Zu,p[oe]=le);const ce=d.getCameraImage(oe);le.sourceTexture=ce}}}}for(let Me=0;Me<b.length;Me++){const We=E[Me],we=b[Me];We!==null&&we!==void 0&&we.update(We,te,c||a)}mt&&mt(K,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const dt=new ld;dt.setAnimationLoop(st),this.setAnimationLoop=function(K){mt=K},this.dispose=function(){}}}const Mx=new Dt,md=new Je;md.set(-1,0,0,0,1,0,0,0,1);function yx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ad(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,w,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),S(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),w=y.envMap,x=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(x)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(md),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function bx(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){const E=b.program;n.uniformBlockBinding(x,E)}function c(x,b){let E=r[x.id];E===void 0&&(m(x),E=h(x),r[x.id]=E,x.addEventListener("dispose",y));const A=b.program;n.updateUBOMapping(x,A);const v=e.render.frame;s[x.id]!==v&&(u(x),s[x.id]=v)}function h(x){const b=d();x.__bindingPointIndex=b;const E=i.createBuffer(),A=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,E),E}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return ht("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const b=r[x.id],E=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,C=E.length;v<C;v++){const R=E[v];if(Array.isArray(R))for(let I=0,k=R.length;I<k;I++)f(R[I],v,I,A);else f(R,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,b,E,A){if(S(x,b,E,A)===!0){const v=x.__offset,C=x.value;if(Array.isArray(C)){let R=0;for(let I=0;I<C.length;I++){const k=C[I],G=p(k);g(k,x.__data,R),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(R+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(C,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function g(x,b,E){typeof x=="number"||typeof x=="boolean"?b[0]=x:x.isMatrix3?(b[0]=x.elements[0],b[1]=x.elements[1],b[2]=x.elements[2],b[3]=0,b[4]=x.elements[3],b[5]=x.elements[4],b[6]=x.elements[5],b[7]=0,b[8]=x.elements[6],b[9]=x.elements[7],b[10]=x.elements[8],b[11]=0):ArrayBuffer.isView(x)?b.set(new x.constructor(x.buffer,x.byteOffset,b.length)):x.toArray(b,E)}function S(x,b,E,A){const v=x.value,C=b+"_"+E;if(A[C]===void 0)return typeof v=="number"||typeof v=="boolean"?A[C]=v:ArrayBuffer.isView(v)?A[C]=v.slice():A[C]=v.clone(),!0;{const R=A[C];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[C]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(x){const b=x.uniforms;let E=0;const A=16;for(let C=0,R=b.length;C<R;C++){const I=Array.isArray(b[C])?b[C]:[b[C]];for(let k=0,G=I.length;k<G;k++){const F=I[k],z=Array.isArray(F.value)?F.value:[F.value];for(let $=0,q=z.length;$<q;$++){const re=z[$],Y=p(re),j=E%A,ie=j%Y.boundary,Ue=j+ie;E+=ie,Ue!==0&&A-Ue<Y.storage&&(E+=A-Ue),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=E,E+=Y.storage}}}const v=E%A;return v>0&&(E+=A-v),x.__size=E,x.__cache={},this}function p(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",x),b}function y(x){const b=x.target;b.removeEventListener("dispose",y);const E=a.indexOf(b.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function w(){for(const x in r)i.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:l,update:c,dispose:w}}const Ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zn=null;function wx(){return Zn===null&&(Zn=new Yu(Ex,16,16,ji,_n),Zn.name="DFG_LUT",Zn.minFilter=Ht,Zn.magFilter=Ht,Zn.wrapS=ui,Zn.wrapT=ui,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}class Tx{constructor(e={}){const{canvas:t=$f(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const S=f,m=new Set([Yl,ql,Xl]),p=new Set([bn,ii,ms,gs,Gl,Wl]),y=new Uint32Array(4),w=new Int32Array(4),x=new D;let b=null,E=null;const A=[],v=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,k=null,G=null,F=null,z=null;this._outputColorSpace=Zt;let $=0,q=0,re=null,Y=-1,j=null;const ie=new Lt,Ue=new Lt;let Ae=null;const mt=new it(0);let st=0,dt=t.width,K=t.height,te=1,Me=null,We=null;const we=new Lt(0,0,dt,K),Xe=new Lt(0,0,dt,K);let St=!1;const ne=new tc;let oe=!1,le=!1;const ce=new Dt,pe=new D,Ve=new Lt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Ze(){return re===null?te:1}let P=n;function _t(M,L){return t.getContext(M,L)}let at,T,_,O,W,Z,he,de,J,ee,me,Ne,xe,ge,Fe,He,Qe,U,_e,Q,ve,Ee,se;try{const M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vl}`),t.addEventListener("webglcontextlost",wt,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",Dn,!1),P===null){const L="webgl2";if(P=_t(L,M),P===null)throw _t(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(M){throw t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",Dn,!1),ht("WebGLRenderer: "+M.message),M}function Oe(){at=new w_(P),at.init(),ve=new gx(P,at),T=new m_(P,at,e,ve),_=new px(P,at),T.reversedDepthBuffer&&u&&_.buffers.depth.setReversed(!0),G=P.createFramebuffer(),F=P.createFramebuffer(),z=P.createFramebuffer(),O=new A_(P),W=new ex,Z=new mx(P,at,_,W,T,ve,O),he=new E_(R),de=new Pm(P),Ee=new f_(P,de),J=new T_(P,de,O,Ee),ee=new P_(P,J,de,Ee,O),U=new R_(P,T,Z),Fe=new g_(W),me=new jv(R,he,at,T,Ee,Fe),Ne=new yx(R,W),xe=new nx,ge=new lx(at),Qe=new d_(R,he,_,ee,g,l),He=new fx(R,ee,T),se=new bx(P,O,T,_),_e=new p_(P,at,O),Q=new C_(P,at,O),O.programs=me.programs,R.capabilities=T,R.extensions=at,R.properties=W,R.renderLists=xe,R.shadowMap=He,R.state=_,R.info=O}S!==bn&&(C=new D_(S,t.width,t.height,o,r,s));const Le=new Sx(R,P);this.xr=Le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const M=at.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=at.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(M){M!==void 0&&(te=M,this.setSize(dt,K,!1))},this.getSize=function(M){return M.set(dt,K)},this.setSize=function(M,L,X=!0){if(Le.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=M,K=L,t.width=Math.floor(M*te),t.height=Math.floor(L*te),X===!0&&(t.style.width=M+"px",t.style.height=L+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(dt*te,K*te).floor()},this.setDrawingBufferSize=function(M,L,X){dt=M,K=L,te=X,t.width=Math.floor(M*X),t.height=Math.floor(L*X),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(S===bn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ie)},this.getViewport=function(M){return M.copy(we)},this.setViewport=function(M,L,X,V){M.isVector4?we.set(M.x,M.y,M.z,M.w):we.set(M,L,X,V),_.viewport(ie.copy(we).multiplyScalar(te).round())},this.getScissor=function(M){return M.copy(Xe)},this.setScissor=function(M,L,X,V){M.isVector4?Xe.set(M.x,M.y,M.z,M.w):Xe.set(M,L,X,V),_.scissor(Ue.copy(Xe).multiplyScalar(te).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(M){_.setScissorTest(St=M)},this.setOpaqueSort=function(M){Me=M},this.setTransparentSort=function(M){We=M},this.getClearColor=function(M){return M.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,X=!0){let V=0;if(M){let H=!1;if(re!==null){const be=re.texture.format;H=m.has(be)}if(H){const be=re.texture.type,Ce=p.has(be),ye=Qe.getClearColor(),Re=Qe.getClearAlpha(),De=ye.r,je=ye.g,ot=ye.b;Ce?(y[0]=De,y[1]=je,y[2]=ot,y[3]=Re,P.clearBufferuiv(P.COLOR,0,y)):(w[0]=De,w[1]=je,w[2]=ot,w[3]=Re,P.clearBufferiv(P.COLOR,0,w))}else V|=P.COLOR_BUFFER_BIT}L&&(V|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),k=M},this.dispose=function(){t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",Dn,!1),Qe.dispose(),xe.dispose(),ge.dispose(),W.dispose(),he.dispose(),ee.dispose(),Ee.dispose(),se.dispose(),me.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Rc),Le.removeEventListener("sessionend",Pc),Ni.stop()};function wt(M){M.preventDefault(),$c("WebGLRenderer: Context Lost."),I=!0}function vt(){$c("WebGLRenderer: Context Restored."),I=!1;const M=O.autoReset,L=He.enabled,X=He.autoUpdate,V=He.needsUpdate,H=He.type;Oe(),O.autoReset=M,He.enabled=L,He.autoUpdate=X,He.needsUpdate=V,He.type=H}function Dn(M){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function qn(M){const L=M.target;L.removeEventListener("dispose",qn),ef(L)}function ef(M){tf(M),W.remove(M)}function tf(M){const L=W.get(M).programs;L!==void 0&&(L.forEach(function(X){me.releaseProgram(X)}),M.isShaderMaterial&&me.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,X,V,H,be){L===null&&(L=ze);const Ce=H.isMesh&&H.matrixWorld.determinantAffine()<0,ye=sf(M,L,X,V,H);_.setMaterial(V,Ce);let Re=X.index,De=1;if(V.wireframe===!0){if(Re=J.getWireframeAttribute(X),Re===void 0)return;De=2}const je=X.drawRange,ot=X.attributes.position;let Pe=je.start*De,xt=(je.start+je.count)*De;be!==null&&(Pe=Math.max(Pe,be.start*De),xt=Math.min(xt,(be.start+be.count)*De)),Re!==null?(Pe=Math.max(Pe,0),xt=Math.min(xt,Re.count)):ot!=null&&(Pe=Math.max(Pe,0),xt=Math.min(xt,ot.count));const kt=xt-Pe;if(kt<0||kt===1/0)return;Ee.setup(H,V,ye,X,Re);let Rt,Et=_e;if(Re!==null&&(Rt=de.get(Re),Et=Q,Et.setIndex(Rt)),H.isMesh)V.wireframe===!0?(_.setLineWidth(V.wireframeLinewidth*Ze()),Et.setMode(P.LINES)):Et.setMode(P.TRIANGLES);else if(H.isLine){let en=V.linewidth;en===void 0&&(en=1),_.setLineWidth(en*Ze()),H.isLineSegments?Et.setMode(P.LINES):H.isLineLoop?Et.setMode(P.LINE_LOOP):Et.setMode(P.LINE_STRIP)}else H.isPoints?Et.setMode(P.POINTS):H.isSprite&&Et.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Et.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const en=H._multiDrawStarts,Te=H._multiDrawCounts,an=H._multiDrawCount,ft=Re?de.get(Re).bytesPerElement:1,Tn=W.get(V).currentProgram.getUniforms();for(let Yn=0;Yn<an;Yn++)Tn.setValue(P,"_gl_DrawID",Yn),Et.render(en[Yn]/ft,Te[Yn])}else if(H.isInstancedMesh)Et.renderInstances(Pe,kt,H.count);else if(X.isInstancedBufferGeometry){const en=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,en);Et.renderInstances(Pe,kt,Te)}else Et.render(Pe,kt)};function Ac(M,L,X,V){k!==null&&M.isNodeMaterial&&k.setObject(V,M),oe===!0&&Fe.setState(M,X,!1),M.transparent===!0&&M.side===Qn&&M.forceSinglePass===!1?(M.side=gn,M.needsUpdate=!0,Bs(M,L,V),M.side=Ki,M.needsUpdate=!0,Bs(M,L,V),M.side=Qn):Bs(M,L,V)}this.compile=function(M,L,X=null){X===null&&(X=M),k!==null&&k.renderStart(M,L,X),E=ge.get(X),E.init(L),v.push(E),X.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),M!==X&&M.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),le=this.localClippingEnabled,oe=Fe.init(this.clippingPlanes,le),oe===!0&&Fe.setGlobalState(this.clippingPlanes,L),k!==null&&He.render(E.state.shadowsArray,X,L);const V=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const be=H.material;if(be)if(Array.isArray(be))for(let Ce=0;Ce<be.length;Ce++){const ye=be[Ce];Ac(ye,X,L,H),V.add(ye)}else Ac(be,X,L,H),V.add(be)}),E=v.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(M,L,X=null){const V=this.compile(M,L,X);return new Promise(H=>{function be(){if(V.forEach(function(Ce){const Re=W.get(Ce).currentProgram;(Re===void 0||Re.isReady())&&V.delete(Ce)}),V.size===0){H(M);return}setTimeout(be,10)}at.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Ja=null;function nf(M){Ja&&Ja(M)}function Rc(){Ni.stop()}function Pc(){Ni.start()}const Ni=new ld;Ni.setAnimationLoop(nf),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(M){Ja=M,Le.setAnimationLoop(M),M===null?Ni.stop():Ni.start()},Le.addEventListener("sessionstart",Rc),Le.addEventListener("sessionend",Pc),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(M,L);const X=Le.enabled===!0&&Le.isPresenting===!0,V=C!==null&&(re===null||X)&&C.begin(R,re);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(L),L=Le.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,L,re),E=ge.get(M,v.length),E.init(L),E.state.textureUnits=Z.getTextureUnits(),v.push(E),ce.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),ne.setFromProjectionMatrix(ce,ei,L.reversedDepth),le=this.localClippingEnabled,oe=Fe.init(this.clippingPlanes,le),b=xe.get(M,A.length),b.init(),A.push(b),Le.enabled===!0&&Le.isPresenting===!0){const Ce=R.xr.getDepthSensingMesh();Ce!==null&&Ka(Ce,L,-1/0,R.sortObjects)}Ka(M,L,0,R.sortObjects),b.finish(),k!==null&&k.updateLights(E.state.lightsArray),R.sortObjects===!0&&b.sort(Me,We),qe=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,qe&&Qe.addToRenderList(b,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&Fe.beginShadows();const H=E.state.shadowsArray;if(He.render(H,M,L),oe===!0&&Fe.endShadows(),(V&&C.hasRenderPass())===!1){const Ce=b.opaque,ye=b.transmissive;if(E.setupLights(),L.isArrayCamera){const Re=L.cameras;if(ye.length>0)for(let De=0,je=Re.length;De<je;De++){const ot=Re[De];Dc(Ce,ye,M,ot)}qe&&Qe.render(M);for(let De=0,je=Re.length;De<je;De++){const ot=Re[De];Lc(b,M,ot,ot.viewport)}}else ye.length>0&&Dc(Ce,ye,M,L),qe&&Qe.render(M),Lc(b,M,L)}re!==null&&q===0&&(Z.updateMultisampleRenderTarget(re),Z.updateRenderTargetMipmap(re)),V&&C.end(R),M.isScene===!0&&M.onAfterRender(R,M,L),Ee.resetDefaultState(),Y=-1,j=null,v.pop(),v.length>0?(E=v[v.length-1],Z.setTextureUnits(E.state.textureUnits),oe===!0&&Fe.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,k!==null&&k.renderEnd()};function Ka(M,L,X,V){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLightProbeGrid)E.pushLightProbeGrid(M);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||M.intersectsFrustum(ne)){V&&Ve.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ce);const Ce=ee.update(M),ye=M.material;ye.visible&&b.push(M,Ce,ye,X,Ve.z,null,L)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||M.intersectsFrustum(ne))){const Ce=ee.update(M),ye=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ve.copy(M.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ve.copy(Ce.boundingSphere.center)),Ve.applyMatrix4(M.matrixWorld).applyMatrix4(ce)),Array.isArray(ye)){const Re=Ce.groups;for(let De=0,je=Re.length;De<je;De++){const ot=Re[De],Pe=ye[ot.materialIndex];Pe&&Pe.visible&&b.push(M,Ce,Pe,X,Ve.z,ot,L)}}else ye.visible&&b.push(M,Ce,ye,X,Ve.z,null,L)}}const be=M.children;for(let Ce=0,ye=be.length;Ce<ye;Ce++)Ka(be[Ce],L,X,V)}function Lc(M,L,X,V){const{opaque:H,transmissive:be,transparent:Ce}=M;E.setupLightsView(X),oe===!0&&Fe.setGlobalState(R.clippingPlanes,X),V&&_.viewport(ie.copy(V)),H.length>0&&Os(H,L,X),be.length>0&&Os(be,L,X),Ce.length>0&&Os(Ce,L,X),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function Dc(M,L,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){const Pe=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new sn(1,1,{generateMipmaps:!0,type:Pe?_n:bn,minFilter:Gi,samples:Math.max(4,T.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const be=E.state.transmissionRenderTarget[V.id],Ce=V.viewport||ie;be.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);const ye=R.getRenderTarget(),Re=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(mt),st=R.getClearAlpha(),st<1&&R.setClearColor(16777215,.5),R.clear(),qe&&Qe.render(X);const je=R.toneMapping;R.toneMapping=ni;const ot=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),oe===!0&&Fe.setGlobalState(R.clippingPlanes,V),Os(M,X,V),Z.updateMultisampleRenderTarget(be),Z.updateRenderTargetMipmap(be),at.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let xt=0,kt=L.length;xt<kt;xt++){const Rt=L[xt],{object:Et,geometry:en,material:Te,group:an}=Rt;if(Te.side===Qn&&Et.layers.test(V.layers)){const ft=Te.side;Te.side=gn,Te.needsUpdate=!0,Ic(Et,X,V,en,Te,an),Te.side=ft,Te.needsUpdate=!0,Pe=!0}}Pe===!0&&(Z.updateMultisampleRenderTarget(be),Z.updateRenderTargetMipmap(be))}R.setRenderTarget(ye,Re,De),R.setClearColor(mt,st),ot!==void 0&&(V.viewport=ot),R.toneMapping=je}function Os(M,L,X){const V=L.isScene===!0?L.overrideMaterial:null;for(let H=0,be=M.length;H<be;H++){const Ce=M[H],{object:ye,geometry:Re,group:De}=Ce;let je=Ce.material;je.allowOverride===!0&&V!==null&&(je=V),ye.layers.test(X.layers)&&Ic(ye,L,X,Re,je,De)}}function Ic(M,L,X,V,H,be){k!==null&&H.isNodeMaterial&&k.setObject(M,H),M.onBeforeRender(R,L,X,V,H,be),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(R,L,X,V,M,be),H.transparent===!0&&H.side===Qn&&H.forceSinglePass===!1?(H.side=gn,H.needsUpdate=!0,R.renderBufferDirect(X,L,V,H,M,be),H.side=Ki,H.needsUpdate=!0,R.renderBufferDirect(X,L,V,H,M,be),H.side=Qn):R.renderBufferDirect(X,L,V,H,M,be),M.onAfterRender(R,L,X,V,H,be)}function Bs(M,L,X){L.isScene!==!0&&(L=ze);const V=W.get(M),H=E.state.lights,be=E.state.shadowsArray,Ce=H.state.version,ye=me.getParameters(M,H.state,be,L,X,E.state.lightProbeGridArray),Re=me.getProgramCacheKey(ye);let De=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,V.fog=L.fog;const je=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=he.get(M.envMap||V.environment,je),V.envMapRotation=V.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",qn),De=new Map,V.programs=De);let ot=De.get(Re);if(ot!==void 0){if(V.currentProgram===ot&&V.lightsStateVersion===Ce)return Nc(M,ye),ot}else ye.uniforms=me.getUniforms(M),k!==null&&M.isNodeMaterial&&k.build(M,X,ye),M.onBeforeCompile(ye,R),ot=me.acquireProgram(ye,Re),De.set(Re,ot),V.uniforms=ye.uniforms;const Pe=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pe.clippingPlanes=Fe.uniform),Nc(M,ye),V.needsLights=of(M),V.lightsStateVersion=Ce,V.needsLights&&(Pe.ambientLightColor.value=H.state.ambient,Pe.lightProbe.value=H.state.probe,Pe.sunLights.value=H.state.sun,Pe.sunLightShadows.value=H.state.sunShadow,Pe.directionalLights.value=H.state.directional,Pe.directionalLightShadows.value=H.state.directionalShadow,Pe.spotLights.value=H.state.spot,Pe.spotLightShadows.value=H.state.spotShadow,Pe.rectAreaLights.value=H.state.rectArea,Pe.ltc_1.value=H.state.rectAreaLTC1,Pe.ltc_2.value=H.state.rectAreaLTC2,Pe.pointLights.value=H.state.point,Pe.pointLightShadows.value=H.state.pointShadow,Pe.hemisphereLights.value=H.state.hemi,Pe.sunShadowMatrix.value=H.state.sunShadowMatrix,Pe.sunShadowCascade.value=H.state.sunShadowCascade,Pe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pe.spotLightMatrix.value=H.state.spotLightMatrix,Pe.spotLightMap.value=H.state.spotLightMap,Pe.pointShadowMatrix.value=H.state.pointShadowMatrix),V.lightProbeGrid=E.state.lightProbeGridArray.length>0,V.currentProgram=ot,V.uniformsList=null,ot}function Uc(M){if(M.uniformsList===null){const L=M.currentProgram.getUniforms();M.uniformsList=Sa.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Nc(M,L){const X=W.get(M);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function rf(M,L){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;x.setFromMatrixPosition(L.matrixWorld);for(let X=0,V=M.length;X<V;X++){const H=M[X];if(H.texture!==null&&H.boundingBox.containsPoint(x))return H}return null}function sf(M,L,X,V,H){L.isScene!==!0&&(L=ze),Z.resetTextureUnits();const be=L.fog,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?L.environment:null,ye=re===null?R.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:lt.workingColorSpace,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,De=he.get(V.envMap||Ce,Re),je=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ot=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pe=!!X.morphAttributes.position,xt=!!X.morphAttributes.normal,kt=!!X.morphAttributes.color;let Rt=ni;V.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Rt=R.toneMapping);const Et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,en=Et!==void 0?Et.length:0,Te=W.get(V),an=E.state.lights;if(oe===!0&&(le===!0||M!==j)){const Tt=M===j&&V.id===Y;Fe.setState(V,M,Tt)}let ft=!1;V.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==an.state.version||Te.outputColorSpace!==ye||H.isBatchedMesh&&Te.batching===!1||!H.isBatchedMesh&&Te.batching===!0||H.isBatchedMesh&&Te.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Te.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Te.instancing===!1||!H.isInstancedMesh&&Te.instancing===!0||H.isSkinnedMesh&&Te.skinning===!1||!H.isSkinnedMesh&&Te.skinning===!0||H.isInstancedMesh&&Te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Te.instancingMorph===!1&&H.morphTexture!==null||Te.envMap!==De||V.fog===!0&&Te.fog!==be||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Fe.numPlanes||Te.numIntersection!==Fe.numIntersection)||Te.vertexAlphas!==je||Te.vertexTangents!==ot||Te.morphTargets!==Pe||Te.morphNormals!==xt||Te.morphColors!==kt||Te.toneMapping!==Rt||Te.morphTargetsCount!==en||!!Te.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(ft=!0):(ft=!0,Te.__version=V.version);let Tn=Te.currentProgram;ft===!0&&(Tn=Bs(V,L,H),k&&V.isNodeMaterial&&k.onUpdateProgram(V,Tn,Te));let Yn=!1,xi=!1,ar=!1;const yt=Tn.getUniforms(),Nt=Te.uniforms;if(_.useProgram(Tn.program)&&(Yn=!0,xi=!0,ar=!0),V.id!==Y&&(Y=V.id,xi=!0),Te.needsLights){const Tt=rf(E.state.lightProbeGridArray,H);Te.lightProbeGrid!==Tt&&(Te.lightProbeGrid=Tt,xi=!0)}if(Yn||j!==M){_.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),yt.setValue(P,"projectionMatrix",M.projectionMatrix),yt.setValue(P,"viewMatrix",M.matrixWorldInverse);const Mi=yt.map.cameraPosition;Mi!==void 0&&Mi.setValue(P,pe.setFromMatrixPosition(M.matrixWorld)),T.logarithmicDepthBuffer&&yt.setValue(P,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&yt.setValue(P,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,xi=!0,ar=!0)}if(Te.needsLights&&(an.state.sunShadowMap.length>0&&yt.setValue(P,"sunShadowMap",an.state.sunShadowMap,Z),an.state.directionalShadowMap.length>0&&yt.setValue(P,"directionalShadowMap",an.state.directionalShadowMap,Z),an.state.spotShadowMap.length>0&&yt.setValue(P,"spotShadowMap",an.state.spotShadowMap,Z),an.state.pointShadowMap.length>0&&yt.setValue(P,"pointShadowMap",an.state.pointShadowMap,Z)),H.isSkinnedMesh){yt.setOptional(P,H,"bindMatrix"),yt.setOptional(P,H,"bindMatrixInverse");const Tt=H.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),yt.setValue(P,"boneTexture",Tt.boneTexture,Z))}H.isBatchedMesh&&(yt.setOptional(P,H,"batchingTexture"),yt.setValue(P,"batchingTexture",H._matricesTexture,Z),yt.setOptional(P,H,"batchingIdTexture"),yt.setValue(P,"batchingIdTexture",H._indirectTexture,Z),yt.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&yt.setValue(P,"batchingColorTexture",H._colorsTexture,Z));const Si=X.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&U.update(H,X,Tn),(xi||Te.receiveShadow!==H.receiveShadow)&&(Te.receiveShadow=H.receiveShadow,yt.setValue(P,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&L.environment!==null&&(Nt.envMapIntensity.value=L.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=wx()),xi){if(yt.setValue(P,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&af(Nt,ar),be&&V.fog===!0&&Ne.refreshFogUniforms(Nt,be),Ne.refreshMaterialUniforms(Nt,V,te,K,E.state.transmissionRenderTarget[M.id]),Te.needsLights&&Te.lightProbeGrid){const Tt=Te.lightProbeGrid;Nt.probesSH.value=Tt.texture,Nt.probesMin.value.copy(Tt.boundingBox.min),Nt.probesMax.value.copy(Tt.boundingBox.max),Nt.probesResolution.value.copy(Tt.resolution)}Sa.upload(P,Uc(Te),Nt,Z)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Sa.upload(P,Uc(Te),Nt,Z),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&yt.setValue(P,"center",H.center),yt.setValue(P,"modelViewMatrix",H.modelViewMatrix),yt.setValue(P,"normalMatrix",H.normalMatrix),yt.setValue(P,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){const Tt=V.uniformsGroups;for(let Mi=0,or=Tt.length;Mi<or;Mi++){const Oc=Tt[Mi];se.update(Oc,Tn),se.bind(Oc,Tn)}}return Tn}function af(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function of(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(M,L,X){const V=W.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),W.get(M.texture).__webglTexture=L,W.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){const X=W.get(M);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,X=0){re=M,$=L,q=X;let V=null,H=!1,be=!1;if(M){const ye=W.get(M);if(ye.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(P.FRAMEBUFFER,ye.__webglFramebuffer),ie.copy(M.viewport),Ue.copy(M.scissor),Ae=M.scissorTest,_.viewport(ie),_.scissor(Ue),_.setScissorTest(Ae),Y=-1;return}else if(ye.__webglFramebuffer===void 0)Z.setupRenderTarget(M);else if(ye.__hasExternalTextures)Z.rebindTextures(M,W.get(M.texture).__webglTexture,W.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const je=M.depthTexture;if(ye.__boundDepthTexture!==je){if(je!==null&&W.has(je)&&(M.width!==je.image.width||M.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(M)}}const Re=M.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(be=!0);const De=W.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[L])?V=De[L][X]:V=De[L],H=!0):M.samples>0&&Z.useMultisampledRTT(M)===!1?V=W.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?V=De[X]:V=De,ie.copy(M.viewport),Ue.copy(M.scissor),Ae=M.scissorTest}else ie.copy(we).multiplyScalar(te).floor(),Ue.copy(Xe).multiplyScalar(te).floor(),Ae=St;if(X!==0&&(V=G),_.bindFramebuffer(P.FRAMEBUFFER,V)&&_.drawBuffers(M,V),_.viewport(ie),_.scissor(Ue),_.setScissorTest(Ae),H){const ye=W.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,ye.__webglTexture,X)}else if(be){const ye=L;for(let Re=0;Re<M.textures.length;Re++){const De=W.get(M.textures[Re]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Re,De.__webglTexture,X,ye)}}else if(M!==null&&X!==0){const ye=W.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ye.__webglTexture,X)}Y=-1};function Fc(M){const L=W.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=T.textureFormatReadable(M.format),L.__typeReadable=T.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,X,V,H,be,Ce,ye=0){if(!(M&&M.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=W.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(Re=Re[Ce]),Re){_.bindFramebuffer(P.FRAMEBUFFER,Re);try{const De=M.textures[ye],je=De.format,ot=De.type;M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ye);const Pe=Fc(De);if(Pe.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-V&&X>=0&&X<=M.height-H&&P.readPixels(L,X,V,H,ve.convert(je),ve.convert(ot),be)}finally{const De=re!==null?W.get(re).__webglFramebuffer:null;_.bindFramebuffer(P.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(M,L,X,V,H,be,Ce,ye=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=W.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(Re=Re[Ce]),Re)if(L>=0&&L<=M.width-V&&X>=0&&X<=M.height-H){_.bindFramebuffer(P.FRAMEBUFFER,Re);const De=M.textures[ye],je=De.format,ot=De.type;M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ye);const Pe=Fc(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,xt),P.bufferData(P.PIXEL_PACK_BUFFER,be.byteLength,P.STREAM_READ),P.readPixels(L,X,V,H,ve.convert(je),ve.convert(ot),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const kt=re!==null?W.get(re).__webglFramebuffer:null;_.bindFramebuffer(P.FRAMEBUFFER,kt);const Rt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Zf(P,Rt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,xt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,be),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(xt),P.deleteSync(Rt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,X=0){const V=Math.pow(2,-X),H=Math.floor(M.image.width*V),be=Math.floor(M.image.height*V),Ce=L!==null?L.x:0,ye=L!==null?L.y:0;Z.setTexture2D(M,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,Ce,ye,H,be),_.unbindTexture()},this.copyTextureToTexture=function(M,L,X=null,V=null,H=0,be=0){let Ce,ye,Re,De,je,ot,Pe,xt,kt;const Rt=M.isCompressedTexture?M.mipmaps[be]:M.image;if(X!==null)Ce=X.max.x-X.min.x,ye=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,je=X.min.y,ot=X.isBox3?X.min.z:0;else{const Nt=Math.pow(2,-H);Ce=Math.floor(Rt.width*Nt),ye=Math.floor(Rt.height*Nt),M.isDataArrayTexture?Re=Rt.depth:M.isData3DTexture?Re=Math.floor(Rt.depth*Nt):Re=1,De=0,je=0,ot=0}V!==null?(Pe=V.x,xt=V.y,kt=V.z):(Pe=0,xt=0,kt=0);const Et=ve.convert(L.format),en=ve.convert(L.type);let Te;L.isData3DTexture?(Z.setTexture3D(L,0),Te=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Z.setTexture2DArray(L,0),Te=P.TEXTURE_2D_ARRAY):(Z.setTexture2D(L,0),Te=P.TEXTURE_2D),_.activeTexture(P.TEXTURE0),_.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),_.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),_.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);const an=_.getParameter(P.UNPACK_ROW_LENGTH),ft=_.getParameter(P.UNPACK_IMAGE_HEIGHT),Tn=_.getParameter(P.UNPACK_SKIP_PIXELS),Yn=_.getParameter(P.UNPACK_SKIP_ROWS),xi=_.getParameter(P.UNPACK_SKIP_IMAGES);_.pixelStorei(P.UNPACK_ROW_LENGTH,Rt.width),_.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Rt.height),_.pixelStorei(P.UNPACK_SKIP_PIXELS,De),_.pixelStorei(P.UNPACK_SKIP_ROWS,je),_.pixelStorei(P.UNPACK_SKIP_IMAGES,ot);const ar=M.isDataArrayTexture||M.isData3DTexture,yt=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){const Nt=W.get(M),Si=W.get(L),Tt=W.get(Nt.__renderTarget),Mi=W.get(Si.__renderTarget);_.bindFramebuffer(P.READ_FRAMEBUFFER,Tt.__webglFramebuffer),_.bindFramebuffer(P.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let or=0;or<Re;or++)ar&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,W.get(M).__webglTexture,H,ot+or),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,W.get(L).__webglTexture,be,kt+or)),P.blitFramebuffer(De,je,Ce,ye,Pe,xt,Ce,ye,P.DEPTH_BUFFER_BIT,P.NEAREST);_.bindFramebuffer(P.READ_FRAMEBUFFER,null),_.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||W.has(M)){const Nt=W.get(M),Si=W.get(L);_.bindFramebuffer(P.READ_FRAMEBUFFER,F),_.bindFramebuffer(P.DRAW_FRAMEBUFFER,z);for(let Tt=0;Tt<Re;Tt++)ar?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nt.__webglTexture,H,ot+Tt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Nt.__webglTexture,H),yt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Si.__webglTexture,be,kt+Tt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Si.__webglTexture,be),H!==0?P.blitFramebuffer(De,je,Ce,ye,Pe,xt,Ce,ye,P.COLOR_BUFFER_BIT,P.NEAREST):yt?P.copyTexSubImage3D(Te,be,Pe,xt,kt+Tt,De,je,Ce,ye):P.copyTexSubImage2D(Te,be,Pe,xt,De,je,Ce,ye);_.bindFramebuffer(P.READ_FRAMEBUFFER,null),_.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else yt?M.isDataTexture||M.isData3DTexture?P.texSubImage3D(Te,be,Pe,xt,kt,Ce,ye,Re,Et,en,Rt.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(Te,be,Pe,xt,kt,Ce,ye,Re,Et,Rt.data):P.texSubImage3D(Te,be,Pe,xt,kt,Ce,ye,Re,Et,en,Rt):M.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,be,Pe,xt,Ce,ye,Et,en,Rt.data):M.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,be,Pe,xt,Rt.width,Rt.height,Et,Rt.data):P.texSubImage2D(P.TEXTURE_2D,be,Pe,xt,Ce,ye,Et,en,Rt);_.pixelStorei(P.UNPACK_ROW_LENGTH,an),_.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ft),_.pixelStorei(P.UNPACK_SKIP_PIXELS,Tn),_.pixelStorei(P.UNPACK_SKIP_ROWS,Yn),_.pixelStorei(P.UNPACK_SKIP_IMAGES,xi),be===0&&L.generateMipmaps&&P.generateMipmap(Te),_.unbindTexture()},this.initRenderTarget=function(M){W.get(M).__webglFramebuffer===void 0&&Z.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Z.setTextureCube(M,0):M.isData3DTexture?Z.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Z.setTexture2DArray(M,0):Z.setTexture2D(M,0),_.unbindTexture()},this.resetState=function(){$=0,q=0,re=null,_.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}const Cx={fps:24,playbackRate:1,verseChange:.6},fc={"zh-TW":{preparing:"正在準備城堡插畫",finished:"城堡插畫已完成。",description:"花邊書頁上，鉛筆逐漸畫出城堡，再為屋頂、牆面與花園上色，最後停留在完成的插畫。"},en:{preparing:"Preparing the castle illustration",finished:"The castle illustration is complete.",description:"Inside an ornamental border, a pencil sketches a castle, colors its roofs, walls and garden, then rests on the completed illustration."}},ds={duration:1150,intensity:.88,size:.035,color:[.9,.79,.6]},Nl={source:"https://www.instagram.com/peirytale2026/p/DU_OxSqgW38/","zh-TW":{lines:[`拿起畫筆和針線
將心中的喜愛化為現實`,`用自己的步伐前進
讓日常翩翩起舞`]},en:{lines:[`I pick up brush, needle and thread
and bring what I love to life`,`I walk at my own pace
and let my days dance`]}},gd=`
vec3 pageFilmTransmission(vec3 encoded){
 vec3 delta=(encoded*255.-128.)/127.;
 delta*=smoothstep(vec3(.7/127.),vec3(1.7/127.),abs(delta));
 return max(vec3(0.),vec3(1.)+delta);
}
vec3 pageFilmRawTransmission(vec3 srgb){
 vec3 lin=mix(srgb/12.92,pow((srgb+.055)/1.055,vec3(2.4)),step(vec3(.04045),srgb));
 vec3 encoded=clamp((128.+127.*(lin/vec3(.9911021,.8962694,.8069523)-1.))/255.,0.,1.);
 return pageFilmTransmission(encoded);
}`,_d=`
uniform float completionProgress;
float completionStar(vec2 uv,vec2 center,float delay){
 float t=clamp(completionProgress*1.3-delay,0.,1.);
 float envelope=smoothstep(.025,.22,t)*(1.-smoothstep(.66,1.,t));
 vec2 d=abs((uv-center)*vec2(1.,.7));
 float size=${ds.size.toFixed(4)}*(.82+.18*sin(3.14159265*t));
 // Tapered diamond arms retain a visible width on a phone, unlike the
 // old subpixel exponential lines. A warm halo softens their clear edges.
 vec2 q=d/size;
 float vertical=max(0.,1.-q.x/.13-q.y/.95);
 float horizontal=max(0.,1.-q.y/.13-q.x/.95);
 float rays=pow(max(vertical,horizontal),1.25);
 float core=exp(-dot(q,q)/.025);
 float halo=.07*exp(-dot(q,q)/.52);
 return envelope*(core*.40+rays*.90+halo);
}
vec3 castleCompletionColor(vec3 base,vec2 uv){
 if(completionProgress<0.||completionProgress>=1.)return base;
 float glint=completionStar(uv,vec2(.49,.79),0.)+completionStar(uv,vec2(.28,.53),.06)+completionStar(uv,vec2(.74,.54),.12)+completionStar(uv,vec2(.51,.61),.18)+completionStar(uv,vec2(.37,.25),.21)+completionStar(uv,vec2(.68,.29),.24);
 // Blend a bounded champagne pigment instead of adding HDR white light.
 // Even the star core retains its warm hue on the pale paper/paint.
 float coverage=min(.88,glint*${ds.intensity.toFixed(3)});
 return mix(base,vec3(${ds.color.map(i=>i.toFixed(3)).join(",")}),coverage);
}`;class Ax{constructor(e,t,{background:n,foreground:r,completionProgress:s}){this.renderer=e,this.blocks=t,this.background=n,this.foreground=r,this.valid=!1,this.uvScene=new Rl;const a=e.getContext(),o=a.getInternalformatParameter(a.RENDERBUFFER,a.RGBA16F,a.SAMPLES);this.samples=Math.max(0,...Array.from(o||[]).filter(l=>l<=4)),this.proxies=t.map((l,c)=>{const h=new cn({uniforms:{pageSide:{value:c?1:-1}},vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float pageSide;varying vec2 p;void main(){gl_FragColor=vec4(.5+pageSide*p.x*.5,p.y,0.,1.);}",blending:ti,toneMapped:!1}),d=new cn({visible:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){discard;}"}),u=new It(l.geometry,[h,d,d]);return u.matrixAutoUpdate=!1,u.frustumCulled=!1,this.uvScene.add(u),u}),this.scene=new Rl,this.camera=new dc,this.geometry=new tr(2,2),this.material=new cn({uniforms:{light:{value:null},coordinates:{value:null},film:{value:null},raw:{value:0},completionProgress:s},vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D light,coordinates,film;uniform float raw;varying vec2 p;${gd}${_d}
void main(){vec4 book=texture2D(light,p);vec3 color=book.rgb/max(book.a,.00001);vec4 uv=texture2D(coordinates,p);if(uv.a>.5){vec3 filmSample=texture2D(film,uv.rg).rgb;color*=raw>.5?pageFilmRawTransmission(filmSample):pageFilmTransmission(filmSample);color=castleCompletionColor(color,uv.rg);}gl_FragColor=vec4(color,book.a);
#include <colorspace_fragment>
}`,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1}),this.scene.add(new It(this.geometry,this.material))}invalidate(){this.valid=!1}render(e,t,n,r=!1){var p,y;const s=this.renderer,a=s.getDrawingBufferSize(new ae);(!this.light||this.light.width!==a.x||this.light.height!==a.y)&&((p=this.light)==null||p.dispose(),(y=this.coordinates)==null||y.dispose(),this.light=new sn(a.x,a.y,{type:_n,samples:this.samples,generateMipmaps:!1}),this.light.texture.colorSpace=Nr,this.coordinates=new sn(a.x,a.y,{type:_n,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),this.coordinates.texture.colorSpace=zn,this.valid=!1);const o=s.getRenderTarget(),l=s.getClearColor(new it),c=s.getClearAlpha(),h=s.autoClear,d=s.shadowMap.needsUpdate,u=s.shadowMap.autoUpdate,f=this.foreground.map(w=>w.visible),g=this.background.map(w=>w.visible),S=this.blocks.map(w=>w.material[0].userData.pageFilm.enabled),m=S.map(w=>w.value);try{s.autoClear=!0,this.valid||(S.forEach(w=>w.value=0),this.background.forEach(w=>w.visible=!1),s.setClearColor(0,0),s.setRenderTarget(this.light),s.render(e,t),S.forEach((w,x)=>w.value=m[x]),this.background.forEach((w,x)=>w.visible=g[x]),e.updateMatrixWorld(!0),this.proxies.forEach((w,x)=>w.matrix.copy(this.blocks[x].matrixWorld)),s.setRenderTarget(this.coordinates),s.render(this.uvScene,t),this.material.uniforms.light.value=this.light.texture,this.material.uniforms.coordinates.value=this.coordinates.texture,this.valid=!0),s.setRenderTarget(o),s.setClearColor(l,c),this.foreground.forEach(w=>w.visible=!1),s.shadowMap.needsUpdate=!1,s.shadowMap.autoUpdate=!1,s.render(e,t),this.foreground.forEach((w,x)=>w.visible=f[x]),this.material.uniforms.film.value=n,this.material.uniforms.raw.value=r?1:0,s.autoClear=!1,s.render(this.scene,this.camera)}finally{S.forEach((w,x)=>w.value=m[x]),this.background.forEach((w,x)=>w.visible=g[x]),this.foreground.forEach((w,x)=>w.visible=f[x]),s.setRenderTarget(o),s.setClearColor(l,c),s.autoClear=h,s.shadowMap.autoUpdate=u,s.shadowMap.needsUpdate=d}}dispose(){var e,t;(e=this.light)==null||e.dispose(),(t=this.coordinates)==null||t.dispose(),this.proxies.forEach(n=>new Set(n.material).forEach(r=>r.dispose())),this.geometry.dispose(),this.material.dispose()}}const Ra={scale:1,center:.5,lift:0},Rx=1500,Pa=(i,e,t)=>Math.max(e,Math.min(t,i)),Ds=(i,e)=>i<700&&e>i;function La(i,e){const t=Pa(e/2-.02,0,.5);return Pa(i,t,1-t)}function vd(i,e,t,n,r,s){if(!Ds(i,e)||!(r!=null&&r.chapter))return Ra;const a=r.chapter==="workshop"?.6:.62,o=Math.max(1,Math.min(i/(t*a),(e-190)/n));if(o===1)return Ra;const l=i/(t*o);if(r.center!=null)return{scale:o,center:La(r.center,l),lift:26};let c=.5;if(r.chapter==="text"&&(c=Math.max(.5,1.025-l/2)),r.chapter==="workshop"){const h=r.subject??.5,d=l*.1;if(c=r.instant?h:Pa(s.center,h-d,h+d),r.object){const u=Math.min(h,r.object[0]),f=Math.max(h,r.object[1]),g=l*.45;f-u<=g*2&&(c=Pa(c,f-g,u+g))}c=La(c,l)}return{scale:o,center:c,lift:26}}function Px(i,e,t){if(t===1)return e;const n=.8,r=t<n?t**2/n:1-(1-t)**2/(1-n);return{scale:i.scale+(e.scale-i.scale)*r,center:i.center+(e.center-i.center)*r,lift:i.lift+(e.lift-i.lift)*r}}function Lx(i,e,t){const n=e.center-i.center;return Math.abs(n)<9e-4?e:{...e,center:i.center+n*(1-Math.exp(-t/105))}}const Vr=5.7/21.5,Dx=15.4*Vr,xd=21.5*Vr,Da=.8*Vr,Sd=.3*Vr,Hn=14.7*Vr,$i=xd-2*Sd,Md=-2.04,Ia=.055,yd=Md-Ia+Dx,Ix=yd-Sd,pc=Ix-Hn,Is=-pc,Ua=i=>pc*(1-i),bd=.045,Ux=.045,nr=.14,Nx=.25,Va=Nx-bd,Fx=.002,Ox=.01,Ed=i=>.008+.28*i,mc=i=>Va-Fx-Ed(i),Bx=(i,e)=>nr*i+(mc(e)-Ox)*(1-i);function wd(i,e,t,n=0){const r=(nr+mc(n))/2,s=Math.PI*(1-t),a=Math.cos(s),o=Math.sin(s);return{x:Ua(t)+a*i+o*(e-nr),z:r-o*i+a*(e-r)}}function kx(i,e,t,n=0){const r=(nr+mc(n))/2;return wd(pc-i,2*r-e,t,n)}const yr=xd/2,Zh=yd,En=Md,Di=.005,Ai=i=>(i=dn.clamp(i,0,1),i*i*(3-2*i)),Es=En+.02,zx=Es+Da,ws=i=>i>Es&&i<zx?Math.sin(Math.PI*(i-Es)/Da)**2:0,mn=i=>Zh-Di+(En-Zh+Di)*i;function Vx(i){const e=Ia,t=Math.PI*e/2,n=.6-2*e,r=i*(2*t+n);if(r<t){const a=r/e;return new ae(En-e*Math.sin(a),.25-e+e*Math.cos(a))}if(r<t+n)return new ae(En-e,.25-e-(r-t));const s=(r-t-n)/e;return new ae(En-e*Math.cos(s),-.35+e-e*Math.sin(s))}function Ts(i,e,t,n=0){const r=kx(i,e,t,n);return new ae(r.x,r.z)}function Hx(i,e,t=0){const n=Ts(En,.25,e,t),r=new ae(En+Is*e,-.35),s=.6-2*Ia+Math.PI*Ia,a=dn.lerp(s,.12,e),o=-Math.PI*e,l=new ae(-Math.cos(o)*a,Math.sin(o)*a),c=new ae(a,0),h=i*i,d=h*i,u=n.multiplyScalar(2*d-3*h+1).addScaledVector(l,d-2*h+i).addScaledVector(r,-2*d+3*h).addScaledVector(c,d-h),f=new ae(En,.25).multiplyScalar(2*d-3*h+1).addScaledVector(new ae(-s,0),d-2*h+i).addScaledVector(new ae(En,-.35),-2*d+3*h).addScaledVector(new ae(s,0),d-h);return u.addScaledVector(Vx(i).sub(f),1-e),u.y-=.015*e*Math.sin(Math.PI*i)**2,u}function Cs(i,e,t=0){if(i.part==="front"){const r=mn(i.t)+(i.cap?Di*Math.sin(i.cap):0);return Ts(r,.25-.03*ws(r),e,t)}if(i.part==="spine")return Hx(i.t,e,t);const n=mn(1-i.t)+(i.cap?Di*Math.sin(i.cap):0);return new ae(n+Is*e,-.35+.048*ws(n))}function Td(i,e=!0){return e?bd-.03*ws(i):.035+(Ux-.035)*Ai((i-En)/.3)}function Cd(i,e=!0){return e?Va:-.35+.048*ws(i)+Td(i,!1)}function Ad(i){if(i.part==="spine")return .035;const e=i.part==="front"?mn(i.t):mn(1-i.t);return Td(e,i.part==="front")}function Rd(i,e,t=0){if(i.cap)return i.part==="front"?new ae(-Math.sin(-Math.PI*e),Math.cos(-Math.PI*e)):new ae(0,-1);const n=1e-5,r=Math.max(0,i.t-n),s=Math.min(1,i.t+n),a=Cs({...i,t:s},e,t).sub(Cs({...i,t:r},e,t)).normalize();return new ae(a.y,-a.x)}function Jh(i,e,t){const n=[],r=(a,o)=>n.push([a,o]);r(i,-e+t),r(i,e-t);const s=(a,o,l)=>{for(let c=1;c<=6;c++){const h=l+c*Math.PI/12;r(a+t*Math.cos(h),o+t*Math.sin(h))}};return s(i-t,e-t,0),r(-i+t,e),s(-i+t,e-t,Math.PI/2),r(-i,-e+t),s(-i+t,-e+t,Math.PI),r(i-t,-e),s(i-t,-e+t,Math.PI*1.5),n[n.length-1]=[...n[0]],n}function Pd(){const i=[];for(let o=6;o>=1;o--)i.push({part:"front",t:0,cap:(Math.PI/2-.001)*o/6});const e=new Set(Array.from({length:65},(o,l)=>l/64));for(let o=0;o<=20;o++)e.add(.88+o*.12/20);const t=[...e].sort((o,l)=>o-l);for(const o of t)i.push({part:"front",t:o});for(let o=1;o<=40;o++)i.push({part:"spine",t:o/40});for(const o of[...t].reverse().map(l=>1-l).slice(1))i.push({part:"back",t:o});for(let o=1;o<=6;o++)i.push({part:"back",t:1,cap:(Math.PI/2-.001)*o/6});let n=0,r;for(const o of i){const l=Cs(o,0);r&&!o.cap&&r.part!==void 0&&(n+=l.distanceTo(r.position)),o.distance=n,r={position:l,part:o.part}}const s=n;for(const o of i)o.u=o.distance/s;const a=(o,l)=>i.filter(c=>c.part===o&&!c.cap).reduce((c,h)=>Math.abs(mn(o==="front"?c.t:1-c.t)-l)<Math.abs(mn(o==="front"?h.t:1-h.t)-l)?c:h);return{rows:i,total:s,joins:[a("front",Es+Da/2).u,a("back",Es+Da/2).u]}}const Gx=Pd().rows.filter(i=>!i.cap&&(i.part==="spine"||(i.part==="front"?mn(i.t):mn(1-i.t))<=En+.025));function Ld(i,e=0){const t=dn.clamp(i,0,1);return Gx.map(n=>{const r=Ad(n),s=n.part==="front"?new ae(-Math.sin(Math.PI*t),Math.cos(Math.PI*t)):Rd(n,t,e),a=n.part==="front"?Ts(mn(n.t),Va,t,e):Cs(n,t,e).addScaledVector(s,-r);return{x:a.x,z:a.y,nx:s.x,nz:s.y,wall:r,part:n.part,t:n.t}})}class Wx{constructor(){const{rows:e,total:t,joins:n}=Pd();this.rows=e,this.length=t,this.joins=n,this.ringSize=Jh(.07,yr,Di).length;const r=e.length*this.ringSize+2,s=new Float32Array(r*3),a=new Float32Array(r*2),o=new Float32Array(r*2),l=new Float32Array(r),c=new Float32Array(r),h=[];e.forEach((S,m)=>{for(let p=0;p<this.ringSize;p++){const y=m*this.ringSize+p;a[y*2]=S.u,o[y*2]=S.u*t}});for(let S=0;S<e.length-1;S++)for(let m=0;m<this.ringSize-1;m++){const p=S*this.ringSize+m,y=p+this.ringSize;h.push(p,p+1,y,y,p+1,y+1)}const d=r-2,u=r-1,f=(e.length-1)*this.ringSize;for(let S=0;S<this.ringSize-1;S++)h.push(d,S+1,S),h.push(u,f+S,f+S+1);a[d*2]=0,a[d*2+1]=.5,a[u*2]=1,a[u*2+1]=.5;const g=new qt;g.setAttribute("position",new Jt(s,3).setUsage(Jl)),g.setAttribute("uv",new Jt(a,2)),g.setAttribute("clothUv",new Jt(o,2)),g.setAttribute("innerLining",new Jt(l,1)),g.setAttribute("innerEndpaper",new Jt(c,1)),g.setIndex(h),this.geometry=g,this.readingCrop={value:0},this.material=new Li({color:12506075,roughness:.97,metalness:0}),this.material.onBeforeCompile=S=>{S.uniforms.readingCrop=this.readingCrop,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 clothUv;attribute float innerLining;attribute float innerEndpaper;varying float vInnerLining;varying float vInnerEndpaper;varying vec2 vCloth;varying float clothX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCloth=clothUv;clothX=position.x;vInnerLining=innerLining;vInnerEndpaper=innerEndpaper;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying float vInnerEndpaper;varying float vInnerLining;varying vec2 vCloth;varying float clothX;uniform float readingCrop;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(readingCrop>.5&&clothX<-.045)discard;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009134,.025187,.082283),vInnerLining);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.0075,.0075,.0086),vInnerEndpaper);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    vec2 thread=vec2(vCloth.x*880.,vCloth.y*10053.09649);
    float coverage=1.-smoothstep(.5,2.,max(fwidth(thread.x),fwidth(thread.y)));
    if(coverage>.001){
    float relief=.00022*sin(thread.x)*sin(thread.y)*coverage;
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    vec3 rx=cross(dy,normal),ry=cross(normal,dx);
    float determinant=dot(dx,rx);
    vec3 gradient=sign(determinant)*(dFdx(relief)*rx+dFdy(relief)*ry);
    normal=normalize(max(abs(determinant),1e-8)*normal-gradient);
    }`)},this.material.customProgramCacheKey=()=>"continuous-cotton-case-inner-binding-v3",this.mesh=new It(g,this.material),this.mesh.name="continuous-cloth-case",this.mesh.userData.clothContinuous=!0,this.update(0)}setReadingLeaf(e){this.readingCrop.value=e?1:0}update(e,t=0){const n=dn.clamp(e,0,1);if(this.progress===n&&this.stackAmount===t&&this.geometry.boundingBox)return;this.progress=n,this.stackAmount=t;const r=this.geometry.attributes.position,s=this.geometry.attributes.uv,a=this.geometry.attributes.clothUv,o=this.geometry.attributes.innerLining,l=this.geometry.attributes.innerEndpaper;this.rows.forEach((h,d)=>{const u=Cs(h,n,t),f=Rd(h,n,t),g=Ad(h)/2,S=mn(h.t)+(h.cap?Di*Math.sin(h.cap):0),m=(.25-.03*ws(S)+Va)/2,p=h.part==="front"?Ts(S,m,n,t):u.clone().addScaledVector(f,-g);if(!h.section){const b=h.cap?Di*(1-Math.cos(h.cap)):0,E=Math.min(Di,g*.45)*(h.cap?Math.cos(h.cap):1);h.section=Jh(g-b,yr-b,E),h.loopLength=h.section.reduce((A,[v,C],R)=>R?A+Math.hypot(v-h.section[R-1][0],C-h.section[R-1][1]):0,0)}const y=h.section,w=h.loopLength;let x=0;if(y.forEach(([b,E],A)=>{const v=d*this.ringSize+A;if(h.part==="front"){const F=Ts(S,m+b,n,t);r.setXYZ(v,F.x,E,F.y)}else r.setXYZ(v,p.x+f.x*b,E,p.y+f.y*b);if(this.initialized)return;const C=h.part==="spine"?0:h.part==="front"?mn(h.t)-En:mn(1-h.t)-En,R=Math.abs(b+g)<1e-8;o.setX(v,R&&!h.cap?1-Ai(C/.055):0),l.setX(v,R&&h.part==="front"&&!h.cap?Ai(C/.025)*(1-Ai((C-.11)/.05)):0),A&&(x+=Math.hypot(b-y[A-1][0],E-y[A-1][1]));const I=(g-b)*Ai((Math.abs(E)-yr+.16)/.16)*Math.sign(E),k=h.cap?1:h.part==="front"?1-Ai(h.t*4.1/.12):h.part==="back"?1-Ai((1-h.t)*4.1/.12):0,G=(g-b)*(h.part==="front"?-1:1)*k/this.length;s.setX(v,h.u+G),s.setY(v,(E+yr+I)/(2*yr)),a.setY(v,x/w)}),d===0||d===this.rows.length-1){const b=r.count-(d===0?2:1);r.setXYZ(b,p.x,0,p.y),this.initialized||s.setX(b,h.u+g*(h.part==="front"?-1:1)/this.length)}}),r.needsUpdate=!0,this.initialized||(s.needsUpdate=!0,a.needsUpdate=!0,o.needsUpdate=!0,l.needsUpdate=!0,this.initialized=!0),this.geometry.computeVertexNormals();const c=this.geometry.attributes.normal;for(let h=0;h<this.rows.length;h++){const d=h*this.ringSize,u=d+this.ringSize-1,f=new D().fromBufferAttribute(c,d).add(new D().fromBufferAttribute(c,u)).normalize();c.setXYZ(d,f.x,f.y,f.z),c.setXYZ(u,f.x,f.y,f.z)}c.needsUpdate=!0,this.geometry.computeBoundingBox(),this.geometry.computeBoundingSphere()}setImages(e,t,n,r=4){var S;const a=Math.ceil(this.length*1024/(2*yr)),o=document.createElement("canvas");o.width=a,o.height=1024;const l=o.getContext("2d"),c=this.joins.map(m=>Math.round(m*a)),h=[0,...c,a];[e,t,n].forEach((m,p)=>{l.save(),l.translate(h[p+1],0),l.scale(-1,1),l.drawImage(m,0,0,h[p+1]-h[p],1024),l.restore()});const d=l.getImageData(0,0,a,1024),u=d.data.slice(),f=12;for(const m of c)for(let p=-f;p<=f;p++){const y=Ai((p+f)/(2*f));for(let w=0;w<1024;w++)for(let x=0;x<3;x++){const b=(w*a+m-1-Math.abs(p))*4+x,E=(w*a+m+Math.abs(p))*4+x;d.data[(w*a+m+p)*4+x]=u[b]*(1-y)+u[E]*y}}l.putImageData(d,0,0);const g=new es(o);g.colorSpace=Zt,g.anisotropy=r,g.wrapS=g.wrapT=Ea,(S=this.material.map)==null||S.dispose(),this.material.map=g,this.material.color.set(16777215),this.material.needsUpdate=!0,this.atlas=o}}function Dd(){const i=new sc;return i.moveTo(0,.04),i.bezierCurveTo(-.24,.28,-.34,-.07,0,-.28),i.bezierCurveTo(.34,-.07,.24,.28,0,.04),i}function Xx(){const i=Dd().getSpacedPoints(80).slice(0,-1),e=i.length,t=12,n=[0,-.02,.13,0,-.02,-.13],r=[],s=[[],[]];for(let o=0;o<2;o++)for(let l=1;l<=t;l++){if(o===1&&l===t){s[o].push(s[0][t-1]);continue}const c=l/t,h=[];for(const d of i)h.push(n.length/3),n.push(d.x*c,-.02+(d.y+.02)*c,(o?-1:1)*.13*Math.sqrt(1-c*c));s[o].push(h)}for(let o=0;o<2;o++){const l=(c,h,d)=>r.push(...o?[c,d,h]:[c,h,d]);for(let c=0;c<e;c++)l(o,s[o][0][c],s[o][0][(c+1)%e]);for(let c=1;c<t;c++)for(let h=0;h<e;h++){const d=s[o][c-1][h],u=s[o][c-1][(h+1)%e],f=s[o][c][h],g=s[o][c][(h+1)%e];l(d,f,u),l(u,f,g)}}const a=new qt;return a.type="HeartBeadGeometry",a.setAttribute("position",new At(n,3)),a.setIndex(r),a.computeVertexNormals(),a}function qx(){const t=new Uint8Array(32768);for(let r=0;r<64;r++)for(let s=0;s<128;s++){const a=s/128,o=r/64,l=Math.exp(-(((a-.28)/.065)**2))*Math.exp(-(((o-.48)/.32)**2)),c=Math.exp(-(((a-.73)/.19)**2))*Math.exp(-(((o-.38)/.45)**2)),h=Math.round(255*Math.min(1,.17+.78*l+.34*c)),d=(r*128+s)*4;t[d]=h,t[d+1]=h,t[d+2]=Math.min(255,h+3),t[d+3]=255}const n=new Yu(t,128,64);return n.mapping=ma,n.colorSpace=Zt,n.needsUpdate=!0,n}function ha(i,e,t){const n=new rc(i.map(h=>new D(...h))),r=n.getLength(),s=[],a=[],o=[],l=44;for(let h=0;h<=l;h++){const d=h/l,u=n.getPoint(d),f=n.getTangent(d),g=new D(-f.y,f.x,0).normalize().multiplyScalar(e/2);for(const S of[-1,1]){const m=u.clone().addScaledVector(g,S);s.push(...m),a.push((S+1)/2,d*r)}if(h<l){const S=h*2;o.push(S,S+1,S+2,S+1,S+3,S+2)}}const c=new qt;return c.setAttribute("position",new At(s,3)),c.setAttribute("uv",new At(a,2)),c.setIndex(o),c.computeVertexNormals(),new It(c,t)}function Id(i,e=!1){const t=e?-.9:-1.91;return new D(t+Is*i,-2.85,Cd(t,!1)+.0125)}function Yx(i){const e=new Xi;e.name="book-marker",e.position.copy(Id(0));const t=qx(),n=new sa({color:10273759,roughness:.44,metalness:.05,sheen:.85,sheenRoughness:.28,sheenColor:new it(15135999),envMap:t,envMapIntensity:.42,side:Qn});n.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec2 ribbonUv;
varying vec3 ribbonViewNormal;`).replace("#include <uv_vertex>",`#include <uv_vertex>
ribbonUv=uv;
ribbonViewNormal=normalize(normalMatrix*normal);`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 ribbonUv;
varying vec3 ribbonViewNormal;`).replace("#include <color_fragment>",`#include <color_fragment>
    float u=ribbonUv.x,v=ribbonUv.y;
    float edge=smoothstep(0.,.22,u)*smoothstep(1.,.78,u);
    float warp=.65*sin(u*18.85+sin(v*16.)*.35)+.35*sin(u*37.7);
    float weft=sin(v*170.+u*9.);
    float fibers=(.085*warp+.045*weft)*edge;
    float crown=sin(clamp(u,0.,1.)*3.14159265);
    vec3 n=normalize(ribbonViewNormal);
    float slopeLight=pow(clamp(dot(n,normalize(vec3(-.38,.45,.81))),0.,1.),3.);
    float ribbonGlint=pow(clamp(.5+.5*sin(v*7.8+n.x*2.4+n.y*1.8),0.,1.),2.6)*crown;
    float selvedge=.86+.14*edge;
    diffuseColor.rgb*=selvedge+fibers;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.97,1.),(.22*ribbonGlint+.14*slopeLight*crown)*(.82+.18*warp));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
    float silkVar=.5+.5*sin(ribbonUv.x*22.)*cos(ribbonUv.y*130.);
    roughnessFactor=clamp(roughnessFactor-.10*sin(clamp(ribbonUv.x,0.,1.)*3.14159265)+.06*(silkVar-.5),.24,.68);`)},n.customProgramCacheKey=()=>"silk-ribbon-v1";const r=[[0,-.02,0],[-.38,-.17,.035],[-.24,-.43,-.025],[-.56,-.65,0]],s=.5097738310604516,a=new rc(r.map(v=>new D(...v))).getLength(),o=2*s/a,l=r.map(([v,C,R])=>[v*o,-.02+(C+.02)*o,R*o]),c=ha(l,.043,n);c.name="woven-ribbon",e.add(c),e.userData.ribbonLength=2*s;const h=l.at(-1),d=new Qu(new D(.06,-.5,0),new D(.06,-1.16,0)),u=new It(new hc(d,1,.007,6,!1),n);u.name="bead-thread",e.add(u);const f=new sa({color:16119280,roughness:.19,metalness:.08,clearcoat:1,clearcoatRoughness:.12,iridescence:.16,iridescenceIOR:1.3,envMap:t,envMapIntensity:1.1}),g=Dd(),S=Xx(),m=[["pearl",-.55,.047],["blue-heart",-.667,.32],["pearl",-.797,.054],["pink-heart",-.937,.31],["pearl",-1.06,.041]];e.userData.beadOrder=m.map(([v])=>v);for(const[v,C,R]of m){const I=v==="pearl",k=I?f:new sa({color:v==="blue-heart"?8229589:14651052,roughness:.12,metalness:0,transparent:!0,opacity:.68,depthWrite:!1,clearcoat:1,clearcoatRoughness:.07,envMap:t,envMapIntensity:1.25}),G=new It(I?new lc(R,24,16):S,k);G.name=v,G.position.set(.06,C,0),I||(G.scale.setScalar(R),G.rotation.y=v==="blue-heart"?-.16:.15),e.add(G)}const p=ha([[.015,-1.13,.027],[.08,-1.107,.03],[.104,-1.15,.025],[.04,-1.17,.032],[.014,-1.13,.027]],.034,n);p.name="ribbon-knot",e.add(p);const y=ha([[.083,-1.145,.007],[.15,-1.25,.03],[.27,-1.45,.03],[.32,-1.62,.015]],.042,n);y.name="ribbon-knot-tail",e.add(y);const w=new sa({color:14738663,metalness:.95,roughness:.15,clearcoat:1,clearcoatRoughness:.08,envMap:t,envMapIntensity:1.2}),x=new It(new cc(.043,.009,8,24),w);x.position.set(.06,-1.19,.01),x.name="silver-jump-ring",e.add(x);const b=new It(new ac(g,{depth:.05,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:4,steps:1,curveSegments:24}),w);b.name="engraved-silver-heart",b.position.set(-.005,-1.42,-.015),b.rotation.z=.18,e.add(b);const E=new It(new oc(g,24),new cn({uniforms:{engraving:{value:i}},vertexShader:"varying vec2 facePoint; void main(){facePoint=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec2 facePoint; uniform sampler2D engraving;
  void main(){float x=facePoint.x+.2*facePoint.y;
   vec3 silver=mix(vec3(.28,.29,.30),vec3(.76,.77,.78),smoothstep(-.28,.22,x));
   float window=exp(-pow((x-.02)/.095,2.));float shade=exp(-pow((x+.2)/.075,2.));
   silver=clamp(silver+vec3(.36)*window-vec3(.16)*shade,0.,1.);
   vec2 markUv=vec2((facePoint.x+.23)/.46,(facePoint.y+.114)/.13);
   float cut=texture2D(engraving,markUv).a;
   float upper=texture2D(engraving,markUv+vec2(0.,.042)).a;float lower=texture2D(engraving,markUv-vec2(0.,.042)).a;
   silver=mix(silver,vec3(.09,.10,.12),cut*.98);
   silver=clamp(silver+vec3(.22)*max(0.,upper-cut)-vec3(.12)*max(0.,lower-cut),0.,1.);
   gl_FragColor=vec4(silver,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));E.position.z=.076,b.add(E);for(const v of e.children)v!==c&&(v.position.x+=h[0]-.06,v.position.y+=h[1]+.51);const A=ha([[0,.2,0],[0,-.02,0]],.043,n);return A.name="bound-ribbon",e.add(A),e}const $x=-2.004,Kh=-.05,Zx=.125*Vr,Qh=.001;function Jx(){const i=Ld(0).length-1,e=[];for(let a=0;a<i;a++)for(let o=0;o<4;o++){const l=a*4+o,c=a*4+(o+1)%4,h=l+4,d=c+4;e.push(l,c,h,c,d,h)}e.push(0,2,1,0,3,2);const t=i*4;e.push(t,t+1,t+2,t,t+2,t+3);const n=new qt;n.setAttribute("position",new Jt(new Float32Array((i+1)*4*3),3).setUsage(Jl)),n.setIndex(e);const r=new Li({color:1584209,roughness:.96,polygonOffset:!0,polygonOffsetFactor:4,polygonOffsetUnits:4}),s=new It(n,r);return s.name="navy-spine-backing",s.userData.segments=i,Ud(s,0),s}function Ud(i,e,{amount:t=0}={}){const n=dn.clamp(e,0,1),r=Zx,s=$i/2+.02,a=Ld(n,t);i.position.set($x+Is*n,0,Kh);const o=i.geometry.attributes.position,l=[];a.forEach((c,h)=>{const d=Qh+r/2;l.push([c.x+c.nx*d,c.z+c.nz*d]);for(let u=0;u<4;u++){const f=Qh+(u<2?r:0);o.setXYZ(h*4+u,c.x+c.nx*f-i.position.x,u===1||u===2?s:-s,c.z+c.nz*f-Kh)}}),i.userData.profile=l,i.userData.thickness=r,i.userData.progress=n,o.needsUpdate=!0,i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}const jh=()=>nr,eu=()=>0;function Kx(i,e=88){const t=Hn/e,n=Math.PI*i;if(i===0||i===1)return Array.from({length:e+1},(s,a)=>({x:(i===0?1:-1)*a*t,z:jh(),angle:i===0?0:Math.PI}));const r=[{x:0,z:jh(),angle:Math.PI*i+Math.atan(eu())*Math.cos(Math.PI*i)}];for(let s=1;s<=e;s++){const a=(s-.5)*t,o=eu(),l=n+Math.atan(o)*Math.cos(n)+Math.sin(n)*(.72*a/Hn-.4),c=t*Math.sqrt(1+o*o),h=r[s-1];r.push({x:h.x+c*Math.cos(l),z:h.z+c*Math.sin(l),angle:l})}return r}const Fl=.9,Nd=-Math.sqrt(1-Fl*Fl),Fd=.95;function Uo({thickness:i=.006,block:e=!1,segments:t=88,rows:n=20,cornerOnly:r=!1}={}){const s=n,a=Math.min(n,Math.ceil(Fd/(-Nd*$i)*n)+2),o=r&&!e&&a<n?Array.from({length:a+2},(y,w)=>w<=a?w/s:1):null;o&&(n=o.length-1);const l=(t+1)*(n+1),c=2*(t+n),h=l*2+c*2,d=new Float32Array(h*3),u=new Float32Array(h*2*2),f=[];for(let y=0;y<2;y++)for(let w=0;w<=n;w++)for(let x=0;x<=t;x++){const b=y*l+w*(t+1)+x;u[b*2]=y?1-x/t:x/t,u[b*2+1]=(o==null?void 0:o[w])??w/n}for(let y=0;y<2;y++){const w=f.length;for(let x=0;x<n;x++)for(let b=0;b<t;b++){const E=y*l+x*(t+1)+b,A=E+1,v=E+t+1,C=v+1;y?f.push(E,v,A,A,v,C):f.push(E,A,v,A,C,v)}if(!y)var g=f.length-w}const S=f.length,m=[];for(let y=0;y<=t;y++)m.push(y);for(let y=1;y<=n;y++)m.push(y*(t+1)+t);for(let y=t-1;y>=0;y--)m.push(n*(t+1)+y);for(let y=n-1;y>0;y--)m.push(y*(t+1));for(let y=0;y<m.length;y++){const w=l*2+y,x=l*2+(y+1)%m.length;f.push(w,w+c,x,x,w+c,x+c)}const p=new qt;return p.setAttribute("position",new Jt(d,3).setUsage(Jl)),p.setAttribute("uv",new Jt(u,2)),p.setIndex(f),p.addGroup(0,g,0),p.addGroup(g,g,1),p.addGroup(S,f.length-S,2),p.userData={thickness:i,block:e,segments:t,rows:n,rowFractions:o,count:l,rim:m,rimCount:c},Ri(p,0),p}function Qx(i,e,t,n={}){const r=Fl,s=Nd,a=Fd,o=Math.max(0,a-((Hn-i)*r+(e+$i/2)*-s)),l=4.2*t*o/a;if(o===0||Math.abs(l)<1e-8)return n.s=i,n.y=e,n.height=0,n;const c=o*Math.sin(l)/l,h=c-o;return n.s=i+r*h,n.y=e+s*h,n.height=o*(1-Math.cos(l))/l,n}function Ri(i,e,t=1,n=0,r=0){const{thickness:s,block:a,segments:o,rows:l,rowFractions:c,count:h,rim:d,rimCount:u,boundToRear:f,rearProgress:g,bottom:S,stack:m}=i.userData,p=Kx(e,o),y=i.attributes.position,w=r>0&&!a,x={s:0,y:0,height:0};for(let b=0;b<=o;b++){const E=b/o*Hn,A=p[b],v=a?0:s*Math.sin(A.angle),C=a?dn.lerp(A.z+n-.008,f?jx(E,g||0):S??-.235,m??1):A.z+n-s*Math.cos(A.angle),R=a?0:C-(A.z+n);for(let I=0;I<=l;I++){let k=(((c==null?void 0:c[I])??I/l)-.5)*$i,G=A.x,F=A.z+n;if(w){const $=Qx(E,k,r,x);if($.height!==0){const q=dn.clamp($.s/Hn*o,0,o),re=Math.min(o-1,Math.floor(q)),Y=q-re,j=dn.lerp(p[re].angle,p[re+1].angle,Y);G=dn.lerp(p[re].x,p[re+1].x,Y)-$.height*Math.sin(j),F=dn.lerp(p[re].z,p[re+1].z,Y)+$.height*Math.cos(j)+n,k=$.y}}const z=I*(o+1)+b;y.setXYZ(z,t*G,k,F),y.setXYZ(z+h,t*(G+v),k,a?C:F+R)}}if(r>0&&!a){i.computeVertexNormals();const b=i.attributes.normal;for(let E=0;E<h;E++)y.setXYZ(E+h,y.getX(E)-b.getX(E)*s,y.getY(E)-b.getY(E)*s,y.getZ(E)-b.getZ(E)*s)}for(let b=0;b<2;b++)for(let E=0;E<d.length;E++){const A=d[E]+b*h,v=h*2+b*u+E;y.setXYZ(v,y.getX(A),y.getY(A),y.getZ(A))}if(y.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere(),i.computeBoundingBox(),i.userData.side!==t){if(i.userData.side!==void 0||t<0){const b=i.index.array;for(let E=0;E<b.length;E+=3){const A=b[E+1];b[E+1]=b[E+2],b[E+2]=A}i.index.needsUpdate=!0,i.computeVertexNormals()}i.userData.side=t}}const jx=(i,e)=>Cd(Ua(e)+i-Is*e,!1)+.025;function e1(i,e,{thickness:t=i.userData.thickness??.008}={}){if(e===1)return;const n=(t-.008)/.28,r=i.attributes.position,s=Math.PI*(1-e),a=Math.cos(s),o=Math.sin(s);for(let c=0;c<r.count;c++){const h=wd(r.getX(c),r.getZ(c),e,n);r.setXYZ(c,h.x,r.getY(c),h.z)}const l=i.attributes.normal;for(let c=0;c<l.count;c++){const h=l.getX(c),d=l.getZ(c);l.setXYZ(c,a*h+o*d,l.getY(c),-o*h+a*d)}r.needsUpdate=l.needsUpdate=!0,i.computeBoundingBox(),i.computeBoundingSphere()}const Zr=i=>i*i*(3-2*i),t1={clear:16642294,hemi:14599380,sun:16775926,shadow:[.46,.28,.4,.15],edge:15523558,sheetEdge:16050415,paper:[252,247,246]};class n1{constructor(e,t){var d,u;this.canvas=e,this.dirty=!0,this.opened=!1,this.progress=0,this.chapter=0,this.quiet=!1,this.leftStack=0;const n=t1;this.readingFrame=Ra,this.framing=!1,this.renderer=new Tx({canvas:e,antialias:!0,alpha:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)),this.renderer.setClearColor(n.clear),this.filmMap={value:null},this.filmMaterials=new Set,this.completionProgress={value:-1},this.canvas.dataset.completionEffect="none",this.supportsFilmCache=this.renderer.extensions.has("EXT_color_buffer_float"),this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Mu,this.scene=new Rl,this.camera=new Ba(-5,5,4,-4,.1,100),this.camera.position.set(0,0,15),this.scene.add(new ym(16777215,n.hemi,2));const r=new wm(n.sun,2.35);r.position.set(-4,5,10),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-7,right:7,top:6,bottom:-6,near:.1,far:25}),r.shadow.bias=-3e-4,r.shadow.normalBias=.015,r.shadow.intensity=.34,this.scene.add(r);const s=new Li({map:this.createTableTexture(),roughness:1});this.table=new It(new tr(36,36),s),this.table.position.z=-.9;const a={value:new Lt(...n.shadow)},o=new It(new tr(12,8.8),new cn({transparent:!0,depthWrite:!1,uniforms:{spread:{value:0},tint:a},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;uniform float spread;uniform vec4 tint;void main(){vec2 p=abs(vUv-.5)*2.;float a=(1.-smoothstep(.50,1.,p.x))*(1.-smoothstep(.46,1.,p.y));gl_FragColor=vec4(tint.rgb,a*tint.a);}"}));o.position.set(.1,-.12,-.86),this.scene.add(o),this.contactShadow=o,this.table.receiveShadow=!1,this.scene.add(this.table),this.bookMount=new Xi,this.scene.add(this.bookMount),this.book=new Xi,this.bookMount.add(this.book),this.restRotation=new vi(-.4,.12,-.12),this.book.rotation.copy(this.restRotation),this.book.scale.setScalar(.84),this.clothCase=new Wx,this.book.add(this.clothCase.mesh),this.clothCase.mesh.castShadow=!0,this.clothCase.mesh.receiveShadow=!0,this.blackEdgeMaterial=new Li({color:2565418,roughness:1}),this.white=this.paperCanvas(!1,n.paper),this.black=this.paperCanvas(!0),this.textureCache=new Map;const l=this.texture("white"),c=this.texture("black");this.edgeMaterial=new Li({color:n.edge,roughness:1}),this.edgeMaterial.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 paperPosition;`).replace("#include <begin_vertex>",`#include <begin_vertex>
paperPosition=position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 paperPosition;`).replace("#include <color_fragment>",`#include <color_fragment>
    float d=paperPosition.z*170.;float line=abs(fract(d)-.5);float aa=max(fwidth(d),.04);
    diffuseColor.rgb*=1.-.13*(1.-smoothstep(.10,.10+aa,line));
    float clothJoin=1.-smoothstep(.004,.025,abs(paperPosition.x));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009,.025,.082),clothJoin);`)},this.edgeMaterial.customProgramCacheKey=()=>"paper-signatures-v2",this.blocks=[-1,1].map(f=>{const g=this.paperMaterial(c),S=this.paperMaterial(l,!0),m=Uo({rows:1,thickness:f<0?.008:.36,block:f>0});Ri(m,0,f);const p=new It(m,[g,S,this.edgeMaterial]);return p.castShadow=!0,p.receiveShadow=!0,this.book.add(p),p}),this.blocks[0].material[1].map=c,this.spine=Jx(),this.book.add(this.spine),this.curlGeometry=Uo({rows:80,cornerOnly:!0}),this.sheets=Array.from({length:6},(f,g)=>{const S=[this.paperMaterial(l),this.paperMaterial(l,!0),new Li({color:n.sheetEdge,roughness:1})],m=new It(Uo({rows:1}),S);return m.visible=!1,m.castShadow=!0,m.receiveShadow=!0,this.book.add(m),m}),this.turnGeometry=this.sheets[0].geometry;const h=document.createElement("canvas");h.width=1024,h.height=256,this.drawMark=()=>{const f=h.getContext("2d");f.clearRect(0,0,1024,256),f.textAlign="center",f.textBaseline="middle",f.fillStyle="#fff",f.font='700 144px "Fraunces","GenWanMin2TW",Georgia,serif',f.fillText("Peiry Tale",512,128,860)},this.drawMark(),this.markTexture=new es(h),this.markTexture.colorSpace=Zt,this.ribbon=Yx(this.markTexture),this.book.add(this.ribbon),this.canvas.dataset.binding="loaded",this.canvas.dataset.bindingGeometry="continuous-cloth",document.addEventListener("visibilitychange",()=>{this.lastTick=performance.now()}),this.resize=()=>this.fit(),window.addEventListener("resize",this.resize),this.fit(),this.pose(0),this.setMotion("resting"),this.ensureFilmCompositor=()=>(!this.filmCompositor&&this.supportsFilmCache&&(this.filmCompositor=new Ax(this.renderer,this.blocks,{background:[this.table,this.contactShadow,...this.ribbon.children.filter(f=>f.name!=="bound-ribbon")],foreground:[...this.book.children.filter(f=>f!==this.ribbon),...this.ribbon.children.filter(f=>f.name==="bound-ribbon")],completionProgress:this.completionProgress})),this.filmCompositor),this.ready=this.makeCover().then(()=>this.renderer.compileAsync(this.scene,this.camera)).finally(()=>t==null?void 0:t()),(d=document.fonts)==null||d.load('500 68px "Iansui"').catch(()=>{}),(u=document.fonts)==null||u.ready.then(()=>{var f;this.drawMark(),this.markTexture.needsUpdate=!0;for(const[g,S]of this.textureCache)g.includes("/")&&(S.dispose(),this.textureCache.delete(g));(f=this.page)!=null&&f.heading&&!this.animation&&this.setSpread(this.page,this.chapter,this.lang),this.dirty=!0}).catch(()=>{}),this.tick=this.tick.bind(this),this.frame=requestAnimationFrame(this.tick)}createTableTexture(){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d"),r=n.createLinearGradient(0,0,512,512);r.addColorStop(0,"#fff1f7"),r.addColorStop(.48,"#fde8f1"),r.addColorStop(1,"#f9ecfa"),n.fillStyle=r,n.fillRect(0,0,512,512);const s=n.createRadialGradient(512*.28,512*.26,10,512*.28,512*.26,512*.44);s.addColorStop(0,"rgba(255,247,214,0.72)"),s.addColorStop(.55,"rgba(255,238,245,0.28)"),s.addColorStop(1,"rgba(253,234,243,0)"),n.fillStyle=s,n.fillRect(0,0,512,512);const a=n.createRadialGradient(512*.72,512*.7,10,512*.72,512*.7,512*.4);a.addColorStop(0,"rgba(218,236,255,0.44)"),a.addColorStop(1,"rgba(218,236,255,0)"),n.fillStyle=a,n.fillRect(0,0,512,512);const o=n.createRadialGradient(512*.76,512*.24,8,512*.76,512*.24,512*.36);o.addColorStop(0,"rgba(237,222,255,0.38)"),o.addColorStop(1,"rgba(237,222,255,0)"),n.fillStyle=o,n.fillRect(0,0,512,512),n.fillStyle="rgba(244,174,204,0.075)";for(let c=0;c<512;c+=8)n.fillRect(c,0,2.5,512),n.fillRect(0,c,512,2.5);n.fillStyle="rgba(176,208,246,0.042)";for(let c=4;c<512;c+=8)n.fillRect(c,0,1.2,512),n.fillRect(0,c,512,1.2);const l=new es(t);return l.colorSpace=Zt,l}paperMaterial(e,t=!1){const n=new Li({map:e,color:15461355,roughness:.97,metalness:0}),r={enabled:{value:0},map:{value:null},id:null,transform:{value:new ae(.5,.5)}};return n.userData.pageFilm=r,this.filmMaterials.add(n),n.onBeforeCompile=s=>{Object.assign(s.uniforms,{pageFilmMap:r.map,pageFilmEnabled:r.enabled,pageFilmTransform:r.transform,completionProgress:this.completionProgress}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 filmUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
filmUv=uv;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D pageFilmMap;uniform float pageFilmEnabled;uniform vec2 pageFilmTransform;varying vec2 filmUv;
`+gd+_d).replace("#include <map_fragment>",`#include <map_fragment>
if(pageFilmEnabled>.5){vec3 filmSample=texture2D(pageFilmMap,vec2(filmUv.x*pageFilmTransform.x+pageFilmTransform.y,filmUv.y)).rgb;diffuseColor.rgb*=pageFilmEnabled>1.5?pageFilmRawTransmission(filmSample):pageFilmTransmission(filmSample);}`),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`if(pageFilmEnabled>.5)outgoingLight=castleCompletionColor(outgoingLight,vec2(filmUv.x*pageFilmTransform.x+pageFilmTransform.y,filmUv.y));
#include <opaque_fragment>`),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying float bindingDistance;`).replace("#include <begin_vertex>",`#include <begin_vertex>
bindingDistance=(${t?"1.-uv.x":"uv.x"})*${Hn.toFixed(8)};`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float bindingDistance;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
    float distanceFromBinding=max(bindingDistance,0.);
    float bindingOcclusion=.28*exp(-distanceFromBinding/.28)+.14*exp(-distanceFromBinding/.018);
    reflectedLight.indirectDiffuse*=1.-bindingOcclusion;`)},n.customProgramCacheKey=()=>`bound-paper-film-v1-${t?"verso":"front"}`,n}paperCanvas(e,t=[252,247,246]){const n=document.createElement("canvas");n.width=1024,n.height=1408;const r=n.getContext("2d"),s=r.createImageData(n.width,n.height);let a=1947;for(let o=0;o<n.height;o++)for(let l=0;l<n.width;l++){a=Math.imul(a,1664525)+1013904223>>>0;const c=((a>>>24)/255-.5)*3,h=Math.sin(l*.013+o*.009)*.8+Math.sin(o*.081)*.45,d=(o*n.width+l)*4,u=e?[30,29,34]:t;for(let f=0;f<3;f++)s.data[d+f]=u[f]+c+h;s.data[d+3]=255}return r.putImageData(s,0,0),n}mediaTexture(e){var t,n,r,s;return e==="castle"?((n=(t=this.pageFilm)==null?void 0:t.adventure)==null?void 0:n.texture)||((r=this.pageFilm)==null?void 0:r.texture):e==="workshop"?(s=this.pageFilm)!=null&&s.workshop?["turning","clearing"].includes(this.pageFilm.mode)?this.pageFilm.texture:this.pageFilm.workshop.loaded?this.pageFilm.workshop.texture:this.workshopPreview||null:this.workshopPreview||null:e==="journey"&&this.journeyChapter?this.journeyChapter.texture:null}async attachWorkshopPreview(e){if(this.workshopPreview||!e)return;const[t,n,r,s]=[42,42,1360,952],a=960,o=672;let l=null;if(typeof createImageBitmap=="function"){const c=await createImageBitmap(e,t,n,r,s,{resizeWidth:a,resizeHeight:o,imageOrientation:"flipY",premultiplyAlpha:"none"}).catch(()=>null);c&&(l=new Gt(c),l.flipY=!1,l.needsUpdate=!0)}if(!l){const c=document.createElement("canvas");c.width=a,c.height=o;const h=c.getContext("2d"),d=URL.createObjectURL(e);try{const u=new Image;u.src=d,await u.decode(),h.drawImage(u,t,n,r,s,0,0,a,o)}finally{URL.revokeObjectURL(d)}l=new es(c)}l.colorSpace=zn,l.generateMipmaps=!1,l.minFilter=Ht,this.workshopPreview=l,this.canvas.dataset.workshopPreview="true",this.updatePageFilmMaps()}updatePageFilmMaps(){var e;for(const t of this.filmMaterials){const n=t.userData.pageFilm,r=this.mediaTexture(n.id);n.map.value=r,n.enabled.value=r?r===this.workshopPreview?2:1:0}this.filmMap.value=this.mediaTexture((e=this.page)==null?void 0:e.id),this.dirty=!0}setFilmLayer(e,t,n,r=!1){const s=e.userData.pageFilm;if(!s)return;s.id=t;const a=this.mediaTexture(t);s.map.value=a,s.enabled.value=a?a===this.workshopPreview?2:1:0,s.transform.value.set(r?.5:n*.5,r?0:.5)}attachPageFilm(e){var t;this.pageFilm=e,this.updatePageFilmMaps(),(t=this.filmCompositor)==null||t.invalidate(),this.dirty=!0}warmFilmCompositor(){return this.filmCompositorWarm||!this.supportsFilmCache||!this.renderer.compileAsync?this.filmCompositorWarm||Promise.resolve():(this.filmCompositorWarm=(async()=>{await this.ready;const e=this.ensureFilmCompositor();if(!e||this.renderer.getContext().isContextLost())return;const t=this.renderer,n=t.getRenderTarget(),r=new sn(1,1,{type:_n,samples:e.samples,generateMipmaps:!1});r.texture.colorSpace=Nr;const s=new sn(1,1,{type:_n,minFilter:Ot,magFilter:Ot,generateMipmaps:!1});s.texture.colorSpace=zn;let a,o,l;try{t.setRenderTarget(r),a=t.compileAsync(this.scene,this.camera),t.setRenderTarget(s),o=t.compileAsync(e.uvScene,this.camera),t.setRenderTarget(null),l=t.compileAsync(e.scene,e.camera)}finally{t.setRenderTarget(n)}await Promise.all([a,o,l]).catch(()=>{}),r.dispose(),s.dispose()})(),this.filmCompositorWarm)}attachJourney(e){var t;this.journeyChapter=e,this.updatePageFilmMaps(),(t=this.filmCompositor)==null||t.invalidate(),this.dirty=!0}projectPagePoint(e,t){this.book.updateWorldMatrix(!0,!1);const n=new D(Ua(1)+(e/960-.5)*2*Hn,(.5-t/672)*$i,nr+.002).applyMatrix4(this.book.matrixWorld).project(this.camera);return{x:(n.x+1)*this.width/2,y:(1-n.y)*this.height/2}}pageProjection(){const e=this.projectPagePoint(0,0),t=this.projectPagePoint(960,0),n=this.projectPagePoint(0,672);return([r,s])=>({x:e.x+(t.x-e.x)*r/960+(n.x-e.x)*s/672,y:e.y+(t.y-e.y)*r/960+(n.y-e.y)*s/672})}unprojectPagePoint(e,t){const n=this.canvas.getBoundingClientRect(),r=new ae((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),s=new Am;this.scene.updateMatrixWorld(!0),s.setFromCamera(r,this.camera);const a=s.intersectObjects(this.blocks,!1).find(l=>{var c;return((c=l.face)==null?void 0:c.materialIndex)===0&&l.uv});return a?[(.5+(a.object===this.blocks[0]?-1:1)*a.uv.x*.5)*960,(1-a.uv.y)*672]:null}texture(e,t,n="zh-TW"){const r=t!=null&&t.heading?`${n}/${t.id}/${this.mobile?"mobile":"desktop"}`:e;if(this.textureCache.has(r))return this.textureCache.get(r);const s=document.createElement("canvas");s.width=1024,s.height=1408;const a=s.getContext("2d");if(a.drawImage(e==="black"?this.black:this.white,0,0),t!=null&&t.heading){this.drawStorybookOrnaments(a);const{label:l,lines:c}=_u(t),h=Fn.layout,d=this.mobile?"mobile":"desktop",u=(n==="en"?Fn.englishHeading:Fn.heading)[d];a.textAlign="center",a.textBaseline="middle",t.id==="title-page"?df(a,h.x,h.labelY-4,this.mobile?420:390,h.labelColor):(a.fillStyle=h.labelColor,a.font=`${Fn.weight} ${Fn.label[d]}px ${Fn.family}`,a.fillText(l,h.x,h.labelY,h.maxWidth)),a.fillStyle=h.headingColor,a.font=`${Fn.weight} ${u}px ${Fn.family}`,c.forEach((f,g)=>a.fillText(f,h.x,h.headingY+g*h.lineHeight,h.maxWidth))}const o=new es(s);return o.colorSpace=Zt,o.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this.textureCache.set(r,o),o}drawStorybookOrnaments(e){e.save();const t=108,n=94,r=836,s=1220,a=36,o=(h,d,u,f=[])=>{const g=t+h,S=n+h,m=r-h*2,p=s-h*2,y=Math.max(12,a-h*.5);e.beginPath(),e.setLineDash(f),e.strokeStyle=d,e.lineWidth=u,e.moveTo(g+y,S),e.lineTo(g+m-y,S),e.quadraticCurveTo(g+m,S,g+m,S+y),e.lineTo(g+m,S+p-y),e.quadraticCurveTo(g+m,S+p,g+m-y,S+p),e.lineTo(g+y,S+p),e.quadraticCurveTo(g,S+p,g,S+p-y),e.lineTo(g,S+y),e.quadraticCurveTo(g,S,g+y,S),e.stroke()};o(0,"rgba(234,154,190,0.56)",2.4),o(14,"rgba(150,192,242,0.58)",1.6,[7,7]),e.setLineDash([]);const l=[[t+24,n+24,1,1],[t+r-24,n+24,-1,1],[t+24,n+s-24,1,-1],[t+r-24,n+s-24,-1,-1]];for(const[h,d,u,f]of l)e.save(),e.translate(h,d),e.scale(u,f),e.strokeStyle="rgba(196,164,234,0.68)",e.lineWidth=2.1,e.lineCap="round",e.beginPath(),e.moveTo(4,48),e.bezierCurveTo(4,16,16,4,48,4),e.stroke(),e.strokeStyle="rgba(242,206,118,0.82)",e.lineWidth=1.8,e.beginPath(),e.moveTo(14,34),e.bezierCurveTo(14,18,18,14,34,14),e.stroke(),e.fillStyle="rgba(240,158,194,0.84)",e.beginPath(),e.arc(14,14,4.2,0,Math.PI*2),e.fill(),e.restore();const c=530;e.save(),e.translate(c,466),e.strokeStyle="rgba(236,196,110,0.78)",e.lineWidth=1.8,e.lineCap="round",e.beginPath(),e.moveTo(-125,0),e.quadraticCurveTo(-70,-12,-28,0),e.moveTo(28,0),e.quadraticCurveTo(70,-12,125,0),e.stroke(),e.fillStyle="rgba(245,172,204,0.72)",e.strokeStyle="rgba(192,148,214,0.62)",e.lineWidth=1.6,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-18,-16,-30,10,-6,6),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(18,-16,30,10,6,6),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.arc(0,1,4.5,0,Math.PI*2),e.fillStyle="rgba(244,210,118,0.92)",e.fill(),e.restore(),e.save(),e.translate(c,606),e.strokeStyle="rgba(156,194,242,0.68)",e.lineWidth=1.6,e.beginPath(),e.moveTo(-78,0),e.lineTo(-18,0),e.moveTo(18,0),e.lineTo(78,0),e.stroke(),e.fillStyle="rgba(202,168,236,0.84)",e.beginPath(),e.moveTo(0,-7),e.lineTo(7,0),e.lineTo(0,7),e.lineTo(-7,0),e.closePath(),e.fill(),e.restore(),e.save(),e.translate(c,872),e.strokeStyle="rgba(194,166,232,0.62)",e.lineWidth=1.7,e.lineCap="round",e.beginPath(),e.moveTo(-110,0),e.bezierCurveTo(-64,14,-34,-12,-14,0),e.moveTo(14,0),e.bezierCurveTo(34,-12,64,14,110,0),e.stroke(),e.fillStyle="rgba(242,158,194,0.85)",e.beginPath(),e.moveTo(0,6),e.bezierCurveTo(-10,-3,-10,-12,0,-6),e.bezierCurveTo(10,-12,10,-3,0,6),e.fill(),e.restore(),e.restore()}async makeCover(){try{const e=await Promise.all(["storybook-cover.webp","storybook-spine.webp","storybook-back.webp"].map(t=>new Promise((n,r)=>{const s=new Image;s.onload=()=>n(s),s.onerror=()=>r(new Error(t)),s.src=`/peirytale-website/assets/${t}`})));this.clothCase.setImages(...e,Math.min(8,this.renderer.capabilities.getMaxAnisotropy())),this.canvas.dataset.outerCloth="ready",this.dirty=!0}catch(e){this.canvas.dataset.outerCloth="unavailable",console.warn("Book cloth unavailable.",e.message)}}fit(){const e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;const n=this.width!==e||this.height!==t;n&&(this.renderer.setSize(e,t,!1),this.width=e,this.height=t);const r=this.mobile;this.mobile=e<700;const s=dn.lerp(this.mobile?5.4:10.2,10,Zr(this.progress));this.overviewHeight=Math.max(8.8,s*t/e,6.9*t/Math.max(180,t-170)),this.ribbon.position.copy(Id(this.progress,this.mobile)),n&&this.updateReadingFrame(0,!0),this.applyReadingFrame(),r!==void 0&&r!==this.mobile&&this.page&&!this.animation&&this.setSpread(this.page,this.chapter,this.lang)}applyReadingFrame(){var d;const{scale:e,center:t,lift:n}=this.readingFrame,r=this.width,s=this.height,a=this.overviewHeight/e,o=s/a,l=a*r/s/2,c=(t-.5)*2*Hn,h=this.book.position.y*(1-1/e)-n/o;Object.assign(this.camera,{left:c-l,right:c+l,top:h+a/2,bottom:h-a/2}),this.camera.updateProjectionMatrix(),this.layout={width:2*Hn*o,height:$i*o,x:r/2-c*o,y:s/2-(this.book.position.y-h)*o,scale:e},(d=this.filmCompositor)==null||d.invalidate(),this.dirty=!0,this.canvas.dispatchEvent(new CustomEvent("bookresize",{detail:this.layout}))}updateReadingFrame(e,t=!1,n=1/0){var m;const r=this.width,s=this.height,a=s/this.overviewHeight,o=Ds(r,s),l=(m=this.getReadingView)==null?void 0:m.call(this,o),c=this.readingFrame,h=vd(r,s,2*Hn*a,$i*a,l,c),d=t||!o||(l==null?void 0:l.instant),u=this.readingZoom,f=h.scale===1?n:1/0;d?this.readingZoom=null:(h.scale!==((u==null?void 0:u.scale)??c.scale)||u&&u.duration-u.elapsed>f+.01)&&(this.readingZoom={from:c,scale:h.scale,duration:Math.min(Rx,f),elapsed:0});let g=h;if(this.readingZoom){const p=this.readingZoom;p.elapsed+=e;const y=Math.min(1,p.elapsed/p.duration);g=Px(p.from,h,y),y===1&&(this.readingZoom=null)}else!d&&(l==null?void 0:l.center)==null&&(g=Lx(c,h,e));const S=g.scale!==c.scale||g.center!==c.center||g.lift!==c.lift;this.framing&&!S&&(this.dirty=!0),this.framing=!d&&(S||!!this.readingZoom),S&&(this.readingFrame=g,t||this.applyReadingFrame())}pose(e,t=!1){var s;(s=this.filmCompositor)==null||s.invalidate(),this.renderer.shadowMap.needsUpdate=!0,this.progress=e;const n=Ed(this.leftStack),r=Bx(e,this.leftStack)-nr;this.blocks[0].geometry.userData.thickness=n,Ri(this.blocks[0].geometry,0,-1),e1(this.blocks[0].geometry,e,{thickness:n}),this.blocks[0].position.set(0,0,0),this.blocks[0].rotation.set(0,0,0),this.clothCase.update(e,this.leftStack),this.clothCase.setReadingLeaf(!1),(!t||e!==1)&&(this.blocks[1].position.set(Ua(e),0,0),Object.assign(this.blocks[1].geometry.userData,{boundToRear:!0,rearProgress:e}),Ri(this.blocks[1].geometry,0,1,r)),Ud(this.spine,e,{amount:this.leftStack}),this.contactShadow.scale.x=.5+.5*e,this.dirty=!0,this.canvas.dataset.openingProgress=e.toFixed(4),this.canvas.dataset.leftStack=this.leftStack.toFixed(4),this.canvas.dataset.leftThickness=n.toFixed(4),t||this.fit()}setStack(e){Math.abs(this.leftStack-e)<1e-6||(this.leftStack=e,this.pose(this.progress,!0))}setSpread(e,t=0,n="zh-TW"){var s;const r=!!this.hint;r&&this.setPageHint(!1),(s=this.filmCompositor)==null||s.invalidate(),this.page=e,this.chapter=t,this.lang=n,this.setStack(Qa(e)),this.blocks[0].material[1].map=this.texture(e.left),this.blocks[0].material[2]=e.left==="black"?this.blackEdgeMaterial:this.edgeMaterial,this.blocks.forEach((a,o)=>{a.material[0].map=this.texture(o?e.right:e.left,o?e:null,n),this.setFilmLayer(a.material[0],e.id,o?1:-1)}),this.canvas.dataset.page=e.id,this.canvas.dataset.leftStock=e.left,this.canvas.dataset.rightStock=e.right,this.dirty=!0,this.updatePageFilmMaps(),r&&this.setPageHint(!0)}setPageHint(e,t=yi.delay){var s;if(!!this.hint===e)return;if(!e){this.pendingCurl={page:(s=this.page)==null?void 0:s.id,strength:this.hintStrength||0},this.hint=null,this.hintStrength=0,this.sheets[0].visible=!1,this.setPageHintUnderlay(!1),this.canvas.dataset.pageHint="off",this.canvas.dataset.curlStrength="0.0000",this.renderer.shadowMap.needsUpdate=!0,this.dirty=!0;return}const n=Qt[this.lang].chapters[this.chapter+1];if(!n)return;this.pendingCurl=null,this.hint={elapsed:0,started:null,revealed:n,delay:t},this.hintStrength=0,this.canvas.dataset.pageHint="waiting",this.canvas.dataset.curlStrength="0.0000";const r=this.sheets[0];r.material[0].map=this.texture(this.page.right,this.page,this.lang),r.material[1].map=this.texture(n.left),this.setFilmLayer(r.material[0],this.page.id,1),this.setFilmLayer(r.material[1],n.id,-1,!0),r.geometry=this.curlGeometry,this.preparePageCurl(),this.dirty=!0}setPageHintUnderlay(e){const t=this.blocks[1].material[0],n=e?this.hint.revealed:this.page;t.map=this.texture(n.right,n,this.lang),this.setFilmLayer(t,n.id,1)}preparePageCurl(){const e=this.sheets[0],t=this.renderer;if(this.curlReady||t.getContext().isContextLost())return;Ri(this.curlGeometry,0,1,.009,1);const n=new sn(1,1),r=t.getRenderTarget(),s=t.shadowMap.needsUpdate,{geometry:a,visible:o}=e;try{e.geometry=this.curlGeometry,e.visible=!0,t.shadowMap.needsUpdate=!1,t.setRenderTarget(n),t.render(this.scene,this.camera),this.curlReady=!0}finally{e.geometry=a,e.visible=o,t.setRenderTarget(r),t.shadowMap.needsUpdate=s,n.dispose()}}updatePageHint(e){const t=this.hint;if(!t||t.started===null||this.animation||this.paused||document.hidden)return;t.elapsed+=e;const n=t.elapsed-(t.delay??yi.delay);let r=0,s="waiting";if(n>=0)if(n<yi.unfurl){const a=n/1e3;r=1-Math.exp(-4.5*a)*(Math.cos(8*a)+4.5/8*Math.sin(8*a)),s="curling"}else{r=1,s="resting";const a=n-yi.unfurl,o=a%yi.interval;if(a>=yi.interval&&o<yi.pulse){const l=o/yi.pulse;r+=.11*Math.sin(3*Math.PI*l)*Math.sin(Math.PI*l)**2*Math.exp(-2*l),s="pulse"}}if(this.canvas.dataset.pageHint=s,this.canvas.dataset.hintElapsed=t.elapsed.toFixed(1),Math.abs(r-this.hintStrength)>1e-6){this.hintStrength=r;const a=this.sheets[0],o=r>0;a.visible!==o&&this.setPageHintUnderlay(o),a.visible=o,Ri(a.geometry,0,1,.009,r),this.canvas.dataset.curlStrength=r.toFixed(4),this.renderer.shadowMap.needsUpdate=!0,this.dirty=!0}}animate(e,t,{linear:n=!1,paint:r=!0}={}){if(this.animation)throw Error("Book motion must be sequential");return e===0?(t(1),this.dirty=!0,Promise.resolve(!0)):new Promise(s=>{this.animation={duration:e,elapsed:0,started:performance.now(),update:t,resolve:s,linear:n,paint:r},t(0),this.dirty=!0})}async finishMotion(){if(await this.ready,this.animation){const e=this.animation;this.animation=null,e.update(1),e.resolve(!1),this.dirty=!0}await Promise.resolve(),await Promise.resolve()}setMotion(e){e!=="open"&&this.stopCompletionSparkle(),this.bindingMotion=e,this.canvas.dataset.bindingMotion=e}async open(e=!1,t=1800){await this.ready,this.opened=!0,this.fit(),this.setMotion("opening");const n=this.bookMount.quaternion.clone(),r=this.book.rotation.clone();await this.animate(e?0:t,s=>{this.bookMount.quaternion.slerpQuaternions(n,new Ii,Math.min(1,s*4)),this.bookMount.position.z*=1-s,this.book.rotation.set(r.x*(1-s)-.07*s,r.y*(1-s),r.z*(1-s)),this.book.scale.setScalar(.84+.16*s),this.book.position.set(0,.45*s+.08*Math.sin(Math.PI*s),.12*Math.sin(Math.PI*s)),this.pose(s)}),this.pose(1),this.bookMount.quaternion.identity(),this.bookMount.position.set(0,0,0),this.setMotion("open"),this.dirty=!0}async close(e=!1){await this.finishMotion(),this.setMotion("closing");const t=this.book.rotation.clone();await this.animate(e?0:1400,n=>{this.book.rotation.set(dn.lerp(t.x,this.restRotation.x,n),this.restRotation.y*n,this.restRotation.z*n),this.book.scale.setScalar(1-.16*n),this.book.position.y=.45*(1-n),this.pose(1-n)}),this.opened=!1,this.fit(),this.pose(0),this.setMotion("resting")}async turn(e,t,n,{duration:r=1050,quiet:s=!1}={}){var f;const a=this.page,o=t>=this.chapter?1:-1,l=o>0&&((f=this.pendingCurl)==null?void 0:f.page)===a.id?this.pendingCurl.strength:0;if(this.pendingCurl=null,s){this.setSpread(e,t,n);return}const c=this.sheets[0],h=o>0,d=this.leftStack,u=Qa(e);c.material[0].map=this.texture(h?a.right:e.right,h?a:e,n),c.material[1].map=this.texture(h?e.left:a.left,null,n),this.setFilmLayer(c.material[0],(h?a:e).id,1),this.setFilmLayer(c.material[1],(h?e:a).id,-1,!0),this.blocks[h?1:0].material[0].map=this.texture(h?e.right:e.left,h?e:null,n),this.setFilmLayer(this.blocks[h?1:0].material[0],e.id,h?1:-1),c.visible=!0,this.setMotion("turning"),await this.animate(r,g=>{this.setStack(dn.lerp(d,u,g));const S=l*(1-Zr(Math.min(1,g/.2)));c.geometry=S>0?this.curlGeometry:this.turnGeometry,Ri(c.geometry,h?g:1-g,1,.009,S),this.canvas.dataset.turnCurlStrength=S.toFixed(4),this.canvas.dataset.turnProgress=g.toFixed(4)}),this.setSpread(e,t,n),c.visible=!1,this.renderer.shadowMap.needsUpdate=!0,this.setMotion("open"),this.dirty=!0}async riffle(e,t,n,r=2e3){this.sheets[0].geometry=this.turnGeometry;const s=this.texture("white");this.setMotion("riffling");for(const l of this.sheets)l.material[0].map=s,l.material[1].map=s,this.setFilmLayer(l.material[0],null,1),this.setFilmLayer(l.material[1],null,-1,!0);const a=.78,o=(2-a)/5;await this.animate(r,l=>{const c=l*2;let h=0;for(let d=0;d<6;d++)h+=Zr(dn.clamp((c-(a+d*o-.12))/.12,0,1))/6;this.setStack(h*Qa(e)),h>0&&(this.blocks[0].material[2]=this.edgeMaterial),this.sheets.forEach((d,u)=>{const f=(c-u*o)/a;d.visible=f>=0&&f<1,d.visible&&Ri(d.geometry,Zr(Math.min(1,Math.max(0,f))),1,.009+(5-u)*.007)}),c>=a&&this.blocks[0].material[0].map!==s&&(this.blocks[0].material[0].map=s),c>=o*5&&(this.blocks[1].material[0].map=this.texture("white",e,n)),this.canvas.dataset.turnProgress=l.toFixed(4)},{linear:!0});for(const l of this.sheets)l.visible=!1;this.setSpread(e,t,n),this.setMotion("open"),this.dirty=!0}rotateInspection(e,t){if(this.opened)return;const n=Math.hypot(e,t);if(!n)return;const r=2*Math.PI/Math.max(320,Math.min(this.canvas.clientWidth*.9,600));this.bookMount.quaternion.premultiply(new Ii().setFromAxisAngle(new D(t,e,0).normalize(),n*r)).normalize(),this.book.updateWorldMatrix(!0,!0);const s=new kr().setFromObject(this.clothCase.mesh);this.bookMount.position.z+=Math.max(0,-.8-s.min.z),this.dirty=!0}resetInspection(){this.bookMount.quaternion.identity(),this.bookMount.position.set(0,0,0),this.dirty=!0}setPaused(e){this.paused=e,this.lastTick=performance.now()}startCompletionSparkle(){var e,t;this.completionPlayed||((e=this.page)==null?void 0:e.id)!=="castle"||(this.completionPlayed=!0,this.completion={elapsed:0,started:!1},this.completionProgress.value=0,this.canvas.dataset.completionEffect="active",this.dirty=!0,(t=this.onCompletionChange)==null||t.call(this))}stopCompletionSparkle(){var e;this.completion&&(this.completion=null,this.completionProgress.value=-1,this.canvas.dataset.completionEffect="done",this.dirty=!0,(e=this.onCompletionChange)==null||e.call(this))}updateCompletionSparkle(e){const t=this.completion;if(!(!t||document.hidden||this.paused||this.animation)){if(t.started?t.elapsed+=e:t.started=!0,t.elapsed>=ds.duration){this.stopCompletionSparkle();return}this.completionProgress.value=t.elapsed/ds.duration,this.dirty=!0}}canCachePageFilm(){var e;return this.supportsFilmCache&&this.mediaTexture((e=this.page)==null?void 0:e.id)&&this.opened&&this.progress===1&&this.bindingMotion==="open"&&!this.animation&&!this.framing&&!this.hint&&!this.sheets.some(t=>t.visible)}tick(e){var o,l,c,h,d;const t=Math.max(0,e-(this.lastTick??e));this.lastTick=e;const n=this.bindingMotion==="turning"?this.animation:null,r=n?n.duration-n.elapsed:1/0;if(this.animation&&!this.paused&&!document.hidden){const u=this.animation;u.elapsed+=Math.min(t,Math.max(0,e-u.started));const f=u.duration?Math.min(1,u.elapsed/u.duration):1;u.update(u.linear?f:Zr(f)),u.paint&&(this.renderer.shadowMap.needsUpdate=!0,this.dirty=!0),f===1&&(this.animation=null,u.resolve(!0))}this.updatePageHint(t),this.updateCompletionSparkle(t),(o=this.pageFilm)!=null&&o.tick()&&(this.updatePageFilmMaps(),this.dirty=!0),(l=this.journeyChapter)!=null&&l.tick()&&(this.updatePageFilmMaps(),this.dirty=!0),document.hidden||this.updateReadingFrame(t,!1,r);const s=((c=this.page)==null?void 0:c.id)==="castle"&&((h=this.pageFilm)==null?void 0:h.video)&&!this.pageFilm.quiet&&(!this.pageFilm.complete||this.completion)&&this.bindingMotion==="open",a=Math.min(devicePixelRatio,s?1:1.5);this.renderer.getPixelRatio()!==a&&(this.renderer.setPixelRatio(a),(d=this.filmCompositor)==null||d.invalidate(),this.dirty=!0),this.dirty&&(this.canCachePageFilm()?(this.canvas.dataset.renderPath="film-cache",this.ensureFilmCompositor().render(this.scene,this.camera,this.filmMap.value,this.filmMap.value===this.workshopPreview)):(this.canvas.dataset.renderPath="physical",this.renderer.render(this.scene,this.camera)),this.canvas.dataset.drawCalls=String(this.renderer.info.render.calls),this.canvas.dataset.triangles=String(this.renderer.info.render.triangles),this.canvas.dataset.textures=String(this.renderer.info.memory.textures),this.dirty=!1,this.canvas.dataset.renderCount=String((Number(this.canvas.dataset.renderCount)||0)+1),this.hint&&this.hint.started===null&&!this.animation&&(this.hint.started=e)),this.frame=requestAnimationFrame(this.tick)}}const Jn={theme:{sources:["theme-soft.webm","theme-soft.m4a"],volume:.42,duringDrawing:.28,fade:.12,edgeFade:.02},pencil:{sources:["castle-page-audio.m4a","castle-page-audio.flac"],volume:.85,drift:.1,endFade:.04}},i1=i=>`/peirytale-website/assets/${i}`;function r1(i){const e=Math.min(Math.round(i.sampleRate*Jn.theme.edgeFade),Math.floor(i.length/2));for(let t=0;t<i.numberOfChannels;t++){const n=i.getChannelData(t);for(let r=0;r<e;r++){const s=Math.sin(r/Math.max(1,e-1)*Math.PI/2)**2;n[r]*=s,n[n.length-1-r]*=s}}}class s1{constructor(e=()=>{}){this.enabled=!1,this.onChange=e,this.abort=new AbortController,this.themeOffset=0,this.fadingSources=new Set;const t=(r,s)=>document.addEventListener(r,s,{signal:this.abort.signal});t("visibilitychange",()=>{var r;this.enabled&&!document.hidden&&((r=this.context)==null||r.resume().then(()=>this.sync()).catch(()=>this.emit())),this.sync()});const n=r=>{var s,a,o,l;(a=(s=r.target).closest)!=null&&a.call(s,"[data-action=music]")||this.enabled&&((o=this.context)==null?void 0:o.state)!=="running"&&((l=this.context)==null||l.resume().then(()=>this.sync()).catch(()=>this.emit()))};t("pointerdown",n),t("keydown",n)}get themeTime(){var n;const e=this.themeOffset+(this.themeSource?this.context.currentTime-this.themeStarted:0),t=((n=this.themeSource)==null?void 0:n.buffer)||this.themeBuffer;return t?e%t.duration:0}get state(){var t,n,r;const e=!!(this.enabled&&this.themeSource&&!document.hidden&&((t=this.context)==null?void 0:t.state)==="running");return{enabled:this.enabled,playing:e||!!this.source,themePlaying:e,pencilPlaying:!!this.source,themeTime:this.themeTime,themeDuration:((n=this.themeBuffer)==null?void 0:n.duration)||0,themeAsset:this.themeAsset||"",context:((r=this.context)==null?void 0:r.state)||"idle"}}emit(){this.disposed||this.onChange(this.state)}prepareContext(){const e=window.AudioContext||window.webkitAudioContext;return e?(this.context||(this.context=new e({sampleRate:48e3}),this.context.addEventListener("statechange",()=>{this.sync(),this.emit()},{signal:this.abort.signal})),!0):!1}async prepare(){this.prepareContext()&&await this.loadTheme()}setEnabled(e,{retry:t=!1}={}){e&&t&&(this.themeFailed=!1,this.pencilFailed=!1),this.enabled=e,e&&this.prepareContext()&&this.context.resume().then(()=>{this.sync(),this.emit()}).catch(()=>this.emit()),this.sync(),this.emit()}async decode(e){for(const t of e)try{const n=await fetch(i1(t),{signal:this.abort.signal});if(!n.ok)throw Error("Audio unavailable");const r=await this.context.decodeAudioData(await n.arrayBuffer());return this.disposed?null:{buffer:r,name:t}}catch(n){if(this.disposed||n.name==="AbortError")return null}return null}loadTheme(){return this.themeBuffer?Promise.resolve():this.themePromise?this.themePromise:(this.themePromise=(async()=>{const e=await this.decode(Jn.theme.sources);if(!this.disposed){if(!e)throw this.themeFailed=!0,Error("Theme unavailable");this.themeBuffer=e.buffer,this.fullThemeAsset=e.name,r1(this.themeBuffer),this.sync(),this.emit()}})(),this.themePromise.catch(e=>{throw this.themePromise=null,e}))}syncTheme(){if(this.disposed)return;const e=this.context;if(!(this.enabled&&!document.hidden&&(e==null?void 0:e.state)==="running")){this.stopTheme(document.hidden);return}if(!this.themeBuffer){this.themeFailed||this.loadTheme().catch(()=>{});return}const n=this.themeBuffer;if(!this.themeSource){this.themeAsset=this.fullThemeAsset;const s=e.createBufferSource(),a=e.createGain();s.buffer=n,s.loop=!0,a.gain.setValueAtTime(0,e.currentTime),s.connect(a),a.connect(e.destination),this.themeSource=s,this.themeGain=a,this.themeStarted=e.currentTime,s.start(0,this.themeOffset%s.buffer.duration),s.onended=()=>{s.disconnect(),a.disconnect(),this.fadingSources.delete(s),this.themeSource===s&&(this.themeSource=null,clearInterval(this.themeClock),this.emit()),this.suspendWhenIdle()},clearInterval(this.themeClock),this.themeClock=setInterval(()=>this.emit(),250),this.emit()}const r=this.source?Jn.theme.duringDrawing:Jn.theme.volume;this.themeGainTarget!==r&&(this.themeGainTarget=r,this.themeGain.gain.setTargetAtTime(r,e.currentTime,Jn.theme.fade))}stopTheme(e=!1){const t=this.themeSource;if(!t)return;this.themeOffset=this.themeTime,this.themeSource=null;const n=this.themeGain;this.themeGain=null,this.themeGainTarget=null,clearInterval(this.themeClock),n.gain.cancelScheduledValues(this.context.currentTime),n.gain.setValueAtTime(n.gain.value,this.context.currentTime),n.gain.linearRampToValueAtTime(0,this.context.currentTime+(e?0:.1)),this.fadingSources.add(t),t.stop(this.context.currentTime+(e?0:.12)),this.emit()}loadPencil(){return this.buffer?Promise.resolve():this.pencilPromise?this.pencilPromise:(this.pencilPromise=(async()=>{const e=await this.decode(Jn.pencil.sources);if(!this.disposed){if(!e)throw this.pencilFailed=!0,Error("Pencil audio unavailable");this.buffer=e.buffer,this.sync()}})(),this.pencilPromise.catch(e=>{throw this.pencilPromise=null,e}))}bind(e){this.video=e,e.muted=!0;const t=(n,r)=>e.addEventListener(n,r,{signal:this.abort.signal});for(const n of["pause","waiting","seeking","ended","emptied"])t(n,()=>{this.running=!1,this.stopPencil(),this.syncTheme()});for(const n of["playing","seeked"])t(n,()=>{this.running=!e.paused&&e.readyState>=3,this.sync()});t("timeupdate",()=>this.sync()),t("ratechange",()=>{this.stopPencil(),this.sync()})}stopPencil(e=!1){const t=this.source;if(!t)return;this.source=null;const n=this.gain;n.gain.setTargetAtTime(0,this.context.currentTime,.008),this.fadingSources.add(t),t.stop(this.context.currentTime+(e?0:.04)),t.onended=()=>{t.disconnect(),n.disconnect(),this.fadingSources.delete(t),this.suspendWhenIdle()},this.emit()}sync(){if(this.disposed)return;const e=this.video,t=this.context;if(!this.enabled||!this.running||!e||e.paused||e.ended||document.hidden||(t==null?void 0:t.state)!=="running"){this.stopPencil(document.hidden),this.syncTheme(),this.suspendWhenIdle();return}if(!this.buffer){this.pencilFailed||this.loadPencil().catch(()=>{}),this.syncTheme();return}const n=e.playbackRate||1,r=e.currentTime/n,s=(e.duration-e.currentTime)/n;if(r>=this.buffer.duration||s<=.005){this.stopPencil(),this.syncTheme();return}if(this.source&&Math.abs(this.offset+(t.currentTime-this.started)-r)<Jn.pencil.drift){this.syncTheme();return}this.stopPencil();const a=t.createBufferSource(),o=t.createGain();if(a.buffer=this.buffer,a.playbackRate.value=1,o.gain.setValueAtTime(0,t.currentTime),o.gain.linearRampToValueAtTime(Jn.pencil.volume,t.currentTime+Math.min(.015,s/2)),Number.isFinite(s)){const l=Math.min(Jn.pencil.endFade,s/2);o.gain.setValueAtTime(Jn.pencil.volume,t.currentTime+s-l),o.gain.linearRampToValueAtTime(0,t.currentTime+s)}a.connect(o),o.connect(t.destination),this.source=a,this.gain=o,this.offset=r,this.started=t.currentTime,a.start(0,r),a.onended=()=>{a.disconnect(),o.disconnect(),this.fadingSources.delete(a),this.source===a&&(this.source=null,this.syncTheme(),this.emit()),this.suspendWhenIdle()},this.syncTheme(),this.emit()}suspendWhenIdle(){var e;!this.disposed&&!this.enabled&&!this.source&&!this.themeSource&&!this.fadingSources.size&&((e=this.context)==null?void 0:e.state)==="running"&&this.context.suspend().catch(()=>{})}dispose(){var e;this.disposed=!0,this.abort.abort(),clearInterval(this.themeClock),this.stopTheme(!0),this.stopPencil(!0),this.themeBuffer=null,this.buffer=null,this.fadingSources.clear(),(e=this.context)==null||e.close()}}const Jr=i=>Math.max(0,Math.min(1,i));class a1{constructor(e){this.progress=0,this.leadRevealed=!1,this.root=document.createElement("div"),this.root.className="castle-prologue",this.root.hidden=!0,this.root.setAttribute("aria-hidden","true");const t=document.createElement("div");t.className="castle-prologue-verse",this.lines=Nl["zh-TW"].lines.map(()=>t.appendChild(document.createElement("span"))),this.root.append(t),e.append(this.root)}resetLead(){this.leadRevealed=!1}sync(e,t,n,r,s=0){const a=!!(e&&(e.state==="finished"||e.state==="fallback"));if(!n||a){this.progress=0,this.leadRevealed=!1,this.root.hidden=!0;return}s>=.98&&(this.leadRevealed=!0);const o=!!(e&&e.active&&e.frames>0&&e.duration>0&&Number.isFinite(e.duration)&&(e.state==="playing"||e.state==="waiting")),l=s>0||this.leadRevealed,c=o||l;if(this.root.hidden===c&&(this.root.hidden=!c),!c)return;if(this.root.lang!==t){const g=Nl[t];this.root.lang=t,this.lines.forEach((S,m)=>{S.textContent=g.lines[m]})}if(o){const g=e.presentedTime>=0?e.presentedTime:e.time;this.progress=Math.max(this.progress,Jr(g/e.duration));const S=this.progress,p=Jr(.5+(S-Cx.verseChange)/.06);this.lines[0].style.opacity=String(1-p),this.lines[1].style.opacity=String(p);const y=this.leadRevealed?1:Math.max(s,Jr(S/.035));this.root.style.opacity=String(Math.min(y,Jr((1-S)/.045)))}else this.lines[0].style.opacity="1",this.lines[1].style.opacity="0",this.root.style.opacity=String(this.leadRevealed?1:Jr(s));if(this.layout===r.layout)return;this.layout=r.layout;const h=r.pageProjection(),d=h([480,550]),u=h([890,550]),f=Math.min(Math.abs(u.x-d.x),d.x,r.width-d.x);this.root.style.setProperty("--verse-width",Math.max(1,f*2)+"px"),this.root.style.left=d.x+"px",this.root.style.top=d.y+"px"}}const Od={figure:"guide-teacup.webp",standing:"guide-teacup-standing.webp"},o1={"zh-TW":{wear:"換上茶杯洋裝",restore:"換回制服",actorWear:"點選角色換上茶杯洋裝",actorRestore:"點選角色換回制服",wearing:"她換上了茶杯洋裝。",uniform:"她換回了制服。"},en:{wear:"Wear the teacup dress",restore:"Change back into uniform",actorWear:"Dress the guide in the teacup dress",actorRestore:"Change the guide back into uniform",wearing:"She is wearing the teacup dress.",uniform:"She is back in uniform."}},l1={castlePlaying:["castle-guide.webp","castle-guide-flow.webp","guide-rig-repair.webp","guide-run-parts.webp","workshop-source.webp","workshop-room.webp",Od.figure,"journey-page.webp"]},c1={"zh-TW":{title:"正在書寫童話",detail:"一起走入我們的故事",ready:"準備完成",error:"載入時遇到問題，請檢查網路連線。",retry:"重新載入"},en:{title:"Preparing your story",detail:"Preparing the storybook and castle illustration",ready:"Ready",error:"Unable to load the story. Please check your connection.",retry:"Try again"}},h1=i=>`/peirytale-website/assets/${i}`;class u1{constructor(){this.abort=new AbortController,this.stages=new Map,this.urls=new Map,this.cache=new Map}async fetchBytes(e,t=this.abort.signal){const n=await fetch(h1(e),{signal:t});if(!n.ok)throw Error(`Unable to load ${e}`);return n.blob()}load(e,t){if(!this.cache.has(e)){const n=this.fetchBytes(e,t).catch(r=>{throw this.cache.delete(e),r});this.cache.set(e,n)}return this.cache.get(e)}async videoURL(e){const t=AbortSignal.any([this.abort.signal,AbortSignal.timeout(25e3)]),n=await this.load(e,t);if(this.abort.signal.aborted)throw this.abort.signal.reason;return this.urls.has(e)||this.urls.set(e,URL.createObjectURL(n)),this.urls.get(e)}startStage(e){if(this.stages.has(e))return this.stages.get(e);const t=(async()=>{for(const n of l1[e]||[]){if(this.abort.signal.aborted)return;try{await this.load(n)}catch{}}})();return this.stages.set(e,t),t}dispose(){this.abort.abort();for(const e of this.urls.values())URL.revokeObjectURL(e);this.urls.clear()}}const is={size:[960,672],atlas:"castle-guide.webp",flowAtlas:"castle-guide-flow.webp",repairAtlas:"guide-rig-repair.webp",runAtlas:"guide-run-parts.webp",approach:2,settle:0,push:3.4,normalize:.65,invitationAngle:Math.PI/4,pairedDoor:{match:.38,anticipation:.11,joinSpeed:1.05},cornerRadius:4,arrivalSlowdown:.12,perspectiveSpeedPower:4,entryClip:[42,32,926,637],route:[[465,798,156],[465,653,156],[525,608,135],[485,573,118],[485,546,111]],facing:6,running:{turnWindow:.28,lean:.025},door:[484.2,494],lighting:{core:[1.82,1.48,1.08],edge:[1.34,1.43,1.42],range:1050,strength:3.4,veilStart:.72},hitPolygon:[[218,558],[218,333],[244,261],[283,149],[283,105],[363,105],[363,170],[391,170],[483,80],[483,24],[580,24],[580,83],[515,83],[603,205],[666,181],[666,129],[755,129],[755,181],[696,181],[744,288],[744,558]]},tu={"zh-TW":{enter:"跟著她走向城堡，推開故事之門",running:"她正沿著小路跑向城堡。",pushing:"她推開了城堡的門，金色暖光從門內灑出。",lit:"暖光照亮了故事。"},en:{enter:"Follow her to the castle and open the story door",running:"She runs along the path toward the castle.",pushing:"She pushes the castle door open, letting warm golden light spill out.",lit:"Warm light fills the story."}},d1=413,f1=350,p1=[28,17],ua={anchorX:d1,span:f1,nearShift:p1};function rs([i,e]){const t=(ua.anchorX-i)/ua.span;return[i+t*ua.nearShift[0],e+t*ua.nearShift[1]]}const yn={sourceSize:[1445,1088],crop:[42,42,1360,952],size:[960,672],assets:["workshop-source.webp","workshop-room.webp",Od.figure],transition:{hold:.28,turn:1.25,clear:.85},floor:[[90,804],[437,690],[768,712],[1070,774],[1352,847],[1352,892],[1318,936],[1190,972],[170,968],[92,892]],obstacles:[[[57,790],[76,774],[117,785],[125,802],[120,811],[99,810],[62,804]].map(rs),[[436,690],[685,682],[756,722],[722,772],[474,784]],[[768,686],[1100,724],[1070,774],[768,735]],[[1068,752],[1373,799],[1352,847],[1068,800]]],entry:[722,928],cell:16,surfaces:[{id:"left-wall",points:[[30,25,-330],[680,25,-330],[680,715,-120],[30,820,-120]]},{id:"right-wall",points:[[680,25,-330],[1385,25,-330],[1385,835,-120],[680,715,-120]]},{id:"floor",points:[[90,804,-120],[437,690,-120],[768,712,-120],[1070,774,-120],[1352,847,-120],[1352,976,320],[373,976,320]]},{id:"table-top",points:[[431,489,-25],[670,514,-25],[766,551,70],[683,609,70],[446,548,70]]},{id:"shelf-back",points:[[796,258,-48],[1083,277,-48],[1083,656,-48],[796,619,-48]]},{id:"shelf-top",points:[[785,363,30],[1086,394,30],[1086,418,65],[785,389,65]]},{id:"shelf-middle",points:[[785,492,30],[1086,522,30],[1086,544,65],[785,515,65]]},{id:"shelf-lower",points:[[785,613,30],[1086,644,30],[1086,665,65],[785,635,65]]},{id:"shelf-case",points:[[768,225,12],[797,239,12],[797,671,12],[1084,710,12],[1084,264,12],[1116,278,12],[1116,750,12],[770,703,12]]},{id:"fabric-bin",points:[[1068,686,175],[1372,727,175],[1372,798,175],[1345,836,240],[1068,777,240]]}]},Pt=(i,e,t,n,r,s,a=100,o={})=>({id:i,kind:e,label:{"zh-TW":t,en:n},polygon:r,approach:s,depth:a,thickness:e==="book"?8:e==="fabric"?12:e==="machine"?23:3,visual:{asset:"workshop-source.webp",mapping:"source-projection"},...o}),m1=[Pt("dress-teacups","dress","茶杯圖案洋裝","Teacup dress",[[164,394],[185,394],[204,405],[232,418],[252,447],[253,469],[239,487],[220,487],[220,511],[242,561],[284,657],[291,687],[278,705],[237,715],[167,720],[103,706],[72,692],[77,667],[103,580],[130,514],[136,490],[112,491],[95,479],[92,453],[107,424],[136,411]].map(rs),rs([320,777]),110),Pt("dress-patchwork","dress","想像中的吊帶洋裝","The pinafore I imagined",[[238,375],[247,369],[255,373],[265,404],[305,402],[307,373],[318,367],[321,375],[319,403],[326,416],[321,456],[317,469],[331,493],[348,540],[367,599],[377,622],[365,634],[334,640],[307,643],[284,646],[270,603],[252,551],[228,499],[221,486],[240,484],[252,467],[253,452],[246,430],[235,411],[249,406]].map(rs),rs([382,755]),103),Pt("sewing-machine","machine","裁縫機","Sewing machine",[[512,460],[517,444],[531,434],[576,435],[611,439],[625,444],[625,431],[627,423],[645,423],[650,430],[646,446],[648,449],[665,461],[678,482],[681,540],[667,553],[525,534],[518,522],[543,518],[548,499],[550,484],[526,482],[515,475]],[712,802],120),Pt("book-cakes","book","藍底午茶書本","Tea on blue book",[[809,259],[880,269],[879,378],[801,367]],[760,802],63),Pt("book-patchwork","book","草莓拼被書本","Strawberry patchwork book",[[897,264],[980,278],[974,385],[887,378]],[799,807],65),Pt("book-garden","book","玫瑰花譜書本","Rose garden book",[[992,276],[1079,287],[1070,396],[982,386]],[853,821],67),Pt("book-blue-stripe","book","草莓格窗書本（中層左）","Strawberry windows book (middle left)",[[799,407],[823,394],[824,487],[800,491]],[776,811],65),Pt("book-peach","book","粉紫午茶書本（中層）","Tea on lilac book (middle shelf)",[[825,408],[850,398],[848,494],[824,491]],[795,815],67),Pt("book-rose-stripe","book","粉紫貓咪書本（中層）","Cats in lilac stripes book (middle shelf)",[[852,411],[879,400],[876,497],[850,495]],[816,818],69),Pt("book-strawberry","book","草莓格窗書本（中層中）","Strawberry windows book (middle center)",[[881,413],[907,406],[903,500],[878,498]],[837,823],71),Pt("book-flowers","book","玫瑰花譜書本（中層）","Rose garden book (middle shelf)",[[909,416],[937,411],[934,504],[905,502]],[859,827],73),Pt("book-violet","book","淡紫小方格書本（中層）","Lavender keepsakes book (middle shelf)",[[940,420],[966,414],[964,507],[937,505]],[881,833],75),Pt("book-sky","book","藍底花影書本（中層）","Indigo flowers book (middle shelf)",[[969,423],[994,417],[995,510],[967,508]],[904,837],77),Pt("book-lilac","book","淡紫小方格書本（下層）","Lavender keepsakes book (lower shelf)",[[797,533],[825,516],[824,613],[797,610]],[780,813],75),Pt("book-daisy","book","藍底花影書本（下層）","Indigo flowers book (lower shelf)",[[826,535],[850,520],[848,615],[825,614]],[801,818],77),Pt("book-pink-stripe","book","粉紫貓咪書本（下層）","Cats in lilac stripes book (lower shelf)",[[853,539],[878,525],[876,619],[850,617]],[823,822],79),Pt("book-red","book","紅白布拼圖書本","Red and cream patchwork book",[[880,542],[906,529],[904,622],[878,619]],[845,827],81),Pt("book-raspberry","book","粉紫午茶書本（下層）","Tea on lilac book (lower shelf)",[[908,545],[936,532],[931,625],[906,623]],[866,831],83),Pt("book-check","book","草莓格窗書本（下層）","Strawberry windows book (lower shelf)",[[938,546],[962,535],[958,628],[934,626]],[888,836],85),Pt("book-horizontal-pink","book","平放的粉紫午茶書本","Lying tea on lilac book",[[976,573],[1086,586],[1084,611],[970,598],[966,587]],[938,848],88),Pt("book-horizontal-floral","book","平放的玫瑰花譜書本","Lying rose garden book",[[968,599],[1084,612],[1080,642],[965,626],[961,614]],[956,854],87),Pt("fabric-strawberry","fabric","草莓圖案布捲","Strawberry fabric roll",[[1138,468],[1142,464],[1157,462],[1158,453],[1161,448],[1170,446],[1182,449],[1191,453],[1193,457],[1191,466],[1189,472],[1197,472],[1200,476],[1198,487],[1153,707],[1100,695],[1134,485]],[1048,843],125,{axis:[1127,700]}),Pt("fabric-cats","fabric","貓咪圖案布捲","Cat-pattern fabric roll",[[1200,477],[1206,474],[1212,474],[1213,462],[1216,457],[1227,457],[1240,461],[1247,465],[1248,469],[1245,482],[1256,482],[1258,486],[1212,721],[1154,708],[1198,486]],[1135,868],128,{axis:[1183,714]}),Pt("fabric-navy","fabric","深藍花卉布捲","Navy floral fabric roll",[[1258,488],[1264,483],[1269,483],[1271,469],[1274,465],[1285,465],[1298,469],[1303,473],[1304,478],[1301,489],[1309,490],[1311,494],[1268,733],[1213,721],[1256,496]],[1220,886],131,{axis:[1241,727]}),Pt("fabric-rose","fabric","玫瑰花卉布捲","Rose floral fabric roll",[[1310,493],[1316,488],[1325,488],[1326,478],[1330,474],[1340,474],[1353,478],[1358,482],[1357,488],[1355,495],[1366,496],[1368,500],[1337,725],[1309,741],[1269,733]],[1296,913],134,{axis:[1299,738]})],Ma={"zh-TW":{title:"Departure - 裁縫工坊",description:"手繪工坊裡，三件洋裝掛在左側；窗邊是裁縫機，藍色書架與四捲布在右側。點選物件，她會跑到物件前方。",ready:"光退去，裁縫工坊出現在書頁上。",entering:"她從書頁下方跑進工坊。",actorReady:"她在工坊下方停下了。",nextCornerLabel:"點擊右下角摺頁，前往下一頁：旅程還在繼續",nextCornerAnnounce:"四個角落都逛完了，右下角摺頁已掀起，點擊可前往旅程還在繼續。",guide:"工坊裡的角色",floor:"在地板上移動角色",floorHelp:"點選地板即可跑過去；聚焦此按鈕後，可用方向鍵移動，Home、Page Up、End、Page Down 斜向移動。",floorMoving:"她正跑向那裡。",floorArrived:"她到了。",moving:"正跑向：",arrived:"已到達：",choose:"探索工坊物件",selected:"已選取：",close:"收起物件說明",return:"回到城堡",loading:"工坊載入中…",error:"工坊尚未載入完成。",retry:"重新載入工坊",hint:"可點選洋裝、裁縫機、書本與布捲",kind:{dress:"洋裝",machine:"裁縫機",book:"書本",fabric:"布捲"},detail:{dress:"看看洋裝上的手繪花紋。",machine:"窗邊的裁縫機，等候下一個故事。",book:"從書架取出一點靈感。",fabric:"看看這捲布的花色。"}},en:{title:"Departure - Atelier of Dreams",description:"Three dresses hang at the left of the hand-drawn workshop. A sewing machine sits by the window; a blue bookcase and four fabric rolls stand at the right. Select an object and she will run over to it.",ready:"The light clears, revealing the Atelier of Dreams on the pages.",entering:"She runs into the workshop from the bottom of the pages.",actorReady:"She stops near the bottom of the workshop.",nextCornerLabel:"Click the curled bottom-right corner to turn to the next page: The journey continues",nextCornerAnnounce:"All four corners explored. The bottom-right page corner has lifted to continue the journey.",guide:"The workshop guide",floor:"Run across the workshop floor",floorHelp:"Click the floor to run there. When this button has focus, use arrow keys; Home, Page Up, End and Page Down move diagonally.",floorMoving:"She runs over there.",floorArrived:"She has arrived.",moving:"Running to: ",arrived:"Arrived at: ",choose:"Explore workshop objects",selected:"Selected: ",close:"Close object description",return:"Return to castle",loading:"Loading the workshop…",error:"The workshop could not finish loading.",retry:"Try loading the workshop again",hint:"Explore the dresses, sewing machine, books and fabric",kind:{dress:"Dress",machine:"Sewing machine",book:"Book",fabric:"Fabric roll"},detail:{dress:"Take a closer look at the hand-drawn pattern on the dress.",machine:"The sewing machine by the window awaits the next story.",book:"A little inspiration from the bookshelf.",fabric:"Take a closer look at the pattern on this fabric roll."}}},Bd=([i,e])=>[(i-yn.crop[0])/yn.crop[2]*yn.size[0],(e-yn.crop[1])/yn.crop[3]*yn.size[1]],Zi={fadeIn:500,hold:1350,castleHold:2200,workshopHold:2400,fadeOut:550,castleVerseLeadStart:1950,castleVerseLeadDuration:600,journeyLeadDuration:1100},kd=i=>i==="castle"?Zi.castleHold:i==="workshop"?Zi.workshopHold:Zi.hold,g1=i=>Zi.fadeIn+kd(i)+Zi.fadeOut,nu={castle:{number:"1","zh-TW":{name:"prologue",label:"1 / prologue",line:"日常，也值得寫成童話"},en:{name:"prologue",label:"1 / prologue",line:"Everyday life deserves a fairytale, too"}},workshop:{number:"2","zh-TW":{name:"departure",label:"2 / departure",line:"推開門扉，朝心裡的光出發"},en:{name:"departure",label:"2 / departure",line:"Step through the door, toward the light within"}},journey:{number:"3",persistLabel:!0,"zh-TW":{name:"onward",label:"3 / onward",line:""},en:{name:"onward",label:"3 / onward",line:""}}},No=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function _1(i,e){var s;const t=i.dataset.readingPortrait==="true";if(e){const a=e.pageProjection(),o=[[8,8],[952,8],[952,664],[8,664]].map(a),l=Math.min(...o.map(u=>u.x)),c=Math.min(...o.map(u=>u.y)),h=Math.max(...o.map(u=>u.x))-l,d=Math.max(...o.map(u=>u.y))-c;if(t&&h>e.width+1){const u=Math.max(54,c);return{left:0,top:u,width:e.width,height:Math.min(e.height-u-64,d)}}return{left:l,top:c,width:h,height:d}}const n=(s=i.querySelector(".spread"))==null?void 0:s.getBoundingClientRect();if(!n)return null;const r=i.getBoundingClientRect();if(t&&n.width>r.width+1){const a=Math.max(54,n.y-r.y);return{left:0,top:a,width:r.width,height:Math.min(r.height-a-64,n.height)}}return{left:n.x-r.x,top:n.y-r.y,width:n.width,height:n.height}}class v1{constructor(e,t,n,r){this.stage=e,this.book=t,this.lang=n,this.announce=r,this.root=document.createElement("div"),this.root.id="chapter-intro",this.root.hidden=!0,this.root.setAttribute("aria-live","polite"),e.append(this.root),this.chapterId=null,this.renderedKey=null,this.active=!1,this.elapsed=0,this.frame=0,this.last=null,this.manual=!1,this.onDone=null,this.onProgress=null,this.paused=!1}duration(){return g1(this.chapterId)}opacityAt(e){const{fadeIn:t,fadeOut:n}=Zi,r=kd(this.chapterId);return e<=0?0:e<t?No(e/t):e<t+r?1:e<t+r+n?1-No((e-t-r)/n):0}castleVerseLeadAt(e){if(this.chapterId!=="castle")return 0;const{castleVerseLeadStart:t,castleVerseLeadDuration:n}=Zi;return e<=t?0:No((e-t)/n)}start(e,{quiet:t=!1,onProgress:n=null,onDone:r=()=>{}}={}){var l;this.cancel();const s=nu[e];if(!s){r();return}if(t){this.root.dataset.chapter=e,this.root.dataset.state="done",r();return}this.chapterId=e,this.active=!0,this.manual=!1,this.paused=!1,this.elapsed=0,this.last=null,this.onProgress=n,this.onDone=r,this.render(),this.root.hidden=!1,this.root.dataset.chapter=e,this.root.dataset.state="showing",this.root.style.opacity="0",this.lastLayout=null,this.lastPortrait=null,this.position();const a=s[this.lang()];(l=this.announce)==null||l.call(this,a.line?`${a.label} ${a.line}`:a.label);const o=c=>{if(!this.active||this.manual)return;if(this.paused||document.hidden){this.last=null,this.frame=requestAnimationFrame(o);return}const h=this.last==null?0:Math.min(100,Math.max(0,c-this.last));this.last=c;const d=this.duration();if(this.elapsed=Math.min(d,this.elapsed+h),this.applyFrame(),this.elapsed>=d){this.finish();return}this.frame=requestAnimationFrame(o)};this.frame=requestAnimationFrame(o)}applyFrame(){var e;this.root.style.opacity=String(this.opacityAt(this.elapsed).toFixed(4)),this.position(),(e=this.onProgress)==null||e.call(this,this.elapsed,this.castleVerseLeadAt(this.elapsed))}seek(e){if(!this.active)return;this.manual=!0,this.frame&&(cancelAnimationFrame(this.frame),this.frame=0);const t=this.duration();this.elapsed=Math.max(0,Math.min(t,e)),this.applyFrame(),this.elapsed>=t&&this.finish()}setPaused(e){this.paused=!!e,this.active&&(this.root.hidden=this.paused,this.paused||(this.last=null))}render(){if(!this.chapterId)return;const e=nu[this.chapterId];if(!e)return;const t=this.lang(),n=`${this.chapterId}:${t}`;if(this.renderedKey===n)return;this.renderedKey=n;const r=e[t];this.root.lang=t,this.root.innerHTML=`<p class="chapter-intro-label" data-chapter-label>${r.label}</p>${r.line?`<h2 class="chapter-intro-heading" data-chapter-heading>${r.line}</h2>`:""}`}position(){var n;if(this.root.hidden)return;const e=this.stage.dataset.readingPortrait;if(this.book&&this.lastLayout===this.book.layout&&this.lastPortrait===e)return;this.lastLayout=((n=this.book)==null?void 0:n.layout)??null,this.lastPortrait=e;const t=_1(this.stage,this.book);t&&(Object.assign(this.root.style,{left:`${t.left}px`,top:`${t.top}px`,width:`${t.width}px`,height:`${t.height}px`}),this.root.style.setProperty("--spread-w",`${t.width}px`),this.root.style.setProperty("--spread-h",`${t.height}px`))}finish(){if(!this.active)return;const e=this.onDone,t=this.onProgress;this.elapsed=this.duration(),t==null||t(this.elapsed,this.castleVerseLeadAt(this.elapsed)),this.stopTimer(),this.active=!1,this.onDone=null,this.onProgress=null,this.root.hidden=!0,this.root.style.opacity="0",this.root.dataset.state="done",e==null||e()}cancel(){this.stopTimer(),this.active=!1,this.chapterId=null,this.renderedKey=null,this.lastLayout=null,this.lastPortrait=null,this.onDone=null,this.onProgress=null,this.elapsed=0,this.manual=!1,this.paused=!1,this.root.hidden=!0,this.root.style.opacity="0",this.root.dataset.state="idle",delete this.root.dataset.chapter}stopTimer(){this.frame&&(cancelAnimationFrame(this.frame),this.frame=0),this.last=null}dispose(){this.cancel(),this.root.remove()}}const Us=2,gt=3,ut=4,fn=5,Ha=document.querySelector("#app"),x1=(i,e)=>{try{return localStorage.getItem(i)||e}catch{return e}},S1=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},M1=new URLSearchParams(location.search);let Ie=M1.get("lang")||x1("peiry-language","zh-TW");Qt[Ie]||(Ie="zh-TW");const zd=matchMedia("(prefers-reduced-motion: reduce)");let ke=zd.matches,fe=-1,wn=-1,Ft=!1,Ke=!1,nt=!1,qi=0,un=0,N,$t,pn,As=!1,ue,iu,pt,Fo,$e,B,Bt,rn,ru,fi=!1,Ol=!1,Ct=!1,Be,hn,Oo,Pn,su,ct,On="idle",ya=null,hi=0,pi=location.hash==="#workshop",Cr=null,Bl=!1,wr=0,Vi=0;const Rn=new s1(Wd),da=document.querySelector("#loading-progress");function au(i){i===void 0?da.removeAttribute("value"):da.value=i,da.parentElement.style.setProperty("--loading-fill",`${i===void 0?100:da.value}%`)}const Vt=new u1,Dr=new URLSearchParams(location.search).has("rig-test"),gc=Dr||!1,Bo=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);Ha.innerHTML='<main class="stage"><canvas id="world" aria-hidden="true"></canvas><div id="book-ui"></div><div class="rotation-arrows" aria-hidden="true"><svg class="rotation-arrow left" viewBox="0 0 64 72"><defs><linearGradient id="arrow-ink" x1="0" y1="0" x2="1" y2="1"><stop class="arrow-stop-a" stop-color="#ac6e88"/><stop class="arrow-stop-b" offset=".52" stop-color="#927bae"/><stop class="arrow-stop-c" offset="1" stop-color="#688ab3"/></linearGradient></defs><path d="M51 11C27 13 16 25 16 39c0 10 6 16 17 19"/><path d="m25 50 9 9-12 3"/></svg><svg class="rotation-arrow right" viewBox="0 0 64 72"><path d="M51 11C27 13 16 25 16 39c0 10 6 16 17 19"/><path d="m25 50 9 9-12 3"/></svg></div><div id="cover-copy" class="cover-heading"></div><button id="open-prompt" class="open-book" data-action="open"></button><p id="announcement" class="sr-only" aria-live="polite"></p></main>';const Ge=document.querySelector("#world"),bt=document.querySelector("#book-ui"),Hi=document.querySelector("#cover-copy"),Sn=document.querySelector("#open-prompt"),y1=document.querySelector(".rotation-arrows"),rt=Ge.parentElement,Xn=document.createElement("button"),Br=document.createElement("p"),Mn=document.createElement("div");Mn.className="castle-film-loading";Mn.hidden=!0;Mn.setAttribute("role","status");Mn.innerHTML='<span></span><div class="loading-meter" aria-hidden="true"><span class="loading-rainbow"></span></div>';rt.append(Mn);Xn.className="reading-toggle";Xn.dataset.action="reading-view";Xn.hidden=!0;Br.id="reading-help";Br.className="sr-only";rt.append(Xn,Br);const Ar=new a1(rt),b1=new Map(m1.map(({id:i,polygon:e})=>{const t=e.map(n=>Bd(n)[0]/yn.size[0]);return[i,[Math.min(...t),Math.max(...t)]]}));let Ji=!1,gi=null,Vd;const Ns=new ff(rt),ou=i=>i===Us;function Ga(i){var h;rt.dataset.readingPortrait==="true"!==i&&(rt.dataset.readingPortrait=String(i));const e=!!(i&&Ji);rt.dataset.readingOverview==="true"!==e&&(rt.dataset.readingOverview=String(e));const t=(B==null?void 0:B.mode)==="workshop"?B.actor:null,n=!N||(t==null?void 0:t.state)==="idle"||(t==null?void 0:t.state)==="moving";let r=null;i&&!Ft&&(ou(fe)&&(!Ke||ou(wn))&&(r="text"),fe===gt&&(!Ke||Bl)&&(!N||ue!=null&&ue.complete&&!N.completion)&&(r="castle"),!Ke&&fe===ut&&(n?r="workshop":Bl&&(r="castle")),!Ke&&fe===fn&&(r="journey"));const s=!Ct||nt||!r||r==="castle"&&(Ke||fe===ut);Xn.hidden!==s&&(Xn.hidden=s);const a=!s&&r==="workshop"&&!e&&rt.dataset.readingPannable==="true"&&(!N||(t==null?void 0:t.state)==="idle"&&!t.change&&!N.framing&&!(ct!=null&&ct.active))&&((h=Bt||rn)==null?void 0:h.viewer.layer.hidden);Ns.sync(a,Ie);const o=kc[Ie][Ji?"detail":"overview"];Xn.textContent!==o&&(Xn.textContent=o);const l=kc[Ie].pan;Br.textContent!==l&&(Br.textContent=l);const c={chapter:Ji?null:r,instant:ke||!Ct,center:gi};if(c.chapter==="workshop"){const d=(t==null?void 0:t.getPosition())||(rn==null?void 0:rn.getPoint())||yn.entry;c.subject=Bd(d)[0]/yn.size[0],c.object=b1.get((t==null?void 0:t.target)||(rn==null?void 0:rn.selected))}return c}function Hd({width:i,height:e,x:t,y:n,scale:r}){Vd={width:i,x:t};const s=r>1&&i>((N==null?void 0:N.width)??rt.clientWidth)+1;rt.dataset.readingPannable==="true"!==s&&(rt.dataset.readingPannable=String(s),s?Xn.setAttribute("aria-describedby",Br.id):Xn.removeAttribute("aria-describedby")),bt.style.setProperty("--book-width",`${i}px`),bt.style.setProperty("--book-height",`${e}px`),bt.style.setProperty("--book-center-x",`${t}px`),bt.style.setProperty("--book-center-y",`${n}px`)}function Yi(){const i=rt.clientWidth,e=rt.clientHeight,t=Ga(Ds(i,e));if(t.chapter){const n=Math.min(.84*i,(e-160)*1.428571,943),r=Math.min(.588*i,e-160,660),s=vd(i,e,n,r,{...t,instant:!0},Ra);Hd({width:n*s.scale,height:r*s.scale,x:i/2-(s.center-.5)*n*s.scale,y:e/2-s.lift,scale:s.scale})}else{rt.dataset.readingPannable="false",Xn.removeAttribute("aria-describedby");for(const n of["--book-width","--book-height","--book-center-x","--book-center-y"])bt.style.removeProperty(n)}rn==null||rn.position(),rn&&Ns.sync(t.chapter==="workshop"&&Ct&&!nt&&rt.dataset.readingPannable==="true"&&rn.viewer.layer.hidden,Ie),Pn==null||Pn.position(),hn==null||hn.position(),ct==null||ct.position()}const kn=document.createElement("button");kn.id="castle-enter";kn.hidden=!0;kn.dataset.action="castle-enter";Ha.querySelector(".stage").append(kn);let lu="idle",cu,Na=!1;function Ui(i){if(!N)return;if(i){if(Ge.dataset.adventureState=i.state,Ge.dataset.adventureTime=i.time.toFixed(3),i.state===lu)return;lu=i.state,Wa(),qa();const t={approaching:"running",pushing:"pushing",lit:"lit"}[i.state];t&&(document.querySelector("#announcement").textContent=tu[Ie][t])}const e=Ct&&fe===gt&&!Ke&&!nt&&!Ft&&Ge.dataset.rigHandoff==="complete";if(e&&!ke&&!($e!=null&&$e.approachReady)&&Yd(),kn.hidden=!e||!ke&&!($e!=null&&$e.approachReady)||!($e!=null&&$e.loaded)||(B==null?void 0:B.mode)!=="castle",kn.disabled=($e==null?void 0:$e.state)!=="idle",kn.setAttribute("aria-label",tu[Ie].enter),Na&&!kn.hidden&&!kn.disabled&&(Na=!1,$e.start()),e&&cu!==N.layout){cu=N.layout;const t=is.hitPolygon.map(N.pageProjection()),n=t.map(c=>c.x),r=t.map(c=>c.y),s=Math.min(...n),a=Math.min(...r),o=Math.max(...n)-s,l=Math.max(...r)-a;Object.assign(kn.style,{left:`${s}px`,top:`${a}px`,width:`${o}px`,height:`${l}px`,clipPath:`polygon(${t.map(c=>`${(c.x-s)/o*100}% ${(c.y-a)/l*100}%`).join(",")})`})}}function Wa(){Bt==null||Bt.positionGuide(),N&&B&&N.pageFilm===B&&N.updatePageFilmMaps()}function Gd(){return Ct&&!Ke&&!nt&&!Ft&&(fe===ut||fe===gt&&(B==null?void 0:B.mode)==="castle")}let ko=!1;function _c(){var t,n;if(!N)return;const i=fe===ut&&(B==null?void 0:B.mode)==="workshop"&&!B.hasRemainingHints()&&((n=(t=Bt==null?void 0:Bt.viewer)==null?void 0:t.layer)==null?void 0:n.hidden)!==!1&&B.actor.state!=="entering"&&B.actor.state!=="hidden";i&&!(Be!=null&&Be.loaded)&&Fs().catch(console.warn);const e=Ct&&!ke&&!Ft&&!Ke&&!nt&&(fe===Us||i);N.setPageHint(e,i?260:void 0)}function kl(i){if(N){if(i){Ge.dataset.workshopState;const e=Ge.dataset.workshopActorState;Ge.dataset.workshopState=i.mode,Ge.dataset.workshopLoading=String(i.loading),Ge.dataset.workshopError=i.error||"",Ge.dataset.workshopActorState=i.actorState,Ge.dataset.workshopActorTarget=i.actorTarget||"",Ge.dataset.workshopHintsRemaining=String(i.hintsRemaining??""),i.mode==="workshop"&&!ko&&(ko=!0,document.querySelector("#announcement").textContent=Ma[Ie].ready),i.mode==="workshop"&&i.actorState==="entering"&&e!=="entering"&&(document.querySelector("#announcement").textContent=Ma[Ie].entering),i.mode==="workshop"&&i.actorState==="idle"&&e==="entering"&&(document.querySelector("#announcement").textContent=Ma[Ie].actorReady);const t=i.dressed!==(Ge.dataset.workshopDressed==="true");i.mode==="workshop"&&!i.changing&&t&&(document.querySelector("#announcement").textContent=o1[Ie][i.dressed?"wearing":"uniform"]),i.changing||(Ge.dataset.workshopDressed=String(i.dressed)),i.mode==="castle"&&(ko=!1)}Wa(),Ui(),Bt==null||Bt.sync(Gd()),_c()}}function Xa(){return Ct&&!Ke&&!nt&&!Ft&&fe===fn}function Rs(i){i&&N&&(Ge.dataset.journeyState=i.state,Ge.dataset.journeyTime=String(i.time),Ge.dataset.journeyOpacity=String(i.opacity));const e=N?(Be==null?void 0:Be.state)||"idle":(Pn==null?void 0:Pn.state)||"idle";hn==null||hn.sync({visible:Xa(),phase:e})}kn.addEventListener("click",()=>$e==null?void 0:$e.start());Ge.addEventListener("bookresize",()=>{Ui(),Bt==null||Bt.position(),hn==null||hn.position(),ct==null||ct.position()});bt.style.setProperty("--printed-label-top",`${Fn.layout.labelY/1408*100}%`);bt.style.setProperty("--printed-heading-top",`${Fn.layout.headingY/1408*100}%`);bt.style.setProperty("--printed-center",`${Fn.layout.x/1024*100}%`);bt.style.setProperty("--cover-image",'url("/peirytale-website/assets/storybook-cover.webp")');Ge.addEventListener("bookresize",({detail:i})=>{Hd(i),Sn.style.setProperty("--book-height",`${i.height}px`),y1.style.setProperty("--book-height",`${i.height}px`)});function Wd(i){const e=bt.querySelector("[data-action=music]");if(e){const t=i.enabled?Qt[Ie].musicOff:Qt[Ie].musicOn;e.querySelector(".music-label").textContent=t,e.setAttribute("aria-label",t),e.setAttribute("aria-pressed",String(i.enabled))}typeof Ge<"u"&&(Ge.dataset.musicEnabled=String(i.enabled),Ge.dataset.musicPlaying=String(i.playing),Ge.dataset.musicContext=i.context,Ge.dataset.musicThemePlaying=String(i.themePlaying),Ge.dataset.musicPencilPlaying=String(i.pencilPlaying),Ge.dataset.musicThemeTime=i.themeTime.toFixed(3),Ge.dataset.musicThemeDuration=i.themeDuration.toFixed(3),Ge.dataset.musicThemeAsset=i.themeAsset)}function vc(){return fe===gt&&!!N&&!ke&&((ct==null?void 0:ct.active)||!ue||!ue.complete||!!N.completion||!!($e&&$e.state!=="idle"))}function Xd(){return fe===gt&&!!N&&!ke&&(!ue||!ue.complete)}function qa(){const i=vc(),e=bt.querySelector("[data-action=previous]"),t=bt.querySelector("[data-action=next]");e&&(e.disabled=Ke||i),t&&(t.disabled=Ke||i),Ge.dataset.nextLocked=String(Xd()),Ge.dataset.pageTurnLocked=String(i)}function xc(){if(!Xd()){if(N&&wn===gt&&!(B!=null&&B.visitedOnce)){if(fe!==gt||Ke)return;(!$e||$e.state==="idle")&&(Na=!0,Ui());return}Ln(wn===fn?-1:wn+1)}}let qd,zl=!1;const E1=new Promise(i=>{qd=i}),zo=()=>zl?new Promise(i=>requestAnimationFrame(i)):Promise.race([An(),E1]);function Hr(i=!1){return i||(zl=!0,qd()),Fo??(Fo=Promise.all([Gn(()=>import("./controller-wWWkGHFx.js"),__vite__mapDeps([0,1])),Gn(()=>import("./controller-C8pRaPOO.js"),__vite__mapDeps([2,3,4,5,1])),Gn(()=>import("./chapter-VJtCs06s.js"),__vite__mapDeps([6,7,8,4,5,3])),Gn(()=>import("./ui-DOVEu4L-.js"),__vite__mapDeps([9,10,11,7,12]))]).then(async([{CastleRig:e},{CastleAdventure:t},{WorkshopChapter:n},{WorkshopUI:r}])=>{pt=new e(N.renderer,()=>N.dirty=!0,()=>{Ge.dataset.rigActive=String(!!(pt!=null&&pt.active)),Ge.dataset.rigMode=(pt==null?void 0:pt.mode)||"loading"},()=>zl?new Promise(o=>requestAnimationFrame(o)):zo()),Dr&&(window.__peiryCastleRig=pt,window.__peiryBook=N);const s=[is.atlas,is.flowAtlas,is.repairAtlas,is.runAtlas],a=await Promise.all(s.map(o=>Vt.load(o)));if(await zo(),Vt.abort.signal.aborted||($e=new t(pt,Ui,...a),Dr&&(window.__peiryCastleAdventure=$e),await $e.ready,await zo(),Vt.abort.signal.aborted))throw Vt.abort.signal.reason;return $e.guide.prepareSources(),B=new n($e,Vt,kl,Wa),Bt=new r(Ha.querySelector(".stage"),N,B,()=>Ie,o=>document.querySelector("#announcement").textContent=o),Dr&&(window.__peiryWorkshop=B,window.__peiryWorkshopUI=Bt),B.onTurn=R1,B.onReturn=()=>Ln(gt),B.onNextJourney=()=>Ln(fn),B.onHintsChange=_c,B.onRetryDirect=()=>Ln(ut,{immediate:!0}),B.onIntro=()=>{fe!==ut||(B==null?void 0:B.mode)!=="intro"||ct.start("workshop",{quiet:ke,onDone:()=>{fe===ut&&(B==null?void 0:B.mode)==="intro"&&(B.beginWorkshopReveal(),kl())}})},Ge.dataset.rigReady="true",pt}).catch(e=>{throw Fo=null,$e==null||$e.dispose(),pt==null||pt.dispose(),$e=null,pt=null,e})),Fo}async function Fs(i=!1){return N?(Oo??(Oo=Promise.all([Hr(i),Gn(()=>import("./chapter-D8yTMqdH.js"),__vite__mapDeps([13,14,4,3,5])),Gn(()=>import("./ui-C_22hAcJ.js"),__vite__mapDeps([15,14,12]))]).then(async([,{JourneyChapter:e},{JourneyUI:t}])=>(Be=new e(N.renderer,Vt,()=>($e==null?void 0:$e.guide)||null,()=>{var n,r;return((r=(n=B==null?void 0:B.workshop)==null?void 0:n.dressAtlas)==null?void 0:r.image)||null},Rs,()=>N==null?void 0:N.updatePageFilmMaps()),hn=new t(rt,N,()=>Ie,n=>document.querySelector("#announcement").textContent=n),Dr&&(window.__peiryJourney=Be,window.__peiryJourneyUI=hn),N.attachJourney(Be),await Be.prepare(),N.updatePageFilmMaps(),Be)).catch(e=>{throw Oo=null,e})),Oo):null}async function Sc(i=!1){await Hr(i),await pt.ready,$e.material.uniforms.doorMasks.value=pt.masks,Yd()}function Yd(){const i=$e,e=()=>!i.disposed&&i.state==="idle"&&!i.renderer.getContext().isContextLost()&&(B==null?void 0:B.mode)==="castle"&&B.actor.state==="hidden";!(i!=null&&i.loaded)||i.approachReady||i.approachPreparation||!e()||i.prepareApproach(e).then(t=>{t&&Ui()}).catch(t=>{console.warn("Castle preload unavailable.",t.message),i.disposed||(i.approachReady=!0,Ui())})}let Vo,Ho=!1;function Mc(){return pt.nativeSource?Promise.resolve():(Vo??(Vo=Promise.all([ue.ready,Sc()]).then(()=>pt.capture(ue.texture)).finally(()=>{Vo=null})),Vo)}async function w1(){var e;if(fi)return;fi=!0;const i=++wr;try{if(await Promise.all([Sc(),ue.ready]),i!==wr||pt.disposed||ue.disposed||(ue.tick(),await pt.capture(ue.texture),i!==wr)||!await new Promise(n=>{const r=()=>{if(i!==wr||pt.disposed||ue.disposed){n(!1);return}if(fe===gt&&!Ke&&!nt&&!Ft&&N.bindingMotion==="open"&&!N.animation&&(!N.completion||ke)){n(!0);return}requestAnimationFrame(r)};requestAnimationFrame(r)})||(ke||await((e=$e.approachPreparation)==null?void 0:e.catch(()=>!1)),i!==wr||pt.disposed||ue.disposed))return;N.attachPageFilm(B),pt.resume(),B.setActive(Ct&&fe===gt&&!Ke&&!nt&&!Ft,ke),Ge.dataset.rigHandoff="complete",Ui()}catch(t){fi=!1,console.warn("Local castle animation unavailable; keeping completed artwork.",t.message)}}const T1=2e3;let Kr=null,fa=!1;function Ya(){N&&Ct&&fe===gt&&On==="done"&&!Ke&&!nt&&!Ft&&!ke&&!(ue!=null&&ue.complete)&&!(ue!=null&&ue.frames)?!fa&&Kr===null&&(Kr=setTimeout(()=>{Kr=null,fa=!0,Ya()},T1)):(clearTimeout(Kr),Kr=null,fa=!1);const e=!fa;if(Mn.hidden!==e&&(Mn.hidden=e),e)return;Mn.lang!==Ie&&(Mn.lang=Ie,Mn.firstElementChild.textContent=fc[Ie].preparing);const t=N.pageProjection()([480,336]),n=Math.min(125,rt.clientWidth/2);Mn.style.left=`${Math.max(n,Math.min(rt.clientWidth-n,t.x))}px`,Mn.style.top=`${t.y}px`}Ge.addEventListener("bookresize",()=>{Mn.hidden||Ya()});function C1(i){ya=i,(i.state==="finished"||i.state==="fallback"||i.frames>0)&&(hi=0),Ar.sync(i,Ie,N&&fe===gt&&!ke&&!Ke&&!nt&&!Ft,N,hi),i.active&&(i.state==="playing"||ke&&i.state==="finished")&&Vt.startStage("castlePlaying"),N&&fe===gt&&!pi&&i.active&&(i.state==="fallback"||i.state==="finished"&&(ue!=null&&ue.finishedNaturally||ke&&(ue!=null&&ue.complete)))&&w1(),Ge.dataset.filmState=i.state,Ge.dataset.filmTime=i.time.toFixed(4),Ge.dataset.filmActive=String(i.active),Ge.dataset.filmFrames=String(i.frames),Ge.dataset.filmSource=i.source,Ge.dataset.filmGeneration=String(i.generation),Ge.dataset.filmRecoveries=String(i.recoveries),Ge.dataset.filmPresentedTime=i.presentedTime.toFixed(4),qa(),Ya(),i.state==="finished"&&i.active&&(ue!=null&&ue.finishedNaturally)&&!Ol&&(Ol=!0,$a()),i.state==="finished"&&i.active&&(ue!=null&&ue.finishedNaturally)&&!ke&&(N==null||N.startCompletionSparkle())}async function sr(){const i=()=>Ct&&[gt,ut].includes(fe)&&!Ke&&!nt&&!Ft,e=i()&&fe===gt&&!pi,t=!!(N&&fe===gt&&!ke&&!Ke&&!nt&&!Ft);e?!N||ke||ue!=null&&ue.complete||fi?(On="done",hi=0):On==="idle"&&(On="showing",hi=0,ct.start("castle",{quiet:ke,onProgress:(o,l)=>{hi=l,Ar.sync(ya,Ie,!!(N&&fe===gt&&!ke&&!Ke&&!nt&&!Ft),N,hi)},onDone:()=>{On==="showing"&&(On="done",hi=1,Ar.sync(ya,Ie,!!(N&&fe===gt&&!ke&&!Ke&&!nt&&!Ft),N,1),sr())}})):On==="showing"&&fe!==gt&&(ct.cancel(),On="idle",hi=0,Ar.resetLead()),t||Ar.sync(ya,Ie,!1,N,0),ct.setPaused(nt);const n=()=>i()&&fe===gt&&!pi&&On==="done",r=!!(ue!=null&&ue.complete||pi||fe===ut);ue==null||ue.setActive(n(),ke,{retainComplete:r}),fi&&ue&&!ue.complete&&!Cr&&!pi&&(B==null||B.cancel(),fi=!1,delete Ge.dataset.rigHandoff,N.attachPageFilm(ue));const s=Ct&&Ke&&fe===ut&&wn===gt&&(B==null?void 0:B.mode)==="returning"&&!nt&&!Ft;B==null||B.setActive(!!(fi&&Ge.dataset.rigHandoff==="complete"&&(i()||s)),ke),i()&&fe===ut&&(B==null?void 0:B.mode)==="prepared"&&B.workshop.loaded&&(B.visitedOnce?B.resumeVisited():ke?B.enter():B.startIntro()),i()&&fe===ut&&(B!=null&&B.workshop.loaded)&&!(ct!=null&&ct.active)&&B.actor.state==="idle"&&!B.actor.change&&(!Ho&&pt&&!pt.nativeSource&&(Ho=!0,An().then(()=>{if(!Vt.abort.signal.aborted&&fe===ut&&!pt.nativeSource)return Mc()}).catch(o=>{Ho=!1,console.warn(o)})),Be!=null&&Be.loaded||An().then(()=>{if(!Vt.abort.signal.aborted&&!(Be!=null&&Be.loaded))return Fs(!0)}).catch(console.warn)),Ui(),Bt==null||Bt.sync(Gd());const a=Xa();Be==null||Be.setActive(a,ke),a&&(Be!=null&&Be.loaded)&&Be.state==="idle"&&Be.start(ke),Rs(),!(!N||ue)&&(iu??(iu=Gn(async()=>{const{PageFilm:o}=await import("./controller-BhlnhBci.js");return{PageFilm:o}},[]).then(({PageFilm:o})=>(ue=new o(N.renderer,()=>N.dirty=!0,C1),N.attachPageFilm(ue),Rn.bind(ue.video),gc&&(window.__peiryPageFilm=ue,window.__peiryBook=N),ue.setActive(n(),ke,{retainComplete:r}),ue))),await iu)}Ge.addEventListener("webglcontextlost",()=>{ue==null||ue.setActive(!1),B==null||B.setActive(!1,ke),B==null||B.releaseGPU(),Be==null||Be.setActive(!1,ke),Be==null||Be.releaseGPU()});Ge.addEventListener("webglcontextrestored",()=>{var i;ue==null||ue.restore(),pt==null||pt.restore(),$e==null||$e.restore(),B==null||B.restore(),Be==null||Be.restore(),(i=N==null?void 0:N.filmCompositor)==null||i.invalidate(),N&&(N.renderer.shadowMap.needsUpdate=!0,N.dirty=!0),sr()});window.addEventListener("pagehide",i=>{var e;i.persisted?(ue==null||ue.setActive(!1),B==null||B.setActive(!1,ke),Be==null||Be.setActive(!1,ke),ct==null||ct.setPaused(!0)):(ue==null||ue.dispose(),B==null||B.dispose(),Bt==null||Bt.dispose(),Be==null||Be.dispose(),hn==null||hn.dispose(),ct==null||ct.dispose(),rn==null||rn.dispose(),Pn==null||Pn.dispose(),$e==null||$e.dispose(),pt==null||pt.dispose(),Rn.dispose(),Vt.dispose(),(e=N==null?void 0:N.filmCompositor)==null||e.dispose(),N&&cancelAnimationFrame(N.frame))});window.addEventListener("pageshow",i=>{i.persisted&&sr()});function Kt(){var s,a;const i=Qt[Ie],e=i.chapters[fe],t=e?_u(e):null;document.documentElement.lang=Ie,document.documentElement.dataset.quiet=ke,document.documentElement.dataset.open=String(fe>=0),document.documentElement.dataset.coverVisible=String(fe<0&&!Ke),Sn.innerHTML=`<span class="open-main"><span class="open-spark" aria-hidden="true">✦</span>${i.open}<span class="open-spark" aria-hidden="true">✦</span></span><span class="open-help">${i.openHelp}</span>`,Sn.disabled=!Ct||fe>=0||Ke||nt,Sn.setAttribute("aria-hidden",String(Sn.disabled)),sr(),ct.active&&ct.render(),N&&Ct&&[Us,gt].includes(wn)&&jd(),Ct&&[gt,ut].includes(fe)&&!N&&Vt.startStage("castlePlaying"),ke&&(N==null||N.stopCompletionSparkle()),_c(),Hi.setAttribute("aria-hidden",String(fe>=0||Ke||nt)),Hi.inert=nt,Hi.lang!==Ie&&(Hi.lang=Ie,Hi.innerHTML=`<span class="eyebrow"><span aria-hidden="true">✦</span> ${i.coverEyebrow} <span aria-hidden="true">✦</span></span><h1>${i.coverHeading}</h1><p class="cover-motto">${i.coverMotto}</p>`),document.title=i.title;for(const o of['meta[name="description"]','meta[property="og:description"]'])(s=document.querySelector(o))==null||s.setAttribute("content",i.description);(a=document.querySelector('meta[property="og:title"]'))==null||a.setAttribute("content",i.title),bt.dataset.playing=String(Ft),bt.dataset.page=(e==null?void 0:e.id)||"cover",bt.classList.toggle("turning",Ke);const n=i.chapters.filter(o=>o.id!=="endpapers"&&o.id!=="first-leaf"),r=i.chapters.filter(o=>o.id==="endpapers"||o.id==="first-leaf");if(bt.innerHTML=`<header><a href="#cover" class="wordmark" aria-label="Peiry Tale"><span class="wordmark-medallion"><img src="/peirytale-website/assets/brand-logo.webp" alt="" width="48" height="48"></span><span class="wordmark-name">${Vc("wordmark-svg")}<span class="sr-only">Peiry Tale</span></span></a><nav aria-label="${i.contents}"><button class="nav-charm" data-action="contents" aria-expanded="${nt}"><svg class="nav-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4.8C5.2 4 7.8 4.2 10 5.8c2.2-1.6 4.8-1.8 7-1v10.2c-2.2-.8-4.8-.6-7 1-2.2-1.6-4.8-1.8-7-1z"/><path d="M10 5.8v10.2"/></svg><span>${i.contents}</span></button><button class="nav-charm" data-action="language"><span>${i.language}</span></button><button class="nav-charm" data-action="music" aria-label="${Rn.enabled?i.musicOff:i.musicOn}" aria-pressed="${Rn.enabled}"><svg class="music-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 5 5 9H2v6h3l5 4Z"/><path class="music-waves" d="M14 8q4 4 0 8M17 5q7 7 0 14"/><path class="music-muted" d="m14 9 6 6m0-6-6 6"/></svg><span class="music-label">${Rn.enabled?i.musicOff:i.musicOn}</span></button></nav></header>
 ${fe<0?`<section class="cover-ui" aria-label="Peiry Tale"><div class="fallback-cover" aria-hidden="true"></div></section><div class="book-rotation" tabindex="0" role="group" aria-label="${i.rotateBook}" aria-describedby="rotation-help"></div><span id="rotation-help" class="sr-only">${i.rotateHelp}</span>`:`<section class="spread" aria-label="${e.label}" aria-busy="${Ke}" data-left="${e.left}" data-right="${e.right}">${e.id==="castle"?`<p class="sr-only">${fc[Ie].description} ${Nl[Ie].lines.join(" ")}</p>${N?"":'<img class="page-film-fallback" src="/peirytale-website/assets/castle-page-fallback.webp" alt="" aria-hidden="true">'}`:""}<div class="fallback-leaf left-leaf ${e.left}" aria-hidden="true"></div><div class="right-leaf ${e.right}"><div class="page-copy" ${e.heading?"":"hidden"}><p class="printed-label eyebrow ${e.id==="title-page"?"printed-wordmark":""}">${e.id==="title-page"?`${Vc("printed-wordmark-svg")}<span class="sr-only">${Bo(t.label)}</span>`:Bo(t.label)}</p><h1 id="page-title" class="printed-heading ${e.id==="title-page"?"page-subtitle":""}" tabindex="-1">${t.lines.map(o=>`<span class="printed-line">${Bo(o)}</span>`).join(" ")}</h1></div></div></section>
 <div class="page-turn-zones"><button class="page-hit left-hit" data-action="previous" aria-label="${fe===0?i.cover:i.previous}" ${Ke?"disabled":""}></button><button class="page-hit right-hit" data-action="next" aria-label="${fe===fn?i.cover:i.next}" ${Ke?"disabled":""}></button></div>
 `}
 ${nt?`<div class="contents-backdrop" aria-hidden="true"></div><section class="contents" role="dialog" aria-modal="true" aria-labelledby="contents-title"><div class="contents-ribbon" aria-hidden="true"><span>✦</span> ${i.contentsChapters} <span>✦</span></div><h2 id="contents-title">${i.contents}</h2><div class="contents-chapters"><a href="#cover" ${fe<0?'aria-current="page"':""}><span class="chapter-gem" aria-hidden="true">♡</span><span>${i.cover}</span></a>${n.map((o,l)=>`<a href="#${o.id}" ${(e==null?void 0:e.id)===o.id?'aria-current="page"':""}><span class="chapter-gem" aria-hidden="true">${["✦","1","2","3"][l]||"✦"}</span><span>${o.label}</span></a>`).join("")}</div><div class="contents-endpapers"><span class="endpapers-label">${i.bindingLeaves}</span><div class="endpapers-links">${r.map(o=>`<a href="#${o.id}" ${(e==null?void 0:e.id)===o.id?'aria-current="page"':""}>${o.label}</a>`).join("")}</div></div><button class="contents-close" data-action="dismiss">${i.close} ×</button></section>`:""}`,qa(),Ya(),Wd(Rn.state),nt){const o=bt.querySelector(".contents");for(const l of bt.children)l!==o&&!l.classList.contains("contents-backdrop")&&(l.inert=!0)}N?Ga(Ds(rt.clientWidth,rt.clientHeight)):(Yi(),ru??(ru=Gn(async()=>{const{WorkshopFallback:o}=await import("./fallback-N1NM9QrN.js");return{WorkshopFallback:o}},__vite__mapDeps([16,8,4,10,11,3,7,12])).then(({WorkshopFallback:o})=>rn=new o(rt,l=>Ln(l==="journey"?fn:l==="workshop"?ut:gt,{immediate:!0}),l=>{l&&Ns.moved(),gi=null,Yi()}))),ru.then(o=>{o.sync({visible:Ct&&[gt,ut].includes(fe)&&!Ke&&!nt,lang:Ie,reset:fe!==ut,direct:fe===ut}),Yi()}),(fe===fn||Pn)&&(su??(su=Promise.all([Gn(()=>import("./fallback-DsJ8GwDt.js"),__vite__mapDeps([17,14,4])),Gn(()=>import("./ui-C_22hAcJ.js"),__vite__mapDeps([15,14,12]))]).then(([{JourneyFallback:o},{JourneyUI:l}])=>(hn??(hn=new l(rt,null,()=>Ie,c=>document.querySelector("#announcement").textContent=c)),Pn=new o(rt,()=>Rs()),Pn))),su.then(o=>{o.sync({visible:Xa(),lang:Ie,quiet:ke}),Rs(),Yi()})))}window.addEventListener("resize",()=>{N||Yi()});function $a(){document.querySelector("#announcement").textContent=fe<0?Qt[Ie].cover:fe===ut?Ma[Ie].title:fe===fn?Qt[Ie].chapters[fn].label:fe===gt&&Ol?fc[Ie].finished:Qt[Ie].chapters[fe].label}function Za(){const i=new URLSearchParams({lang:Ie});Dr?i.set("rig-test","1"):gc&&i.set("film-test","1"),history.replaceState(null,"",`?${i}#${fe<0?"cover":Qt[Ie].chapters[fe].id}`)}async function yc(){qi++,Ft=!1,N==null||N.setPaused(!1),(N!=null&&N.animation||!Ct)&&await(N==null?void 0:N.finishMotion()),fe=wn,Ke=!1}async function ss(i,{immediate:e=!1,duration:t=Rr.leafTurn,ticket:n=null}={}){const r=Qt[Ie].chapters[i];return gi=null,wn=i,Ke=!0,Kt(),i<0?await(N==null?void 0:N.close(ke||e)):fe<0?(N==null||N.setSpread(r,i,Ie),await(N==null?void 0:N.open(ke||e,Rr.opening))):await(N==null?void 0:N.turn(r,i,Ie,{duration:t,quiet:ke||e})),n!==null&&n!==un?!1:(fe=i,Ke=!1,Kt(),Za(),$a(),!0)}let hu;function $d(){var i;!N||N.workshopPreview||(i=B==null?void 0:B.workshop)!=null&&i.loaded||(hu??(hu=Vt.load(yn.assets[0]).then(e=>{var t;return!Vt.abort.signal.aborted&&!((t=B==null?void 0:B.workshop)!=null&&t.loaded)?N.attachWorkshopPreview(e):null}).catch(()=>{hu=null})))}async function A1(i,{waitDirections:e=!0,deferHints:t=!1}={}){if(N){N.warmFilmCompositor(),$d();for(const n of yn.assets)Vt.load(n).catch(()=>{});if(await Promise.all([sr(),Hr()]),i===un&&(!ue.finishedNaturally&&!ue.complete&&ue.showFinal("fallback"),!(!B.workshop.loaded&&(B.directRequested=!0,B.emit(),await B.prepare(!1,{waitDirections:e,deferHints:t}),i!==un)))){if(!B.workshop.loaded)throw Error(B.error||"Workshop unavailable");wr++,B.adventure.cancel(),N.attachPageFilm(B),fi=!0,Ge.dataset.rigHandoff="complete",B.visitedOnce?B.resumeVisited():B.prepareDirectView()}}}async function Ln(i,{immediate:e=!1,duration:t=Rr.leafTurn,fromDoor:n=!1}={}){var f;if(i<-1||i>=Qt[Ie].chapters.length)return null;Na=!1,Bl=n;const r=++un;n||(Cr=null),pi=i===ut;const s=!!(N&&!ke&&!e&&i!==fe),a=!!(i===gt&&N&&fi&&B&&!pt.nativeSource),o=!!(nt&&s&&!(N!=null&&N.animation)&&!a);if(nt&&(nt=!1,N==null||N.setPaused(!1),o||Kt()),i!==fe&&(ct.cancel(),fe===gt&&On==="showing"&&(On="idle",hi=0,Ar.resetLead())),await yc(),r!==un||a&&(await Mc(),r!==un))return null;fe===ut&&i===gt?B==null||B.beginReturn():fe===ut&&i!==ut&&(B!=null&&B.visitedOnce?B.pauseVisited():(B==null||B.adventure.cancel(),Wa()));let l=null,c=null;const h=()=>(s&&Vi++,A1(r,{waitDirections:!s||!Ct,deferHints:s&&Ct}).catch(g=>{B&&(B.error=g.message,B.directRequested=!0,B.emit())}).finally(()=>{s&&(Vi=Math.max(0,Vi-1))})),d=()=>(s&&Vi++,Fs().catch(g=>{console.warn("Journey spread unavailable.",g.message)}).finally(()=>{s&&(Vi=Math.max(0,Vi-1))}));if(i===ut&&!n&&!s&&(await h(),r!==un)||i===fn&&N&&!s&&(await d(),r!==un))return null;fe===fn&&i!==fn&&(Be!=null&&Be.visitedOnce||Be==null||Be.reset(),Rs());const u=i!==fe?ss(i,{immediate:e,duration:t,ticket:r}):(Kt(),Promise.resolve(!0));if(i===ut&&!n&&s&&(l=h()),i===fn&&N&&s&&(c=d()),await u,r!==un||l&&(await l,r!==un)||c&&(await c,r!==un))return null;if(i===ut&&!n&&(B!=null&&B.workshop.loaded)&&(B.setActive(Ct&&!Ke&&!nt,ke),B.visitedOnce?B.resumeVisited():ke?B.enter():Ct&&B.mode==="prepared"&&B.startIntro()),i===fn&&N&&(Be!=null&&Be.loaded)){const g=Xa();Be.setActive(g,ke),g&&(Be.state==="idle"||Be.visitedOnce)&&Be.start(ke),sr()}return i!==ut&&(i===gt?B==null||B.back():B!=null&&B.visitedOnce?B.pauseVisited():B==null||B.cancel(),Kt()),Za(),(f=document.querySelector("#page-title"))==null||f.focus({preventScroll:!0}),r}async function R1(){if(Cr||fe!==gt||(B==null?void 0:B.mode)!=="turning")return;const i={chapter:B};Cr=i;const e=await Ln(ut,{fromDoor:!0,duration:yn.transition.turn*1e3});!e||e!==un||Cr!==i||fe!==ut||Ke||B!==i.chapter||(Cr=null,B.reveal(),B.setActive(Ct&&!nt&&!Ke,ke),kl())}async function Zd(i,{immediate:e=!1}={}){await Ln(vu(Ie,i),{immediate:e})}async function uu(i,e){return e!==qi?!1:(N?await N.animate(i,()=>{},{linear:!0,paint:!1}):await new Promise(t=>setTimeout(t,i)),e===qi)}async function Jd(){const i=++un;if(Ke=!0,Kt(),await yc(),i!==un)return;if(nt=!1,fe>=0&&await ss(-1,{immediate:!0}),ke||!N){await ss(2,{immediate:!0});return}const e=++qi;if(Ft=!0,await ss(0),e!==qi)return;const t=uu(Rr.firstPause,e),n=Qt[Ie].chapters[2];N.renderer.initTexture(N.texture(n.right,n,Ie)),N.preparePageCurl(),await t&&(await ss(1),e===qi&&await uu(Rr.mixedPause,e)&&(Ke=!0,wn=2,Kt(),await N.riffle(Qt[Ie].chapters[2],2,Ie,Rr.riffling),e===qi&&(fe=2,Ke=!1,Kt(),Za(),$a(),Ft=!1,Kt())))}Ha.addEventListener("click",async i=>{var r,s,a,o,l;if(!Ct)return;if(i.target.classList.contains("contents-backdrop")){nt=!1,N==null||N.setPaused(!1),Kt(),(r=bt.querySelector("[data-action=contents]"))==null||r.focus();return}const e=i.target.closest('a[href^="#"]');if(e){i.preventDefault(),await Zd(e.hash);return}const t=i.target.closest("button");if(!t)return;const n=t.dataset.action;if(!(t.classList.contains("page-hit")&&(Ke||vc()))){if(n==="open"){Jd();return}if(n==="reading-view"){Ji||(fe===ut&&N&&(B==null?void 0:B.actor.state)==="idle"?gi=N.readingFrame.center:fe!==ut&&(gi=null)),Ji=!Ji,N?Ga(Ds(rt.clientWidth,rt.clientHeight)):Yi();return}if(n==="next"){xc();return}if(n==="previous"){await Ln(wn-1);return}if(n==="language"){await yc(),Ie=Ie==="en"?"zh-TW":"en",S1("peiry-language",Ie),fe>=0&&(N==null||N.setSpread(Qt[Ie].chapters[fe],fe,Ie)),Kt(),Za(),$a(),(s=bt.querySelector("[data-action=language]"))==null||s.focus();return}if(n==="music"){Rn.setEnabled(!Rn.enabled,{retry:!0});return}if(n==="contents"){if(nt=!nt,N==null||N.setPaused(nt&&Ft),Kt(),nt&&N&&!((a=B==null?void 0:B.workshop)!=null&&a.loaded)){N.warmFilmCompositor(),$d();for(const c of yn.assets)Vt.load(c).catch(()=>{});Hr(!0).then(()=>B==null?void 0:B.prepare(!0,{deferHints:!ke})).catch(()=>{})}(o=bt.querySelector(".contents a"))==null||o.focus();return}n==="dismiss"&&(nt=!1,N==null||N.setPaused(!1),Kt(),(l=bt.querySelector("[data-action=contents]"))==null||l.focus())}});window.addEventListener("keydown",i=>{var e,t,n,r,s;if(Ct){if(nt){if(i.key==="Escape"){nt=!1,N==null||N.setPaused(!1),Kt(),(e=bt.querySelector("[data-action=contents]"))==null||e.focus();return}if(i.key==="Tab"){const a=[...bt.querySelectorAll(".contents a,.contents button")],o=a[0],l=a.at(-1);i.shiftKey&&document.activeElement===o?(i.preventDefault(),l.focus()):!i.shiftKey&&document.activeElement===l&&(i.preventDefault(),o.focus())}return}if(!((n=(t=i.target).closest)!=null&&n.call(t,'select,input,textarea,[contenteditable="true"]'))){if(fe<0&&!Ke&&((s=(r=i.target).closest)!=null&&s.call(r,".book-rotation"))){const a={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[i.key];if(a){i.preventDefault(),N==null||N.rotateInspection(...a);return}if(i.key==="Home"){i.preventDefault(),N==null||N.resetInspection();return}if(i.key==="Enter"||i.key===" "){i.preventDefault(),Jd();return}}i.key==="ArrowRight"&&(i.preventDefault(),xc()),i.key==="ArrowLeft"&&wn>=0&&(i.preventDefault(),Ln(wn-1))}}});const P1=".page-hit, #castle-enter, .workshop-hit-plane, .workshop-fallback-art",Kd=()=>!Ji&&rt.dataset.readingPannable==="true",Qd=i=>{i.defaultPrevented||(Ns.moved(),gi=null)};rt.addEventListener("workshop:interact",Qd);rt.addEventListener("workshop:walk",Qd);rt.addEventListener("pointerdown",i=>{if(!i.isPrimary||i.button!==0||pn||$t||(As=!1,!Ct||Ke||nt))return;if(fe<0&&i.target.closest(".book-rotation")){$t={id:i.pointerId,x:i.clientX,y:i.clientY},bt.setPointerCapture(i.pointerId),i.preventDefault();return}const e=i.target.closest(".page-hit");Kd()&&i.target.closest(P1)?pn={id:i.pointerId,x:i.clientX,y:i.clientY,pan:!0}:e&&(pn={id:i.pointerId,x:i.clientX,y:i.clientY},e.setPointerCapture(i.pointerId))});bt.addEventListener("pointermove",i=>{($t==null?void 0:$t.id)===i.pointerId&&(N==null||N.rotateInspection(i.clientX-$t.x,i.clientY-$t.y),$t.x=i.clientX,$t.y=i.clientY,i.preventDefault())});window.addEventListener("pointermove",i=>{const e=pn;if(!(e!=null&&e.pan)||e.id!==i.pointerId||Ke||nt||!Kd()||N!=null&&N.readingZoom)return;const t=i.clientX-e.x,n=i.clientY-e.y;if(!e.active){if(Math.abs(n)>12&&Math.abs(n)>=Math.abs(t)){e.vertical=!0;return}if(e.vertical||Math.abs(t)<10||Math.abs(t)<=Math.abs(n)*1.35)return;e.active=!0,As=!0,rt.dataset.readingDragging="true",rt.setPointerCapture(i.pointerId)}const{width:r,x:s}=Vd,a=((N==null?void 0:N.width)??rt.clientWidth)/r,o=La(gi??.5+a/2-s/r,a);gi=La(o-t/r,a),gi!==o&&Ns.moved(),e.x=i.clientX,N||Yi(),i.preventDefault()});window.addEventListener("pointerup",i=>{if(($t==null?void 0:$t.id)===i.pointerId){$t=null;return}if((pn==null?void 0:pn.id)!==i.pointerId)return;const e=pn,t=i.clientX-e.x,n=i.clientY-e.y;if(pn=null,e.pan){delete rt.dataset.readingDragging,As=e.active||Math.hypot(t,n)>12;return}const r=Math.hypot(t,n)>12;As=r,!vc()&&r&&Math.abs(t)>Math.max(35,Math.min(65,innerWidth*.09))&&Math.abs(t)>Math.abs(n)*1.35&&(t<0?xc():Ln(wn-1))});window.addEventListener("pointercancel",i=>{($t==null?void 0:$t.id)===i.pointerId&&($t=null),(pn==null?void 0:pn.id)===i.pointerId&&(pn=null,delete rt.dataset.readingDragging)});window.addEventListener("blur",()=>{$t=null,pn=null,delete rt.dataset.readingDragging});rt.addEventListener("click",i=>{As&&i.detail!==0&&(i.preventDefault(),i.stopImmediatePropagation())},!0);window.addEventListener("hashchange",()=>{Ct&&Zd(location.hash,{immediate:ke})});zd.addEventListener("change",async i=>{ke=i.matches,ke&&(ct!=null&&ct.active)&&ct.finish(),ke&&Ft?await Ln(Us,{immediate:!0}):Kt()});const Qr=document.querySelector("#loading-screen"),fs=document.querySelector("#loading-retry"),Ir=c1[Ie];document.querySelector("#loading-title").textContent=Ir.title;document.querySelector("#loading-detail").textContent=Ir.detail;fs.textContent=Ir.retry;bt.inert=!0;Hi.inert=!0;let du,fu;function jd(){sr().then(()=>{fu||(ue.initialReady.then(()=>N.updatePageFilmMaps()).catch(()=>{}),fu=ue.ready.catch(i=>{console.warn("Castle artwork unavailable.",i.message),ue.blank||ue.showFinal("fallback")})),!(ke||ue.complete||du)&&(Rn.prepareContext()&&Rn.loadPencil().catch(()=>{}),du=ue.prime(i=>Vt.videoURL(i)).then(async()=>{await An(),!Vt.abort.signal.aborted&&!ke&&!ue.complete&&!ue.triedAlternate&&ue.download(1-ue.sourceIndex).catch(()=>{})}).catch(()=>{ue.disposed||ue.showFinal("fallback")}))}).catch(i=>console.warn("Castle media unavailable.",i.message))}hf(()=>Ke||Ft||Vi>0||Sn.classList.contains("arriving")||ct.active||(ue==null?void 0:ue.playWanted)||(N==null?void 0:N.completion)||(N==null?void 0:N.framing)||["waiting","curling","pulse"].includes(Ge.dataset.pageHint)||(B==null?void 0:B.actor.motion)||(B==null?void 0:B.actor.change)||["turning","clearing","prepared","intro","revealing"].includes(B==null?void 0:B.mode)||["intro","running"].includes(Be==null?void 0:Be.state)||($e==null?void 0:$e.active)&&$e.state!=="idle"&&($e.state!=="lit"||(B==null?void 0:B.workshop.loaded))||document.querySelector(".collection-layer:not([hidden])"));async function L1(){const i=Vt.abort.signal;if(await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),i.aborted||(N&&(N.warmFilmCompositor(),jd()),(async()=>{const n=()=>Gn(()=>import("./collection-viewer-B1mMkfsO.js"),__vite__mapDeps([10,11])).then(s=>s.warmCollections(i)).catch(console.warn),r=fe===ut||!N;r&&n(),await new Promise(s=>setTimeout(s,120)),!i.aborted&&(await An(),!i.aborted&&(r||n(),N&&(Vt.startStage("castlePlaying"),fe===ut&&Mc().catch(console.warn),Hr(!0).then(async()=>{await An(),i.aborted||await B.prepare(!0),await An(),i.aborted||await Fs(!0)}).catch(console.warn))))})().catch(console.warn),!N))return;const t=new Set(Qt[Ie].chapters.map((n,r)=>r));for(;t.size;){if(await An(),i.aborted)return;const n=a=>Math.abs(a-fe),r=[...t].sort((a,o)=>n(a)-n(o)||o-a)[0];t.delete(r);const s=Qt[Ie].chapters[r];if(N.renderer.initTexture(N.texture(s.left)),await An(),i.aborted)return;if(N.renderer.initTexture(N.texture(s.right,s,Ie)),r===2&&fe<2&&!ke){if(await An(),i.aborted)return;N.preparePageCurl()}}await An(),!(i.aborted||fe===ut||pi)&&(await Sc(!0),await An(),i.aborted||await B.warmTransitions())}async function pu(){fs.hidden=!0,document.querySelector("#loading-detail").textContent=Ir.detail,au();const i=location.hash==="#workshop",e=location.hash==="#journey";if(Rn.prepare().catch(()=>{}),(await Promise.allSettled([i&&N&&Hr().then(()=>B.prepare()),e&&N&&Fs()])).some(n=>n.status==="rejected")){document.querySelector("#loading-detail").textContent=Ir.error,fs.hidden=!1;return}if(await(N==null?void 0:N.ready),pi=location.hash==="#workshop",location.hash&&location.hash!=="#cover"&&await Ln(vu(Ie,location.hash),{immediate:!0}),pi&&N&&!(B!=null&&B.workshop.loaded)){document.querySelector("#loading-detail").textContent=Ir.error,fs.hidden=!1;return}!ke&&fe===Us&&(N==null||N.preparePageCurl()),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),au(100),Rn.setEnabled(!0),Qr.classList.add("leaving"),ke||await new Promise(n=>{const r=()=>{Qr.removeEventListener("transitionend",s),clearTimeout(a),n()},s=o=>{o.target===Qr&&o.propertyName==="opacity"&&r()},a=setTimeout(r,1100);Qr.addEventListener("transitionend",s)}),Qr.hidden=!0,Ct=!0,bt.inert=!1,Kt(),Hi.inert=!1,!ke&&!Sn.disabled&&await new Promise(n=>{let r=!1;const s=()=>{r||(r=!0,clearTimeout(a),Sn.removeEventListener("animationend",s),Sn.removeEventListener("animationcancel",s),Sn.classList.remove("arriving"),n())},a=setTimeout(s,900);Sn.addEventListener("animationend",s,{once:!0}),Sn.addEventListener("animationcancel",s,{once:!0}),Sn.classList.add("arriving")}),L1().catch(console.warn)}async function D1(){!ke&&!document.hidden&&!performance.getEntriesByName("first-contentful-paint").length&&await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));try{N=new n1(Ge,()=>document.documentElement.dataset.texture="ready"),N.getReadingView=Ga,N.onCompletionChange=qa,document.documentElement.dataset.renderer="webgl"}catch(i){document.documentElement.dataset.renderer="fallback",document.documentElement.dataset.texture="ready",console.warn("WebGL unavailable; using accessible book pages.",i.message)}ct=new v1(rt,N||null,()=>Ie,i=>document.querySelector("#announcement").textContent=i),gc&&(N&&(window.__peiryBook=N),window.__peiryChapterIntro=ct),Kt(),fs.addEventListener("click",pu),await pu()}D1();export{rs as A,qt as B,dc as C,Yu as D,At as F,Xi as G,Ht as L,It as M,zn as N,Ba as O,tr as P,Wn as R,Rl as S,U1 as T,bn as U,Lt as V,sn as W,cn as a,ti as b,D as c,ae as d,Qn as e,dn as f,es as g,it as h,Gt as i,An as j,is as k,qu as l,os as m,di as n,m1 as o,ku as p,o1 as q,yn as r,Od as s,Bd as t,Zi as u,nu as v,Ma as w,_1 as x,Cx as y,I1 as z};
