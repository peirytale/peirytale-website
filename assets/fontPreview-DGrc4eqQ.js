import{f as d,a as f,c as i}from"./font-preview-Xy5Qzdxn.js";import{f as u,l as c,d as v}from"./workshop-collection-DBcfwSJG.js";const s=new URLSearchParams(location.search).get("lang")==="en"?"en":"zh-TW",n=s==="en"?"zh-TW":"en",a=d[s],t="/peirytale-website/",w=u.find(({id:e})=>e==="tea-cloth");document.documentElement.lang=s;document.title=`${a.title} | Peiry Tale`;document.querySelector('meta[name="description"]').content=a.description;function o(e){return`<section class="specimen" lang="${e}" aria-label="${e==="en"?"English":"繁體中文"}">
    <div class="sample-nav">
      <span>${i[e].contents}</span><span>${i[e].musicOn}</span>
    </div>
    <p class="sample-category">${c.dress[e]}</p>
    <h3>${v[0].name[e]}</h3>
    <p class="sample-note">${w.note[e]}</p>
    <div class="sample-foot"><span>${c.original[e]}</span><span>01 / 03</span></div>
  </section>`}function b(e){const r=s==="en"?e.englishName:e.name,l=s==="en"?e.name:e.englishName,p=e.id==="current",h=new URLSearchParams({lang:s,font:e.id});return`<article class="candidate" data-font-choice="${e.id}">
    <header class="candidate-title">
      <h2>${r}${p?` <small>${a.current}</small>`:""}</h2>
      <p class="candidate-name" lang="${n}">${l}</p>
      <p>${e[s==="en"?"en":"zh"]}</p>
    </header>
    <div class="specimens">${o(s)}${o(n)}</div>
    <footer class="candidate-actions">
      <a class="try-font" href="${t}?${h}#workshop" aria-label="${a.try} · ${r}">${a.try} <span aria-hidden="true">→</span></a>
      <span class="candidate-sources" aria-label="${a.source}">${e.sources.map(([m,$])=>`<a href="${$}">${m}</a>`).join(" · ")}</span>
    </footer>
  </article>`}document.querySelector("#font-preview").innerHTML=`
  <header class="preview-bar">
    <a class="preview-home" href="${t}?lang=${s}">
      <img src="${t}assets/brand-logo.webp" alt="" width="40" height="40">
      <span>Peiry Tale<span class="return-label">${a.return}</span></span>
    </a>
    <a class="preview-language" lang="${n}" hreflang="${n}" href="?lang=${n}">${a.language}</a>
  </header>
  <main>
    <header class="preview-intro">
      <div><h1>${a.title}</h1><p>${a.description}</p></div>
      <img src="${t}assets/collection-teacup-print.webp" alt="" width="98" height="98">
    </header>
    <div class="candidates">${f.map(b).join("")}</div>
  </main>`;
