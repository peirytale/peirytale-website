export const fontPreviewCopy = {
  'zh-TW': {
    title: '字體試閱', description: '用同一段故事，比較繁中與英文的標題、正文和導覽小字。',
    return: '回到故事書', language: 'English', try: '在工坊試閱',
    current: '預設字體', source: '字體來源',
  },
  en: {
    title: 'Type specimens', description: 'Compare headings, reading text and small navigation labels in Traditional Chinese and English.',
    return: 'Back to the storybook', language: '繁體中文', try: 'Try in the workshop',
    current: 'Default typeface', source: 'Typeface source',
  },
};

export const fontPickerCopy = {
  'zh-TW': {label: '字體', accessible: '閱讀字體', preview: '試閱', previewLabel: '字體試閱'},
  en: {label: 'Type', accessible: 'Reading typeface', preview: 'Preview', previewLabel: 'Typeface preview'},
};

export const fontCandidates = [
  {id: 'iansui', name: '芫荽', englishName: 'Iansui',
    zh: '筆畫像端正的手寫字，繁中字形貼近臺灣書寫習慣。',
    en: 'Neat handwritten strokes and familiar Taiwanese letterforms.',
    sources: [['Iansui', 'https://github.com/ButTaiwan/iansui']]},
  {id: 'wenkai', name: '霞鶩文楷 TC', englishName: 'LXGW WenKai TC',
    zh: '帶一點文學感的楷筆，適合繪本標題與成段閱讀。',
    en: 'A literary pen style for storybook headings and longer passages.',
    sources: [['LXGW WenKai TC', 'https://github.com/lxgw/LxgwWenkaiTC']]},
  {id: 'bellota', name: '文楷 TC × Bellota Text', englishName: 'WenKai TC × Bellota Text',
    zh: 'Bellota 為英文標題添一點書信感，內文和小字使用文楷。',
    en: 'Bellota adds a letter-writing feel to English headings, with WenKai for reading text and small labels.',
    sources: [['LXGW WenKai TC', 'https://github.com/lxgw/LxgwWenkaiTC'],
      ['Bellota Text', 'https://github.com/kemie/Bellota-Font']]},
  {id: 'jason', name: '清松手寫體 1', englishName: 'Jason Handwriting 1',
    zh: '繁中標題用清松的圓潤原子筆字跡，其他字用芫荽。',
    en: 'Rounded ballpoint lettering for Chinese headings, paired with Iansui throughout the rest of the text.',
    sources: [['Jason Handwriting', 'https://github.com/jasonhandwriting/JasonHandwriting'],
      ['Iansui', 'https://github.com/ButTaiwan/iansui']]},
  {id: 'huninn', name: '粉圓 × Playpen Sans', englishName: 'Huninn × Playpen Sans',
    zh: '繁中與頁碼用粉圓維持清楚，英文搭配較輕的手寫筆觸。',
    en: 'Rounded Chinese for small labels, paired with softly handwritten English.',
    sources: [['Huninn', 'https://github.com/justfont/open-huninn-font'],
      ['Playpen Sans', 'https://github.com/TypeTogether/Playpen-Sans']]},
  {id: 'current', name: '源樣明體', englishName: 'GenWanMin2TW',
    zh: '粉紅故事書的預設明體。', en: 'The default serif for the pink storybook.',
    sources: [['GenWanMin2TW', 'https://github.com/ButTaiwan/genwan-font']]},
];
