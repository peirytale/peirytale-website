// Shorter 3D heart-metal hardware bookmark for the bookshelf inspection stage,
// echoing the cover's woven ribbon, pearl & translucent glass heart beads,
// jump ring and beveled silver engraved "Peiry Tale" heart charm.

const HEART_PATH = 'M50 31C30 10 8 22 8 44c0 22 22 36 42 50 20-14 42-28 42-50 0-22-22-34-42-13Z';

const DEFAULT_MARKER = {
  ribbon: '#efb2c8',
  ribbonShade: '#d589a6',
  beads: ['#89bde6', '#ee8fa8'],
};

function heartBeadSvg(id, fill, highlight) {
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>` +
    `<radialGradient id="${id}" cx="36%" cy="32%" r="65%">` +
    `<stop offset="0%" stop-color="${highlight}" stop-opacity=".95"/>` +
    `<stop offset="48%" stop-color="${fill}" stop-opacity=".78"/>` +
    `<stop offset="100%" stop-color="${fill}" stop-opacity=".92"/>` +
    `</radialGradient></defs>` +
    `<path d="${HEART_PATH}" fill="url(#${id})" stroke="rgba(255,255,255,.72)" stroke-width="4.5"/>` +
    `<ellipse cx="32" cy="36" rx="9" ry="5.5" transform="rotate(-24 32 36)" fill="rgba(255,255,255,.68)"/>` +
    `</svg>`;
}

function silverHeartFaceSvg(id, engraved) {
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>` +
    `<linearGradient id="${id}-metal" x1="12%" y1="10%" x2="88%" y2="90%">` +
    `<stop offset="0%" stop-color="#f7f9fb"/>` +
    `<stop offset="22%" stop-color="#cfd5dc"/>` +
    `<stop offset="44%" stop-color="#ffffff"/>` +
    `<stop offset="68%" stop-color="#9aa3ad"/>` +
    `<stop offset="86%" stop-color="#dde2e7"/>` +
    `<stop offset="100%" stop-color="#7c8590"/>` +
    `</linearGradient>` +
    `<linearGradient id="${id}-rim" x1="0%" y1="0%" x2="100%" y2="100%">` +
    `<stop offset="0%" stop-color="#ffffff"/>` +
    `<stop offset="50%" stop-color="#9ca4ae"/>` +
    `<stop offset="100%" stop-color="#eef2f6"/>` +
    `</linearGradient>` +
    `<radialGradient id="${id}-gloss" cx="35%" cy="28%" r="58%">` +
    `<stop offset="0%" stop-color="rgba(255,255,255,.62)"/>` +
    `<stop offset="55%" stop-color="rgba(255,255,255,0)"/>` +
    `</radialGradient></defs>` +
    `<path d="${HEART_PATH}" fill="url(#${id}-metal)" stroke="url(#${id}-rim)" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="${HEART_PATH}" fill="url(#${id}-gloss)"/>` +
    `<circle cx="50" cy="37" r="3.4" fill="#4f5660" stroke="#e9edf2" stroke-width="1.5"/>` +
    (engraved
      ? `<text x="50" y="59" text-anchor="middle" class="charm-engrave-hi" transform="rotate(-14 50 57)">Peiry Tale</text>` +
        `<text x="50" y="58" text-anchor="middle" class="charm-engrave" transform="rotate(-14 50 57)">Peiry Tale</text>`
      : '') +
    `</svg>`;
}

function silverHeartEdgeSvg() {
  return `<svg viewBox="0 0 100 100" aria-hidden="true">` +
    `<path d="${HEART_PATH}" fill="#aeb6bf" stroke="#767f8a" stroke-width="4" stroke-linejoin="round"/>` +
    `</svg>`;
}

let bookmarkRenderSeq = 0;

export function bookBookmarkMarkup(item, index = 0) {
  const palette = item?.marker || DEFAULT_MARKER;
  const uid = `bm-${(item?.id || 'book').replace(/[^a-z0-9_-]/gi, '')}-${index}-${++bookmarkRenderSeq}`;
  const ribbon = palette.ribbon || DEFAULT_MARKER.ribbon;
  const shade = palette.ribbonShade || DEFAULT_MARKER.ribbonShade;
  const [beadA, beadB] = palette.beads || DEFAULT_MARKER.beads;

  // Compact S-curve ribbon from the spine-side bottom slot to the beads & knot.
  const ribbonSvg =
    `<svg class="bookmark-ribbon-svg" viewBox="0 0 120 120" aria-hidden="true">` +
    `<defs><linearGradient id="${uid}-rib" x1="0%" y1="0%" x2="100%" y2="100%">` +
    `<stop offset="0%" stop-color="${shade}"/>` +
    `<stop offset="45%" stop-color="${ribbon}"/>` +
    `<stop offset="100%" stop-color="${shade}"/>` +
    `</linearGradient></defs>` +
    `<path d="M24 0 C18 22, 16 34, 34 46 C46 54, 52 63, 58 76" fill="none" stroke="url(#${uid}-rib)" stroke-width="5.2" stroke-linecap="round"/>` +
    `<path d="M24 0 C18 22, 16 34, 34 46 C46 54, 52 63, 58 76" fill="none" stroke="rgba(255,255,255,.42)" stroke-width="1.4" stroke-dasharray="2 3" stroke-linecap="round"/>` +
    // Ribbon knot loop & softly draped gravity-curved tail below the 5th bead
    `<path d="M59 74 C70 81, 79 93, 85 107" fill="none" stroke="url(#${uid}-rib)" stroke-width="4.4" stroke-linecap="round"/>` +
    `<ellipse cx="59" cy="75" rx="5.2" ry="3.8" transform="rotate(-28 59 75)" fill="${ribbon}" stroke="${shade}" stroke-width="1.2"/>` +
    `</svg>`;

  const pearl = (cls) =>
    `<span class="bm-bead bm-pearl ${cls}"><i></i><i></i></span>`;
  const glassHeart = (cls, id, color) =>
    `<span class="bm-bead bm-heart-bead ${cls}">` +
    `<i class="bm-layer front">${heartBeadSvg(id, color, '#ffffff')}</i>` +
    `<i class="bm-layer mid">${heartBeadSvg(id + 'm', color, '#fff7fb')}</i>` +
    `<i class="bm-layer back">${heartBeadSvg(id + 'b', color, '#ffffff')}</i>` +
    `</span>`;

  const ring =
    `<span class="bm-jump-ring">` +
    `<i class="bm-ring-layer a"></i><i class="bm-ring-layer b"></i>` +
    `</span>`;

  const charm =
    `<span class="bm-heart-charm" data-bookmark-charm="silver-heart">` +
    `<i class="bm-charm-layer edge e1">${silverHeartEdgeSvg()}</i>` +
    `<i class="bm-charm-layer edge e2">${silverHeartEdgeSvg()}</i>` +
    `<i class="bm-charm-layer edge e3">${silverHeartEdgeSvg()}</i>` +
    `<i class="bm-charm-layer front">${silverHeartFaceSvg(uid + '-f', true)}</i>` +
    `<i class="bm-charm-layer back">${silverHeartFaceSvg(uid + '-b', false)}</i>` +
    `</span>`;

  return (
    `<span class="book-ribbon book-marker-pendant" data-bookmark="heart-metal" aria-hidden="true">` +
    ribbonSvg +
    pearl('p1') +
    glassHeart('h1', uid + '-h1', beadA) +
    pearl('p2') +
    glassHeart('h2', uid + '-h2', beadB) +
    pearl('p3') +
    ring +
    charm +
    `</span>`
  );
}
