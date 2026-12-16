// Single source of truth for adaptive sunlit lift across fabric swatches,
// Pocket Library cards, and the optical magnifying loupe.
const SWATCH_TONES = {
  dark: {brightness: 1.24, contrast: 1.04, saturate: 1.12},
  deep: {brightness: 1.36, contrast: 1.06, saturate: 1.14},
  bw: {brightness: 1.30, contrast: 1.06, saturate: 1.02},
  light: {brightness: 1.08, contrast: 1.02, saturate: 1.05},
  default: {brightness: 1.15, contrast: 1.03, saturate: 1.08},
};

const SWATCH_TONE_SETS = {
  dark: new Set([
    'fabric-navy', 'fabric-stationery', 'fabric-paper-pieces', 'fabric-stripe-bouquet',
    'fabric-daisy', 'fabric-berry-windows', 'fabric-red-quilt', 'fabric-tea-blue',
    'fabric-black-cats-roses', 'fabric-black-lace-roses', 'fabric-blue-botanical-frames',
    'fabric-burgundy-rose-stripes', 'fabric-coral-anemones', 'fabric-crimson-paisley-roses',
    'fabric-indigo-chrysanthemum', 'fabric-magenta-wildflowers', 'fabric-midnight-ditsy',
    'fabric-midnight-meadow', 'fabric-navy-afternoon-tea', 'fabric-navy-vine-stripes',
    'fabric-pink-castle-sweets', 'fabric-slate-blue-roses', 'fabric-vintage-rose-collage',
    'fabric-vintage-wine-labels',
  ]),
  deep: new Set([
    'fabric-berry-blue', 'fabric-chess', 'fabric-navy-orange-roses', 'fabric-red-gingham',
  ]),
  bw: new Set(['fabric-black-gingham']),
  light: new Set([
    'fabric-cats', 'fabric-pink-gingham', 'fabric-blue-filigree', 'tea-cloth',
    'fabric-blue-gingham-bows', 'fabric-blue-stripe-cats', 'fabric-blush-poppy-dots',
    'fabric-blush-unicorn-roses', 'fabric-cream-pink-rosebuds', 'fabric-cream-vanity-bows',
    'fabric-gingham-strawberries', 'fabric-lilac-vanity-bows', 'fabric-linen-tea-doodles',
    'fabric-mini-pink-gingham', 'fabric-mist-blue-roses', 'fabric-paris-fashion-sketches',
    'fabric-pastel-teacups', 'fabric-pink-bow-stripes', 'fabric-pink-gingham-blue-bows',
    'fabric-pink-gingham-flowers', 'fabric-pink-satin', 'fabric-powder-blue-solid',
    'fabric-small-pink-gingham',
  ]),
};

const clampByte = v => Math.max(0, Math.min(255, Math.round(v)));

export function swatchToneKey(itemId) {
  for (const [key, ids] of Object.entries(SWATCH_TONE_SETS)) {
    if (ids.has(itemId)) return key;
  }
  return 'default';
}

export function swatchToneForItem(itemId) {
  return SWATCH_TONES[swatchToneKey(itemId)] || SWATCH_TONES.default;
}

export function applySwatchTonePixels(data, tone) {
  const {brightness = 1, contrast = 1, saturate = 1} = tone || {};
  for (let i = 0; i < data.length; i += 4) {
    let r = (data[i] / 255) * brightness;
    let g = (data[i + 1] / 255) * brightness;
    let b = (data[i + 2] / 255) * brightness;
    r = (r - 0.5) * contrast + 0.5;
    g = (g - 0.5) * contrast + 0.5;
    b = (b - 0.5) * contrast + 0.5;
    const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    r = y + (r - y) * saturate;
    g = y + (g - y) * saturate;
    b = y + (b - y) * saturate;
    data[i] = clampByte(r * 255);
    data[i + 1] = clampByte(g * 255);
    data[i + 2] = clampByte(b * 255);
  }
}
