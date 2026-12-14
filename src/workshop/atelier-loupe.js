import {bookTextureTone, liftTonePixels} from './book-tone.js';
import {applySwatchTonePixels, swatchToneForItem} from './swatch-tone.js';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// Cache prepared tone-matched offscreen source canvases per texture+item key.
const preparedSources = new Map();

async function prepareSource(url, {kind, itemId, textureId, alreadyBright = false}) {
  const key = `${kind}:${itemId}:${textureId}:${url}:${alreadyBright ? 1 : 0}`;
  if (preparedSources.has(key)) return preparedSources.get(key);
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
  await img.decode();
  const nw = img.naturalWidth, nh = img.naturalHeight;
  const maxDim = 900;
  const scale = Math.min(1, maxDim / Math.max(nw, nh));
  const width = Math.max(1, Math.round(nw * scale));
  const height = Math.max(1, Math.round(nh * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', {willReadFrequently: true});
  ctx.drawImage(img, 0, 0, width, height);
  if (kind === 'fabric') {
    const imageData = ctx.getImageData(0, 0, width, height);
    applySwatchTonePixels(imageData.data, swatchToneForItem(itemId));
    ctx.putImageData(imageData, 0, 0);
  } else if (kind === 'book' && !alreadyBright) {
    const imageData = ctx.getImageData(0, 0, width, height);
    liftTonePixels(imageData.data, bookTextureTone(textureId));
    ctx.putImageData(imageData, 0, 0);
  }
  const result = {canvas, width, height};
  if (preparedSources.size > 16) {
    const oldest = preparedSources.keys().next().value;
    preparedSources.delete(oldest);
  }
  preparedSources.set(key, result);
  return result;
}

// Compute the rendered image crop rectangle inside `el` when styled with object-fit: cover.
function coverCrop(imgW, imgH, boxW, boxH) {
  const imgRatio = imgW / imgH;
  const boxRatio = boxW / boxH;
  if (Math.abs(imgRatio - boxRatio) < 0.002) {
    return {sx: 0, sy: 0, sw: imgW, sh: imgH};
  }
  if (imgRatio > boxRatio) {
    const sw = imgH * boxRatio;
    return {sx: (imgW - sw) / 2, sy: 0, sw, sh: imgH};
  }
  const sh = imgW / boxRatio;
  return {sx: 0, sy: (imgH - sh) / 2, sw: imgW, sh};
}

// Interactive Peiry Tale optical magnifying loupe for clothbound books and fabric swatches.
export class AtelierLoupe {
  constructor(stageEl, targetEl, options) {
    this.stageEl = stageEl;
    this.targetEl = targetEl;
    this.kind = options.kind;
    this.itemId = options.itemId;
    this.textureId = options.textureId;
    this.url = options.url;
    this.alreadyBright = Boolean(options.alreadyBright);
    this.lang = options.lang;
    this.labels = options.labels;
    this.fitCover = options.fitCover !== false;

    this.u = 0.5;
    this.v = 0.46;
    this.source = null;
    this.disposed = false;
    this.pointerActive = false;
    this.activePointerId = null;
    this.frame = 0;

    this.build();
    this.bind();
    this.load();
  }

  build() {
    this.overlay = document.createElement('div');
    this.overlay.className = 'loupe-overlay';
    this.overlay.innerHTML = `<canvas class="loupe-canvas" tabindex="0" role="application" aria-label="${this.labels.loupeAria[this.lang]}"></canvas>`;
    this.stageEl.append(this.overlay);
    this.canvas = this.overlay.querySelector('.loupe-canvas');
    this.ctx = this.canvas.getContext('2d');
  }

  bind() {
    this.resizeObserver = new ResizeObserver(() => this.scheduleDraw());
    this.resizeObserver.observe(this.stageEl);

    const updateFromPointer = (e, isTouch) => {
      const targetRect = this.targetEl.getBoundingClientRect();
      if (!targetRect.width || !targetRect.height) return;
      let clientX = e.clientX;
      let clientY = e.clientY;
      if (isTouch) {
        const radius = this.lensRadius(targetRect);
        const upward = radius + 24;
        // Shift lens above fingertip so the magnified glass stays unobstructed;
        // invert gently only if fingertip is near the top edge.
        clientY = clientY - upward < targetRect.top - 12 ? clientY + radius * 0.55 : clientY - upward;
      }
      this.u = clamp((clientX - targetRect.left) / targetRect.width, 0.02, 0.98);
      this.v = clamp((clientY - targetRect.top) / targetRect.height, 0.02, 0.98);
      this.scheduleDraw();
    };

    this.onPointerDown = e => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (!e.isPrimary) return;
      this.pointerActive = true;
      this.activePointerId = e.pointerId;
      try { this.canvas.setPointerCapture(e.pointerId); } catch {/* synthetic events */}
      updateFromPointer(e, e.pointerType === 'touch');
    };

    this.onPointerMove = e => {
      if (e.pointerType === 'touch') {
        if (!this.pointerActive || e.pointerId !== this.activePointerId) return;
        updateFromPointer(e, true);
        return;
      }
      updateFromPointer(e, false);
    };

    this.onMouseMove = e => {
      if (this.pointerActive) return;
      updateFromPointer(e, false);
    };

    this.onPointerUp = e => {
      if (e.pointerId !== this.activePointerId) return;
      this.pointerActive = false;
      this.activePointerId = null;
      try { this.canvas.releasePointerCapture(e.pointerId); } catch {/* ignore */}
    };

    this.onKeyDown = e => {
      const step = {
        ArrowLeft: [-0.06, 0],
        ArrowRight: [0.06, 0],
        ArrowUp: [0, -0.06],
        ArrowDown: [0, 0.06],
      }[e.key];
      if (!step) return;
      e.preventDefault();
      e.stopPropagation();
      this.u = clamp(this.u + step[0], 0.02, 0.98);
      this.v = clamp(this.v + step[1], 0.02, 0.98);
      this.scheduleDraw();
    };

    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    this.canvas.addEventListener('pointermove', this.onPointerMove);
    this.canvas.addEventListener('mousemove', this.onMouseMove);
    this.canvas.addEventListener('pointerup', this.onPointerUp);
    this.canvas.addEventListener('pointercancel', this.onPointerUp);
    this.canvas.addEventListener('keydown', this.onKeyDown);
  }

  async load() {
    try {
      const src = await prepareSource(this.url, {
        kind: this.kind,
        itemId: this.itemId,
        textureId: this.textureId,
        alreadyBright: this.alreadyBright,
      });
      if (this.disposed) return;
      this.source = src;
      this.scheduleDraw();
    } catch {
      /* Image fallback remains visible underneath. */
    }
  }

  setLang(lang) {
    this.lang = lang;
    this.canvas?.setAttribute('aria-label', this.labels.loupeAria[lang]);
  }

  lensRadius(targetRect) {
    const basis = Math.min(targetRect.width, targetRect.height);
    return clamp(Math.round(basis * 0.24), 44, 68);
  }

  scheduleDraw() {
    if (this.frame || this.disposed) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      if (!this.disposed) this.draw();
    });
  }

  draw() {
    if (!this.source || !this.overlay?.isConnected) return;
    const stageRect = this.stageEl.getBoundingClientRect();
    const targetRect = this.targetEl.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height || !targetRect.width || !targetRect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.round(stageRect.width * dpr);
    const ch = Math.round(stageRect.height * dpr);
    if (this.canvas.width !== cw || this.canvas.height !== ch) {
      this.canvas.width = cw;
      this.canvas.height = ch;
    }

    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, stageRect.width, stageRect.height);

    const {canvas: srcCanvas, width: sw, height: sh} = this.source;
    const crop = this.fitCover
      ? coverCrop(sw, sh, targetRect.width, targetRect.height)
      : {sx: 0, sy: 0, sw, sh};

    const relLeft = targetRect.left - stageRect.left;
    const relTop = targetRect.top - stageRect.top;
    const focalX = relLeft + this.u * targetRect.width;
    const focalY = relTop + this.v * targetRect.height;

    const r = this.lensRadius(targetRect);
    const pad = r + 10;
    const cx = clamp(focalX, pad, Math.max(pad, stageRect.width - pad));
    const cy = clamp(focalY, pad, Math.max(pad, stageRect.height - pad));

    // 1. Subtle rose-gold handle stub angled gracefully at 44° bottom-right.
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(0.76);
    ctx.save();
    ctx.shadowColor = 'rgba(116, 56, 88, 0.25)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    const handleGrad = ctx.createLinearGradient(r - 2, -6, r + 28, 6);
    handleGrad.addColorStop(0, '#c88095');
    handleGrad.addColorStop(0.35, '#fff0d6');
    handleGrad.addColorStop(0.7, '#e4a3b5');
    handleGrad.addColorStop(1, '#b67088');
    ctx.fillStyle = handleGrad;
    ctx.strokeStyle = '#9d5b74';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(r - 3, -5.5, 29, 11, 5.5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#fff9f2';
    ctx.strokeStyle = '#dfb08f';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(r + 22, 0, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 2. Outer blush-plum drop shadow & brushed rose-gold/champagne bezel.
    ctx.save();
    ctx.translate(cx, cy);
    ctx.save();
    ctx.shadowColor = 'rgba(116, 54, 88, 0.30)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = '#a46078';
    ctx.beginPath();
    ctx.arc(0, 0, r + 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const bezelGrad = ctx.createLinearGradient(-r, -r, r, r);
    bezelGrad.addColorStop(0, '#d28e9b');
    bezelGrad.addColorStop(0.24, '#fff4d8');
    bezelGrad.addColorStop(0.5, '#e8a8bb');
    bezelGrad.addColorStop(0.76, '#fff7e0');
    bezelGrad.addColorStop(1, '#c37b91');
    ctx.fillStyle = bezelGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r + 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(146, 82, 108, 0.72)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, r + 1.2, 0, Math.PI * 2);
    ctx.stroke();

    // 3. Magnified 2.45x crystal optical lens interior.
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = '#fffefe';
    ctx.fillRect(-r, -r, r * 2, r * 2);
    const zoom = 2.45;
    const gStep = 14 * zoom;
    const gx0 = ((-cx * zoom) % (gStep * 2) - gStep * 2);
    const gy0 = ((-cy * zoom) % (gStep * 2) - gStep * 2);
    ctx.fillStyle = 'rgba(248, 176, 216, 0.14)';
    for (let x = gx0; x < r * 2; x += gStep * 2) ctx.fillRect(x, -r, gStep, r * 2);
    for (let y = gy0; y < r * 2; y += gStep * 2) ctx.fillRect(-r, y, r * 2, gStep);

    const drawW = targetRect.width * zoom;
    const drawH = targetRect.height * zoom;
    const drawX = -this.u * drawW;
    const drawY = -this.v * drawH;

    if (this.kind === 'fabric') {
      const padMount = 11 * zoom;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#f0cfe0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(drawX - padMount, drawY - padMount, drawW + padMount * 2, drawH + padMount * 2, 10 * zoom);
      ctx.fill();
      ctx.stroke();
    }
    ctx.drawImage(srcCanvas, crop.sx, crop.sy, crop.sw, crop.sh, drawX, drawY, drawW, drawH);

    // Subtle glass curvature reflection & specular highlight arc.
    const sheen = ctx.createLinearGradient(-r * 0.75, -r * 0.75, r * 0.75, r * 0.75);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
    sheen.addColorStop(0.32, 'rgba(255, 255, 255, 0)');
    sheen.addColorStop(0.72, 'rgba(255, 255, 255, 0)');
    sheen.addColorStop(1, 'rgba(128, 66, 98, 0.16)');
    ctx.fillStyle = sheen;
    ctx.fillRect(-r, -r, r * 2, r * 2);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r - 6.5, 3.55, 4.35);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#fff9df';
    ctx.beginPath();
    ctx.arc(-r * 0.68, -r * 0.68, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    this.canvas.dataset.ready = 'true';
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.resizeObserver?.disconnect();
    this.canvas?.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas?.removeEventListener('pointermove', this.onPointerMove);
    this.canvas?.removeEventListener('mousemove', this.onMouseMove);
    this.canvas?.removeEventListener('pointerup', this.onPointerUp);
    this.canvas?.removeEventListener('pointercancel', this.onPointerUp);
    this.canvas?.removeEventListener('keydown', this.onKeyDown);
    this.overlay?.remove();
  }
}
