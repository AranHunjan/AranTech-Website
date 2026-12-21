/**
 * Order desk: a working miniature of an order-intake automation.
 *
 * Reads a free-text order (a text message, an email, typos and all),
 * matches each line to a catalogue with fuzzy matching, adds prices and
 * sales tax, flags anything uncertain, and drafts the order and reply for a person to approve.
 *
 * Runs at build time (for the first render) and in the browser.
 * The supplier, catalogue and customers are fictional demo data.
 * Tax uses Ontario HST (13%) with basic groceries zero-rated.
 */

export type Item = {
  sku: string;
  name: string;
  aliases: string[];
  size?: string; // normalised pack size, e.g. "1kg", "12oz"
  variant?: string[];
  unit: string;
  rate: number; // $ per unit, before tax
  tax: number; // %
};

export const TAX_NAME = 'HST';

export const catalogue: Item[] = [
  { sku: 'COF-1K', name: 'Espresso beans, 1 kg', aliases: ['coffee', 'coffee beans', 'espresso', 'beans'], size: '1kg', unit: 'bag', rate: 28.5, tax: 0 },
  { sku: 'OAT-12', name: 'Oat milk, case of 12', aliases: ['oat milk', 'oatmilk', 'oat'], unit: 'case', rate: 39, tax: 0 },
  { sku: 'MLK-4L', name: 'Whole milk, 4 L', aliases: ['milk', 'whole milk', 'homo milk'], size: '4l', unit: 'jug', rate: 6.75, tax: 0 },
  { sku: 'SYR-1L', name: 'Maple syrup, 1 L', aliases: ['maple syrup', 'syrup'], size: '1l', unit: 'bottle', rate: 21, tax: 0 },
  { sku: 'CRS-EA', name: 'Butter croissant (frozen)', aliases: ['croissant', 'croissants'], unit: 'each', rate: 1.15, tax: 0 },
  { sku: 'CUP-12', name: 'Hot cups, 12 oz (sleeve of 50)', aliases: ['cups', 'cup', 'hot cups', 'paper cups'], size: '12oz', variant: ['12', 'small'], unit: 'sleeve', rate: 7.4, tax: 13 },
  { sku: 'CUP-16', name: 'Hot cups, 16 oz (sleeve of 50)', aliases: ['cups', 'cup', 'hot cups', 'paper cups'], size: '16oz', variant: ['16', 'large'], unit: 'sleeve', rate: 8.2, tax: 13 },
  { sku: 'LID-50', name: 'Compostable lids (sleeve of 50)', aliases: ['lids', 'lid', 'compostable lids'], unit: 'sleeve', rate: 5.6, tax: 13 },
  { sku: 'NAP-500', name: 'Napkins (pack of 500)', aliases: ['napkins', 'napkin', 'serviettes'], unit: 'pack', rate: 9.9, tax: 13 },
  { sku: 'BAG-100', name: 'Paper take-out bags (pack of 100)', aliases: ['bags', 'takeout bags', 'paper bags', 'take out bags'], unit: 'pack', rate: 14.25, tax: 13 },
  { sku: 'CLN-4L', name: 'Surface cleaner, 4 L', aliases: ['cleaner', 'cleaning spray', 'sanitizer', 'surface cleaner'], size: '4l', unit: 'jug', rate: 18.9, tax: 13 },
];

export const customers = ['Maple Street Café', 'Harbourfront Bistro', 'Northside Bakery', 'Lakeshore Deli'];

export const samples = [
  {
    id: 'text',
    label: 'Text message',
    text: 'Hi! Can we get 6 cases oat milk, 4 bags of espresso beans and 3 sleeves of 16oz cups? Thursday works. Thanks – Maple Street Café',
  },
  {
    id: 'email',
    label: 'Email order',
    text: 'PO #4471\nPlease send:\n- Coffee beans 1kg x 10 bags\n- Maple syrup 1L x 6 bottles\n- Compostable lids x 4 sleeves\nDelivery by Dec 24.\n\nThanks,\nHarbourfront Bistro',
  },
  {
    id: 'messy',
    label: 'Messy, with typos',
    text: 'need 2 dozen croisants, 5 case oatmilk, 3 sleeves cups\nalso some straws\ntmrw if poss. northside bakery',
  },
];

/* ------------------------------------------------------------------ */

const NUM_WORDS: Record<string, number> = {
  a: 1, an: 1, one: 1, two: 2, couple: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, fifteen: 15, twenty: 20,
};
const UNIT_WORDS: Record<string, string> = {
  case: 'case', cases: 'case', cs: 'case',
  box: 'box', boxes: 'box', bx: 'box',
  bag: 'bag', bags: 'bag',
  bottle: 'bottle', bottles: 'bottle',
  jug: 'jug', jugs: 'jug',
  sleeve: 'sleeve', sleeves: 'sleeve',
  pack: 'pack', packs: 'pack', pk: 'pack', pkg: 'pack',
  each: 'each', ea: 'each', pcs: 'each', pieces: 'each',
};
const FILLER = new Set(
  ('hi hey hello please pls plz can could we get need send also and the of for us me thanks thank you cheers ' +
    'if poss possible works work ok okay order delivery deliver date by x some few more extra regular usual ' +
    'today tomorrow tmrw asap urgent would like like to on our').split(' '),
);
const WEEKDAYS: Record<string, number> = {
  sunday: 0, sun: 0,
  monday: 1, mon: 1,
  tuesday: 2, tue: 2, tues: 2,
  wednesday: 3, wed: 3,
  thursday: 4, thu: 4, thurs: 4,
  friday: 5, fri: 5,
  saturday: 6, sat: 6,
};
const SOME = /\b(some|few|more|extra)\b/i;
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MONTH_RE = MONTHS.join('|');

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
  return lev(a, b) <= (Math.max(a.length, b.length) >= 8 ? 2 : 1);
};
const tokenize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9.\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

function normSize(n: string, u: string): string {
  const unit = u.toLowerCase();
  const v = parseFloat(n);
  if (/^(kg|kgs|kilo)$/.test(unit)) return `${v}kg`;
  if (/^(g|gm|gram|grams)$/.test(unit)) return v >= 1000 ? `${v / 1000}kg` : `${v}g`;
  if (/^(l|ltr|litre|liter|litres|liters)$/.test(unit)) return `${v}l`;
  if (/^(ml)$/.test(unit)) return v >= 1000 ? `${v / 1000}l` : `${v}ml`;
  if (/^(oz|ounce|ounces)$/.test(unit)) return `${v}oz`;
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
  for (const c of customers) {
    const ct = tokenize(c).filter((t) => t.length > 2);
    if (ct.every((t) => toks.some((x) => close(x, t)))) return c;
  }
  const sign = text.match(/(?:regards,?|thanks,?|thank you,?|cheers,?|from|[-–—])\s*\n?\s*([A-Z][\w.&'’ ]{2,40})\s*$/m);
  return sign ? sign[1].trim() : null;
}

function findDate(text: string, today: Date): { date: Date; text: string } | null {
  const t = text.toLowerCase();
  const base = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const add = (n: number) => new Date(base.getFullYear(), base.getMonth(), base.getDate() + n);
  const roll = (mo: number, d: number) => {
    let dt = new Date(base.getFullYear(), mo, d);
    if (dt < base) dt = new Date(base.getFullYear() + 1, mo, d);
    return dt;
  };
  let m = t.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
  if (m) return { date: new Date(+m[1], +m[2] - 1, +m[3]), text: m[0] };
  m = t.match(new RegExp(`\\b(${MONTH_RE})[a-z]*\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b`));
  if (m) return { date: roll(MONTHS.indexOf(m[1]), +m[2]), text: m[0] };
  m = t.match(new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(${MONTH_RE})[a-z]*\\b`));
  if (m) return { date: roll(MONTHS.indexOf(m[2]), +m[1]), text: m[0] };
  if (/\bday after tomorrow\b/.test(t)) return { date: add(2), text: 'day after tomorrow' };
  if (/\b(tomorrow|tmrw|tmr)\b/.test(t)) return { date: add(1), text: 'tomorrow' };
  if (/\b(today|asap)\b/.test(t)) return { date: add(0), text: 'today' };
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
    .split(/\n|,|;|[.?!]\s+(?=[A-Za-z0-9])|\s+and\s+|\s+&\s+|\s+\+\s+/i)
    .map((s) => s.replace(/^\s*[-•*\d]+[.)]\s+/, '').replace(/^\s*[-•*]\s*/, '').trim())
    .filter(Boolean);
}

function readQuantity(seg: string): { qty: number | null; unit: string | null; size: string | null; rest: string } {
  let s = ` ${seg.toLowerCase()} `;
  // dates and PO numbers are not quantities
  s = s
    .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
    .replace(new RegExp(`\\b(?:${MONTH_RE})[a-z]*\\.?\\s+\\d{1,2}(?:st|nd|rd|th)?\\b`, 'g'), ' ')
    .replace(new RegExp(`\\b\\d{1,2}(?:st|nd|rd|th)?\\s+(?:${MONTH_RE})[a-z]*\\b`, 'g'), ' ')
    .replace(/\b(?:po|p\.o\.|order)\s*(?:no\.?|number|#)?\s*[:#-]?\s*\d{3,}/g, ' ')
    .replace(new RegExp(`\\b(?:${Object.keys(WEEKDAYS).join('|')})\\b`, 'g'), ' ');
  let size: string | null = null;
  // pack sizes like 1kg, 4 L or 16oz describe the product, not the quantity
  s = s.replace(/(\d+(?:\.\d+)?)\s*(kg|kgs|kilo|g|gm|gram|grams|ml|l|ltr|litre|liter|litres|liters|oz|ounce|ounces)\b/g, (_, n, u) => {
    size = normSize(n, u);
    return ' ';
  });
  let qty: number | null = null;
  let unit: string | null = null;
  const unitAlt = Object.keys(UNIT_WORDS).join('|');
  const numAlt = Object.keys(NUM_WORDS).join('|');
  const dozen = s.match(new RegExp(`\\b(\\d+|${numAlt})\\s+dozen\\b`));
  if (dozen) {
    const n = /^\d+$/.test(dozen[1]) ? +dozen[1] : NUM_WORDS[dozen[1]] ?? 1;
    qty = n * 12;
    s = s.replace(dozen[0], ' ');
  }
  const withUnit = s.match(new RegExp(`\\b(\\d+|${numAlt})\\s*(${unitAlt})\\b`));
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

function matchItem(rest: string, size: string | null): { item: Item | null; candidates: Item[] } {
  const toks = tokenize(rest).filter((t) => !FILLER.has(t) && !/^\d+$/.test(t));
  if (!toks.length) return { item: null, candidates: [] };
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
      if (it.variant) score += it.variant.some((v) => toks.some((t) => t === v || close(t, v))) ? 0.5 : 0;
      if (size && it.size) score += size === it.size ? 0.6 : -0.3;
      return { it, score };
    })
    .filter((x) => x.score >= 0.5)
    .sort((a, b) => b.score - a.score);
  if (!scored.length) return { item: null, candidates: [] };
  const top = scored[0];
  const tied = scored.filter((x) => Math.abs(x.score - top.score) < 0.01).map((x) => x.it);
  if (tied.length > 1) return { item: null, candidates: tied };
  return { item: top.it, candidates: [] };
}

export const money = (n: number) => n.toLocaleString('en-CA', { style: 'currency', currency: 'CAD' });

export function fmtDate(d: Date): string {
  return d.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function processOrder(text: string, today = new Date()): Result {
  const timings: number[] = [];
  let t0 = now();

  // 1. read: who, when, and the lines that might be order items
  const customer = findCustomer(text);
  const poM = text.match(/\b(?:po|p\.o\.|order)\s*(?:no\.?|number|#)?\s*[:#-]?\s*(\d{3,})/i);
  const po = poM ? poM[1] : null;
  const dateM = findDate(text, today);
  const parsed = splitSegments(text).map((raw) => ({ raw, ...readQuantity(raw) }));
  timings.push(now() - t0);

  // 2. match each line to the catalogue
  t0 = now();
  const lines: Line[] = [];
  const nameToks = customer ? tokenize(customer) : [];
  for (const p of parsed) {
    // the customer's own name is never an order line
    if (nameToks.length) p.rest = tokenize(p.rest).filter((t) => !nameToks.some((n) => close(t, n))).join(' ');
    const m = matchItem(p.rest, p.size);
    if (!m.item && !m.candidates.length) {
      const words = tokenize(p.rest).filter((t) => !FILLER.has(t) && t.length > 2 && !/^\d+$/.test(t));
      if (words.length && (p.qty !== null || SOME.test(p.raw))) {
        lines.push({ raw: p.raw, qty: p.qty, unit: p.unit, item: null, candidates: [], status: 'review', reason: 'We don’t carry this' });
      }
      continue;
    }
    if (m.candidates.length) {
      lines.push({ raw: p.raw, qty: p.qty, unit: p.unit, item: null, candidates: m.candidates, status: 'review', reason: 'Which one?' });
      continue;
    }
    if (p.qty === null) {
      lines.push({ raw: p.raw, qty: null, unit: p.unit, item: m.item, candidates: [], status: 'review', reason: 'How many?' });
      continue;
    }
    lines.push({ raw: p.raw, qty: p.qty, unit: p.unit ?? m.item!.unit, item: m.item, candidates: [], status: 'ok' });
  }
  timings.push(now() - t0);

  // 3. prices and tax, item by item
  t0 = now();
  let subtotal = 0;
  let tax = 0;
  for (const l of lines) {
    if (l.status !== 'ok' || !l.item || !l.qty) continue;
    const amt = l.qty * l.item.rate;
    subtotal += amt;
    tax += (amt * l.item.tax) / 100;
  }
  subtotal = Math.round(subtotal * 100) / 100;
  tax = Math.round(tax * 100) / 100;
  timings.push(now() - t0);

  // 4. anything a person should check
  t0 = now();
  const review = lines.filter((l) => l.status === 'review');
  timings.push(now() - t0);

  // 5. order number and reply
  t0 = now();
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const orderNo = `SO-${2000 + (h % 8000)}`;
  const ok = lines.filter((l) => l.status === 'ok');
  const hello = customer ? `Hi ${customer},` : 'Hi there,';
  const when = dateM ? fmtDate(dateM.date) : null;
  let reply: string;
  if (!ok.length && !review.length) {
    reply = 'Nothing that looks like an order yet. Try one of the samples, or type something like “3 cases of oat milk”.';
  } else if (review.length) {
    reply =
      `${hello} thanks for your order (${orderNo}). ` +
      (ok.length ? `${ok.length} item${ok.length > 1 ? 's are' : ' is'} confirmed. ` : '') +
      `We’re just checking ${review.length === 1 ? `“${review[0].raw}”` : `${review.length} items`} and will get back to you shortly.` +
      (when ? ` Delivery planned for ${when}.` : '');
  } else {
    reply =
      `${hello} thanks! Order ${orderNo} is confirmed: ${ok.length} item${ok.length > 1 ? 's' : ''}, ${money(subtotal + tax)} including ${TAX_NAME}.` +
      (when ? ` Delivery on ${when}.` : ' We’ll confirm a delivery date shortly.');
  }
  timings.push(now() - t0);

  return {
    customer,
    po,
    deliver: dateM?.date ?? null,
    deliverText: when,
    lines,
    subtotal,
    tax,
    total: Math.round((subtotal + tax) * 100) / 100,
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
    `${r.lines.length} item line${r.lines.length === 1 ? '' : 's'}`,
    r.customer ? 'the customer' : null,
    r.deliverText ? 'a date' : null,
  ]
    .filter(Boolean)
    .join(', ');
  const stages = [
    ['Read the message', `Found ${found}`],
    ['Find the products', `${ok} of ${r.lines.length} matched`],
    ['Add prices and tax', r.subtotal ? `${TAX_NAME} applied item by item` : 'Nothing to price yet'],
    ['A person approves', rev ? `${rev} line${rev > 1 ? 's' : ''} to check first` : 'One click to approve'],
    ['Write the reply', `Order ${r.orderNo} drafted`],
  ];
  return (
    stages
      .map(
        ([name, note], i) => `
      <li class="${i === 3 && rev ? 'warn' : ''}" style="--i:${i}">
        <span class="st-node" aria-hidden="true"></span>
        <span class="st-name">${name}</span>
        <span class="st-note">${esc(note)}</span>
        <span class="st-ms">${ms(r.timings[i])}</span>
      </li>`,
      )
      .join('') + `<li class="st-sum"><span>Total time</span><span>${ms(r.timings.reduce((a, b) => a + b, 0))}</span></li>`
  );
}

export function renderOutput(r: Result): string {
  const rows = r.lines
    .map((l) => {
      if (l.status === 'ok' && l.item && l.qty) {
        return `<tr><td><b>${esc(l.item.name)}</b><span class="sku">${l.item.sku}</span></td><td class="num">${l.qty} <span class="u">${esc(l.unit ?? '')}</span></td><td class="num">${money(l.item.rate)}</td><td class="num">${l.item.tax ? `${l.item.tax}%` : '0%'}</td><td class="num">${money(l.qty * l.item.rate)}</td></tr>`;
      }
      const hint = l.candidates.length
        ? `${esc(l.reason ?? '')} ${l.candidates.map((c) => esc(c.name.replace(/\s*\(.*\)/, ''))).join(' or ')}`
        : l.item
          ? `${esc(l.reason ?? '')} (${esc(l.item.name)})`
          : esc(l.reason ?? '');
      return `<tr class="rev"><td colspan="5"><span class="flag">Check</span><span class="raw">“${esc(l.raw)}”</span><span class="hint">${hint}</span></td></tr>`;
    })
    .join('');
  return `
    <div class="so-head">
      <div><span class="k">Order</span><b>${r.orderNo}</b></div>
      <div><span class="k">Customer</span><b>${esc(r.customer ?? '—')}</b></div>
      <div><span class="k">Delivery</span><b>${esc(r.deliverText ?? '—')}</b></div>
      ${r.po ? `<div><span class="k">Their PO</span><b>${esc(r.po)}</b></div>` : ''}
    </div>
    <div class="so-table-wrap"><table class="so-table">
      <thead><tr><th>Item</th><th class="num">Qty</th><th class="num">Price</th><th class="num">${TAX_NAME}</th><th class="num">Amount</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="5" class="empty">No order lines found.</td></tr>'}</tbody>
    </table></div>
    <dl class="so-total">
      <div><dt>Subtotal</dt><dd>${money(r.subtotal)}</dd></div>
      <div><dt>${TAX_NAME}</dt><dd>${money(r.tax)}</dd></div>
      <div class="grand"><dt>Total</dt><dd>${money(r.total)}</dd></div>
    </dl>
    <div class="reply"><span class="k">Reply, sent once approved</span><p>${esc(r.reply)}</p></div>`;
}
