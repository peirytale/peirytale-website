import './faces.css';
import './preview.css';
import {copy} from '../content/book.js';
import {dresses, fabrics, labels} from '../content/workshop-collection.js';
import {fontCandidates, fontPreviewCopy} from '../content/font-preview.js';

const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'zh-TW';
const otherLang = lang === 'en' ? 'zh-TW' : 'en';
const t = fontPreviewCopy[lang];
const base = import.meta.env.BASE_URL;
const swatch = fabrics.find(({id}) => id === 'tea-cloth');

document.documentElement.lang = lang;
document.title = `${t.title} | Peiry Tale`;
document.querySelector('meta[name="description"]').content = t.description;

function specimen(language) {
  return `<section class="specimen" lang="${language}" aria-label="${language === 'en' ? 'English' : '繁體中文'}">
    <div class="sample-nav">
      <span>${copy[language].contents}</span><span>${copy[language].musicOn}</span>
    </div>
    <p class="sample-category">${labels.dress[language]}</p>
    <h3>${dresses[0].name[language]}</h3>
    <p class="sample-note">${swatch.note[language]}</p>
    <div class="sample-foot"><span>${labels.original[language]}</span><span>01 / 03</span></div>
  </section>`;
}

function candidateCard(candidate) {
  const name = lang === 'en' ? candidate.englishName : candidate.name;
  const otherName = lang === 'en' ? candidate.name : candidate.englishName;
  const current = candidate.id === 'current';
  const query = new URLSearchParams({lang, font: candidate.id});
  return `<article class="candidate" data-font-choice="${candidate.id}">
    <header class="candidate-title">
      <h2>${name}${current ? ` <small>${t.current}</small>` : ''}</h2>
      <p class="candidate-name" lang="${otherLang}">${otherName}</p>
      <p>${candidate[lang === 'en' ? 'en' : 'zh']}</p>
    </header>
    <div class="specimens">${specimen(lang)}${specimen(otherLang)}</div>
    <footer class="candidate-actions">
      <a class="try-font" href="${base}?${query}#workshop" aria-label="${t.try} · ${name}">${t.try} <span aria-hidden="true">→</span></a>
      <span class="candidate-sources" aria-label="${t.source}">${candidate.sources.map(([label, href]) => `<a href="${href}">${label}</a>`).join(' · ')}</span>
    </footer>
  </article>`;
}

document.querySelector('#font-preview').innerHTML = `
  <header class="preview-bar">
    <a class="preview-home" href="${base}?lang=${lang}">
      <img src="${base}assets/brand-logo.webp" alt="" width="40" height="40">
      <span>Peiry Tale<span class="return-label">${t.return}</span></span>
    </a>
    <a class="preview-language" lang="${otherLang}" hreflang="${otherLang}" href="?lang=${otherLang}">${t.language}</a>
  </header>
  <main>
    <header class="preview-intro">
      <div><h1>${t.title}</h1><p>${t.description}</p></div>
      <img src="${base}assets/collection-teacup-print.webp" alt="" width="98" height="98">
    </header>
    <div class="candidates">${fontCandidates.map(candidateCard).join('')}</div>
  </main>`;
