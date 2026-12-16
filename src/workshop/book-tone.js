// Lift dim indoor clothbound book photographs onto cached blob URLs so CSS 3D faces
// never need `filter` (which breaks WebKit preserve-3d / backface-visibility).
// Calibrated per cover/back photo to recover true daylight cotton brightness, crisp contrast,
// and natural print vibrancy without clipping near-white lace or weave highlights.
const TONE_BY_TEXTURE = {
  // Underexposed indoor front covers (p99 ~ 187-197 -> fresh daylight cotton)
  'cover-rose':              {gamma: .81, gain: 1.19, contrast: 1.08, sat: 1.22},
  'cover-cake':              {gamma: .80, gain: 1.19, contrast: 1.07, sat: 1.22},
  'cover-cake-blue':         {gamma: .80, gain: 1.19, contrast: 1.07, sat: 1.22},
  'cover-berry':             {gamma: .80, gain: 1.18, contrast: 1.07, sat: 1.20},
  'cover-quilt':             {gamma: .81, gain: 1.17, contrast: 1.07, sat: 1.20},
  'cover-lavender':          {gamma: .81, gain: 1.16, contrast: 1.07, sat: 1.20},
  'cover-red-quilt':         {gamma: .81, gain: 1.16, contrast: 1.06, sat: 1.18},
  // Moderately lit front covers (p99 ~ 212-224)
  'cover-cat':               {gamma: .88, gain: 1.08, contrast: 1.05, sat: 1.16},
  'cover-indigo':            {gamma: .85, gain: 1.04, contrast: 1.05, sat: 1.16},
  'cover-tea-party':         {gamma: .86, gain: 1.09, contrast: 1.05, sat: 1.16},
  'cover-wine-labels':       {gamma: .84, gain: 1.08, contrast: 1.06, sat: 1.15},
  // Already well-lit front/back (p99 ~ 236)
  'cover-sweet-pea':         {gamma: .91, gain: 1.04, contrast: 1.04, sat: 1.13},
  'back-sweet-pea':          {gamma: .91, gain: 1.04, contrast: 1.04, sat: 1.13},
  // Back-cover cloth textures (p99 ~ 192-222)
  'swatch-tea-blue':             {gamma: .82, gain: 1.14, contrast: 1.06, sat: 1.20},
  'swatch-periwinkle-tea-party': {gamma: .81, gain: 1.17, contrast: 1.07, sat: 1.21},
  'swatch-blue-roses':           {gamma: .82, gain: 1.15, contrast: 1.07, sat: 1.22},
  'swatch-berry-windows':        {gamma: .82, gain: 1.14, contrast: 1.06, sat: 1.20},
  'swatch-strawberry-quilt':     {gamma: .83, gain: 1.12, contrast: 1.06, sat: 1.18},
  'swatch-lilac-labels':         {gamma: .83, gain: 1.12, contrast: 1.06, sat: 1.18},
  'swatch-red-quilt':            {gamma: .82, gain: 1.13, contrast: 1.06, sat: 1.18},
  'swatch-indigo-chrysanthemum': {gamma: .84, gain: 1.05, contrast: 1.05, sat: 1.16},
  'swatch-pink-tea-labels':      {gamma: .85, gain: 1.11, contrast: 1.05, sat: 1.16},
  'swatch-vintage-wine-labels':  {gamma: .84, gain: 1.08, contrast: 1.06, sat: 1.15},
  'swatch-navy':                 {gamma: .79, gain: 1.08, contrast: 1.05, sat: 1.16},
  'swatch-cats':                 {gamma: .88, gain: 1.08, contrast: 1.05, sat: 1.16},
};
const DEFAULT_BOOK_TONE = {gamma: .81, gain: 1.16, contrast: 1.06, sat: 1.18};

const cache = new Map();
const pending = new Map();

export function bookTextureTone(name) {
  return TONE_BY_TEXTURE[name] || DEFAULT_BOOK_TONE;
}

export function liftTonePixels(data, tone) {
  const {gamma, gain, contrast = 1, sat} = tone;
  const lut = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    let v = Math.min(1, Math.pow(i / 255, gamma) * gain);
    if (contrast !== 1) v = Math.max(0, Math.min(1, (v - 0.52) * contrast + 0.52));
    lut[i] = v;
  }
  for (let i = 0; i < data.length; i += 4) {
    let r = lut[data[i]], g = lut[data[i + 1]], b = lut[data[i + 2]];
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    // Gently taper extra saturation in very bright cotton highlights so whites stay clean.
    const hiDamp = luma > 0.82 ? 1 - 0.35 * Math.min(1, (luma - 0.82) / 0.18) : 1;
    const effSat = 1 + (sat - 1) * hiDamp;
    r = luma + (r - luma) * effSat;
    g = luma + (g - luma) * effSat;
    b = luma + (b - luma) * effSat;
    data[i] = Math.max(0, Math.min(255, Math.round(r * 255)));
    data[i + 1] = Math.max(0, Math.min(255, Math.round(g * 255)));
    data[i + 2] = Math.max(0, Math.min(255, Math.round(b * 255)));
  }
}

export function getBrightenedBookTexture(name) {
  return cache.get(name) || null;
}

export function brightenBookTexture(name, sourceUrl) {
  if (!name || !sourceUrl) return Promise.resolve(sourceUrl);
  if (cache.has(name)) return Promise.resolve(cache.get(name));
  if (pending.has(name)) return pending.get(name);
  const job = new Promise(resolve => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      try {
        const nw = img.naturalWidth, nh = img.naturalHeight;
        if (!nw || !nh) return resolve(sourceUrl);
        const scale = Math.min(1, 720 / Math.max(nw, nh));
        const w = Math.max(1, Math.round(nw * scale));
        const h = Math.max(1, Math.round(nh * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(sourceUrl);
        ctx.drawImage(img, 0, 0, w, h);
        const pixels = ctx.getImageData(0, 0, w, h);
        liftTonePixels(pixels.data, bookTextureTone(name));
        ctx.putImageData(pixels, 0, 0);
        canvas.toBlob(blob => {
          if (!blob) return resolve(sourceUrl);
          const url = URL.createObjectURL(blob);
          cache.set(name, url);
          const decoded = new Image();
          decoded.src = url;
          decoded.decode().catch(() => {}).finally(() => resolve(url));
        }, 'image/jpeg', 0.94);
      } catch {
        resolve(sourceUrl);
      }
    };
    img.onerror = () => resolve(sourceUrl);
    img.src = sourceUrl;
  }).finally(() => pending.delete(name));
  pending.set(name, job);
  return job;
}

export function clearBrightenedBookTextures() {
  for (const url of cache.values()) URL.revokeObjectURL(url);
  cache.clear();
  pending.clear();
}
