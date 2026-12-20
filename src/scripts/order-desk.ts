/**
 * Order desk: a working miniature of an order-intake automation.
 *
 * Reads a free-text order (WhatsApp, email, Hinglish, typos and all),
 * matches each line to a catalogue with fuzzy matching, prices it with GST,
 * flags anything uncertain for a person, and drafts the reply.
 *
 * Runs at build time (for the first render) and in the browser.
 * Catalogue, customers and tax rates are demo data for a fictional distributor.
 */

export type Item = {
  sku: string;
  name: string;
  aliases: string[];
  size?: string; // normalised pack size, e.g. "200g", "1kg", "1l"
  variant?: string[];
  unit: string;
  rate: number; // ₹ per unit, before GST
  gst: number; // %
};

export const catalogue: Item[] = [
  { sku: 'TEA-250', name: 'Assam Tea 250 g', aliases: ['tea', 'chai', 'chai patti', 'assam tea', 'tea gold'], size: '250g', unit: 'carton', rate: 2880, gst: 5 },
  { sku: 'GMS-200', name: 'Garam Masala 200 g', aliases: ['masala', 'garam masala'], size: '200g', unit: 'carton', rate: 1840, gst: 5 },
  { sku: 'AGB-ROS', name: 'Agarbatti, Rose (box of 12)', aliases: ['agarbatti', 'incense', 'dhoop'], variant: ['rose', 'gulab'], unit: 'box', rate: 420, gst: 5 },
  { sku: 'AGB-SND', name: 'Agarbatti, Sandal (box of 12)', aliases: ['agarbatti', 'incense', 'dhoop'], variant: ['sandal', 'chandan'], unit: 'box', rate: 450, gst: 5 },
  { sku: 'DET-1K', name: 'Detergent Powder 1 kg', aliases: ['detergent', 'washing powder', 'surf'], size: '1kg', unit: 'carton', rate: 1560, gst: 18 },
  { sku: 'BIS-GLU', name: 'Glucose Biscuits (case)', aliases: ['biscuit', 'glucose biscuit', 'biscuits'], unit: 'case', rate: 960, gst: 18 },
  { sku: 'OIL-MUS', name: 'Mustard Oil 1 L', aliases: ['mustard oil', 'sarson tel', 'sarso tel', 'oil'], size: '1l', unit: 'carton', rate: 2100, gst: 5 },
  { sku: 'SUG-1K', name: 'Sugar 1 kg', aliases: ['sugar', 'cheeni', 'chini'], size: '1kg', unit: 'bag', rate: 1350, gst: 5 },
  { sku: 'ATT-5K', name: 'Wheat Atta 5 kg', aliases: ['atta', 'aata', 'wheat flour', 'flour'], size: '5kg', unit: 'bag', rate: 245, gst: 5 },
  { sku: 'SOP-100', name: 'Bath Soap 100 g (carton of 72)', aliases: ['soap', 'sabun', 'bath soap'], size: '100g', unit: 'carton', rate: 2160, gst: 18 },
  { sku: 'SLT-1K', name: 'Iodised Salt 1 kg', aliases: ['salt', 'namak'], size: '1kg', unit: 'carton', rate: 450, gst: 0 },
];

export const customers = ['Shree Balaji Traders', 'R.K. Retail', 'Nanda Mart', 'Gupta General Store'];

export const samples = [
  {
    id: 'whatsapp',
    label: 'WhatsApp, Hinglish',
    text: 'Bhaiya 40 carton garam masala 200g, 25 box agarbatti rose aur 12 ctn detergent 1kg bhej do. Thursday tak chahiye.\n– Shree Balaji Traders',
  },
  {
    id: 'email',
    label: 'Email PO',
    text: 'PO #4471\nPlease supply:\n- Assam tea 250g x 30 cartons\n- Glucose biscuits x 18 cases\n- Mustard oil 1L x 10 cartons\nDelivery by 24/12.\n\nRegards,\nR.K. Retail',
  },
  {
    id: 'messy',
    label: 'Messy, with typos',
    text: 'need 2 dozen ctn biscut, 15 detergnt 1kg, 8 sarso tel 1 ltr\nalso 20 box agarbati\nkal tak plz. nanda mart',
  },
];

/* ------------------------------------------------------------------ */

const NUM_WORDS: Record<string, number> = {
  ek: 1, one: 1, do: 2, two: 2, teen: 3, three: 3, char: 4, chaar: 4, four: 4, paanch: 5, panch: 5, five: 5,
  chhe: 6, six: 6, saat: 7, seven: 7, aath: 8, eight: 8, nau: 9, nine: 9, das: 10, ten: 10, gyarah: 11,
  eleven: 11, barah: 12, twelve: 12, pandrah: 15, fifteen: 15, bees: 20, twenty: 20, pachees: 25, pachas: 50,
};
const UNIT_WORDS: Record<string, string> = {
  carton: 'carton', cartons: 'carton', ctn: 'carton', ctns: 'carton', peti: 'carton',
  box: 'box', boxes: 'box', dabba: 'box', dibba: 'box',
  case: 'case', cases: 'case',
  bag: 'bag', bags: 'bag', bori: 'bag', bora: 'bag',
  pkt: 'packet', pkts: 'packet', packet: 'packet', packets: 'packet',
  pcs: 'piece', pc: 'piece', piece: 'piece', pieces: 'piece',
};
const FILLER = new Set(
  ('bhaiya bhai ji please plz pls kindly need send bhej bhejo do dena dijiye chahiye chaiye supply also aur and the of type ' +
    'wala wali wale ka ki ke ko se tak by x for us me mein hamein humko order delivery deliver date regards thanks thank ' +
    'hi hello namaste kal aaj parso today tomorrow tmrw some thoda kuch few need required urgent asap').split(' '),
);
const WEEKDAYS: Record<string, number> = {
  sunday: 0, sun: 0, ravivar: 0, itwar: 0,
  monday: 1, mon: 1, somvar: 1,
  tuesday: 2, tue: 2, mangalvar: 2,
  wednesday: 3, wed: 3, budhvar: 3,
  thursday: 4, thu: 4, thurs: 4, guruvar: 4, veervar: 4,
  friday: 5, fri: 5, shukravar: 5,
  saturday: 6, sat: 6, shanivar: 6,
};
const SOME = /\b(some|thoda|kuch|few)\b/i;
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

function lev(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (!m || !n) return m || n;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}
const close = (a: string, b: string) => {
  if (a === b) return true;
  if (a.length < 4 || b.length < 4) return false;
  const d = lev(a, b);
  return d <= (Math.max(a.length, b.length) >= 8 ? 2 : 1);
};
const tokenize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9.\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

function normSize(n: string, u: string): string {
  const unit = u.toLowerCase();
  const v = parseFloat(n);
  if (/^(kg|kgs|kilo)$/.test(unit)) return `${v}kg`;
  if (/^(g|gm|gms|gram|grams)$/.test(unit)) return v >= 1000 ? `${v / 1000}kg` : `${v}g`;
  if (/^(l|ltr|litre|liter|lt)$/.test(unit)) return `${v}l`;
  if (/^(ml)$/.test(unit)) return v >= 1000 ? `${v / 1000}l` : `${v}ml`;
  return `${v}${unit}`;
}

/* ------------------------------------------------------------------ */

export type Line = {
  raw: string;
  qty: number | null;
  unit: string | null;
  item: Item | null;
  candidates: Item[];
  status: 'ok' | 'review';
  reason?: string;
};

export type Result = {
  customer: string | null;
  po: string | null;
  deliver: Date | null;
  deliverText: string | null;
  lines: Line[];
  subtotal: number;
  tax: number;
  total: number;
  orderNo: string;
  reply: string;
  timings: number[]; // ms per stage: read, match, price, review, draft
};

const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

function findCustomer(text: string): string | null {
  const toks = tokenize(text);
  let best: { name: string; score: number } | null = null;
  for (const c of customers) {
    const ct = tokenize(c).filter((t) => t.length > 2);
    const hit = ct.filter((t) => toks.some((x) => close(x, t))).length;
    const score = hit / ct.length;
    if (score >= 0.99 && (!best || score > best.score)) best = { name: c, score };
  }
  if (best) return best.name;
  const sign = text.match(/(?:regards,?|thanks,?|from|[-–—])\s*\n?\s*([A-Z][\w.&' ]{2,40})\s*$/m);
  return sign ? sign[1].trim() : null;
}

function findDate(text: string, today: Date): { date: Date; text: string } | null {
  const t = text.toLowerCase();
  const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const base = day(today);
  const add = (n: number) => new Date(base.getFullYear(), base.getMonth(), base.getDate() + n);
  let m = t.match(/\b(\d{1,2})[/.-](\d{1,2})(?:[/.-](\d{2,4}))?\b/);
  if (m) {
    const d = +m[1];
    const mo = +m[2] - 1;
    let y = m[3] ? +m[3] : base.getFullYear();
    if (y < 100) y += 2000;
    let dt = new Date(y, mo, d);
    if (!m[3] && dt < base) dt = new Date(y + 1, mo, d);
    if (mo >= 0 && mo < 12 && d >= 1 && d <= 31) return { date: dt, text: m[0] };
  }
  m = t.match(new RegExp(`\\b(\\d{1,2})\\s*(${MONTHS.join('|')})[a-z]*\\b`));
  if (m) {
    let dt = new Date(base.getFullYear(), MONTHS.indexOf(m[2]), +m[1]);
    if (dt < base) dt = new Date(base.getFullYear() + 1, MONTHS.indexOf(m[2]), +m[1]);
    return { date: dt, text: m[0] };
  }
  if (/\b(parso|parson|day after tomorrow)\b/.test(t)) return { date: add(2), text: 'parso' };
  if (/\b(kal|tomorrow|tmrw)\b/.test(t)) return { date: add(1), text: 'kal' };
  if (/\b(aaj|today)\b/.test(t)) return { date: add(0), text: 'aaj' };
  for (const [w, n] of Object.entries(WEEKDAYS)) {
    if (new RegExp(`\\b${w}\\b`).test(t)) {
      let diff = (n - base.getDay() + 7) % 7;
      if (diff === 0) diff = 7;
      return { date: add(diff), text: w };
    }
  }
  return null;
}

function splitSegments(text: string): string[] {
  return text
    .split(/\n|,|;|\.\s+(?=[A-Za-z0-9])|\s+aur\s+|\s+and\s+|\s+&\s+|\s+\+\s+/i)
    .map((s) => s.replace(/^\s*[-•*\d]+[.)]\s+/, '').replace(/^\s*[-•*]\s*/, '').trim())
    .filter(Boolean);
}

function readQuantity(seg: string): { qty: number | null; unit: string | null; size: string | null; rest: string } {
  let s = ` ${seg.toLowerCase()} `;
  // dates and PO numbers are not quantities
  s = s
    .replace(/\b\d{1,2}[/.-]\d{1,2}(?:[/.-]\d{2,4})?\b/g, ' ')
    .replace(new RegExp(`\\b\\d{1,2}\\s*(?:${MONTHS.join('|')})[a-z]*\\b`, 'g'), ' ')
    .replace(/\b(?:po|p\.o\.|order)\s*(?:no\.?|number|#)?\s*[:#-]?\s*\d{3,}/g, ' ')
    .replace(new RegExp(`\\b(?:${Object.keys(WEEKDAYS).join('|')})\\b`, 'g'), ' ');
  let size: string | null = null;
  // pack sizes like 200g, 1 kg, 1 ltr are part of the product, not the quantity
  s = s.replace(/(\d+(?:\.\d+)?)\s*(kg|kgs|kilo|g|gm|gms|gram|grams|ml|l|ltr|lt|litre|liter)\b/g, (_, n, u) => {
    size = normSize(n, u);
    return ' ';
  });
  let qty: number | null = null;
  let unit: string | null = null;
  const unitAlt = Object.keys(UNIT_WORDS).join('|');
  const dozen = s.match(/(\d+|[a-z]+)\s+dozen\b/);
  if (dozen) {
    const n = /^\d+$/.test(dozen[1]) ? +dozen[1] : NUM_WORDS[dozen[1]] ?? 1;
    qty = n * 12;
    s = s.replace(dozen[0], ' ');
  }
  const withUnit = s.match(new RegExp(`(\\d+|${Object.keys(NUM_WORDS).join('|')})\\s*(${unitAlt})\\b`));
  if (withUnit) {
    if (qty === null) qty = /^\d+$/.test(withUnit[1]) ? +withUnit[1] : NUM_WORDS[withUnit[1]];
    unit = UNIT_WORDS[withUnit[2]];
    s = s.replace(withUnit[0], ' ');
  } else {
    const unitOnly = s.match(new RegExp(`\\b(${unitAlt})\\b`));
    if (unitOnly) {
      unit = UNIT_WORDS[unitOnly[1]];
      s = s.replace(unitOnly[0], ' ');
    }
    if (qty === null) {
      const times = s.match(/\bx\s*(\d+)\b|\b(\d+)\s*x\b/);
      const bare = s.match(/\b(\d+)\b/);
      if (times) {
        qty = +(times[1] ?? times[2]);
        s = s.replace(times[0], ' ');
      } else if (bare) {
        qty = +bare[1];
        s = s.replace(bare[0], ' ');
      }
    }
  }
  return { qty, unit, size, rest: s };
}

function matchItem(rest: string, size: string | null): { item: Item | null; candidates: Item[]; score: number } {
  const toks = tokenize(rest).filter((t) => !FILLER.has(t) && !/^\d+$/.test(t));
  if (!toks.length) return { item: null, candidates: [], score: 0 };
  const scored = catalogue
    .map((it) => {
      let best = 0;
      for (const alias of it.aliases) {
        const at = alias.split(' ');
        const hits = at.filter((a) => toks.some((t) => close(t, a) || (a.length > 4 && t.startsWith(a)))).length;
        best = Math.max(best, hits / at.length + (hits === at.length ? at.length * 0.05 : 0));
      }
      if (best === 0) return { it, score: 0 };
      let score = best;
      if (it.variant) score += it.variant.some((v) => toks.some((t) => close(t, v))) ? 0.5 : 0;
      if (size && it.size) score += size === it.size ? 0.3 : -0.3;
      return { it, score };
    })
    .filter((x) => x.score >= 0.5)
    .sort((a, b) => b.score - a.score);
  if (!scored.length) return { item: null, candidates: [], score: 0 };
  const top = scored[0];
  const tied = scored.filter((x) => Math.abs(x.score - top.score) < 0.01).map((x) => x.it);
  if (tied.length > 1) return { item: null, candidates: tied, score: top.score };
  return { item: top.it, candidates: [], score: top.score };
}

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const money = inr;

export function fmtDate(d: Date): string {
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}

export function processOrder(text: string, today = new Date()): Result {
  const timings: number[] = [];
  let t0 = now();

  // 1. read: header facts and candidate lines
  const customer = findCustomer(text);
  const poM = text.match(/\b(?:po|p\.o\.|order)\s*(?:no\.?|number|#)?\s*[:#-]?\s*(\d{3,})/i);
  const po = poM ? poM[1] : null;
  const dateM = findDate(text, today);
  const segs = splitSegments(text);
  const parsed = segs.map((raw) => ({ raw, ...readQuantity(raw) }));
  timings.push(now() - t0);

  // 2. match against the catalogue
  t0 = now();
  const lines: Line[] = [];
  for (const p of parsed) {
    const m = matchItem(p.rest, p.size);
    if (!m.item && !m.candidates.length) {
      const words = tokenize(p.rest).filter((t) => !FILLER.has(t) && t.length > 2 && !/^\d+$/.test(t));
      if (words.length && (p.qty !== null || SOME.test(p.raw))) {
        lines.push({ raw: p.raw, qty: p.qty, unit: p.unit, item: null, candidates: [], status: 'review', reason: p.qty === null ? 'Not in catalogue, no quantity' : 'Not in catalogue' });
      }
      continue;
    }
    if (m.candidates.length) {
      lines.push({ raw: p.raw, qty: p.qty, unit: p.unit, item: null, candidates: m.candidates, status: 'review', reason: 'Which one?' });
      continue;
    }
    if (p.qty === null) {
      lines.push({ raw: p.raw, qty: null, unit: p.unit, item: m.item, candidates: [], status: 'review', reason: 'No quantity' });
      continue;
    }
    lines.push({ raw: p.raw, qty: p.qty, unit: p.unit ?? m.item!.unit, item: m.item, candidates: [], status: 'ok' });
  }
  timings.push(now() - t0);

  // 3. price with GST per item
  t0 = now();
  let subtotal = 0;
  let tax = 0;
  for (const l of lines) {
    if (l.status !== 'ok' || !l.item || !l.qty) continue;
    const amt = l.qty * l.item.rate;
    subtotal += amt;
    tax += (amt * l.item.gst) / 100;
  }
  timings.push(now() - t0);

  // 4. review queue
  t0 = now();
  const review = lines.filter((l) => l.status === 'review');
  timings.push(now() - t0);

  // 5. draft order number and reply
  t0 = now();
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const orderNo = `SO-${2000 + (h % 8000)}`;
  const ok = lines.filter((l) => l.status === 'ok');
  const hello = customer ? `Namaste ${customer},` : 'Namaste,';
  const when = dateM ? fmtDate(dateM.date) : null;
  let reply: string;
  if (!ok.length && !review.length) {
    reply = 'Nothing that looks like an order yet. Try one of the samples, or write a line like “12 cartons garam masala”.';
  } else if (review.length) {
    reply =
      `${hello} thank you for order ${orderNo}. ` +
      (ok.length ? `${ok.length} item${ok.length > 1 ? 's are' : ' is'} confirmed. ` : '') +
      `We’re checking ${review.length === 1 ? `“${review[0].raw}”` : `${review.length} items`} and will confirm shortly.` +
      (when ? ` Delivery planned for ${when}.` : '');
  } else {
    reply =
      `${hello} order ${orderNo} is confirmed: ${ok.length} item${ok.length > 1 ? 's' : ''}, ${inr(subtotal + tax)} incl. GST.` +
      (when ? ` Delivery on ${when}.` : ' We’ll share the delivery date shortly.');
  }
  timings.push(now() - t0);

  return {
    customer,
    po,
    deliver: dateM?.date ?? null,
    deliverText: dateM ? fmtDate(dateM.date) : null,
    lines,
    subtotal,
    tax,
    total: subtotal + tax,
    orderNo,
    reply,
    timings,
  };
}

/* ------------------------------------------------------------------ */
/* Rendering (shared by the build and the browser)                     */

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const ms = (t: number) => (t < 0.1 ? '&lt;0.1 ms' : `${t.toFixed(1)} ms`);

export function renderStages(r: Result): string {
  const ok = r.lines.filter((l) => l.status === 'ok').length;
  const rev = r.lines.length - ok;
  const found = [
    `${r.lines.length} line${r.lines.length === 1 ? '' : 's'}`,
    r.customer ? 'customer' : null,
    r.deliverText ? 'date' : null,
    r.po ? 'PO no.' : null,
  ]
    .filter(Boolean)
    .join(', ');
  const stages = [
    ['Read', `Found ${found}`],
    ['Match', `${ok} of ${r.lines.length} matched to catalogue`],
    ['Price', r.subtotal ? `GST applied per item` : 'Nothing to price yet'],
    ['Review', rev ? `${rev} line${rev > 1 ? 's' : ''} sent to a person` : 'Nothing needs a person'],
    ['Draft', `Sales order ${r.orderNo} and reply`],
  ];
  return stages
    .map(
      ([name, note], i) => `
      <li class="${i === 3 && rev ? 'warn' : ''}" style="--i:${i}">
        <span class="st-node" aria-hidden="true"></span>
        <span class="st-name">${name}</span>
        <span class="st-note">${esc(note)}</span>
        <span class="st-ms">${ms(r.timings[i])}</span>
      </li>`,
    )
    .join('') +
    `<li class="st-sum"><span>Total</span><span>${ms(r.timings.reduce((a, b) => a + b, 0))}</span></li>`;
}

export function renderOutput(r: Result): string {
  const rows = r.lines
    .map((l) => {
      if (l.status === 'ok' && l.item && l.qty) {
        return `<tr><td><b>${esc(l.item.name)}</b><span class="sku">${l.item.sku}</span></td><td class="num">${l.qty} <span class="u">${esc(l.unit ?? '')}</span></td><td class="num">${inr(l.item.rate)}</td><td class="num">${l.item.gst}%</td><td class="num">${inr(l.qty * l.item.rate)}</td></tr>`;
      }
      const hint = l.candidates.length
        ? `${esc(l.reason ?? '')} ${l.candidates.map((c) => esc(c.name.replace(/\s*\(.*\)/, ''))).join(' or ')}`
        : l.item
          ? `${esc(l.reason ?? '')} for ${esc(l.item.name)}`
          : esc(l.reason ?? '');
      return `<tr class="rev"><td colspan="5"><span class="flag">Review</span><span class="raw">“${esc(l.raw)}”</span><span class="hint">${hint}</span></td></tr>`;
    })
    .join('');
  return `
    <div class="so-head">
      <div><span class="k">Order</span><b>${r.orderNo}</b></div>
      <div><span class="k">Customer</span><b>${esc(r.customer ?? '—')}</b></div>
      <div><span class="k">Deliver</span><b>${esc(r.deliverText ?? '—')}</b></div>
      ${r.po ? `<div><span class="k">PO</span><b>${esc(r.po)}</b></div>` : ''}
    </div>
    <div class="so-table-wrap"><table class="so-table">
      <thead><tr><th>Item</th><th class="num">Qty</th><th class="num">Rate</th><th class="num">GST</th><th class="num">Amount</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="5" class="empty">No order lines found.</td></tr>'}</tbody>
    </table></div>
    <dl class="so-total">
      <div><dt>Subtotal</dt><dd>${inr(r.subtotal)}</dd></div>
      <div><dt>GST</dt><dd>${inr(r.tax)}</dd></div>
      <div class="grand"><dt>Total</dt><dd>${inr(r.total)}</dd></div>
    </dl>
    <div class="reply"><span class="k">Reply, ready to send</span><p>${esc(r.reply)}</p></div>`;
}
