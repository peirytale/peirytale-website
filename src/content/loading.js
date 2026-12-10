import {teacupAssets} from './teacup-dress.js';
// The rig loads its own four textures. Only queue files consumed via AssetLoader.
export const laterStages={castlePlaying:['castle-guide.webp','castle-guide-flow.webp','guide-rig-repair.webp','guide-run-parts.webp','workshop-source.webp','workshop-room.webp',teacupAssets.figure,'journey-page.webp']};
export const loadingCopy={
 'zh-TW':{title:'正在書寫童話',detail:'一起走入我們的故事',ready:'準備完成',error:'載入時遇到問題，請檢查網路連線。',retry:'重新載入'},
 en:{title:'Preparing your story',detail:'Preparing the storybook and castle illustration',ready:'Ready',error:'Unable to load the story. Please check your connection.',retry:'Try again'}
};
