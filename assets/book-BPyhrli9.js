const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/controller-D9NhJpwt.js","assets/regions-B4OOdhsX.js","assets/controller-BOaMBxZD.js","assets/proportions-CtUD8Yfu.js","assets/route-BeSreZq1.js","assets/travel-BEbd-QA-.js","assets/chapter-BZOEunjQ.js","assets/navigation-CODHlafD.js","assets/actor-motion-DmD1XTdS.js","assets/ui-Cz2RkKcb.js","assets/collection-viewer-XbNb02x1.js","assets/collection-viewer-DemOPtHR.css","assets/journey-DqJf4vDL.css","assets/chapter-mw5cqzVa.js","assets/journey-BYPpdZV0.js","assets/ui-BNao5Kxt.js","assets/fallback-CD7ZNX6a.js","assets/fallback-jZizFPWs.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const tf="modulepreload",nf=function(i){return"/peirytale-website/"+i},Dc={},kn=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let a=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));r=a(t.map(c=>{if(c=nf(c),c in Dc)return;Dc[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const u=document.createElement("link");if(u.rel=h?"stylesheet":tf,h||(u.as="script"),u.crossOrigin="",u.href=c,l&&u.setAttribute("nonce",l),document.head.appendChild(u),h)return new Promise((f,g)=>{u.addEventListener("load",f),u.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};let lu=()=>!1,cu=-1/0;const Sa=[],ns=[];function Bo(){requestAnimationFrame(()=>{const i=()=>{if(document.hidden||performance.now()-cu<350||lu()){setTimeout(Bo,100);return}const e=ns.shift()||Sa.shift();(Sa.length||ns.length)&&Bo(),e()};window.requestIdleCallback?requestIdleCallback(i,{timeout:ns.length?100:800}):setTimeout(i,16)})}function rf(i){lu=i;for(const e of["pointerdown","pointermove","keydown","wheel"])window.addEventListener(e,t=>{(e!=="pointermove"||t.buttons)&&(cu=performance.now())},{passive:!0,capture:!0})}function ki(i=!1){return new Promise(e=>{const t=Sa.length+ns.length;(i?ns:Sa).push(e),t||Bo()})}const Cr={opening:1800,firstPause:500*2/3,leafTurn:1050,mixedPause:500,riffling:2e3},xi={delay:1e3,unfurl:1200,interval:3e3,pulse:900},Ic={"zh-TW":{overview:"看整本書",detail:"回到近景",pan:"按住書頁左右拖曳可移動近景。"},en:{overview:"View full book",detail:"Return to close-up",pan:"Hold and drag the page left or right to move the close-up view."}},Jt={"zh-TW":{coverEyebrow:"故事仍在書寫",coverHeading:"把生活剪裁成喜歡的樣子",coverMotto:"Turn the page to your loveliest chapter.",title:"Peiry Tale｜把生活剪裁成喜歡的樣子",description:"翻開 Peiry Tale，讓日常，也值得寫成童話。",open:"走進童話",openHelp:"點擊翻開故事書",language:"English",musicOn:"開啟音樂",musicOff:"關閉音樂",contents:"書頁",contentsChapters:"故事章節",bindingLeaves:"扉頁與書葉",close:"關閉",cover:"回到封面",previous:"上一頁",next:"下一頁",rotateBook:"旋轉書本",rotateHelp:"拖曳或使用方向鍵旋轉封面，Home 重設角度；Enter 翻開書。",playing:"開場播放中",complete:"Prologue - 夢想的城堡",chapters:[{id:"endpapers",label:"黑色扉頁",left:"black",right:"black"},{id:"first-leaf",label:"第一張白頁",left:"black",right:"white"},{id:"title-page",leftLeaves:6,label:"Peiry Tale",left:"white",right:"white",heading:"peiry tale",subtitle:"把生活剪裁成喜歡的樣子"},{id:"castle",leftLeaves:7,label:"Prologue - 夢想的城堡",left:"white",right:"white"},{id:"workshop",leftLeaves:8,label:"Departure - 裁夢工坊",left:"white",right:"white"},{id:"journey",leftLeaves:9,label:"Onward - 旅程還在繼續",left:"white",right:"white"}]},en:{coverEyebrow:"A Story Still Unfolding",coverHeading:"Shape everyday life into what you love",coverMotto:"Turn the page to your loveliest chapter.",title:"Peiry Tale | Shape everyday life into what you love",description:"Open Peiry Tale. Everyday life deserves a fairytale, too.",open:"Enter the fairytale",openHelp:"Click to open the storybook",language:"繁體中文",musicOn:"Turn music on",musicOff:"Turn music off",contents:"Pages",contentsChapters:"Chapters",bindingLeaves:"Endpapers",close:"Close",cover:"Back to cover",previous:"Previous page",next:"Next page",rotateBook:"Rotate the book",rotateHelp:"Drag or use arrow keys to rotate the cover. Home resets the angle; Enter opens the book.",playing:"Introduction playing",complete:"Prologue - Castle of Dreams",chapters:[{id:"endpapers",label:"Black endpapers",left:"black",right:"black"},{id:"first-leaf",label:"First white leaf",left:"black",right:"white"},{id:"title-page",leftLeaves:6,label:"Peiry Tale",left:"white",right:"white",heading:"peiry tale",subtitle:"Shape everyday life into what you love",lines:["Shape everyday life","into what you love"]},{id:"castle",leftLeaves:7,label:"Prologue - Castle of Dreams",left:"white",right:"white"},{id:"workshop",leftLeaves:8,label:"Departure - Atelier of Dreams",left:"white",right:"white"},{id:"journey",leftLeaves:9,label:"Onward - The Journey Continues",left:"white",right:"white"}]}},In={family:'"Iansui", "Noto Sans CJK TC", sans-serif',weight:500,label:{desktop:42,mobile:69},heading:{desktop:68,mobile:98},englishHeading:{desktop:67,mobile:90},layout:{x:530,labelY:554,headingY:690,lineHeight:80,maxWidth:820,labelColor:"#9a6a8c",headingColor:"#5a3552"}},hu=i=>({label:i.eyebrow||i.heading||"",text:i.subtitle||i.heading||"",lines:i.lines||[i.subtitle||i.heading||""]}),$a=i=>(i.leftLeaves||0)/40,uu=(i,e)=>{const t=e.replace(/^#/,""),n=t==="blank"||t==="prologue"?"castle":t;return Jt[i].chapters.findIndex(r=>r.id===n)},du=[300.6,67.8],fu="M87.2 27.6C86.5 27.5 84.8 27.4 83.2 27.6C81.8 27.8 80.0 28.3 78.2 28.9C76.5 29.4 74.1 30.3 73.0 30.9C71.9 31.4 72.0 31.7 71.9 32.2C71.7 32.8 71.6 33.5 72.0 34.1C72.4 34.8 74.0 35.3 74.5 36.0C75.0 36.7 75.1 36.4 75.2 38.1C75.4 39.9 75.5 44.6 75.4 46.5C75.2 48.4 75.0 48.7 74.5 49.5C74.0 50.3 73.1 50.7 72.6 51.2C72.2 51.8 71.9 52.2 71.9 52.8C71.9 53.3 72.1 53.9 72.5 54.4C72.9 54.9 72.7 55.3 74.1 55.6C75.6 56.0 78.7 56.5 81.1 56.5C83.6 56.5 87.2 56.1 88.9 55.6C90.6 55.1 90.8 54.2 91.2 53.6C91.7 53.0 91.8 52.8 91.4 52.1C91.0 51.4 89.4 50.2 88.9 49.4C88.4 48.5 88.4 50.6 88.2 47.1C88.1 43.6 88.2 31.5 88.0 28.2C87.8 25.0 88.0 27.7 87.2 27.6Z M121.0 28.6C120.1 28.0 118.3 27.5 117.2 27.4C116.2 27.2 115.4 27.5 114.8 27.8C114.1 28.0 113.8 28.0 113.1 28.6C112.4 29.2 111.0 31.0 110.5 31.5C110.0 32.0 110.1 31.5 109.9 31.5L108.4 27.8C107.3 27.6 106.9 27.2 105.2 27.4C103.6 27.5 100.4 28.1 98.5 28.8C96.6 29.4 94.9 30.3 94.0 31.0C93.1 31.7 93.1 32.5 93.0 33.0C92.9 33.5 93.0 33.6 93.5 34.1C94.0 34.7 95.5 35.7 96.0 36.2C96.5 36.8 96.4 35.9 96.5 37.2C96.6 38.6 96.6 42.2 96.5 44.1C96.4 46.0 96.4 47.2 95.8 48.5C95.1 49.8 93.3 51.0 92.9 51.9C92.4 52.8 92.7 53.2 93.1 53.9C93.6 54.5 93.9 55.2 95.5 55.6C97.1 56.1 99.9 56.5 102.5 56.5C105.1 56.5 109.2 56.1 111.0 55.8C112.8 55.4 112.7 55.0 113.1 54.6C113.6 54.3 113.7 54.2 113.8 53.6C113.8 53.1 113.7 52.1 113.6 51.4C112.5 50.8 111.1 50.1 110.4 49.5C109.6 48.9 109.5 49.4 109.2 47.6C109.0 45.8 108.9 40.3 109.1 38.6C109.3 36.9 110.0 37.9 110.5 37.5C111.5 38.2 112.5 39.1 113.4 39.6C114.2 40.1 114.9 40.4 115.6 40.5C116.4 40.6 117.1 40.7 118.0 40.4C118.9 40.1 120.4 39.3 121.1 38.6C121.9 38.0 122.3 37.3 122.6 36.4C123.0 35.5 123.2 34.2 123.2 33.2C123.2 32.3 123.0 31.6 122.6 30.9C122.2 30.1 121.9 29.2 121.0 28.6Z M160.2 28.1C159.7 27.8 159.5 27.6 158.0 27.5C156.5 27.4 152.8 27.5 151.4 27.8C149.9 28.0 149.7 28.4 149.2 28.9C148.8 29.4 148.4 30.2 148.5 30.9C148.6 31.6 149.4 32.2 149.6 33.1C149.9 34.0 150.0 35.3 150.0 36.1C150.0 36.9 149.9 37.3 149.5 37.9C149.1 38.5 148.3 39.1 147.8 39.8C147.3 39.6 146.9 39.9 146.4 39.4C145.9 38.9 145.2 37.8 144.8 36.9C144.3 36.0 143.9 34.8 143.9 34.0C143.9 33.2 144.6 32.6 144.8 31.9C144.9 31.2 145.2 30.6 144.9 29.9C144.5 29.2 143.8 28.2 142.6 27.8C141.5 27.3 140.1 27.2 138.1 27.2C136.1 27.2 132.5 27.5 130.8 27.8C129.0 28.0 128.7 28.1 127.9 28.5C127.0 28.9 126.2 29.4 125.8 29.9C125.3 30.4 125.2 31.1 125.2 31.6C125.3 32.1 125.4 32.6 125.9 33.0C126.3 33.4 127.2 33.5 128.0 34.2C128.8 35.0 128.7 33.9 130.5 37.5C132.3 41.1 137.6 52.4 138.9 56.0C140.2 59.6 138.5 58.0 138.4 59.0C137.8 59.2 137.2 59.7 136.8 59.8C136.3 59.8 136.0 59.8 135.6 59.1C135.3 58.5 135.0 56.8 134.6 56.0C134.2 55.2 133.9 55.0 133.1 54.6C132.4 54.3 131.2 53.8 130.2 53.9C129.3 54.0 128.3 54.5 127.6 55.1C126.9 55.8 126.3 57.0 126.0 57.6C125.7 58.3 125.7 58.5 125.8 59.1C125.8 59.7 125.9 60.4 126.2 61.1C126.6 61.9 127.0 62.9 127.9 63.6C128.8 64.4 130.1 65.2 131.8 65.5C133.4 65.8 136.1 65.9 137.9 65.6C139.6 65.3 141.0 64.5 142.2 63.6C143.5 62.8 144.3 62.0 145.4 60.6C146.4 59.3 146.7 59.7 148.5 55.5C150.3 51.3 154.6 39.1 156.1 35.5C157.6 31.9 156.6 34.5 157.4 34.0C158.1 33.5 159.8 32.9 160.5 32.4C161.2 31.9 161.3 31.6 161.5 31.1C161.7 30.6 161.7 29.9 161.5 29.4C161.3 28.9 160.8 28.4 160.2 28.1Z M290.2 27.9C288.7 27.4 286.3 27.1 284.5 27.1C282.7 27.1 280.8 27.5 279.2 28.0C277.7 28.5 276.6 29.0 275.2 30.1C273.9 31.3 271.9 33.7 271.0 34.9C270.1 36.1 270.2 36.2 269.9 37.4C269.6 38.5 269.1 40.1 269.1 41.6C269.1 43.2 269.4 45.3 269.9 46.8C270.3 48.2 270.8 49.1 271.9 50.4C272.9 51.7 274.6 53.6 276.2 54.6C277.9 55.6 280.1 56.2 281.9 56.5C283.6 56.8 284.9 56.9 286.8 56.5C288.6 56.1 291.4 55.2 293.0 54.4C294.6 53.5 295.9 52.2 296.6 51.2C297.4 50.3 297.5 49.3 297.4 48.5C297.2 47.7 296.4 47.2 295.9 46.6C295.2 46.7 294.9 46.4 293.9 46.8C292.9 47.1 291.2 48.3 290.0 48.6C288.8 49.0 287.9 48.9 286.9 48.8C285.9 48.6 284.7 48.1 283.9 47.5C283.0 46.9 282.1 45.7 281.8 45.0C281.4 44.3 281.5 43.9 281.6 43.5C281.7 43.1 279.8 43.0 282.2 42.9C284.7 42.8 293.8 43.1 296.4 42.8C299.0 42.4 297.6 41.8 298.0 41.0C298.4 40.2 298.7 39.2 298.6 38.0C298.5 36.8 298.1 35.3 297.4 34.0C296.6 32.7 295.2 31.0 294.0 30.0C292.8 29.0 291.8 28.4 290.2 27.9Z M282.2 33.4C282.7 32.9 283.2 32.6 283.9 32.5C284.6 32.4 285.8 32.5 286.4 32.9C287.0 33.2 287.4 33.9 287.6 34.5C287.8 35.1 287.5 35.9 287.5 36.6C287.0 36.9 287.0 37.4 286.1 37.5C285.2 37.6 283.5 37.4 282.2 37.4C281.9 36.8 281.2 36.3 281.2 35.6C281.2 35.0 281.8 33.9 282.2 33.4Z M218.0 31.0C216.5 32.0 216.1 33.2 215.8 34.1C215.4 35.0 215.7 35.7 215.9 36.2C216.1 36.8 216.6 37.2 217.0 37.5C217.4 37.8 217.3 37.9 218.0 37.9C218.7 37.9 219.7 38.4 221.0 37.5C222.3 36.6 224.8 33.5 225.9 32.6C226.9 31.7 226.8 32.1 227.2 32.0C227.7 31.9 228.0 32.0 228.4 32.2C228.8 32.5 229.2 32.5 229.5 33.4C229.8 34.2 230.2 36.5 230.1 37.5C230.1 38.5 229.5 38.9 229.1 39.6C227.6 39.7 226.1 39.5 224.6 39.8C223.1 40.0 221.2 40.5 220.1 40.9C219.1 41.2 219.1 41.1 218.2 41.8C217.4 42.4 215.7 43.9 215.0 44.9C214.3 45.9 214.0 47.0 213.9 47.9C213.7 48.8 213.8 49.5 214.0 50.2C214.2 51.0 214.4 51.5 214.9 52.2C215.4 53.0 216.1 54.0 217.0 54.6C217.9 55.3 218.9 55.8 220.1 56.1C221.4 56.4 223.2 56.6 224.5 56.5C225.8 56.4 226.7 56.1 227.9 55.6C229.0 55.2 230.2 54.5 231.4 53.9C232.6 54.6 233.8 55.7 235.0 56.1C236.2 56.6 237.5 56.6 238.6 56.5C239.7 56.4 240.5 56.1 241.5 55.5C242.5 54.9 244.0 53.6 244.8 52.6C245.5 51.7 245.7 50.5 245.8 49.9C245.8 49.2 245.6 49.1 245.2 48.9C244.9 48.6 244.3 48.7 243.9 48.4C243.5 48.1 243.0 49.4 242.8 47.1C242.5 44.9 242.6 37.4 242.4 34.9C242.2 32.4 241.9 32.8 241.5 32.0C241.1 31.2 240.7 30.7 239.8 30.0C238.8 29.3 237.4 28.2 235.6 27.8C233.9 27.3 231.2 27.1 229.4 27.1C227.5 27.1 226.5 27.2 224.6 27.9C222.7 28.5 219.5 30.0 218.0 31.0Z M229.0 43.9C229.5 44.0 230.1 44.4 230.2 45.1C230.4 45.9 230.3 47.4 230.1 48.2C229.9 49.1 229.4 49.7 229.0 50.0C228.6 50.3 228.0 50.2 227.5 50.2C226.9 49.6 226.0 48.9 225.8 48.2C225.5 47.6 225.5 46.9 225.8 46.2C226.0 45.6 226.8 44.5 227.4 44.1C227.9 43.7 228.5 43.7 229.0 43.9Z M52.6 27.6C50.8 28.1 48.9 28.9 47.2 30.1C45.6 31.4 43.8 33.8 42.9 35.0C42.0 36.2 42.2 36.2 41.9 37.2C41.6 38.3 41.1 39.8 41.1 41.4C41.1 43.0 41.7 45.7 42.0 47.0C42.3 48.3 42.3 48.1 43.0 49.1C43.7 50.1 44.8 51.9 46.0 53.0C47.2 54.1 49.0 55.0 50.4 55.6C51.7 56.2 52.6 56.4 54.0 56.5C55.4 56.6 57.5 56.6 58.9 56.5C60.3 56.4 61.1 56.2 62.4 55.6C63.7 55.1 65.6 54.0 66.6 53.2C67.6 52.5 68.0 52.0 68.5 51.4C69.0 50.7 69.4 50.1 69.4 49.4C69.4 48.7 68.9 47.7 68.6 47.2C68.4 46.8 68.3 46.7 67.9 46.6C67.5 46.5 67.2 46.3 66.2 46.6C65.2 47.0 63.2 48.3 61.9 48.6C60.5 49.0 59.0 48.8 58.0 48.6C57.0 48.5 56.6 48.1 56.0 47.6C55.4 47.2 54.8 46.7 54.4 46.0C54.0 45.3 53.9 44.3 53.6 43.5C53.8 43.3 51.6 43.0 54.1 42.9C56.6 42.7 66.2 42.8 68.8 42.6C71.3 42.5 69.3 42.4 69.6 41.9C69.9 41.4 70.4 40.7 70.5 39.8C70.6 38.8 70.5 37.2 70.4 36.2C70.2 35.3 70.0 35.1 69.5 34.2C69.0 33.4 68.0 32.0 67.1 31.1C66.2 30.2 64.9 29.3 64.1 28.8C63.3 28.2 63.2 28.1 62.2 27.9C61.2 27.6 59.7 27.2 58.1 27.1C56.5 27.1 54.4 27.1 52.6 27.6Z M55.0 32.8C55.4 32.5 56.0 32.4 56.5 32.4C57.0 32.4 57.7 32.4 58.2 32.8C58.8 33.1 59.4 33.8 59.6 34.5C59.8 35.2 59.6 36.2 59.4 36.8C59.1 37.2 59.1 37.4 58.2 37.5C57.4 37.6 55.6 37.3 54.2 37.2C53.9 36.7 53.3 36.2 53.2 35.6C53.2 35.1 53.6 34.4 53.9 33.9C54.2 33.4 54.6 33.0 55.0 32.8Z M263.1 16.8C261.9 16.7 261.1 16.5 259.5 16.6C257.9 16.8 255.1 17.2 253.2 17.8C251.4 18.3 249.4 19.1 248.4 19.8C247.3 20.4 247.1 20.8 246.9 21.5C246.6 22.2 246.4 22.7 247.0 23.8C247.6 24.8 249.9 26.6 250.6 27.9C251.3 29.1 251.1 27.7 251.1 31.1C251.1 34.5 251.0 45.1 250.8 48.2C250.5 51.4 250.4 49.6 249.9 50.2C249.4 50.9 248.4 51.6 247.6 52.2C247.7 52.9 247.5 53.6 247.9 54.1C248.2 54.7 248.4 55.1 249.8 55.5C251.1 55.9 253.9 56.4 255.9 56.5C257.9 56.6 260.1 56.4 261.6 56.2C263.2 56.1 264.2 56.0 265.1 55.5C266.0 55.0 266.4 54.1 267.0 53.4C266.8 52.8 267.0 52.4 266.5 51.8C266.0 51.1 264.2 52.7 263.8 49.2C263.3 45.8 263.5 36.1 263.6 31.1C263.7 26.1 264.5 21.6 264.4 19.2C264.3 16.9 263.5 17.6 263.1 16.8Z M36.6 19.6C35.3 18.7 33.0 17.5 31.4 16.9C29.8 16.3 29.6 16.1 27.0 16.1C24.4 16.1 19.4 16.8 15.9 16.9C12.4 17.0 7.9 16.7 5.9 16.8C3.8 16.8 4.2 17.0 3.6 17.2C3.0 17.5 2.6 17.9 2.4 18.1C2.1 18.4 2.0 18.5 2.0 18.9C2.0 19.3 1.7 19.9 2.4 20.6C3.1 21.3 5.5 22.2 6.2 23.0C7.0 23.8 6.9 21.1 7.0 25.1C7.1 29.1 7.1 43.0 7.0 47.0C6.9 51.0 6.9 48.7 6.4 49.4C5.9 50.0 4.4 50.6 3.9 51.0C3.4 51.4 3.2 51.4 3.2 52.0C3.2 52.6 3.4 53.9 3.9 54.5C4.4 55.1 4.4 55.3 6.1 55.6C7.8 56.0 11.7 56.5 14.1 56.5C16.6 56.5 19.3 56.0 20.9 55.6C22.4 55.3 22.8 54.9 23.4 54.4C23.9 53.8 23.9 53.0 24.1 52.2C23.7 51.7 23.4 51.1 22.9 50.6C22.3 50.1 21.3 49.9 20.9 49.4C20.4 48.8 20.2 48.5 20.1 47.2C20.0 46.0 20.1 43.6 20.1 41.8C20.7 41.5 20.8 41.2 21.9 41.1C23.0 41.1 25.0 41.6 26.6 41.5C28.2 41.4 29.8 41.2 31.4 40.6C32.9 40.1 34.9 39.0 36.0 38.2C37.1 37.5 37.4 37.1 38.1 36.1C38.8 35.1 39.9 33.9 40.2 32.2C40.6 30.6 40.7 27.9 40.5 26.2C40.3 24.6 39.8 23.6 39.1 22.5C38.5 21.4 37.9 20.6 36.6 19.6Z M21.4 22.5C22.1 22.5 23.9 22.5 24.8 22.9C25.6 23.2 26.0 23.6 26.5 24.5C27.0 25.4 27.6 26.8 27.8 28.0C27.9 29.2 27.6 30.6 27.4 31.5C27.1 32.4 26.6 33.0 26.1 33.5C25.6 34.0 25.3 34.4 24.5 34.6C23.7 34.8 22.1 34.9 21.4 34.8C20.6 34.6 20.4 35.4 20.1 33.6C19.9 31.9 20.0 25.9 20.0 24.1C20.0 22.4 20.1 23.4 20.4 23.1C20.6 22.9 20.6 22.5 21.4 22.5Z M212.6 16.9C211.8 15.9 212.0 15.8 210.6 15.8C209.2 15.7 208.4 16.4 204.4 16.5C200.3 16.6 190.1 16.6 186.4 16.5C182.6 16.4 182.8 15.8 181.8 15.9C180.7 15.9 180.6 16.2 180.0 16.8C179.4 17.2 178.7 17.9 178.0 18.9C177.3 19.9 176.3 21.6 175.9 22.6C175.4 23.7 175.4 24.3 175.2 25.1C175.1 26.0 175.1 26.9 175.2 27.6C175.4 28.4 175.9 29.2 176.4 29.8C176.8 30.2 177.3 30.5 178.0 30.6C178.7 30.7 179.6 30.8 180.4 30.4C181.2 30.0 181.9 29.3 182.8 28.4C183.6 27.4 185.0 25.4 185.6 24.8C186.3 24.1 186.2 24.2 186.6 24.2C187.0 24.3 187.5 24.5 187.9 24.9C188.2 25.2 188.5 24.2 188.6 26.5C188.7 28.8 188.6 35.5 188.5 38.9C188.4 42.3 188.0 45.2 187.8 46.9C187.5 48.5 187.4 48.2 186.8 48.8C186.1 49.3 184.7 49.7 184.0 50.1C183.3 50.6 183.2 51.0 182.8 51.5C182.9 52.0 182.9 52.6 183.1 53.1C183.4 53.6 183.8 54.1 184.4 54.5C185.0 54.9 184.8 55.3 186.9 55.6C189.0 56.0 194.0 56.5 197.0 56.5C200.0 56.5 203.0 55.9 204.6 55.5C206.2 55.1 206.1 55.0 206.6 54.4C207.1 53.8 207.3 52.7 207.6 51.9C207.2 51.2 207.1 50.6 206.4 50.0C205.7 49.4 204.0 48.8 203.4 48.1C202.8 47.5 202.8 49.9 202.6 46.2C202.5 42.6 202.5 29.6 202.6 26.0C202.8 22.4 203.0 25.0 203.4 24.8C203.7 24.5 204.3 24.4 204.8 24.2C205.3 24.6 205.8 24.7 206.4 25.4C206.9 26.1 207.5 27.6 208.1 28.4C208.8 29.2 209.4 29.9 210.2 30.2C211.1 30.6 212.4 30.7 213.2 30.6C214.1 30.5 214.6 30.2 215.1 29.6C215.6 29.1 216.2 28.2 216.4 27.4C216.6 26.5 216.5 25.5 216.4 24.5C216.2 23.5 216.2 22.9 215.6 21.6C215.0 20.4 213.5 17.9 212.6 16.9Z M90.5 2.6C89.4 2.2 88.0 2.1 87.1 2.1C86.2 2.1 85.9 2.3 85.0 2.8C84.1 3.2 82.8 4.2 81.6 4.9C80.6 4.2 79.7 3.2 78.5 2.8C77.3 2.3 75.6 2.1 74.6 2.1C73.7 2.1 73.5 2.3 72.8 2.8C72.0 3.2 71.0 4.0 70.4 4.6C69.8 5.3 69.4 5.8 69.1 6.8C68.9 7.7 68.5 8.9 68.8 10.4C69.0 11.9 69.9 14.0 70.9 15.6C71.9 17.2 73.2 18.5 74.9 20.0C76.5 21.5 79.6 23.7 80.9 24.5C82.2 25.3 81.6 25.1 82.6 24.6C83.6 24.1 85.3 22.9 86.8 21.6C88.2 20.4 90.4 18.4 91.5 17.1C92.6 15.8 93.1 14.7 93.6 13.8C94.1 12.8 94.5 12.6 94.6 11.4C94.8 10.2 94.7 7.7 94.5 6.6C94.3 5.5 94.2 5.5 93.5 4.9C92.8 4.2 91.6 3.1 90.5 2.6Z";let Uc;function Nc(i="brand-wordmark-svg"){const[e,t]=du;return`<svg class="${i}" viewBox="0 0 ${e} ${t}" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="${fu}"/></svg>`}function sf(i,e,t,n,r){const[s,a]=du,o=n/s,l=a*o;Uc??(Uc=new Path2D(fu)),i.save(),i.translate(e-n/2,t-l/2),i.scale(o,o),i.fillStyle=r,i.fill(Uc,"evenodd"),i.restore()}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fl="186",af=0,Fc=1,of=2,ha=1,pu=2,Zr=3,Zi=0,dn=1,Zn=2,Qn=0,is=1,Oc=2,Bc=3,kc=4,lf=5,Mr=100,cf=101,hf=102,uf=103,df=104,ff=200,pf=201,mf=202,gf=203,mu=204,gu=205,_f=206,vf=207,xf=208,Sf=209,Mf=210,yf=211,bf=212,Ef=213,Tf=214,ko=0,zo=1,Vo=2,hs=3,Ho=4,Go=5,Wo=6,Xo=7,_u=0,wf=1,Cf=2,jn=0,vu=1,xu=2,Su=3,Mu=4,yu=5,bu=6,Eu=7,Tu=300,Ji=301,Dr=302,ua=303,Za=304,Ua=306,qo=1e3,hi=1001,Ma=1002,zt=1003,Af=1004,Fs=1005,qt=1006,Ja=1007,Vi=1008,xn=1009,wu=1010,Cu=1011,us=1012,Ol=1013,ei=1014,Jn=1015,An=1016,Bl=1017,kl=1018,ds=1020,Au=35902,Ru=35899,Pu=1021,Lu=1022,zn=1023,pi=1026,Hi=1027,Du=1028,zl=1029,Ki=1030,Vl=1031,Hl=1033,da=33776,fa=33777,pa=33778,ma=33779,Yo=35840,$o=35841,Zo=35842,Jo=35843,Ko=36196,Qo=37492,jo=37496,el=37488,tl=37489,ya=37490,nl=37491,il=37808,rl=37809,sl=37810,al=37811,ol=37812,ll=37813,cl=37814,hl=37815,ul=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,_l=36492,vl=36494,xl=36495,Sl=36283,Ml=36284,ba=36285,yl=36286,Rf=3200,bl=0,Pf=1,li="",$t="srgb",fs="srgb-linear",Ea="linear",St="srgb",Ka=7680,Lf=519,Df=512,If=513,Uf=514,Gl=515,Nf=516,Ff=517,Wl=518,Of=519,Bf=35044,Xl=35048,zc="300 es",Kn=2e3,ps=2001;function kf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){const i=ms("canvas");return i.style.display="block",i}const Vc={};function Hc(...i){const e="THREE."+i.shift();console.log(e,...i)}function Iu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Iu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Iu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ar(...i){const e=i.join(" ");e in Vc||(Vc[e]=!0,Ye(...i))}function Vf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Hf={[ko]:zo,[Vo]:Wo,[Ho]:Xo,[hs]:Go,[zo]:ko,[Wo]:Vo,[Xo]:Ho,[Go]:hs};class tr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gc=1234567;const rs=Math.PI/180,gs=180/Math.PI;function nr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function ql(i,e){return(i%e+e)%e}function Gf(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Wf(i,e,t){return i!==e?(t-i)/(e-i):0}function ss(i,e,t){return(1-t)*i+t*e}function Xf(i,e,t,n){return ss(i,e,1-Math.exp(-t*n))}function qf(i,e=1){return e-Math.abs(ql(i,e*2)-e)}function Yf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $f(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jf(i,e){return i+Math.random()*(e-i)}function Kf(i){return i*(.5-Math.random())}function Qf(i){i!==void 0&&(Gc=i);let e=Gc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jf(i){return i*rs}function ep(i){return i*gs}function tp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function np(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ip(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rp(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function yr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const cn={DEG2RAD:rs,RAD2DEG:gs,generateUUID:nr,clamp:tt,euclideanModulo:ql,mapLinear:Gf,inverseLerp:Wf,lerp:ss,damp:Xf,pingpong:qf,smoothstep:Yf,smootherstep:$f,randInt:Zf,randFloat:Jf,randFloatSpread:Kf,seededRandom:Qf,degToRad:jf,radToDeg:ep,isPowerOfTwo:tp,ceilPowerOfTwo:np,floorPowerOfTwo:ip,setQuaternionFromProperEuler:rp,normalize:rn,denormalize:yr},_c=class _c{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_c.prototype.isVector2=!0;let ae=_c;class Pi{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],u=s[a+0],f=s[a+1],g=s[a+2],M=s[a+3];if(d!==M||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*M;m<0&&(u=-u,f=-f,g=-g,M=-M,m=-m);let p=1-o;if(m<.9995){const x=Math.acos(m),T=Math.sin(x);p=Math.sin(p*x)/T,o=Math.sin(o*x)/T,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+M*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+M*o;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),u=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vc=class vc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qa.copy(this).projectOnVector(e),this.sub(Qa)}reflect(e){return this.sub(Qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vc.prototype.isVector3=!0;let D=vc;const Qa=new D,Wc=new Pi,xc=class xc{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],M=r[0],m=r[3],p=r[6],x=r[1],T=r[4],S=r[7],b=r[2],E=r[5],A=r[8];return s[0]=a*M+o*x+l*b,s[3]=a*m+o*T+l*E,s[6]=a*p+o*S+l*A,s[1]=c*M+h*x+d*b,s[4]=c*m+h*T+d*E,s[7]=c*p+h*S+d*A,s[2]=u*M+f*x+g*b,s[5]=u*m+f*T+g*E,s[8]=u*p+f*S+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,g=t*d+n*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=d*M,e[1]=(r*c-h*n)*M,e[2]=(o*n-r*a)*M,e[3]=u*M,e[4]=(h*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=f*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ja.makeScale(e,t)),this}rotate(e){return Ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ja.makeRotation(-e)),this}translate(e,t){return Ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xc.prototype.isMatrix3=!0;let Ze=xc;const ja=new Ze,Xc=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){const i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===St&&(r.r=fi(r.r),r.g=fi(r.g),r.b=fi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(r.r=Rr(r.r),r.g=Rr(r.g),r.b=Rr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===li?Ea:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ar("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ar("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}const at=sp();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ar;class ap{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=ms("canvas")),ar.width=e.width,ar.height=e.height;const r=ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ms("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=fi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let op=0;class Yl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(eo(r[a].image)):s.push(eo(r[a]))}else s=eo(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ap.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let lp=0;const to=new D;class Yt extends tr{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=hi,r=hi,s=qt,a=Vi,o=zn,l=xn,c=Yt.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=nr(),this.name="",this.source=new Yl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(to).x}get height(){return this.source.getSize(to).y}get depth(){return this.source.getSize(to).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qo:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qo:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Tu;Yt.DEFAULT_ANISOTROPY=1;const Sc=class Sc{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,S=(f+1)/2,b=(p+1)/2,E=(h+u)/4,A=(d+M)/4,v=(g+m)/4;return T>S&&T>b?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=E/n,s=A/n):S>b?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=E/r,s=v/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=A/s,r=v/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-M)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sc.prototype.isVector4=!0;let Pt=Sc;class cp extends tr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},s=new Yt(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Yl(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends cp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Uu extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hp extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ia=class Ia{constructor(e,t,n,r,s,a,o,l,c,h,d,u,f,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,d,u,f,g,M,m)}set(e,t,n,r,s,a,o,l,c,h,d,u,f,g,M,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ia().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),s=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,M=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,M=c*d;t[0]=u+M*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=M+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,M=c*d;t[0]=u-M*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=M-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,M=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+M,t[1]=l*d,t[5]=M*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=M-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-M*d}else if(e.order==="XZY"){const u=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+M,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(up,e,dp)}lookAt(e,t,n){const r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Si.crossVectors(n,pn),Si.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Si.crossVectors(n,pn)),Si.normalize(),Os.crossVectors(pn,Si),r[0]=Si.x,r[4]=Os.x,r[8]=pn.x,r[1]=Si.y,r[5]=Os.y,r[9]=pn.y,r[2]=Si.z,r[6]=Os.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],M=n[6],m=n[10],p=n[14],x=n[3],T=n[7],S=n[11],b=n[15],E=r[0],A=r[4],v=r[8],C=r[12],R=r[1],I=r[5],B=r[9],H=r[13],N=r[2],k=r[6],$=r[10],q=r[14],re=r[3],Y=r[7],j=r[11],ie=r[15];return s[0]=a*E+o*R+l*N+c*re,s[4]=a*A+o*I+l*k+c*Y,s[8]=a*v+o*B+l*$+c*j,s[12]=a*C+o*H+l*q+c*ie,s[1]=h*E+d*R+u*N+f*re,s[5]=h*A+d*I+u*k+f*Y,s[9]=h*v+d*B+u*$+f*j,s[13]=h*C+d*H+u*q+f*ie,s[2]=g*E+M*R+m*N+p*re,s[6]=g*A+M*I+m*k+p*Y,s[10]=g*v+M*B+m*$+p*j,s[14]=g*C+M*H+m*q+p*ie,s[3]=x*E+T*R+S*N+b*re,s[7]=x*A+T*I+S*k+b*Y,s[11]=x*v+T*B+S*$+b*j,s[15]=x*C+T*H+S*q+b*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],M=e[7],m=e[11],p=e[15],x=l*f-c*u,T=o*f-c*d,S=o*u-l*d,b=a*f-c*h,E=a*u-l*h,A=a*d-o*h;return t*(M*x-m*T+p*S)-n*(g*x-m*b+p*E)+r*(g*T-M*b+p*A)-s*(g*S-M*E+m*A)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],M=e[13],m=e[14],p=e[15],x=t*o-n*a,T=t*l-r*a,S=t*c-s*a,b=n*l-r*o,E=n*c-s*o,A=r*c-s*l,v=h*M-d*g,C=h*m-u*g,R=h*p-f*g,I=d*m-u*M,B=d*p-f*M,H=u*p-f*m,N=x*H-T*B+S*I+b*R-E*C+A*v;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/N;return e[0]=(o*H-l*B+c*I)*k,e[1]=(r*B-n*H-s*I)*k,e[2]=(M*A-m*E+p*b)*k,e[3]=(u*E-d*A-f*b)*k,e[4]=(l*R-a*H-c*C)*k,e[5]=(t*H-r*R+s*C)*k,e[6]=(m*S-g*A-p*T)*k,e[7]=(h*A-u*S+f*T)*k,e[8]=(a*B-o*R+c*v)*k,e[9]=(n*R-t*B-s*v)*k,e[10]=(g*E-M*S+p*x)*k,e[11]=(d*S-h*E-f*x)*k,e[12]=(o*C-a*I-l*v)*k,e[13]=(t*I-n*C+r*v)*k,e[14]=(M*T-g*b-m*x)*k,e[15]=(h*b-d*T+u*x)*k,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,g=s*d,M=a*h,m=a*d,p=o*d,x=l*c,T=l*h,S=l*d,b=n.x,E=n.y,A=n.z;return r[0]=(1-(M+p))*b,r[1]=(f+S)*b,r[2]=(g-T)*b,r[3]=0,r[4]=(f-S)*E,r[5]=(1-(u+p))*E,r[6]=(m+x)*E,r[7]=0,r[8]=(g+T)*A,r[9]=(m-x)*A,r[10]=(1-(u+M))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=or.set(r[0],r[1],r[2]).length();const o=or.set(r[4],r[5],r[6]).length(),l=or.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Pn.copy(this);const c=1/a,h=1/o,d=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,t.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Kn,l=!1){const c=this.elements,h=2*s/(t-e),d=2*s/(n-r),u=(t+e)/(t-e),f=(n+r)/(n-r);let g,M;if(l)g=s/(a-s),M=a*s/(a-s);else if(o===Kn)g=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===ps)g=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Kn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-r),u=-(t+e)/(t-e),f=-(n+r)/(n-r);let g,M;if(l)g=1/(a-s),M=a/(a-s);else if(o===Kn)g=-2/(a-s),M=-(a+s)/(a-s);else if(o===ps)g=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ia.prototype.isMatrix4=!0;let Lt=Ia;const or=new D,Pn=new Lt,up=new D(0,0,0),dp=new D(1,1,1),Si=new D,Os=new D,pn=new D,Yc=new Lt,$c=new Pi;class mi{constructor(e=0,t=0,n=0,r=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $c.setFromEuler(this),this.setFromQuaternion($c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class $l{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fp=0;const Zc=new D,lr=new Pi,ni=new Lt,Bs=new D,kr=new D,pp=new D,mp=new Pi,Jc=new D(1,0,0),Kc=new D(0,1,0),Qc=new D(0,0,1),jc={type:"added"},gp={type:"removed"},cr={type:"childadded",child:null},no={type:"childremoved",child:null};class Kt extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new D,t=new mi,n=new Pi,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Ze}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Jc,e)}rotateY(e){return this.rotateOnAxis(Kc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jc,e)}translateY(e){return this.translateOnAxis(Kc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bs.copy(e):Bs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(kr,Bs,this.up):ni.lookAt(Bs,kr,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),lr.setFromRotationMatrix(ni),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),cr.child=e,this.dispatchEvent(cr),cr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gp),no.child=e,this.dispatchEvent(no),no.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Kt.DEFAULT_UP=new D(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Gi extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _p={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},ks={h:0,s:0,l:0};function ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=at.workingColorSpace){if(e=ql(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ro(a,s,e+1/3),this.g=ro(a,s,e),this.b=ro(a,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=$t){function n(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const n=Nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return at.workingToColorSpace(en.copy(this),e),Math.round(tt(en.r*255,0,255))*65536+Math.round(tt(en.g*255,0,255))*256+Math.round(tt(en.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(en.copy(this),t);const n=en.r,r=en.g,s=en.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=$t){at.workingToColorSpace(en.copy(this),e);const t=en.r,n=en.g,r=en.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(ks);const n=ss(Mi.h,ks.h,t),r=ss(Mi.s,ks.s,t),s=ss(Mi.l,ks.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new nt;nt.NAMES=Nu;class El extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ln=new D,ii=new D,so=new D,ri=new D,hr=new D,ur=new D,eh=new D,ao=new D,oo=new D,lo=new D,co=new Pt,ho=new Pt,uo=new Pt;class On{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ln.subVectors(e,t),r.cross(Ln);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ln.subVectors(r,t),ii.subVectors(n,t),so.subVectors(e,t);const a=Ln.dot(Ln),o=Ln.dot(ii),l=Ln.dot(so),c=ii.dot(ii),h=ii.dot(so),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return co.setScalar(0),ho.setScalar(0),uo.setScalar(0),co.fromBufferAttribute(e,t),ho.fromBufferAttribute(e,n),uo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(co,s.x),a.addScaledVector(ho,s.y),a.addScaledVector(uo,s.z),a}static isFrontFacing(e,t,n,r){return Ln.subVectors(n,t),ii.subVectors(e,t),Ln.cross(ii).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Ln.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return On.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return On.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return On.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return On.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return On.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;hr.subVectors(r,n),ur.subVectors(s,n),ao.subVectors(e,n);const l=hr.dot(ao),c=ur.dot(ao);if(l<=0&&c<=0)return t.copy(n);oo.subVectors(e,r);const h=hr.dot(oo),d=ur.dot(oo);if(h>=0&&d<=h)return t.copy(r);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(hr,a);lo.subVectors(e,s);const f=hr.dot(lo),g=ur.dot(lo);if(g>=0&&f<=g)return t.copy(s);const M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ur,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return eh.subVectors(s,r),o=(d-h)/(d-h+(f-g)),t.copy(r).addScaledVector(eh,o);const p=1/(m+M+u);return a=M*p,o=u*p,t.copy(n).addScaledVector(hr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fr{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(s,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(e.matrixWorld),this.union(zs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),Vs.subVectors(this.max,zr),dr.subVectors(e.a,zr),fr.subVectors(e.b,zr),pr.subVectors(e.c,zr),yi.subVectors(fr,dr),bi.subVectors(pr,fr),Ui.subVectors(dr,pr);let t=[0,-yi.z,yi.y,0,-bi.z,bi.y,0,-Ui.z,Ui.y,yi.z,0,-yi.x,bi.z,0,-bi.x,Ui.z,0,-Ui.x,-yi.y,yi.x,0,-bi.y,bi.x,0,-Ui.y,Ui.x,0];return!fo(t,dr,fr,pr,Vs)||(t=[1,0,0,0,1,0,0,0,1],!fo(t,dr,fr,pr,Vs))?!1:(Hs.crossVectors(yi,bi),t=[Hs.x,Hs.y,Hs.z],fo(t,dr,fr,pr,Vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const si=[new D,new D,new D,new D,new D,new D,new D,new D],Dn=new D,zs=new Fr,dr=new D,fr=new D,pr=new D,yi=new D,bi=new D,Ui=new D,zr=new D,Vs=new D,Hs=new D,Ni=new D;function fo(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ni.fromArray(i,s);const o=r.x*Math.abs(Ni.x)+r.y*Math.abs(Ni.y)+r.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bt=new D,Gs=new ae;let vp=0;class Zt extends tr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gs.fromBufferAttribute(this,t),Gs.applyMatrix3(e),this.setXY(t,Gs.x,Gs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Fu extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ou extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class wt extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const xp=new Fr,Vr=new D,po=new D;class Zl{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):xp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);const t=Vr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Vr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(po)),this.expandByPoint(Vr.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Sp=0;const En=new Lt,mo=new Kt,mr=new D,mn=new Fr,Hr=new Fr,Wt=new D;class Gt extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kf(e)?Ou:Fu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(mn.min,Hr.min),mn.expandByPoint(Wt),Wt.addVectors(mn.max,Hr.max),mn.expandByPoint(Wt)):(mn.expandByPoint(Hr.min),mn.expandByPoint(Hr.max))}mn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Wt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wt.fromBufferAttribute(o,c),l&&(mr.fromBufferAttribute(e,c),Wt.add(mr)),r=Math.max(r,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new D,l[v]=new D;const c=new D,h=new D,d=new D,u=new ae,f=new ae,g=new ae,M=new D,m=new D;function p(v,C,R){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(s,v),f.fromBufferAttribute(s,C),g.fromBufferAttribute(s,R),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[v].add(M),o[C].add(M),o[R].add(M),l[v].add(m),l[C].add(m),l[R].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let v=0,C=x.length;v<C;++v){const R=x[v],I=R.start,B=R.count;for(let H=I,N=I+B;H<N;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const T=new D,S=new D,b=new D,E=new D;function A(v){b.fromBufferAttribute(r,v),E.copy(b);const C=o[v];T.copy(C),T.sub(b.multiplyScalar(b.dot(C))).normalize(),S.crossVectors(E,C);const I=S.dot(l[v])<0?-1:1;a.setXYZW(v,T.x,T.y,T.z,I)}for(let v=0,C=x.length;v<C;++v){const R=x[v],I=R.start,B=R.count;for(let H=I,N=I+B;H<N;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const r=new D,s=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Zt(u,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const go=new D,Mp=new D,yp=new Ze;class Ci{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=go.subVectors(n,t).cross(Mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(go),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||yp.getNormalMatrix(e),r=this.coplanarPoint(go).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let bp=0;class Cs extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=is,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=gu,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ai=new D,_o=new D,Ws=new D,Xs=new D;class Bu{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_o.copy(e).add(t).multiplyScalar(.5),Ws.copy(t).sub(e).normalize(),Xs.copy(this.origin).sub(_o);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ws),o=Xs.dot(this.direction),l=-Xs.dot(Ws),c=Xs.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const M=1/h;d*=M,u*=M,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(_o).addScaledVector(Ws,u),f}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);const n=ai.dot(this.direction),r=ai.dot(ai)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,M=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,T=n.z-a.z,S=Math.abs(l),b=Math.abs(c),E=Math.abs(h);let A,v,C,R,I,B,H,N,k,$,q,re;if(S>=b&&S>=E?(C=l,B=d,k=g,re=p,l>=0?(A=c,v=h,R=u,I=f,H=M,N=m,$=x,q=T):(A=h,v=c,R=f,I=u,H=m,N=M,$=T,q=x)):b>=E?(C=c,B=u,k=M,re=x,c>=0?(A=h,v=l,R=f,I=d,H=m,N=g,$=T,q=p):(A=l,v=h,R=d,I=f,H=g,N=m,$=p,q=T)):(C=h,B=f,k=m,re=T,h>=0?(A=l,v=c,R=d,I=u,H=g,N=M,$=p,q=x):(A=c,v=l,R=u,I=d,H=M,N=g,$=x,q=p)),C===0)return null;const Y=A/C,j=v/C,ie=1/C,Ie=R-Y*B,Ae=I-j*B,dt=H-Y*k,it=N-j*k,ht=$-Y*re,K=q-j*re,te=ht*it-K*dt,Me=Ie*K-Ae*ht,He=dt*Ae-it*Ie;if(r){if(te<0||Me<0||He<0)return null}else if((te<0||Me<0||He<0)&&(te>0||Me>0||He>0))return null;const Te=te+Me+He;if(Te===0)return null;const Xe=ie*(te*B+Me*k+He*re);return(Te>0?Xe<0:Xe>0)?null:this.at(Xe/Te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ku extends Cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const th=new Lt,Fi=new Bu,qs=new Zl,nh=new D,Ys=new D,$s=new D,Zs=new D,vo=new D,Js=new D,ih=new D,Ks=new D;class Dt extends Kt{constructor(e=new Gt,t=new ku){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Js.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(vo.fromBufferAttribute(d,e),a?Js.addScaledVector(vo,h):Js.addScaledVector(vo.sub(t),h))}t.add(Js)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(s),Fi.copy(e.ray).recast(e.near),!(qs.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(qs,nh)===null||Fi.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(s).invert(),Fi.copy(e.ray).applyMatrix4(th),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){const m=u[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,b=T;S<b;S+=3){const E=o.getX(S),A=o.getX(S+1),v=o.getX(S+2);r=Qs(this,p,e,n,c,h,d,E,A,v),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const x=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);r=Qs(this,a,e,n,c,h,d,x,T,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){const m=u[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,b=T;S<b;S+=3){const E=S,A=S+1,v=S+2;r=Qs(this,p,e,n,c,h,d,E,A,v),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const x=m,T=m+1,S=m+2;r=Qs(this,a,e,n,c,h,d,x,T,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Ep(i,e,t,n,r,s,a,o){let l;if(e.side===dn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Zi,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ks);return c<t.near||c>t.far?null:{distance:c,point:Ks.clone(),object:i}}function Qs(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ys),i.getVertexPosition(l,$s),i.getVertexPosition(c,Zs);const h=Ep(i,e,t,n,Ys,$s,Zs,ih);if(h){const d=new D;On.getBarycoord(ih,Ys,$s,Zs,d),r&&(h.uv=On.getInterpolatedAttribute(r,o,l,c,d,new ae)),s&&(h.uv1=On.getInterpolatedAttribute(s,o,l,c,d,new ae)),a&&(h.normal=On.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};On.getNormal(Ys,$s,Zs,u.normal),h.face=u,h.barycoord=d}return h}class zu extends Yt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=zt,h=zt,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Oi=new Zl,Tp=new ae(.5,.5),js=new D;class Jl{constructor(e=new Ci,t=new Ci,n=new Ci,r=new Ci,s=new Ci,a=new Ci){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],M=s[9],m=s[10],p=s[11],x=s[12],T=s[13],S=s[14],b=s[15];if(r[0].setComponents(c-a,f-h,p-g,b-x).normalize(),r[1].setComponents(c+a,f+h,p+g,b+x).normalize(),r[2].setComponents(c+o,f+d,p+M,b+T).normalize(),r[3].setComponents(c-o,f-d,p-M,b-T).normalize(),n)r[4].setComponents(l,u,m,S).normalize(),r[5].setComponents(c-l,f-u,p-m,b-S).normalize();else if(r[4].setComponents(c-l,f-u,p-m,b-S).normalize(),t===Kn)r[5].setComponents(c+l,f+u,p+m,b+S).normalize();else if(t===ps)r[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);const t=Tp.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(js.x=r.normal.x>0?e.max.x:e.min.x,js.y=r.normal.y>0?e.max.y:e.min.y,js.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(js)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ES extends Yt{constructor(e,t,n,r,s=qt,a=qt,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class Vu extends Yt{constructor(e=[],t=Ji,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ga extends Yt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _s extends Yt{constructor(e,t,n=ei,r,s,a,o=zt,l=zt,c,h=pi,d=1){if(h!==pi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class wp extends _s{constructor(e,t=ei,n=Ji,r,s,a=zt,o=zt,l,c=pi){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Hu extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class As extends Gt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(d,2));function g(M,m,p,x,T,S,b,E,A,v,C){const R=S/A,I=b/v,B=S/2,H=b/2,N=E/2,k=A+1,$=v+1;let q=0,re=0;const Y=new D;for(let j=0;j<$;j++){const ie=j*I-H;for(let Ie=0;Ie<k;Ie++){const Ae=Ie*R-B;Y[M]=Ae*x,Y[m]=ie*T,Y[p]=N,c.push(Y.x,Y.y,Y.z),Y[M]=0,Y[m]=0,Y[p]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(Ie/A),d.push(1-j/v),q+=1}}for(let j=0;j<v;j++)for(let ie=0;ie<A;ie++){const Ie=u+ie+k*j,Ae=u+ie+k*(j+1),dt=u+(ie+1)+k*(j+1),it=u+(ie+1)+k*j;l.push(Ie,Ae,it),l.push(Ae,dt,it),re+=6}o.addGroup(f,re,C),f+=re,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new As(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const h=n[r],u=n[r+1]-h,f=(a-h)/u;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ae:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,r=[],s=[],a=[],o=new D,l=new Lt;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(tt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(tt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Kl extends ti{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Cp extends Kl{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ql(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,r(a,o,u,f)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const rh=new D,sh=new D,xo=new Ql,So=new Ql,Mo=new Ql;class jl extends ti{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(sh.subVectors(r[0],r[1]).add(r[0]),c=sh);const d=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(rh.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=rh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),xo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,M,m),So.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,M,m),Mo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,M,m)}else this.curveType==="catmullrom"&&(xo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),So.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Mo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(xo.calc(l),So.calc(l),Mo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ah(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Ap(i,e){const t=1-i;return t*t*e}function Rp(i,e){return 2*(1-i)*i*e}function Pp(i,e){return i*i*e}function as(i,e,t,n){return Ap(i,e)+Rp(i,t)+Pp(i,n)}function Lp(i,e){const t=1-i;return t*t*t*e}function Dp(i,e){const t=1-i;return 3*t*t*i*e}function Ip(i,e){return 3*(1-i)*i*i*e}function Up(i,e){return i*i*i*e}function os(i,e,t,n,r){return Lp(i,e)+Dp(i,t)+Ip(i,n)+Up(i,r)}class Gu extends ti{constructor(e=new ae,t=new ae,n=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ae){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(os(e,r.x,s.x,a.x,o.x),os(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Np extends ti{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(os(e,r.x,s.x,a.x,o.x),os(e,r.y,s.y,a.y,o.y),os(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wu extends ti{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xu extends ti{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qu extends ti{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(as(e,r.x,s.x,a.x),as(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yu extends ti{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(as(e,r.x,s.x,a.x),as(e,r.y,s.y,a.y),as(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $u extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(ah(o,l.x,c.x,h.x,d.x),ah(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ae().fromArray(r))}return this}}var Ta=Object.freeze({__proto__:null,ArcCurve:Cp,CatmullRomCurve3:jl,CubicBezierCurve:Gu,CubicBezierCurve3:Np,EllipseCurve:Kl,LineCurve:Wu,LineCurve3:Xu,QuadraticBezierCurve:qu,QuadraticBezierCurve3:Yu,SplineCurve:$u});class Fp extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Ta[r.type]().fromJSON(r))}return this}}class oh extends Fp{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Wu(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new qu(this.currentPoint.clone(),new ae(e,t),new ae(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){const o=new Gu(this.currentPoint.clone(),new ae(e,t),new ae(n,r),new ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new $u(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){const c=new Kl(e,t,n,r,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ec extends oh{constructor(e){super(e),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new oh().fromJSON(r))}return this}}function Op(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=Zu(i,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Hp(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<r;u+=t){const f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return vs(s,a,t,o,l,c,0),a}function Zu(i,e,t,n,r){let s;if(r===jp(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=lh(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=lh(a/n|0,i[a],i[a+1],s);return s&&Ir(s,s.next)&&(Ss(s),s=s.next),s}function Qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ir(t,t.next)||It(t.prev,t,t.next)===0)){if(Ss(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Yp(i,n,r,s);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?kp(i,n,r,s):Bp(i)){e.push(l.i,i.i,c.i),Ss(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zp(Qi(i),e),vs(i,e,t,n,r,s,2)):a===2&&Vp(i,e,t,n,r,s):vs(Qi(i),e,t,n,r,s,1);break}}}function Bp(i){const e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;const r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(r,s,a),d=Math.min(o,l,c),u=Math.max(r,s,a),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Jr(r,o,s,l,a,c,g.x,g.y)&&It(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kp(i,e,t,n){const r=i.prev,s=i,a=i.next;if(It(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),M=Math.max(o,l,c),m=Math.max(h,d,u),p=Tl(f,g,e,t,n),x=Tl(M,m,e,t,n);let T=i.prevZ,S=i.nextZ;for(;T&&T.z>=p&&S&&S.z<=x;){if(T.x>=f&&T.x<=M&&T.y>=g&&T.y<=m&&T!==r&&T!==a&&Jr(o,h,l,d,c,u,T.x,T.y)&&It(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=f&&S.x<=M&&S.y>=g&&S.y<=m&&S!==r&&S!==a&&Jr(o,h,l,d,c,u,S.x,S.y)&&It(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=M&&T.y>=g&&T.y<=m&&T!==r&&T!==a&&Jr(o,h,l,d,c,u,T.x,T.y)&&It(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=x;){if(S.x>=f&&S.x<=M&&S.y>=g&&S.y<=m&&S!==r&&S!==a&&Jr(o,h,l,d,c,u,S.x,S.y)&&It(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function zp(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Ir(n,r)&&Ku(n,t,t.next,r)&&xs(n,r)&&xs(r,n)&&(e.push(n.i,t.i,r.i),Ss(t),Ss(t.next),t=i=r),t=t.next}while(t!==i);return Qi(t)}function Vp(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jp(a,o)){let l=Qu(a,o);a=Qi(a,a.next),l=Qi(l,l.next),vs(a,e,t,n,r,s,0),vs(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Hp(i,e,t,n){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=Zu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Zp(c))}r.sort(Gp);for(let s=0;s<r.length;s++)t=Wp(r[s],t);return t}function Gp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Wp(i,e){const t=Xp(i,e);if(!t)return e;const n=Qu(t,i);return Qi(n,n.next),Qi(t,t.next)}function Xp(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,a;if(Ir(i,t))return t;do{if(Ir(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ju(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const d=Math.abs(r-t.y)/(n-t.x);xs(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&qp(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function qp(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function Yp(i,e,t,n){let r=i;do r.z===0&&(r.z=Tl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,$p(r)}function $p(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Tl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ju(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Jr(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Ju(i,e,t,n,r,s,a,o)}function Jp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kp(i,e)&&(xs(i,e)&&xs(e,i)&&Qp(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Ir(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ir(i,e){return i.x===e.x&&i.y===e.y}function Ku(i,e,t,n){const r=ta(It(i,e,t)),s=ta(It(i,e,n)),a=ta(It(t,n,i)),o=ta(It(t,n,e));return!!(r!==s&&a!==o||r===0&&ea(i,t,e)||s===0&&ea(i,n,e)||a===0&&ea(t,i,n)||o===0&&ea(t,e,n))}function ea(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ta(i){return i>0?1:i<0?-1:0}function Kp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ku(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xs(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function Qp(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qu(i,e){const t=wl(i.i,i.x,i.y),n=wl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function lh(i,e,t,n){const r=wl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ss(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class em{static triangulate(e,t,n=2){return Op(e,t,n)}}class ui{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return ui.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];ch(e),hh(n,e);let a=e.length;t.forEach(ch);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,hh(n,t[l]);const o=em.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function ch(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class tc extends Gt{constructor(e=new ec([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new wt(r,3)),this.setAttribute("uv",new wt(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:tm;let T,S=!1,b,E,A,v;if(p){T=p.getSpacedPoints(h),S=!0,u=!1;const ne=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(h,ne),E=new D,A=new D,v=new D}u||(m=0,f=0,g=0,M=0);const C=o.extractPoints(c);let R=C.shape;const I=C.holes;if(!ui.isClockWise(R)){R=R.reverse();for(let ne=0,oe=I.length;ne<oe;ne++){const le=I[ne];ui.isClockWise(le)&&(I[ne]=le.reverse())}}function H(ne){const le=10000000000000001e-36;let ce=ne[0];for(let de=1;de<=ne.length;de++){const ze=de%ne.length,Be=ne[ze],qe=Be.x-ce.x,$e=Be.y-ce.y,P=qe*qe+$e*$e,pt=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(ce.x),Math.abs(ce.y)),rt=le*pt*pt;if(P<=rt){ne.splice(ze,1),de--;continue}ce=Be}}H(R),I.forEach(H);const N=I.length,k=R;for(let ne=0;ne<N;ne++){const oe=I[ne];R=R.concat(oe)}function $(ne,oe,le){return oe||ct("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(oe,le)}const q=R.length;function re(ne,oe,le){let ce,de,ze;const Be=ne.x-oe.x,qe=ne.y-oe.y,$e=le.x-ne.x,P=le.y-ne.y,pt=Be*Be+qe*qe,rt=Be*P-qe*$e;if(Math.abs(rt)>Number.EPSILON){const w=Math.sqrt(pt),_=Math.sqrt($e*$e+P*P),F=oe.x-qe/w,G=oe.y+Be/w,Z=le.x-P/_,he=le.y+$e/_,ue=((Z-F)*P-(he-G)*$e)/(Be*P-qe*$e);ce=F+Be*ue-ne.x,de=G+qe*ue-ne.y;const J=ce*ce+de*de;if(J<=2)return new ae(ce,de);ze=Math.sqrt(J/2)}else{let w=!1;Be>Number.EPSILON?$e>Number.EPSILON&&(w=!0):Be<-Number.EPSILON?$e<-Number.EPSILON&&(w=!0):Math.sign(qe)===Math.sign(P)&&(w=!0),w?(ce=-qe,de=Be,ze=Math.sqrt(pt)):(ce=Be,de=qe,ze=Math.sqrt(pt/2))}return new ae(ce/ze,de/ze)}const Y=[];for(let ne=0,oe=k.length,le=oe-1,ce=ne+1;ne<oe;ne++,le++,ce++)le===oe&&(le=0),ce===oe&&(ce=0),Y[ne]=re(k[ne],k[le],k[ce]);const j=[];let ie,Ie=Y.concat();for(let ne=0,oe=N;ne<oe;ne++){const le=I[ne];ie=[];for(let ce=0,de=le.length,ze=de-1,Be=ce+1;ce<de;ce++,ze++,Be++)ze===de&&(ze=0),Be===de&&(Be=0),ie[ce]=re(le[ce],le[ze],le[Be]);j.push(ie),Ie=Ie.concat(ie)}let Ae;if(m===0)Ae=ui.triangulateShape(k,I);else{const ne=[],oe=[];for(let le=0;le<m;le++){const ce=le/m,de=f*Math.cos(ce*Math.PI/2),ze=g*Math.sin(ce*Math.PI/2)+M;for(let Be=0,qe=k.length;Be<qe;Be++){const $e=$(k[Be],Y[Be],ze);Me($e.x,$e.y,-de),ce===0&&ne.push($e)}for(let Be=0,qe=N;Be<qe;Be++){const $e=I[Be];ie=j[Be];const P=[];for(let pt=0,rt=$e.length;pt<rt;pt++){const w=$($e[pt],ie[pt],ze);Me(w.x,w.y,-de),ce===0&&P.push(w)}ce===0&&oe.push(P)}}Ae=ui.triangulateShape(ne,oe)}const dt=Ae.length,it=g+M;for(let ne=0;ne<q;ne++){const oe=u?$(R[ne],Ie[ne],it):R[ne];S?(A.copy(b.normals[0]).multiplyScalar(oe.x),E.copy(b.binormals[0]).multiplyScalar(oe.y),v.copy(T[0]).add(A).add(E),Me(v.x,v.y,v.z)):Me(oe.x,oe.y,0)}for(let ne=1;ne<=h;ne++)for(let oe=0;oe<q;oe++){const le=u?$(R[oe],Ie[oe],it):R[oe];S?(A.copy(b.normals[ne]).multiplyScalar(le.x),E.copy(b.binormals[ne]).multiplyScalar(le.y),v.copy(T[ne]).add(A).add(E),Me(v.x,v.y,v.z)):Me(le.x,le.y,d/h*ne)}for(let ne=m-1;ne>=0;ne--){const oe=ne/m,le=f*Math.cos(oe*Math.PI/2),ce=g*Math.sin(oe*Math.PI/2)+M;for(let de=0,ze=k.length;de<ze;de++){const Be=$(k[de],Y[de],ce);Me(Be.x,Be.y,d+le)}for(let de=0,ze=I.length;de<ze;de++){const Be=I[de];ie=j[de];for(let qe=0,$e=Be.length;qe<$e;qe++){const P=$(Be[qe],ie[qe],ce);S?Me(P.x,P.y+T[h-1].y,T[h-1].x+le):Me(P.x,P.y,d+le)}}}ht(),K();function ht(){const ne=r.length/3;if(u){let oe=0,le=q*oe;for(let ce=0;ce<dt;ce++){const de=Ae[ce];He(de[2]+le,de[1]+le,de[0]+le)}oe=h+m*2,le=q*oe;for(let ce=0;ce<dt;ce++){const de=Ae[ce];He(de[0]+le,de[1]+le,de[2]+le)}}else{for(let oe=0;oe<dt;oe++){const le=Ae[oe];He(le[2],le[1],le[0])}for(let oe=0;oe<dt;oe++){const le=Ae[oe];He(le[0]+q*h,le[1]+q*h,le[2]+q*h)}}n.addGroup(ne,r.length/3-ne,0)}function K(){const ne=r.length/3;let oe=0;te(k,oe),oe+=k.length;for(let le=0,ce=I.length;le<ce;le++){const de=I[le];te(de,oe),oe+=de.length}n.addGroup(ne,r.length/3-ne,1)}function te(ne,oe){let le=ne.length;for(;--le>=0;){const ce=le;let de=le-1;de<0&&(de=ne.length-1);for(let ze=0,Be=h+m*2;ze<Be;ze++){const qe=q*ze,$e=q*(ze+1),P=oe+ce+qe,pt=oe+de+qe,rt=oe+de+$e,w=oe+ce+$e;Te(P,pt,rt,w)}}}function Me(ne,oe,le){l.push(ne),l.push(oe),l.push(le)}function He(ne,oe,le){Xe(ne),Xe(oe),Xe(le);const ce=r.length/3,de=x.generateTopUV(n,r,ce-3,ce-2,ce-1);xt(de[0]),xt(de[1]),xt(de[2])}function Te(ne,oe,le,ce){Xe(ne),Xe(oe),Xe(ce),Xe(oe),Xe(le),Xe(ce);const de=r.length/3,ze=x.generateSideWallUV(n,r,de-6,de-3,de-2,de-1);xt(ze[0]),xt(ze[1]),xt(ze[3]),xt(ze[1]),xt(ze[2]),xt(ze[3])}function Xe(ne){r.push(l[ne*3+0]),r.push(l[ne*3+1]),r.push(l[ne*3+2])}function xt(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return nm(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ta[r.type]().fromJSON(r)),new tc(n,e.options)}}const tm={generateTopUV:function(i,e,t,n,r){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new ae(s,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[r*3],f=e[r*3+1],g=e[r*3+2],M=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-d),new ae(u,1-g),new ae(M,1-p)]:[new ae(o,1-l),new ae(h,1-d),new ae(f,1-g),new ae(m,1-p)]}};function nm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ji extends Gt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],M=[],m=[];for(let p=0;p<h;p++){const x=p*u-a;for(let T=0;T<c;T++){const S=T*d-s;g.push(S,-x,0),M.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const T=x+c*p,S=x+c*(p+1),b=x+1+c*(p+1),E=x+1+c*p;f.push(T,S,E),f.push(S,b,E)}this.setIndex(f),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(M,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.width,e.height,e.widthSegments,e.heightSegments)}}class nc extends Gt{constructor(e=new ec([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(s,3)),this.setAttribute("uv",new wt(a,2));function c(h){const d=r.length/3,u=h.extractPoints(t);let f=u.shape;const g=u.holes;ui.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const x=g[m];ui.isClockWise(x)===!0&&(g[m]=x.reverse())}const M=ui.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const x=g[m];f=f.concat(x)}for(let m=0,p=f.length;m<p;m++){const x=f[m];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,p=M.length;m<p;m++){const x=M[m],T=x[0]+d,S=x[1]+d,b=x[2]+d;n.push(T,S,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return im(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=t[e.shapes[r]];n.push(a)}return new nc(n,e.curveSegments)}}function im(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class ic extends Gt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new D,u=new D,f=[],g=[],M=[],m=[];for(let p=0;p<=n;p++){const x=[],T=p/n,S=a+T*o,b=e*Math.cos(S),E=Math.sqrt(e*e-b*b);let A=0;p===0&&a===0?A=.5/t:p===n&&l===Math.PI&&(A=-.5/t);for(let v=0;v<=t;v++){const C=v/t,R=r+C*s;d.x=-E*Math.cos(R),d.y=b,d.z=E*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),m.push(C+A,1-T),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const T=h[p][x+1],S=h[p][x],b=h[p+1][x],E=h[p+1][x+1];(p!==0||a>0)&&f.push(T,S,E),(p!==n-1||l<Math.PI)&&f.push(S,b,E)}this.setIndex(f),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(M,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rc extends Gt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],h=[],d=[],u=new D,f=new D,g=new D;for(let M=0;M<=n;M++){const m=a+M/n*o;for(let p=0;p<=r;p++){const x=p/r*s;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/r),d.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=r;m++){const p=(r+1)*M+m-1,x=(r+1)*(M-1)+m-1,T=(r+1)*(M-1)+m,S=(r+1)*M+m;l.push(p,x,S),l.push(x,T,S)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class sc extends Gt{constructor(e=new Yu(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,l=new D,c=new ae;let h=new D;const d=[],u=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(f,2));function M(){for(let T=0;T<t;T++)m(T);m(s===!1?t:0),x(),p()}function m(T){h=e.getPointAt(T/t,h);const S=a.normals[T],b=a.binormals[T];for(let E=0;E<=r;E++){const A=E/r*Math.PI*2,v=Math.sin(A),C=-Math.cos(A);l.x=C*S.x+v*b.x,l.y=C*S.y+v*b.y,l.z=C*S.z+v*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let T=1;T<=t;T++)for(let S=1;S<=r;S++){const b=(r+1)*(T-1)+(S-1),E=(r+1)*T+(S-1),A=(r+1)*T+S,v=(r+1)*(T-1)+S;g.push(b,E,v),g.push(E,A,v)}}function x(){for(let T=0;T<=t;T++)for(let S=0;S<=r;S++)c.x=T/t,c.y=S/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new sc(new Ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ur(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(uh(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(uh(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function sn(i){const e={};for(let t=0;t<i.length;t++){const n=Ur(i[t]);for(const r in n)e[r]=n[r]}return e}function uh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ju(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const sm={clone:Ur,merge:sn};var am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(r.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(r.value);break;case"v3":this.uniforms[n].value=new D().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Lt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class lm extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ci extends Cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yo extends ci{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class cm extends Cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hm extends Cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const bo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(dh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!dh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dh(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class um{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const dm=new um;class ac{constructor(e){this.manager=e!==void 0?e:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ac.DEFAULT_MATERIAL_NAME="__DEFAULT";const gr=new WeakMap;class fm extends ac{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=bo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=gr.get(a);d===void 0&&(d=[],gr.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=ms("img");function l(){h(),t&&t(this);const d=gr.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}gr.delete(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),bo.remove(`image:${e}`);const u=gr.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(d)}gr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bo.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class TS extends ac{constructor(e){super(e)}load(e,t,n,r){const s=new Yt,a=new fm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class ed extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class pm extends ed{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Eo=new Lt,fh=new D,ph=new D;class mm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jl,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(fh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Eo,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===ps||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const na=new D,ia=new Pi,Wn=new D;class oc extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(na,ia,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(na,ia,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new D,mh=new ae,gh=new ae;class Nn extends oc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,mh,gh),t.subVectors(gh,mh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(rs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Na extends oc{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class gm extends mm{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _m extends ed{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new gm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const _r=-90,vr=1;class vm extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Nn(_r,vr,e,t);r.layers=this.layers,this.add(r);const s=new Nn(_r,vr,e,t);s.layers=this.layers,this.add(s);const a=new Nn(_r,vr,e,t);a.layers=this.layers,this.add(a);const o=new Nn(_r,vr,e,t);o.layers=this.layers,this.add(o);const l=new Nn(_r,vr,e,t);l.layers=this.layers,this.add(l);const c=new Nn(_r,vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class xm extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const _h=new Lt;class Sm{constructor(e,t,n=0,r=1/0){this.ray=new Bu(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new $l,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _h.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(e,t=!0,n=[]){return Cl(e,this,n,t),n.sort(vh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Cl(e[r],this,n,t);return n.sort(vh),n}}function vh(i,e){return i.distance-e.distance}function Cl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)Cl(s[a],e,t,!0)}}const Mc=class Mc{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Mc.prototype.isMatrix2=!0;let xh=Mc;function Sh(i,e,t,n){const r=Mm(n);switch(t){case Pu:return i*e;case Du:return i*e/r.components*r.byteLength;case zl:return i*e/r.components*r.byteLength;case Ki:return i*e*2/r.components*r.byteLength;case Vl:return i*e*2/r.components*r.byteLength;case Lu:return i*e*3/r.components*r.byteLength;case zn:return i*e*4/r.components*r.byteLength;case Hl:return i*e*4/r.components*r.byteLength;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:case Jo:return Math.max(i,16)*Math.max(e,8)/4;case Yo:case Zo:return Math.max(i,8)*Math.max(e,8)/2;case Ko:case Qo:case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:case ya:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _l:case vl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ba:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mm(i){switch(i){case xn:case wu:return{byteLength:1,components:1};case us:case Cu:case An:return{byteLength:2,components:1};case Bl:case kl:return{byteLength:2,components:4};case ei:case Ol:case Jn:return{byteLength:4,components:1};case Au:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fl}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function td(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ym(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],M=d[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++u,d[u]=M)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const M=d[f];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,Mg=`uniform sampler2D dfgLUT;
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
}`,yg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,P0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,H0=`#define MATCAP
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
}`,G0=`#define NORMAL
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
}`,W0=`#define NORMAL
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
}`,X0=`#define PHONG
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
}`,q0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,J0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,e_=`uniform vec3 color;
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
}`,t_=`uniform float rotation;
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
}`,n_=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:bm,alphahash_pars_fragment:Em,alphamap_fragment:Tm,alphamap_pars_fragment:wm,alphatest_fragment:Cm,alphatest_pars_fragment:Am,aomap_fragment:Rm,aomap_pars_fragment:Pm,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Im,beginnormal_vertex:Um,bsdfs:Nm,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:km,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Vm,color_fragment:Hm,color_pars_fragment:Gm,color_pars_vertex:Wm,color_vertex:Xm,common:qm,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:$m,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:Km,emissivemap_pars_fragment:Qm,colorspace_fragment:jm,colorspace_pars_fragment:eg,envmap_fragment:tg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:rg,envmap_physical_pars_fragment:mg,envmap_vertex:sg,fog_vertex:ag,fog_pars_vertex:og,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:dg,lights_lambert_pars_fragment:fg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:_g,lights_phong_fragment:vg,lights_phong_pars_fragment:xg,lights_physical_fragment:Sg,lights_physical_pars_fragment:Mg,lights_fragment_begin:yg,lights_fragment_maps:bg,lights_fragment_end:Eg,lightprobes_pars_fragment:Tg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Rg,map_fragment:Pg,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:Bg,morphtarget_pars_vertex:kg,morphtarget_vertex:zg,normal_fragment_begin:Vg,normal_fragment_maps:Hg,normal_pars_fragment:Gg,normal_pars_vertex:Wg,normal_vertex:Xg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Jg,opaque_fragment:Kg,packing:Qg,premultiplied_alpha_fragment:jg,project_vertex:e0,dithering_fragment:t0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:a0,shadowmap_vertex:o0,shadowmask_pars_fragment:l0,skinbase_vertex:c0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:d0,specularmap_fragment:f0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:_0,transmission_pars_fragment:v0,uv_pars_fragment:x0,uv_pars_vertex:S0,uv_vertex:M0,worldpos_vertex:y0,background_vert:b0,background_frag:E0,backgroundCube_vert:T0,backgroundCube_frag:w0,cube_vert:C0,cube_frag:A0,depth_vert:R0,depth_frag:P0,distance_vert:L0,distance_frag:D0,equirect_vert:I0,equirect_frag:U0,linedashed_vert:N0,linedashed_frag:F0,meshbasic_vert:O0,meshbasic_frag:B0,meshlambert_vert:k0,meshlambert_frag:z0,meshmatcap_vert:V0,meshmatcap_frag:H0,meshnormal_vert:G0,meshnormal_frag:W0,meshphong_vert:X0,meshphong_frag:q0,meshphysical_vert:Y0,meshphysical_frag:$0,meshtoon_vert:Z0,meshtoon_frag:J0,points_vert:K0,points_frag:Q0,shadow_vert:j0,shadow_frag:e_,sprite_vert:t_,sprite_frag:n_},Se={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Yn={basic:{uniforms:sn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:sn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:sn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:sn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:sn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new nt(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:sn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:sn([Se.points,Se.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:sn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:sn([Se.common,Se.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:sn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:sn([Se.sprite,Se.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:sn([Se.common,Se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:sn([Se.lights,Se.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Yn.physical={uniforms:sn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const ra={r:0,b:0,g:0},i_=new Lt,nd=new Ze;nd.set(-1,0,0,0,1,0,0,0,1);function r_(i,e,t,n,r,s){const a=new nt(0);let o=r===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture){const S=x.backgroundBlurriness>0;T=e.get(T,S)}return T}function g(x){let T=!1;const S=f(x);S===null?m(a,o):S&&S.isColor&&(m(S,1),T=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(x,T){const S=f(T);S&&(S.isCubeTexture||S.mapping===Ua)?(c===void 0&&(c=new Dt(new As(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ur(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(i_.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nd),c.material.toneMapped=at.getTransfer(S.colorSpace)!==St,(h!==S||d!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Dt(new ji(2,2),new an({name:"BackgroundMaterial",uniforms:Ur(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=at.getTransfer(S.colorSpace)!==St,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,T){x.getRGB(ra,ju(i)),t.buffers.color.setClear(ra.r,ra.g,ra.b,T,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,T=1){a.set(x),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:M,dispose:p}}function s_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o(I,B,H,N,k){let $=!1;const q=d(I,N,H,B);s!==q&&(s=q,c(s.object)),$=f(I,N,H,k),$&&g(I,N,H,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(I,B,H,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,B,H,N){const k=N.wireframe===!0;let $=n[B.id];$===void 0&&($={},n[B.id]=$);const q=I.isInstancedMesh===!0?I.id:0;let re=$[q];re===void 0&&(re={},$[q]=re);let Y=re[H.id];Y===void 0&&(Y={},re[H.id]=Y);let j=Y[k];return j===void 0&&(j=u(l()),Y[k]=j),j}function u(I){const B=[],H=[],N=[];for(let k=0;k<t;k++)B[k]=0,H[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:H,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,B,H,N){const k=s.attributes,$=B.attributes;let q=0;const re=H.getAttributes();for(const Y in re)if(re[Y].location>=0){const ie=k[Y];let Ie=$[Y];if(Ie===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(Ie=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(Ie=I.instanceColor)),ie===void 0||ie.attribute!==Ie||Ie&&ie.data!==Ie.data)return!0;q++}return s.attributesNum!==q||s.index!==N}function g(I,B,H,N){const k={},$=B.attributes;let q=0;const re=H.getAttributes();for(const Y in re)if(re[Y].location>=0){let ie=$[Y];ie===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor));const Ie={};Ie.attribute=ie,ie&&ie.data&&(Ie.data=ie.data),k[Y]=Ie,q++}s.attributes=k,s.attributesNum=q,s.index=N}function M(){const I=s.newAttributes;for(let B=0,H=I.length;B<H;B++)I[B]=0}function m(I){p(I,0)}function p(I,B){const H=s.newAttributes,N=s.enabledAttributes,k=s.attributeDivisors;H[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),k[I]!==B&&(i.vertexAttribDivisor(I,B),k[I]=B)}function x(){const I=s.newAttributes,B=s.enabledAttributes;for(let H=0,N=B.length;H<N;H++)B[H]!==I[H]&&(i.disableVertexAttribArray(H),B[H]=0)}function T(I,B,H,N,k,$,q){q===!0?i.vertexAttribIPointer(I,B,H,k,$):i.vertexAttribPointer(I,B,H,N,k,$)}function S(I,B,H,N){M();const k=N.attributes,$=H.getAttributes(),q=B.defaultAttributeValues;for(const re in $){const Y=$[re];if(Y.location>=0){let j=k[re];if(j===void 0&&(re==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),re==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){const ie=j.normalized,Ie=j.itemSize,Ae=e.get(j);if(Ae===void 0)continue;const dt=Ae.buffer,it=Ae.type,ht=Ae.bytesPerElement,K=it===i.INT||it===i.UNSIGNED_INT||j.gpuType===Ol;if(j.isInterleavedBufferAttribute){const te=j.data,Me=te.stride,He=j.offset;if(te.isInstancedInterleavedBuffer){for(let Te=0;Te<Y.locationSize;Te++)p(Y.location+Te,te.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Te=0;Te<Y.locationSize;Te++)m(Y.location+Te);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Te=0;Te<Y.locationSize;Te++)T(Y.location+Te,Ie/Y.locationSize,it,ie,Me*ht,(He+Ie/Y.locationSize*Te)*ht,K)}else{if(j.isInstancedBufferAttribute){for(let te=0;te<Y.locationSize;te++)p(Y.location+te,j.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let te=0;te<Y.locationSize;te++)m(Y.location+te);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let te=0;te<Y.locationSize;te++)T(Y.location+te,Ie/Y.locationSize,it,ie,Ie*ht,Ie/Y.locationSize*te*ht,K)}}else if(q!==void 0){const ie=q[re];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Y.location,ie);break;case 3:i.vertexAttrib3fv(Y.location,ie);break;case 4:i.vertexAttrib4fv(Y.location,ie);break;default:i.vertexAttrib1fv(Y.location,ie)}}}}x()}function b(){C();for(const I in n){const B=n[I];for(const H in B){const N=B[H];for(const k in N){const $=N[k];for(const q in $)h($[q].object),delete $[q];delete N[k]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;const B=n[I.id];for(const H in B){const N=B[H];for(const k in N){const $=N[k];for(const q in $)h($[q].object),delete $[q];delete N[k]}}delete n[I.id]}function A(I){for(const B in n){const H=n[B];for(const N in H){const k=H[N];if(k[I.id]===void 0)continue;const $=k[I.id];for(const q in $)h($[q].object),delete $[q];delete k[I.id]}}}function v(I){for(const B in n){const H=n[B],N=I.isInstancedMesh===!0?I.id:0,k=H[N];if(k!==void 0){for(const $ in k){const q=k[$];for(const re in q)h(q[re].object),delete q[re];delete k[$]}delete H[N],Object.keys(H).length===0&&delete n[B]}}}function C(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:A,initAttributes:M,enableAttribute:m,disableUnusedAttributes:x}}function a_(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function o_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const v=A===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==xn&&A!==Jn&&!v&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:S,maxSamples:b,samples:E}}function l_(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Ci,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||r;return r=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const x=s?0:n,T=x*4;let S=p.clippingState||null;l.value=S,S=h(g,u,T,f);for(let b=0;b!==T;++b)S[b]=t[b];p.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const M=d!==null?d.length:0;let m=null;if(M!==0){if(m=l.value,g!==!0||m===null){const p=f+M*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,S=f;T!==M;++T,S+=4)a.copy(d[T]).applyMatrix4(x,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}const Er=4,c_=6,h_=20,u_=256,Gr=new Na,Mh=new nt;let To=null,wo=0,Co=0,Ao=!1;const d_=new D,Bi=new D;class yh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=d_}=s;To=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(To,wo,Co),this._renderer.xr.enabled=Ao,e.scissorTest=!1,xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===Dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),To=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:An,format:zn,colorSpace:fs,depthBuffer:!1},r=bh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bh(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=f_(s)),this._blurMaterial=m_(s,e,t),this._ggxMaterial=p_(s,e,t)}return r}_compileMaterial(e){const t=new Dt(new Gt,e);this._renderer.compile(t,Gr)}_sceneToCubeUV(e,t,n,r,s){const l=new Nn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Mh),d.toneMapping=jn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Dt(new As,new ku({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,m=M.material;let p=!1;const x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,p=!0):(m.color.copy(Mh),p=!0);for(let T=0;T<6;T++){const S=T%3;S===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[T],s.y,s.z)):S===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[T]));const b=this._cubeSize;xr(r,S*b,T>2?b:0,b,b),d.setRenderTarget(r),p&&d.render(M,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Ji||e.mapping===Dr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eh());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;xr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Gr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,M=this._sizeLods[n],m=3*M*(n>g-Er?n-g+Er:0),p=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,xr(s,m,p,3*M,2*M),r.setRenderTarget(s),r.render(o,Gr),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,xr(e,m,p,3*M,2*M),r.setRenderTarget(e),r.render(o,Gr)}_blur(e,t,n,r){const s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,n,a),this._blurPass(s,e,n,n,a)}_blurPass(e,t,n,r,s){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-n;const h=this._sizeLods[r],d=3*h*(r>this._lodMax-Er?r-this._lodMax+Er:0),u=4*(this._cubeSize-h);xr(t,d,u,3*h,2*h),a.setRenderTarget(t),a.render(l,Gr)}}function f_(i){const e=[],t=[];let n=i;const r=i-Er+1+c_;for(let s=0;s<r;s++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),M=new Float32Array(f*u*d);for(let p=0;p<d;p++){const x=p%3*2/3-1,T=p>2?0:-1,S=[x,T,0,x+2/3,T,0,x+2/3,T+1,0,x,T,0,x+2/3,T+1,0,x,T+1,0];g.set(S,f*u*p);for(let b=0;b<u;b++){const E=h[b*2]*2-1,A=h[b*2+1]*2-1;p===0?Bi.set(1,A,E):p===1?Bi.set(-E,1,-A):p===2?Bi.set(-E,A,1):p===3?Bi.set(-1,A,-E):p===4?Bi.set(-E,-1,A):Bi.set(E,A,-1),Bi.toArray(M,(p*u+b)*f)}}const m=new Gt;m.setAttribute("position",new Zt(g,f)),m.setAttribute("outputDirection",new Zt(M,f)),t.push(new Dt(m,null)),n>Er&&n--}return{lodMeshes:t,sizeLods:e}}function bh(i,e,t){const n=new fn(i,e,t);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function p_(i,e,t){return new an({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:u_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function m_(i,e,t){return new an({name:"SphericalGaussianBlur",defines:{SAMPLES:h_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Eh(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Th(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Fa(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class id extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Vu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new As(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Qn});s.uniforms.tEquirect.value=t;const a=new Dt(r,s),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=qt),new vm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}function g_(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){const f=u.mapping;if(f===ua||f===Za)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const M=new id(g.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const f=u.mapping,g=f===ua||f===Za,M=f===Ji||f===Dr;if(g||M){let m=t.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new yh(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const x=u.image;return g&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new yh(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===ua?u.mapping=Ji:f===Za&&(u.mapping=Dr),u}function l(u){let f=0;const g=6;for(let M=0;M<g;M++)u[M]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function __(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Ar("WebGLRenderer: "+n+" extension not supported."),r}}}function v_(i,e,t,n){const r={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let M=0;if(g===void 0)return;if(f!==null){const x=f.array;M=f.version;for(let T=0,S=x.length;T<S;T+=3){const b=x[T+0],E=x[T+1],A=x[T+2];u.push(b,E,E,A,A,b)}}else{const x=g.array;M=g.version;for(let T=0,S=x.length/3-1;T<S;T+=3){const b=T+0,E=T+1,A=T+2;u.push(b,E,E,A,A,b)}}const m=new(g.count>=65535?Ou:Fu)(u,1);m.version=M;const p=s.get(d);p&&e.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function x_(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,s,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,s,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,f);let M=0;for(let m=0;m<f;m++)M+=u[m];t.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function M_(i,e,t){const n=new WeakMap,r=new Pt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let C=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let T=0;f===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let S=o.attributes.position.count*T,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const E=new Float32Array(S*b*4*d),A=new Uu(E,S,b,d);A.type=Jn,A.needsUpdate=!0;const v=T*4;for(let R=0;R<d;R++){const I=m[R],B=p[R],H=x[R],N=S*b*4*R;for(let k=0;k<I.count;k++){const $=k*v;f===!0&&(r.fromBufferAttribute(I,k),E[N+$+0]=r.x,E[N+$+1]=r.y,E[N+$+2]=r.z,E[N+$+3]=0),g===!0&&(r.fromBufferAttribute(B,k),E[N+$+4]=r.x,E[N+$+5]=r.y,E[N+$+6]=r.z,E[N+$+7]=0),M===!0&&(r.fromBufferAttribute(H,k),E[N+$+8]=r.x,E[N+$+9]=r.y,E[N+$+10]=r.z,E[N+$+11]=H.itemSize===4?r.w:1)}}u={count:d,texture:A,size:new ae(S,b)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function y_(i,e,t,n,r){let s=new WeakMap;function a(c){const h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const b_={[vu]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[Su]:"CINEON_TONE_MAPPING",[Mu]:"ACES_FILMIC_TONE_MAPPING",[bu]:"AGX_TONE_MAPPING",[Eu]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function E_(i,e,t,n,r,s){const a=new fn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new Gt;c.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new wt([0,2,0,0,2,0],2));const h=new lm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Dt(c,h),u=new Na(-1,1,1,-1,0,1);let f=null,g=null,M=!1,m,p=null,x=[],T=!1;this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),l!==null&&l.setSize(S,b);for(let E=0;E<x.length;E++){const A=x[E];A.setSize&&A.setSize(S,b)}},this.setEffects=function(S){x=S,T=x.length>0&&x[0].isRenderPass===!0;const b=a.width,E=a.height;x.length>0&&o===null&&(o=new fn(b,E,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new fn(b,E,{type:An,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<x.length;A++){const v=x[A];v.setSize&&v.setSize(b,E)}},this.begin=function(S,b){if(M||S.toneMapping===jn&&x.length===0)return!1;if(p=b,b!==null){const E=b.width,A=b.height;(a.width!==E||a.height!==A)&&this.setSize(E,A)}return T===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=jn,!0},this.hasRenderPass=function(){return T},this.end=function(S,b){S.toneMapping=m,M=!0;let E=a,A=o;for(let v=0;v<x.length;v++){const C=x[v];C.enabled!==!1&&(C.render(S,A,E,b),C.needsSwap!==!1&&(E=A,A=A===o?l:o))}if(f!==S.outputColorSpace||g!==S.toneMapping){f=S.outputColorSpace,g=S.toneMapping,h.defines={},at.getTransfer(f)===St&&(h.defines.SRGB_TRANSFER="");const v=b_[g];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(p),S.render(d,u),p=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const rd=new Yt,Al=new _s(1,1),sd=new Uu,ad=new hp,od=new Vu,wh=[],Ch=[],Ah=new Float32Array(16),Rh=new Float32Array(9),Ph=new Float32Array(4);function Or(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=wh[r];if(s===void 0&&(s=new Float32Array(r),wh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oa(i,e){let t=Ch[e];t===void 0&&(t=new Int32Array(e),Ch[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function T_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function w_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function C_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function A_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function R_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),Ht(t,n)}}function P_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),Ht(t,n)}}function L_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Ah.set(n),i.uniformMatrix4fv(this.addr,!1,Ah),Ht(t,n)}}function D_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function I_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function U_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function N_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function F_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function O_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function B_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function k_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function z_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Al.compareFunction=t.isReversedDepthBuffer()?Wl:Gl,s=Al):s=rd,t.setTexture2D(e||s,r)}function V_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ad,r)}function H_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||od,r)}function G_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||sd,r)}function W_(i){switch(i){case 5126:return T_;case 35664:return w_;case 35665:return C_;case 35666:return A_;case 35674:return R_;case 35675:return P_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return I_;case 35668:case 35672:return U_;case 35669:case 35673:return N_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}function X_(i,e){i.uniform1fv(this.addr,e)}function q_(i,e){const t=Or(e,this.size,2);i.uniform2fv(this.addr,t)}function Y_(i,e){const t=Or(e,this.size,3);i.uniform3fv(this.addr,t)}function $_(i,e){const t=Or(e,this.size,4);i.uniform4fv(this.addr,t)}function Z_(i,e){const t=Or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J_(i,e){const t=Or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function K_(i,e){const t=Or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q_(i,e){i.uniform1iv(this.addr,e)}function j_(i,e){i.uniform2iv(this.addr,e)}function ev(i,e){i.uniform3iv(this.addr,e)}function tv(i,e){i.uniform4iv(this.addr,e)}function nv(i,e){i.uniform1uiv(this.addr,e)}function iv(i,e){i.uniform2uiv(this.addr,e)}function rv(i,e){i.uniform3uiv(this.addr,e)}function sv(i,e){i.uniform4uiv(this.addr,e)}function av(i,e,t){const n=this.cache,r=e.length,s=Oa(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Al:a=rd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function ov(i,e,t){const n=this.cache,r=e.length,s=Oa(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ad,s[a])}function lv(i,e,t){const n=this.cache,r=e.length,s=Oa(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||od,s[a])}function cv(i,e,t){const n=this.cache,r=e.length,s=Oa(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||sd,s[a])}function hv(i){switch(i){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return $_;case 35674:return Z_;case 35675:return J_;case 35676:return K_;case 5124:case 35670:return Q_;case 35667:case 35671:return j_;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return nv;case 36294:return iv;case 36295:return rv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}class uv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W_(t.type)}}class dv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hv(t.type)}}class fv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function Lh(i,e){i.seq.push(e),i.map[e.id]=e}function pv(i,e,t){const n=i.name,r=n.length;for(Ro.lastIndex=0;;){const s=Ro.exec(n),a=Ro.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Lh(t,c===void 0?new uv(o,i,e):new dv(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new fv(o),Lh(t,d)),t=d}}}class _a{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);pv(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Dh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const mv=37297;let gv=0;function _v(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ih=new Ze;function vv(i){at._getMatrix(Ih,at.workingColorSpace,i);const e=`mat3( ${Ih.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Ea:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Uh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+_v(i.getShaderSource(e),o)}else return s}function xv(i,e){const t=vv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Sv={[vu]:"Linear",[xu]:"Reinhard",[Su]:"Cineon",[Mu]:"ACESFilmic",[bu]:"AgX",[Eu]:"Neutral",[yu]:"Custom"};function Mv(i,e){const t=Sv[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sa=new D;function yv(){at.getLuminanceCoefficients(sa);const i=sa.x.toFixed(4),e=sa.y.toFixed(4),t=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function Ev(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Kr(i){return i!==""}function Nh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(i){return i.replace(wv,Av)}const Cv=new Map;function Av(i,e){let t=et[e];if(t===void 0){const n=Cv.get(e);if(n!==void 0)t=et[n],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Rl(t)}const Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oh(i){return i.replace(Rv,Pv)}function Pv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Lv={[ha]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function Dv(i){return Lv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Iv={[Ji]:"ENVMAP_TYPE_CUBE",[Dr]:"ENVMAP_TYPE_CUBE",[Ua]:"ENVMAP_TYPE_CUBE_UV"};function Uv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Iv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Nv={[Dr]:"ENVMAP_MODE_REFRACTION"};function Fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Nv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ov={[_u]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Cf]:"ENVMAP_BLENDING_ADD"};function Bv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[i.combine]||"ENVMAP_BLENDING_NONE"}function kv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zv(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Dv(t),c=Uv(t),h=Fv(t),d=Bv(t),u=kv(t),f=bv(t),g=Ev(s),M=r.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Kr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Kr).join(`
`),p.length>0&&(p+=`
`)):(m=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),p=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?et.tonemapping_pars_fragment:"",t.toneMapping!==jn?Mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,xv("linearToOutputTexel",t.outputColorSpace),yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),a=Rl(a),a=Nh(a,t),a=Fh(a,t),o=Rl(o),o=Nh(o,t),o=Fh(o,t),a=Oh(a),o=Oh(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=x+m+a,S=x+p+o,b=Dh(r,r.VERTEX_SHADER,T),E=Dh(r,r.FRAGMENT_SHADER,S);r.attachShader(M,b),r.attachShader(M,E),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function A(I){if(i.debug.checkShaderErrors){const B=r.getProgramInfoLog(M)||"",H=r.getShaderInfoLog(b)||"",N=r.getShaderInfoLog(E)||"",k=B.trim(),$=H.trim(),q=N.trim();let re=!0,Y=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,b,E);else{const j=Uh(r,b,"vertex"),ie=Uh(r,E,"fragment");ct("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+j+`
`+ie)}else k!==""?Ye("WebGLProgram: Program Info Log:",k):($===""||q==="")&&(Y=!1);Y&&(I.diagnostics={runnable:re,programLog:k,vertexShader:{log:$,prefix:m},fragmentShader:{log:q,prefix:p}})}r.deleteShader(b),r.deleteShader(E),v=new _a(r,M),C=Tv(r,M)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(M,mv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gv++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=b,this.fragmentShader=E,this}let Vv=0;class Hv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Gv(e),t.set(e,n)),n}}class Gv{constructor(e){this.id=Vv++,this.code=e,this.usedTimes=0}}function Wv(i){return i===Ki||i===ya||i===ba}function Xv(i,e,t,n,r,s){const a=new $l,o=new Hv,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function M(v,C,R,I,B,H){const N=I.fog,k=B.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,re=e.get(v.envMap||$,q),Y=re&&re.mapping===Ua?re.image.height:null,j=f[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const ie=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ie=ie!==void 0?ie.length:0;let Ae=0;k.morphAttributes.position!==void 0&&(Ae=1),k.morphAttributes.normal!==void 0&&(Ae=2),k.morphAttributes.color!==void 0&&(Ae=3);let dt,it,ht,K;if(j){const Et=Yn[j];dt=Et.vertexShader,it=Et.fragmentShader}else{dt=v.vertexShader,it=v.fragmentShader;const Et=o.getVertexShaderStage(v),mt=o.getFragmentShaderStage(v);o.update(v,Et,mt),ht=Et.id,K=mt.id}const te=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),He=B.isInstancedMesh===!0,Te=B.isBatchedMesh===!0,Xe=!!v.map,xt=!!v.matcap,ne=!!re,oe=!!v.aoMap,le=!!v.lightMap,ce=!!v.bumpMap&&v.wireframe===!1,de=!!v.normalMap,ze=!!v.displacementMap,Be=!!v.emissiveMap,qe=!!v.metalnessMap,$e=!!v.roughnessMap,P=v.anisotropy>0,pt=v.clearcoat>0,rt=v.dispersion>0,w=v.retroreflectivity>0,_=v.iridescence>0,F=v.sheen>0,G=v.transmission>0,Z=P&&!!v.anisotropyMap,he=pt&&!!v.clearcoatMap,ue=pt&&!!v.clearcoatNormalMap,J=pt&&!!v.clearcoatRoughnessMap,ee=_&&!!v.iridescenceMap,fe=_&&!!v.iridescenceThicknessMap,Ue=F&&!!v.sheenColorMap,xe=F&&!!v.sheenRoughnessMap,pe=!!v.specularMap,Ne=!!v.specularColorMap,Ve=!!v.specularIntensityMap,Ke=G&&!!v.transmissionMap,U=G&&!!v.thicknessMap,me=!!v.gradientMap,Q=!!v.alphaMap,ge=v.alphaTest>0,Ee=!!v.alphaHash,se=!!v.extensions;let Oe=jn;v.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Oe=i.toneMapping);const Le={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:dt,fragmentShader:it,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:K,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Te,batchingColor:Te&&B._colorsTexture!==null,instancing:He,instancingColor:He&&B.instanceColor!==null,instancingMorph:He&&B.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Xe,matcap:xt,envMap:ne,envMapMode:ne&&re.mapping,envMapCubeUVHeight:Y,aoMap:oe,lightMap:le,bumpMap:ce,normalMap:de,displacementMap:ze,emissiveMap:Be,normalMapObjectSpace:de&&v.normalMapType===Pf,normalMapTangentSpace:de&&v.normalMapType===bl,packedNormalMap:de&&v.normalMapType===bl&&Wv(v.normalMap.format),metalnessMap:qe,roughnessMap:$e,anisotropy:P,anisotropyMap:Z,clearcoat:pt,clearcoatMap:he,clearcoatNormalMap:ue,clearcoatRoughnessMap:J,dispersion:rt,retroreflection:w,iridescence:_,iridescenceMap:ee,iridescenceThicknessMap:fe,sheen:F,sheenColorMap:Ue,sheenRoughnessMap:xe,specularMap:pe,specularColorMap:Ne,specularIntensityMap:Ve,transmission:G,transmissionMap:Ke,thicknessMap:U,gradientMap:me,opaque:v.transparent===!1&&v.blending===is&&v.alphaToCoverage===!1,alphaMap:Q,alphaTest:ge,alphaHash:Ee,combine:v.combine,mapUv:Xe&&g(v.map.channel),aoMapUv:oe&&g(v.aoMap.channel),lightMapUv:le&&g(v.lightMap.channel),bumpMapUv:ce&&g(v.bumpMap.channel),normalMapUv:de&&g(v.normalMap.channel),displacementMapUv:ze&&g(v.displacementMap.channel),emissiveMapUv:Be&&g(v.emissiveMap.channel),metalnessMapUv:qe&&g(v.metalnessMap.channel),roughnessMapUv:$e&&g(v.roughnessMap.channel),anisotropyMapUv:Z&&g(v.anisotropyMap.channel),clearcoatMapUv:he&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:xe&&g(v.sheenRoughnessMap.channel),specularMapUv:pe&&g(v.specularMap.channel),specularColorMapUv:Ne&&g(v.specularColorMap.channel),specularIntensityMapUv:Ve&&g(v.specularIntensityMap.channel),transmissionMapUv:Ke&&g(v.transmissionMap.channel),thicknessMapUv:U&&g(v.thicknessMap.channel),alphaMapUv:Q&&g(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(de||P),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(Xe||Q),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&de===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Ae,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Xe&&v.map.isVideoTexture===!0&&at.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&at.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Zn,flipSided:v.side===dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:se&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&v.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function m(v){const C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)C.push(R),C.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(C,v),x(C,v),C.push(i.outputColorSpace)),C.push(v.customProgramCacheKey),C.join()}function p(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapCubeUVHeight),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.morphAttributeCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbes),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function x(v,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function T(v){const C=f[v.type];let R;if(C){const I=Yn[C];R=sm.clone(I.uniforms)}else R=v.uniforms;return R}function S(v,C){let R=h.get(C);return R!==void 0?++R.usedTimes:(R=new zv(i,C,v,r),c.push(R),h.set(C,R)),R}function b(v){if(--v.usedTimes===0){const C=c.indexOf(v);c[C]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function A(){o.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:T,acquireProgram:S,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:A}}function qv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Yv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zh(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,M,m,p){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:p},i[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=g,x.materialVariant=a(u),x.groupOrder=M,x.renderOrder=u.renderOrder,x.z=m,x.group=p),e++,x}function l(u,f,g,M,m,p,x){x.reversedDepth===!0&&(m=-m);const T=o(u,f,g,M,m,p);g.transmission>0?n.push(T):g.transparent===!0?r.push(T):t.push(T)}function c(u,f,g,M,m,p){const x=o(u,f,g,M,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?r.unshift(x):t.unshift(x)}function h(u,f){t.length>1&&t.sort(u||Yv),n.length>1&&n.sort(f||kh),r.length>1&&r.sort(f||kh)}function d(){for(let u=e,f=i.length;u<f;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function $v(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new zh,i.set(n,[a])):r>=s.length?(a=new zh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Zv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new nt};break;case"SpotLight":t={position:new D,direction:new D,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Jv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Kv=0;function Qv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jv(i){const e=new Zv,t=Jv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const r=new D,s=new Lt,a=new Lt;function o(c){let h=0,d=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,g=0,M=0,m=0,p=0,x=0,T=0,S=0,b=0,E=0,A=0,v=0,C=0,R=0;c.sort(Qv);for(let B=0,H=c.length;B<H;B++){const N=c[B],k=N.color,$=N.intensity,q=N.distance;let re=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ki?re=N.shadow.map.texture:re=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*$,d+=k.g*$,u+=k.b*$;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(N.sh.coefficients[Y],$);R++}else if(N.isSunLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const j=N.shadow,ie=t.get(N);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=ie,n.sunShadowMap[g]=re;const Ie=j.getViewportCount();for(let Ae=0;Ae<Ie;Ae++)n.sunShadowMatrix[M+Ae]=j.getMatrix(Ae),n.sunShadowCascade[M+Ae]=j._cascadeData[Ae];M+=Ie,g++}n.sun[f]=Y,f++}else if(N.isDirectionalLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const j=N.shadow,ie=t.get(N);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=N.shadow.matrix,b++}n.directional[m]=Y,m++}else if(N.isSpotLight){const Y=e.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(k).multiplyScalar($),Y.distance=q,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[x]=Y;const j=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,j.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[x]=j.matrix,N.castShadow){const ie=t.get(N);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,n.spotShadow[x]=ie,n.spotShadowMap[x]=re,A++}x++}else if(N.isRectAreaLight){const Y=e.get(N);Y.color.copy(k).multiplyScalar($),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=Y,T++}else if(N.isPointLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){const j=N.shadow,ie=t.get(N);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,n.pointShadow[p]=ie,n.pointShadowMap[p]=re,n.pointShadowMatrix[p]=N.shadow.matrix,E++}n.point[p]=Y,p++}else if(N.isHemisphereLight){const Y=e.get(N);Y.skyColor.copy(N.color).multiplyScalar($),Y.groundColor.copy(N.groundColor).multiplyScalar($),n.hemi[S]=Y,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==T||I.hemiLength!==S||I.numSunShadows!==g||I.numDirectionalShadows!==b||I.numPointShadows!==E||I.numSpotShadows!==A||I.numSpotMaps!==v||I.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=T,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=x,I.rectAreaLength=T,I.hemiLength=S,I.numSunShadows=g,I.numDirectionalShadows=b,I.numPointShadows=E,I.numSpotShadows=A,I.numSpotMaps=v,I.numLightProbes=R,n.version=Kv++)}function l(c,h){let d=0,u=0,f=0,g=0,M=0,m=0;const p=h.matrixWorldInverse;for(let x=0,T=c.length;x<T;x++){const S=c[x];if(S.isSunLight){const b=n.sun[d];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),d++}else if(S.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),u++}else if(S.isSpotLight){const b=n.spot[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),g++}else if(S.isRectAreaLight){const b=n.rectArea[M];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),a.identity(),s.copy(S.matrixWorld),s.premultiply(p),a.extractRotation(s),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Vh(i){const e=new jv(i),t=[],n=[],r=[];function s(u){d.camera=u,t.length=0,n.length=0,r.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){r.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function ex(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Vh(i),e.set(r,[o])):s>=a.length?(o=new Vh(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
}`,ix=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],rx=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Hh=new Lt,Wr=new D,Po=new D;function sx(i,e,t){let n=new Jl;const r=new ae,s=new ae,a=new Pt,o=new cm,l=new hm,c={},h=t.maxTextureSize,d={[Zi]:dn,[dn]:Zi,[Zn]:Zn},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:tx,fragmentShader:nx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Gt;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Dt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let p=this.type;this.render=function(E,A,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===pu&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);const C=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Qn),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const H=p!==this.type;H&&A.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=E.length;N<k;N++){const $=E[N],q=$.shadow;if(q===void 0){Ye("WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const re=q.getFrameExtents();r.multiply(re),s.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/re.x),r.x=s.x*re.x,q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/re.y),r.y=s.y*re.y,q.mapSize.y=s.y));const Y=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||H===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Zr){if($.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new fn(r.x,r.y,{format:Ki,type:An,minFilter:qt,magFilter:qt,generateMipmaps:!1}),q.map.texture.name=$.name+".shadowMap",q.map.depthTexture=new _s(r.x,r.y,Jn),q.map.depthTexture.name=$.name+".shadowMapDepth",q.map.depthTexture.format=pi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=zt,q.map.depthTexture.magFilter=zt}else $.isPointLight?(q.map=new id(r.x),q.map.depthTexture=new wp(r.x,ei)):(q.map=new fn(r.x,r.y),q.map.depthTexture=new _s(r.x,r.y,ei)),q.map.depthTexture.name=$.name+".shadowMap",q.map.depthTexture.format=pi,this.type===ha?(q.map.depthTexture.compareFunction=Y?Wl:Gl,q.map.depthTexture.minFilter=qt,q.map.depthTexture.magFilter=qt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=zt,q.map.depthTexture.magFilter=zt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);const j=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();$.isPointLight!==!0&&q.updateMatrices($,v);for(let ie=0;ie<j;ie++){const Ie=q.getCamera(ie);if($.isPointLight){const Ae=q.camera,dt=q.matrix,it=$.distance||Ae.far;it!==Ae.far&&(Ae.far=it,Ae.updateProjectionMatrix()),Wr.setFromMatrixPosition($.matrixWorld),Ae.position.copy(Wr),Po.copy(Ae.position),Po.add(ix[ie]),Ae.up.copy(rx[ie]),Ae.lookAt(Po),Ae.updateMatrixWorld(),dt.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Hh.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Hh,Ae.coordinateSystem,Ae.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(q.map),i.clear());const Ae=q.getViewport(ie);a.set(s.x*Ae.x,s.y*Ae.y,s.x*Ae.z,s.y*Ae.w),B.viewport(a)}n=q.getFrustum(ie),S(A,v,Ie,$,this.type)}q.isPointLightShadow!==!0&&this.type===Zr&&x(q,v),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,I)};function x(E,A){const v=e.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new fn(r.x,r.y,{format:Ki,type:An}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,v,u,M,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,v,f,M,null)}function T(E,A,v,C){let R=null;const I=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)R=I;else if(R=v.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const B=R.uuid,H=A.uuid;let N=c[B];N===void 0&&(N={},c[B]=N);let k=N[H];k===void 0&&(k=R.clone(),N[H]=k,A.addEventListener("dispose",b)),R=k}if(R.visible=A.visible,R.wireframe=A.wireframe,C===Zr?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:d[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const B=i.properties.get(R);B.light=v}return R}function S(E,A,v,C,R){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===Zr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);const H=e.update(E),N=E.material;if(Array.isArray(N)){const k=H.groups;for(let $=0,q=k.length;$<q;$++){const re=k[$],Y=N[re.materialIndex];if(Y&&Y.visible){const j=T(E,Y,C,R);E.onBeforeShadow(i,E,A,v,H,j,re),i.renderBufferDirect(v,null,H,j,E,re),E.onAfterShadow(i,E,A,v,H,j,re)}}}else if(N.visible){const k=T(E,N,C,R);E.onBeforeShadow(i,E,A,v,H,k,null),i.renderBufferDirect(v,null,H,k,E,null),E.onAfterShadow(i,E,A,v,H,k,null)}}const B=E.children;for(let H=0,N=B.length;H<N;H++)S(B[H],A,v,C,R)}function b(E){E.target.removeEventListener("dispose",b);for(const v in c){const C=c[v],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function ax(i,e){function t(){let U=!1;const me=new Pt;let Q=null;const ge=new Pt(0,0,0,0);return{setMask:function(Ee){Q!==Ee&&!U&&(i.colorMask(Ee,Ee,Ee,Ee),Q=Ee)},setLocked:function(Ee){U=Ee},setClear:function(Ee,se,Oe,Le,Et){Et===!0&&(Ee*=Le,se*=Le,Oe*=Le),me.set(Ee,se,Oe,Le),ge.equals(me)===!1&&(i.clearColor(Ee,se,Oe,Le),ge.copy(me))},reset:function(){U=!1,Q=null,ge.set(-1,0,0,0)}}}function n(){let U=!1,me=!1,Q=null,ge=null,Ee=null;return{setReversed:function(se){if(me!==se){const Oe=e.get("EXT_clip_control");se?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),me=se;const Le=Ee;Ee=null,this.setClear(Le)}},getReversed:function(){return me},setTest:function(se){se?te(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(se){Q!==se&&!U&&(i.depthMask(se),Q=se)},setFunc:function(se){if(me&&(se=Hf[se]),ge!==se){switch(se){case ko:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case Go:i.depthFunc(i.GEQUAL);break;case Wo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=se}},setLocked:function(se){U=se},setClear:function(se){Ee!==se&&(Ee=se,me&&(se=1-se),i.clearDepth(se))},reset:function(){U=!1,Q=null,ge=null,Ee=null,me=!1}}}function r(){let U=!1,me=null,Q=null,ge=null,Ee=null,se=null,Oe=null,Le=null,Et=null;return{setTest:function(mt){U||(mt?te(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(mt){me!==mt&&!U&&(i.stencilMask(mt),me=mt)},setFunc:function(mt,Rn,Hn){(Q!==mt||ge!==Rn||Ee!==Hn)&&(i.stencilFunc(mt,Rn,Hn),Q=mt,ge=Rn,Ee=Hn)},setOp:function(mt,Rn,Hn){(se!==mt||Oe!==Rn||Le!==Hn)&&(i.stencilOp(mt,Rn,Hn),se=mt,Oe=Rn,Le=Hn)},setLocked:function(mt){U=mt},setClear:function(mt){Et!==mt&&(i.clearStencil(mt),Et=mt)},reset:function(){U=!1,me=null,Q=null,ge=null,Ee=null,se=null,Oe=null,Le=null,Et=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},d={},u={},f=new WeakMap,g=[],M=null,m=!1,p=null,x=null,T=null,S=null,b=null,E=null,A=null,v=new nt(0,0,0),C=0,R=!1,I=null,B=null,H=null,N=null,k=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,re=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=re>=2);let j=null,ie={};const Ie=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),dt=new Pt().fromArray(Ie),it=new Pt().fromArray(Ae);function ht(U,me,Q,ge){const Ee=new Uint8Array(4),se=i.createTexture();i.bindTexture(U,se),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Q;Oe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(me+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return se}const K={};K[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(hs),ce(!1),de(Fc),te(i.CULL_FACE),oe(Qn);function te(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Me(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function He(U,me){return u[U]!==me?(i.bindFramebuffer(U,me),u[U]=me,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Te(U,me){let Q=g,ge=!1;if(U){Q=f.get(me),Q===void 0&&(Q=[],f.set(me,Q));const Ee=U.textures;if(Q.length!==Ee.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Oe=Ee.length;se<Oe;se++)Q[se]=i.COLOR_ATTACHMENT0+se;Q.length=Ee.length,ge=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ge=!0);ge&&i.drawBuffers(Q)}function Xe(U){return M!==U?(i.useProgram(U),M=U,!0):!1}const xt={[Mr]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};xt[uf]=i.MIN,xt[df]=i.MAX;const ne={[ff]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[mu]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[xf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[gu]:i.ONE_MINUS_SRC_ALPHA,[Sf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(U,me,Q,ge,Ee,se,Oe,Le,Et,mt){if(U===Qn){m===!0&&(Me(i.BLEND),m=!1);return}if(m===!1&&(te(i.BLEND),m=!0),U!==lf){if(U!==p||mt!==R){if((x!==Mr||b!==Mr)&&(i.blendEquation(i.FUNC_ADD),x=Mr,b=Mr),mt)switch(U){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oc:i.blendFunc(i.ONE,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",U);break}else switch(U){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bc:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",U);break}T=null,S=null,E=null,A=null,v.set(0,0,0),C=0,p=U,R=mt}return}Ee=Ee||me,se=se||Q,Oe=Oe||ge,(me!==x||Ee!==b)&&(i.blendEquationSeparate(xt[me],xt[Ee]),x=me,b=Ee),(Q!==T||ge!==S||se!==E||Oe!==A)&&(i.blendFuncSeparate(ne[Q],ne[ge],ne[se],ne[Oe]),T=Q,S=ge,E=se,A=Oe),(Le.equals(v)===!1||Et!==C)&&(i.blendColor(Le.r,Le.g,Le.b,Et),v.copy(Le),C=Et),p=U,R=!1}function le(U,me){U.side===Zn?Me(i.CULL_FACE):te(i.CULL_FACE);let Q=U.side===dn;me&&(Q=!Q),ce(Q),U.blending===is&&U.transparent===!1?oe(Qn):oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const ge=U.stencilWrite;o.setTest(ge),ge&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function de(U){U!==af?(te(i.CULL_FACE),U!==B&&(U===Fc?i.cullFace(i.BACK):U===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),B=U}function ze(U){U!==H&&(q&&i.lineWidth(U),H=U)}function Be(U,me,Q){U?(te(i.POLYGON_OFFSET_FILL),(N!==me||k!==Q)&&(N=me,k=Q,a.getReversed()&&(me=-me),i.polygonOffset(me,Q))):Me(i.POLYGON_OFFSET_FILL)}function qe(U){U?te(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function $e(U){U===void 0&&(U=i.TEXTURE0+$-1),j!==U&&(i.activeTexture(U),j=U)}function P(U,me,Q){Q===void 0&&(j===null?Q=i.TEXTURE0+$-1:Q=j);let ge=ie[Q];ge===void 0&&(ge={type:void 0,texture:void 0},ie[Q]=ge),(ge.type!==U||ge.texture!==me)&&(j!==Q&&(i.activeTexture(Q),j=Q),i.bindTexture(U,me||K[U]),ge.type=U,ge.texture=me)}function pt(){const U=ie[j];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(U){ct("WebGLState:",U)}}function w(){try{i.compressedTexImage3D(...arguments)}catch(U){ct("WebGLState:",U)}}function _(){try{i.texSubImage2D(...arguments)}catch(U){ct("WebGLState:",U)}}function F(){try{i.texSubImage3D(...arguments)}catch(U){ct("WebGLState:",U)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ct("WebGLState:",U)}}function Z(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ct("WebGLState:",U)}}function he(){try{i.texStorage2D(...arguments)}catch(U){ct("WebGLState:",U)}}function ue(){try{i.texStorage3D(...arguments)}catch(U){ct("WebGLState:",U)}}function J(){try{i.texImage2D(...arguments)}catch(U){ct("WebGLState:",U)}}function ee(){try{i.texImage3D(...arguments)}catch(U){ct("WebGLState:",U)}}function fe(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function Ue(U,me){d[U]!==me&&(i.pixelStorei(U,me),d[U]=me)}function xe(U){dt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),dt.copy(U))}function pe(U){it.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),it.copy(U))}function Ne(U,me){let Q=c.get(me);Q===void 0&&(Q=new WeakMap,c.set(me,Q));let ge=Q.get(U);ge===void 0&&(ge=i.getUniformBlockIndex(me,U.name),Q.set(U,ge))}function Ve(U,me){const ge=c.get(me).get(U);l.get(me)!==ge&&(i.uniformBlockBinding(me,ge,U.__bindingPointIndex),l.set(me,ge))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ie={},u={},f=new WeakMap,g=[],M=null,m=!1,p=null,x=null,T=null,S=null,b=null,E=null,A=null,v=new nt(0,0,0),C=0,R=!1,I=null,B=null,H=null,N=null,k=null,dt.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:te,disable:Me,bindFramebuffer:He,drawBuffers:Te,useProgram:Xe,setBlending:oe,setMaterial:le,setFlipSided:ce,setCullFace:de,setLineWidth:ze,setPolygonOffset:Be,setScissorTest:qe,activeTexture:$e,bindTexture:P,unbindTexture:pt,compressedTexImage2D:rt,compressedTexImage3D:w,texImage2D:J,texImage3D:ee,pixelStorei:Ue,getParameter:fe,updateUBOMapping:Ne,uniformBlockBinding:Ve,texStorage2D:he,texStorage3D:ue,texSubImage2D:_,texSubImage3D:F,compressedTexSubImage2D:G,compressedTexSubImage3D:Z,scissor:xe,viewport:pe,reset:Ke}}function ox(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,d=new Set;let u;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(w,_){return g?new OffscreenCanvas(w,_):ms("canvas")}function m(w,_,F){let G=1;const Z=rt(w);if((Z.width>F||Z.height>F)&&(G=F/Math.max(Z.width,Z.height)),G<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const he=Math.floor(G*Z.width),ue=Math.floor(G*Z.height);u===void 0&&(u=M(he,ue));const J=_?M(he,ue):u;return J.width=he,J.height=ue,J.getContext("2d").drawImage(w,0,0,he,ue),Ye("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+he+"x"+ue+")."),J}else return"data"in w&&Ye("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function p(w){return w.generateMipmaps}function x(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,_,F,G,Z,he=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ue;G&&(ue=e.get("EXT_texture_norm16"),ue||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=_;if(_===i.RED&&(F===i.FLOAT&&(J=i.R32F),F===i.HALF_FLOAT&&(J=i.R16F),F===i.UNSIGNED_BYTE&&(J=i.R8),F===i.UNSIGNED_SHORT&&ue&&(J=ue.R16_EXT),F===i.SHORT&&ue&&(J=ue.R16_SNORM_EXT)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.R8UI),F===i.UNSIGNED_SHORT&&(J=i.R16UI),F===i.UNSIGNED_INT&&(J=i.R32UI),F===i.BYTE&&(J=i.R8I),F===i.SHORT&&(J=i.R16I),F===i.INT&&(J=i.R32I)),_===i.RG&&(F===i.FLOAT&&(J=i.RG32F),F===i.HALF_FLOAT&&(J=i.RG16F),F===i.UNSIGNED_BYTE&&(J=i.RG8),F===i.UNSIGNED_SHORT&&ue&&(J=ue.RG16_EXT),F===i.SHORT&&ue&&(J=ue.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RG8UI),F===i.UNSIGNED_SHORT&&(J=i.RG16UI),F===i.UNSIGNED_INT&&(J=i.RG32UI),F===i.BYTE&&(J=i.RG8I),F===i.SHORT&&(J=i.RG16I),F===i.INT&&(J=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGB8UI),F===i.UNSIGNED_SHORT&&(J=i.RGB16UI),F===i.UNSIGNED_INT&&(J=i.RGB32UI),F===i.BYTE&&(J=i.RGB8I),F===i.SHORT&&(J=i.RGB16I),F===i.INT&&(J=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),F===i.UNSIGNED_INT&&(J=i.RGBA32UI),F===i.BYTE&&(J=i.RGBA8I),F===i.SHORT&&(J=i.RGBA16I),F===i.INT&&(J=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_SHORT&&ue&&(J=ue.RGB16_EXT),F===i.SHORT&&ue&&(J=ue.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),_===i.RGBA){const ee=he?Ea:at.getTransfer(Z);F===i.FLOAT&&(J=i.RGBA32F),F===i.HALF_FLOAT&&(J=i.RGBA16F),F===i.UNSIGNED_BYTE&&(J=ee===St?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ue&&(J=ue.RGBA16_EXT),F===i.SHORT&&ue&&(J=ue.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function b(w,_){let F;return w?_===null||_===ei||_===ds?F=i.DEPTH24_STENCIL8:_===Jn?F=i.DEPTH32F_STENCIL8:_===us&&(F=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ei||_===ds?F=i.DEPTH_COMPONENT24:_===Jn?F=i.DEPTH_COMPONENT32F:_===us&&(F=i.DEPTH_COMPONENT16),F}function E(w,_){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==zt&&w.minFilter!==qt?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function A(w){const _=w.target;_.removeEventListener("dispose",A),C(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&d.delete(_)}function v(w){const _=w.target;_.removeEventListener("dispose",v),I(_)}function C(w){const _=n.get(w);if(_.__webglInit===void 0)return;const F=w.source,G=f.get(F);if(G){const Z=G[_.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&R(w),Object.keys(G).length===0&&f.delete(F)}n.remove(w)}function R(w){const _=n.get(w);i.deleteTexture(_.__webglTexture);const F=w.source,G=f.get(F);delete G[_.__cacheKey],a.memory.textures--}function I(w){const _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(_.__webglFramebuffer[G]))for(let Z=0;Z<_.__webglFramebuffer[G].length;Z++)i.deleteFramebuffer(_.__webglFramebuffer[G][Z]);else i.deleteFramebuffer(_.__webglFramebuffer[G]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[G])}else{if(Array.isArray(_.__webglFramebuffer))for(let G=0;G<_.__webglFramebuffer.length;G++)i.deleteFramebuffer(_.__webglFramebuffer[G]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let G=0;G<_.__webglColorRenderbuffer.length;G++)_.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[G]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const F=w.textures;for(let G=0,Z=F.length;G<Z;G++){const he=n.get(F[G]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(F[G])}n.remove(w)}let B=0;function H(){B=0}function N(){return B}function k(w){B=w}function $(){const w=B;return w>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,w}function q(w){const _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function re(w,_){const F=n.get(w);if(w.isVideoTexture&&P(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){const G=w.image;if(G===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(F,w,_);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function Y(w,_){const F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){Me(F,w,_);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function j(w,_){const F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){Me(F,w,_);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function ie(w,_){const F=n.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&F.__version!==w.version){He(F,w,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}const Ie={[qo]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},Ae={[zt]:i.NEAREST,[Af]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},dt={[Df]:i.NEVER,[Of]:i.ALWAYS,[If]:i.LESS,[Gl]:i.LEQUAL,[Uf]:i.EQUAL,[Wl]:i.GEQUAL,[Nf]:i.GREATER,[Ff]:i.NOTEQUAL};function it(w,_){if(_.type===Jn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===qt||_.magFilter===Ja||_.magFilter===Fs||_.magFilter===Vi||_.minFilter===qt||_.minFilter===Ja||_.minFilter===Fs||_.minFilter===Vi)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Ie[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ie[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ie[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Ae[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Ae[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,dt[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===zt||_.minFilter!==Fs&&_.minFilter!==Vi||_.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ht(w,_){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",A));const G=_.source;let Z=f.get(G);Z===void 0&&(Z={},f.set(G,Z));const he=q(_);if(he!==w.__cacheKey){Z[he]===void 0&&(Z[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Z[he].usedTimes++;const ue=Z[w.__cacheKey];ue!==void 0&&(Z[w.__cacheKey].usedTimes--,ue.usedTimes===0&&R(_)),w.__cacheKey=he,w.__webglTexture=Z[he].texture}return F}function K(w,_,F){return Math.floor(Math.floor(w/F)/_)}function te(w,_,F,G){const he=w.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,G,_.data);else{he.sort((Ue,xe)=>Ue.start-xe.start);let ue=0;for(let Ue=1;Ue<he.length;Ue++){const xe=he[ue],pe=he[Ue],Ne=xe.start+xe.count,Ve=K(pe.start,_.width,4),Ke=K(xe.start,_.width,4);pe.start<=Ne+1&&Ve===Ke&&K(pe.start+pe.count-1,_.width,4)===Ve?xe.count=Math.max(xe.count,pe.start+pe.count-xe.start):(++ue,he[ue]=pe)}he.length=ue+1;const J=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Ue=0,xe=he.length;Ue<xe;Ue++){const pe=he[Ue],Ne=Math.floor(pe.start/4),Ve=Math.ceil(pe.count/4),Ke=Ne%_.width,U=Math.floor(Ne/_.width),me=Ve,Q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Ke,U,me,Q,F,G,_.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function Me(w,_,F){let G=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(G=i.TEXTURE_3D);const Z=ht(w,_),he=_.source;t.bindTexture(G,w.__webglTexture,i.TEXTURE0+F);const ue=n.get(he);if(he.version!==ue.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const Q=at.getPrimaries(at.workingColorSpace),ge=_.colorSpace===li?null:at.getPrimaries(_.colorSpace),Ee=_.colorSpace===li||Q===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ee=m(_.image,!1,r.maxTextureSize);ee=pt(_,ee);const fe=s.convert(_.format,_.colorSpace),Ue=s.convert(_.type);let xe=S(_.internalFormat,fe,Ue,_.normalized,_.colorSpace,_.isVideoTexture);it(G,_);let pe;const Ne=_.mipmaps,Ve=_.isVideoTexture!==!0,Ke=ue.__version===void 0||Z===!0,U=he.dataReady,me=E(_,ee);if(_.isDepthTexture)xe=b(_.format===Hi,_.type),Ke&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,xe,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,xe,ee.width,ee.height,0,fe,Ue,null));else if(_.isDataTexture)if(Ne.length>0){Ve&&Ke&&t.texStorage2D(i.TEXTURE_2D,me,xe,Ne[0].width,Ne[0].height);for(let Q=0,ge=Ne.length;Q<ge;Q++)pe=Ne[Q],Ve?U&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,pe.width,pe.height,fe,Ue,pe.data):t.texImage2D(i.TEXTURE_2D,Q,xe,pe.width,pe.height,0,fe,Ue,pe.data);_.generateMipmaps=!1}else Ve?(Ke&&t.texStorage2D(i.TEXTURE_2D,me,xe,ee.width,ee.height),U&&te(_,ee,fe,Ue)):t.texImage2D(i.TEXTURE_2D,0,xe,ee.width,ee.height,0,fe,Ue,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ve&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,xe,Ne[0].width,Ne[0].height,ee.depth);for(let Q=0,ge=Ne.length;Q<ge;Q++)if(pe=Ne[Q],_.format!==zn)if(fe!==null)if(Ve){if(U)if(_.layerUpdates.size>0){const Ee=Sh(pe.width,pe.height,_.format,_.type);for(const se of _.layerUpdates){const Oe=pe.data.subarray(se*Ee/pe.data.BYTES_PER_ELEMENT,(se+1)*Ee/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,se,pe.width,pe.height,1,fe,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,pe.width,pe.height,ee.depth,fe,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,xe,pe.width,pe.height,ee.depth,0,pe.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,pe.width,pe.height,ee.depth,fe,Ue,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,xe,pe.width,pe.height,ee.depth,0,fe,Ue,pe.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Ve&&Ke&&t.texStorage2D(i.TEXTURE_2D,me,xe,Ne[0].width,Ne[0].height);for(let Q=0,ge=Ne.length;Q<ge;Q++)pe=Ne[Q],_.format!==zn?fe!==null?Ve?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,pe.width,pe.height,fe,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,xe,pe.width,pe.height,0,pe.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?U&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,pe.width,pe.height,fe,Ue,pe.data):t.texImage2D(i.TEXTURE_2D,Q,xe,pe.width,pe.height,0,fe,Ue,pe.data)}else if(_.isDataArrayTexture)if(Ve){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,xe,ee.width,ee.height,ee.depth),U)if(_.layerUpdates.size>0){const Q=Sh(ee.width,ee.height,_.format,_.type);for(const ge of _.layerUpdates){const Ee=ee.data.subarray(ge*Q/ee.data.BYTES_PER_ELEMENT,(ge+1)*Q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,ee.width,ee.height,1,fe,Ue,Ee)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ue,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,ee.width,ee.height,ee.depth,0,fe,Ue,ee.data);else if(_.isData3DTexture)Ve?(Ke&&t.texStorage3D(i.TEXTURE_3D,me,xe,ee.width,ee.height,ee.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ue,ee.data)):t.texImage3D(i.TEXTURE_3D,0,xe,ee.width,ee.height,ee.depth,0,fe,Ue,ee.data);else if(_.isFramebufferTexture){if(Ke)if(Ve)t.texStorage2D(i.TEXTURE_2D,me,xe,ee.width,ee.height);else{let Q=ee.width,ge=ee.height;for(let Ee=0;Ee<me;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,xe,Q,ge,0,fe,Ue,null),Q>>=1,ge>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){const Q=i.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),ee.parentNode!==Q){Q.appendChild(ee),d.add(_),Q.onpaint=ge=>{const Ee=ge.changedElements;for(const se of d)Ee.includes(se.image)&&(se.needsUpdate=!0)},Q.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{const Ee=i.RGBA,se=i.RGBA,Oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ee,se,Oe,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Ve&&Ke){const Q=rt(Ne[0]);t.texStorage2D(i.TEXTURE_2D,me,xe,Q.width,Q.height)}for(let Q=0,ge=Ne.length;Q<ge;Q++)pe=Ne[Q],Ve?U&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,fe,Ue,pe):t.texImage2D(i.TEXTURE_2D,Q,xe,fe,Ue,pe);_.generateMipmaps=!1}else if(Ve){if(Ke){const Q=rt(ee);t.texStorage2D(i.TEXTURE_2D,me,xe,Q.width,Q.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ue,ee)}else t.texImage2D(i.TEXTURE_2D,0,xe,fe,Ue,ee);p(_)&&x(G),ue.__version=he.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function He(w,_,F){if(_.image.length!==6)return;const G=ht(w,_),Z=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);const he=n.get(Z);if(Z.version!==he.__version||G===!0){t.activeTexture(i.TEXTURE0+F);const ue=at.getPrimaries(at.workingColorSpace),J=_.colorSpace===li?null:at.getPrimaries(_.colorSpace),ee=_.colorSpace===li||ue===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const fe=_.isCompressedTexture||_.image[0].isCompressedTexture,Ue=_.image[0]&&_.image[0].isDataTexture,xe=[];for(let se=0;se<6;se++)!fe&&!Ue?xe[se]=m(_.image[se],!0,r.maxCubemapSize):xe[se]=Ue?_.image[se].image:_.image[se],xe[se]=pt(_,xe[se]);const pe=xe[0],Ne=s.convert(_.format,_.colorSpace),Ve=s.convert(_.type),Ke=S(_.internalFormat,Ne,Ve,_.normalized,_.colorSpace),U=_.isVideoTexture!==!0,me=he.__version===void 0||G===!0,Q=Z.dataReady;let ge=E(_,pe);it(i.TEXTURE_CUBE_MAP,_);let Ee;if(fe){U&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Ke,pe.width,pe.height);for(let se=0;se<6;se++){Ee=xe[se].mipmaps;for(let Oe=0;Oe<Ee.length;Oe++){const Le=Ee[Oe];_.format!==zn?Ne!==null?U?Q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,0,0,Le.width,Le.height,Ne,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,Ke,Le.width,Le.height,0,Le.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,0,0,Le.width,Le.height,Ne,Ve,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe,Ke,Le.width,Le.height,0,Ne,Ve,Le.data)}}}else{if(Ee=_.mipmaps,U&&me){Ee.length>0&&ge++;const se=rt(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Ke,se.width,se.height)}for(let se=0;se<6;se++)if(Ue){U?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,xe[se].width,xe[se].height,Ne,Ve,xe[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ke,xe[se].width,xe[se].height,0,Ne,Ve,xe[se].data);for(let Oe=0;Oe<Ee.length;Oe++){const Et=Ee[Oe].image[se].image;U?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,0,0,Et.width,Et.height,Ne,Ve,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,Ke,Et.width,Et.height,0,Ne,Ve,Et.data)}}else{U?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ne,Ve,xe[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ke,Ne,Ve,xe[se]);for(let Oe=0;Oe<Ee.length;Oe++){const Le=Ee[Oe];U?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,0,0,Ne,Ve,Le.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe+1,Ke,Ne,Ve,Le.image[se])}}}p(_)&&x(i.TEXTURE_CUBE_MAP),he.__version=Z.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Te(w,_,F,G,Z,he){const ue=s.convert(F.format,F.colorSpace),J=s.convert(F.type),ee=S(F.internalFormat,ue,J,F.normalized,F.colorSpace),fe=n.get(_),Ue=n.get(F);if(Ue.__renderTarget=_,!fe.__hasExternalTextures){const xe=Math.max(1,_.width>>he),pe=Math.max(1,_.height>>he);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,he,ee,xe,pe,_.depth,0,ue,J,null):t.texImage2D(Z,he,ee,xe,pe,0,ue,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),$e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,Z,Ue.__webglTexture,0,qe(_)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,Z,Ue.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(w,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){const G=_.depthTexture,Z=G&&G.isDepthTexture?G.type:null,he=b(_.stencilBuffer,Z),ue=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$e(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(_),he,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(_),he,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,he,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,w)}else{const G=_.textures;for(let Z=0;Z<G.length;Z++){const he=G[Z],ue=s.convert(he.format,he.colorSpace),J=s.convert(he.type),ee=S(he.internalFormat,ue,J,he.normalized,he.colorSpace);$e(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(_),ee,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(_),ee,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ee,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(w,_,F){const G=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=n.get(_.depthTexture);if(Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),G){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,_.depthTexture.addEventListener("dispose",A)),Z.__webglTexture===void 0){Z.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),it(i.TEXTURE_CUBE_MAP,_.depthTexture);const fe=s.convert(_.depthTexture.format),Ue=s.convert(_.depthTexture.type);let xe;_.depthTexture.format===pi?xe=i.DEPTH_COMPONENT24:_.depthTexture.format===Hi&&(xe=i.DEPTH24_STENCIL8);for(let pe=0;pe<6;pe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,xe,_.width,_.height,0,fe,Ue,null)}}else re(_.depthTexture,0);const he=Z.__webglTexture,ue=qe(_),J=G?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ee=_.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===pi)$e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,J,he,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,ee,J,he,0);else if(_.depthTexture.format===Hi)$e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,J,he,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,ee,J,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(w){const _=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){const G=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),G){const Z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,G.removeEventListener("dispose",Z)};G.addEventListener("dispose",Z),_.__depthDisposeCallback=Z}_.__boundDepthTexture=G}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(F)for(let G=0;G<6;G++)xt(_.__webglFramebuffer[G],w,G);else{const G=w.texture.mipmaps;G&&G.length>0?xt(_.__webglFramebuffer[0],w,0):xt(_.__webglFramebuffer,w,0)}else if(F){_.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[G]),_.__webglDepthbuffer[G]===void 0)_.__webglDepthbuffer[G]=i.createRenderbuffer(),Xe(_.__webglDepthbuffer[G],w,!1);else{const Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,he)}}else{const G=w.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Xe(_.__webglDepthbuffer,w,!1);else{const Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,he)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(w,_,F){const G=n.get(w);_!==void 0&&Te(G.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&ne(w)}function le(w){const _=w.texture,F=n.get(w),G=n.get(_);w.addEventListener("dispose",v);const Z=w.textures,he=w.isWebGLCubeRenderTarget===!0,ue=Z.length>1;if(ue||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=_.version,a.memory.textures++),he){F.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[J]=[];for(let ee=0;ee<_.mipmaps.length;ee++)F.__webglFramebuffer[J][ee]=i.createFramebuffer()}else F.__webglFramebuffer[J]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)F.__webglFramebuffer[J]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ue)for(let J=0,ee=Z.length;J<ee;J++){const fe=n.get(Z[J]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&$e(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let J=0;J<Z.length;J++){const ee=Z[J];F.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[J]);const fe=s.convert(ee.format,ee.colorSpace),Ue=s.convert(ee.type),xe=S(ee.internalFormat,fe,Ue,ee.normalized,ee.colorSpace,w.isXRRenderTarget===!0),pe=qe(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,xe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,F.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),it(i.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps&&_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)Te(F.__webglFramebuffer[J][ee],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else Te(F.__webglFramebuffer[J],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);p(_)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let J=0,ee=Z.length;J<ee;J++){const fe=Z[J],Ue=n.get(fe);let xe=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(xe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Ue.__webglTexture),it(xe,fe),Te(F.__webglFramebuffer,w,fe,i.COLOR_ATTACHMENT0+J,xe,0),p(fe)&&x(xe)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,G.__webglTexture),it(J,_),_.mipmaps&&_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)Te(F.__webglFramebuffer[ee],w,_,i.COLOR_ATTACHMENT0,J,ee);else Te(F.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,J,0);p(_)&&x(J),t.unbindTexture()}w.depthBuffer&&ne(w)}function ce(w){const _=w.textures;for(let F=0,G=_.length;F<G;F++){const Z=_[F];if(p(Z)){const he=T(w),ue=n.get(Z).__webglTexture;t.bindTexture(he,ue),x(he),t.unbindTexture()}}}const de=[],ze=[];function Be(w){if(w.samples>0){if($e(w)===!1){const _=w.textures,F=w.width,G=w.height;let Z=i.COLOR_BUFFER_BIT;const he=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(w),J=_.length>1;if(J)for(let fe=0;fe<_.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);const ee=w.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let fe=0;fe<_.length;fe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[fe]);const Ue=n.get(_[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,F,G,0,0,F,G,Z,i.NEAREST),l===!0&&(de.length=0,ze.length=0,de.push(i.COLOR_ATTACHMENT0+fe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&(de.push(he),ze.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ze)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<_.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[fe]);const Ue=n.get(_[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function qe(w){return Math.min(r.maxSamples,w.samples)}function $e(w){const _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function P(w){const _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function pt(w,_){const F=w.colorSpace,G=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==fs&&F!==li&&(at.getTransfer(F)===St?(G!==zn||Z!==xn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",F)),_}function rt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=H,this.getTextureUnits=N,this.setTextureUnits=k,this.setTexture2D=re,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=ie,this.rebindTextures=oe,this.setupRenderTarget=le,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=$e,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function lx(i,e){function t(n,r=li){let s;const a=at.getTransfer(r);if(n===xn)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wu)return i.BYTE;if(n===Cu)return i.SHORT;if(n===us)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Lu)return i.RGB;if(n===zn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===Du)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===da||n===fa||n===pa||n===ma)if(a===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===da)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===da)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===$o||n===Zo||n===Jo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Yo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===Qo||n===jo||n===el||n===tl||n===ya||n===nl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ko||n===Qo)return a===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===jo)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===el)return s.COMPRESSED_R11_EAC;if(n===tl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return s.COMPRESSED_RG11_EAC;if(n===nl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===il)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===vl||n===xl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===_l)return a===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===Ml||n===ba||n===yl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Sl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`;class ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Hu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new an({vertexShader:cx,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dx extends tr{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",m=new ux,p={},x=t.getContextAttributes();let T=null,S=null;const b=[],E=[],A=new ae;let v=null,C=null;const R=new Nn;R.viewport=new Pt;const I=new Nn;I.viewport=new Pt;const B=[R,I],H=new xm;let N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=b[K];return te===void 0&&(te=new io,b[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=b[K];return te===void 0&&(te=new io,b[K]=te),te.getGripSpace()},this.getHand=function(K){let te=b[K];return te===void 0&&(te=new io,b[K]=te),te.getHandSpace()};function $(K){const te=E.indexOf(K.inputSource);if(te===-1)return;const Me=b[te];Me!==void 0&&(Me.update(K.inputSource,K.frame,c||a),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",re);for(let K=0;K<b.length;K++){const te=E[K];te!==null&&(E[K]=null,b[K].disconnect(te))}N=null,k=null,m.reset();for(const K in p)delete p[K];if(e.setRenderTarget(T),f=null,u=null,d=null,r=null,S=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(A.width,A.height,!1),C!==null){const K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",q),r.addEventListener("inputsourceschange",re),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(A),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,He=null,Te=null;x.depth&&(Te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=x.stencil?Hi:pi,He=x.stencil?ds:ei);const Xe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Xe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new fn(u.textureWidth,u.textureHeight,{format:zn,type:xn,depthTexture:new _s(u.textureWidth,u.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new fn(f.framebufferWidth,f.framebufferHeight,{format:zn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ht.setContext(r),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(K){for(let te=0;te<K.removed.length;te++){const Me=K.removed[te],He=E.indexOf(Me);He>=0&&(E[He]=null,b[He].disconnect(Me))}for(let te=0;te<K.added.length;te++){const Me=K.added[te];let He=E.indexOf(Me);if(He===-1){for(let Xe=0;Xe<b.length;Xe++)if(Xe>=E.length){E.push(Me),He=Xe;break}else if(E[Xe]===null){E[Xe]=Me,He=Xe;break}if(He===-1)break}const Te=b[He];Te&&Te.connect(Me)}}const Y=new D,j=new D;function ie(K,te,Me){Y.setFromMatrixPosition(te.matrixWorld),j.setFromMatrixPosition(Me.matrixWorld);const He=Y.distanceTo(j),Te=te.projectionMatrix.elements,Xe=Me.projectionMatrix.elements,xt=Te[14]/(Te[10]-1),ne=Te[14]/(Te[10]+1),oe=(Te[9]+1)/Te[5],le=(Te[9]-1)/Te[5],ce=(Te[8]-1)/Te[0],de=(Xe[8]+1)/Xe[0],ze=xt*ce,Be=xt*de,qe=He/(-ce+de),$e=qe*-ce;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX($e),K.translateZ(qe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Te[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const P=xt+qe,pt=ne+qe,rt=ze-$e,w=Be+(He-$e),_=oe*ne/pt*P,F=le*ne/pt*P;K.projectionMatrix.makePerspective(rt,w,_,F,P,pt),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ie(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let te=K.near,Me=K.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),H.near=I.near=R.near=te,H.far=I.far=R.far=Me,(N!==H.near||k!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),N=H.near,k=H.far),H.layers.mask=K.layers.mask|6,R.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;const He=K.parent,Te=H.cameras;Ie(H,He);for(let Xe=0;Xe<Te.length;Xe++)Ie(Te[Xe],He);Te.length===2?ie(H,R,I):H.projectionMatrix.copy(R.projectionMatrix),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),Ae(K,H,He)};function Ae(K,te,Me){Me===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=gs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(K){return p[K]};let dt=null;function it(K,te){if(h=te.getViewerPose(c||a),g=te,h!==null){const Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let He=!1;Me.length!==H.cameras.length&&(H.cameras.length=0,He=!0);for(let ne=0;ne<Me.length;ne++){const oe=Me[ne];let le=null;if(f!==null)le=f.getViewport(oe);else{const de=d.getViewSubImage(u,oe);le=de.viewport,ne===0&&(e.setRenderTargetTextures(S,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(S))}let ce=B[ne];ce===void 0&&(ce=new Nn,ce.layers.enable(ne),ce.viewport=new Pt,B[ne]=ce),ce.matrix.fromArray(oe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(oe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(le.x,le.y,le.width,le.height),ne===0&&(H.matrix.copy(ce.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),He===!0&&H.cameras.push(ce)}const Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=n.getBinding();const ne=d.getDepthInformation(Me[0]);ne&&ne.isValid&&ne.texture&&m.init(ne,r.renderState)}if(Te&&Te.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let ne=0;ne<Me.length;ne++){const oe=Me[ne].camera;if(oe){let le=p[oe];le||(le=new Hu,p[oe]=le);const ce=d.getCameraImage(oe);le.sourceTexture=ce}}}}for(let Me=0;Me<b.length;Me++){const He=E[Me],Te=b[Me];He!==null&&Te!==void 0&&Te.update(He,te,c||a)}dt&&dt(K,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const ht=new td;ht.setAnimationLoop(it),this.setAnimationLoop=function(K){dt=K},this.dispose=function(){}}}const fx=new Lt,ld=new Ze;ld.set(-1,0,0,0,1,0,0,0,1);function px(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ju(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,T,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),M(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),T=x.envMap,S=x.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(fx.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ld),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function mx(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){const E=b.program;n.uniformBlockBinding(S,E)}function c(S,b){let E=r[S.id];E===void 0&&(m(S),E=h(S),r[S.id]=E,S.addEventListener("dispose",x));const A=b.program;n.updateUBOMapping(S,A);const v=e.render.frame;s[S.id]!==v&&(u(S),s[S.id]=v)}function h(S){const b=d();S.__bindingPointIndex=b;const E=i.createBuffer(),A=S.__size,v=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,E),E}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return ct("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const b=r[S.id],E=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,C=E.length;v<C;v++){const R=E[v];if(Array.isArray(R))for(let I=0,B=R.length;I<B;I++)f(R[I],v,I,A);else f(R,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,b,E,A){if(M(S,b,E,A)===!0){const v=S.__offset,C=S.value;if(Array.isArray(C)){let R=0;for(let I=0;I<C.length;I++){const B=C[I],H=p(B);g(B,S.__data,R),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(R+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(C,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,S.__data)}}function g(S,b,E){typeof S=="number"||typeof S=="boolean"?b[0]=S:S.isMatrix3?(b[0]=S.elements[0],b[1]=S.elements[1],b[2]=S.elements[2],b[3]=0,b[4]=S.elements[3],b[5]=S.elements[4],b[6]=S.elements[5],b[7]=0,b[8]=S.elements[6],b[9]=S.elements[7],b[10]=S.elements[8],b[11]=0):ArrayBuffer.isView(S)?b.set(new S.constructor(S.buffer,S.byteOffset,b.length)):S.toArray(b,E)}function M(S,b,E,A){const v=S.value,C=b+"_"+E;if(A[C]===void 0)return typeof v=="number"||typeof v=="boolean"?A[C]=v:ArrayBuffer.isView(v)?A[C]=v.slice():A[C]=v.clone(),!0;{const R=A[C];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[C]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(S){const b=S.uniforms;let E=0;const A=16;for(let C=0,R=b.length;C<R;C++){const I=Array.isArray(b[C])?b[C]:[b[C]];for(let B=0,H=I.length;B<H;B++){const N=I[B],k=Array.isArray(N.value)?N.value:[N.value];for(let $=0,q=k.length;$<q;$++){const re=k[$],Y=p(re),j=E%A,ie=j%Y.boundary,Ie=j+ie;E+=ie,Ie!==0&&A-Ie<Y.storage&&(E+=A-Ie),N.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=E,E+=Y.storage}}}const v=E%A;return v>0&&(E+=A-v),S.__size=E,S.__cache={},this}function p(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",S),b}function x(S){const b=S.target;b.removeEventListener("dispose",x);const E=a.indexOf(b.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function T(){for(const S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:T}}const gx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Xn=null;function _x(){return Xn===null&&(Xn=new zu(gx,16,16,Ki,An),Xn.name="DFG_LUT",Xn.minFilter=qt,Xn.magFilter=qt,Xn.wrapS=hi,Xn.wrapT=hi,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}class vx{constructor(e={}){const{canvas:t=zf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=xn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const M=f,m=new Set([Hl,Vl,zl]),p=new Set([xn,ei,us,ds,Bl,kl]),x=new Uint32Array(4),T=new Int32Array(4),S=new D;let b=null,E=null;const A=[],v=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,B=null,H=null,N=null,k=null;this._outputColorSpace=$t;let $=0,q=0,re=null,Y=-1,j=null;const ie=new Pt,Ie=new Pt;let Ae=null;const dt=new nt(0);let it=0,ht=t.width,K=t.height,te=1,Me=null,He=null;const Te=new Pt(0,0,ht,K),Xe=new Pt(0,0,ht,K);let xt=!1;const ne=new Jl;let oe=!1,le=!1;const ce=new Lt,de=new D,ze=new Pt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function $e(){return re===null?te:1}let P=n;function pt(y,L){return t.getContext(y,L)}let rt,w,_,F,G,Z,he,ue,J,ee,fe,Ue,xe,pe,Ne,Ve,Ke,U,me,Q,ge,Ee,se;try{const y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fl}`),t.addEventListener("webglcontextlost",Et,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",Rn,!1),P===null){const L="webgl2";if(P=pt(L,y),P===null)throw pt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(y){throw t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",Rn,!1),ct("WebGLRenderer: "+y.message),y}function Oe(){rt=new __(P),rt.init(),ge=new lx(P,rt),w=new o_(P,rt,e,ge),_=new ax(P,rt),w.reversedDepthBuffer&&u&&_.buffers.depth.setReversed(!0),H=P.createFramebuffer(),N=P.createFramebuffer(),k=P.createFramebuffer(),F=new S_(P),G=new qv,Z=new ox(P,rt,_,G,w,ge,F),he=new g_(R),ue=new ym(P),Ee=new s_(P,ue),J=new v_(P,ue,F,Ee),ee=new y_(P,J,ue,Ee,F),U=new M_(P,w,Z),Ne=new l_(G),fe=new Xv(R,he,rt,w,Ee,Ne),Ue=new px(R,G),xe=new $v,pe=new ex(rt),Ke=new r_(R,he,_,ee,g,l),Ve=new sx(R,ee,w),se=new mx(P,F,w,_),me=new a_(P,rt,F),Q=new x_(P,rt,F),F.programs=fe.programs,R.capabilities=w,R.extensions=rt,R.properties=G,R.renderLists=xe,R.shadowMap=Ve,R.state=_,R.info=F}M!==xn&&(C=new E_(M,t.width,t.height,o,r,s));const Le=new dx(R,P);this.xr=Le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const y=rt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=rt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(y){y!==void 0&&(te=y,this.setSize(ht,K,!1))},this.getSize=function(y){return y.set(ht,K)},this.setSize=function(y,L,X=!0){if(Le.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=y,K=L,t.width=Math.floor(y*te),t.height=Math.floor(L*te),X===!0&&(t.style.width=y+"px",t.style.height=L+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(ht*te,K*te).floor()},this.setDrawingBufferSize=function(y,L,X){ht=y,K=L,te=X,t.width=Math.floor(y*X),t.height=Math.floor(L*X),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(M===xn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ie)},this.getViewport=function(y){return y.copy(Te)},this.setViewport=function(y,L,X,z){y.isVector4?Te.set(y.x,y.y,y.z,y.w):Te.set(y,L,X,z),_.viewport(ie.copy(Te).multiplyScalar(te).round())},this.getScissor=function(y){return y.copy(Xe)},this.setScissor=function(y,L,X,z){y.isVector4?Xe.set(y.x,y.y,y.z,y.w):Xe.set(y,L,X,z),_.scissor(Ie.copy(Xe).multiplyScalar(te).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(y){_.setScissorTest(xt=y)},this.setOpaqueSort=function(y){Me=y},this.setTransparentSort=function(y){He=y},this.getClearColor=function(y){return y.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,X=!0){let z=0;if(y){let V=!1;if(re!==null){const be=re.texture.format;V=m.has(be)}if(V){const be=re.texture.type,Ce=p.has(be),ye=Ke.getClearColor(),Re=Ke.getClearAlpha(),De=ye.r,je=ye.g,st=ye.b;Ce?(x[0]=De,x[1]=je,x[2]=st,x[3]=Re,P.clearBufferuiv(P.COLOR,0,x)):(T[0]=De,T[1]=je,T[2]=st,T[3]=Re,P.clearBufferiv(P.COLOR,0,T))}else z|=P.COLOR_BUFFER_BIT}L&&(z|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),B=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",Rn,!1),Ke.dispose(),xe.dispose(),pe.dispose(),G.dispose(),he.dispose(),ee.dispose(),Ee.dispose(),se.dispose(),fe.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",bc),Le.removeEventListener("sessionend",Ec),Ii.stop()};function Et(y){y.preventDefault(),Hc("WebGLRenderer: Context Lost."),I=!0}function mt(){Hc("WebGLRenderer: Context Restored."),I=!1;const y=F.autoReset,L=Ve.enabled,X=Ve.autoUpdate,z=Ve.needsUpdate,V=Ve.type;Oe(),F.autoReset=y,Ve.enabled=L,Ve.autoUpdate=X,Ve.needsUpdate=z,Ve.type=V}function Rn(y){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Hn(y){const L=y.target;L.removeEventListener("dispose",Hn),$d(L)}function $d(y){Zd(y),G.remove(y)}function Zd(y){const L=G.get(y).programs;L!==void 0&&(L.forEach(function(X){fe.releaseProgram(X)}),y.isShaderMaterial&&fe.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,X,z,V,be){L===null&&(L=Be);const Ce=V.isMesh&&V.matrixWorld.determinantAffine()<0,ye=Qd(y,L,X,z,V);_.setMaterial(z,Ce);let Re=X.index,De=1;if(z.wireframe===!0){if(Re=J.getWireframeAttribute(X),Re===void 0)return;De=2}const je=X.drawRange,st=X.attributes.position;let Pe=je.start*De,gt=(je.start+je.count)*De;be!==null&&(Pe=Math.max(Pe,be.start*De),gt=Math.min(gt,(be.start+be.count)*De)),Re!==null?(Pe=Math.max(Pe,0),gt=Math.min(gt,Re.count)):st!=null&&(Pe=Math.max(Pe,0),gt=Math.min(gt,st.count));const Ot=gt-Pe;if(Ot<0||Ot===1/0)return;Ee.setup(V,z,ye,X,Re);let Ct,yt=me;if(Re!==null&&(Ct=ue.get(Re),yt=Q,yt.setIndex(Ct)),V.isMesh)z.wireframe===!0?(_.setLineWidth(z.wireframeLinewidth*$e()),yt.setMode(P.LINES)):yt.setMode(P.TRIANGLES);else if(V.isLine){let Qt=z.linewidth;Qt===void 0&&(Qt=1),_.setLineWidth(Qt*$e()),V.isLineSegments?yt.setMode(P.LINES):V.isLineLoop?yt.setMode(P.LINE_LOOP):yt.setMode(P.LINE_STRIP)}else V.isPoints?yt.setMode(P.POINTS):V.isSprite&&yt.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))yt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Qt=V._multiDrawStarts,we=V._multiDrawCounts,nn=V._multiDrawCount,ut=Re?ue.get(Re).bytesPerElement:1,bn=G.get(z).currentProgram.getUniforms();for(let Gn=0;Gn<nn;Gn++)bn.setValue(P,"_gl_DrawID",Gn),yt.render(Qt[Gn]/ut,we[Gn])}else if(V.isInstancedMesh)yt.renderInstances(Pe,Ot,V.count);else if(X.isInstancedBufferGeometry){const Qt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,we=Math.min(X.instanceCount,Qt);yt.renderInstances(Pe,Ot,we)}else yt.render(Pe,Ot)};function yc(y,L,X,z){B!==null&&y.isNodeMaterial&&B.setObject(z,y),oe===!0&&Ne.setState(y,X,!1),y.transparent===!0&&y.side===Zn&&y.forceSinglePass===!1?(y.side=dn,y.needsUpdate=!0,Ns(y,L,z),y.side=Zi,y.needsUpdate=!0,Ns(y,L,z),y.side=Zn):Ns(y,L,z)}this.compile=function(y,L,X=null){X===null&&(X=y),B!==null&&B.renderStart(y,L,X),E=pe.get(X),E.init(L),v.push(E),X.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),y!==X&&y.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),le=this.localClippingEnabled,oe=Ne.init(this.clippingPlanes,le),oe===!0&&Ne.setGlobalState(this.clippingPlanes,L),B!==null&&Ve.render(E.state.shadowsArray,X,L);const z=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const be=V.material;if(be)if(Array.isArray(be))for(let Ce=0;Ce<be.length;Ce++){const ye=be[Ce];yc(ye,X,L,V),z.add(ye)}else yc(be,X,L,V),z.add(be)}),E=v.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(y,L,X=null){const z=this.compile(y,L,X);return new Promise(V=>{function be(){if(z.forEach(function(Ce){const Re=G.get(Ce).currentProgram;(Re===void 0||Re.isReady())&&z.delete(Ce)}),z.size===0){V(y);return}setTimeout(be,10)}rt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let qa=null;function Jd(y){qa&&qa(y)}function bc(){Ii.stop()}function Ec(){Ii.start()}const Ii=new td;Ii.setAnimationLoop(Jd),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(y){qa=y,Le.setAnimationLoop(y),y===null?Ii.stop():Ii.start()},Le.addEventListener("sessionstart",bc),Le.addEventListener("sessionend",Ec),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(y,L);const X=Le.enabled===!0&&Le.isPresenting===!0,z=C!==null&&(re===null||X)&&C.begin(R,re);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(L),L=Le.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,L,re),E=pe.get(y,v.length),E.init(L),E.state.textureUnits=Z.getTextureUnits(),v.push(E),ce.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),ne.setFromProjectionMatrix(ce,Kn,L.reversedDepth),le=this.localClippingEnabled,oe=Ne.init(this.clippingPlanes,le),b=xe.get(y,A.length),b.init(),A.push(b),Le.enabled===!0&&Le.isPresenting===!0){const Ce=R.xr.getDepthSensingMesh();Ce!==null&&Ya(Ce,L,-1/0,R.sortObjects)}Ya(y,L,0,R.sortObjects),b.finish(),B!==null&&B.updateLights(E.state.lightsArray),R.sortObjects===!0&&b.sort(Me,He),qe=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,qe&&Ke.addToRenderList(b,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&Ne.beginShadows();const V=E.state.shadowsArray;if(Ve.render(V,y,L),oe===!0&&Ne.endShadows(),(z&&C.hasRenderPass())===!1){const Ce=b.opaque,ye=b.transmissive;if(E.setupLights(),L.isArrayCamera){const Re=L.cameras;if(ye.length>0)for(let De=0,je=Re.length;De<je;De++){const st=Re[De];wc(Ce,ye,y,st)}qe&&Ke.render(y);for(let De=0,je=Re.length;De<je;De++){const st=Re[De];Tc(b,y,st,st.viewport)}}else ye.length>0&&wc(Ce,ye,y,L),qe&&Ke.render(y),Tc(b,y,L)}re!==null&&q===0&&(Z.updateMultisampleRenderTarget(re),Z.updateRenderTargetMipmap(re)),z&&C.end(R),y.isScene===!0&&y.onAfterRender(R,y,L),Ee.resetDefaultState(),Y=-1,j=null,v.pop(),v.length>0?(E=v[v.length-1],Z.setTextureUnits(E.state.textureUnits),oe===!0&&Ne.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,B!==null&&B.renderEnd()};function Ya(y,L,X,z){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLightProbeGrid)E.pushLightProbeGrid(y);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(ne)){z&&ze.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ce);const Ce=ee.update(y),ye=y.material;ye.visible&&b.push(y,Ce,ye,X,ze.z,null,L)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(ne))){const Ce=ee.update(y),ye=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ze.copy(y.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ze.copy(Ce.boundingSphere.center)),ze.applyMatrix4(y.matrixWorld).applyMatrix4(ce)),Array.isArray(ye)){const Re=Ce.groups;for(let De=0,je=Re.length;De<je;De++){const st=Re[De],Pe=ye[st.materialIndex];Pe&&Pe.visible&&b.push(y,Ce,Pe,X,ze.z,st,L)}}else ye.visible&&b.push(y,Ce,ye,X,ze.z,null,L)}}const be=y.children;for(let Ce=0,ye=be.length;Ce<ye;Ce++)Ya(be[Ce],L,X,z)}function Tc(y,L,X,z){const{opaque:V,transmissive:be,transparent:Ce}=y;E.setupLightsView(X),oe===!0&&Ne.setGlobalState(R.clippingPlanes,X),z&&_.viewport(ie.copy(z)),V.length>0&&Us(V,L,X),be.length>0&&Us(be,L,X),Ce.length>0&&Us(Ce,L,X),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function wc(y,L,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){const Pe=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new fn(1,1,{generateMipmaps:!0,type:Pe?An:xn,minFilter:Vi,samples:Math.max(4,w.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const be=E.state.transmissionRenderTarget[z.id],Ce=z.viewport||ie;be.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);const ye=R.getRenderTarget(),Re=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(dt),it=R.getClearAlpha(),it<1&&R.setClearColor(16777215,.5),R.clear(),qe&&Ke.render(X);const je=R.toneMapping;R.toneMapping=jn;const st=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),oe===!0&&Ne.setGlobalState(R.clippingPlanes,z),Us(y,X,z),Z.updateMultisampleRenderTarget(be),Z.updateRenderTargetMipmap(be),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let gt=0,Ot=L.length;gt<Ot;gt++){const Ct=L[gt],{object:yt,geometry:Qt,material:we,group:nn}=Ct;if(we.side===Zn&&yt.layers.test(z.layers)){const ut=we.side;we.side=dn,we.needsUpdate=!0,Cc(yt,X,z,Qt,we,nn),we.side=ut,we.needsUpdate=!0,Pe=!0}}Pe===!0&&(Z.updateMultisampleRenderTarget(be),Z.updateRenderTargetMipmap(be))}R.setRenderTarget(ye,Re,De),R.setClearColor(dt,it),st!==void 0&&(z.viewport=st),R.toneMapping=je}function Us(y,L,X){const z=L.isScene===!0?L.overrideMaterial:null;for(let V=0,be=y.length;V<be;V++){const Ce=y[V],{object:ye,geometry:Re,group:De}=Ce;let je=Ce.material;je.allowOverride===!0&&z!==null&&(je=z),ye.layers.test(X.layers)&&Cc(ye,L,X,Re,je,De)}}function Cc(y,L,X,z,V,be){B!==null&&V.isNodeMaterial&&B.setObject(y,V),y.onBeforeRender(R,L,X,z,V,be),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(R,L,X,z,y,be),V.transparent===!0&&V.side===Zn&&V.forceSinglePass===!1?(V.side=dn,V.needsUpdate=!0,R.renderBufferDirect(X,L,z,V,y,be),V.side=Zi,V.needsUpdate=!0,R.renderBufferDirect(X,L,z,V,y,be),V.side=Zn):R.renderBufferDirect(X,L,z,V,y,be),y.onAfterRender(R,L,X,z,V,be)}function Ns(y,L,X){L.isScene!==!0&&(L=Be);const z=G.get(y),V=E.state.lights,be=E.state.shadowsArray,Ce=V.state.version,ye=fe.getParameters(y,V.state,be,L,X,E.state.lightProbeGridArray),Re=fe.getProgramCacheKey(ye);let De=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;const je=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=he.get(y.envMap||z.environment,je),z.envMapRotation=z.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",Hn),De=new Map,z.programs=De);let st=De.get(Re);if(st!==void 0){if(z.currentProgram===st&&z.lightsStateVersion===Ce)return Rc(y,ye),st}else ye.uniforms=fe.getUniforms(y),B!==null&&y.isNodeMaterial&&B.build(y,X,ye),y.onBeforeCompile(ye,R),st=fe.acquireProgram(ye,Re),De.set(Re,st),z.uniforms=ye.uniforms;const Pe=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Pe.clippingPlanes=Ne.uniform),Rc(y,ye),z.needsLights=ef(y),z.lightsStateVersion=Ce,z.needsLights&&(Pe.ambientLightColor.value=V.state.ambient,Pe.lightProbe.value=V.state.probe,Pe.sunLights.value=V.state.sun,Pe.sunLightShadows.value=V.state.sunShadow,Pe.directionalLights.value=V.state.directional,Pe.directionalLightShadows.value=V.state.directionalShadow,Pe.spotLights.value=V.state.spot,Pe.spotLightShadows.value=V.state.spotShadow,Pe.rectAreaLights.value=V.state.rectArea,Pe.ltc_1.value=V.state.rectAreaLTC1,Pe.ltc_2.value=V.state.rectAreaLTC2,Pe.pointLights.value=V.state.point,Pe.pointLightShadows.value=V.state.pointShadow,Pe.hemisphereLights.value=V.state.hemi,Pe.sunShadowMatrix.value=V.state.sunShadowMatrix,Pe.sunShadowCascade.value=V.state.sunShadowCascade,Pe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pe.spotLightMatrix.value=V.state.spotLightMatrix,Pe.spotLightMap.value=V.state.spotLightMap,Pe.pointShadowMatrix.value=V.state.pointShadowMatrix),z.lightProbeGrid=E.state.lightProbeGridArray.length>0,z.currentProgram=st,z.uniformsList=null,st}function Ac(y){if(y.uniformsList===null){const L=y.currentProgram.getUniforms();y.uniformsList=_a.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Rc(y,L){const X=G.get(y);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function Kd(y,L){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;S.setFromMatrixPosition(L.matrixWorld);for(let X=0,z=y.length;X<z;X++){const V=y[X];if(V.texture!==null&&V.boundingBox.containsPoint(S))return V}return null}function Qd(y,L,X,z,V){L.isScene!==!0&&(L=Be),Z.resetTextureUnits();const be=L.fog,Ce=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ye=re===null?R.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:at.workingColorSpace,Re=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,De=he.get(z.envMap||Ce,Re),je=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,st=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Pe=!!X.morphAttributes.position,gt=!!X.morphAttributes.normal,Ot=!!X.morphAttributes.color;let Ct=jn;z.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ct=R.toneMapping);const yt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qt=yt!==void 0?yt.length:0,we=G.get(z),nn=E.state.lights;if(oe===!0&&(le===!0||y!==j)){const Tt=y===j&&z.id===Y;Ne.setState(z,y,Tt)}let ut=!1;z.version===we.__version?(we.needsLights&&we.lightsStateVersion!==nn.state.version||we.outputColorSpace!==ye||V.isBatchedMesh&&we.batching===!1||!V.isBatchedMesh&&we.batching===!0||V.isBatchedMesh&&we.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&we.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&we.instancing===!1||!V.isInstancedMesh&&we.instancing===!0||V.isSkinnedMesh&&we.skinning===!1||!V.isSkinnedMesh&&we.skinning===!0||V.isInstancedMesh&&we.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&we.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&we.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&we.instancingMorph===!1&&V.morphTexture!==null||we.envMap!==De||z.fog===!0&&we.fog!==be||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Ne.numPlanes||we.numIntersection!==Ne.numIntersection)||we.vertexAlphas!==je||we.vertexTangents!==st||we.morphTargets!==Pe||we.morphNormals!==gt||we.morphColors!==Ot||we.toneMapping!==Ct||we.morphTargetsCount!==Qt||!!we.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(ut=!0):(ut=!0,we.__version=z.version);let bn=we.currentProgram;ut===!0&&(bn=Ns(z,L,V),B&&z.isNodeMaterial&&B.onUpdateProgram(z,bn,we));let Gn=!1,gi=!1,rr=!1;const Mt=bn.getUniforms(),Nt=we.uniforms;if(_.useProgram(bn.program)&&(Gn=!0,gi=!0,rr=!0),z.id!==Y&&(Y=z.id,gi=!0),we.needsLights){const Tt=Kd(E.state.lightProbeGridArray,V);we.lightProbeGrid!==Tt&&(we.lightProbeGrid=Tt,gi=!0)}if(Gn||j!==y){_.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Mt.setValue(P,"projectionMatrix",y.projectionMatrix),Mt.setValue(P,"viewMatrix",y.matrixWorldInverse);const vi=Mt.map.cameraPosition;vi!==void 0&&vi.setValue(P,de.setFromMatrixPosition(y.matrixWorld)),w.logarithmicDepthBuffer&&Mt.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Mt.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,gi=!0,rr=!0)}if(we.needsLights&&(nn.state.sunShadowMap.length>0&&Mt.setValue(P,"sunShadowMap",nn.state.sunShadowMap,Z),nn.state.directionalShadowMap.length>0&&Mt.setValue(P,"directionalShadowMap",nn.state.directionalShadowMap,Z),nn.state.spotShadowMap.length>0&&Mt.setValue(P,"spotShadowMap",nn.state.spotShadowMap,Z),nn.state.pointShadowMap.length>0&&Mt.setValue(P,"pointShadowMap",nn.state.pointShadowMap,Z)),V.isSkinnedMesh){Mt.setOptional(P,V,"bindMatrix"),Mt.setOptional(P,V,"bindMatrixInverse");const Tt=V.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),Mt.setValue(P,"boneTexture",Tt.boneTexture,Z))}V.isBatchedMesh&&(Mt.setOptional(P,V,"batchingTexture"),Mt.setValue(P,"batchingTexture",V._matricesTexture,Z),Mt.setOptional(P,V,"batchingIdTexture"),Mt.setValue(P,"batchingIdTexture",V._indirectTexture,Z),Mt.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&Mt.setValue(P,"batchingColorTexture",V._colorsTexture,Z));const _i=X.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&U.update(V,X,bn),(gi||we.receiveShadow!==V.receiveShadow)&&(we.receiveShadow=V.receiveShadow,Mt.setValue(P,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(Nt.envMapIntensity.value=L.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=_x()),gi){if(Mt.setValue(P,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&jd(Nt,rr),be&&z.fog===!0&&Ue.refreshFogUniforms(Nt,be),Ue.refreshMaterialUniforms(Nt,z,te,K,E.state.transmissionRenderTarget[y.id]),we.needsLights&&we.lightProbeGrid){const Tt=we.lightProbeGrid;Nt.probesSH.value=Tt.texture,Nt.probesMin.value.copy(Tt.boundingBox.min),Nt.probesMax.value.copy(Tt.boundingBox.max),Nt.probesResolution.value.copy(Tt.resolution)}_a.upload(P,Ac(we),Nt,Z)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(_a.upload(P,Ac(we),Nt,Z),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Mt.setValue(P,"center",V.center),Mt.setValue(P,"modelViewMatrix",V.modelViewMatrix),Mt.setValue(P,"normalMatrix",V.normalMatrix),Mt.setValue(P,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){const Tt=z.uniformsGroups;for(let vi=0,sr=Tt.length;vi<sr;vi++){const Lc=Tt[vi];se.update(Lc,bn),se.bind(Lc,bn)}}return bn}function jd(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function ef(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(y,L,X){const z=G.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),G.get(y.texture).__webglTexture=L,G.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){const X=G.get(y);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,X=0){re=y,$=L,q=X;let z=null,V=!1,be=!1;if(y){const ye=G.get(y);if(ye.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(P.FRAMEBUFFER,ye.__webglFramebuffer),ie.copy(y.viewport),Ie.copy(y.scissor),Ae=y.scissorTest,_.viewport(ie),_.scissor(Ie),_.setScissorTest(Ae),Y=-1;return}else if(ye.__webglFramebuffer===void 0)Z.setupRenderTarget(y);else if(ye.__hasExternalTextures)Z.rebindTextures(y,G.get(y.texture).__webglTexture,G.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const je=y.depthTexture;if(ye.__boundDepthTexture!==je){if(je!==null&&G.has(je)&&(y.width!==je.image.width||y.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(y)}}const Re=y.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(be=!0);const De=G.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(De[L])?z=De[L][X]:z=De[L],V=!0):y.samples>0&&Z.useMultisampledRTT(y)===!1?z=G.get(y).__webglMultisampledFramebuffer:Array.isArray(De)?z=De[X]:z=De,ie.copy(y.viewport),Ie.copy(y.scissor),Ae=y.scissorTest}else ie.copy(Te).multiplyScalar(te).floor(),Ie.copy(Xe).multiplyScalar(te).floor(),Ae=xt;if(X!==0&&(z=H),_.bindFramebuffer(P.FRAMEBUFFER,z)&&_.drawBuffers(y,z),_.viewport(ie),_.scissor(Ie),_.setScissorTest(Ae),V){const ye=G.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,ye.__webglTexture,X)}else if(be){const ye=L;for(let Re=0;Re<y.textures.length;Re++){const De=G.get(y.textures[Re]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Re,De.__webglTexture,X,ye)}}else if(y!==null&&X!==0){const ye=G.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ye.__webglTexture,X)}Y=-1};function Pc(y){const L=G.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=w.textureFormatReadable(y.format),L.__typeReadable=w.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,X,z,V,be,Ce,ye=0){if(!(y&&y.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=G.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Re=Re[Ce]),Re){_.bindFramebuffer(P.FRAMEBUFFER,Re);try{const De=y.textures[ye],je=De.format,st=De.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ye);const Pe=Pc(De);if(Pe.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-z&&X>=0&&X<=y.height-V&&P.readPixels(L,X,z,V,ge.convert(je),ge.convert(st),be)}finally{const De=re!==null?G.get(re).__webglFramebuffer:null;_.bindFramebuffer(P.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(y,L,X,z,V,be,Ce,ye=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=G.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Re=Re[Ce]),Re)if(L>=0&&L<=y.width-z&&X>=0&&X<=y.height-V){_.bindFramebuffer(P.FRAMEBUFFER,Re);const De=y.textures[ye],je=De.format,st=De.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ye);const Pe=Pc(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,gt),P.bufferData(P.PIXEL_PACK_BUFFER,be.byteLength,P.STREAM_READ),P.readPixels(L,X,z,V,ge.convert(je),ge.convert(st),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const Ot=re!==null?G.get(re).__webglFramebuffer:null;_.bindFramebuffer(P.FRAMEBUFFER,Ot);const Ct=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Vf(P,Ct,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,gt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,be),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(gt),P.deleteSync(Ct),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,X=0){const z=Math.pow(2,-X),V=Math.floor(y.image.width*z),be=Math.floor(y.image.height*z),Ce=L!==null?L.x:0,ye=L!==null?L.y:0;Z.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,Ce,ye,V,be),_.unbindTexture()},this.copyTextureToTexture=function(y,L,X=null,z=null,V=0,be=0){let Ce,ye,Re,De,je,st,Pe,gt,Ot;const Ct=y.isCompressedTexture?y.mipmaps[be]:y.image;if(X!==null)Ce=X.max.x-X.min.x,ye=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,je=X.min.y,st=X.isBox3?X.min.z:0;else{const Nt=Math.pow(2,-V);Ce=Math.floor(Ct.width*Nt),ye=Math.floor(Ct.height*Nt),y.isDataArrayTexture?Re=Ct.depth:y.isData3DTexture?Re=Math.floor(Ct.depth*Nt):Re=1,De=0,je=0,st=0}z!==null?(Pe=z.x,gt=z.y,Ot=z.z):(Pe=0,gt=0,Ot=0);const yt=ge.convert(L.format),Qt=ge.convert(L.type);let we;L.isData3DTexture?(Z.setTexture3D(L,0),we=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Z.setTexture2DArray(L,0),we=P.TEXTURE_2D_ARRAY):(Z.setTexture2D(L,0),we=P.TEXTURE_2D),_.activeTexture(P.TEXTURE0),_.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),_.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),_.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);const nn=_.getParameter(P.UNPACK_ROW_LENGTH),ut=_.getParameter(P.UNPACK_IMAGE_HEIGHT),bn=_.getParameter(P.UNPACK_SKIP_PIXELS),Gn=_.getParameter(P.UNPACK_SKIP_ROWS),gi=_.getParameter(P.UNPACK_SKIP_IMAGES);_.pixelStorei(P.UNPACK_ROW_LENGTH,Ct.width),_.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ct.height),_.pixelStorei(P.UNPACK_SKIP_PIXELS,De),_.pixelStorei(P.UNPACK_SKIP_ROWS,je),_.pixelStorei(P.UNPACK_SKIP_IMAGES,st);const rr=y.isDataArrayTexture||y.isData3DTexture,Mt=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){const Nt=G.get(y),_i=G.get(L),Tt=G.get(Nt.__renderTarget),vi=G.get(_i.__renderTarget);_.bindFramebuffer(P.READ_FRAMEBUFFER,Tt.__webglFramebuffer),_.bindFramebuffer(P.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let sr=0;sr<Re;sr++)rr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,G.get(y).__webglTexture,V,st+sr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,G.get(L).__webglTexture,be,Ot+sr)),P.blitFramebuffer(De,je,Ce,ye,Pe,gt,Ce,ye,P.DEPTH_BUFFER_BIT,P.NEAREST);_.bindFramebuffer(P.READ_FRAMEBUFFER,null),_.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||G.has(y)){const Nt=G.get(y),_i=G.get(L);_.bindFramebuffer(P.READ_FRAMEBUFFER,N),_.bindFramebuffer(P.DRAW_FRAMEBUFFER,k);for(let Tt=0;Tt<Re;Tt++)rr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nt.__webglTexture,V,st+Tt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Nt.__webglTexture,V),Mt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_i.__webglTexture,be,Ot+Tt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_i.__webglTexture,be),V!==0?P.blitFramebuffer(De,je,Ce,ye,Pe,gt,Ce,ye,P.COLOR_BUFFER_BIT,P.NEAREST):Mt?P.copyTexSubImage3D(we,be,Pe,gt,Ot+Tt,De,je,Ce,ye):P.copyTexSubImage2D(we,be,Pe,gt,De,je,Ce,ye);_.bindFramebuffer(P.READ_FRAMEBUFFER,null),_.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Mt?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(we,be,Pe,gt,Ot,Ce,ye,Re,yt,Qt,Ct.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(we,be,Pe,gt,Ot,Ce,ye,Re,yt,Ct.data):P.texSubImage3D(we,be,Pe,gt,Ot,Ce,ye,Re,yt,Qt,Ct):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,be,Pe,gt,Ce,ye,yt,Qt,Ct.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,be,Pe,gt,Ct.width,Ct.height,yt,Ct.data):P.texSubImage2D(P.TEXTURE_2D,be,Pe,gt,Ce,ye,yt,Qt,Ct);_.pixelStorei(P.UNPACK_ROW_LENGTH,nn),_.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ut),_.pixelStorei(P.UNPACK_SKIP_PIXELS,bn),_.pixelStorei(P.UNPACK_SKIP_ROWS,Gn),_.pixelStorei(P.UNPACK_SKIP_IMAGES,gi),be===0&&L.generateMipmaps&&P.generateMipmap(we),_.unbindTexture()},this.initRenderTarget=function(y){G.get(y).__webglFramebuffer===void 0&&Z.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Z.setTextureCube(y,0):y.isData3DTexture?Z.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Z.setTexture2DArray(y,0):Z.setTexture2D(y,0),_.unbindTexture()},this.resetState=function(){$=0,q=0,re=null,_.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const xx={fps:24,playbackRate:1,verseChange:.6},lc={"zh-TW":{preparing:"正在準備城堡插畫",finished:"城堡插畫已完成。",description:"花邊書頁上，鉛筆逐漸畫出城堡，再為屋頂、牆面與花園上色，最後停留在完成的插畫。"},en:{preparing:"Preparing the castle illustration",finished:"The castle illustration is complete.",description:"Inside an ornamental border, a pencil sketches a castle, colors its roofs, walls and garden, then rests on the completed illustration."}},ls={duration:1150,intensity:.88,size:.035,color:[.9,.79,.6]},Pl={source:"https://www.instagram.com/peirytale2026/p/DU_OxSqgW38/","zh-TW":{lines:[`將心中的喜愛化為現實
用自己的步伐前進`,`拿起畫筆和針線
讓日常翩翩起舞`]},en:{lines:[`I bring what I love to life
and walk at my own pace`,`I pick up brush, needle and thread
and let my days dance`]}},cd=`
vec3 pageFilmTransmission(vec3 encoded){
 vec3 delta=(encoded*255.-128.)/127.;
 delta*=smoothstep(vec3(.7/127.),vec3(1.7/127.),abs(delta));
 return max(vec3(0.),vec3(1.)+delta);
}`,hd=`
uniform float completionProgress;
float completionStar(vec2 uv,vec2 center,float delay){
 float t=clamp(completionProgress*1.3-delay,0.,1.);
 float envelope=smoothstep(.025,.22,t)*(1.-smoothstep(.66,1.,t));
 vec2 d=abs((uv-center)*vec2(1.,.7));
 float size=${ls.size.toFixed(4)}*(.82+.18*sin(3.14159265*t));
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
 float coverage=min(.88,glint*${ls.intensity.toFixed(3)});
 return mix(base,vec3(${ls.color.map(i=>i.toFixed(3)).join(",")}),coverage);
}`;class Sx{constructor(e,t,{background:n,foreground:r,completionProgress:s}){this.renderer=e,this.blocks=t,this.background=n,this.foreground=r,this.valid=!1,this.uvScene=new El;const a=e.getContext(),o=a.getInternalformatParameter(a.RENDERBUFFER,a.RGBA16F,a.SAMPLES);this.samples=Math.max(0,...Array.from(o||[]).filter(l=>l<=4)),this.proxies=t.map((l,c)=>{const h=new an({uniforms:{pageSide:{value:c?1:-1}},vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float pageSide;varying vec2 p;void main(){gl_FragColor=vec4(.5+pageSide*p.x*.5,p.y,0.,1.);}",blending:Qn,toneMapped:!1}),d=new an({visible:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){discard;}"}),u=new Dt(l.geometry,[h,d,d]);return u.matrixAutoUpdate=!1,u.frustumCulled=!1,this.uvScene.add(u),u}),this.scene=new El,this.camera=new oc,this.geometry=new ji(2,2),this.material=new an({uniforms:{light:{value:null},coordinates:{value:null},film:{value:null},completionProgress:s},vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D light,coordinates,film;varying vec2 p;${cd}${hd}
void main(){vec4 book=texture2D(light,p);vec3 color=book.rgb/max(book.a,.00001);vec4 uv=texture2D(coordinates,p);if(uv.a>.5){color*=pageFilmTransmission(texture2D(film,uv.rg).rgb);color=castleCompletionColor(color,uv.rg);}gl_FragColor=vec4(color,book.a);
#include <colorspace_fragment>
}`,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1}),this.scene.add(new Dt(this.geometry,this.material))}invalidate(){this.valid=!1}render(e,t,n){var m,p;const r=this.renderer,s=r.getDrawingBufferSize(new ae);(!this.light||this.light.width!==s.x||this.light.height!==s.y)&&((m=this.light)==null||m.dispose(),(p=this.coordinates)==null||p.dispose(),this.light=new fn(s.x,s.y,{type:An,samples:this.samples,generateMipmaps:!1}),this.light.texture.colorSpace=fs,this.coordinates=new fn(s.x,s.y,{type:An,minFilter:zt,magFilter:zt,generateMipmaps:!1}),this.coordinates.texture.colorSpace=li,this.valid=!1);const a=r.getRenderTarget(),o=r.getClearColor(new nt),l=r.getClearAlpha(),c=r.autoClear,h=r.shadowMap.needsUpdate,d=r.shadowMap.autoUpdate,u=this.foreground.map(x=>x.visible),f=this.background.map(x=>x.visible),g=this.blocks.map(x=>x.material[0].userData.pageFilm.enabled),M=g.map(x=>x.value);try{r.autoClear=!0,this.valid||(g.forEach(x=>x.value=0),this.background.forEach(x=>x.visible=!1),r.setClearColor(0,0),r.setRenderTarget(this.light),r.render(e,t),g.forEach((x,T)=>x.value=M[T]),this.background.forEach((x,T)=>x.visible=f[T]),e.updateMatrixWorld(!0),this.proxies.forEach((x,T)=>x.matrix.copy(this.blocks[T].matrixWorld)),r.setRenderTarget(this.coordinates),r.render(this.uvScene,t),this.material.uniforms.light.value=this.light.texture,this.material.uniforms.coordinates.value=this.coordinates.texture,this.valid=!0),r.setRenderTarget(a),r.setClearColor(o,l),this.foreground.forEach(x=>x.visible=!1),r.shadowMap.needsUpdate=!1,r.shadowMap.autoUpdate=!1,r.render(e,t),this.foreground.forEach((x,T)=>x.visible=u[T]),this.material.uniforms.film.value=n,r.autoClear=!1,r.render(this.scene,this.camera)}finally{g.forEach((x,T)=>x.value=M[T]),this.background.forEach((x,T)=>x.visible=f[T]),this.foreground.forEach((x,T)=>x.visible=u[T]),r.setRenderTarget(a),r.setClearColor(o,l),r.autoClear=c,r.shadowMap.autoUpdate=d,r.shadowMap.needsUpdate=h}}dispose(){var e,t;(e=this.light)==null||e.dispose(),(t=this.coordinates)==null||t.dispose(),this.proxies.forEach(n=>new Set(n.material).forEach(r=>r.dispose())),this.geometry.dispose(),this.material.dispose()}}const wa={scale:1,center:.5,lift:0},Mx=1500,Ca=(i,e,t)=>Math.max(e,Math.min(t,i)),Rs=(i,e)=>i<700&&e>i;function Aa(i,e){const t=Ca(e/2-.02,0,.5);return Ca(i,t,1-t)}function ud(i,e,t,n,r,s){if(!Rs(i,e)||!(r!=null&&r.chapter))return wa;const a=r.chapter==="workshop"?.6:.62,o=Math.max(1,Math.min(i/(t*a),(e-190)/n));if(o===1)return wa;const l=i/(t*o);if(r.center!=null)return{scale:o,center:Aa(r.center,l),lift:26};let c=.5;if(r.chapter==="text"&&(c=Math.max(.5,1.025-l/2)),r.chapter==="workshop"){const h=r.subject??.5,d=l*.1;if(c=r.instant?h:Ca(s.center,h-d,h+d),r.object){const u=Math.min(h,r.object[0]),f=Math.max(h,r.object[1]),g=l*.45;f-u<=g*2&&(c=Ca(c,f-g,u+g))}c=Aa(c,l)}return{scale:o,center:c,lift:26}}function yx(i,e,t){if(t===1)return e;const n=.8,r=t<n?t**2/n:1-(1-t)**2/(1-n);return{scale:i.scale+(e.scale-i.scale)*r,center:i.center+(e.center-i.center)*r,lift:i.lift+(e.lift-i.lift)*r}}function bx(i,e,t){const n=e.center-i.center;return Math.abs(n)<9e-4?e:{...e,center:i.center+n*(1-Math.exp(-t/105))}}const Br=5.7/21.5,Ex=15.4*Br,dd=21.5*Br,Ra=.8*Br,fd=.3*Br,Bn=14.7*Br,qi=dd-2*fd,pd=-2.04,Pa=.055,md=pd-Pa+Ex,Tx=md-fd,cc=Tx-Bn,Ps=-cc,La=i=>cc*(1-i),gd=.045,wx=.045,er=.14,Cx=.25,Ba=Cx-gd,Ax=.002,Rx=.01,_d=i=>.008+.28*i,hc=i=>Ba-Ax-_d(i),Px=(i,e)=>er*i+(hc(e)-Rx)*(1-i);function vd(i,e,t,n=0){const r=(er+hc(n))/2,s=Math.PI*(1-t),a=Math.cos(s),o=Math.sin(s);return{x:La(t)+a*i+o*(e-er),z:r-o*i+a*(e-r)}}function Lx(i,e,t,n=0){const r=(er+hc(n))/2;return vd(cc-i,2*r-e,t,n)}const Sr=dd/2,Gh=md,Sn=pd,Ai=.005,Ti=i=>(i=cn.clamp(i,0,1),i*i*(3-2*i)),Ms=Sn+.02,Dx=Ms+Ra,ys=i=>i>Ms&&i<Dx?Math.sin(Math.PI*(i-Ms)/Ra)**2:0,un=i=>Gh-Ai+(Sn-Gh+Ai)*i;function Ix(i){const e=Pa,t=Math.PI*e/2,n=.6-2*e,r=i*(2*t+n);if(r<t){const a=r/e;return new ae(Sn-e*Math.sin(a),.25-e+e*Math.cos(a))}if(r<t+n)return new ae(Sn-e,.25-e-(r-t));const s=(r-t-n)/e;return new ae(Sn-e*Math.cos(s),-.35+e-e*Math.sin(s))}function bs(i,e,t,n=0){const r=Lx(i,e,t,n);return new ae(r.x,r.z)}function Ux(i,e,t=0){const n=bs(Sn,.25,e,t),r=new ae(Sn+Ps*e,-.35),s=.6-2*Pa+Math.PI*Pa,a=cn.lerp(s,.12,e),o=-Math.PI*e,l=new ae(-Math.cos(o)*a,Math.sin(o)*a),c=new ae(a,0),h=i*i,d=h*i,u=n.multiplyScalar(2*d-3*h+1).addScaledVector(l,d-2*h+i).addScaledVector(r,-2*d+3*h).addScaledVector(c,d-h),f=new ae(Sn,.25).multiplyScalar(2*d-3*h+1).addScaledVector(new ae(-s,0),d-2*h+i).addScaledVector(new ae(Sn,-.35),-2*d+3*h).addScaledVector(new ae(s,0),d-h);return u.addScaledVector(Ix(i).sub(f),1-e),u.y-=.015*e*Math.sin(Math.PI*i)**2,u}function Es(i,e,t=0){if(i.part==="front"){const r=un(i.t)+(i.cap?Ai*Math.sin(i.cap):0);return bs(r,.25-.03*ys(r),e,t)}if(i.part==="spine")return Ux(i.t,e,t);const n=un(1-i.t)+(i.cap?Ai*Math.sin(i.cap):0);return new ae(n+Ps*e,-.35+.048*ys(n))}function xd(i,e=!0){return e?gd-.03*ys(i):.035+(wx-.035)*Ti((i-Sn)/.3)}function Sd(i,e=!0){return e?Ba:-.35+.048*ys(i)+xd(i,!1)}function Md(i){if(i.part==="spine")return .035;const e=i.part==="front"?un(i.t):un(1-i.t);return xd(e,i.part==="front")}function yd(i,e,t=0){if(i.cap)return i.part==="front"?new ae(-Math.sin(-Math.PI*e),Math.cos(-Math.PI*e)):new ae(0,-1);const n=1e-5,r=Math.max(0,i.t-n),s=Math.min(1,i.t+n),a=Es({...i,t:s},e,t).sub(Es({...i,t:r},e,t)).normalize();return new ae(a.y,-a.x)}function Wh(i,e,t){const n=[],r=(a,o)=>n.push([a,o]);r(i,-e+t),r(i,e-t);const s=(a,o,l)=>{for(let c=1;c<=6;c++){const h=l+c*Math.PI/12;r(a+t*Math.cos(h),o+t*Math.sin(h))}};return s(i-t,e-t,0),r(-i+t,e),s(-i+t,e-t,Math.PI/2),r(-i,-e+t),s(-i+t,-e+t,Math.PI),r(i-t,-e),s(i-t,-e+t,Math.PI*1.5),n[n.length-1]=[...n[0]],n}function bd(){const i=[];for(let o=6;o>=1;o--)i.push({part:"front",t:0,cap:(Math.PI/2-.001)*o/6});const e=new Set(Array.from({length:65},(o,l)=>l/64));for(let o=0;o<=20;o++)e.add(.88+o*.12/20);const t=[...e].sort((o,l)=>o-l);for(const o of t)i.push({part:"front",t:o});for(let o=1;o<=40;o++)i.push({part:"spine",t:o/40});for(const o of[...t].reverse().map(l=>1-l).slice(1))i.push({part:"back",t:o});for(let o=1;o<=6;o++)i.push({part:"back",t:1,cap:(Math.PI/2-.001)*o/6});let n=0,r;for(const o of i){const l=Es(o,0);r&&!o.cap&&r.part!==void 0&&(n+=l.distanceTo(r.position)),o.distance=n,r={position:l,part:o.part}}const s=n;for(const o of i)o.u=o.distance/s;const a=(o,l)=>i.filter(c=>c.part===o&&!c.cap).reduce((c,h)=>Math.abs(un(o==="front"?c.t:1-c.t)-l)<Math.abs(un(o==="front"?h.t:1-h.t)-l)?c:h);return{rows:i,total:s,joins:[a("front",Ms+Ra/2).u,a("back",Ms+Ra/2).u]}}const Nx=bd().rows.filter(i=>!i.cap&&(i.part==="spine"||(i.part==="front"?un(i.t):un(1-i.t))<=Sn+.025));function Ed(i,e=0){const t=cn.clamp(i,0,1);return Nx.map(n=>{const r=Md(n),s=n.part==="front"?new ae(-Math.sin(Math.PI*t),Math.cos(Math.PI*t)):yd(n,t,e),a=n.part==="front"?bs(un(n.t),Ba,t,e):Es(n,t,e).addScaledVector(s,-r);return{x:a.x,z:a.y,nx:s.x,nz:s.y,wall:r,part:n.part,t:n.t}})}class Fx{constructor(){const{rows:e,total:t,joins:n}=bd();this.rows=e,this.length=t,this.joins=n,this.ringSize=Wh(.07,Sr,Ai).length;const r=e.length*this.ringSize+2,s=new Float32Array(r*3),a=new Float32Array(r*2),o=new Float32Array(r*2),l=new Float32Array(r),c=new Float32Array(r),h=[];e.forEach((M,m)=>{for(let p=0;p<this.ringSize;p++){const x=m*this.ringSize+p;a[x*2]=M.u,o[x*2]=M.u*t}});for(let M=0;M<e.length-1;M++)for(let m=0;m<this.ringSize-1;m++){const p=M*this.ringSize+m,x=p+this.ringSize;h.push(p,p+1,x,x,p+1,x+1)}const d=r-2,u=r-1,f=(e.length-1)*this.ringSize;for(let M=0;M<this.ringSize-1;M++)h.push(d,M+1,M),h.push(u,f+M,f+M+1);a[d*2]=0,a[d*2+1]=.5,a[u*2]=1,a[u*2+1]=.5;const g=new Gt;g.setAttribute("position",new Zt(s,3).setUsage(Xl)),g.setAttribute("uv",new Zt(a,2)),g.setAttribute("clothUv",new Zt(o,2)),g.setAttribute("innerLining",new Zt(l,1)),g.setAttribute("innerEndpaper",new Zt(c,1)),g.setIndex(h),this.geometry=g,this.readingCrop={value:0},this.material=new ci({color:12506075,roughness:.97,metalness:0}),this.material.onBeforeCompile=M=>{M.uniforms.readingCrop=this.readingCrop,M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 clothUv;attribute float innerLining;attribute float innerEndpaper;varying float vInnerLining;varying float vInnerEndpaper;varying vec2 vCloth;varying float clothX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCloth=clothUv;clothX=position.x;vInnerLining=innerLining;vInnerEndpaper=innerEndpaper;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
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
    }`)},this.material.customProgramCacheKey=()=>"continuous-cotton-case-inner-binding-v3",this.mesh=new Dt(g,this.material),this.mesh.name="continuous-cloth-case",this.mesh.userData.clothContinuous=!0,this.update(0)}setReadingLeaf(e){this.readingCrop.value=e?1:0}update(e,t=0){const n=cn.clamp(e,0,1);if(this.progress===n&&this.stackAmount===t&&this.geometry.boundingBox)return;this.progress=n,this.stackAmount=t;const r=this.geometry.attributes.position,s=this.geometry.attributes.uv,a=this.geometry.attributes.clothUv,o=this.geometry.attributes.innerLining,l=this.geometry.attributes.innerEndpaper;this.rows.forEach((h,d)=>{const u=Es(h,n,t),f=yd(h,n,t),g=Md(h)/2,M=un(h.t)+(h.cap?Ai*Math.sin(h.cap):0),m=(.25-.03*ys(M)+Ba)/2,p=h.part==="front"?bs(M,m,n,t):u.clone().addScaledVector(f,-g);if(!h.section){const b=h.cap?Ai*(1-Math.cos(h.cap)):0,E=Math.min(Ai,g*.45)*(h.cap?Math.cos(h.cap):1);h.section=Wh(g-b,Sr-b,E),h.loopLength=h.section.reduce((A,[v,C],R)=>R?A+Math.hypot(v-h.section[R-1][0],C-h.section[R-1][1]):0,0)}const x=h.section,T=h.loopLength;let S=0;if(x.forEach(([b,E],A)=>{const v=d*this.ringSize+A;if(h.part==="front"){const N=bs(M,m+b,n,t);r.setXYZ(v,N.x,E,N.y)}else r.setXYZ(v,p.x+f.x*b,E,p.y+f.y*b);if(this.initialized)return;const C=h.part==="spine"?0:h.part==="front"?un(h.t)-Sn:un(1-h.t)-Sn,R=Math.abs(b+g)<1e-8;o.setX(v,R&&!h.cap?1-Ti(C/.055):0),l.setX(v,R&&h.part==="front"&&!h.cap?Ti(C/.025)*(1-Ti((C-.11)/.05)):0),A&&(S+=Math.hypot(b-x[A-1][0],E-x[A-1][1]));const I=(g-b)*Ti((Math.abs(E)-Sr+.16)/.16)*Math.sign(E),B=h.cap?1:h.part==="front"?1-Ti(h.t*4.1/.12):h.part==="back"?1-Ti((1-h.t)*4.1/.12):0,H=(g-b)*(h.part==="front"?-1:1)*B/this.length;s.setX(v,h.u+H),s.setY(v,(E+Sr+I)/(2*Sr)),a.setY(v,S/T)}),d===0||d===this.rows.length-1){const b=r.count-(d===0?2:1);r.setXYZ(b,p.x,0,p.y),this.initialized||s.setX(b,h.u+g*(h.part==="front"?-1:1)/this.length)}}),r.needsUpdate=!0,this.initialized||(s.needsUpdate=!0,a.needsUpdate=!0,o.needsUpdate=!0,l.needsUpdate=!0,this.initialized=!0),this.geometry.computeVertexNormals();const c=this.geometry.attributes.normal;for(let h=0;h<this.rows.length;h++){const d=h*this.ringSize,u=d+this.ringSize-1,f=new D().fromBufferAttribute(c,d).add(new D().fromBufferAttribute(c,u)).normalize();c.setXYZ(d,f.x,f.y,f.z),c.setXYZ(u,f.x,f.y,f.z)}c.needsUpdate=!0,this.geometry.computeBoundingBox(),this.geometry.computeBoundingSphere()}setImages(e,t,n,r=4){var M;const a=Math.ceil(this.length*1024/(2*Sr)),o=document.createElement("canvas");o.width=a,o.height=1024;const l=o.getContext("2d"),c=this.joins.map(m=>Math.round(m*a)),h=[0,...c,a];[e,t,n].forEach((m,p)=>{l.save(),l.translate(h[p+1],0),l.scale(-1,1),l.drawImage(m,0,0,h[p+1]-h[p],1024),l.restore()});const d=l.getImageData(0,0,a,1024),u=d.data.slice(),f=12;for(const m of c)for(let p=-f;p<=f;p++){const x=Ti((p+f)/(2*f));for(let T=0;T<1024;T++)for(let S=0;S<3;S++){const b=(T*a+m-1-Math.abs(p))*4+S,E=(T*a+m+Math.abs(p))*4+S;d.data[(T*a+m+p)*4+S]=u[b]*(1-x)+u[E]*x}}l.putImageData(d,0,0);const g=new ga(o);g.colorSpace=$t,g.anisotropy=r,g.wrapS=g.wrapT=Ma,(M=this.material.map)==null||M.dispose(),this.material.map=g,this.material.color.set(16777215),this.material.needsUpdate=!0,this.atlas=o}}function Td(){const i=new ec;return i.moveTo(0,.04),i.bezierCurveTo(-.24,.28,-.34,-.07,0,-.28),i.bezierCurveTo(.34,-.07,.24,.28,0,.04),i}function Ox(){const i=Td().getSpacedPoints(80).slice(0,-1),e=i.length,t=12,n=[0,-.02,.13,0,-.02,-.13],r=[],s=[[],[]];for(let o=0;o<2;o++)for(let l=1;l<=t;l++){if(o===1&&l===t){s[o].push(s[0][t-1]);continue}const c=l/t,h=[];for(const d of i)h.push(n.length/3),n.push(d.x*c,-.02+(d.y+.02)*c,(o?-1:1)*.13*Math.sqrt(1-c*c));s[o].push(h)}for(let o=0;o<2;o++){const l=(c,h,d)=>r.push(...o?[c,d,h]:[c,h,d]);for(let c=0;c<e;c++)l(o,s[o][0][c],s[o][0][(c+1)%e]);for(let c=1;c<t;c++)for(let h=0;h<e;h++){const d=s[o][c-1][h],u=s[o][c-1][(h+1)%e],f=s[o][c][h],g=s[o][c][(h+1)%e];l(d,f,u),l(u,f,g)}}const a=new Gt;return a.type="HeartBeadGeometry",a.setAttribute("position",new wt(n,3)),a.setIndex(r),a.computeVertexNormals(),a}function Bx(){const t=new Uint8Array(32768);for(let r=0;r<64;r++)for(let s=0;s<128;s++){const a=s/128,o=r/64,l=Math.exp(-(((a-.28)/.065)**2))*Math.exp(-(((o-.48)/.32)**2)),c=Math.exp(-(((a-.73)/.19)**2))*Math.exp(-(((o-.38)/.45)**2)),h=Math.round(255*Math.min(1,.17+.78*l+.34*c)),d=(r*128+s)*4;t[d]=h,t[d+1]=h,t[d+2]=Math.min(255,h+3),t[d+3]=255}const n=new zu(t,128,64);return n.mapping=ua,n.colorSpace=$t,n.needsUpdate=!0,n}function aa(i,e,t){const n=new jl(i.map(c=>new D(...c))),r=[],s=[],a=[],o=36;for(let c=0;c<=o;c++){const h=c/o,d=n.getPoint(h),u=n.getTangent(h),f=new D(-u.y,u.x,0).normalize().multiplyScalar(e/2);for(const g of[-1,1]){const M=d.clone().addScaledVector(f,g);r.push(...M),s.push((g+1)/2,h)}if(c<o){const g=c*2;a.push(g,g+1,g+2,g+1,g+3,g+2)}}const l=new Gt;return l.setAttribute("position",new wt(r,3)),l.setAttribute("uv",new wt(s,2)),l.setIndex(a),l.computeVertexNormals(),new Dt(l,t)}function wd(i,e=!1){const t=e?-.9:-1.91;return new D(t+Ps*i,-2.85,Sd(t,!1)+.0125)}function kx(i){const e=new Gi;e.name="book-marker",e.position.copy(wd(0));const t=Bx(),n=new ci({color:10273759,roughness:.76,side:Zn});n.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec2 ribbonUv;`).replace("#include <uv_vertex>",`#include <uv_vertex>
ribbonUv=uv;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 ribbonUv;`).replace("#include <color_fragment>",`#include <color_fragment>
float weave=sin(ribbonUv.x*75.)*sin(ribbonUv.y*300.);diffuseColor.rgb*=1.+.035*weave;`)};const r=[[0,-.02,0],[-.38,-.17,.035],[-.24,-.43,-.025],[-.56,-.65,0]],s=.5097738310604516,a=new jl(r.map(v=>new D(...v))).getLength(),o=2*s/a,l=r.map(([v,C,R])=>[v*o,-.02+(C+.02)*o,R*o]),c=aa(l,.043,n);c.name="woven-ribbon",e.add(c),e.userData.ribbonLength=2*s;const h=l.at(-1),d=new Xu(new D(.06,-.5,0),new D(.06,-1.16,0)),u=new Dt(new sc(d,1,.007,6,!1),n);u.name="bead-thread",e.add(u);const f=new yo({color:16119280,roughness:.19,metalness:.08,clearcoat:1,clearcoatRoughness:.12,iridescence:.16,iridescenceIOR:1.3,envMap:t,envMapIntensity:1.1}),g=Td(),M=Ox(),m=[["pearl",-.55,.047],["blue-heart",-.667,.32],["pearl",-.797,.054],["pink-heart",-.937,.31],["pearl",-1.06,.041]];e.userData.beadOrder=m.map(([v])=>v);for(const[v,C,R]of m){const I=v==="pearl",B=I?f:new yo({color:v==="blue-heart"?8229589:14651052,roughness:.12,metalness:0,transparent:!0,opacity:.68,depthWrite:!1,clearcoat:1,clearcoatRoughness:.07,envMap:t,envMapIntensity:1.25}),H=new Dt(I?new ic(R,24,16):M,B);H.name=v,H.position.set(.06,C,0),I||(H.scale.setScalar(R),H.rotation.y=v==="blue-heart"?-.16:.15),e.add(H)}const p=aa([[.015,-1.13,.027],[.08,-1.107,.03],[.104,-1.15,.025],[.04,-1.17,.032],[.014,-1.13,.027]],.034,n);p.name="ribbon-knot",e.add(p);const x=aa([[.083,-1.145,.007],[.15,-1.25,.03],[.27,-1.45,.03],[.32,-1.62,.015]],.042,n);x.name="ribbon-knot-tail",e.add(x);const T=new yo({color:14738663,metalness:.95,roughness:.15,clearcoat:1,clearcoatRoughness:.08,envMap:t,envMapIntensity:1.2}),S=new Dt(new rc(.043,.009,8,24),T);S.position.set(.06,-1.19,.01),S.name="silver-jump-ring",e.add(S);const b=new Dt(new tc(g,{depth:.05,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:4,steps:1,curveSegments:24}),T);b.name="engraved-silver-heart",b.position.set(-.005,-1.42,-.015),b.rotation.z=.18,e.add(b);const E=new Dt(new nc(g,24),new an({uniforms:{engraving:{value:i}},vertexShader:"varying vec2 facePoint; void main(){facePoint=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec2 facePoint; uniform sampler2D engraving;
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
  }`}));E.position.z=.076,b.add(E);for(const v of e.children)v!==c&&(v.position.x+=h[0]-.06,v.position.y+=h[1]+.51);const A=aa([[0,.2,0],[0,-.02,0]],.043,n);return A.name="bound-ribbon",e.add(A),e}const zx=-2.004,Xh=-.05,Vx=.125*Br,qh=.001;function Hx(){const i=Ed(0).length-1,e=[];for(let a=0;a<i;a++)for(let o=0;o<4;o++){const l=a*4+o,c=a*4+(o+1)%4,h=l+4,d=c+4;e.push(l,c,h,c,d,h)}e.push(0,2,1,0,3,2);const t=i*4;e.push(t,t+1,t+2,t,t+2,t+3);const n=new Gt;n.setAttribute("position",new Zt(new Float32Array((i+1)*4*3),3).setUsage(Xl)),n.setIndex(e);const r=new ci({color:1584209,roughness:.96,polygonOffset:!0,polygonOffsetFactor:4,polygonOffsetUnits:4}),s=new Dt(n,r);return s.name="navy-spine-backing",s.userData.segments=i,Cd(s,0),s}function Cd(i,e,{amount:t=0}={}){const n=cn.clamp(e,0,1),r=Vx,s=qi/2+.02,a=Ed(n,t);i.position.set(zx+Ps*n,0,Xh);const o=i.geometry.attributes.position,l=[];a.forEach((c,h)=>{const d=qh+r/2;l.push([c.x+c.nx*d,c.z+c.nz*d]);for(let u=0;u<4;u++){const f=qh+(u<2?r:0);o.setXYZ(h*4+u,c.x+c.nx*f-i.position.x,u===1||u===2?s:-s,c.z+c.nz*f-Xh)}}),i.userData.profile=l,i.userData.thickness=r,i.userData.progress=n,o.needsUpdate=!0,i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}const Yh=()=>er,$h=()=>0;function Gx(i,e=88){const t=Bn/e,n=Math.PI*i;if(i===0||i===1)return Array.from({length:e+1},(s,a)=>({x:(i===0?1:-1)*a*t,z:Yh(),angle:i===0?0:Math.PI}));const r=[{x:0,z:Yh(),angle:Math.PI*i+Math.atan($h())*Math.cos(Math.PI*i)}];for(let s=1;s<=e;s++){const a=(s-.5)*t,o=$h(),l=n+Math.atan(o)*Math.cos(n)+Math.sin(n)*(.72*a/Bn-.4),c=t*Math.sqrt(1+o*o),h=r[s-1];r.push({x:h.x+c*Math.cos(l),z:h.z+c*Math.sin(l),angle:l})}return r}const Ll=.9,Ad=-Math.sqrt(1-Ll*Ll),Rd=.95;function Lo({thickness:i=.006,block:e=!1,segments:t=88,rows:n=20,cornerOnly:r=!1}={}){const s=n,a=Math.min(n,Math.ceil(Rd/(-Ad*qi)*n)+2),o=r&&!e&&a<n?Array.from({length:a+2},(x,T)=>T<=a?T/s:1):null;o&&(n=o.length-1);const l=(t+1)*(n+1),c=2*(t+n),h=l*2+c*2,d=new Float32Array(h*3),u=new Float32Array(h*2*2),f=[];for(let x=0;x<2;x++)for(let T=0;T<=n;T++)for(let S=0;S<=t;S++){const b=x*l+T*(t+1)+S;u[b*2]=x?1-S/t:S/t,u[b*2+1]=(o==null?void 0:o[T])??T/n}for(let x=0;x<2;x++){const T=f.length;for(let S=0;S<n;S++)for(let b=0;b<t;b++){const E=x*l+S*(t+1)+b,A=E+1,v=E+t+1,C=v+1;x?f.push(E,v,A,A,v,C):f.push(E,A,v,A,C,v)}if(!x)var g=f.length-T}const M=f.length,m=[];for(let x=0;x<=t;x++)m.push(x);for(let x=1;x<=n;x++)m.push(x*(t+1)+t);for(let x=t-1;x>=0;x--)m.push(n*(t+1)+x);for(let x=n-1;x>0;x--)m.push(x*(t+1));for(let x=0;x<m.length;x++){const T=l*2+x,S=l*2+(x+1)%m.length;f.push(T,T+c,S,S,T+c,S+c)}const p=new Gt;return p.setAttribute("position",new Zt(d,3).setUsage(Xl)),p.setAttribute("uv",new Zt(u,2)),p.setIndex(f),p.addGroup(0,g,0),p.addGroup(g,g,1),p.addGroup(M,f.length-M,2),p.userData={thickness:i,block:e,segments:t,rows:n,rowFractions:o,count:l,rim:m,rimCount:c},wi(p,0),p}function Wx(i,e,t,n={}){const r=Ll,s=Ad,a=Rd,o=Math.max(0,a-((Bn-i)*r+(e+qi/2)*-s)),l=4.2*t*o/a;if(o===0||Math.abs(l)<1e-8)return n.s=i,n.y=e,n.height=0,n;const c=o*Math.sin(l)/l,h=c-o;return n.s=i+r*h,n.y=e+s*h,n.height=o*(1-Math.cos(l))/l,n}function wi(i,e,t=1,n=0,r=0){const{thickness:s,block:a,segments:o,rows:l,rowFractions:c,count:h,rim:d,rimCount:u,boundToRear:f,rearProgress:g,bottom:M,stack:m}=i.userData,p=Gx(e,o),x=i.attributes.position,T=r>0&&!a,S={s:0,y:0,height:0};for(let b=0;b<=o;b++){const E=b/o*Bn,A=p[b],v=a?0:s*Math.sin(A.angle),C=a?cn.lerp(A.z+n-.008,f?Xx(E,g||0):M??-.235,m??1):A.z+n-s*Math.cos(A.angle),R=a?0:C-(A.z+n);for(let I=0;I<=l;I++){let B=(((c==null?void 0:c[I])??I/l)-.5)*qi,H=A.x,N=A.z+n;if(T){const $=Wx(E,B,r,S);if($.height!==0){const q=cn.clamp($.s/Bn*o,0,o),re=Math.min(o-1,Math.floor(q)),Y=q-re,j=cn.lerp(p[re].angle,p[re+1].angle,Y);H=cn.lerp(p[re].x,p[re+1].x,Y)-$.height*Math.sin(j),N=cn.lerp(p[re].z,p[re+1].z,Y)+$.height*Math.cos(j)+n,B=$.y}}const k=I*(o+1)+b;x.setXYZ(k,t*H,B,N),x.setXYZ(k+h,t*(H+v),B,a?C:N+R)}}if(r>0&&!a){i.computeVertexNormals();const b=i.attributes.normal;for(let E=0;E<h;E++)x.setXYZ(E+h,x.getX(E)-b.getX(E)*s,x.getY(E)-b.getY(E)*s,x.getZ(E)-b.getZ(E)*s)}for(let b=0;b<2;b++)for(let E=0;E<d.length;E++){const A=d[E]+b*h,v=h*2+b*u+E;x.setXYZ(v,x.getX(A),x.getY(A),x.getZ(A))}if(x.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere(),i.computeBoundingBox(),i.userData.side!==t){if(i.userData.side!==void 0||t<0){const b=i.index.array;for(let E=0;E<b.length;E+=3){const A=b[E+1];b[E+1]=b[E+2],b[E+2]=A}i.index.needsUpdate=!0,i.computeVertexNormals()}i.userData.side=t}}const Xx=(i,e)=>Sd(La(e)+i-Ps*e,!1)+.025;function qx(i,e,{thickness:t=i.userData.thickness??.008}={}){if(e===1)return;const n=(t-.008)/.28,r=i.attributes.position,s=Math.PI*(1-e),a=Math.cos(s),o=Math.sin(s);for(let c=0;c<r.count;c++){const h=vd(r.getX(c),r.getZ(c),e,n);r.setXYZ(c,h.x,r.getY(c),h.z)}const l=i.attributes.normal;for(let c=0;c<l.count;c++){const h=l.getX(c),d=l.getZ(c);l.setXYZ(c,a*h+o*d,l.getY(c),-o*h+a*d)}r.needsUpdate=l.needsUpdate=!0,i.computeBoundingBox(),i.computeBoundingSphere()}const Xr=i=>i*i*(3-2*i),Yx={clear:16642294,hemi:14599380,sun:16775926,shadow:[.46,.28,.4,.15],edge:15523558,sheetEdge:16050415,paper:[252,247,246]};class $x{constructor(e,t){var d,u;this.canvas=e,this.dirty=!0,this.opened=!1,this.progress=0,this.chapter=0,this.quiet=!1,this.leftStack=0;const n=Yx;this.readingFrame=wa,this.framing=!1,this.renderer=new vx({canvas:e,antialias:!0,alpha:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)),this.renderer.setClearColor(n.clear),this.filmMap={value:null},this.filmMaterials=new Set,this.completionProgress={value:-1},this.canvas.dataset.completionEffect="none",this.supportsFilmCache=this.renderer.extensions.has("EXT_color_buffer_float"),this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pu,this.scene=new El,this.camera=new Na(-5,5,4,-4,.1,100),this.camera.position.set(0,0,15),this.scene.add(new pm(16777215,n.hemi,2));const r=new _m(n.sun,2.35);r.position.set(-4,5,10),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-7,right:7,top:6,bottom:-6,near:.1,far:25}),r.shadow.bias=-3e-4,r.shadow.normalBias=.015,r.shadow.intensity=.34,this.scene.add(r);const s=new ci({map:this.createTableTexture(),roughness:1});this.table=new Dt(new ji(36,36),s),this.table.position.z=-.9;const a={value:new Pt(...n.shadow)},o=new Dt(new ji(12,8.8),new an({transparent:!0,depthWrite:!1,uniforms:{spread:{value:0},tint:a},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;uniform float spread;uniform vec4 tint;void main(){vec2 p=abs(vUv-.5)*2.;float a=(1.-smoothstep(.50,1.,p.x))*(1.-smoothstep(.46,1.,p.y));gl_FragColor=vec4(tint.rgb,a*tint.a);}"}));o.position.set(.1,-.12,-.86),this.scene.add(o),this.contactShadow=o,this.table.receiveShadow=!1,this.scene.add(this.table),this.bookMount=new Gi,this.scene.add(this.bookMount),this.book=new Gi,this.bookMount.add(this.book),this.restRotation=new mi(-.4,.12,-.12),this.book.rotation.copy(this.restRotation),this.book.scale.setScalar(.84),this.clothCase=new Fx,this.book.add(this.clothCase.mesh),this.clothCase.mesh.castShadow=!0,this.clothCase.mesh.receiveShadow=!0,this.blackEdgeMaterial=new ci({color:2565418,roughness:1}),this.white=this.paperCanvas(!1,n.paper),this.black=this.paperCanvas(!0),this.textureCache=new Map;const l=this.texture("white"),c=this.texture("black");this.edgeMaterial=new ci({color:n.edge,roughness:1}),this.edgeMaterial.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 paperPosition;`).replace("#include <begin_vertex>",`#include <begin_vertex>
paperPosition=position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 paperPosition;`).replace("#include <color_fragment>",`#include <color_fragment>
    float d=paperPosition.z*170.;float line=abs(fract(d)-.5);float aa=max(fwidth(d),.04);
    diffuseColor.rgb*=1.-.13*(1.-smoothstep(.10,.10+aa,line));
    float clothJoin=1.-smoothstep(.004,.025,abs(paperPosition.x));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009,.025,.082),clothJoin);`)},this.edgeMaterial.customProgramCacheKey=()=>"paper-signatures-v2",this.blocks=[-1,1].map(f=>{const g=this.paperMaterial(c),M=this.paperMaterial(l,!0),m=Lo({rows:1,thickness:f<0?.008:.36,block:f>0});wi(m,0,f);const p=new Dt(m,[g,M,this.edgeMaterial]);return p.castShadow=!0,p.receiveShadow=!0,this.book.add(p),p}),this.blocks[0].material[1].map=c,this.spine=Hx(),this.book.add(this.spine),this.curlGeometry=Lo({rows:80,cornerOnly:!0}),this.sheets=Array.from({length:6},(f,g)=>{const M=[this.paperMaterial(l),this.paperMaterial(l,!0),new ci({color:n.sheetEdge,roughness:1})],m=new Dt(Lo({rows:1}),M);return m.visible=!1,m.castShadow=!0,m.receiveShadow=!0,this.book.add(m),m}),this.turnGeometry=this.sheets[0].geometry;const h=document.createElement("canvas");h.width=1024,h.height=256,this.drawMark=()=>{const f=h.getContext("2d");f.clearRect(0,0,1024,256),f.textAlign="center",f.textBaseline="middle",f.fillStyle="#fff",f.font='700 144px "Fraunces","GenWanMin2TW",Georgia,serif',f.fillText("Peiry Tale",512,128,860)},this.drawMark(),this.markTexture=new ga(h),this.markTexture.colorSpace=$t,this.ribbon=kx(this.markTexture),this.book.add(this.ribbon),this.canvas.dataset.binding="loaded",this.canvas.dataset.bindingGeometry="continuous-cloth",document.addEventListener("visibilitychange",()=>{this.lastTick=performance.now()}),this.resize=()=>this.fit(),window.addEventListener("resize",this.resize),this.fit(),this.pose(0),this.setMotion("resting"),this.ready=this.makeCover().then(()=>this.renderer.compileAsync(this.scene,this.camera)).finally(()=>t==null?void 0:t()),(d=document.fonts)==null||d.load('500 68px "Iansui"').catch(()=>{}),(u=document.fonts)==null||u.ready.then(()=>{var f;this.drawMark(),this.markTexture.needsUpdate=!0;for(const[g,M]of this.textureCache)g.includes("/")&&(M.dispose(),this.textureCache.delete(g));(f=this.page)!=null&&f.heading&&!this.animation&&this.setSpread(this.page,this.chapter,this.lang),this.dirty=!0}).catch(()=>{}),this.tick=this.tick.bind(this),this.frame=requestAnimationFrame(this.tick)}createTableTexture(){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d"),r=n.createLinearGradient(0,0,512,512);r.addColorStop(0,"#fff1f7"),r.addColorStop(.48,"#fde8f1"),r.addColorStop(1,"#f9ecfa"),n.fillStyle=r,n.fillRect(0,0,512,512);const s=n.createRadialGradient(512*.28,512*.26,10,512*.28,512*.26,512*.44);s.addColorStop(0,"rgba(255,247,214,0.72)"),s.addColorStop(.55,"rgba(255,238,245,0.28)"),s.addColorStop(1,"rgba(253,234,243,0)"),n.fillStyle=s,n.fillRect(0,0,512,512);const a=n.createRadialGradient(512*.72,512*.7,10,512*.72,512*.7,512*.4);a.addColorStop(0,"rgba(218,236,255,0.44)"),a.addColorStop(1,"rgba(218,236,255,0)"),n.fillStyle=a,n.fillRect(0,0,512,512);const o=n.createRadialGradient(512*.76,512*.24,8,512*.76,512*.24,512*.36);o.addColorStop(0,"rgba(237,222,255,0.38)"),o.addColorStop(1,"rgba(237,222,255,0)"),n.fillStyle=o,n.fillRect(0,0,512,512),n.fillStyle="rgba(244,174,204,0.075)";for(let c=0;c<512;c+=8)n.fillRect(c,0,2.5,512),n.fillRect(0,c,512,2.5);n.fillStyle="rgba(176,208,246,0.042)";for(let c=4;c<512;c+=8)n.fillRect(c,0,1.2,512),n.fillRect(0,c,512,1.2);const l=new ga(t);return l.colorSpace=$t,l}paperMaterial(e,t=!1){const n=new ci({map:e,color:15461355,roughness:.97,metalness:0}),r={enabled:{value:0},map:{value:null},id:null,transform:{value:new ae(.5,.5)}};return n.userData.pageFilm=r,this.filmMaterials.add(n),n.onBeforeCompile=s=>{Object.assign(s.uniforms,{pageFilmMap:r.map,pageFilmEnabled:r.enabled,pageFilmTransform:r.transform,completionProgress:this.completionProgress}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 filmUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
filmUv=uv;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D pageFilmMap;uniform float pageFilmEnabled;uniform vec2 pageFilmTransform;varying vec2 filmUv;
`+cd+hd).replace("#include <map_fragment>",`#include <map_fragment>
if(pageFilmEnabled>.5)diffuseColor.rgb*=pageFilmTransmission(texture2D(pageFilmMap,vec2(filmUv.x*pageFilmTransform.x+pageFilmTransform.y,filmUv.y)).rgb);`),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`if(pageFilmEnabled>.5)outgoingLight=castleCompletionColor(outgoingLight,vec2(filmUv.x*pageFilmTransform.x+pageFilmTransform.y,filmUv.y));
#include <opaque_fragment>`),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying float bindingDistance;`).replace("#include <begin_vertex>",`#include <begin_vertex>
bindingDistance=(${t?"1.-uv.x":"uv.x"})*${Bn.toFixed(8)};`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float bindingDistance;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
    float distanceFromBinding=max(bindingDistance,0.);
    float bindingOcclusion=.28*exp(-distanceFromBinding/.28)+.14*exp(-distanceFromBinding/.018);
    reflectedLight.indirectDiffuse*=1.-bindingOcclusion;`)},n.customProgramCacheKey=()=>`bound-paper-film-v1-${t?"verso":"front"}`,n}paperCanvas(e,t=[252,247,246]){const n=document.createElement("canvas");n.width=1024,n.height=1408;const r=n.getContext("2d"),s=r.createImageData(n.width,n.height);let a=1947;for(let o=0;o<n.height;o++)for(let l=0;l<n.width;l++){a=Math.imul(a,1664525)+1013904223>>>0;const c=((a>>>24)/255-.5)*3,h=Math.sin(l*.013+o*.009)*.8+Math.sin(o*.081)*.45,d=(o*n.width+l)*4,u=e?[30,29,34]:t;for(let f=0;f<3;f++)s.data[d+f]=u[f]+c+h;s.data[d+3]=255}return r.putImageData(s,0,0),n}mediaTexture(e){var t,n,r,s;return e==="castle"?((n=(t=this.pageFilm)==null?void 0:t.adventure)==null?void 0:n.texture)||((r=this.pageFilm)==null?void 0:r.texture):e==="workshop"&&((s=this.pageFilm)!=null&&s.workshop)?["turning","clearing"].includes(this.pageFilm.mode)?this.pageFilm.texture:this.pageFilm.workshop.loaded?this.pageFilm.workshop.texture:null:e==="journey"&&this.journeyChapter?this.journeyChapter.texture:null}updatePageFilmMaps(){var e;for(const t of this.filmMaterials){const n=t.userData.pageFilm;n.map.value=this.mediaTexture(n.id),n.enabled.value=n.map.value?1:0}this.filmMap.value=this.mediaTexture((e=this.page)==null?void 0:e.id),this.dirty=!0}setFilmLayer(e,t,n,r=!1){const s=e.userData.pageFilm;s&&(s.id=t,s.map.value=this.mediaTexture(t),s.enabled.value=s.map.value?1:0,s.transform.value.set(r?.5:n*.5,r?0:.5))}attachPageFilm(e){var t;this.pageFilm=e,this.updatePageFilmMaps(),(t=this.filmCompositor)==null||t.invalidate(),this.dirty=!0}attachJourney(e){var t;this.journeyChapter=e,this.updatePageFilmMaps(),(t=this.filmCompositor)==null||t.invalidate(),this.dirty=!0}projectPagePoint(e,t){this.book.updateWorldMatrix(!0,!1);const n=new D(La(1)+(e/960-.5)*2*Bn,(.5-t/672)*qi,er+.002).applyMatrix4(this.book.matrixWorld).project(this.camera);return{x:(n.x+1)*this.width/2,y:(1-n.y)*this.height/2}}pageProjection(){const e=this.projectPagePoint(0,0),t=this.projectPagePoint(960,0),n=this.projectPagePoint(0,672);return([r,s])=>({x:e.x+(t.x-e.x)*r/960+(n.x-e.x)*s/672,y:e.y+(t.y-e.y)*r/960+(n.y-e.y)*s/672})}unprojectPagePoint(e,t){const n=this.canvas.getBoundingClientRect(),r=new ae((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),s=new Sm;this.scene.updateMatrixWorld(!0),s.setFromCamera(r,this.camera);const a=s.intersectObjects(this.blocks,!1).find(l=>{var c;return((c=l.face)==null?void 0:c.materialIndex)===0&&l.uv});return a?[(.5+(a.object===this.blocks[0]?-1:1)*a.uv.x*.5)*960,(1-a.uv.y)*672]:null}texture(e,t,n="zh-TW"){const r=t!=null&&t.heading?`${n}/${t.id}/${this.mobile?"mobile":"desktop"}`:e;if(this.textureCache.has(r))return this.textureCache.get(r);const s=document.createElement("canvas");s.width=1024,s.height=1408;const a=s.getContext("2d");if(a.drawImage(e==="black"?this.black:this.white,0,0),t!=null&&t.heading){this.drawStorybookOrnaments(a);const{label:l,lines:c}=hu(t),h=In.layout,d=this.mobile?"mobile":"desktop",u=(n==="en"?In.englishHeading:In.heading)[d];a.textAlign="center",a.textBaseline="middle",t.id==="title-page"?sf(a,h.x,h.labelY-4,this.mobile?420:390,h.labelColor):(a.fillStyle=h.labelColor,a.font=`${In.weight} ${In.label[d]}px ${In.family}`,a.fillText(l,h.x,h.labelY,h.maxWidth)),a.fillStyle=h.headingColor,a.font=`${In.weight} ${u}px ${In.family}`,c.forEach((f,g)=>a.fillText(f,h.x,h.headingY+g*h.lineHeight,h.maxWidth))}const o=new ga(s);return o.colorSpace=$t,o.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this.textureCache.set(r,o),o}drawStorybookOrnaments(e){e.save();const t=108,n=94,r=836,s=1220,a=36,o=(h,d,u,f=[])=>{const g=t+h,M=n+h,m=r-h*2,p=s-h*2,x=Math.max(12,a-h*.5);e.beginPath(),e.setLineDash(f),e.strokeStyle=d,e.lineWidth=u,e.moveTo(g+x,M),e.lineTo(g+m-x,M),e.quadraticCurveTo(g+m,M,g+m,M+x),e.lineTo(g+m,M+p-x),e.quadraticCurveTo(g+m,M+p,g+m-x,M+p),e.lineTo(g+x,M+p),e.quadraticCurveTo(g,M+p,g,M+p-x),e.lineTo(g,M+x),e.quadraticCurveTo(g,M,g+x,M),e.stroke()};o(0,"rgba(234,154,190,0.56)",2.4),o(14,"rgba(150,192,242,0.58)",1.6,[7,7]),e.setLineDash([]);const l=[[t+24,n+24,1,1],[t+r-24,n+24,-1,1],[t+24,n+s-24,1,-1],[t+r-24,n+s-24,-1,-1]];for(const[h,d,u,f]of l)e.save(),e.translate(h,d),e.scale(u,f),e.strokeStyle="rgba(196,164,234,0.68)",e.lineWidth=2.1,e.lineCap="round",e.beginPath(),e.moveTo(4,48),e.bezierCurveTo(4,16,16,4,48,4),e.stroke(),e.strokeStyle="rgba(242,206,118,0.82)",e.lineWidth=1.8,e.beginPath(),e.moveTo(14,34),e.bezierCurveTo(14,18,18,14,34,14),e.stroke(),e.fillStyle="rgba(240,158,194,0.84)",e.beginPath(),e.arc(14,14,4.2,0,Math.PI*2),e.fill(),e.restore();const c=530;e.save(),e.translate(c,466),e.strokeStyle="rgba(236,196,110,0.78)",e.lineWidth=1.8,e.lineCap="round",e.beginPath(),e.moveTo(-125,0),e.quadraticCurveTo(-70,-12,-28,0),e.moveTo(28,0),e.quadraticCurveTo(70,-12,125,0),e.stroke(),e.fillStyle="rgba(245,172,204,0.72)",e.strokeStyle="rgba(192,148,214,0.62)",e.lineWidth=1.6,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-18,-16,-30,10,-6,6),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(18,-16,30,10,6,6),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.arc(0,1,4.5,0,Math.PI*2),e.fillStyle="rgba(244,210,118,0.92)",e.fill(),e.restore(),e.save(),e.translate(c,606),e.strokeStyle="rgba(156,194,242,0.68)",e.lineWidth=1.6,e.beginPath(),e.moveTo(-78,0),e.lineTo(-18,0),e.moveTo(18,0),e.lineTo(78,0),e.stroke(),e.fillStyle="rgba(202,168,236,0.84)",e.beginPath(),e.moveTo(0,-7),e.lineTo(7,0),e.lineTo(0,7),e.lineTo(-7,0),e.closePath(),e.fill(),e.restore(),e.save(),e.translate(c,872),e.strokeStyle="rgba(194,166,232,0.62)",e.lineWidth=1.7,e.lineCap="round",e.beginPath(),e.moveTo(-110,0),e.bezierCurveTo(-64,14,-34,-12,-14,0),e.moveTo(14,0),e.bezierCurveTo(34,-12,64,14,110,0),e.stroke(),e.fillStyle="rgba(242,158,194,0.85)",e.beginPath(),e.moveTo(0,6),e.bezierCurveTo(-10,-3,-10,-12,0,-6),e.bezierCurveTo(10,-12,10,-3,0,6),e.fill(),e.restore(),e.restore()}async makeCover(){try{const e=await Promise.all(["storybook-cover.webp","storybook-spine.webp","storybook-back.webp"].map(t=>new Promise((n,r)=>{const s=new Image;s.onload=()=>n(s),s.onerror=()=>r(new Error(t)),s.src=`/peirytale-website/assets/${t}`})));this.clothCase.setImages(...e,Math.min(8,this.renderer.capabilities.getMaxAnisotropy())),this.canvas.dataset.outerCloth="ready",this.dirty=!0}catch(e){this.canvas.dataset.outerCloth="unavailable",console.warn("Book cloth unavailable.",e.message)}}fit(){const e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;const n=this.width!==e||this.height!==t;n&&(this.renderer.setSize(e,t,!1),this.width=e,this.height=t);const r=this.mobile;this.mobile=e<700;const s=cn.lerp(this.mobile?5.4:10.2,10,Xr(this.progress));this.overviewHeight=Math.max(8.8,s*t/e,6.9*t/Math.max(180,t-170)),this.ribbon.position.copy(wd(this.progress,this.mobile)),n&&this.updateReadingFrame(0,!0),this.applyReadingFrame(),r!==void 0&&r!==this.mobile&&this.page&&!this.animation&&this.setSpread(this.page,this.chapter,this.lang)}applyReadingFrame(){var d;const{scale:e,center:t,lift:n}=this.readingFrame,r=this.width,s=this.height,a=this.overviewHeight/e,o=s/a,l=a*r/s/2,c=(t-.5)*2*Bn,h=this.book.position.y*(1-1/e)-n/o;Object.assign(this.camera,{left:c-l,right:c+l,top:h+a/2,bottom:h-a/2}),this.camera.updateProjectionMatrix(),this.layout={width:2*Bn*o,height:qi*o,x:r/2-c*o,y:s/2-(this.book.position.y-h)*o,scale:e},(d=this.filmCompositor)==null||d.invalidate(),this.dirty=!0,this.canvas.dispatchEvent(new CustomEvent("bookresize",{detail:this.layout}))}updateReadingFrame(e,t=!1,n=1/0){var m;const r=this.width,s=this.height,a=s/this.overviewHeight,o=Rs(r,s),l=(m=this.getReadingView)==null?void 0:m.call(this,o),c=this.readingFrame,h=ud(r,s,2*Bn*a,qi*a,l,c),d=t||!o||(l==null?void 0:l.instant),u=this.readingZoom,f=h.scale===1?n:1/0;d?this.readingZoom=null:(h.scale!==((u==null?void 0:u.scale)??c.scale)||u&&u.duration-u.elapsed>f+.01)&&(this.readingZoom={from:c,scale:h.scale,duration:Math.min(Mx,f),elapsed:0});let g=h;if(this.readingZoom){const p=this.readingZoom;p.elapsed+=e;const x=Math.min(1,p.elapsed/p.duration);g=yx(p.from,h,x),x===1&&(this.readingZoom=null)}else!d&&(l==null?void 0:l.center)==null&&(g=bx(c,h,e));const M=g.scale!==c.scale||g.center!==c.center||g.lift!==c.lift;this.framing&&!M&&(this.dirty=!0),this.framing=!d&&(M||!!this.readingZoom),M&&(this.readingFrame=g,t||this.applyReadingFrame())}pose(e,t=!1){var s;(s=this.filmCompositor)==null||s.invalidate(),this.renderer.shadowMap.needsUpdate=!0,this.progress=e;const n=_d(this.leftStack),r=Px(e,this.leftStack)-er;this.blocks[0].geometry.userData.thickness=n,wi(this.blocks[0].geometry,0,-1),qx(this.blocks[0].geometry,e,{thickness:n}),this.blocks[0].position.set(0,0,0),this.blocks[0].rotation.set(0,0,0),this.clothCase.update(e,this.leftStack),this.clothCase.setReadingLeaf(!1),(!t||e!==1)&&(this.blocks[1].position.set(La(e),0,0),Object.assign(this.blocks[1].geometry.userData,{boundToRear:!0,rearProgress:e}),wi(this.blocks[1].geometry,0,1,r)),Cd(this.spine,e,{amount:this.leftStack}),this.contactShadow.scale.x=.5+.5*e,this.dirty=!0,this.canvas.dataset.openingProgress=e.toFixed(4),this.canvas.dataset.leftStack=this.leftStack.toFixed(4),this.canvas.dataset.leftThickness=n.toFixed(4),t||this.fit()}setStack(e){Math.abs(this.leftStack-e)<1e-6||(this.leftStack=e,this.pose(this.progress,!0))}setSpread(e,t=0,n="zh-TW"){var s;const r=!!this.hint;r&&this.setPageHint(!1),(s=this.filmCompositor)==null||s.invalidate(),this.page=e,this.chapter=t,this.lang=n,this.setStack($a(e)),this.blocks[0].material[1].map=this.texture(e.left),this.blocks[0].material[2]=e.left==="black"?this.blackEdgeMaterial:this.edgeMaterial,this.blocks.forEach((a,o)=>{a.material[0].map=this.texture(o?e.right:e.left,o?e:null,n),this.setFilmLayer(a.material[0],e.id,o?1:-1)}),this.canvas.dataset.page=e.id,this.canvas.dataset.leftStock=e.left,this.canvas.dataset.rightStock=e.right,this.dirty=!0,this.updatePageFilmMaps(),r&&this.setPageHint(!0)}setPageHint(e,t=xi.delay){var s;if(!!this.hint===e)return;if(!e){this.pendingCurl={page:(s=this.page)==null?void 0:s.id,strength:this.hintStrength||0},this.hint=null,this.hintStrength=0,this.sheets[0].visible=!1,this.setPageHintUnderlay(!1),this.canvas.dataset.pageHint="off",this.canvas.dataset.curlStrength="0.0000",this.renderer.shadowMap.needsUpdate=!0,this.dirty=!0;return}const n=Jt[this.lang].chapters[this.chapter+1];if(!n)return;this.pendingCurl=null,this.hint={elapsed:0,started:null,revealed:n,delay:t},this.hintStrength=0,this.canvas.dataset.pageHint="waiting",this.canvas.dataset.curlStrength="0.0000";const r=this.sheets[0];r.material[0].map=this.texture(this.page.right,this.page,this.lang),r.material[1].map=this.texture(n.left),this.setFilmLayer(r.material[0],this.page.id,1),this.setFilmLayer(r.material[1],n.id,-1,!0),r.geometry=this.curlGeometry,this.preparePageCurl(),this.dirty=!0}setPageHintUnderlay(e){const t=this.blocks[1].material[0],n=e?this.hint.revealed:this.page;t.map=this.texture(n.right,n,this.lang),this.setFilmLayer(t,n.id,1)}preparePageCurl(){const e=this.sheets[0],t=this.renderer;if(this.curlReady||t.getContext().isContextLost())return;wi(this.curlGeometry,0,1,.009,1);const n=new fn(1,1),r=t.getRenderTarget(),s=t.shadowMap.needsUpdate,{geometry:a,visible:o}=e;try{e.geometry=this.curlGeometry,e.visible=!0,t.shadowMap.needsUpdate=!1,t.setRenderTarget(n),t.render(this.scene,this.camera),this.curlReady=!0}finally{e.geometry=a,e.visible=o,t.setRenderTarget(r),t.shadowMap.needsUpdate=s,n.dispose()}}updatePageHint(e){const t=this.hint;if(!t||t.started===null||this.animation||this.paused||document.hidden)return;t.elapsed+=e;const n=t.elapsed-(t.delay??xi.delay);let r=0,s="waiting";if(n>=0)if(n<xi.unfurl){const a=n/1e3;r=1-Math.exp(-4.5*a)*(Math.cos(8*a)+4.5/8*Math.sin(8*a)),s="curling"}else{r=1,s="resting";const a=n-xi.unfurl,o=a%xi.interval;if(a>=xi.interval&&o<xi.pulse){const l=o/xi.pulse;r+=.11*Math.sin(3*Math.PI*l)*Math.sin(Math.PI*l)**2*Math.exp(-2*l),s="pulse"}}if(this.canvas.dataset.pageHint=s,this.canvas.dataset.hintElapsed=t.elapsed.toFixed(1),Math.abs(r-this.hintStrength)>1e-6){this.hintStrength=r;const a=this.sheets[0],o=r>0;a.visible!==o&&this.setPageHintUnderlay(o),a.visible=o,wi(a.geometry,0,1,.009,r),this.canvas.dataset.curlStrength=r.toFixed(4),this.renderer.shadowMap.needsUpdate=!0,this.dirty=!0}}animate(e,t,{linear:n=!1,paint:r=!0}={}){if(this.animation)throw Error("Book motion must be sequential");return e===0?(t(1),this.dirty=!0,Promise.resolve(!0)):new Promise(s=>{this.animation={duration:e,elapsed:0,started:performance.now(),update:t,resolve:s,linear:n,paint:r},t(0),this.dirty=!0})}async finishMotion(){if(await this.ready,this.animation){const e=this.animation;this.animation=null,e.update(1),e.resolve(!1),this.dirty=!0}await Promise.resolve(),await Promise.resolve()}setMotion(e){e!=="open"&&this.stopCompletionSparkle(),this.bindingMotion=e,this.canvas.dataset.bindingMotion=e}async open(e=!1,t=1800){await this.ready,this.opened=!0,this.fit(),this.setMotion("opening");const n=this.bookMount.quaternion.clone(),r=this.book.rotation.clone();await this.animate(e?0:t,s=>{this.bookMount.quaternion.slerpQuaternions(n,new Pi,Math.min(1,s*4)),this.bookMount.position.z*=1-s,this.book.rotation.set(r.x*(1-s)-.07*s,r.y*(1-s),r.z*(1-s)),this.book.scale.setScalar(.84+.16*s),this.book.position.set(0,.45*s+.08*Math.sin(Math.PI*s),.12*Math.sin(Math.PI*s)),this.pose(s)}),this.pose(1),this.bookMount.quaternion.identity(),this.bookMount.position.set(0,0,0),this.setMotion("open"),this.dirty=!0}async close(e=!1){await this.finishMotion(),this.setMotion("closing");const t=this.book.rotation.clone();await this.animate(e?0:1400,n=>{this.book.rotation.set(cn.lerp(t.x,this.restRotation.x,n),this.restRotation.y*n,this.restRotation.z*n),this.book.scale.setScalar(1-.16*n),this.book.position.y=.45*(1-n),this.pose(1-n)}),this.opened=!1,this.fit(),this.pose(0),this.setMotion("resting")}async turn(e,t,n,{duration:r=1050,quiet:s=!1}={}){var f;const a=this.page,o=t>=this.chapter?1:-1,l=o>0&&((f=this.pendingCurl)==null?void 0:f.page)===a.id?this.pendingCurl.strength:0;if(this.pendingCurl=null,s){this.setSpread(e,t,n);return}const c=this.sheets[0],h=o>0,d=this.leftStack,u=$a(e);c.material[0].map=this.texture(h?a.right:e.right,h?a:e,n),c.material[1].map=this.texture(h?e.left:a.left,null,n),this.setFilmLayer(c.material[0],(h?a:e).id,1),this.setFilmLayer(c.material[1],(h?e:a).id,-1,!0),this.blocks[h?1:0].material[0].map=this.texture(h?e.right:e.left,h?e:null,n),this.setFilmLayer(this.blocks[h?1:0].material[0],e.id,h?1:-1),c.visible=!0,this.setMotion("turning"),await this.animate(r,g=>{this.setStack(cn.lerp(d,u,g));const M=l*(1-Xr(Math.min(1,g/.2)));c.geometry=M>0?this.curlGeometry:this.turnGeometry,wi(c.geometry,h?g:1-g,1,.009,M),this.canvas.dataset.turnCurlStrength=M.toFixed(4),this.canvas.dataset.turnProgress=g.toFixed(4)}),this.setSpread(e,t,n),c.visible=!1,this.renderer.shadowMap.needsUpdate=!0,this.setMotion("open"),this.dirty=!0}async riffle(e,t,n,r=2e3){this.sheets[0].geometry=this.turnGeometry;const s=this.texture("white");this.setMotion("riffling");for(const l of this.sheets)l.material[0].map=s,l.material[1].map=s,this.setFilmLayer(l.material[0],null,1),this.setFilmLayer(l.material[1],null,-1,!0);const a=.78,o=(2-a)/5;await this.animate(r,l=>{const c=l*2;let h=0;for(let d=0;d<6;d++)h+=Xr(cn.clamp((c-(a+d*o-.12))/.12,0,1))/6;this.setStack(h*$a(e)),h>0&&(this.blocks[0].material[2]=this.edgeMaterial),this.sheets.forEach((d,u)=>{const f=(c-u*o)/a;d.visible=f>=0&&f<1,d.visible&&wi(d.geometry,Xr(Math.min(1,Math.max(0,f))),1,.009+(5-u)*.007)}),c>=a&&this.blocks[0].material[0].map!==s&&(this.blocks[0].material[0].map=s),c>=o*5&&(this.blocks[1].material[0].map=this.texture("white",e,n)),this.canvas.dataset.turnProgress=l.toFixed(4)},{linear:!0});for(const l of this.sheets)l.visible=!1;this.setSpread(e,t,n),this.setMotion("open"),this.dirty=!0}rotateInspection(e,t){if(this.opened)return;const n=Math.hypot(e,t);if(!n)return;const r=2*Math.PI/Math.max(320,Math.min(this.canvas.clientWidth*.9,600));this.bookMount.quaternion.premultiply(new Pi().setFromAxisAngle(new D(t,e,0).normalize(),n*r)).normalize(),this.book.updateWorldMatrix(!0,!0);const s=new Fr().setFromObject(this.clothCase.mesh);this.bookMount.position.z+=Math.max(0,-.8-s.min.z),this.dirty=!0}resetInspection(){this.bookMount.quaternion.identity(),this.bookMount.position.set(0,0,0),this.dirty=!0}setPaused(e){this.paused=e,this.lastTick=performance.now()}startCompletionSparkle(){var e;this.completionPlayed||((e=this.page)==null?void 0:e.id)!=="castle"||(this.completionPlayed=!0,this.completion={elapsed:0,started:!1},this.completionProgress.value=0,this.canvas.dataset.completionEffect="active",this.dirty=!0)}stopCompletionSparkle(){this.completion&&(this.completion=null,this.completionProgress.value=-1,this.canvas.dataset.completionEffect="done",this.dirty=!0)}updateCompletionSparkle(e){const t=this.completion;if(!(!t||document.hidden||this.paused||this.animation)){if(t.started?t.elapsed+=e:t.started=!0,t.elapsed>=ls.duration){this.stopCompletionSparkle();return}this.completionProgress.value=t.elapsed/ls.duration,this.dirty=!0}}canCachePageFilm(){var e;return this.supportsFilmCache&&this.mediaTexture((e=this.page)==null?void 0:e.id)&&this.opened&&this.progress===1&&this.bindingMotion==="open"&&!this.animation&&!this.framing&&!this.hint&&!this.sheets.some(t=>t.visible)}tick(e){var s,a;const t=Math.max(0,e-(this.lastTick??e));this.lastTick=e;const n=this.bindingMotion==="turning"?this.animation:null,r=n?n.duration-n.elapsed:1/0;if(this.animation&&!this.paused&&!document.hidden){const o=this.animation;o.elapsed+=Math.min(t,Math.max(0,e-o.started));const l=o.duration?Math.min(1,o.elapsed/o.duration):1;o.update(o.linear?l:Xr(l)),o.paint&&(this.renderer.shadowMap.needsUpdate=!0,this.dirty=!0),l===1&&(this.animation=null,o.resolve(!0))}this.updatePageHint(t),this.updateCompletionSparkle(t),(s=this.pageFilm)!=null&&s.tick()&&(this.updatePageFilmMaps(),this.dirty=!0),(a=this.journeyChapter)!=null&&a.tick()&&(this.updatePageFilmMaps(),this.dirty=!0),document.hidden||this.updateReadingFrame(t,!1,r),this.dirty&&(this.canCachePageFilm()?(this.canvas.dataset.renderPath="film-cache",this.filmCompositor??(this.filmCompositor=new Sx(this.renderer,this.blocks,{background:[this.table,this.contactShadow,this.ribbon],foreground:this.book.children.filter(o=>o!==this.ribbon),completionProgress:this.completionProgress})),this.filmCompositor.render(this.scene,this.camera,this.filmMap.value)):(this.canvas.dataset.renderPath="physical",this.renderer.render(this.scene,this.camera)),this.canvas.dataset.drawCalls=String(this.renderer.info.render.calls),this.canvas.dataset.triangles=String(this.renderer.info.render.triangles),this.canvas.dataset.textures=String(this.renderer.info.memory.textures),this.dirty=!1,this.canvas.dataset.renderCount=String((Number(this.canvas.dataset.renderCount)||0)+1),this.hint&&this.hint.started===null&&!this.animation&&(this.hint.started=e)),this.frame=requestAnimationFrame(this.tick)}}const qn={theme:{sources:["theme-soft.webm","theme-soft.m4a"],volume:.42,duringDrawing:.28,fade:.12,edgeFade:.02},pencil:{sources:["castle-page-audio.m4a","castle-page-audio.flac"],volume:.85,drift:.1,endFade:.04}},Zx=i=>`/peirytale-website/assets/${i}`;function Jx(i){const e=Math.min(Math.round(i.sampleRate*qn.theme.edgeFade),Math.floor(i.length/2));for(let t=0;t<i.numberOfChannels;t++){const n=i.getChannelData(t);for(let r=0;r<e;r++){const s=Math.sin(r/Math.max(1,e-1)*Math.PI/2)**2;n[r]*=s,n[n.length-1-r]*=s}}}class Kx{constructor(e=()=>{}){this.enabled=!1,this.onChange=e,this.abort=new AbortController,this.themeOffset=0,this.fadingSources=new Set;const t=(r,s)=>document.addEventListener(r,s,{signal:this.abort.signal});t("visibilitychange",()=>{var r;this.enabled&&!document.hidden&&((r=this.context)==null||r.resume().then(()=>this.sync()).catch(()=>this.emit())),this.sync()});const n=r=>{var s,a,o,l;(a=(s=r.target).closest)!=null&&a.call(s,"[data-action=music]")||this.enabled&&((o=this.context)==null?void 0:o.state)!=="running"&&((l=this.context)==null||l.resume().then(()=>this.sync()).catch(()=>this.emit()))};t("pointerdown",n),t("keydown",n)}get themeTime(){var n;const e=this.themeOffset+(this.themeSource?this.context.currentTime-this.themeStarted:0),t=((n=this.themeSource)==null?void 0:n.buffer)||this.themeBuffer;return t?e%t.duration:0}get state(){var t,n,r;const e=!!(this.enabled&&this.themeSource&&!document.hidden&&((t=this.context)==null?void 0:t.state)==="running");return{enabled:this.enabled,playing:e||!!this.source,themePlaying:e,pencilPlaying:!!this.source,themeTime:this.themeTime,themeDuration:((n=this.themeBuffer)==null?void 0:n.duration)||0,themeAsset:this.themeAsset||"",context:((r=this.context)==null?void 0:r.state)||"idle"}}emit(){this.disposed||this.onChange(this.state)}prepareContext(){const e=window.AudioContext||window.webkitAudioContext;return e?(this.context||(this.context=new e({sampleRate:48e3}),this.context.addEventListener("statechange",()=>{this.sync(),this.emit()},{signal:this.abort.signal})),!0):!1}async prepare(){this.prepareContext()&&await this.loadTheme()}setEnabled(e){this.enabled=e,e&&this.prepareContext()&&this.context.resume().then(()=>{this.sync(),this.emit()}).catch(()=>this.emit()),this.sync(),this.emit()}async decode(e){for(const t of e)try{const n=await fetch(Zx(t),{signal:this.abort.signal});if(!n.ok)throw Error("Audio unavailable");const r=await this.context.decodeAudioData(await n.arrayBuffer());return this.disposed?null:{buffer:r,name:t}}catch(n){if(this.disposed||n.name==="AbortError")return null}return null}loadTheme(){return this.themeBuffer?Promise.resolve():this.themePromise?this.themePromise:(this.themePromise=(async()=>{const e=await this.decode(qn.theme.sources);if(!this.disposed){if(!e)throw Error("Theme unavailable");this.themeBuffer=e.buffer,this.fullThemeAsset=e.name,Jx(this.themeBuffer),this.sync(),this.emit()}})(),this.themePromise.catch(e=>{throw this.themePromise=null,e}))}syncTheme(){if(this.disposed)return;const e=this.context;if(!(this.enabled&&!document.hidden&&(e==null?void 0:e.state)==="running")){this.stopTheme(document.hidden);return}if(!this.themeBuffer){this.loadTheme().catch(()=>{});return}const n=this.themeBuffer;if(!this.themeSource){this.themeAsset=this.fullThemeAsset;const s=e.createBufferSource(),a=e.createGain();s.buffer=n,s.loop=!0,a.gain.setValueAtTime(0,e.currentTime),s.connect(a),a.connect(e.destination),this.themeSource=s,this.themeGain=a,this.themeStarted=e.currentTime,s.start(0,this.themeOffset%s.buffer.duration),s.onended=()=>{s.disconnect(),a.disconnect(),this.fadingSources.delete(s),this.themeSource===s&&(this.themeSource=null,clearInterval(this.themeClock),this.emit()),this.suspendWhenIdle()},clearInterval(this.themeClock),this.themeClock=setInterval(()=>this.emit(),250),this.emit()}const r=this.source?qn.theme.duringDrawing:qn.theme.volume;this.themeGainTarget!==r&&(this.themeGainTarget=r,this.themeGain.gain.setTargetAtTime(r,e.currentTime,qn.theme.fade))}stopTheme(e=!1){const t=this.themeSource;if(!t)return;this.themeOffset=this.themeTime,this.themeSource=null;const n=this.themeGain;this.themeGain=null,this.themeGainTarget=null,clearInterval(this.themeClock),n.gain.cancelScheduledValues(this.context.currentTime),n.gain.setValueAtTime(n.gain.value,this.context.currentTime),n.gain.linearRampToValueAtTime(0,this.context.currentTime+(e?0:.1)),this.fadingSources.add(t),t.stop(this.context.currentTime+(e?0:.12)),this.emit()}loadPencil(){return this.buffer?Promise.resolve():this.pencilPromise?this.pencilPromise:(this.pencilPromise=(async()=>{const e=await this.decode(qn.pencil.sources);if(!this.disposed){if(!e)throw Error("Pencil audio unavailable");this.buffer=e.buffer,this.sync()}})(),this.pencilPromise.catch(e=>{throw this.pencilPromise=null,e}))}bind(e){this.video=e,e.muted=!0;const t=(n,r)=>e.addEventListener(n,r,{signal:this.abort.signal});for(const n of["pause","waiting","seeking","ended","emptied"])t(n,()=>{this.running=!1,this.stopPencil(),this.syncTheme()});for(const n of["playing","seeked"])t(n,()=>{this.running=!e.paused&&e.readyState>=3,this.sync()});t("timeupdate",()=>this.sync()),t("ratechange",()=>{this.stopPencil(),this.sync()})}stopPencil(e=!1){const t=this.source;if(!t)return;this.source=null;const n=this.gain;n.gain.setTargetAtTime(0,this.context.currentTime,.008),this.fadingSources.add(t),t.stop(this.context.currentTime+(e?0:.04)),t.onended=()=>{t.disconnect(),n.disconnect(),this.fadingSources.delete(t),this.suspendWhenIdle()},this.emit()}sync(){if(this.disposed)return;const e=this.video,t=this.context;if(!this.enabled||!this.running||!e||e.paused||e.ended||document.hidden||(t==null?void 0:t.state)!=="running"){this.stopPencil(document.hidden),this.syncTheme(),this.suspendWhenIdle();return}if(!this.buffer){this.loadPencil().catch(()=>{}),this.syncTheme();return}const n=e.playbackRate||1,r=e.currentTime/n,s=(e.duration-e.currentTime)/n;if(r>=this.buffer.duration||s<=.005){this.stopPencil(),this.syncTheme();return}if(this.source&&Math.abs(this.offset+(t.currentTime-this.started)-r)<qn.pencil.drift){this.syncTheme();return}this.stopPencil();const a=t.createBufferSource(),o=t.createGain();if(a.buffer=this.buffer,a.playbackRate.value=1,o.gain.setValueAtTime(0,t.currentTime),o.gain.linearRampToValueAtTime(qn.pencil.volume,t.currentTime+Math.min(.015,s/2)),Number.isFinite(s)){const l=Math.min(qn.pencil.endFade,s/2);o.gain.setValueAtTime(qn.pencil.volume,t.currentTime+s-l),o.gain.linearRampToValueAtTime(0,t.currentTime+s)}a.connect(o),o.connect(t.destination),this.source=a,this.gain=o,this.offset=r,this.started=t.currentTime,a.start(0,r),a.onended=()=>{a.disconnect(),o.disconnect(),this.fadingSources.delete(a),this.source===a&&(this.source=null,this.syncTheme(),this.emit()),this.suspendWhenIdle()},this.syncTheme(),this.emit()}suspendWhenIdle(){var e;!this.disposed&&!this.enabled&&!this.source&&!this.themeSource&&!this.fadingSources.size&&((e=this.context)==null?void 0:e.state)==="running"&&this.context.suspend().catch(()=>{})}dispose(){var e;this.disposed=!0,this.abort.abort(),clearInterval(this.themeClock),this.stopTheme(!0),this.stopPencil(!0),this.themeBuffer=null,this.buffer=null,this.fadingSources.clear(),(e=this.context)==null||e.close()}}const qr=i=>Math.max(0,Math.min(1,i));class Qx{constructor(e){this.progress=0,this.leadRevealed=!1,this.root=document.createElement("div"),this.root.className="castle-prologue",this.root.hidden=!0,this.root.setAttribute("aria-hidden","true");const t=document.createElement("div");t.className="castle-prologue-verse",this.lines=Pl["zh-TW"].lines.map(()=>t.appendChild(document.createElement("span"))),this.root.append(t),e.append(this.root)}resetLead(){this.leadRevealed=!1}sync(e,t,n,r,s=0){const a=!!(e&&(e.state==="finished"||e.state==="fallback"));if(!n||a){this.progress=0,this.leadRevealed=!1,this.root.hidden=!0;return}s>=.98&&(this.leadRevealed=!0);const o=!!(e&&e.active&&e.frames>0&&e.duration>0&&Number.isFinite(e.duration)&&(e.state==="playing"||e.state==="waiting")),l=s>0||this.leadRevealed,c=o||l;if(this.root.hidden===c&&(this.root.hidden=!c),!c)return;if(this.root.lang!==t){const g=Pl[t];this.root.lang=t,this.lines.forEach((M,m)=>{M.textContent=g.lines[m]})}if(o){const g=e.presentedTime>=0?e.presentedTime:e.time;this.progress=Math.max(this.progress,qr(g/e.duration));const M=this.progress,p=qr(.5+(M-xx.verseChange)/.06);this.lines[0].style.opacity=String(1-p),this.lines[1].style.opacity=String(p);const x=this.leadRevealed?1:Math.max(s,qr(M/.035));this.root.style.opacity=String(Math.min(x,qr((1-M)/.045)))}else this.lines[0].style.opacity="1",this.lines[1].style.opacity="0",this.root.style.opacity=String(this.leadRevealed?1:qr(s));if(this.layout===r.layout)return;this.layout=r.layout;const h=r.pageProjection(),d=h([480,550]),u=h([890,550]),f=Math.min(Math.abs(u.x-d.x),d.x,r.width-d.x);this.root.style.setProperty("--verse-width",Math.max(1,f*2)+"px"),this.root.style.left=d.x+"px",this.root.style.top=d.y+"px"}}const Pd={figure:"guide-teacup.webp",standing:"guide-teacup-standing.webp"},jx={"zh-TW":{wear:"換上茶杯洋裝",restore:"換回制服",actorWear:"點選角色換上茶杯洋裝",actorRestore:"點選角色換回制服",wearing:"她換上了茶杯洋裝。",uniform:"她換回了制服。"},en:{wear:"Wear the teacup dress",restore:"Change back into uniform",actorWear:"Dress the guide in the teacup dress",actorRestore:"Change the guide back into uniform",wearing:"She is wearing the teacup dress.",uniform:"She is back in uniform."}},eS={castlePlaying:["castle-guide.webp","castle-guide-flow.webp","guide-rig-repair.webp","guide-run-parts.webp","workshop-source.webp","workshop-room.webp",Pd.figure,"journey-page.webp"]},tS={"zh-TW":{title:"正在書寫童話",detail:"一起走入我們的故事",ready:"準備完成",error:"載入時遇到問題，請檢查網路連線。",retry:"重新載入"},en:{title:"Preparing your story",detail:"Preparing the storybook and castle illustration",ready:"Ready",error:"Unable to load the story. Please check your connection.",retry:"Try again"}},nS=i=>`/peirytale-website/assets/${i}`;class iS{constructor(){this.abort=new AbortController,this.stages=new Map,this.urls=new Map,this.cache=new Map}async fetchBytes(e,t=this.abort.signal){const n=await fetch(nS(e),{signal:t});if(!n.ok)throw Error(`Unable to load ${e}`);return n.blob()}load(e,t){if(!this.cache.has(e)){const n=this.fetchBytes(e,t).catch(r=>{throw this.cache.delete(e),r});this.cache.set(e,n)}return this.cache.get(e)}async videoURL(e){const t=AbortSignal.any([this.abort.signal,AbortSignal.timeout(25e3)]),n=await this.load(e,t);if(this.abort.signal.aborted)throw this.abort.signal.reason;return this.urls.has(e)||this.urls.set(e,URL.createObjectURL(n)),this.urls.get(e)}prepareVideo(e){return Object.fromEntries(e.map(t=>[t,this.videoURL(t).catch(()=>null)]))}startStage(e){if(this.stages.has(e))return this.stages.get(e);const t=(async()=>{for(const n of eS[e]||[]){if(this.abort.signal.aborted)return;try{await this.load(n)}catch{}}})();return this.stages.set(e,t),t}dispose(){this.abort.abort();for(const e of this.urls.values())URL.revokeObjectURL(e);this.urls.clear()}}const Qr={size:[960,672],atlas:"castle-guide.webp",flowAtlas:"castle-guide-flow.webp",repairAtlas:"guide-rig-repair.webp",runAtlas:"guide-run-parts.webp",approach:2,settle:0,push:3.4,normalize:.65,invitationAngle:Math.PI/4,pairedDoor:{match:.38,anticipation:.11,joinSpeed:1.05},cornerRadius:4,arrivalSlowdown:.12,perspectiveSpeedPower:4,entryClip:[42,32,926,637],route:[[465,798,156],[465,653,156],[525,608,135],[485,573,118],[485,546,111]],facing:6,running:{turnWindow:.28,lean:.025},door:[484.2,494],lighting:{core:[1.82,1.48,1.08],edge:[1.34,1.43,1.42],range:1050,strength:3.4,veilStart:.72},hitPolygon:[[218,558],[218,333],[244,261],[283,149],[283,105],[363,105],[363,170],[391,170],[483,80],[483,24],[580,24],[580,83],[515,83],[603,205],[666,181],[666,129],[755,129],[755,181],[696,181],[744,288],[744,558]]},Zh={"zh-TW":{enter:"跟著她走向城堡，推開故事之門",running:"她正沿著小路跑向城堡。",pushing:"她推開了城堡的門，金色暖光從門內灑出。",lit:"暖光照亮了故事。"},en:{enter:"Follow her to the castle and open the story door",running:"She runs along the path toward the castle.",pushing:"She pushes the castle door open, letting warm golden light spill out.",lit:"Warm light fills the story."}},rS=413,sS=350,aS=[28,17],oa={anchorX:rS,span:sS,nearShift:aS};function jr([i,e]){const t=(oa.anchorX-i)/oa.span;return[i+t*oa.nearShift[0],e+t*oa.nearShift[1]]}const $n={sourceSize:[1445,1088],crop:[42,42,1360,952],size:[960,672],assets:["workshop-source.webp","workshop-room.webp",Pd.figure],transition:{hold:.28,turn:1.25,clear:.85},floor:[[90,804],[437,690],[768,712],[1070,774],[1352,847],[1352,892],[1318,936],[1190,972],[170,968],[92,892]],obstacles:[[[57,790],[76,774],[117,785],[125,802],[120,811],[99,810],[62,804]].map(jr),[[436,690],[685,682],[756,722],[722,772],[474,784]],[[768,686],[1100,724],[1070,774],[768,735]],[[1068,752],[1373,799],[1352,847],[1068,800]]],entry:[722,928],cell:16,surfaces:[{id:"left-wall",points:[[30,25,-330],[680,25,-330],[680,715,-120],[30,820,-120]]},{id:"right-wall",points:[[680,25,-330],[1385,25,-330],[1385,835,-120],[680,715,-120]]},{id:"floor",points:[[90,804,-120],[437,690,-120],[768,712,-120],[1070,774,-120],[1352,847,-120],[1352,976,320],[373,976,320]]},{id:"table-top",points:[[431,489,-25],[670,514,-25],[766,551,70],[683,609,70],[446,548,70]]},{id:"shelf-back",points:[[796,258,-48],[1083,277,-48],[1083,656,-48],[796,619,-48]]},{id:"shelf-top",points:[[785,363,30],[1086,394,30],[1086,418,65],[785,389,65]]},{id:"shelf-middle",points:[[785,492,30],[1086,522,30],[1086,544,65],[785,515,65]]},{id:"shelf-lower",points:[[785,613,30],[1086,644,30],[1086,665,65],[785,635,65]]},{id:"shelf-case",points:[[768,225,12],[797,239,12],[797,671,12],[1084,710,12],[1084,264,12],[1116,278,12],[1116,750,12],[770,703,12]]},{id:"fabric-bin",points:[[1068,686,175],[1372,727,175],[1372,798,175],[1345,836,240],[1068,777,240]]}]},At=(i,e,t,n,r,s,a=100,o={})=>({id:i,kind:e,label:{"zh-TW":t,en:n},polygon:r,approach:s,depth:a,thickness:e==="book"?8:e==="fabric"?12:e==="machine"?23:3,visual:{asset:"workshop-source.webp",mapping:"source-projection"},...o}),oS=[At("dress-teacups","dress","茶杯圖案洋裝","Teacup dress",[[164,394],[185,394],[204,405],[232,418],[252,447],[253,469],[239,487],[220,487],[220,511],[242,561],[284,657],[291,687],[278,705],[237,715],[167,720],[103,706],[72,692],[77,667],[103,580],[130,514],[136,490],[112,491],[95,479],[92,453],[107,424],[136,411]].map(jr),jr([320,777]),110),At("dress-patchwork","dress","想像中的吊帶洋裝","The pinafore I imagined",[[238,375],[247,369],[255,373],[265,404],[305,402],[307,373],[318,367],[321,375],[319,403],[326,416],[321,456],[317,469],[331,493],[348,540],[367,599],[377,622],[365,634],[334,640],[307,643],[284,646],[270,603],[252,551],[228,499],[221,486],[240,484],[252,467],[253,452],[246,430],[235,411],[249,406]].map(jr),jr([382,755]),103),At("sewing-machine","machine","裁縫機","Sewing machine",[[512,460],[517,444],[531,434],[576,435],[611,439],[625,444],[625,431],[627,423],[645,423],[650,430],[646,446],[648,449],[665,461],[678,482],[681,540],[667,553],[525,534],[518,522],[543,518],[548,499],[550,484],[526,482],[515,475]],[712,802],120),At("book-cakes","book","藍底午茶書本","Tea on blue book",[[809,259],[880,269],[879,378],[801,367]],[760,802],63),At("book-patchwork","book","草莓拼被書本","Strawberry patchwork book",[[897,264],[980,278],[974,385],[887,378]],[799,807],65),At("book-garden","book","玫瑰花譜書本","Rose garden book",[[992,276],[1079,287],[1070,396],[982,386]],[853,821],67),At("book-blue-stripe","book","草莓格窗書本（中層左）","Strawberry windows book (middle left)",[[799,407],[823,394],[824,487],[800,491]],[776,811],65),At("book-peach","book","粉紫午茶書本（中層）","Tea on lilac book (middle shelf)",[[825,408],[850,398],[848,494],[824,491]],[795,815],67),At("book-rose-stripe","book","粉紫貓咪書本（中層）","Cats in lilac stripes book (middle shelf)",[[852,411],[879,400],[876,497],[850,495]],[816,818],69),At("book-strawberry","book","草莓格窗書本（中層中）","Strawberry windows book (middle center)",[[881,413],[907,406],[903,500],[878,498]],[837,823],71),At("book-flowers","book","玫瑰花譜書本（中層）","Rose garden book (middle shelf)",[[909,416],[937,411],[934,504],[905,502]],[859,827],73),At("book-violet","book","淡紫小方格書本（中層）","Lavender keepsakes book (middle shelf)",[[940,420],[966,414],[964,507],[937,505]],[881,833],75),At("book-sky","book","藍底花影書本（中層）","Indigo flowers book (middle shelf)",[[969,423],[994,417],[995,510],[967,508]],[904,837],77),At("book-lilac","book","淡紫小方格書本（下層）","Lavender keepsakes book (lower shelf)",[[797,533],[825,516],[824,613],[797,610]],[780,813],75),At("book-daisy","book","藍底花影書本（下層）","Indigo flowers book (lower shelf)",[[826,535],[850,520],[848,615],[825,614]],[801,818],77),At("book-pink-stripe","book","粉紫貓咪書本（下層）","Cats in lilac stripes book (lower shelf)",[[853,539],[878,525],[876,619],[850,617]],[823,822],79),At("book-red","book","紅白布拼圖書本","Red and cream patchwork book",[[880,542],[906,529],[904,622],[878,619]],[845,827],81),At("book-raspberry","book","粉紫午茶書本（下層）","Tea on lilac book (lower shelf)",[[908,545],[936,532],[931,625],[906,623]],[866,831],83),At("book-check","book","草莓格窗書本（下層）","Strawberry windows book (lower shelf)",[[938,546],[962,535],[958,628],[934,626]],[888,836],85),At("book-horizontal-pink","book","平放的粉紫午茶書本","Lying tea on lilac book",[[976,573],[1086,586],[1084,611],[970,598],[966,587]],[938,848],88),At("book-horizontal-floral","book","平放的玫瑰花譜書本","Lying rose garden book",[[968,599],[1084,612],[1080,642],[965,626],[961,614]],[956,854],87),At("fabric-strawberry","fabric","草莓圖案布捲","Strawberry fabric roll",[[1138,468],[1142,464],[1157,462],[1158,453],[1161,448],[1170,446],[1182,449],[1191,453],[1193,457],[1191,466],[1189,472],[1197,472],[1200,476],[1198,487],[1153,707],[1100,695],[1134,485]],[1048,843],125,{axis:[1127,700]}),At("fabric-cats","fabric","貓咪圖案布捲","Cat-pattern fabric roll",[[1200,477],[1206,474],[1212,474],[1213,462],[1216,457],[1227,457],[1240,461],[1247,465],[1248,469],[1245,482],[1256,482],[1258,486],[1212,721],[1154,708],[1198,486]],[1135,868],128,{axis:[1183,714]}),At("fabric-navy","fabric","深藍花卉布捲","Navy floral fabric roll",[[1258,488],[1264,483],[1269,483],[1271,469],[1274,465],[1285,465],[1298,469],[1303,473],[1304,478],[1301,489],[1309,490],[1311,494],[1268,733],[1213,721],[1256,496]],[1220,886],131,{axis:[1241,727]}),At("fabric-rose","fabric","玫瑰花卉布捲","Rose floral fabric roll",[[1310,493],[1316,488],[1325,488],[1326,478],[1330,474],[1340,474],[1353,478],[1358,482],[1357,488],[1355,495],[1366,496],[1368,500],[1337,725],[1309,741],[1269,733]],[1296,913],134,{axis:[1299,738]})],va={"zh-TW":{title:"Departure - 裁夢工坊",description:"手繪工坊裡，三件洋裝掛在左側；窗邊是裁縫機，藍色書架與四捲布在右側。點選物件，她會跑到物件前方。",ready:"光退去，裁夢工坊出現在書頁上。",entering:"她從書頁下方跑進工坊。",actorReady:"她在工坊下方停下了。",nextCornerLabel:"點擊右下角摺頁，前往下一頁：旅程還在繼續",nextCornerAnnounce:"四個角落都逛完了，右下角摺頁已掀起，點擊可前往旅程還在繼續。",guide:"工坊裡的角色",floor:"在地板上移動角色",floorHelp:"點選地板即可跑過去；聚焦此按鈕後，可用方向鍵移動，Home、Page Up、End、Page Down 斜向移動。",floorMoving:"她正跑向那裡。",floorArrived:"她到了。",moving:"正跑向：",arrived:"已到達：",choose:"探索工坊物件",selected:"已選取：",close:"收起物件說明",return:"回到城堡",loading:"工坊載入中…",error:"工坊尚未載入完成。",retry:"重新載入工坊",hint:"可點選洋裝、裁縫機、書本與布捲",kind:{dress:"洋裝",machine:"裁縫機",book:"書本",fabric:"布捲"},detail:{dress:"看看洋裝上的手繪花紋。",machine:"窗邊的裁縫機，等候下一個故事。",book:"從書架取出一點靈感。",fabric:"看看這捲布的花色。"}},en:{title:"Departure - Atelier of Dreams",description:"Three dresses hang at the left of the hand-drawn workshop. A sewing machine sits by the window; a blue bookcase and four fabric rolls stand at the right. Select an object and she will run over to it.",ready:"The light clears, revealing the Atelier of Dreams on the pages.",entering:"She runs into the workshop from the bottom of the pages.",actorReady:"She stops near the bottom of the workshop.",nextCornerLabel:"Click the curled bottom-right corner to turn to the next page: The journey continues",nextCornerAnnounce:"All four corners explored. The bottom-right page corner has lifted to continue the journey.",guide:"The workshop guide",floor:"Run across the workshop floor",floorHelp:"Click the floor to run there. When this button has focus, use arrow keys; Home, Page Up, End and Page Down move diagonally.",floorMoving:"She runs over there.",floorArrived:"She has arrived.",moving:"Running to: ",arrived:"Arrived at: ",choose:"Explore workshop objects",selected:"Selected: ",close:"Close object description",return:"Return to castle",loading:"Loading the workshop…",error:"The workshop could not finish loading.",retry:"Try loading the workshop again",hint:"Explore the dresses, sewing machine, books and fabric",kind:{dress:"Dress",machine:"Sewing machine",book:"Book",fabric:"Fabric roll"},detail:{dress:"Take a closer look at the hand-drawn pattern on the dress.",machine:"The sewing machine by the window awaits the next story.",book:"A little inspiration from the bookshelf.",fabric:"Take a closer look at the pattern on this fabric roll."}}},Ld=([i,e])=>[(i-$n.crop[0])/$n.crop[2]*$n.size[0],(e-$n.crop[1])/$n.crop[3]*$n.size[1]],Yi={fadeIn:500,hold:1350,castleHold:2700,workshopHold:2400,fadeOut:550,castleVerseLeadStart:2450,castleVerseLeadDuration:600,journeyLeadDuration:1100},Dd=i=>i==="castle"?Yi.castleHold:i==="workshop"?Yi.workshopHold:Yi.hold,lS=i=>Yi.fadeIn+Dd(i)+Yi.fadeOut,Jh={castle:{number:"1","zh-TW":{name:"prologue",label:"1 / prologue",line:"日常，也值得寫成童話"},en:{name:"prologue",label:"1 / prologue",line:"Everyday life deserves a fairytale, too"}},workshop:{number:"2","zh-TW":{name:"departure",label:"2 / departure",line:"推開門扉，朝心裡的光出發"},en:{name:"departure",label:"2 / departure",line:"Step through the door, toward the light within"}},journey:{number:"3",persistLabel:!0,"zh-TW":{name:"onward",label:"3 / onward",line:""},en:{name:"onward",label:"3 / onward",line:""}}},Do=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function cS(i,e){var s;const t=i.dataset.readingPortrait==="true";if(e){const a=e.pageProjection(),o=[[8,8],[952,8],[952,664],[8,664]].map(a),l=Math.min(...o.map(u=>u.x)),c=Math.min(...o.map(u=>u.y)),h=Math.max(...o.map(u=>u.x))-l,d=Math.max(...o.map(u=>u.y))-c;if(t&&h>e.width+1){const u=Math.max(54,c);return{left:0,top:u,width:e.width,height:Math.min(e.height-u-64,d)}}return{left:l,top:c,width:h,height:d}}const n=(s=i.querySelector(".spread"))==null?void 0:s.getBoundingClientRect();if(!n)return null;const r=i.getBoundingClientRect();if(t&&n.width>r.width+1){const a=Math.max(54,n.y-r.y);return{left:0,top:a,width:r.width,height:Math.min(r.height-a-64,n.height)}}return{left:n.x-r.x,top:n.y-r.y,width:n.width,height:n.height}}class hS{constructor(e,t,n,r){this.stage=e,this.book=t,this.lang=n,this.announce=r,this.root=document.createElement("div"),this.root.id="chapter-intro",this.root.hidden=!0,this.root.setAttribute("aria-live","polite"),e.append(this.root),this.chapterId=null,this.renderedKey=null,this.active=!1,this.elapsed=0,this.frame=0,this.last=null,this.manual=!1,this.onDone=null,this.onProgress=null,this.paused=!1}duration(){return lS(this.chapterId)}opacityAt(e){const{fadeIn:t,fadeOut:n}=Yi,r=Dd(this.chapterId);return e<=0?0:e<t?Do(e/t):e<t+r?1:e<t+r+n?1-Do((e-t-r)/n):0}castleVerseLeadAt(e){if(this.chapterId!=="castle")return 0;const{castleVerseLeadStart:t,castleVerseLeadDuration:n}=Yi;return e<=t?0:Do((e-t)/n)}start(e,{quiet:t=!1,onProgress:n=null,onDone:r=()=>{}}={}){var l;this.cancel();const s=Jh[e];if(!s){r();return}if(t){this.root.dataset.chapter=e,this.root.dataset.state="done",r();return}this.chapterId=e,this.active=!0,this.manual=!1,this.paused=!1,this.elapsed=0,this.last=null,this.onProgress=n,this.onDone=r,this.render(),this.root.hidden=!1,this.root.dataset.chapter=e,this.root.dataset.state="showing",this.root.style.opacity="0",this.position();const a=s[this.lang()];(l=this.announce)==null||l.call(this,a.line?`${a.label} ${a.line}`:a.label);const o=c=>{if(!this.active||this.manual)return;if(this.paused||document.hidden){this.last=null,this.frame=requestAnimationFrame(o);return}const h=this.last==null?0:Math.min(100,Math.max(0,c-this.last));this.last=c;const d=this.duration();if(this.elapsed=Math.min(d,this.elapsed+h),this.applyFrame(),this.elapsed>=d){this.finish();return}this.frame=requestAnimationFrame(o)};this.frame=requestAnimationFrame(o)}applyFrame(){var e;this.root.style.opacity=String(this.opacityAt(this.elapsed).toFixed(4)),this.position(),(e=this.onProgress)==null||e.call(this,this.elapsed,this.castleVerseLeadAt(this.elapsed))}seek(e){if(!this.active)return;this.manual=!0,this.frame&&(cancelAnimationFrame(this.frame),this.frame=0);const t=this.duration();this.elapsed=Math.max(0,Math.min(t,e)),this.applyFrame(),this.elapsed>=t&&this.finish()}setPaused(e){this.paused=!!e,this.active&&(this.root.hidden=this.paused,this.paused||(this.last=null))}render(){if(!this.chapterId)return;const e=Jh[this.chapterId];if(!e)return;const t=this.lang(),n=`${this.chapterId}:${t}`;if(this.renderedKey===n)return;this.renderedKey=n;const r=e[t];this.root.lang=t,this.root.innerHTML=`<p class="chapter-intro-label" data-chapter-label>${r.label}</p>${r.line?`<h2 class="chapter-intro-heading" data-chapter-heading>${r.line}</h2>`:""}`}position(){if(this.root.hidden)return;const e=cS(this.stage,this.book);e&&(Object.assign(this.root.style,{left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`}),this.root.style.setProperty("--spread-w",`${e.width}px`),this.root.style.setProperty("--spread-h",`${e.height}px`))}finish(){if(!this.active)return;const e=this.onDone,t=this.onProgress;this.elapsed=this.duration(),t==null||t(this.elapsed,this.castleVerseLeadAt(this.elapsed)),this.stopTimer(),this.active=!1,this.onDone=null,this.onProgress=null,this.root.hidden=!0,this.root.style.opacity="0",this.root.dataset.state="done",e==null||e()}cancel(){this.stopTimer(),this.active=!1,this.chapterId=null,this.renderedKey=null,this.onDone=null,this.onProgress=null,this.elapsed=0,this.manual=!1,this.paused=!1,this.root.hidden=!0,this.root.style.opacity="0",this.root.dataset.state="idle",delete this.root.dataset.chapter}stopTimer(){this.frame&&(cancelAnimationFrame(this.frame),this.frame=0),this.last=null}dispose(){this.cancel(),this.root.remove()}}const Ls=2,vt=3,ft=4,Mn=5,ka=document.querySelector("#app"),uS=(i,e)=>{try{return localStorage.getItem(i)||e}catch{return e}},dS=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},fS=new URLSearchParams(location.search);let Fe=fS.get("lang")||uS("peiry-language","zh-TW");Jt[Fe]||(Fe="zh-TW");const Id=matchMedia("(prefers-reduced-motion: reduce)");let Ge=Id.matches,ve=-1,yn=-1,Ft=!1,Qe=!1,ot=!1,Wi=0,ln=0,O,Xt,hn,Ts=!1,_e,Kh,_t,Io,Je,W,kt,_n,Qh,di=!1,Dl=!1,Ut=!1,ke,on,Uo,wn,jh,Rt,Un="idle",xa=null,oi=0,Ri=location.hash==="#workshop",Tr=null,Il=!1,br=0;const Tn=new Kx(Od),la=document.querySelector("#loading-progress");function eu(i){i===void 0?la.removeAttribute("value"):la.value=i,la.parentElement.style.setProperty("--loading-fill",`${i===void 0?100:la.value}%`)}const vn=new iS,Pr=new URLSearchParams(location.search).has("rig-test"),uc=Pr||!1,No=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);ka.innerHTML='<main class="stage"><canvas id="world" aria-hidden="true"></canvas><div id="book-ui"></div><div class="rotation-arrows" aria-hidden="true"><svg class="rotation-arrow left" viewBox="0 0 64 72"><defs><linearGradient id="arrow-ink" x1="0" y1="0" x2="1" y2="1"><stop class="arrow-stop-a" stop-color="#e593b5"/><stop class="arrow-stop-b" offset=".52" stop-color="#c3a4e8"/><stop class="arrow-stop-c" offset="1" stop-color="#8bb8ee"/></linearGradient></defs><path d="M51 11C27 13 16 25 16 39c0 10 6 16 17 19"/><path d="m25 50 9 9-12 3"/></svg><svg class="rotation-arrow right" viewBox="0 0 64 72"><path d="M51 11C27 13 16 25 16 39c0 10 6 16 17 19"/><path d="m25 50 9 9-12 3"/></svg></div><div id="cover-copy" class="cover-heading"></div><button id="open-prompt" class="open-book" data-action="open"></button><p id="announcement" class="sr-only" aria-live="polite"></p></main>';const We=document.querySelector("#world"),bt=document.querySelector("#book-ui"),zi=document.querySelector("#cover-copy"),es=document.querySelector("#open-prompt"),pS=document.querySelector(".rotation-arrows"),lt=We.parentElement,Vn=document.createElement("button"),Nr=document.createElement("p"),gn=document.createElement("div");gn.className="castle-film-loading";gn.hidden=!0;gn.setAttribute("role","status");gn.innerHTML='<span></span><div class="loading-meter" aria-hidden="true"><span class="loading-rainbow"></span></div>';lt.append(gn);Vn.className="reading-toggle";Vn.dataset.action="reading-view";Vn.hidden=!0;Nr.id="reading-help";Nr.className="sr-only";lt.append(Vn,Nr);const wr=new Qx(lt),mS=new Map(oS.map(({id:i,polygon:e})=>{const t=e.map(n=>Ld(n)[0]/$n.size[0]);return[i,[Math.min(...t),Math.max(...t)]]}));let $i=!1,Li=null,Ud;const tu=i=>i===Ls;function za(i){lt.dataset.readingPortrait==="true"!==i&&(lt.dataset.readingPortrait=String(i));const e=!!(i&&$i);lt.dataset.readingOverview==="true"!==e&&(lt.dataset.readingOverview=String(e));const t=(W==null?void 0:W.mode)==="workshop"?W.actor:null,n=!O||(t==null?void 0:t.state)==="idle"||(t==null?void 0:t.state)==="moving";let r=null;i&&!Ft&&(tu(ve)&&(!Qe||tu(yn))&&(r="text"),ve===vt&&(!Qe||Il)&&(!O||_e!=null&&_e.complete&&!O.completion)&&(r="castle"),!Qe&&ve===ft&&(n?r="workshop":Il&&(r="castle")),!Qe&&ve===Mn&&(r="journey"));const s=!Ut||ot||!r||r==="castle"&&(Qe||ve===ft);Vn.hidden!==s&&(Vn.hidden=s);const a=Ic[Fe][$i?"detail":"overview"];Vn.textContent!==a&&(Vn.textContent=a);const o=Ic[Fe].pan;Nr.textContent!==o&&(Nr.textContent=o);const l={chapter:$i?null:r,instant:Ge||!Ut,center:Li};if(l.chapter==="workshop"){const c=(t==null?void 0:t.getPosition())||(_n==null?void 0:_n.getPoint())||$n.entry;l.subject=Ld(c)[0]/$n.size[0],l.object=mS.get((t==null?void 0:t.target)||(_n==null?void 0:_n.selected))}return l}function Nd({width:i,height:e,x:t,y:n,scale:r}){Ud={width:i,x:t};const s=r>1&&i>((O==null?void 0:O.width)??lt.clientWidth)+1;lt.dataset.readingPannable==="true"!==s&&(lt.dataset.readingPannable=String(s),s?Vn.setAttribute("aria-describedby",Nr.id):Vn.removeAttribute("aria-describedby")),bt.style.setProperty("--book-width",`${i}px`),bt.style.setProperty("--book-height",`${e}px`),bt.style.setProperty("--book-center-x",`${t}px`),bt.style.setProperty("--book-center-y",`${n}px`)}function Xi(){const i=lt.clientWidth,e=lt.clientHeight,t=za(Rs(i,e));if(t.chapter){const n=Math.min(.84*i,(e-160)*1.428571,943),r=Math.min(.588*i,e-160,660),s=ud(i,e,n,r,{...t,instant:!0},wa);Nd({width:n*s.scale,height:r*s.scale,x:i/2-(s.center-.5)*n*s.scale,y:e/2-s.lift,scale:s.scale})}else{lt.dataset.readingPannable="false",Vn.removeAttribute("aria-describedby");for(const n of["--book-width","--book-height","--book-center-x","--book-center-y"])bt.style.removeProperty(n)}_n==null||_n.position(),wn==null||wn.position(),on==null||on.position(),Rt==null||Rt.position()}const Fn=document.createElement("button");Fn.id="castle-enter";Fn.hidden=!0;Fn.dataset.action="castle-enter";ka.querySelector(".stage").append(Fn);let nu="idle",iu,Da=!1;function Di(i){if(!O)return;if(i){if(We.dataset.adventureState=i.state,We.dataset.adventureTime=i.time.toFixed(3),i.state===nu)return;nu=i.state,Va();const t={approaching:"running",pushing:"pushing",lit:"lit"}[i.state];t&&(document.querySelector("#announcement").textContent=Zh[Fe][t])}const e=Ut&&ve===vt&&!Qe&&!ot&&!Ft&&We.dataset.rigHandoff==="complete";if(e&&!Ge&&!(Je!=null&&Je.approachReady)&&Vd(),Fn.hidden=!e||!Ge&&!(Je!=null&&Je.approachReady)||!(Je!=null&&Je.loaded)||(W==null?void 0:W.mode)!=="castle",Fn.disabled=(Je==null?void 0:Je.state)!=="idle",Fn.setAttribute("aria-label",Zh[Fe].enter),Da&&!Fn.hidden&&!Fn.disabled&&(Da=!1,Je.start()),e&&iu!==O.layout){iu=O.layout;const t=Qr.hitPolygon.map(O.pageProjection()),n=t.map(c=>c.x),r=t.map(c=>c.y),s=Math.min(...n),a=Math.min(...r),o=Math.max(...n)-s,l=Math.max(...r)-a;Object.assign(Fn.style,{left:`${s}px`,top:`${a}px`,width:`${o}px`,height:`${l}px`,clipPath:`polygon(${t.map(c=>`${(c.x-s)/o*100}% ${(c.y-a)/l*100}%`).join(",")})`})}}function Va(){kt==null||kt.positionGuide(),O&&W&&O.pageFilm===W&&O.updatePageFilmMaps()}function Fd(){return Ut&&!Qe&&!ot&&!Ft&&(ve===ft||ve===vt&&(W==null?void 0:W.mode)==="castle")}let Fo=!1;function dc(){var t,n;if(!O)return;const i=ve===ft&&(W==null?void 0:W.mode)==="workshop"&&!W.hasRemainingHints()&&((n=(t=kt==null?void 0:kt.viewer)==null?void 0:t.layer)==null?void 0:n.hidden)!==!1&&W.actor.state!=="entering"&&W.actor.state!=="hidden";i&&!(ke!=null&&ke.loaded)&&Is().catch(console.warn);const e=Ut&&!Ge&&!Ft&&!Qe&&!ot&&(ve===Ls||i);O.setPageHint(e,i?260:void 0)}function Ul(i){if(O){if(i){We.dataset.workshopState;const e=We.dataset.workshopActorState;We.dataset.workshopState=i.mode,We.dataset.workshopLoading=String(i.loading),We.dataset.workshopError=i.error||"",We.dataset.workshopActorState=i.actorState,We.dataset.workshopActorTarget=i.actorTarget||"",We.dataset.workshopHintsRemaining=String(i.hintsRemaining??""),i.mode==="workshop"&&!Fo&&(Fo=!0,document.querySelector("#announcement").textContent=va[Fe].ready),i.mode==="workshop"&&i.actorState==="entering"&&e!=="entering"&&(document.querySelector("#announcement").textContent=va[Fe].entering),i.mode==="workshop"&&i.actorState==="idle"&&e==="entering"&&(document.querySelector("#announcement").textContent=va[Fe].actorReady);const t=i.dressed!==(We.dataset.workshopDressed==="true");i.mode==="workshop"&&!i.changing&&t&&(document.querySelector("#announcement").textContent=jx[Fe][i.dressed?"wearing":"uniform"]),i.changing||(We.dataset.workshopDressed=String(i.dressed)),i.mode==="castle"&&(Fo=!1)}Va(),Di(),kt==null||kt.sync(Fd()),dc()}}function Ha(){return Ut&&!Qe&&!ot&&!Ft&&ve===Mn}function ws(i){i&&O&&(We.dataset.journeyState=i.state,We.dataset.journeyTime=String(i.time),We.dataset.journeyOpacity=String(i.opacity));const e=O?(ke==null?void 0:ke.state)||"idle":(wn==null?void 0:wn.state)||"idle";on==null||on.sync({visible:Ha(),phase:e})}Fn.addEventListener("click",()=>Je==null?void 0:Je.start());We.addEventListener("bookresize",()=>{Di(),kt==null||kt.position(),on==null||on.position(),Rt==null||Rt.position()});bt.style.setProperty("--printed-label-top",`${In.layout.labelY/1408*100}%`);bt.style.setProperty("--printed-heading-top",`${In.layout.headingY/1408*100}%`);bt.style.setProperty("--printed-center",`${In.layout.x/1024*100}%`);bt.style.setProperty("--cover-image",'url("/peirytale-website/assets/storybook-cover.webp")');We.addEventListener("bookresize",({detail:i})=>{Nd(i),es.style.setProperty("--book-height",`${i.height}px`),pS.style.setProperty("--book-height",`${i.height}px`)});try{O=new $x(We,()=>document.documentElement.dataset.texture="ready"),O.getReadingView=za,document.documentElement.dataset.renderer="webgl"}catch(i){document.documentElement.dataset.renderer="fallback",document.documentElement.dataset.texture="ready",console.warn("WebGL unavailable; using accessible book pages.",i.message)}Rt=new hS(lt,O||null,()=>Fe,i=>document.querySelector("#announcement").textContent=i);uc&&(O&&(window.__peiryBook=O),window.__peiryChapterIntro=Rt);function Od(i){const e=bt.querySelector("[data-action=music]");if(e){const t=i.enabled?Jt[Fe].musicOff:Jt[Fe].musicOn;e.querySelector(".music-label").textContent=t,e.setAttribute("aria-label",t),e.setAttribute("aria-pressed",String(i.enabled))}typeof We<"u"&&(We.dataset.musicEnabled=String(i.enabled),We.dataset.musicPlaying=String(i.playing),We.dataset.musicContext=i.context,We.dataset.musicThemePlaying=String(i.themePlaying),We.dataset.musicPencilPlaying=String(i.pencilPlaying),We.dataset.musicThemeTime=i.themeTime.toFixed(3),We.dataset.musicThemeDuration=i.themeDuration.toFixed(3),We.dataset.musicThemeAsset=i.themeAsset)}function Nl(){return ve===vt&&!!O&&!Ge&&(!_e||!_e.complete)}function Bd(){const i=bt.querySelector("[data-action=next]");i&&(i.disabled=Qe||Nl()),We.dataset.nextLocked=String(Nl())}function fc(){if(!Nl()){if(O&&yn===vt&&!(W!=null&&W.visitedOnce)){if(ve!==vt||Qe)return;(!Je||Je.state==="idle")&&(Da=!0,Di());return}Cn(yn===Mn?-1:yn+1)}}let kd,zd=!1;const gS=new Promise(i=>{kd=i}),ru=()=>zd?Promise.resolve():Promise.race([ki(),gS]);function Ds(i=!1){return i||(zd=!0,kd()),Io??(Io=Promise.all([kn(()=>import("./controller-D9NhJpwt.js"),__vite__mapDeps([0,1])),kn(()=>import("./controller-BOaMBxZD.js"),__vite__mapDeps([2,3,4,5,1])),kn(()=>import("./chapter-BZOEunjQ.js"),__vite__mapDeps([6,7,8,4,5,3])),kn(()=>import("./ui-Cz2RkKcb.js"),__vite__mapDeps([9,10,11,7,12]))]).then(async([{CastleRig:e},{CastleAdventure:t},{WorkshopChapter:n},{WorkshopUI:r}])=>{_t=new e(O.renderer,()=>O.dirty=!0,()=>{We.dataset.rigActive=String(!!(_t!=null&&_t.active)),We.dataset.rigMode=(_t==null?void 0:_t.mode)||"loading"}),Pr&&(window.__peiryCastleRig=_t,window.__peiryBook=O);const s=[Qr.atlas,Qr.flowAtlas,Qr.repairAtlas,Qr.runAtlas],a=await Promise.all(s.map(o=>vn.load(o)));if(await ru(),vn.abort.signal.aborted||(Je=new t(_t,Di,...a),Pr&&(window.__peiryCastleAdventure=Je),await Je.ready,await ru(),vn.abort.signal.aborted))throw vn.abort.signal.reason;return Je.guide.prepareSources(),W=new n(Je,vn,Ul,Va),kt=new r(ka.querySelector(".stage"),O,W,()=>Fe,o=>document.querySelector("#announcement").textContent=o),Pr&&(window.__peiryWorkshop=W,window.__peiryWorkshopUI=kt),W.onTurn=MS,W.onReturn=()=>Cn(vt),W.onNextJourney=()=>Cn(Mn),W.onHintsChange=dc,W.onRetryDirect=()=>Cn(ft,{immediate:!0}),W.onIntro=()=>{ve!==ft||(W==null?void 0:W.mode)!=="intro"||Rt.start("workshop",{quiet:Ge,onDone:()=>{ve===ft&&(W==null?void 0:W.mode)==="intro"&&(W.beginWorkshopReveal(),Ul())}})},We.dataset.rigReady="true",_t}).catch(e=>{throw Io=null,Je==null||Je.dispose(),_t==null||_t.dispose(),Je=null,_t=null,e})),Io}async function Is(i=!1){return O?(Uo??(Uo=Promise.all([Ds(i),kn(()=>import("./chapter-mw5cqzVa.js"),__vite__mapDeps([13,14,4,3,5])),kn(()=>import("./ui-BNao5Kxt.js"),__vite__mapDeps([15,14,12]))]).then(async([,{JourneyChapter:e},{JourneyUI:t}])=>(ke=new e(O.renderer,vn,()=>(Je==null?void 0:Je.guide)||null,()=>{var n,r;return((r=(n=W==null?void 0:W.workshop)==null?void 0:n.dressAtlas)==null?void 0:r.image)||null},ws,()=>O==null?void 0:O.updatePageFilmMaps()),on=new t(lt,O,()=>Fe,n=>document.querySelector("#announcement").textContent=n),Pr&&(window.__peiryJourney=ke,window.__peiryJourneyUI=on),O.attachJourney(ke),await ke.prepare(),O.updatePageFilmMaps(),ke)).catch(e=>{throw Uo=null,e})),Uo):null}async function pc(i=!1){await Ds(i),await _t.ready,Je.material.uniforms.doorMasks.value=_t.masks,Vd()}function Vd(){const i=Je,e=()=>!i.disposed&&i.state==="idle"&&!i.renderer.getContext().isContextLost()&&(W==null?void 0:W.mode)==="castle"&&W.actor.state==="hidden";!(i!=null&&i.loaded)||i.approachReady||i.approachPreparation||!e()||i.prepareApproach(e).then(t=>{t&&Di()}).catch(t=>{console.warn("Castle preload unavailable.",t.message),i.disposed||(i.approachReady=!0,Di())})}let Oo;function mc(){return _t.nativeSource?Promise.resolve():(Oo??(Oo=Promise.all([_e.ready,pc()]).then(()=>_t.capture(_e.texture)).finally(()=>{Oo=null})),Oo)}async function _S(){var e;if(di)return;di=!0;const i=++br;try{if(await Promise.all([pc(),_e.ready]),i!==br||_t.disposed||_e.disposed||(_e.tick(),await _t.capture(_e.texture),i!==br)||!await new Promise(n=>{const r=()=>{if(i!==br||_t.disposed||_e.disposed){n(!1);return}if(ve===vt&&!Qe&&!ot&&!Ft&&O.bindingMotion==="open"&&!O.animation&&(!O.completion||Ge)){n(!0);return}requestAnimationFrame(r)};requestAnimationFrame(r)})||(Ge||await((e=Je.approachPreparation)==null?void 0:e.catch(()=>!1)),i!==br||_t.disposed||_e.disposed))return;O.attachPageFilm(W),_t.resume(),W.setActive(Ut&&ve===vt&&!Qe&&!ot&&!Ft,Ge),We.dataset.rigHandoff="complete",Di()}catch(t){di=!1,console.warn("Local castle animation unavailable; keeping completed artwork.",t.message)}}const vS=2e3;let Yr=null,ca=!1;function Ga(){O&&Ut&&ve===vt&&Un==="done"&&!Qe&&!ot&&!Ft&&!Ge&&!(_e!=null&&_e.complete)&&!(_e!=null&&_e.frames)?!ca&&Yr===null&&(Yr=setTimeout(()=>{Yr=null,ca=!0,Ga()},vS)):(clearTimeout(Yr),Yr=null,ca=!1);const e=!ca;if(gn.hidden!==e&&(gn.hidden=e),e)return;gn.lang!==Fe&&(gn.lang=Fe,gn.firstElementChild.textContent=lc[Fe].preparing);const t=O.pageProjection()([480,336]),n=Math.min(125,lt.clientWidth/2);gn.style.left=`${Math.max(n,Math.min(lt.clientWidth-n,t.x))}px`,gn.style.top=`${t.y}px`}We.addEventListener("bookresize",()=>{gn.hidden||Ga()});function xS(i){xa=i,(i.state==="finished"||i.state==="fallback"||i.frames>0)&&(oi=0),wr.sync(i,Fe,O&&ve===vt&&!Ge&&!Qe&&!ot&&!Ft,O,oi),i.active&&(i.state==="playing"||Ge&&i.state==="finished")&&vn.startStage("castlePlaying"),O&&ve===vt&&!Ri&&i.active&&(i.state==="fallback"||i.state==="finished"&&(_e!=null&&_e.finishedNaturally||Ge&&(_e!=null&&_e.complete)))&&_S(),We.dataset.filmState=i.state,We.dataset.filmTime=i.time.toFixed(4),We.dataset.filmActive=String(i.active),We.dataset.filmFrames=String(i.frames),We.dataset.filmSource=i.source,We.dataset.filmGeneration=String(i.generation),We.dataset.filmRecoveries=String(i.recoveries),We.dataset.filmPresentedTime=i.presentedTime.toFixed(4),Bd(),Ga(),i.state==="finished"&&i.active&&(_e!=null&&_e.finishedNaturally)&&!Dl&&(Dl=!0,Wa()),i.state==="finished"&&i.active&&(_e!=null&&_e.finishedNaturally)&&!Ge&&(O==null||O.startCompletionSparkle())}async function ir(){const i=()=>Ut&&[vt,ft].includes(ve)&&!Qe&&!ot&&!Ft,e=i()&&ve===vt&&!Ri,t=!!(O&&ve===vt&&!Ge&&!Qe&&!ot&&!Ft);e?!O||Ge||_e!=null&&_e.complete||di?(Un="done",oi=0):Un==="idle"&&(Un="showing",oi=0,Rt.start("castle",{quiet:Ge,onProgress:(o,l)=>{oi=l,wr.sync(xa,Fe,!!(O&&ve===vt&&!Ge&&!Qe&&!ot&&!Ft),O,oi)},onDone:()=>{Un==="showing"&&(Un="done",oi=1,wr.sync(xa,Fe,!!(O&&ve===vt&&!Ge&&!Qe&&!ot&&!Ft),O,1),ir())}})):Un==="showing"&&ve!==vt&&(Rt.cancel(),Un="idle",oi=0,wr.resetLead()),t||wr.sync(xa,Fe,!1,O,0),Rt.setPaused(ot);const n=()=>i()&&ve===vt&&!Ri&&Un==="done",r=!!(_e!=null&&_e.complete||Ri||ve===ft);_e==null||_e.setActive(n(),Ge,{retainComplete:r}),di&&_e&&!_e.complete&&!Tr&&!Ri&&(W==null||W.cancel(),di=!1,delete We.dataset.rigHandoff,O.attachPageFilm(_e));const s=Ut&&Qe&&ve===ft&&yn===vt&&(W==null?void 0:W.mode)==="returning"&&!ot&&!Ft;W==null||W.setActive(!!(di&&We.dataset.rigHandoff==="complete"&&(i()||s)),Ge),i()&&ve===ft&&(W==null?void 0:W.mode)==="prepared"&&W.workshop.loaded&&(W.visitedOnce?W.resumeVisited():Ge?W.enter():W.startIntro()),i()&&ve===ft&&(W!=null&&W.workshop.loaded)&&!(ke!=null&&ke.loaded)&&Is(!0).catch(console.warn),Di(),kt==null||kt.sync(Fd());const a=Ha();ke==null||ke.setActive(a,Ge),a&&(ke!=null&&ke.loaded)&&ke.state==="idle"&&ke.start(Ge),ws(),!(!O||_e)&&(Kh??(Kh=kn(async()=>{const{PageFilm:o}=await import("./controller-DbTCBgw4.js");return{PageFilm:o}},[]).then(({PageFilm:o})=>(_e=new o(O.renderer,()=>O.dirty=!0,xS),O.attachPageFilm(_e),Tn.bind(_e.video),uc&&(window.__peiryPageFilm=_e,window.__peiryBook=O),_e.setActive(n(),Ge,{retainComplete:r}),_e))),await Kh)}We.addEventListener("webglcontextlost",()=>{_e==null||_e.setActive(!1),W==null||W.setActive(!1,Ge),W==null||W.releaseGPU(),ke==null||ke.setActive(!1,Ge),ke==null||ke.releaseGPU()});We.addEventListener("webglcontextrestored",()=>{var i;_e==null||_e.restore(),_t==null||_t.restore(),Je==null||Je.restore(),W==null||W.restore(),ke==null||ke.restore(),(i=O==null?void 0:O.filmCompositor)==null||i.invalidate(),O&&(O.renderer.shadowMap.needsUpdate=!0,O.dirty=!0),ir()});window.addEventListener("pagehide",i=>{var e;i.persisted?(_e==null||_e.setActive(!1),W==null||W.setActive(!1,Ge),ke==null||ke.setActive(!1,Ge),Rt==null||Rt.setPaused(!0)):(_e==null||_e.dispose(),W==null||W.dispose(),kt==null||kt.dispose(),ke==null||ke.dispose(),on==null||on.dispose(),Rt==null||Rt.dispose(),_n==null||_n.dispose(),wn==null||wn.dispose(),Je==null||Je.dispose(),_t==null||_t.dispose(),Tn.dispose(),vn.dispose(),(e=O==null?void 0:O.filmCompositor)==null||e.dispose(),O&&cancelAnimationFrame(O.frame))});window.addEventListener("pageshow",i=>{i.persisted&&ir()});function tn(){var s,a;const i=Jt[Fe],e=i.chapters[ve],t=e?hu(e):null;document.documentElement.lang=Fe,document.documentElement.dataset.quiet=Ge,document.documentElement.dataset.open=String(ve>=0),document.documentElement.dataset.coverVisible=String(ve<0&&!Qe),es.innerHTML=`<span class="open-main"><span class="open-spark" aria-hidden="true">✦</span>${i.open}<span class="open-spark" aria-hidden="true">✦</span></span><span class="open-help">${i.openHelp}</span>`,es.disabled=!Ut||ve>=0||Qe||ot,es.setAttribute("aria-hidden",String(es.disabled)),ir(),Rt.active&&Rt.render(),O&&Ut&&[Ls,vt].includes(yn)&&qd(),Ut&&[vt,ft].includes(ve)&&!O&&vn.startStage("castlePlaying"),Ge&&(O==null||O.stopCompletionSparkle()),dc(),zi.setAttribute("aria-hidden",String(ve>=0||Qe||ot)),zi.inert=ot,zi.lang!==Fe&&(zi.lang=Fe,zi.innerHTML=`<span class="eyebrow"><span aria-hidden="true">✦</span> ${i.coverEyebrow} <span aria-hidden="true">✦</span></span><h1>${i.coverHeading}</h1><p class="cover-motto">${i.coverMotto}</p>`),document.title=i.title;for(const o of['meta[name="description"]','meta[property="og:description"]'])(s=document.querySelector(o))==null||s.setAttribute("content",i.description);(a=document.querySelector('meta[property="og:title"]'))==null||a.setAttribute("content",i.title),bt.dataset.playing=String(Ft),bt.dataset.page=(e==null?void 0:e.id)||"cover",bt.classList.toggle("turning",Qe);const n=i.chapters.filter(o=>o.id!=="endpapers"&&o.id!=="first-leaf"),r=i.chapters.filter(o=>o.id==="endpapers"||o.id==="first-leaf");if(bt.innerHTML=`<header><a href="#cover" class="wordmark" aria-label="Peiry Tale"><span class="wordmark-medallion"><img src="/peirytale-website/assets/brand-logo.webp" alt="" width="48" height="48"></span><span class="wordmark-name">${Nc("wordmark-svg")}<span class="sr-only">Peiry Tale</span></span></a><nav aria-label="${i.contents}"><button class="nav-charm" data-action="contents" aria-expanded="${ot}"><svg class="nav-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4.8C5.2 4 7.8 4.2 10 5.8c2.2-1.6 4.8-1.8 7-1v10.2c-2.2-.8-4.8-.6-7 1-2.2-1.6-4.8-1.8-7-1z"/><path d="M10 5.8v10.2"/></svg><span>${i.contents}</span></button><button class="nav-charm" data-action="language"><span>${i.language}</span></button><button class="nav-charm" data-action="music" aria-label="${Tn.enabled?i.musicOff:i.musicOn}" aria-pressed="${Tn.enabled}"><svg class="music-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 5 5 9H2v6h3l5 4Z"/><path class="music-waves" d="M14 8q4 4 0 8M17 5q7 7 0 14"/><path class="music-muted" d="m14 9 6 6m0-6-6 6"/></svg><span class="music-label">${Tn.enabled?i.musicOff:i.musicOn}</span></button></nav></header>
 ${ve<0?`<section class="cover-ui" aria-label="Peiry Tale"><div class="fallback-cover" aria-hidden="true"></div></section><div class="book-rotation" tabindex="0" role="group" aria-label="${i.rotateBook}" aria-describedby="rotation-help"></div><span id="rotation-help" class="sr-only">${i.rotateHelp}</span>`:`<section class="spread" aria-label="${e.label}" aria-busy="${Qe}" data-left="${e.left}" data-right="${e.right}">${e.id==="castle"?`<p class="sr-only">${lc[Fe].description} ${Pl[Fe].lines.join(" ")}</p>${O?"":'<img class="page-film-fallback" src="/peirytale-website/assets/castle-page-fallback.webp" alt="" aria-hidden="true">'}`:""}<div class="fallback-leaf left-leaf ${e.left}" aria-hidden="true"></div><div class="right-leaf ${e.right}"><div class="page-copy" ${e.heading?"":"hidden"}><p class="printed-label eyebrow ${e.id==="title-page"?"printed-wordmark":""}">${e.id==="title-page"?`${Nc("printed-wordmark-svg")}<span class="sr-only">${No(t.label)}</span>`:No(t.label)}</p><h1 id="page-title" class="printed-heading ${e.id==="title-page"?"page-subtitle":""}" tabindex="-1">${t.lines.map(o=>`<span class="printed-line">${No(o)}</span>`).join(" ")}</h1></div></div></section>
 <div class="page-turn-zones"><button class="page-hit left-hit" data-action="previous" aria-label="${ve===0?i.cover:i.previous}" ${Qe?"disabled":""}></button><button class="page-hit right-hit" data-action="next" aria-label="${ve===Mn?i.cover:i.next}" ${Qe?"disabled":""}></button></div>
 `}
 ${ot?`<div class="contents-backdrop" aria-hidden="true"></div><section class="contents" role="dialog" aria-modal="true" aria-labelledby="contents-title"><div class="contents-ribbon" aria-hidden="true"><span>✦</span> ${i.contentsChapters} <span>✦</span></div><h2 id="contents-title">${i.contents}</h2><div class="contents-chapters"><a href="#cover" ${ve<0?'aria-current="page"':""}><span class="chapter-gem" aria-hidden="true">♡</span><span>${i.cover}</span></a>${n.map((o,l)=>`<a href="#${o.id}" ${(e==null?void 0:e.id)===o.id?'aria-current="page"':""}><span class="chapter-gem" aria-hidden="true">${["✦","1","2","3"][l]||"✦"}</span><span>${o.label}</span></a>`).join("")}</div><div class="contents-endpapers"><span class="endpapers-label">${i.bindingLeaves}</span><div class="endpapers-links">${r.map(o=>`<a href="#${o.id}" ${(e==null?void 0:e.id)===o.id?'aria-current="page"':""}>${o.label}</a>`).join("")}</div></div><button class="contents-close" data-action="dismiss">${i.close} ×</button></section>`:""}`,Bd(),Ga(),Od(Tn.state),ot){const o=bt.querySelector(".contents");for(const l of bt.children)l!==o&&!l.classList.contains("contents-backdrop")&&(l.inert=!0)}O?za(Rs(lt.clientWidth,lt.clientHeight)):(Xi(),Qh??(Qh=kn(async()=>{const{WorkshopFallback:o}=await import("./fallback-CD7ZNX6a.js");return{WorkshopFallback:o}},__vite__mapDeps([16,8,4,10,11,3,7,12])).then(({WorkshopFallback:o})=>_n=new o(lt,l=>Cn(l==="journey"?Mn:l==="workshop"?ft:vt,{immediate:!0}),()=>{Li=null,Xi()}))),Qh.then(o=>{o.sync({visible:Ut&&[vt,ft].includes(ve)&&!Qe&&!ot,lang:Fe,reset:ve!==ft,direct:ve===ft}),Xi()}),(ve===Mn||wn)&&(jh??(jh=Promise.all([kn(()=>import("./fallback-jZizFPWs.js"),__vite__mapDeps([17,14,4])),kn(()=>import("./ui-BNao5Kxt.js"),__vite__mapDeps([15,14,12]))]).then(([{JourneyFallback:o},{JourneyUI:l}])=>(on??(on=new l(lt,null,()=>Fe,c=>document.querySelector("#announcement").textContent=c)),wn=new o(lt,()=>ws()),wn))),jh.then(o=>{o.sync({visible:Ha(),lang:Fe,quiet:Ge}),ws(),Xi()})))}window.addEventListener("resize",()=>{O||Xi()});function Wa(){document.querySelector("#announcement").textContent=ve<0?Jt[Fe].cover:ve===ft?va[Fe].title:ve===Mn?Jt[Fe].chapters[Mn].label:ve===vt&&Dl?lc[Fe].finished:Jt[Fe].chapters[ve].label}function Xa(){const i=new URLSearchParams({lang:Fe});Pr?i.set("rig-test","1"):uc&&i.set("film-test","1"),history.replaceState(null,"",`?${i}#${ve<0?"cover":Jt[Fe].chapters[ve].id}`)}async function gc(){Wi++,Ft=!1,O==null||O.setPaused(!1),await(O==null?void 0:O.finishMotion()),ve=yn,Qe=!1}async function ts(i,{immediate:e=!1,duration:t=Cr.leafTurn,ticket:n=null}={}){const r=Jt[Fe].chapters[i];return Li=null,yn=i,Qe=!0,tn(),i<0?await(O==null?void 0:O.close(Ge||e)):ve<0?(O==null||O.setSpread(r,i,Fe),await(O==null?void 0:O.open(Ge||e,Cr.opening))):await(O==null?void 0:O.turn(r,i,Fe,{duration:t,quiet:Ge||e})),n!==null&&n!==ln?!1:(ve=i,Qe=!1,tn(),Xa(),Wa(),!0)}async function SS(i){if(O&&(await ir(),i===ln&&(!_e.finishedNaturally&&!_e.complete&&_e.showFinal("fallback"),await Ds(),i===ln&&!(!W.workshop.loaded&&(W.directRequested=!0,W.emit(),await W.prepare(),i!==ln))))){if(!W.workshop.loaded)throw Error(W.error||"Workshop unavailable");br++,Ut&&await mc(),i===ln&&(W.adventure.cancel(),O.attachPageFilm(W),di=!0,We.dataset.rigHandoff="complete",W.visitedOnce?W.resumeVisited():W.prepareDirectView())}}async function Cn(i,{immediate:e=!1,duration:t=Cr.leafTurn,fromDoor:n=!1}={}){var s;if(i<-1||i>=Jt[Fe].chapters.length)return null;Da=!1,Il=n;const r=++ln;if(n||(Tr=null),Ri=i===ft,i!==ve&&(Rt.cancel(),ve===vt&&Un==="showing"&&(Un="idle",oi=0,wr.resetLead())),await gc(),r!==ln||i===vt&&O&&di&&W&&!_t.nativeSource&&(await mc(),r!==ln))return null;if(ve===ft&&i===vt?W==null||W.beginReturn():ve===ft&&i!==ft&&(W!=null&&W.visitedOnce?W.pauseVisited():(W==null||W.adventure.cancel(),Va())),i===ft&&!n){try{await SS(r)}catch(a){W&&(W.error=a.message,W.directRequested=!0,W.emit())}if(r!==ln)return null}if(i===Mn&&O){try{await Is()}catch(a){console.warn("Journey spread unavailable.",a.message)}if(r!==ln)return null}if(ve===Mn&&i!==Mn&&(ke!=null&&ke.visitedOnce||ke==null||ke.reset(),ws()),ot=!1,i!==ve?await ts(i,{immediate:e,duration:t,ticket:r}):tn(),r!==ln)return null;if(i===ft&&!n&&(W!=null&&W.workshop.loaded)&&(W.setActive(Ut&&!Qe&&!ot,Ge),W.visitedOnce?W.resumeVisited():Ge?W.enter():Ut&&W.startIntro()),i===Mn&&O&&(ke!=null&&ke.loaded)){const a=Ha();ke.setActive(a,Ge),a&&(ke.state==="idle"||ke.visitedOnce)&&ke.start(Ge),ir()}return i!==ft&&(i===vt?W==null||W.back():W!=null&&W.visitedOnce?W.pauseVisited():W==null||W.cancel(),tn()),Xa(),(s=document.querySelector("#page-title"))==null||s.focus({preventScroll:!0}),r}async function MS(){if(Tr||ve!==vt||(W==null?void 0:W.mode)!=="turning")return;const i={chapter:W};Tr=i;const e=await Cn(ft,{fromDoor:!0,duration:$n.transition.turn*1e3});!e||e!==ln||Tr!==i||ve!==ft||Qe||W!==i.chapter||(Tr=null,W.reveal(),W.setActive(Ut&&!ot&&!Qe,Ge),Ul())}async function Hd(i,{immediate:e=!1}={}){await Cn(uu(Fe,i),{immediate:e})}async function su(i,e){return e!==Wi?!1:(O?await O.animate(i,()=>{},{linear:!0,paint:!1}):await new Promise(t=>setTimeout(t,i)),e===Wi)}async function Gd(){const i=++ln;if(Qe=!0,tn(),await gc(),i!==ln)return;if(ot=!1,ve>=0&&await ts(-1,{immediate:!0}),Ge||!O){await ts(2,{immediate:!0});return}const e=++Wi;if(Ft=!0,await ts(0),e!==Wi)return;const t=su(Cr.firstPause,e),n=Jt[Fe].chapters[2];O.renderer.initTexture(O.texture(n.right,n,Fe)),O.preparePageCurl(),await t&&(await ts(1),e===Wi&&await su(Cr.mixedPause,e)&&(Qe=!0,yn=2,tn(),await O.riffle(Jt[Fe].chapters[2],2,Fe,Cr.riffling),e===Wi&&(ve=2,Qe=!1,tn(),Xa(),Wa(),Ft=!1,tn())))}ka.addEventListener("click",async i=>{var r,s,a,o;if(!Ut)return;if(i.target.classList.contains("contents-backdrop")){ot=!1,O==null||O.setPaused(!1),tn(),(r=bt.querySelector("[data-action=contents]"))==null||r.focus();return}const e=i.target.closest('a[href^="#"]');if(e){i.preventDefault(),await Hd(e.hash);return}const t=i.target.closest("button");if(!t)return;const n=t.dataset.action;if(!(t.classList.contains("page-hit")&&Qe)){if(n==="open"){Gd();return}if(n==="reading-view"){$i||(ve===ft&&O&&(W==null?void 0:W.actor.state)==="idle"?Li=O.readingFrame.center:ve!==ft&&(Li=null)),$i=!$i,O?za(Rs(lt.clientWidth,lt.clientHeight)):Xi();return}if(n==="next"){fc();return}if(n==="previous"){await Cn(yn-1);return}if(n==="language"){await gc(),Fe=Fe==="en"?"zh-TW":"en",dS("peiry-language",Fe),ve>=0&&(O==null||O.setSpread(Jt[Fe].chapters[ve],ve,Fe)),tn(),Xa(),Wa(),(s=bt.querySelector("[data-action=language]"))==null||s.focus();return}if(n==="music"){Tn.setEnabled(!Tn.enabled);return}if(n==="contents"){ot=!ot,O==null||O.setPaused(ot&&Ft),tn(),(a=bt.querySelector(".contents a"))==null||a.focus();return}n==="dismiss"&&(ot=!1,O==null||O.setPaused(!1),tn(),(o=bt.querySelector("[data-action=contents]"))==null||o.focus())}});window.addEventListener("keydown",i=>{var e,t,n,r,s;if(Ut){if(ot){if(i.key==="Escape"){ot=!1,O==null||O.setPaused(!1),tn(),(e=bt.querySelector("[data-action=contents]"))==null||e.focus();return}if(i.key==="Tab"){const a=[...bt.querySelectorAll(".contents a,.contents button")],o=a[0],l=a.at(-1);i.shiftKey&&document.activeElement===o?(i.preventDefault(),l.focus()):!i.shiftKey&&document.activeElement===l&&(i.preventDefault(),o.focus())}return}if(!((n=(t=i.target).closest)!=null&&n.call(t,'select,input,textarea,[contenteditable="true"]'))){if(ve<0&&!Qe&&((s=(r=i.target).closest)!=null&&s.call(r,".book-rotation"))){const a={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[i.key];if(a){i.preventDefault(),O==null||O.rotateInspection(...a);return}if(i.key==="Home"){i.preventDefault(),O==null||O.resetInspection();return}if(i.key==="Enter"||i.key===" "){i.preventDefault(),Gd();return}}i.key==="ArrowRight"&&(i.preventDefault(),fc()),i.key==="ArrowLeft"&&yn>=0&&(i.preventDefault(),Cn(yn-1))}}});const yS=".page-hit, #castle-enter, .workshop-hit-plane, .workshop-fallback-art",Wd=()=>!$i&&lt.dataset.readingPannable==="true",Xd=i=>{i.defaultPrevented||(Li=null)};lt.addEventListener("workshop:interact",Xd);lt.addEventListener("workshop:walk",Xd);lt.addEventListener("pointerdown",i=>{if(!i.isPrimary||i.button!==0||hn||Xt||(Ts=!1,!Ut||Qe||ot))return;if(ve<0&&i.target.closest(".book-rotation")){Xt={id:i.pointerId,x:i.clientX,y:i.clientY},bt.setPointerCapture(i.pointerId),i.preventDefault();return}const e=i.target.closest(".page-hit");Wd()&&i.target.closest(yS)?hn={id:i.pointerId,x:i.clientX,y:i.clientY,pan:!0}:e&&(hn={id:i.pointerId,x:i.clientX,y:i.clientY},e.setPointerCapture(i.pointerId))});bt.addEventListener("pointermove",i=>{(Xt==null?void 0:Xt.id)===i.pointerId&&(O==null||O.rotateInspection(i.clientX-Xt.x,i.clientY-Xt.y),Xt.x=i.clientX,Xt.y=i.clientY,i.preventDefault())});window.addEventListener("pointermove",i=>{const e=hn;if(!(e!=null&&e.pan)||e.id!==i.pointerId||Qe||ot||!Wd()||O!=null&&O.readingZoom)return;const t=i.clientX-e.x,n=i.clientY-e.y;if(!e.active){if(Math.abs(n)>12&&Math.abs(n)>=Math.abs(t)){e.vertical=!0;return}if(e.vertical||Math.abs(t)<10||Math.abs(t)<=Math.abs(n)*1.35)return;e.active=!0,Ts=!0,lt.dataset.readingDragging="true",lt.setPointerCapture(i.pointerId)}const{width:r,x:s}=Ud,a=((O==null?void 0:O.width)??lt.clientWidth)/r,o=Aa(Li??.5+a/2-s/r,a);Li=Aa(o-t/r,a),e.x=i.clientX,O||Xi(),i.preventDefault()});window.addEventListener("pointerup",i=>{if((Xt==null?void 0:Xt.id)===i.pointerId){Xt=null;return}if((hn==null?void 0:hn.id)!==i.pointerId)return;const e=hn,t=i.clientX-e.x,n=i.clientY-e.y;if(hn=null,e.pan){delete lt.dataset.readingDragging,Ts=e.active||Math.hypot(t,n)>12;return}const r=Math.hypot(t,n)>12;Ts=r,r&&Math.abs(t)>Math.max(35,Math.min(65,innerWidth*.09))&&Math.abs(t)>Math.abs(n)*1.35&&(t<0?fc():Cn(yn-1))});window.addEventListener("pointercancel",i=>{(Xt==null?void 0:Xt.id)===i.pointerId&&(Xt=null),(hn==null?void 0:hn.id)===i.pointerId&&(hn=null,delete lt.dataset.readingDragging)});window.addEventListener("blur",()=>{Xt=null,hn=null,delete lt.dataset.readingDragging});lt.addEventListener("click",i=>{Ts&&i.detail!==0&&(i.preventDefault(),i.stopImmediatePropagation())},!0);window.addEventListener("hashchange",()=>{Ut&&Hd(location.hash,{immediate:Ge})});Id.addEventListener("change",async i=>{Ge=i.matches,Ge&&Rt.active&&Rt.finish(),Ge&&Ft?await Cn(Ls,{immediate:!0}):tn()});const $r=document.querySelector("#loading-screen"),cs=document.querySelector("#loading-retry"),Lr=tS[Fe];document.querySelector("#loading-title").textContent=Lr.title;document.querySelector("#loading-detail").textContent=Lr.detail;cs.textContent=Lr.retry;bt.inert=!0;zi.inert=!0;tn();let au,ou;function qd(){ir().then(()=>{ou||(_e.initialReady.then(()=>O.updatePageFilmMaps()).catch(()=>{}),ou=_e.ready.catch(i=>{console.warn("Castle artwork unavailable.",i.message),_e.blank||_e.showFinal("fallback")})),!(Ge||_e.complete||au)&&(Tn.prepareContext()&&Tn.loadPencil().catch(()=>{}),au=_e.prime(vn.prepareVideo(_e.sources.map(i=>`castle-page-${i}`))).catch(()=>{_e.disposed||_e.showFinal("fallback")}))}).catch(i=>console.warn("Castle media unavailable.",i.message))}rf(()=>Qe||Ft||Rt.active||(_e==null?void 0:_e.nativePlaying)||(O==null?void 0:O.completion)||(O==null?void 0:O.framing)||["waiting","curling","pulse"].includes(We.dataset.pageHint)||(W==null?void 0:W.actor.motion)||(W==null?void 0:W.actor.change)||["turning","clearing","intro","revealing"].includes(W==null?void 0:W.mode)||["intro","running"].includes(ke==null?void 0:ke.state)||(Je==null?void 0:Je.active)&&Je.state!=="idle"&&(Je.state!=="lit"||(W==null?void 0:W.workshop.loaded))||document.querySelector(".collection-layer:not([hidden])"));async function bS(){const i=vn.abort.signal;if(await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),i.aborted||(O&&qd(),(async()=>{const n=()=>kn(()=>import("./collection-viewer-XbNb02x1.js"),__vite__mapDeps([10,11])).then(s=>s.warmCollections(i)).catch(console.warn),r=ve===ft||!O;r&&n(),await new Promise(s=>setTimeout(s,400)),!i.aborted&&(await ki(),!i.aborted&&(r||n(),O&&(vn.startStage("castlePlaying"),ve===ft&&mc().catch(console.warn),Ds(!0).then(async()=>{await ki(),i.aborted||await W.prepare(!0),await ki(),i.aborted||await Is(!0)}).catch(console.warn))))})().catch(console.warn),!O))return;const t=new Set(Jt[Fe].chapters.map((n,r)=>r));for(;t.size;){if(await ki(),i.aborted)return;const n=a=>Math.abs(a-ve),r=[...t].sort((a,o)=>n(a)-n(o)||o-a)[0];t.delete(r);const s=Jt[Fe].chapters[r];O.renderer.initTexture(O.texture(s.left)),O.renderer.initTexture(O.texture(s.right,s,Fe)),r===2&&ve<2&&!Ge&&O.preparePageCurl()}await ki(),!i.aborted&&(await pc(!0),await ki(),i.aborted||await W.warmTransitions())}async function Yd(){cs.hidden=!0,document.querySelector("#loading-detail").textContent=Lr.detail,eu();const i=location.hash==="#workshop",e=location.hash==="#journey";if((await Promise.allSettled([Tn.prepare(),i&&O&&Ds().then(()=>W.prepare()),e&&O&&Is()])).some(n=>n.status==="rejected")){document.querySelector("#loading-detail").textContent=Lr.error,cs.hidden=!1;return}if(await(O==null?void 0:O.ready),Ri=location.hash==="#workshop",location.hash&&location.hash!=="#cover"&&await Cn(uu(Fe,location.hash),{immediate:!0}),Ri&&O&&!(W!=null&&W.workshop.loaded)){document.querySelector("#loading-detail").textContent=Lr.error,cs.hidden=!1;return}!Ge&&ve===Ls&&(O==null||O.preparePageCurl()),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),eu(100),Tn.setEnabled(!0),$r.classList.add("leaving"),Ge||await new Promise(n=>{const r=()=>{$r.removeEventListener("transitionend",s),clearTimeout(a),n()},s=o=>{o.target===$r&&o.propertyName==="opacity"&&r()},a=setTimeout(r,1100);$r.addEventListener("transitionend",s)}),$r.hidden=!0,Ut=!0,bt.inert=!1,tn(),zi.inert=!1,bS().catch(console.warn)}cs.addEventListener("click",Yd);Yd();export{jr as A,Gt as B,oc as C,zu as D,wt as F,Gi as G,qt as L,Dt as M,li as N,Na as O,ji as P,zn as R,El as S,TS as T,xn as U,Pt as V,fn as W,an as a,Qn as b,D as c,ae as d,Zn as e,cn as f,ga as g,nt as h,Yt as i,ki as j,Qr as k,ku as l,is as m,ui as n,oS as o,Du as p,jx as q,$n as r,Pd as s,Ld as t,Yi as u,Jh as v,va as w,cS as x,xx as y,ES as z};
