import {swatchToneKey} from './swatch-tone.js';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// Pocket Library ("袖珍圖書館") quick-browse shelf controller for books and swatches.
// Renders items along a gentle curved arc over a storybook shelf ledge with
// mouse drag, touch swipe + inertia, wheel stepping, ribbon scrubbing, and keyboard support.
export class PocketLibrary {
  constructor(root, {kind, items, initialIndex, lang, labels, asset, bookAsset, isBookBright, brightenBook, reducedMotion, onSelect, onInspect}) {
    this.root = root;
    this.kind = kind;
    this.items = items;
    this.lang = lang;
    this.labels = labels;
    this.asset = asset;
    this.bookAsset = bookAsset;
    this.isBookBright = isBookBright || (() => false);
    this.brightenBook = brightenBook;
    this.reducedMotion = reducedMotion;
    this.onSelect = onSelect;
    this.onInspect = onInspect;

    this.pos = clamp(initialIndex, 0, Math.max(0, items.length - 1));
    this.target = this.pos;
    this.activeIndex = Math.round(this.pos);
    this.frame = 0;
    this.lastTime = 0;
    this.drag = null;
    this.hoverAnchor = null;
    this.wheelAccum = 0;
    this.wheelTimer = 0;
    this.brightened = new Set();
    this.disposed = false;

    this.build();
    this.bind();
    this.layout(true);
    this.warmVisibleCovers();
    this.warmVisibleSwatches();
  }

  build() {
    const {kind, items, lang, labels, asset, bookAsset} = this;
    const isBook = kind === 'book';

    const cardsMarkup = items.map((item, i) => {
      const name = item.name[lang];
      if (isBook) {
        const brightReady = this.isBookBright(item.texture);
        const coverUrl = bookAsset(item.texture);
        const ribbon = item.marker?.ribbon || '#efb0c7';
        const ribbonShade = item.marker?.ribbonShade || '#d485a3';
        return `<button type="button" class="pocket-card pocket-book" data-pocket-index="${i}" data-item="${item.id}" aria-label="${name}">
          <span class="pocket-book-pages" aria-hidden="true"></span>
          <span class="pocket-book-face">
            <img src="${coverUrl}"${brightReady ? '' : ' data-book-tone="pending"'} alt="" draggable="false">
            <span class="pocket-book-spine" aria-hidden="true"></span>
            <span class="pocket-book-stitch" aria-hidden="true"></span>
          </span>
          <span class="pocket-book-ribbon" style="--ribbon:${ribbon};--ribbon-shade:${ribbonShade}" aria-hidden="true"><i>✦</i></span>
        </button>`;
      }
      const eager = Math.abs(i - this.activeIndex) <= 8;
      const url = asset(item.texture);
      return `<button type="button" class="pocket-card pocket-swatch" data-pocket-index="${i}" data-item="${item.id}" data-swatch-tone="${swatchToneKey(item.id)}" aria-label="${name}">
        <span class="pocket-swatch-pin" aria-hidden="true"></span>
        <span class="pocket-swatch-frame">
          <img ${eager ? `src="${url}"` : `data-src="${url}"`} alt="" draggable="false">
        </span>
      </button>`;
    }).join('');

    let railMarkup;
    if (items.length <= 12) {
      const dots = items.map((item, i) =>
        `<button type="button" class="pocket-dot" data-pocket-dot="${i}" aria-label="${i + 1} · ${item.name[lang]}" aria-pressed="${i === this.activeIndex}"></button>`
      ).join('');
      railMarkup = `<div class="pocket-dots" role="group" aria-label="${labels.browseScrubber[lang]}">${dots}</div>`;
    } else {
      railMarkup = `<div class="pocket-scrubber">
        <input type="range" class="pocket-range" min="0" max="${items.length - 1}" step="1" value="${this.activeIndex}" aria-label="${labels.browseScrubber[lang]}">
      </div>`;
    }

    this.root.innerHTML = `
      <div class="pocket-library" data-pocket-kind="${kind}">
        <div class="pocket-stage" tabindex="0" role="region" aria-label="${labels.quickBrowse[lang]}">
          <div class="pocket-arc">${cardsMarkup}</div>
          <div class="pocket-ledge" aria-hidden="true"></div>
        </div>
        <div class="pocket-bar">
          ${railMarkup}
        </div>
      </div>
    `;

    this.stage = this.root.querySelector('.pocket-stage');
    this.cards = [...this.root.querySelectorAll('.pocket-card')];
    this.dots = [...this.root.querySelectorAll('.pocket-dot')];
    this.range = this.root.querySelector('.pocket-range');
  }

  bind() {
    this.resizeObserver = new ResizeObserver(() => this.layout(true));
    this.resizeObserver.observe(this.stage);

    this.onPointerDown = e => {
      if (e.button !== 0 || !e.isPrimary) return;
      const wasHoverEngaged = Boolean(this.hoverAnchor?.engaged);
      this.hoverAnchor = null;
      const card = e.target.closest('.pocket-card');
      this.drag = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastT: performance.now(),
        startPos: this.pos,
        velocity: 0,
        moved: false,
        captured: false,
        wasHoverEngaged,
        cardIndex: card ? Number(card.dataset.pocketIndex) : -1,
      };
    };

    this.onPointerMove = e => {
      const d = this.drag;
      if (d && d.id === e.pointerId) {
        const dx = e.clientX - d.startX;
        const dy = e.clientY - d.startY;
        if (!d.moved) {
          if (Math.hypot(dx, dy) < 8) return;
          if (Math.abs(dy) > Math.abs(dx) * 1.25) {
            this.drag = null;
            return;
          }
          d.moved = true;
          this.stage.classList.add('is-dragging');
          try {
            this.stage.setPointerCapture(e.pointerId);
            d.captured = true;
          } catch {/* Pointer capture may be unavailable in synthetic tests. */}
        }
        const now = performance.now();
        const dt = Math.max(8, now - d.lastT);
        const stepPx = this.dragUnit();
        const instantVel = -((e.clientX - d.lastX) / stepPx) / (dt / 1000);
        d.velocity = d.velocity * 0.55 + instantVel * 0.45;
        d.lastX = e.clientX;
        d.lastT = now;

        const raw = d.startPos - dx / stepPx;
        const max = this.items.length - 1;
        // Soft rubber-band resistance beyond either shelf end.
        this.pos = raw < 0 ? raw * 0.28 : raw > max ? max + (raw - max) * 0.28 : raw;
        this.target = clamp(Math.round(this.pos), 0, max);
        this.layout(false);
        this.syncActive(this.target);
        return;
      }

      // Desktop hover-to-glide: sweeping the pointer across the shelf smoothly
      // glides the arc just like the Pocket Library study, no scroll wheel needed.
      if (e.pointerType === 'touch' || this.items.length <= 1) return;
      this.hoverGlide(e.clientX, e.clientY);
    };

    this.onPointerLeave = e => {
      if (e.pointerType === 'touch' || this.drag) return;
      this.hoverAnchor = null;
      // Settle cleanly onto the active item when the cursor leaves the shelf.
      this.goTo(this.activeIndex);
    };

    this.onPointerUp = e => {
      const d = this.drag;
      if (!d || d.id !== e.pointerId) return;
      this.drag = null;
      this.stage.classList.remove('is-dragging');
      if (d.captured) {
        try { this.stage.releasePointerCapture(e.pointerId); } catch {/* ignore */}
      }
      if (d.moved) {
        this.suppressClick = true;
        setTimeout(() => { this.suppressClick = false; }, 60);
        const projected = this.pos + clamp(d.velocity * 0.14, -2.6, 2.6);
        this.goTo(clamp(Math.round(projected), 0, this.items.length - 1));
      } else {
        this.pendingHoverOpen = d.wasHoverEngaged;
      }
    };

    this.onClick = e => {
      const hoverOpen = this.pendingHoverOpen;
      this.pendingHoverOpen = false;
      if (this.suppressClick) return;
      const dot = e.target.closest('[data-pocket-dot]');
      if (dot) {
        this.goTo(Number(dot.dataset.pocketDot));
        return;
      }
      const card = e.target.closest('.pocket-card');
      const inStage = Boolean(e.target.closest('.pocket-stage'));
      if (!card && !inStage) return;
      // After desktop hover-gliding, clicking right where the cursor stopped opens
      // the spotlighted item immediately so the user never has to chase the center card.
      if (hoverOpen) {
        this.hoverAnchor = null;
        this.onInspect(this.activeIndex);
        return;
      }
      if (!card) return;
      const idx = Number(card.dataset.pocketIndex);
      if (idx === this.activeIndex && Math.abs(this.pos - idx) < 0.55) {
        this.onInspect(idx);
      } else {
        this.hoverAnchor = null;
        this.goTo(idx);
      }
    };

    this.onWheel = e => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!delta) return;
      e.preventDefault();
      this.wheelAccum += delta;
      clearTimeout(this.wheelTimer);
      this.wheelTimer = setTimeout(() => { this.wheelAccum = 0; }, 160);
      const threshold = 48;
      if (Math.abs(this.wheelAccum) >= threshold) {
        const steps = Math.sign(this.wheelAccum);
        this.wheelAccum = 0;
        this.step(steps);
      }
    };

    this.onRangeInput = () => {
      if (!this.range) return;
      this.goTo(Number(this.range.value));
    };

    this.onKeyDown = e => {
      if (e.target === this.range) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault(); e.stopPropagation(); this.step(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault(); e.stopPropagation(); this.step(1);
      } else if (e.key === 'Home') {
        e.preventDefault(); e.stopPropagation(); this.goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault(); e.stopPropagation(); this.goTo(this.items.length - 1);
      } else if ((e.key === 'Enter' || e.key === ' ') && e.target === this.stage) {
        e.preventDefault(); e.stopPropagation(); this.onInspect(this.activeIndex);
      }
    };

    this.stage.addEventListener('pointerdown', this.onPointerDown);
    this.stage.addEventListener('pointermove', this.onPointerMove);
    this.stage.addEventListener('pointerleave', this.onPointerLeave);
    this.stage.addEventListener('pointerup', this.onPointerUp);
    this.stage.addEventListener('pointercancel', this.onPointerUp);
    this.stage.addEventListener('wheel', this.onWheel, {passive: false});
    this.stage.addEventListener('keydown', this.onKeyDown);
    this.root.addEventListener('click', this.onClick);
    this.range?.addEventListener('input', this.onRangeInput);
  }

  hoverGlide(clientX, clientY) {
    const rect = this.stage?.getBoundingClientRect();
    if (!rect?.width) return;
    const pad = Math.min(rect.width * 0.11, 74);
    const usable = Math.max(1, rect.width - pad * 2);
    const u = clamp((clientX - rect.left - pad) / usable, 0, 1);
    const maxIdx = this.items.length - 1;

    if (!this.hoverAnchor) {
      this.hoverAnchor = {u0: u, pos0: this.pos, maxTravel: 0, lastX: clientX, lastY: clientY, engaged: false};
      return;
    }
    const anchor = this.hoverAnchor;
    const stepDx = Math.abs(clientX - anchor.lastX);
    const stepDy = Math.abs(clientY - anchor.lastY);
    anchor.lastX = clientX;
    anchor.lastY = clientY;
    // Ignore mostly-vertical motion so moving down toward the CTA/pager never drifts the picked item.
    if (anchor.engaged && stepDy > stepDx * 1.45 && stepDy > 3) return;

    anchor.maxTravel = Math.max(anchor.maxTravel, Math.abs(u - anchor.u0));
    // Ignore tiny entry jitter so clicking the initially centered item never shifts it.
    if (anchor.maxTravel < 0.014) return;
    anchor.engaged = true;

    let anchored;
    if (u <= anchor.u0) {
      anchored = anchor.u0 > 0.001 ? anchor.pos0 * (u / anchor.u0) : 0;
    } else {
      anchored = anchor.u0 < 0.999 ? anchor.pos0 + (maxIdx - anchor.pos0) * ((u - anchor.u0) / (1 - anchor.u0)) : maxIdx;
    }
    const linear = u * maxIdx;
    const relax = clamp((anchor.maxTravel - 0.08) / 0.26, 0, 1);
    const nextTarget = clamp(anchored + (linear - anchored) * relax, 0, maxIdx);

    this.target = nextTarget;
    this.syncActive(clamp(Math.round(nextTarget), 0, maxIdx));
    if (this.reducedMotion()) {
      this.pos = nextTarget;
      this.layout(true);
    } else {
      this.kick();
    }
  }

  dragUnit() {
    const w = this.stage?.clientWidth || 560;
    return clamp(w * (this.items.length > 12 ? 0.17 : 0.24), 72, 155);
  }

  step(delta) {
    const n = this.items.length;
    const next = (this.target + (delta % n) + n) % n;
    this.goTo(next);
  }

  goTo(index, instant = false) {
    const clamped = clamp(index, 0, Math.max(0, this.items.length - 1));
    this.hoverAnchor = null;
    this.target = clamped;
    this.syncActive(clamped);
    if (instant || this.reducedMotion()) {
      this.pos = clamped;
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.layout(true);
      this.warmVisibleCovers();
      this.warmVisibleSwatches();
      return;
    }
    this.kick();
  }

  syncActive(index) {
    if (this.activeIndex === index) return;
    this.activeIndex = index;
    if (this.range && Number(this.range.value) !== index) this.range.value = String(index);
    this.dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === index)));
    this.onSelect(index);
    this.warmVisibleCovers();
    this.warmVisibleSwatches();
  }

  kick() {
    if (this.frame || this.disposed) return;
    this.lastTime = performance.now();
    const tick = now => {
      this.frame = 0;
      if (this.disposed) return;
      const dt = Math.min(0.05, Math.max(0.004, (now - this.lastTime) / 1000));
      this.lastTime = now;
      const diff = this.target - this.pos;
      if (Math.abs(diff) < 0.003 || this.reducedMotion()) {
        this.pos = this.target;
        this.layout(true);
        this.warmVisibleCovers();
        this.warmVisibleSwatches();
        return;
      }
      this.pos += diff * (1 - Math.exp(-12.5 * dt));
      this.layout(false);
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  layout(settled) {
    if (!this.stage || this.disposed) return;
    const width = this.stage.clientWidth || 620;
    const height = this.stage.clientHeight || 280;
    const compact = width < 460;
    const spread = Math.min(width * (compact ? 0.43 : 0.44), compact ? 185 : 310);
    const lift = Math.min(height * 0.145, compact ? 28 : 40);
    const maxVisible = compact ? 3.2 : 4.4;
    const nearest = clamp(Math.round(this.pos), 0, this.items.length - 1);

    for (let i = 0; i < this.cards.length; i++) {
      const card = this.cards[i];
      const d = i - this.pos;
      const abs = Math.abs(d);
      if (abs > maxVisible + 0.4) {
        card.style.visibility = 'hidden';
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.tabIndex = -1;
        card.dataset.active = 'false';
        card.removeAttribute('aria-current');
        continue;
      }
      const z = Math.exp(-d * d * 0.72);
      const tx = Math.tanh(d * (compact ? 0.64 : 0.54)) * spread;
      const ty = -z * lift + abs * (compact ? 3.5 : 4.5);
      const tilt = Math.sign(d) * (3.6 + 3.1 * Math.min(abs, 3)) * (1 - z);
      const sx = 0.56 + 0.44 * z;
      const sy = 0.62 + 0.38 * z;
      const fade = abs > maxVisible - 0.9 ? clamp(1 - (abs - (maxVisible - 0.9)) / 1.1, 0, 1) : 1;
      const isCenter = i === nearest;

      card.style.visibility = 'visible';
      if (this.kind === 'fabric') this.hydrateCard(i);
      card.style.pointerEvents = fade > 0.25 ? 'auto' : 'none';
      card.style.opacity = fade.toFixed(3);
      card.style.zIndex = String(30 - Math.round(abs * 5));
      card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      card.dataset.active = String(isCenter);
      if (isCenter) {
        card.setAttribute('aria-current', 'true');
        card.tabIndex = 0;
      } else {
        card.removeAttribute('aria-current');
        card.tabIndex = settled && abs <= 2.2 ? 0 : -1;
      }
    }
  }

  hydrateCard(index) {
    const img = this.cards[index]?.querySelector('img[data-src]');
    if (!img) return;
    img.src = img.dataset.src;
    delete img.dataset.src;
  }

  warmVisibleSwatches() {
    if (this.kind !== 'fabric') return;
    const center = this.activeIndex;
    for (let i = Math.max(0, center - 8); i <= Math.min(this.items.length - 1, center + 8); i++) {
      this.hydrateCard(i);
    }
  }

  warmVisibleCovers() {
    if (this.kind !== 'book' || !this.brightenBook) return;
    const center = this.activeIndex;
    const centerItem = this.items[center];
    if (centerItem?.back) {
      this.brightenBook(centerItem.back, this.asset(centerItem.back)).catch(() => {});
    }
    for (let i = Math.max(0, center - 3); i <= Math.min(this.items.length - 1, center + 3); i++) {
      const item = this.items[i];
      if (this.brightened.has(item.id)) continue;
      this.brightened.add(item.id);
      const card = this.cards[i];
      this.brightenBook(item.texture, this.asset(item.texture)).then(url => {
        if (this.disposed || !url || !card?.isConnected) return;
        const img = card.querySelector('img');
        if (img) {
          if (img.src !== url) img.src = url;
          delete img.dataset.bookTone;
        }
      }).catch(() => { this.brightened.delete(item.id); });
    }
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    clearTimeout(this.wheelTimer);
    this.resizeObserver?.disconnect();
    this.stage?.removeEventListener('pointerdown', this.onPointerDown);
    this.stage?.removeEventListener('pointermove', this.onPointerMove);
    this.stage?.removeEventListener('pointerleave', this.onPointerLeave);
    this.stage?.removeEventListener('pointerup', this.onPointerUp);
    this.stage?.removeEventListener('pointercancel', this.onPointerUp);
    this.stage?.removeEventListener('wheel', this.onWheel);
    this.stage?.removeEventListener('keydown', this.onKeyDown);
    this.root?.removeEventListener('click', this.onClick);
    this.range?.removeEventListener('input', this.onRangeInput);
  }
}
