// Mirrors the adaptive sunlit CSS filter applied to fabric swatches in collection-viewer.css
// so the magnifying loupe matches displayed swatches identically across all browsers.
const SWATCH_TONE_GROUPS = [
  {
    ids: ['fabric-navy', 'fabric-stationery', 'fabric-paper-pieces', 'fabric-stripe-bouquet',
      'fabric-daisy', 'fabric-berry-windows', 'fabric-red-quilt', 'fabric-tea-blue'],
    brightness: 1.24, contrast: 1.04, saturate: 1.12,
  },
  {
    ids: ['fabric-berry-blue', 'fabric-chess'],
    brightness: 1.36, contrast: 1.06, saturate: 1.14,
  },
  {
    ids: ['fabric-black-gingham'],
    brightness: 1.30, contrast: 1.06, saturate: 1.02,
  },
  {
    ids: ['fabric-cats', 'fabric-pink-gingham', 'fabric-blue-filigree', 'tea-cloth'],
    brightness: 1.08, contrast: 1.02, saturate: 1.05,
  },
];

const DEFAULT_SWATCH_TONE = {brightness: 1.15, contrast: 1.03, saturate: 1.08};
const clampByte = v => Math.max(0, Math.min(255, Math.round(v)));

export function swatchToneForItem(itemId) {
  for (const group of SWATCH_TONE_GROUPS) {
    if (group.ids.includes(itemId)) return group;
  }
  return DEFAULT_SWATCH_TONE;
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
