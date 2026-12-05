(() => {
  const KEY = {
    items: 'reunite.items',
    threads: 'reunite.threads',
    users: 'reunite.users',
    seeded: 'reunite.seeded.v2',
    theme: 'reunite.theme',
    last: 'reunite.lastUser',
    me: 'reunite.me'
  };

  const CATEGORIES = [
    { id: 'bottle', label: 'Water bottle' },
    { id: 'id', label: 'ID card' },
    { id: 'calculator', label: 'Calculator' },
    { id: 'keys', label: 'Keys' },
    { id: 'stationery', label: 'Stationery' },
    { id: 'electronics', label: 'Electronics' },
    { id: 'clothing', label: 'Clothing' },
    { id: 'bag', label: 'Bag' },
    { id: 'books', label: 'Books' },
    { id: 'other', label: 'Other' }
  ];

  const ICON_PATHS = {
    bottle: '<path d="M9.5 2.5h5M10 2.5v3L8 8.5v11.5a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V8.5l-2-3v-3"/><path d="M8 12.5h8"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2"/><path d="M5.8 16c.9-1.7 5.5-1.7 6.4 0M14.5 10h4M14.5 13.5h3"/>',
    calculator: '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><rect x="8" y="5.5" width="8" height="3.5" rx="1"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 17h.01M12 17h.01M15.5 17h.01"/>',
    keys: '<circle cx="8" cy="15.5" r="4.5"/><path d="M11.3 12.2 20 3.5M17 6.5l2.5 2.5M14.6 8.9l2 2"/>',
    stationery: '<path d="M4.5 19.5 5.5 15 16 4.5a2.1 2.1 0 0 1 3 3L8.5 18z"/><path d="M14 6.5l3 3"/>',
    electronics: '<path d="M3.5 17.5V12a8.5 8.5 0 0 1 17 0v5.5"/><rect x="3" y="14" width="4.5" height="7" rx="1.5"/><rect x="16.5" y="14" width="4.5" height="7" rx="1.5"/>',
    clothing: '<path d="M8.5 3.5 12 5.5l3.5-2 5 3.5-2.5 3.5-2-1v11.5h-8V9.5l-2 1L3.5 7z"/>',
    bag: '<path d="M6 9a6 6 0 0 1 12 0v10.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M9.5 4.5V3h5v1.5M9 14h6v4H9z"/>',
    books: '<path d="M3.5 4.5H9a3 3 0 0 1 3 3v13a2.3 2.3 0 0 0-2.3-2.3H3.5zM20.5 4.5H15a3 3 0 0 0-3 3v13a2.3 2.3 0 0 1 2.3-2.3h6.2z"/>',
    other: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .9-1 1.6v.4M12 17h.01"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chat: '<path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/>',
    heart: '<path d="M12 20.5s-8-4.6-8-10.4A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 8 2.5c0 5.8-8 10.4-8 10.4z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    send: '<path d="M4 12 20 4l-6 16-3-7z"/><path d="m11 13 9-9"/>',
    camera: '<path d="M4 8.5A2 2 0 0 1 6 6.5h2l1.5-2h5l1.5 2h2a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.5"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    user: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };

  const icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ''}</svg>`;

  const AVATAR_COLORS = ['#F0532D', '#13A06B', '#2B59FF', '#B5179E', '#E09F00', '#0A9396', '#7B2CBF', '#D62828'];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-5);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const catLabel = (id) => (CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1]).label;

  const load = (k, d) => {
    try {
      const v = JSON.parse(localStorage.getItem(k));
      return v ?? d;
    } catch {
      return d;
    }
  };

  const save = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      return true;
    } catch {
      toast('Storage is full. Try a smaller photo or reset demo data.', 'error');
      return false;
    }
  };

  const pad = (n) => String(n).padStart(2, '0');
  const isoDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const daysAgo = (n) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return isoDay(d);
  };
  const today = () => isoDay(new Date());

  const friendlyDate = (iso) => {
    if (!iso) return '';
    const [y, m, d] = iso.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    const diff = Math.round((new Date(new Date().toDateString()) - date) / 864e5);
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff > 1 && diff < 7) return `${diff} days ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: diff > 300 ? 'numeric' : undefined });
  };

  const friendlyTime = (t) => {
    if (!t) return '';
    const [h, m] = t.split(':').map(Number);
    const ap = h >= 12 ? 'pm' : 'am';
    return `${((h + 11) % 12) + 1}:${pad(m)} ${ap}`;
  };

  const clockTime = (ts) => {
    const d = new Date(ts);
    const sameDay = d.toDateString() === new Date().toDateString();
    const t = friendlyTime(`${d.getHours()}:${d.getMinutes()}`);
    return sameDay ? t : `${d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}, ${t}`;
  };

  const maskContacts = (s) =>
    String(s ?? '')
      .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[hidden]')
      .replace(/\+?\d[\d\s().-]{6,}\d/g, (m) => (m.replace(/\D/g, '').length >= 8 ? '[hidden]' : m));

  let items = load(KEY.items, []);
  let threads = load(KEY.threads, []);
  let users = load(KEY.users, []);
  let meId = sessionStorage.getItem(KEY.me) || localStorage.getItem(KEY.last) || null;

  const ui = { view: 'board', type: 'all', cat: 'all', q: '', threadId: null };

  const userById = (id) => users.find((u) => u.id === id) || { id, name: 'Someone', tag: '', color: '#888' };
  const me = () => (meId ? users.find((u) => u.id === meId) : null);
  const persist = () => {
    save(KEY.items, items);
    save(KEY.threads, threads);
    save(KEY.users, users);
  };

  function seed() {
    const now = Date.now();
    const H = 36e5;
    users = [
      { id: 'u-riya', name: 'Riya', tag: 'Class 9B', color: AVATAR_COLORS[0] },
      { id: 'u-kabir', name: 'Kabir', tag: 'Class 10A', color: AVATAR_COLORS[2] },
      { id: 'u-ananya', name: 'Ananya', tag: 'Class 8C', color: AVATAR_COLORS[3] },
      { id: 'u-aarav', name: 'Aarav', tag: 'Class 9A', color: AVATAR_COLORS[1] },
      { id: 'u-meera', name: 'Meera', tag: 'Tower C', color: AVATAR_COLORS[4] }
    ];
    items = [
      { id: 'i-bottle-lost', type: 'lost', name: 'Blue Milton water bottle', category: 'bottle', location: 'Science Lab 2', date: daysAgo(2), time: '11:30', desc: '1 litre steel bottle with a Spider-Man sticker near the cap.', posterId: 'u-riya', createdAt: now - 46 * H },
      { id: 'i-bottle-found', type: 'found', name: 'Blue steel bottle', category: 'bottle', location: 'Corridor outside Science Lab', date: daysAgo(1), time: '13:10', desc: 'Left on the window ledge. Tell me which sticker is on it and it is yours.', posterId: 'u-kabir', createdAt: now - 22 * H },
      { id: 'i-id-found', type: 'found', name: 'School ID card', category: 'id', location: 'Canteen, near the juice counter', date: today(), time: '10:05', desc: 'Class 8 ID card on a red lanyard. Kept safe with me.', posterId: 'u-ananya', createdAt: now - 3 * H },
      { id: 'i-calc-lost', type: 'lost', name: 'Casio fx-991EX calculator', category: 'calculator', location: 'Room 204 (Maths)', date: daysAgo(3), time: '09:40', desc: 'Black scientific calculator, initials A.K. scratched on the back.', posterId: 'u-aarav', createdAt: now - 70 * H },
      { id: 'i-keys-lost', type: 'lost', name: 'House keys with Doraemon keychain', category: 'keys', location: 'Tower C park', date: daysAgo(1), time: '18:45', desc: '3 keys on a ring with a blue Doraemon keychain.', posterId: 'u-meera', createdAt: now - 20 * H },
      { id: 'i-keys-found', type: 'found', name: 'Bunch of 3 keys', category: 'keys', location: 'Tower C main gate', date: today(), time: '08:15', desc: 'Found near the gate in the morning. Has a blue cartoon keychain attached.', posterId: 'u-kabir', createdAt: now - 5 * H },
      { id: 'i-hoodie-found', type: 'found', name: 'Black hoodie', category: 'clothing', location: 'Basketball court bench', date: daysAgo(4), time: '16:30', desc: 'Size M, house logo on the sleeve.', posterId: 'u-aarav', createdAt: now - 94 * H },
      { id: 'i-buds-lost', type: 'lost', name: 'Wireless earbuds case', category: 'electronics', location: 'School bus 14', date: daysAgo(5), time: '14:20', desc: 'White case, both earbuds inside. Small dent on the lid.', posterId: 'u-ananya', createdAt: now - 118 * H },
      { id: 'i-specs-lost', type: 'lost', name: 'Reading glasses', category: 'other', location: 'Library', date: daysAgo(2), time: '15:00', desc: 'Thin black frame, kept in a brown zip case.', posterId: 'u-ananya', createdAt: now - 44 * H },
      { id: 'i-specs-found', type: 'found', name: 'Spectacles in a pouch', category: 'other', location: 'Library reading corner', date: daysAgo(1), time: '12:20', desc: 'Pair of specs left under a table. Handed to the librarian.', posterId: 'u-riya', createdAt: now - 26 * H },
      { id: 'i-geo-returned', type: 'found', name: 'Geometry box', category: 'stationery', location: 'Library', date: daysAgo(6), time: '12:00', desc: 'Green geometry box with a compass and protractor.', posterId: 'u-meera', createdAt: now - 140 * H, status: 'returned', returnedAt: now - 100 * H, returnedTo: 'u-aarav' },
      { id: 'i-book-returned', type: 'lost', name: 'Hindi notebook', category: 'books', location: 'Class 9B', date: daysAgo(8), time: '', desc: 'Long notebook with a brown cover.', posterId: 'u-riya', createdAt: now - 190 * H, status: 'returned', returnedAt: now - 160 * H, returnedTo: 'u-ananya' }
    ].map((it) => ({ status: 'active', photo: '', ...it }));
    threads = [];
    persist();
    localStorage.setItem(KEY.seeded, '1');
  }

  if (!localStorage.getItem(KEY.seeded)) seed();

  const COLORS = ['red', 'blue', 'green', 'black', 'white', 'yellow', 'pink', 'purple', 'orange', 'grey', 'silver', 'gold', 'golden', 'brown', 'navy', 'maroon', 'violet', 'beige'];
  const STOP = new Set('a an the of on in at with and or my is it its to near for from by this that was i me left found lost has have some one two three inside new old please tell which yours mine kept safe am are be'.split(' '));

  const words = (s) =>
    String(s ?? '')
      .toLowerCase()
      .replace(/gray/g, 'grey')
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 1 && !STOP.has(w))
      .map((w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w));

  const ai = { state: 'idle', progress: 0, extractor: null, vectors: new Map() };
  const embedText = (it) => `${it.name}. ${catLabel(it.category)}. ${it.desc}`;
  const dot = (x, y) => x.reduce((s, v, i) => s + v * y[i], 0);

  const CAT_HINTS = {
    bottle: 'water bottle, sipper, flask, tumbler',
    id: 'ID card, identity card, school badge, lanyard, library card',
    calculator: 'calculator, scientific calculator, Casio',
    keys: 'keys, house key, keychain, key ring, locker key',
    stationery: 'stationery, pen, pencil, geometry box, compass, eraser, pencil box, ruler',
    electronics: 'electronics, phone, earphones, earbuds, charger, smartwatch, headphones, power bank',
    clothing: 'clothing, jacket, hoodie, sweater, cap, uniform, blazer, scarf, shoes',
    bag: 'bag, backpack, school bag, lunch box, tiffin, pouch, wallet, purse',
    books: 'books, notebook, textbook, diary, copy, register, novel'
  };

  async function embedCategories() {
    if (!ai.extractor || ai.catVecs) return;
    const ids = Object.keys(CAT_HINTS);
    const out = await ai.extractor(ids.map((id) => CAT_HINTS[id]), { pooling: 'mean', normalize: true });
    const rows = out.tolist();
    ai.catVecs = Object.fromEntries(ids.map((id, k) => [id, rows[k]]));
  }

  async function guessCategory(text) {
    if (!ai.extractor || !ai.catVecs || !text.trim()) return null;
    const out = await ai.extractor([text], { pooling: 'mean', normalize: true });
    const v = out.tolist()[0];
    let best = null;
    for (const [id, cv] of Object.entries(ai.catVecs)) {
      const sim = dot(v, cv);
      if (!best || sim > best.sim) best = { id, sim };
    }
    return best && best.sim >= 0.33 ? best : null;
  }

  async function embedMissing() {
    if (!ai.extractor) return;
    const todo = items.filter((i) => !ai.vectors.has(i.id));
    if (!todo.length) return;
    const out = await ai.extractor(todo.map(embedText), { pooling: 'mean', normalize: true });
    const rows = out.tolist();
    todo.forEach((it, k) => ai.vectors.set(it.id, rows[k]));
  }

  const PHOTO_ITEMS = [
    ['water bottle', 'bottle'], ['steel flask', 'bottle'], ['ID card', 'id'], ['ID card on a lanyard', 'id'],
    ['calculator', 'calculator'], ['bunch of keys', 'keys'], ['keychain', 'keys'], ['pencil box', 'stationery'],
    ['pen', 'stationery'], ['geometry box', 'stationery'], ['pair of earphones', 'electronics'], ['earbuds case', 'electronics'],
    ['mobile phone', 'electronics'], ['smartwatch', 'electronics'], ['phone charger', 'electronics'], ['hoodie', 'clothing'],
    ['jacket', 'clothing'], ['sweater', 'clothing'], ['cap', 'clothing'], ['pair of shoes', 'clothing'],
    ['school bag', 'bag'], ['lunch box', 'bag'], ['wallet', 'bag'], ['pouch', 'bag'],
    ['notebook', 'books'], ['textbook', 'books'], ['pair of spectacles', 'other'], ['umbrella', 'other'],
    ['football', 'other'], ['cricket bat', 'other'], ['watch', 'other'], ['ring', 'other']
  ];
  const PHOTO_COLOURS = ['black', 'white', 'grey', 'silver', 'red', 'orange', 'yellow', 'green', 'blue', 'navy blue', 'purple', 'pink', 'brown'];
  let photoProgress = null;

  async function describePhoto(src) {
    if (!ai.vision) {
      ai.vision = (async () => {
        const { pipeline, env } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3');
        env.allowLocalModels = false;
        return pipeline('zero-shot-image-classification', 'Xenova/clip-vit-base-patch32', {
          dtype: 'q8',
          progress_callback: (pr) => {
            if (pr.status === 'progress' && String(pr.file).endsWith('.onnx') && photoProgress) photoProgress(Math.round(pr.progress || 0));
          }
        });
      })();
      ai.vision.catch(() => (ai.vision = null));
    }
    const clf = await ai.vision;
    const opts = { hypothesis_template: 'a photo of a {}' };
    const kinds = await clf(src, PHOTO_ITEMS.map((x) => x[0]), opts);
    const top = kinds[0];
    const cat = PHOTO_ITEMS.find((x) => x[0] === top.label)[1];
    const cols = await clf(src, PHOTO_COLOURS.map((c) => `${c} ${top.label}`), opts);
    const colour = cols[0].label.slice(0, cols[0].label.length - top.label.length - 1);
    const thing = top.label.replace(/^pair of /, '');
    return { name: `${colour[0].toUpperCase()}${colour.slice(1)} ${thing}`, cat, score: Math.round(top.score * 100) };
  }

  async function photoProfile(src) {
    if (!ai.vision) await describePhoto(src);
    const clf = await ai.vision;
    const opts = { hypothesis_template: 'a photo of a {}' };
    const kinds = await clf(src, PHOTO_ITEMS.map((x) => x[0]), opts);
    const cols = await clf(src, PHOTO_COLOURS, { hypothesis_template: 'a photo of something {}' });
    const vec = (arr, labels) => labels.map((l) => (arr.find((r) => r.label === l) || { score: 0 }).score);
    return [vec(kinds, PHOTO_ITEMS.map((x) => x[0])), vec(cols, PHOTO_COLOURS)];
  }

  async function comparePhotos(a, b) {
    const [pa, pb] = await Promise.all([photoProfile(a), photoProfile(b)]);
    const cos = (x, y) => dot(x, y) / (Math.sqrt(dot(x, x) * dot(y, y)) || 1);
    return Math.round(Math.max(0, Math.min(1, cos(pa[0], pb[0]) * 0.65 + cos(pa[1], pb[1]) * 0.35)) * 100);
  }

  function proofHTML(t, it) {
    if (!it || t.kind !== 'claim' || meId !== t.posterId) return '';
    const claimer = userById(t.otherId);
    const lostOnes = items.filter((x) => x.posterId === t.otherId && x.type === 'lost' && x.createdAt <= (it.createdAt || Date.now()));
    let best = null;
    lostOnes.forEach((l) => {
      const m = matchInfo(l, { ...it, status: 'active' }) || matchInfo({ ...l, status: 'active' }, { ...it, status: 'active' });
      if (m && (!best || m.score > best.score)) best = { l, score: m.score };
    });
    const pr = t.proof || {};
    const row = (ok, title, body) => `<li class="${ok === true ? 'ok' : ok === false ? 'bad' : 'wait'}"><b>${title}</b><span>${body}</span></li>`;
    return `<details class="proof-card" open><summary>${icon('lock')}Ownership checks for ${esc(claimer.name)}</summary><ul>
      ${row(best ? best.score >= MATCH_MIN : false, 'Lost report on file', best ? `${esc(claimer.name)} reported "${esc(best.l.name)}" lost before this was found. AI match ${best.score}%.` : `${esc(claimer.name)} never reported anything like this as lost.`)}
      ${row(pr.photo ? (pr.score == null ? null : pr.score >= 70) : false, 'Photo proof', pr.photo ? `<img src="${pr.photo}" alt="">${pr.score == null ? (it.photo ? 'AI is comparing it with your photo...' : 'Compare it with the item yourself.') : `AI: ${pr.score}% like your photo.`}` : 'No photo of their own sent.')}
      ${row(pr.detail ? null : false, 'Owner detail', pr.detail ? `"${esc(pr.detail)}". Check it on the item.` : 'No detail given.')}
      ${row(null, 'In-person check', 'At handover, make them unlock it, show their name on it, or show it is theirs. You must tick this before entering the code.')}
    </ul></details>`;
  }

  async function startAI() {
    ai.state = 'loading';
    renderAIStatus();
    try {
      const { pipeline, env } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3');
      env.allowLocalModels = false;
      ai.extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2', {
        dtype: 'q8',
        progress_callback: (p) => {
          if (p.status === 'progress' && String(p.file).endsWith('.onnx')) {
            ai.progress = Math.round(p.progress || 0);
            renderAIStatus();
          }
        }
      });
      await embedMissing();
      await embedCategories();
      ai.state = 'ready';
      renderAIStatus();
      renderMatchPanel();
      if (!modalEl) renderView(false);
    } catch (err) {
      console.warn('AI model unavailable, using keyword matching', err);
      ai.state = 'failed';
      renderAIStatus();
    }
  }

  function renderAIStatus() {
    const el = $('#aiStatus');
    if (!el) return;
    const text = {
      idle: 'Matching: keywords',
      loading: `Loading AI matcher${ai.progress ? ` ${ai.progress}%` : ''}`,
      ready: 'AI matching on · runs in your browser',
      failed: 'AI offline · keyword matching'
    }[ai.state];
    el.dataset.state = ai.state;
    el.innerHTML = `<span class="ai-dot"></span>${text}`;
    const lb = $('.mp-label');
    if (lb && ai.state === 'loading') lb.textContent = `AI loading${ai.progress ? ` ${ai.progress}%` : ''}, keyword guess`;
  }

  function matchInfo(a, b) {
    if (a.id === b.id || a.type === b.type || a.status !== 'active' || b.status !== 'active') return null;
    const lost = a.type === 'lost' ? a : b;
    const found = a.type === 'lost' ? b : a;
    const why = [];
    let s = 0;
    const va = ai.vectors.get(a.id);
    const vb = ai.vectors.get(b.id);
    const wa = new Set(words(`${a.name} ${a.desc}`));
    const wb = new Set(words(`${b.name} ${b.desc}`));
    if (va && vb) {
      const sim = dot(va, vb);
      s += Math.max(0, Math.min(1, (sim - 0.25) / 0.6)) * 50;
      if (sim >= 0.45) why.push(`AI: descriptions ${sim >= 0.65 ? 'very ' : ''}similar`);
    } else {
      const shared = [...wa].filter((w) => wb.has(w) && !COLORS.includes(w)).length;
      s += Math.min(shared * 9, 36);
      if (shared) why.push(`${shared} shared word${shared > 1 ? 's' : ''}`);
    }
    if (a.category === b.category) {
      s += 22;
      if (a.category !== 'other') why.push(`both ${catLabel(a.category).toLowerCase()}`);
    }
    const ca = [...wa].filter((w) => COLORS.includes(w));
    const cb = [...wb].filter((w) => COLORS.includes(w));
    if (ca.length && cb.length) {
      const same = ca.find((c) => cb.includes(c));
      if (same) {
        s += 10;
        why.push(`both ${same}`);
      } else s -= 25;
    }
    const la = new Set(words(a.location));
    const place = words(b.location).filter((w) => la.has(w));
    if (place.length) {
      s += 10;
      why.push(`same place (${place.slice(0, 2).join(' ')})`);
    }
    const gap = Math.round((new Date(found.date) - new Date(lost.date)) / 864e5);
    if (gap < -2) s -= 20;
    else if (gap <= 3) {
      s += 10;
      why.push(gap <= 0 ? 'same day' : `${gap} day${gap > 1 ? 's' : ''} apart`);
    } else if (gap <= 14) s += 4;
    return { score: Math.max(0, Math.min(97, Math.round(s))), why };
  }

  const MATCH_MIN = 58;

  function topPairs(n = 3, owner = null) {
    const lost = items.filter((i) => i.status === 'active' && i.type === 'lost');
    const found = items.filter((i) => i.status === 'active' && i.type === 'found');
    const pairs = [];
    lost.forEach((l) =>
      found.forEach((f) => {
        if (owner && l.posterId !== owner && f.posterId !== owner) return;
        if (owner && l.posterId === owner && f.posterId === owner) return;
        const m = matchInfo(l, f);
        if (m && m.score >= MATCH_MIN) pairs.push({ lost: l, found: f, ...m });
      })
    );
    pairs.sort((a, b) => b.score - a.score);
    const used = new Set();
    const out = [];
    for (const pr of pairs) {
      if (used.has(pr.lost.id) || used.has(pr.found.id)) continue;
      used.add(pr.lost.id);
      used.add(pr.found.id);
      out.push(pr);
      if (out.length === n) break;
    }
    return { out, lost: lost.length, found: found.length };
  }

  function pairRowHTML(pr, i, owner) {
    const mineLost = owner && pr.lost.posterId === owner;
    const mineFound = owner && pr.found.posterId === owner;
    const target = mineLost ? pr.found : mineFound ? pr.lost : pr.lost;
    const other = userById(target.posterId);
    const line = (it, type, mine) =>
      `<span class="mp-item"><i class="mp-dot ${type}"></i><span>${mine ? '<em>Yours:</em> ' : ''}${esc(it.name)}${!mine && owner ? ` <small>by ${esc(userById(it.posterId).name)}</small>` : ''}</span></span>`;
    return `
      <button type="button" class="mp-row ${owner ? 'mine' : ''}" data-open="${target.id}" style="--i:${i};--p:${pr.score}%" title="${owner ? `Open ${esc(other.name)}'s listing` : ''}">
        <span class="mp-score"><b>${pr.score}</b>%</span>
        <span class="mp-pair">
          ${line(pr.lost, 'lost', mineLost)}
          ${line(pr.found, 'found', mineFound)}
          <span class="mp-why">${esc(pr.why.slice(0, 2).join(' · '))}</span>
        </span>
        <span class="mp-bar"></span>
      </button>`;
  }

  function renderMatchPanel() {
    const el = $('#matchPanel');
    if (!el) return;
    const u = me();
    const label = ai.state === 'ready' ? 'Matched by AI' : ai.state === 'loading' ? 'AI loading, keyword guess' : 'Keyword matched';
    const head = (title) => `<div class="mp-head"><b>${title}</b><span class="mp-label" data-state="${ai.state}">${label}</span></div>`;
    const list = (pairs, owner) => `<div class="mp-list">${pairs.map((pr, i) => pairRowHTML(pr, i, owner)).join('')}</div>`;
    const all = topPairs(3);
    const via = ai.state === 'ready' ? ' using an AI model running in this browser' : '';
    if (!u) {
      el.innerHTML = `
        ${head('Possible reunions')}
        ${all.out.length ? list(all.out, null) : `<p class="mp-empty">No likely pairs yet. As soon as a found item looks like a lost one, it shows up here.</p>`}
        <p class="mp-foot">Compared ${all.lost} lost with ${all.found} found item${all.found === 1 ? '' : 's'}${via}. Sign in to see matches for your own items.</p>`;
      return;
    }
    const mineActive = items.filter((i) => i.status === 'active' && i.posterId === u.id);
    const own = topPairs(3, u.id);
    if (own.out.length) {
      el.innerHTML = `
        ${head(`Matches for ${esc(u.name)}`)}
        ${list(own.out, u.id)}
        <p class="mp-foot">Checked your ${mineActive.length} active listing${mineActive.length === 1 ? '' : 's'} against everyone else's${via}. Tap one to open the other person's listing.</p>`;
      return;
    }
    const rest = all.out.slice(0, 2);
    el.innerHTML = `
      ${head(`Matches for ${esc(u.name)}`)}
      <p class="mp-empty mp-none">${mineActive.length ? `None of your ${mineActive.length} active listing${mineActive.length === 1 ? '' : 's'} has a likely match yet. The AI checks again every time someone posts.` : `You have no active listings. Report something you lost or found and the AI will look for matches.`}</p>
      ${rest.length ? `<p class="mp-sub">Across the board</p>${list(rest, null)}` : ''}
      <p class="mp-foot">Compared ${all.lost} lost with ${all.found} found item${all.found === 1 ? '' : 's'}${via}.</p>`;
  }

  const findMatches = (it) =>
    items
      .map((o) => ({ item: o, ...(matchInfo(it, o) || { score: 0, why: [] }) }))
      .filter((m) => m.score >= MATCH_MIN)
      .sort((x, y) => y.score - x.score)
      .slice(0, 4);

  const avatar = (u, size = '') => `<span class="avatar ${size}" style="--av:${esc(u.color)}">${esc((u.name || '?').trim().charAt(0).toUpperCase())}</span>`;

  const media = (it, cls = '') =>
    it.photo
      ? `<div class="media ${cls} has-photo"><img src="${it.photo}" alt="${esc(it.name)}" loading="lazy"></div>`
      : `<div class="media ${cls} media-${it.type}">${icon(it.category, 'media-ic')}</div>`;

  const pill = (type) => `<span class="pill pill-${type}">${type === 'lost' ? 'Lost' : 'Found'}</span>`;

  function cardHTML(it, i, animate) {
    const poster = userById(it.posterId);
    const matches = it.status === 'active' ? findMatches(it) : [];
    const mine = it.posterId === meId;
    const returned = it.status === 'returned';
    return `
      <article class="card card-${it.type} ${animate ? 'enter' : ''} ${returned ? 'is-returned' : ''}" data-open="${it.id}" tabindex="0" style="--i:${Math.min(i, 14)}">
        ${media(it, 'card-media')}
        <div class="card-body">
          <div class="card-top">
            ${pill(it.type)}
            <span class="card-cat">${esc(catLabel(it.category))}</span>
            ${mine ? '<span class="mine-tag">Yours</span>' : ''}
          </div>
          <h3 class="card-title">${esc(it.name)}</h3>
          <p class="meta">${icon('pin')}<span>${esc(it.location)}</span></p>
          <p class="meta">${icon('clock')}<span>${friendlyDate(it.date)}${it.time ? `, ${friendlyTime(it.time)}` : ''}</span></p>
          ${it.desc ? `<p class="card-desc">${esc(it.desc)}</p>` : ''}
          <div class="card-foot">
            <span class="by">${avatar(poster, 'sm')}${esc(poster.name)}${poster.tag ? ` <em>${esc(poster.tag)}</em>` : ''}</span>
            ${returned ? `<span class="returned-tag">${icon('check')}Returned</span>` : matches.length ? `<span class="match-badge" title="${esc(matches[0].why.join(', '))}"><b>${matches[0].score}%</b> match${matches.length > 1 ? ` +${matches.length - 1}` : ''}</span>` : ''}
          </div>
        </div>
      </article>`;
  }

  function filteredItems() {
    const terms = ui.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return items
      .filter((i) => i.status === 'active')
      .filter((i) => ui.type === 'all' || i.type === ui.type)
      .filter((i) => ui.cat === 'all' || i.category === ui.cat)
      .filter((i) => {
        if (!terms.length) return true;
        const hay = `${i.name} ${i.desc} ${i.location} ${catLabel(i.category)} ${i.type}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .sort((a, b) => b.createdAt - a.createdAt);
  }

  function renderStats() {
    const lost = items.filter((i) => i.status === 'active' && i.type === 'lost').length;
    const found = items.filter((i) => i.status === 'active' && i.type === 'found').length;
    const back = items.filter((i) => i.status === 'returned').length;
    $('#stats').innerHTML = `<span><b class="c-lost">${lost}</b> still lost</span><span><b class="c-found">${found}</b> found, waiting for owner</span><span><b class="c-back">${back}</b> returned</span>`;
  }

  function renderChips() {
    const pool = items.filter((i) => i.status === 'active' && (ui.type === 'all' || i.type === ui.type));
    const chips = [{ id: 'all', label: 'All categories' }, ...CATEGORIES];
    $('#chips').innerHTML = chips
      .map((c) => {
        const n = c.id === 'all' ? pool.length : pool.filter((i) => i.category === c.id).length;
        return `<button type="button" class="chip ${ui.cat === c.id ? 'on' : ''}" data-cat="${c.id}">${c.id !== 'all' ? icon(c.id) : ''}${esc(c.label)}<span class="chip-n">${n}</span></button>`;
      })
      .join('');
  }

  function renderGrid(animate = true) {
    const list = filteredItems();
    const grid = $('#grid');
    grid.innerHTML = list.map((it, i) => cardHTML(it, i, animate)).join('');
    const typeWord = ui.type === 'all' ? 'listings' : ui.type === 'lost' ? 'lost items' : 'found items';
    $('#resultCount').textContent = `${list.length} active ${list.length === 1 ? typeWord.replace(/s$/, '') : typeWord}${ui.cat !== 'all' ? ` in ${catLabel(ui.cat)}` : ''}${ui.q.trim() ? ` matching "${ui.q.trim()}"` : ''}`;
    const empty = $('#empty');
    empty.hidden = list.length > 0;
    if (!list.length) {
      empty.innerHTML = `
        <div class="empty-ic">${icon(ui.cat !== 'all' ? ui.cat : 'search')}</div>
        <h3>Nothing here yet</h3>
        <p>No active ${ui.type === 'all' ? '' : ui.type + ' '}items match. Try another filter, or post one.</p>
        <button class="btn btn-ghost" type="button" data-clear>Clear filters</button>`;
    }
  }

  function renderSeg() {
    $$('#typeSeg button').forEach((b) => b.classList.toggle('on', b.dataset.type === ui.type));
    const on = $('#typeSeg button.on');
    const thumb = $('#typeSeg .seg-thumb');
    if (on && thumb) {
      thumb.style.width = `${on.offsetWidth}px`;
      thumb.style.transform = `translateX(${on.offsetLeft - 4}px)`;
      thumb.dataset.type = ui.type;
    }
  }

  function renderHeader() {
    const u = me();
    $('#userBtn').innerHTML = u ? `${avatar(u, 'sm')}<span class="uc-text"><small>Signed in</small>${esc(u.name)}</span>` : `<span class="avatar sm avatar-guest">${icon('user')}</span><span class="uc-text"><small>Guest</small>Sign in</span>`;
    const dark = document.documentElement.dataset.theme === 'dark';
    $('#themeBtn').innerHTML = icon(dark ? 'sun' : 'moon');
    $('#postBtn').innerHTML = `${icon('plus')}Post item`;
    const n = totalUnread();
    $$('[data-badge]').forEach((b) => {
      b.hidden = n === 0;
      b.textContent = n;
    });
    $$('[data-view]').forEach((a) => a.classList.toggle('active', a.dataset.view === ui.view));
    $$('.tb-icon[data-icon]').forEach((s) => {
      if (!s.innerHTML) s.innerHTML = icon(s.dataset.icon);
    });
    const si = $('.search-icon');
    if (si && !si.innerHTML) si.innerHTML = icon('search');
  }

  const myThreads = () => threads.filter((t) => t.posterId === meId || t.otherId === meId).sort((a, b) => b.updatedAt - a.updatedAt);
  const unreadIn = (t) => {
    const r = (t.read && t.read[meId]) || 0;
    return t.messages.filter((m) => m.from !== meId && !m.sys && m.at > r).length;
  };
  const totalUnread = () => (meId ? myThreads().reduce((n, t) => n + unreadIn(t), 0) : 0);

  function renderInbox() {
    const root = $('#inbox');
    if (!meId) {
      root.innerHTML = `<div class="empty"><div class="empty-ic">${icon('lock')}</div><h3>Sign in to see your chats</h3><p>Chats are private to your account. Sample accounts use PIN ${SAMPLE_PIN}.</p><button class="btn btn-primary" type="button" data-signin>Sign in</button></div>`;
      return;
    }
    const list = myThreads();
    if (!list.length) {
      root.innerHTML = `<div class="empty"><div class="empty-ic">${icon('chat')}</div><h3>No chats yet</h3><p>Open a found item and tap <b>This is mine</b>, or a lost item and tap <b>I found this</b>. A private chat starts here.</p><a class="btn btn-ghost" href="#board">Browse the board</a></div>`;
      return;
    }
    if (!ui.threadId || !list.find((t) => t.id === ui.threadId)) ui.threadId = matchMedia('(min-width: 860px)').matches ? list[0].id : null;
    root.classList.toggle('has-open', !!ui.threadId);
    root.innerHTML = `
      <aside class="thread-list">${list.map(threadRowHTML).join('')}</aside>
      <div class="thread-pane" id="threadPane"></div>`;
    renderThreadPane();
  }

  function threadRowHTML(t, i) {
    const it = items.find((x) => x.id === t.itemId) || { name: 'Deleted item', type: 'lost', category: 'other' };
    const other = userById(t.posterId === meId ? t.otherId : t.posterId);
    const last = t.messages[t.messages.length - 1];
    const un = unreadIn(t);
    return `
      <button type="button" class="thread-row ${t.id === ui.threadId ? 'on' : ''} ${un ? 'unread' : ''}" data-thread="${t.id}" style="--i:${i}">
        ${media(it, 'thumb')}
        <span class="tr-main">
          <span class="tr-top"><b>${esc(other.name)}</b>${pill(it.type)}</span>
          <span class="tr-item">${esc(it.name)}</span>
          <span class="tr-last">${last ? esc(last.sys ? last.text : (last.from === meId ? 'You: ' : '') + last.text) : ''}</span>
        </span>
        ${un ? `<span class="badge">${un}</span>` : ''}
      </button>`;
  }

  const handoverCode = (t) => {
    let h = 7;
    for (const ch of `handover:${t.id}`) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0;
    return String(1000 + (h % 9000));
  };

  function renderThreadPane() {
    const pane = $('#threadPane');
    if (!pane) return;
    const t = threads.find((x) => x.id === ui.threadId);
    if (!t) {
      pane.innerHTML = `<div class="pane-empty">${icon('chat')}<p>Select a chat</p></div>`;
      return;
    }
    const it = items.find((x) => x.id === t.itemId);
    const otherId = t.posterId === meId ? t.otherId : t.posterId;
    const other = userById(otherId);
    const iAmPoster = t.posterId === meId;
    const canReturn = it && it.status === 'active' && iAmPoster;
    pane.innerHTML = `
      <div class="tp-head">
        <button type="button" class="icon-btn tp-back" data-back>${icon('back')}</button>
        ${it ? media(it, 'thumb') : ''}
        <div class="tp-title">
          <b>${esc(other.name)}${other.tag ? ` <em>${esc(other.tag)}</em>` : ''}</b>
          <button type="button" class="link-btn" data-open="${it ? it.id : ''}">${it ? esc(it.name) : 'Item removed'}</button>
        </div>
        ${canReturn ? `<button type="button" class="btn btn-found btn-sm" data-return="${it.id}" data-to="${otherId}">${icon('check')}Mark returned</button>` : it && it.status === 'returned' ? `<span class="returned-tag">${icon('check')}Returned</span>` : ''}
      </div>
      <div class="safety">${icon('lock')}<span>Private chat. Hand items over at the school office, security desk or society gate. Don't share phone numbers.</span></div>
      ${proofHTML(t, it)}
      ${handoverHTML(t, it)}
      <div class="messages" id="messages"></div>
      <form class="composer" id="composer" autocomplete="off">
        <input name="msg" type="text" placeholder="Message ${esc(other.name)}..." maxlength="400" ${it && it.status === 'returned' ? 'disabled' : ''}>
        <button type="submit" class="send-btn" aria-label="Send" ${it && it.status === 'returned' ? 'disabled' : ''}>${icon('send')}</button>
      </form>`;
    renderMessages(true);
    const hf = $('[data-handover]', pane);
    if (hf)
      hf.addEventListener('submit', (e) => {
        e.preventDefault();
        if (hf.seen && !hf.seen.checked) {
          $('.pin-err', hf).hidden = false;
          $('.pin-err', hf).textContent = 'Tick the in-person check first';
          hf.classList.remove('shake');
          void hf.offsetWidth;
          hf.classList.add('shake');
          return;
        }
        if (hf.code.value.trim() !== handoverCode(t)) {
          $('.pin-err', hf).textContent = 'Wrong code';
          $('.pin-err', hf).hidden = false;
          hf.classList.remove('shake');
          void hf.offsetWidth;
          hf.classList.add('shake');
          hf.code.select();
          return;
        }
        const owner = it.type === 'found' ? t.otherId : t.posterId;
        it.status = 'returned';
        it.returnedAt = Date.now();
        it.returnedTo = owner;
        threads
          .filter((x) => x.itemId === it.id)
          .forEach((x) => {
            x.messages.push({ id: uid(), sys: true, text: x.id === t.id ? "Handover confirmed with the owner's code. Listing closed." : 'Returned to someone else. Listing closed.', at: Date.now() });
            x.updatedAt = Date.now();
          });
        save(KEY.items, items);
        save(KEY.threads, threads);
        toast('Handover confirmed. It went to the right person.');
        renderView(false);
      });
  }

  function handoverHTML(t, it) {
    if (!it || it.status !== 'active') return '';
    const owner = it.type === 'found' ? t.otherId : t.posterId;
    const finder = owner === t.posterId ? t.otherId : t.posterId;
    if (meId === owner)
      return `<div class="handover">${icon('lock')}<span>Your handover code is <b>${handoverCode(t)}</b>. Only tell it to ${esc(userById(finder).name)} once the item is in your hands.</span></div>`;
    return `<form class="handover pin-form" data-handover autocomplete="off">${icon('lock')}<span>Handing it over? Ask ${esc(userById(owner).name)} for their 4-digit code so it only goes to the real owner.</span>${t.kind === 'claim' ? '<label class="seen-check"><input type="checkbox" name="seen"> I checked in person that it is theirs</label>' : ''}<input name="code" inputmode="numeric" maxlength="4" placeholder="Code"><button class="btn btn-found btn-sm" type="submit">Confirm</button><span class="pin-err" hidden>Wrong code</span></form>`;
  }

  function renderMessages(jump) {
    const box = $('#messages');
    const t = threads.find((x) => x.id === ui.threadId);
    if (!box || !t) return;
    const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
    box.innerHTML = t.messages
      .map((m) => {
        if (m.sys) return `<div class="msg-sys">${esc(m.text)}</div>`;
        const mine = m.from === meId;
        const label = m.label ? `<span class="msg-label">${esc(m.label)}</span>` : '';
        return `<div class="msg ${mine ? 'mine' : 'theirs'}">${label}<p>${esc(m.text)}</p><time>${clockTime(m.at)}</time></div>`;
      })
      .join('');
    if (jump || nearBottom) box.scrollTop = box.scrollHeight;
    t.read = t.read || {};
    const before = t.read[meId] || 0;
    const latest = t.messages.length ? t.messages[t.messages.length - 1].at : 0;
    if (latest > before && ui.view === 'inbox') {
      t.read[meId] = latest;
      save(KEY.threads, threads);
      renderHeader();
      const row = $(`.thread-row[data-thread="${t.id}"]`);
      if (row) {
        row.classList.remove('unread');
        const b = row.querySelector('.badge');
        if (b) b.remove();
      }
    }
  }

  function renderReunited() {
    const list = items.filter((i) => i.status === 'returned').sort((a, b) => (b.returnedAt || 0) - (a.returnedAt || 0));
    $('#reunitedCount').innerHTML = `<b>${list.length}</b><span>item${list.length === 1 ? '' : 's'} back with ${list.length === 1 ? 'its owner' : 'their owners'}</span>`;
    $('#reunitedGrid').innerHTML = list.length
      ? list.map((it, i) => cardHTML(it, i, true)).join('')
      : `<div class="empty"><h3>Nothing returned yet</h3><p>When an item is handed back, mark it returned and it will show up here.</p></div>`;
  }

  function renderView(animate = true) {
    $$('.view').forEach((v) => (v.hidden = v.id !== `view-${ui.view}`));
    renderHeader();
    if (ui.view === 'board') {
      renderStats();
      renderMatchPanel();
      renderChips();
      renderGrid(animate);
      requestAnimationFrame(renderSeg);
    } else if (ui.view === 'inbox') renderInbox();
    else if (ui.view === 'reunited') renderReunited();
  }

  function route() {
    const [view, arg] = location.hash.replace('#', '').split('/');
    ui.view = ['board', 'inbox', 'reunited'].includes(view) ? view : 'board';
    if (ui.view === 'inbox' && arg) ui.threadId = arg;
    const main = $('main');
    main.classList.remove('view-in');
    void main.offsetWidth;
    main.classList.add('view-in');
    renderView(true);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  let modalEl = null;
  function openModal(html, opts = {}) {
    closeModal(true);
    const wrap = document.createElement('div');
    wrap.className = `modal-wrap ${opts.cls || ''}`;
    wrap.innerHTML = `<div class="modal-backdrop" data-close></div><div class="modal" role="dialog" aria-modal="true"><button type="button" class="icon-btn modal-x" data-close aria-label="Close">${icon('x')}</button>${html}</div>`;
    $('#modalRoot').appendChild(wrap);
    modalEl = wrap;
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => wrap.classList.add('in'));
    if (opts.onMount) opts.onMount(wrap);
    const first = wrap.querySelector('[autofocus]');
    if (first && matchMedia('(pointer: fine)').matches) setTimeout(() => first.focus(), 60);
    return wrap;
  }

  function closeModal(instant) {
    if (!modalEl) return;
    const el = modalEl;
    modalEl = null;
    document.body.classList.remove('modal-open');
    if (instant) return el.remove();
    el.classList.remove('in');
    el.classList.add('out');
    setTimeout(() => el.remove(), 320);
  }

  function toast(text, kind = 'ok') {
    const t = document.createElement('div');
    t.className = `toast toast-${kind}`;
    t.innerHTML = `${icon(kind === 'error' ? 'x' : kind === 'info' ? 'chat' : 'check')}<span>${esc(text)}</span>`;
    $('#toasts').appendChild(t);
    requestAnimationFrame(() => t.classList.add('in'));
    setTimeout(() => {
      t.classList.remove('in');
      setTimeout(() => t.remove(), 400);
    }, 3200);
  }

  function setMe(id) {
    meId = id;
    sessionStorage.setItem(KEY.me, id);
    localStorage.setItem(KEY.last, id);
  }

  function requireUser(then) {
    if (me()) return then();
    openUserModal(then);
  }

  const pinHash = (pin) => {
    let h = 5381;
    for (const ch of `reunite:${pin}`) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0;
    return h.toString(36);
  };
  const SAMPLE_PIN = '1111';

  function signOut() {
    meId = null;
    sessionStorage.setItem(KEY.me, '');
    localStorage.setItem(KEY.last, '');
    closeModal();
    toast('Signed out');
    if (ui.view === 'inbox') ui.threadId = null;
    renderView(false);
  }

  function openUserModal(then) {
    const current = me();
    openModal(
      `
      <div class="modal-head">
        <h2>${current ? `Signed in as ${esc(current.name)}` : 'Sign in'}</h2>
        <p>Choose your account and enter your 4-digit PIN. No email or phone number needed. Sample accounts use PIN <b>${SAMPLE_PIN}</b>.</p>
      </div>
      <div class="user-list">
        ${users
          .map(
            (u, i) => `<div class="user-item" data-item="${u.id}" style="--i:${i}">
              <button type="button" class="user-row ${u.id === meId ? 'on' : ''}" data-pick="${u.id}">${avatar(u)}<span><b>${esc(u.name)}</b><small>${esc(u.tag || '')}</small></span>${u.id === meId ? `<span class="current">${icon('check')}Signed in</span>` : `<span class="row-go">${icon('lock')}</span>`}</button>
              <form class="pin-form" data-pin-for="${u.id}" hidden>
                <input name="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="4-digit PIN" autocomplete="off">
                <button class="btn btn-primary btn-sm" type="submit">Sign in</button>
                <span class="pin-err" hidden>Wrong PIN</span>
              </form>
            </div>`
          )
          .join('')}
      </div>
      <form class="form new-user" id="newUser" novalidate>
        <p class="form-label">New here? Create an account</p>
        <div class="row-2">
          <input name="name" maxlength="24" placeholder="First name">
          <input name="tag" maxlength="20" placeholder="Class or flat (e.g. 9B)">
        </div>
        <input name="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="Choose a 4-digit PIN" autocomplete="new-password">
        <p class="form-error" data-error hidden></p>
        <button class="btn btn-primary btn-block" type="submit">Create account</button>
      </form>
      ${current ? `<button type="button" class="link-btn signout" data-signout>Sign out of ${esc(current.name)}</button>` : ''}`,
      {
        cls: 'modal-sm',
        onMount(w) {
          const done = (u, msg) => {
            setMe(u.id);
            closeModal();
            toast(msg);
            renderView(false);
            if (then) setTimeout(then, 200);
          };
          w.addEventListener('click', (e) => {
            if (e.target.closest('[data-signout]')) return signOut();
            const b = e.target.closest('[data-pick]');
            if (!b) return;
            if (b.dataset.pick === meId) return closeModal();
            $$('.pin-form', w).forEach((f) => (f.hidden = f.dataset.pinFor !== b.dataset.pick));
            $$('.user-item', w).forEach((it) => it.classList.toggle('open', it.dataset.item === b.dataset.pick));
            const input = $(`.pin-form[data-pin-for="${b.dataset.pick}"] input`, w);
            if (input) setTimeout(() => input.focus(), 30);
          });
          w.addEventListener('submit', (e) => {
            const pf = e.target.closest('.pin-form');
            if (!pf) return;
            e.preventDefault();
            const u = users.find((x) => x.id === pf.dataset.pinFor);
            const pin = pf.pin.value.trim();
            const ok = u && (u.pinHash ? u.pinHash === pinHash(pin) : pin === SAMPLE_PIN);
            if (!ok) {
              $('.pin-err', pf).hidden = false;
              pf.classList.remove('shake');
              void pf.offsetWidth;
              pf.classList.add('shake');
              pf.pin.select();
              return;
            }
            done(u, `Signed in as ${u.name}`);
          });
          $('#newUser', w).addEventListener('submit', (e) => {
            e.preventDefault();
            const f = new FormData(e.target);
            const name = maskContacts(String(f.get('name')).trim());
            const tag = maskContacts(String(f.get('tag') || '').trim());
            const pin = String(f.get('pin') || '').trim();
            const err = $('[data-error]', e.target);
            const exists = users.some((u) => u.name.toLowerCase() === name.toLowerCase() && (u.tag || '').toLowerCase() === tag.toLowerCase());
            const problem = !name ? 'Enter your first name.' : !/^\d{4}$/.test(pin) ? 'Your PIN must be exactly 4 digits.' : exists ? 'That account already exists. Pick it from the list above.' : '';
            if (problem) {
              err.hidden = false;
              err.textContent = problem;
              return;
            }
            const u = { id: `u-${uid()}`, name, tag, color: AVATAR_COLORS[users.length % AVATAR_COLORS.length], pinHash: pinHash(pin) };
            users.push(u);
            save(KEY.users, users);
            done(u, `Account created. Welcome, ${u.name}`);
          });
        }
      }
    );
  }

  function openPostModal(type = 'lost') {
    requireUser(() => {
      openModal(
        `
        <form class="form post-form" id="postForm" novalidate>
          <div class="modal-head">
            <h2>Report an item</h2>
            <p>Only the details below are public. Your phone number and email are never shown.</p>
          </div>
          <div class="type-toggle" role="radiogroup">
            <label class="tt tt-lost"><input type="radio" name="type" value="lost" ${type === 'lost' ? 'checked' : ''}><span>${icon('search')}I lost something</span></label>
            <label class="tt tt-found"><input type="radio" name="type" value="found" ${type === 'found' ? 'checked' : ''}><span>${icon('heart')}I found something</span></label>
          </div>
          <label class="field"><span>Item name *</span><input name="name" maxlength="60" required placeholder="e.g. Blue Milton water bottle" autofocus></label>
          <div class="row-2">
            <label class="field"><span>Category *</span>
              <select name="category" required>
                <option value="">Choose...</option>
                ${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}
              </select>
              <small class="ai-pick" data-ai-pick hidden></small>
            </label>
            <div class="field"><label class="field"><span>Where *</span><input name="location" maxlength="60" required placeholder="e.g. Science Lab 2, Tower C park"></label>
              <div class="place-chips">${['Library', 'Canteen', 'Playground', 'Science lab', 'Main gate', 'School bus', 'Auditorium', 'Sports room', 'Park', 'Clubhouse'].map((pl) => `<button type="button" data-place="${pl}">${pl}</button>`).join('')}</div>
            </div>
          </div>
          <div class="row-2">
            <label class="field"><span>When (date) *</span><input name="date" type="date" required max="${today()}" value="${today()}"></label>
            <label class="field"><span>Time (optional)</span><input name="time" type="time"></label>
          </div>
          <label class="field"><span>Short description *</span>
            <textarea name="desc" rows="3" maxlength="200" required placeholder="Colour, brand, stickers, what's inside..."></textarea>
            <small class="hint"><span data-hint></span><span class="count" data-count>0/200</span></small>
          </label>
          <div class="field">
            <span>Photo (optional)</span>
            <label class="photo-drop" id="photoDrop">
              <input type="file" accept="image/*" id="photoInput" hidden>
              <span class="pd-empty">${icon('camera')}<b>Add a photo</b><small>AI will describe the item for you</small></span>
              <img alt="" hidden>
              <button type="button" class="pd-remove" hidden aria-label="Remove photo">${icon('x')}</button>
            </label>
            <small class="ai-pick" data-photo-ai hidden></small>
          </div>
          <p class="form-error" data-error hidden></p>
          <button class="btn btn-primary btn-block btn-lg" type="submit" data-submit></button>
        </form>`,
        {
          cls: 'modal-post',
          onMount(w) {
            const form = $('#postForm', w);
            let photo = '';
            const sync = () => {
              const t = form.type.value;
              form.dataset.type = t;
              $('[data-submit]', form).textContent = t === 'lost' ? 'Post lost item' : 'Post found item';
              $('[data-hint]', form).textContent = t === 'found' ? 'Tip: leave out one detail (like a sticker) so the real owner can prove it is theirs.' : 'Tip: mention marks only you would know, like scratches or stickers.';
            };
            sync();
            form.addEventListener('change', (e) => {
              if (e.target.name === 'type') sync();
            });
            let catTouched = false;
            let guessTimer;
            let guessSeq = 0;
            const pickNote = $('[data-ai-pick]', form);
            form.category.addEventListener('change', (e) => {
              if (e.isTrusted) {
                catTouched = true;
                pickNote.hidden = true;
                form.category.closest('.field').classList.remove('ai-filled');
              }
            });
            form.name.addEventListener('input', () => {
              if (catTouched || ai.state !== 'ready') return;
              clearTimeout(guessTimer);
              const seq = ++guessSeq;
              guessTimer = setTimeout(async () => {
                const g = await guessCategory(form.name.value);
                if (seq !== guessSeq || catTouched || !g) return;
                form.category.value = g.id;
                const field = form.category.closest('.field');
                field.classList.remove('ai-filled');
                void field.offsetWidth;
                field.classList.add('ai-filled', 'valid');
                field.classList.remove('invalid');
                pickNote.hidden = false;
                pickNote.textContent = `AI picked ${catLabel(g.id)}. Change it if it's wrong.`;
              }, 350);
            });
            form.addEventListener('click', (e) => {
              const pl = e.target.closest('[data-place]');
              if (!pl) return;
              form.location.value = pl.dataset.place;
              form.location.dispatchEvent(new Event('input', { bubbles: true }));
              $$('[data-place]', form).forEach((x) => x.classList.toggle('on', x === pl));
            });
            const desc = form.desc;
            desc.addEventListener('input', () => ($('[data-count]', form).textContent = `${desc.value.length}/200`));
            const drop = $('#photoDrop', w);
            const img = $('img', drop);
            const rm = $('.pd-remove', drop);
            $('#photoInput', w).addEventListener('change', async (e) => {
              const file = e.target.files[0];
              if (!file) return;
              try {
                photo = await compressImage(file);
                img.src = photo;
                img.hidden = false;
                rm.hidden = false;
                drop.classList.add('filled');
                const src = photo;
                const note = $('[data-photo-ai]', form);
                note.hidden = false;
                note.textContent = 'AI is looking at your photo...';
                photoProgress = (pct) => {
                  if (photo === src) note.textContent = `Loading the photo AI ${pct}% (first time only)...`;
                };
                describePhoto(src)
                  .then((d) => {
                    if (photo !== src) return;
                    const filled = [];
                    if (!form.name.value.trim()) {
                      form.name.value = d.name;
                      filled.push('name');
                    }
                    if (!catTouched) {
                      form.category.value = d.cat;
                      const field = form.category.closest('.field');
                      field.classList.remove('ai-filled');
                      void field.offsetWidth;
                      field.classList.add('ai-filled', 'valid');
                      field.classList.remove('invalid');
                      pickNote.hidden = false;
                      pickNote.textContent = `AI picked ${catLabel(d.cat)} from the photo.`;
                      filled.push('category');
                    }
                    if (!desc.value.trim()) {
                      desc.value = `${d.name}, as seen in the photo.`;
                      desc.dispatchEvent(new Event('input'));
                      filled.push('description');
                    }
                    note.textContent = `AI sees a ${d.name.toLowerCase()}${filled.length ? ` and filled in the ${filled.join(', ')}` : ''}. Edit anything that's wrong.`;
                  })
                  .catch((err) => {
                    console.warn('Photo AI unavailable', err);
                    if (photo === src) note.textContent = 'The photo AI could not load. Fill in the details yourself.';
                  });
              } catch {
                toast('Could not read that image. Try a JPG or PNG.', 'error');
              }
            });
            rm.addEventListener('click', (e) => {
              e.preventDefault();
              e.stopPropagation();
              photo = '';
              img.hidden = true;
              $('[data-photo-ai]', form).hidden = true;
              rm.hidden = true;
              drop.classList.remove('filled');
              $('#photoInput', w).value = '';
            });
            form.addEventListener('submit', (e) => {
              e.preventDefault();
              const f = Object.fromEntries(new FormData(form));
              const missing = [];
              if (!f.name.trim()) missing.push('item name');
              if (!f.category) missing.push('category');
              if (!f.location.trim()) missing.push('where');
              if (!f.date) missing.push('date');
              if (!f.desc.trim()) missing.push('description');
              $$('.field.invalid', form).forEach((x) => x.classList.remove('invalid'));
              ['name', 'category', 'location', 'date', 'desc'].forEach((n) => {
                if (!String(f[n] || '').trim()) form[n].closest('.field').classList.add('invalid');
              });
              const err = $('[data-error]', form);
              if (missing.length) {
                err.hidden = false;
                err.textContent = `Please fill in: ${missing.join(', ')}.`;
                form.classList.remove('shake');
                void form.offsetWidth;
                form.classList.add('shake');
                return;
              }
              if (f.date > today()) {
                err.hidden = false;
                err.textContent = 'The date cannot be in the future.';
                return;
              }
              const raw = `${f.name} ${f.location} ${f.desc}`;
              const it = {
                id: `i-${uid()}`,
                type: f.type,
                name: maskContacts(f.name.trim()),
                category: f.category,
                location: maskContacts(f.location.trim()),
                date: f.date,
                time: f.time || '',
                desc: maskContacts(f.desc.trim()),
                photo,
                posterId: meId,
                status: 'active',
                createdAt: Date.now()
              };
              items.push(it);
              if (!save(KEY.items, items)) {
                items.pop();
                return;
              }
              const hid = maskContacts(raw) !== raw;
              closeModal();
              ui.type = 'all';
              ui.cat = 'all';
              ui.q = '';
              $('#search').value = '';
              if (location.hash !== '#board') location.hash = '#board';
              else renderView(true);
              toast(hid ? 'Posted. Phone numbers and emails were hidden for your safety.' : `Your ${it.type} item is on the board`);
              const showMatches = () => {
                const matches = findMatches(it);
                if (matches.length) openMatchesModal(it, matches);
              };
              if (ai.state === 'ready')
                embedMissing().then(() => {
                  renderView(false);
                  setTimeout(showMatches, 300);
                });
              else setTimeout(showMatches, 450);
            });
          }
        }
      );
    });
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const max = 800;
          const scale = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement('canvas');
          c.width = Math.round(img.width * scale);
          c.height = Math.round(img.height * scale);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/jpeg', 0.72));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function matchRowsHTML(list) {
    return list
      .map(
        (m, i) => `
        <button type="button" class="match-row" data-open="${m.item.id}" style="--i:${i}">
          ${media(m.item, 'thumb')}
          <span class="mr-main">
            <span class="mr-top">${pill(m.item.type)}<span class="mr-score ${m.score >= 75 ? 'strong' : ''}">${m.score}% match</span></span>
            <b>${esc(m.item.name)}</b>
            <small>${esc(m.item.location)} · ${friendlyDate(m.item.date)}</small>
            ${m.why.length ? `<span class="mr-why">${esc(m.why.join(' · '))}</span>` : ''}
          </span>
          ${icon('arrow', 'mr-arrow')}
        </button>`
      )
      .join('');
  }

  function openMatchesModal(it, matches) {
    openModal(
      `
      <div class="modal-head">
        <h2>${matches.length === 1 ? 'This might be it' : `${matches.length} items might be it`}</h2>
        <p>${ai.state === 'ready' ? 'The AI matcher' : 'We'} compared your "${esc(it.name)}" with every ${it.type === 'lost' ? 'found' : 'lost'} item on the board. Open one to message the person privately.</p>
      </div>
      <div class="match-list">${matchRowsHTML(matches)}</div>`,
      { cls: 'modal-sm' }
    );
  }

  function openItem(id) {
    const it = items.find((x) => x.id === id);
    if (!it) return;
    const poster = userById(it.posterId);
    const mine = it.posterId === meId;
    const returned = it.status === 'returned';
    const matches = returned ? [] : findMatches(it);
    const myThread = meId && threads.find((t) => t.itemId === id && t.otherId === meId);
    const chatsAbout = threads.filter((t) => t.itemId === id && t.posterId === meId);
    let actions = '';
    if (returned) {
      actions = `<div class="returned-box">${icon('heart')}<span>Returned to ${esc(userById(it.returnedTo).name)} ${it.returnedAt ? friendlyDate(isoDay(new Date(it.returnedAt))).toLowerCase() : ''}</span></div>`;
    } else if (mine) {
      actions = `
        <button type="button" class="btn btn-found btn-lg btn-block" data-return="${it.id}">${icon('check')}Mark as returned</button>
        ${chatsAbout.length ? `<button type="button" class="btn btn-ghost btn-block" data-goto-thread="${chatsAbout[0].id}">${icon('chat')}${chatsAbout.length} private chat${chatsAbout.length > 1 ? 's' : ''} about this</button>` : `<p class="muted center">When someone responds, their message appears in your Inbox.</p>`}`;
    } else if (myThread) {
      actions = `<button type="button" class="btn btn-primary btn-lg btn-block" data-goto-thread="${myThread.id}">${icon('chat')}Open your chat with ${esc(poster.name)}</button>`;
    } else {
      actions =
        it.type === 'found'
          ? `<button type="button" class="btn btn-lost btn-lg btn-block" data-claim="${it.id}">${icon('heart')}This is mine</button>`
          : `<button type="button" class="btn btn-found btn-lg btn-block" data-claim="${it.id}">${icon('check')}I found this</button>`;
    }
    openModal(
      `
      <div class="detail detail-${it.type}">
        ${media(it, 'detail-media')}
        <div class="detail-body">
          <div class="card-top">${pill(it.type)}<span class="card-cat">${esc(catLabel(it.category))}</span>${mine ? '<span class="mine-tag">Yours</span>' : ''}</div>
          <h2>${esc(it.name)}</h2>
          <div class="facts">
            <div>${icon('pin')}<span><small>${it.type === 'lost' ? 'Lost at' : 'Found at'}</small>${esc(it.location)}</span></div>
            <div>${icon('clock')}<span><small>When</small>${friendlyDate(it.date)}${it.time ? `, ${friendlyTime(it.time)}` : ''}</span></div>
          </div>
          <p class="detail-desc">${esc(it.desc)}</p>
          <div class="posted-by">${avatar(poster)}<span><small>Posted by</small><b>${esc(poster.name)}</b>${poster.tag ? ` · ${esc(poster.tag)}` : ''}</span><span class="private">${icon('lock')}Contact hidden</span></div>
          <div class="detail-actions">${actions}</div>
          ${matches.length ? `<div class="detail-matches"><h4>${ai.state === 'ready' ? 'AI suggested matches' : 'Suggested matches'}</h4><div class="match-list">${matchRowsHTML(matches)}</div></div>` : ''}
        </div>
      </div>`,
      { cls: 'modal-detail' }
    );
  }

  function openClaimModal(id) {
    const it = items.find((x) => x.id === id);
    if (!it) return;
    requireUser(() => {
      if (it.posterId === meId) return toast('This is your own post', 'error');
      const poster = userById(it.posterId);
      const claim = it.type === 'found';
      openModal(
        `
        <form class="form" id="claimForm">
          <div class="modal-head">
            <span class="modal-ic ${claim ? 'lost' : 'found'}">${icon(claim ? 'heart' : 'check')}</span>
            <h2>${claim ? 'Claim' : 'You found'} "${esc(it.name)}"</h2>
            <p>${claim ? `This opens a private chat with ${esc(poster.name)}. You'll get a secret handover code, and ${esc(poster.name)} can only hand it over with that code, so nobody else can collect it.` : `Tell ${esc(poster.name)} where you found it. This starts a private chat.`} No phone numbers or emails are shared.</p>
          </div>
          <label class="field"><span>${claim ? 'Message to the finder *' : 'Where did you find it, and where is it now? *'}</span>
            <textarea name="text" rows="3" maxlength="300" required autofocus placeholder="${claim ? 'e.g. Hi, I think this is mine. When can I collect it?' : 'e.g. Found it near the gate, I have it with me in class 10A'}"></textarea>
          </label>
          ${claim ? `<p class="form-label proof-title">Prove it's yours (the more the better)</p>
          <label class="field"><span>A detail only the owner would know</span><input name="detail" maxlength="120" placeholder="e.g. Spider-Man sticker under the cap"></label>
          <div class="field"><span>Your own old photo of it</span>
            <label class="photo-drop proof-drop"><input type="file" accept="image/*" data-proof-photo hidden><span class="pd-empty">${icon('camera')}<b>Add a photo from your gallery</b><small>AI compares it with the finder's photo</small></span><img alt="" hidden></label>
          </div>` : ''}
          <p class="form-error" data-error hidden></p>
          <button type="submit" class="btn ${claim ? 'btn-lost' : 'btn-found'} btn-block btn-lg">${icon('send')}${claim ? 'Send claim' : 'Send message'}</button>
        </form>`,
        {
          cls: 'modal-sm',
          onMount(w) {
            let proofPhoto = '';
            const pp = $('[data-proof-photo]', w);
            if (pp)
              pp.addEventListener('change', async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                try {
                  proofPhoto = await compressImage(file);
                  const pi = $('.proof-drop img', w);
                  pi.src = proofPhoto;
                  pi.hidden = false;
                  $('.proof-drop', w).classList.add('filled');
                } catch {
                  toast('Could not read that image. Try a JPG or PNG.', 'error');
                }
              });
            $('#claimForm', w).addEventListener('submit', (e) => {
              e.preventDefault();
              const text = e.target.text.value.trim();
              if (!text) {
                const err = $('[data-error]', w);
                err.hidden = false;
                err.textContent = 'Please write a short message first.';
                return;
              }
              const now = Date.now();
              const u = me();
              const t = {
                id: `t-${uid()}`,
                itemId: it.id,
                posterId: it.posterId,
                otherId: meId,
                kind: claim ? 'claim' : 'found',
                createdAt: now,
                updatedAt: now,
                read: { [meId]: now },
                messages: [
                  { id: uid(), sys: true, text: claim ? `${u.name} says this ${it.name} is theirs` : `${u.name} may have found your ${it.name}`, at: now - 1 },
                  { id: uid(), from: meId, text, at: now, label: '' }
                ]
              };
              if (claim) t.proof = { detail: maskContacts((e.target.detail.value || '').trim()), photo: proofPhoto, score: null };
              threads.push(t);
              if (claim && proofPhoto && it.photo) comparePhotos(proofPhoto, it.photo).then((sc) => {
                const tt = threads.find((x) => x.id === t.id);
                if (!tt) return;
                tt.proof.score = sc;
                save(KEY.threads, threads);
                if (ui.threadId === t.id) renderThreadPane();
              }).catch(() => {});
              save(KEY.threads, threads);
              closeModal();
              toast(claim ? `Claim sent to ${poster.name}` : `Message sent to ${poster.name}`);
              ui.threadId = t.id;
              location.hash = `#inbox/${t.id}`;
            });
          }
        }
      );
    });
  }

  function markReturned(itemId, toId) {
    const it = items.find((x) => x.id === itemId);
    if (!it || it.posterId !== meId) return;
    const candidates = threads.filter((t) => t.itemId === itemId);
    const people = [...new Set(candidates.map((t) => t.otherId))];
    const finish = (who) => {
      it.status = 'returned';
      it.returnedAt = Date.now();
      it.returnedTo = who || null;
      threads
        .filter((t) => t.itemId === itemId)
        .forEach((t) => {
          t.messages.push({ id: uid(), sys: true, text: t.otherId === who ? 'Marked as returned. Listing closed.' : 'Returned to someone else. Listing closed.', at: Date.now() });
          t.updatedAt = Date.now();
        });
      save(KEY.items, items);
      save(KEY.threads, threads);
      closeModal();
      toast('Marked returned. It has left the active board.');
      renderView(false);
    };
    if (toId) return finish(toId);
    openModal(
      `
      <div class="modal-head">
        <span class="modal-ic found">${icon('check')}</span>
        <h2>Mark "${esc(it.name)}" as returned?</h2>
        <p>It will leave the active board and move to Reunited.</p>
      </div>
      <div class="user-list">
        ${people
          .map((p, i) => {
            const u = userById(p);
            return `<button type="button" class="user-row" data-ret="${p}" style="--i:${i}">${avatar(u)}<span><b>${it.type === 'found' ? 'Given back to' : 'Got it back from'} ${esc(u.name)}</b><small>${esc(u.tag || '')}</small></span></button>`;
          })
          .join('')}
        <button type="button" class="user-row" data-ret="" style="--i:${people.length}"><span class="avatar avatar-guest">${icon('check')}</span><span><b>${it.type === 'found' ? 'Returned another way' : 'I got it back another way'}</b><small>Office, security desk, teacher...</small></span></button>
      </div>`,
      {
        cls: 'modal-sm',
        onMount(w) {
          w.addEventListener('click', (e) => {
            const b = e.target.closest('[data-ret]');
            if (b) finish(b.dataset.ret || null);
          });
        }
      }
    );
  }

  function sendMessage(text) {
    const t = threads.find((x) => x.id === ui.threadId);
    if (!t || !text.trim()) return;
    const now = Date.now();
    t.messages.push({ id: uid(), from: meId, text: text.trim(), at: now });
    t.updatedAt = now;
    t.read = t.read || {};
    t.read[meId] = now;
    save(KEY.threads, threads);
    renderMessages(true);
    const row = $(`.thread-row[data-thread="${t.id}"]`);
    if (row) row.querySelector('.tr-last').textContent = `You: ${text.trim()}`;
  }

  document.addEventListener('click', (e) => {
    const el = e.target;
    const post = el.closest('[data-post]');
    if (post) return openPostModal(post.dataset.post);
    const close = el.closest('[data-close]');
    if (close) return closeModal();
    const claim = el.closest('[data-claim]');
    if (claim) return openClaimModal(claim.dataset.claim);
    const ret = el.closest('[data-return]');
    if (ret) return markReturned(ret.dataset.return, ret.dataset.to);
    const gt = el.closest('[data-goto-thread]');
    if (gt) {
      closeModal();
      ui.threadId = gt.dataset.gotoThread;
      location.hash = `#inbox/${ui.threadId}`;
      if (ui.view === 'inbox') renderView(false);
      return;
    }
    const open = el.closest('[data-open]');
    if (open && open.dataset.open) return openItem(open.dataset.open);
    const type = el.closest('#typeSeg [data-type]');
    if (type) {
      ui.type = type.dataset.type;
      if (ui.cat !== 'all') ui.cat = ui.cat;
      renderSeg();
      renderChips();
      renderGrid(true);
      return;
    }
    const cat = el.closest('[data-cat]');
    if (cat) {
      ui.cat = cat.dataset.cat;
      renderChips();
      renderGrid(true);
      cat.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      return;
    }
    if (el.closest('[data-clear]')) {
      ui.type = 'all';
      ui.cat = 'all';
      ui.q = '';
      $('#search').value = '';
      renderSeg();
      renderChips();
      renderGrid(true);
      return;
    }
    const th = el.closest('[data-thread]');
    if (th) {
      ui.threadId = th.dataset.thread;
      $$('.thread-row').forEach((r) => r.classList.toggle('on', r === th));
      $('#inbox').classList.add('has-open');
      history.replaceState(null, '', `#inbox/${ui.threadId}`);
      renderThreadPane();
      return;
    }
    if (el.closest('[data-back]')) {
      ui.threadId = null;
      $('#inbox').classList.remove('has-open');
      history.replaceState(null, '', '#inbox');
      $$('.thread-row').forEach((r) => r.classList.remove('on'));
      return;
    }
    if (el.closest('[data-signin]')) return openUserModal();
    if (el.closest('#userBtn')) return openUserModal();
    if (el.closest('#themeBtn')) {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.add('theme-fade');
      document.documentElement.dataset.theme = next;
      localStorage.setItem(KEY.theme, next);
      $('meta[name="theme-color"]').content = next === 'dark' ? '#0C0E12' : '#F4F5F7';
      renderHeader();
      setTimeout(() => document.documentElement.classList.remove('theme-fade'), 500);
      return;
    }
    if (el.closest('#resetBtn')) {
      if (!confirm('Reset all listings and chats in this browser back to the demo data?')) return;
      [KEY.items, KEY.threads, KEY.users, KEY.seeded, KEY.last].forEach((k) => localStorage.removeItem(k));
      sessionStorage.removeItem(KEY.me);
      meId = null;
      seed();
      ai.vectors.clear();
      embedMissing().then(() => renderView(false));
      ui.threadId = null;
      toast('Demo data restored');
      location.hash = '#board';
      renderView(true);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Enter' && e.target.matches('.card[data-open]')) openItem(e.target.dataset.open);
    if (e.key === '/' && !e.target.matches('input, textarea, select') && ui.view === 'board') {
      e.preventDefault();
      $('#search').focus();
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id !== 'composer') return;
    e.preventDefault();
    const input = e.target.msg;
    sendMessage(input.value);
    input.value = '';
    input.focus();
  });

  let searchTimer;
  $('#search').addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      ui.q = e.target.value;
      renderGrid(true);
    }, 120);
  });

  addEventListener('storage', (e) => {
    if (![KEY.items, KEY.threads, KEY.users].includes(e.key)) return;
    const before = totalUnread();
    items = load(KEY.items, []);
    threads = load(KEY.threads, []);
    users = load(KEY.users, []);
    if (e.key === KEY.items) embedMissing().then(() => !modalEl && ui.view === 'board' && renderView(false));
    if (e.key === KEY.threads && ui.view === 'inbox' && $('#messages')) {
      renderMessages(false);
      $$('.thread-row').forEach((row) => {
        const t = threads.find((x) => x.id === row.dataset.thread);
        if (t && t.id !== ui.threadId) row.outerHTML = threadRowHTML(t, 0);
      });
      const known = new Set($$('.thread-row').map((r) => r.dataset.thread));
      if (myThreads().some((t) => !known.has(t.id))) renderInbox();
      renderHeader();
    } else if (!modalEl) {
      renderView(false);
    } else {
      renderHeader();
    }
    const after = totalUnread();
    if (after > before) toast('New private message', 'info');
  });

  addEventListener('hashchange', route);
  addEventListener('resize', () => requestAnimationFrame(renderSeg));
  route();
  renderAIStatus();
  startAI();
})();
