// Lift dim clothbound book textures onto cached blob URLs so CSS 3D faces
// never need `filter` (which breaks WebKit preserve-3d / backface-visibility).
const TONE_BY_TEXTURE = {
  'cover-cat': {gamma: .90, gain: 1.02, sat: 1.04},
  'cover-sweet-pea': {gamma: .90, gain: 1.02, sat: 1.04},
  'back-sweet-pea': {gamma: .90, gain: 1.02, sat: 1.04},
  'swatch-cats': {gamma: .90, gain: 1.02, sat: 1.04},
  'swatch-navy': {gamma: .75, gain: 1.05, sat: 1.10},
  'swatch-berry-windows': {gamma: .76, gain: 1.05, sat: 1.10},
  'swatch-red-quilt': {gamma: .76, gain: 1.05, sat: 1.10},
  'swatch-tea-blue': {gamma: .78, gain: 1.04, sat: 1.09},
};
const DEFAULT_BOOK_TONE = {gamma: .78, gain: 1.04, sat: 1.08};

const cache = new Map();
const pending = new Map();

export function bookTextureTone(name) {
  return TONE_BY_TEXTURE[name] || DEFAULT_BOOK_TONE;
}

export function liftTonePixels(data, tone) {
  const {gamma, gain, sat} = tone;
  const lut = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    lut[i] = Math.min(1, Math.pow(i / 255, gamma) * gain);
  }
  for (let i = 0; i < data.length; i += 4) {
    let r = lut[data[i]], g = lut[data[i + 1]], b = lut[data[i + 2]];
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    r = luma + (r - luma) * sat;
    g = luma + (g - luma) * sat;
    b = luma + (b - luma) * sat;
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
