/**
 * Liquid glass refraction.
 *
 * Builds a displacement map per element (bending the backdrop near the
 * rounded edges, like a thick pane of glass) and applies it with
 * `backdrop-filter: url(#filter)`. Only Chromium supports SVG filters in
 * backdrop-filter, so other browsers keep the plain frosted material.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function supportsRefraction(): boolean {
  const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
  const chromium = !!brands?.some((b) => /Chromium|Google Chrome|Microsoft Edge/.test(b.brand));
  if (!chromium) return false;
  if (matchMedia('(prefers-reduced-transparency: reduce)').matches) return false;
  return CSS.supports('backdrop-filter', 'url(#x) blur(1px)');
}

function sdRoundRect(px: number, py: number, hw: number, hh: number, r: number) {
  const qx = Math.abs(px) - (hw - r);
  const qy = Math.abs(py) - (hh - r);
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
  const inside = Math.min(Math.max(qx, qy), 0);
  return { d: outside + inside - r, qx, qy };
}

function buildMap(w: number, h: number, radius: number, bezel: number): string {
  // Compute at half resolution; the filter scales it back up smoothly.
  const s = 0.5;
  const cw = Math.max(2, Math.round(w * s));
  const ch = Math.max(2, Math.round(h * s));
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  const img = ctx.createImageData(cw, ch);
  const data = img.data;
  const hw = w / 2;
  const hh = h / 2;
  const r = Math.min(radius, hw, hh);

  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const px = (x + 0.5) / s - hw;
      const py = (y + 0.5) / s - hh;
      const { d, qx, qy } = sdRoundRect(px, py, hw, hh, r);
      const dist = -d; // distance in from the edge
      let dx = 0;
      let dy = 0;
      if (dist >= 0 && dist < bezel) {
        let nx: number;
        let ny: number;
        if (qx > 0 && qy > 0) {
          const l = Math.hypot(qx, qy) || 1;
          nx = (qx / l) * Math.sign(px);
          ny = (qy / l) * Math.sign(py);
        } else if (qx > qy) {
          nx = Math.sign(px);
          ny = 0;
        } else {
          nx = 0;
          ny = Math.sign(py);
        }
        // convex lens profile: strongest at the rim, easing to zero inside
        const t = 1 - dist / bezel;
        const mag = t * t * (3 - 2 * t);
        dx = -nx * mag;
        dy = -ny * mag;
      }
      const i = (y * cw + x) * 4;
      data[i] = 128 + dx * 127;
      data[i + 1] = 128 + dy * 127;
      data[i + 2] = 128;
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

export function initLiquidGlass(root: ParentNode = document) {
  if (!supportsRefraction()) return;

  let defs = document.getElementById('lg-defs') as SVGSVGElement | null;
  if (!defs) {
    defs = document.createElementNS(SVG_NS, 'svg');
    defs.id = 'lg-defs';
    defs.setAttribute('aria-hidden', 'true');
    defs.setAttribute('width', '0');
    defs.setAttribute('height', '0');
    defs.style.position = 'absolute';
    document.body.appendChild(defs);
  }

  let count = 0;
  const apply = (el: HTMLElement) => {
    const w = Math.round(el.offsetWidth);
    const h = Math.round(el.offsetHeight);
    if (w < 8 || h < 8) return;
    const key = `${w}x${h}`;
    if (el.dataset.lgKey === key) return;
    el.dataset.lgKey = key;

    const cs = getComputedStyle(el);
    const radius = parseFloat(cs.borderTopLeftRadius) || 0;
    const bezel = Math.min(parseFloat(el.dataset.bezel || '20'), w / 2, h / 2);
    const strength = parseFloat(el.dataset.strength || '1');
    const map = buildMap(w, h, radius, bezel);
    if (!map) return;

    const id = el.dataset.lgId || `lg-${count++}-${Math.random().toString(36).slice(2, 6)}`;
    el.dataset.lgId = id;

    let filter = document.getElementById(id) as SVGFilterElement | null;
    if (!filter) {
      const f = document.createElementNS(SVG_NS, 'filter');
      f.id = id;
      f.setAttribute('color-interpolation-filters', 'sRGB');
      f.setAttribute('filterUnits', 'userSpaceOnUse');
      f.setAttribute('primitiveUnits', 'userSpaceOnUse');
      const image = document.createElementNS(SVG_NS, 'feImage');
      image.setAttribute('result', 'map');
      image.setAttribute('preserveAspectRatio', 'none');
      const disp = document.createElementNS(SVG_NS, 'feDisplacementMap');
      disp.setAttribute('in', 'SourceGraphic');
      disp.setAttribute('in2', 'map');
      disp.setAttribute('xChannelSelector', 'R');
      disp.setAttribute('yChannelSelector', 'G');
      f.append(image, disp);
      defs!.appendChild(f);
      filter = f;
    }
    filter.setAttribute('x', '0');
    filter.setAttribute('y', '0');
    filter.setAttribute('width', String(w));
    filter.setAttribute('height', String(h));
    const image = filter.querySelector('feImage')!;
    image.setAttribute('href', map);
    image.setAttribute('x', '0');
    image.setAttribute('y', '0');
    image.setAttribute('width', String(w));
    image.setAttribute('height', String(h));
    filter.querySelector('feDisplacementMap')!.setAttribute('scale', String(Math.round(bezel * 1.6 * strength)));

    el.style.setProperty('--lg-filter', `url(#${id})`);
    el.classList.add('is-liquid');
  };

  const els = Array.from(root.querySelectorAll<HTMLElement>('[data-liquid]'));
  const ro = new ResizeObserver((entries) => entries.forEach((e) => apply(e.target as HTMLElement)));
  els.forEach((el) => {
    apply(el);
    ro.observe(el);
  });
}

/** Moves the glass sheen towards the pointer. */
export function initSheen() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.addEventListener(
    'pointermove',
    (e) => {
      const target = (e.target as Element | null)?.closest?.<HTMLElement>('.glass');
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      target.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    },
    { passive: true },
  );
}

/**
 * Draws section rules and list hairlines as they scroll into view.
 * Content itself is never hidden; only lines are drawn.
 */
export function initDraw() {
  const els = document.querySelectorAll<HTMLElement>('.label:not(.no-rule), [data-draw], [data-draw-rows]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-drawn'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-drawn');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0 },
  );
  els.forEach((el) => io.observe(el));
}
