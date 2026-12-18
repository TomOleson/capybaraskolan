(function () {
  /* =========================================================
     GEMENSAMMA HJÄLPFUNKTIONER
     ========================================================= */
  const isF = () => typeof window.isPreschoolClass === 'function'
    ? window.isPreschoolClass()
    : (typeof S !== 'undefined' && S && S.grade === 'f');
  const gSave = () => { if (typeof save === 'function') save(); };
  const gBurst = () => { if (typeof burst === 'function') burst(); };
  const gFanfare = (b = 0) => { if (typeof fanfare === 'function') fanfare(b); };
  const gBeep = ok => { if (typeof beep === 'function') beep(ok); };
  const gRnd = n => Math.floor(Math.random() * n);
  const gShuf = a => (typeof shuf === 'function' ? shuf(a) : a.slice().sort(() => Math.random() - 0.5));
  const addStar = n => {
    if (typeof S === 'undefined' || !(n > 0)) return;
    S.stars = (S.stars || 0) + n;
    if (typeof logBonusStars === 'function') logBonusStars(n);
    gSave();
  };
  const rr = (ctx, x, y, w, h, r) => {
    const k = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + k, y); ctx.lineTo(x + w - k, y); ctx.quadraticCurveTo(x + w, y, x + w, y + k);
    ctx.lineTo(x + w, y + h - k); ctx.quadraticCurveTo(x + w, y + h, x + w - k, y + h);
    ctx.lineTo(x + k, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - k);
    ctx.lineTo(x, y + k); ctx.quadraticCurveTo(x, y, x + k, y); ctx.closePath();
  };

  let sayT = null;
  function stopSpeech() {
    clearTimeout(sayT);
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
  }
  function sayAny(txt, lang = 'sv-SE', force = false, delay = 0) {
    if (!force && typeof S !== 'undefined' && S.mute) return;
    stopSpeech();
    const run = () => {
      try {
        if (!window.speechSynthesis) return;
        const u = new SpeechSynthesisUtterance(String(txt || ''));
        u.lang = lang;
        u.rate = lang === 'fr-FR' ? 0.85 : 0.92;
        u.pitch = 1.08;
        const vs = speechSynthesis.getVoices();
        const pref = lang.slice(0, 2);
        const pick = vs.find(v => v.lang && v.lang.toLowerCase().startsWith(pref) && /enhanced|premium|natural|klara|thomas|amélie|amelie/i.test(v.name))
          || vs.find(v => v.lang && v.lang.toLowerCase().startsWith(pref));
        if (pick) u.voice = pick;
        speechSynthesis.speak(u);
      } catch (e) {}
    };
    if (delay > 0) sayT = setTimeout(run, delay); else run();
  }
  function playTone(freq, dur = 0.28, type = 'triangle', vol = 0.11) {
    if (typeof S !== 'undefined' && S.mute) return;
    const c = typeof getAC === 'function' ? getAC() : null;
    if (!c) return;
    try {
      const t = c.currentTime;
      const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), g2 = c.createGain();
      o.type = type; o2.type = 'sine';
      o.frequency.setValueAtTime(freq, t);
      o2.frequency.setValueAtTime(freq * 2, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      g2.gain.value = 0.25;
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(c.destination);
      o.start(t); o2.start(t); o.stop(t + dur + 0.03); o2.stop(t + dur + 0.03);
    } catch (e) {}
  }
  function playPop() {
    if (typeof S !== 'undefined' && S.mute) return;
    const c = typeof getAC === 'function' ? getAC() : null;
    if (!c) return;
    try {
      const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(360, t);
      o.frequency.exponentialRampToValueAtTime(920, t + 0.06);
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.09);
    } catch (e) {}
  }
  function cvPt(e, cv) {
    const r = cv.getBoundingClientRect();
    return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height];
  }
  function regGame(k, t) {
    if (typeof GAMES !== 'undefined' && !GAMES.some(g => g.k === k)) {
      GAMES.push({ k, t, fn: `go('${k}')` });
    }
    if (typeof CATS !== 'undefined') {
      const pc = CATS.find(c => c.id === 'play');
      if (pc && !pc.keys.includes(k)) pc.keys.push(k);
    }
  }

  regGame('find', '🔍 Var är saken?');
  regGame('balloon', '🎈 Ballongsmäll');
  regGame('band', '🎵 Capys Band');
  regGame('hurdle', '🐎 Blommans Hinderbana');
  regGame('bubbles', '🫧 Tiokompis-bubblor');

  /* =========================================================
     1. 🔍 VAR ÄR SAKEN? (SÖK & FINN – SV / FR / EN)
     ========================================================= */
  const FIND_SCENES = {
    room: {
      lbl: '🏠 Rummet',
      bg: () => `
        <rect width="320" height="250" fill="#fef6e4"/>
        <rect y="182" width="320" height="68" fill="#d4a373"/>
        <rect x="20" y="24" width="76" height="64" rx="5" fill="#bae6fd" stroke="#8b5e34" stroke-width="5"/>
        <line x1="58" y1="24" x2="58" y2="88" stroke="#8b5e34" stroke-width="3"/>
        <line x1="20" y1="56" x2="96" y2="56" stroke="#8b5e34" stroke-width="3"/>
        <rect x="14" y="88" width="88" height="8" rx="3" fill="#a47148"/>
        <rect x="132" y="28" width="60" height="44" rx="4" fill="#fff" stroke="#6f4518" stroke-width="4"/>
        <circle cx="162" cy="50" r="13" fill="#ffd166" opacity=".7"/>
        <rect x="220" y="34" width="84" height="10" rx="3" fill="#9c6644"/>
        <rect x="220" y="74" width="84" height="10" rx="3" fill="#9c6644"/>
        <rect x="26" y="138" width="124" height="50" rx="12" fill="#52796f" stroke="#2f3e46" stroke-width="2.5"/>
        <rect x="18" y="156" width="18" height="32" rx="6" fill="#354f52"/>
        <rect x="142" y="156" width="18" height="32" rx="6" fill="#354f52"/>
        <ellipse cx="164" cy="222" rx="108" ry="20" fill="#e07a5f" opacity=".78"/>
        <rect x="196" y="154" width="86" height="10" rx="4" fill="#bc6c25"/>
        <rect x="206" y="164" width="8" height="38" fill="#603808"/>
        <rect x="264" y="164" width="8" height="38" fill="#603808"/>
        <polygon points="282,198 308,198 303,164 287,164" fill="#e07a5f"/>
        <circle cx="295" cy="148" r="16" fill="#2a9d8f"/>
      `,
      items: [
        { id: 'ball', x: 162, y: 205, em: '⚽', sv: 'bollen', fr: 'le ballon', en: 'the ball' },
        { id: 'cat', x: 256, y: 27, em: '🐱', sv: 'katten', fr: 'le chat', en: 'the cat' },
        { id: 'book', x: 222, y: 146, em: '📕', sv: 'boken', fr: 'le livre', en: 'the book' },
        { id: 'apple', x: 294, y: 194, em: '🍎', sv: 'äpplet', fr: 'la pomme', en: 'the apple' },
        { id: 'key', x: 112, y: 58, em: '🔑', sv: 'nyckeln', fr: 'la clé', en: 'the key' },
        { id: 'sock', x: 74, y: 224, em: '🧦', sv: 'strumpan', fr: 'la chaussette', en: 'the sock' },
        { id: 'clock', x: 46, y: 80, em: '⏰', sv: 'klockan', fr: 'le réveil', en: 'the clock' }
      ]
    },
    forest: {
      lbl: '🌲 Gläntan',
      bg: () => `
        <rect width="320" height="250" fill="#bae6fd"/>
        <circle cx="272" cy="40" r="24" fill="#fde047"/>
        <ellipse cx="90" cy="42" rx="34" ry="15" fill="#fff" opacity=".88"/>
        <ellipse cx="112" cy="36" rx="22" ry="14" fill="#fff" opacity=".88"/>
        <ellipse cx="95" cy="192" rx="145" ry="62" fill="#86efac"/>
        <ellipse cx="255" cy="200" rx="135" ry="66" fill="#4ade80"/>
        <rect x="0" y="198" width="320" height="52" fill="#22c55e"/>
        <rect x="46" y="88" width="22" height="106" rx="6" fill="#7f5539"/>
        <circle cx="57" cy="78" r="38" fill="#15803d"/>
        <circle cx="38" cy="88" r="26" fill="#16a34a"/>
        <circle cx="78" cy="86" r="26" fill="#16a34a"/>
        <rect x="242" y="102" width="20" height="98" rx="6" fill="#7f5539"/>
        <polygon points="252,32 212,126 292,126" fill="#166534"/>
        <polygon points="252,64 206,152 298,152" fill="#15803d"/>
        <ellipse cx="164" cy="190" rx="26" ry="12" fill="#9c6644"/>
        <rect x="142" y="190" width="44" height="20" rx="4" fill="#7f5539"/>
        <ellipse cx="98" cy="222" rx="30" ry="18" fill="#16a34a"/>
        <ellipse cx="222" cy="228" rx="22" ry="13" fill="#94a3b8"/>
      `,
      items: [
        { id: 'mush', x: 118, y: 218, em: '🍄', sv: 'svampen', fr: 'le champignon', en: 'the mushroom' },
        { id: 'bird', x: 64, y: 66, em: '🐦', sv: 'fågeln', fr: "l'oiseau", en: 'the bird' },
        { id: 'snail', x: 222, y: 217, em: '🐌', sv: 'snigeln', fr: "l'escargot", en: 'the snail' },
        { id: 'berry', x: 84, y: 226, em: '🍓', sv: 'jordgubben', fr: 'la fraise', en: 'the strawberry' },
        { id: 'bfly', x: 194, y: 88, em: '🦋', sv: 'fjärilen', fr: 'le papillon', en: 'the butterfly' },
        { id: 'acorn', x: 164, y: 192, em: '🌰', sv: 'ekollonet', fr: 'le gland', en: 'the acorn' },
        { id: 'star', x: 252, y: 40, em: '⭐', sv: 'stjärnan', fr: "l'étoile", en: 'the star' }
      ]
    },
    kitchen: {
      lbl: '🍳 Köket',
      bg: () => `
        <rect width="320" height="250" fill="#ecfdf5"/>
        <rect y="182" width="320" height="68" fill="#fde68a"/>
        <rect x="14" y="42" width="66" height="148" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="3"/>
        <line x1="14" y1="98" x2="80" y2="98" stroke="#64748b" stroke-width="2.5"/>
        <rect x="66" y="64" width="5" height="20" rx="2" fill="#475569"/>
        <rect x="66" y="114" width="5" height="28" rx="2" fill="#475569"/>
        <rect x="92" y="128" width="212" height="58" fill="#a8dadc" stroke="#457b9d" stroke-width="2.5"/>
        <rect x="88" y="120" width="220" height="10" rx="3" fill="#b08968"/>
        <rect x="128" y="34" width="110" height="44" rx="5" fill="#bae6fd" stroke="#7f5539" stroke-width="4"/>
        <rect x="164" y="210" width="116" height="10" rx="3" fill="#bc6c25"/>
        <rect x="174" y="220" width="8" height="28" fill="#603808"/>
        <rect x="262" y="220" width="8" height="28" fill="#603808"/>
        <rect x="256" y="54" width="50" height="8" rx="2" fill="#9c6644"/>
      `,
      items: [
        { id: 'cheese', x: 42, y: 128, em: '🧀', sv: 'osten', fr: 'le fromage', en: 'the cheese' },
        { id: 'spoon', x: 142, y: 115, em: '🥄', sv: 'skeden', fr: 'la cuillère', en: 'the spoon' },
        { id: 'cup', x: 278, y: 46, em: '☕', sv: 'koppen', fr: 'la tasse', en: 'the cup' },
        { id: 'bread', x: 218, y: 202, em: '🥐', sv: 'croissanten', fr: 'le croissant', en: 'the croissant' },
        { id: 'lemon', x: 184, y: 115, em: '🍋', sv: 'citronen', fr: 'le citron', en: 'the lemon' },
        { id: 'carrot', x: 112, y: 218, em: '🥕', sv: 'moroten', fr: 'la carotte', en: 'the carrot' },
        { id: 'milk', x: 264, y: 112, em: '🥛', sv: 'mjölken', fr: 'le lait', en: 'the milk' }
      ]
    }
  };

  let fd = { scene: 'room', lang: 'sv', order: [], idx: 0, found: [], hint: false, over: false, msg: '', starsWon: 0 };

  function resetFind() {
    const sc = FIND_SCENES[fd.scene] || FIND_SCENES.room;
    fd.order = gShuf(sc.items.map(i => i.id));
    fd.idx = 0; fd.found = []; fd.hint = false; fd.over = false; fd.msg = '';
  }
  function findTarget() {
    const sc = FIND_SCENES[fd.scene] || FIND_SCENES.room;
    const tid = fd.order[fd.idx];
    return sc.items.find(i => i.id === tid) || null;
  }
  function speakFindTarget(force = false) {
    const t = findTarget();
    if (!t) return;
    if (fd.lang === 'fr') sayAny(t.fr, 'fr-FR', force);
    else if (fd.lang === 'en') sayAny(t.en, 'en-US', force);
    else sayAny(`Hitta ${t.sv}!`, 'sv-SE', force);
  }
  window.nsFindScene = sc => { fd.scene = sc; resetFind(); if (typeof render === 'function') render(); speakFindTarget(false); };
  window.nsFindLang = l => { fd.lang = l; fd.hint = false; if (typeof render === 'function') render(); speakFindTarget(true); };
  window.nsFindSay = () => speakFindTarget(true);
  window.nsFindHint = () => { fd.hint = true; if (typeof render === 'function') render(); };
  window.nsFindRestart = () => { resetFind(); if (typeof render === 'function') render(); speakFindTarget(false); };
  window.nsFindPick = id => {
    if (fd.over) return;
    const t = findTarget();
    if (!t) return;
    const sc = FIND_SCENES[fd.scene];
    const picked = sc.items.find(i => i.id === id);
    if (id === t.id) {
      gBeep(1);
      fd.found.push(id);
      fd.hint = false;
      fd.idx++;
      fd.msg = `✅ Bra! Du hittade ${t[fd.lang]}${fd.lang !== 'sv' ? ` (${t.sv})` : ''}!`;
      if (fd.idx >= fd.order.length) {
        fd.over = true;
        S.findHi = (S.findHi || 0) + 1;
        addStar(1);
        gBurst(); gFanfare(1);
        fd.msg = `🎉 Du hittade alla 7 sakerna! +1 ⭐`;
      } else {
        setTimeout(() => { if (typeof view !== 'undefined' && view === 'find' && !fd.over) speakFindTarget(false); }, 700);
      }
    } else if (picked) {
      gBeep(0);
      fd.msg = `🙈 Det var ${picked.sv} – leta vidare!`;
    }
    if (typeof render === 'function') render();
  };

  CUSTOM_VIEWS['find'] = {
    render() {
      if (!fd.order.length) resetFind();
      const sc = FIND_SCENES[fd.scene] || FIND_SCENES.room;
      const t = findTarget();
      const showEm = isF() || fd.hint || fd.lang === 'sv';
      const svgItems = sc.items.map(it => {
        const done = fd.found.includes(it.id);
        const hRing = fd.hint && t && t.id === it.id && !done
          ? `<circle cx="${it.x}" cy="${it.y}" r="24" fill="rgba(255,209,102,.32)" stroke="#f59e0b" stroke-width="3.5" stroke-dasharray="6 4"/>` : '';
        return `<g style="cursor:pointer" onclick="nsFindPick('${it.id}')">
          ${hRing}
          <circle cx="${it.x}" cy="${it.y}" r="23" fill="transparent"/>
          <text x="${it.x}" y="${it.y + 8}" text-anchor="middle" font-size="25" opacity="${done ? '.32' : '1'}" style="pointer-events:none">${it.em}</text>
          ${done ? `<text x="${it.x + 12}" y="${it.y - 6}" text-anchor="middle" font-size="14" style="pointer-events:none">✅</text>` : ''}
        </g>`;
      }).join('');

      return `<div class="nav"><button onclick="home()">← Tillbaka</button></div>
      <div class="card" style="text-align:center">
        <h2 style="margin:2px 0">🔍 Var är saken?</h2>
        <div class="sc-bar">
          ${Object.entries(FIND_SCENES).map(([k, v]) => `<button class="sc-pill ${fd.scene === k ? 'on' : ''}" onclick="nsFindScene('${k}')">${v.lbl}</button>`).join('')}
        </div>
        <div class="row" style="margin:4px 0 8px">
          ${[['sv', '🇸🇪 Svenska'], ['fr', '🇫🇷 Franska'], ['en', '🇬🇧 Engelska']].map(([l, n]) =>
            `<button style="padding:6px;min-height:36px;font-size:14px;font-weight:600;${fd.lang === l ? 'background:var(--acc);color:#fff' : 'background:var(--soft)'}" onclick="nsFindLang('${l}')">${n}</button>`
          ).join('')}
        </div>
        ${!fd.over && t ? `
          <div style="background:var(--sun);color:#4a3600;border-radius:16px;padding:8px 12px;margin-bottom:8px;font-weight:600;font-size:19px">
            Hitta: ${showEm ? t.em + ' ' : ''}${esc(t[fd.lang])} <span class="small">(${fd.found.length}/7)</span>
          </div>
          <div class="row" style="margin-bottom:8px">
            <button style="background:var(--soft);padding:6px;min-height:36px;font-size:14px;font-weight:600" onclick="nsFindSay()">🔊 Lyssna</button>
            <button style="background:var(--soft);padding:6px;min-height:36px;font-size:14px;font-weight:600" onclick="nsFindHint()">💡 Ledtråd</button>
          </div>` : ''}
        <div class="sketch" style="padding:4px;max-width:330px;overflow:hidden">
          <svg viewBox="0 0 320 250" width="316" height="247" style="display:block;width:100%;height:auto;border-radius:16px">
            ${sc.bg()}${svgItems}
          </svg>
        </div>
        ${fd.msg ? `<p style="font-weight:600;margin:8px 0 4px;font-size:17px">${esc(fd.msg)}</p>` : ''}
        ${fd.over ? `<button class="big" style="width:100%;margin-top:6px" onclick="nsFindRestart()">Leta igen! 🔄</button>` : `<p class="small" style="margin:4px 0 0">Klurade rum: 🏆 ${typeof S !== 'undefined' ? (S.findHi || 0) : 0}</p>`}
      </div>`;
    },
    init() {
      CLEANUPS.push(() => { stopSpeech(); });
    }
  };

  /* =========================================================
     2. 🎈 BALLONGSMÄLL MED LJUD (SPRÅKLJUD / FR / EN)
     ========================================================= */
  const BAL_SOUNDS = [
    { l: 'S', em: '☀️', w: 'Sol' }, { l: 'F', em: '🐟', w: 'Fisk' },
    { l: 'K', em: '🐱', w: 'Katt' }, { l: 'B', em: '🍌', w: 'Banan' },
    { l: 'M', em: '🌙', w: 'Måne' }, { l: 'O', em: '🐍', w: 'Orm' },
    { l: 'A', em: '🍊', w: 'Apelsin' }, { l: 'H', em: '🏠', w: 'Hus' },
    { l: 'G', em: '🐸', w: 'Groda' }, { l: 'T', em: '🌲', w: 'Träd' },
    { l: 'Ä', em: '🍎', w: 'Äpple' }, { l: 'L', em: '🦁', w: 'Lejon' },
    { l: 'R', em: '🦊', w: 'Räv' }, { l: 'D', em: '🐬', w: 'Delfin' }
  ];
  const BAL_THINGS = [
    { em: '🐱', fr: 'un chat', en: 'cat', sv: 'katt' },
    { em: '🐶', fr: 'un chien', en: 'dog', sv: 'hund' },
    { em: '🐟', fr: 'un poisson', en: 'fish', sv: 'fisk' },
    { em: '🐴', fr: 'un cheval', en: 'horse', sv: 'häst' },
    { em: '🐦', fr: 'un oiseau', en: 'bird', sv: 'fågel' },
    { em: '🍎', fr: 'une pomme', en: 'apple', sv: 'äpple' },
    { em: '🍌', fr: 'une banane', en: 'banana', sv: 'banan' },
    { em: '🍓', fr: 'une fraise', en: 'strawberry', sv: 'jordgubbe' },
    { em: '☀️', fr: 'le soleil', en: 'sun', sv: 'sol' },
    { em: '🌸', fr: 'une fleur', en: 'flower', sv: 'blomma' },
    { em: '🏠', fr: 'une maison', en: 'house', sv: 'hus' },
    { em: '🚗', fr: 'une voiture', en: 'car', sv: 'bil' }
  ];
  const BAL_COLORS = [
    { hex: '#ef4444', fr: 'rouge', en: 'red', sv: 'röd' },
    { hex: '#3b82f6', fr: 'bleu', en: 'blue', sv: 'blå' },
    { hex: '#facc15', fr: 'jaune', en: 'yellow', sv: 'gul' },
    { hex: '#22c55e', fr: 'vert', en: 'green', sv: 'grön' }
  ];
  const BAL_PALETTE = ['#fb7185', '#60a5fa', '#fbbf24', '#34d399', '#a78bfa', '#fb923c'];

  let bl = { mode: 'sound', running: false, started: false, over: false, score: 0, lives: 3, starsWon: 0, balloons: [], parts: [], target: null, waitT: 0, raf: 0, lastT: 0, endMsg: '', cueTxt: '' };

  function speakBalCue(force = false) {
    if (!bl.target) return;
    if (bl.mode === 'sound') sayAny(`Vilken bild börjar på ${bl.target.l}?`, 'sv-SE', force);
    else if (bl.mode === 'fr') sayAny(bl.target.fr, 'fr-FR', force);
    else sayAny(bl.target.en, 'en-US', force);
  }
  function updateBalDom() {
    const sc = $('#ns-bal-sc'), cue = $('#ns-bal-cue');
    if (sc) sc.textContent = `Poäng: ${bl.score}  •  ${'❤️'.repeat(Math.max(0, bl.lives))}`;
    if (cue && bl.target) cue.textContent = bl.cueTxt;
  }
  function spawnBalWave() {
    let pool;
    if (bl.mode === 'sound') {
      pool = isF() ? BAL_SOUNDS.slice(0, 10) : BAL_SOUNDS;
    } else if (Math.random() < 0.32) {
      pool = BAL_COLORS;
    } else {
      pool = isF() ? BAL_THINGS.slice(0, 8) : BAL_THINGS;
    }
    const pick = gShuf(pool).slice(0, 4);
    bl.target = pick[0];
    bl.cueTxt = bl.mode === 'sound'
      ? `Börjar på: ${bl.target.l}`
      : (bl.mode === 'fr' ? `🇫🇷 ${bl.target.fr}` : `🇬🇧 ${bl.target.en}`);
    const xs = gShuf([46, 122, 198, 274]);
    const spdBase = isF() ? 26 : 36;
    bl.balloons = gShuf(pick).map((it, i) => ({
      it, x: xs[i], baseX: xs[i], y: 365 + i * 24, r: 29,
      vy: spdBase + Math.min(24, bl.score * 0.25) + gRnd(8),
      ph: Math.random() * 6.28,
      fill: it.hex || BAL_PALETTE[(i + gRnd(BAL_PALETTE.length)) % BAL_PALETTE.length],
      ok: it === bl.target, popped: false, badT: 0
    }));
    updateBalDom();
    speakBalCue(false);
  }
  function addBalParts(x, y, col) {
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2, s = 50 + Math.random() * 110;
      bl.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 3 + Math.random() * 3, col, life: 1 });
    }
  }
  function finishBalloon() {
    bl.running = false; bl.over = true; cancelAnimationFrame(bl.raf);
    const prev = S.balloonHi || 0;
    const isNew = bl.score > prev;
    if (isNew) S.balloonHi = bl.score;
    bl.endMsg = (isNew && bl.score > 0 ? '🏆 Nytt rekord! ' : 'Bra smällt! ') + `Du fick ${bl.score} poäng${bl.starsWon ? ` och ${bl.starsWon} ⭐` : ''}!`;
    gSave();
    if (bl.score >= 50) { gBurst(); gFanfare(1); }
    if (typeof render === 'function') render();
  }
  function balLoop(ts) {
    if (!bl.running) return;
    const cv = $('#ns-bal-cv');
    if (!cv) { bl.running = false; return; }
    const dt = bl.lastT ? Math.min(0.05, (ts - bl.lastT) / 1000) : 0.016;
    bl.lastT = ts;

    if (bl.started) {
      if (bl.waitT > 0) {
        bl.waitT -= dt;
        if (bl.waitT <= 0) spawnBalWave();
      } else {
        let targetEscaped = false;
        bl.balloons.forEach(b => {
          if (b.popped) return;
          b.y -= b.vy * dt;
          b.ph += dt * 2.2;
          b.x = b.baseX + Math.sin(b.ph) * 9;
          if (b.badT > 0) b.badT -= dt;
          if (b.ok && b.y < -38) targetEscaped = true;
        });
        if (targetEscaped) {
          bl.lives--; gBeep(0);
          if (bl.lives <= 0) { finishBalloon(); return; }
          updateBalDom(); spawnBalWave();
        }
      }
    }

    const ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#7dd3fc'); grad.addColorStop(1, '#e0f2fe');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.78)';
    [[70, 58, 22], [96, 52, 26], [235, 92, 20], [260, 86, 25]].forEach(([cx, cy, cr]) => {
      ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill();
    });

    bl.balloons.forEach(b => {
      if (b.popped) return;
      ctx.save();
      ctx.translate(b.x + (b.badT > 0 ? Math.sin(b.badT * 45) * 5 : 0), b.y);
      ctx.strokeStyle = 'rgba(71,85,105,.55)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, b.r + 4); ctx.quadraticCurveTo(6, b.r + 22, -4, b.r + 42); ctx.stroke();
      ctx.fillStyle = b.fill; ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, 0, b.r - 2, b.r + 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.beginPath(); ctx.ellipse(-9, -12, 6, 10, -0.35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = b.fill;
      ctx.beginPath(); ctx.moveTo(-4, b.r + 2); ctx.lineTo(4, b.r + 2); ctx.lineTo(0, b.r + 8); ctx.closePath(); ctx.fill();
      if (b.it.em) {
        ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(b.it.em, 0, 1);
      }
      ctx.restore();
    });

    for (let i = bl.parts.length - 1; i >= 0; i--) {
      const p = bl.parts[i];
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 220 * dt; p.life -= dt * 2;
      if (p.life <= 0) { bl.parts.splice(i, 1); continue; }
      ctx.save(); ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    bl.raf = requestAnimationFrame(balLoop);
  }
  function resetBal() {
    cancelAnimationFrame(bl.raf);
    bl.running = true; bl.started = false; bl.over = false;
    bl.score = 0; bl.lives = 3; bl.starsWon = 0; bl.balloons = []; bl.parts = []; bl.waitT = 0; bl.lastT = 0; bl.endMsg = ''; bl.target = null;
  }
  window.nsBalMode = m => { bl.mode = m; resetBal(); if (typeof render === 'function') render(); };
  window.nsBalStart = () => {
    resetBal(); bl.started = true;
    if (typeof render === 'function') render();
    spawnBalWave();
  };
  window.nsBalReplay = () => speakBalCue(true);

  CUSTOM_VIEWS['balloon'] = {
    render() {
      if (!bl.running && !bl.over) resetBal();
      return `<div class="nav"><button onclick="home()">← Tillbaka</button></div>
      <div class="card" style="text-align:center">
        <h2 style="margin:2px 0">🎈 Ballongsmäll</h2>
        <div class="row" style="margin:6px 0">
          ${[['sound', '🗣️ Ljud'], ['fr', '🇫🇷 Franska'], ['en', '🇬🇧 Engelska']].map(([m, n]) =>
            `<button style="padding:6px;min-height:38px;font-size:14px;font-weight:600;${bl.mode === m ? 'background:var(--acc);color:#fff' : 'background:var(--soft)'}" onclick="nsBalMode('${m}')">${n}</button>`
          ).join('')}
        </div>
        ${bl.started && !bl.over ? `
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin:4px 0 8px">
            <span id="ns-bal-cue" style="background:var(--sun);color:#4a3600;font-weight:600;padding:5px 12px;border-radius:14px;font-size:18px">${esc(bl.cueTxt)}</span>
            <button style="background:var(--soft);padding:6px 10px;min-height:36px;font-size:14px" onclick="nsBalReplay()">🔊</button>
          </div>
          <div id="ns-bal-sc" class="small" style="font-weight:600;margin-bottom:6px">Poäng: ${bl.score}  •  ${'❤️'.repeat(Math.max(0, bl.lives))}</div>
        ` : ''}
        <div style="display:inline-block;border:4px solid var(--acc);border-radius:18px;overflow:hidden">
          <canvas id="ns-bal-cv" width="320" height="330" style="display:block;max-width:100%;height:auto;touch-action:none"></canvas>
        </div>
        ${bl.over
          ? `<p style="font-weight:600;font-size:18px;margin:8px 0">${esc(bl.endMsg)}</p><button class="big" style="width:100%" onclick="nsBalStart()">Spela igen! 🔄</button>`
          : (!bl.started
            ? `<button class="big" style="width:100%;margin-top:8px" onclick="nsBalStart()">🎈 Starta!</button><p class="small" style="margin:6px 0 0">Rekord: 🏆 ${typeof S !== 'undefined' ? (S.balloonHi || 0) : 0} p</p>`
            : `<p class="small" style="margin:6px 0 0">Smäll rätt ballong innan den flyger bort!</p>`)}
      </div>`;
    },
    init() {
      const cv = $('#ns-bal-cv'); if (!cv) return;
      const onTap = e => {
        if (!bl.running || !bl.started || bl.waitT > 0) return;
        e.preventDefault();
        const [x, y] = cvPt(e, cv);
        for (let i = bl.balloons.length - 1; i >= 0; i--) {
          const b = bl.balloons[i];
          if (b.popped) continue;
          if (Math.hypot(x - b.x, y - b.y) <= b.r + 14) {
            b.popped = true;
            if (b.ok) {
              playPop(); addBalParts(b.x, b.y, b.fill);
              bl.score += 10;
              if ((bl.score === 40 && bl.starsWon < 1) || (bl.score === 80 && bl.starsWon < 2)) {
                bl.starsWon++; addStar(1); gBurst();
              }
              bl.waitT = 0.72;
              bl.balloons.forEach(o => { if (!o.popped) { addBalParts(o.x, o.y, o.fill); o.popped = true; } });
              updateBalDom();
            } else {
              gBeep(0); addBalParts(b.x, b.y, '#94a3b8');
              bl.lives--; updateBalDom();
              if (bl.lives <= 0) finishBalloon();
            }
            return;
          }
        }
      };
      cv.addEventListener('pointerdown', onTap);
      cancelAnimationFrame(bl.raf);
      if (bl.running) { bl.lastT = 0; bl.raf = requestAnimationFrame(balLoop); }
      CLEANUPS.push(() => { bl.running = false; bl.over = false; cancelAnimationFrame(bl.raf); stopSpeech(); });
    }
  };

  /* =========================================================
     3. 🎵 CAPYS BAND (SIMON SAYS + FRITT PIANO)
     ========================================================= */
  const BAND_PADS = [
    { name: 'Capy', em: '🦫', freq: 261.63, col: '#2f8f83', lit: '#5eead4' },
    { name: 'Paquito', em: '🐶', freq: 329.63, col: '#db2777', lit: '#f9a8d4' },
    { name: 'Blomman', em: '🐴', freq: 392.00, col: '#d97706', lit: '#fde047' },
    { name: 'Sally & Betty', em: '🐹', freq: 523.25, col: '#4f46e5', lit: '#a5b4fc' }
  ];
  let bd = { mode: 'game', seq: [], pos: 0, round: 0, busy: false, started: false, over: false, starsWon: 0, status: 'Tryck Starta!', tone: 'triangle', timers: [] };

  function clearBandTimers() { bd.timers.forEach(t => clearTimeout(t)); bd.timers = []; }
  function bandLater(fn, ms) { const t = setTimeout(fn, ms); bd.timers.push(t); return t; }
  function setBandStatus(txt) {
    bd.status = txt;
    const el = $('#ns-band-st');
    if (el) el.textContent = txt;
  }
  function flashPad(idx, ms = 360) {
    const p = BAND_PADS[idx];
    if (!p) return;
    playTone(p.freq, ms / 1000 + 0.12, bd.tone, 0.13);
    const el = $(`#ns-bp-${idx}`);
    if (!el) return;
    el.style.background = p.lit;
    el.style.transform = 'scale(1.06)';
    el.style.boxShadow = `0 0 22px ${p.lit}`;
    bandLater(() => {
      const cur = $(`#ns-bp-${idx}`);
      if (cur) { cur.style.background = p.col; cur.style.transform = ''; cur.style.boxShadow = '0 5px 0 rgba(0,0,0,.22)'; }
    }, ms);
  }
  function playBandSeq() {
    clearBandTimers();
    bd.busy = true; bd.pos = 0;
    setBandStatus(`👀 Lyssna noga... (${bd.seq.length} toner)`);
    const step = isF() ? 660 : 500;
    bd.seq.forEach((idx, i) => {
      bandLater(() => flashPad(idx, Math.round(step * 0.62)), 380 + i * step);
    });
    bandLater(() => {
      bd.busy = false;
      setBandStatus(`👆 Din tur! (0/${bd.seq.length})`);
    }, 380 + bd.seq.length * step);
  }
  window.nsBandMode = m => {
    clearBandTimers(); bd.mode = m; bd.started = false; bd.over = false; bd.busy = false;
    bd.status = m === 'piano' ? 'Tryck på djuren och spela!' : 'Tryck Starta!';
    if (typeof render === 'function') render();
  };
  window.nsBandTone = t => { bd.tone = t; if (typeof render === 'function') render(); };
  window.nsBandStart = () => {
    clearBandTimers();
    bd.mode = 'game'; bd.started = true; bd.over = false; bd.round = 0; bd.starsWon = 0;
    bd.seq = [gRnd(4)];
    if (typeof render === 'function') render();
    playBandSeq();
  };
  window.nsBandPad = idx => {
    if (bd.mode === 'piano') { flashPad(idx, 260); return; }
    if (!bd.started || bd.busy || bd.over) return;
    flashPad(idx, 260);
    if (idx === bd.seq[bd.pos]) {
      bd.pos++;
      if (bd.pos >= bd.seq.length) {
        bd.busy = true;
        bd.round = bd.seq.length;
        if (bd.round > (S.bandHi || 0)) { S.bandHi = bd.round; gSave(); }
        if ((bd.round === 3 && bd.starsWon < 1) || (bd.round === 6 && bd.starsWon < 2)) {
          bd.starsWon++; addStar(1); gBurst();
        }
        setBandStatus(`✅ Snyggt! ${bd.round} i rad!`);
        bd.seq.push(gRnd(4));
        bandLater(() => playBandSeq(), 900);
      } else {
        setBandStatus(`👆 Din tur! (${bd.pos}/${bd.seq.length})`);
      }
    } else {
      bd.over = true; bd.busy = true; clearBandTimers();
      gBeep(0);
      if (bd.round > (S.bandHi || 0)) S.bandHi = bd.round;
      gSave();
      setBandStatus(`Aj då! Du klarade ${bd.round} i rad!`);
      if (typeof render === 'function') render();
    }
  };

  CUSTOM_VIEWS['band'] = {
    render() {
      const pads = BAND_PADS.map((p, i) => `
        <button id="ns-bp-${i}" type="button" onpointerdown="event.preventDefault();nsBandPad(${i})"
          style="background:${p.col};color:#fff;border-radius:24px;min-height:112px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:0 5px 0 rgba(0,0,0,.22);transition:transform .12s,background .12s,box-shadow .12s;touch-action:manipulation">
          <span style="font-size:40px;line-height:1">${p.em}</span>
          <span style="font-size:15px;font-weight:700">${p.name}</span>
        </button>`).join('');

      return `<div class="nav"><button onclick="home()">← Tillbaka</button></div>
      <div class="card" style="text-align:center">
        <h2 style="margin:2px 0">🎵 Capys Band</h2>
        <div class="row" style="margin:6px 0">
          <button style="padding:7px;min-height:38px;font-size:14px;font-weight:600;${bd.mode === 'game' ? 'background:var(--acc);color:#fff' : 'background:var(--soft)'}" onclick="nsBandMode('game')">🏆 Härma melodin</button>
          <button style="padding:7px;min-height:38px;font-size:14px;font-weight:600;${bd.mode === 'piano' ? 'background:var(--acc);color:#fff' : 'background:var(--soft)'}" onclick="nsBandMode('piano')">🎹 Spela fritt</button>
        </div>
        ${bd.mode === 'piano' ? `<div class="row" style="margin-bottom:8px">
          <button style="padding:5px;min-height:34px;font-size:13px;font-weight:600;${bd.tone === 'triangle' ? 'background:var(--pink);color:#fff' : 'background:var(--soft)'}" onclick="nsBandTone('triangle')">🎶 Marimba</button>
          <button style="padding:5px;min-height:34px;font-size:13px;font-weight:600;${bd.tone === 'sine' ? 'background:var(--pink);color:#fff' : 'background:var(--soft)'}" onclick="nsBandTone('sine')">🔔 Klocka</button>
        </div>` : ''}
        <div id="ns-band-st" style="background:var(--soft);border-radius:14px;padding:8px 10px;font-weight:600;margin-bottom:10px;font-size:17px">${esc(bd.status)}</div>
        <div class="grid" style="gap:12px">${pads}</div>
        ${bd.mode === 'game' ? `
          ${bd.over
            ? `<p style="font-weight:600;margin:10px 0 6px">🏆 Rekord: ${typeof S !== 'undefined' ? (S.bandHi || 0) : 0} i rad${bd.starsWon ? ` • +${bd.starsWon} ⭐` : ''}</p><button class="big" style="width:100%" onclick="nsBandStart()">Spela igen! 🔄</button>`
            : (!bd.started ? `<button class="big" style="width:100%;margin-top:12px" onclick="nsBandStart()">🎵 Starta spelet!</button><p class="small" style="margin:6px 0 0">Rekord: 🏆 ${typeof S !== 'undefined' ? (S.bandHi || 0) : 0} i rad</p>` : `<p class="small" style="margin:10px 0 0">Härma i samma ordning!</p>`)}
        ` : `<p class="small" style="margin:10px 0 0">Tryck hur du vill och skapa din egen låt! 🎶</p>`}
      </div>`;
    },
    init() {
      CLEANUPS.push(() => { clearBandTimers(); bd.busy = false; });
    }
  };

  /* =========================================================
     4. 🐎 BLOMMANS HINDERBANA (ENDLESS RUNNER)
     ========================================================= */
  const HR_GROUND = 274, HR_X = 68;
  let hr = { running: false, started: false, over: false, isNewRecord: false, mode: 'classic', speed: 'slow', score: 0, lives: 3, starsWon: 0, dist: 0, y: HR_GROUND - 22, vy: 0, jumps: 0, obs: [], items: [], sparks: [], spawnT: 0.7, ansT: 1.8, raf: 0, lastT: 0, mathQ: null, endMsg: '' };

  function getHurHi(m) {
    if (typeof S === 'undefined') return 0;
    return m === 'math' ? (S.hurdleHiMath || 0) : (S.hurdleHi || 0);
  }
  function setHurHi(m, v) {
    if (typeof S === 'undefined') return;
    if (m === 'math') S.hurdleHiMath = v; else S.hurdleHi = v;
  }
  function newHurMath() {
    let a, b, ans, q;
    if (isF()) {
      a = 1 + gRnd(5); b = 1 + gRnd(5);
      if (gRnd(2) === 0) { ans = a + b; q = `${a} + ${b} = ?`; }
      else { if (a < b) [a, b] = [b, a]; ans = a - b; q = `${a} − ${b} = ?`; }
    } else {
      const k = gRnd(3);
      if (k === 0) { a = 2 + gRnd(9); b = 2 + gRnd(9); ans = a + b; q = `${a} + ${b} = ?`; }
      else if (k === 1) { a = 4 + gRnd(11); b = 1 + gRnd(a - 1); ans = a - b; q = `${a} − ${b} = ?`; }
      else { a = 2 + gRnd(4); b = 2 + gRnd(5); ans = a * b; q = `${a} · ${b} = ?`; }
    }
    let wrong = ans + (gRnd(2) ? 1 : -1) * (1 + gRnd(3));
    if (wrong < 0 || wrong === ans) wrong = ans + 2;
    hr.mathQ = { q, a: ans, wrong };
    const qe = $('#ns-hur-q'); if (qe) qe.textContent = q;
  }
  function resetHur() {
    cancelAnimationFrame(hr.raf);
    hr.running = true; hr.started = false; hr.over = false; hr.isNewRecord = false;
    hr.score = 0; hr.lives = 3; hr.starsWon = 0; hr.dist = 0;
    hr.y = HR_GROUND - 22; hr.vy = 0; hr.jumps = 0;
    hr.obs = []; hr.items = []; hr.sparks = [];
    hr.spawnT = 0.8; hr.ansT = 1.6; hr.lastT = 0; hr.endMsg = '';
    if (hr.mode === 'math') newHurMath();
  }
  function drawHurBg(ctx, W, H, sc, scrollDist) {
    const sky = ctx.createLinearGradient(0, 0, 0, HR_GROUND);
    if (sc === 'space') { sky.addColorStop(0, '#0f172a'); sky.addColorStop(1, '#312e81'); }
    else if (sc === 'beach') { sky.addColorStop(0, '#38bdf8'); sky.addColorStop(1, '#fef9c3'); }
    else if (sc === 'winter') { sky.addColorStop(0, '#bae6fd'); sky.addColorStop(1, '#f8fafc'); }
    else { sky.addColorStop(0, '#7dd3fc'); sky.addColorStop(1, '#dcfce7'); }
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, HR_GROUND);

    if (sc === 'space') {
      [[34, 42, 2], [96, 68, 1.5], [160, 32, 2.2], [230, 62, 1.8], [284, 44, 2.1], [62, 118, 1.4]].forEach(([sx, sy, sr]) => {
        ctx.fillStyle = 'rgba(254,240,138,.85)';
        ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
      });
    } else {
      ctx.fillStyle = 'rgba(255,255,255,.78)';
      ctx.beginPath(); ctx.arc(62, 54, 15, 0, Math.PI * 2); ctx.arc(80, 48, 19, 0, Math.PI * 2); ctx.arc(98, 54, 14, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = sc === 'space' ? '#272363' : (sc === 'beach' ? '#06b6d4' : (sc === 'winter' ? '#dbeafe' : '#86efac'));
    for (let i = 0; i < 4; i++) {
      const hx = 360 - ((scrollDist * 0.3 + i * 115) % 450);
      ctx.beginPath(); ctx.arc(hx, HR_GROUND + 16, 54, Math.PI, 0); ctx.fill();
    }
    ctx.fillStyle = sc === 'space' ? '#4338ca' : (sc === 'beach' ? '#fde047' : (sc === 'winter' ? '#fff' : '#4ade80'));
    ctx.fillRect(0, HR_GROUND, W, H - HR_GROUND);
    ctx.fillStyle = sc === 'space' ? '#312e81' : (sc === 'beach' ? '#facc15' : (sc === 'winter' ? '#cbd5e1' : '#22c55e'));
    ctx.fillRect(0, HR_GROUND, W, 6);
  }
  function drawBlomman(ctx, x, y, airborne, dist) {
    ctx.save(); ctx.translate(x, y);
    const legA = airborne ? 0.55 : Math.sin(dist * 0.16) * 0.55;
    ctx.fillStyle = '#4a2511';
    ctx.beginPath(); ctx.ellipse(-20, -2 + Math.sin(dist * 0.2) * 3, 9, 4.5, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5c2d14'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    [[-10, legA], [8, -legA]].forEach(([lx, a]) => {
      ctx.beginPath(); ctx.moveTo(lx, 6); ctx.lineTo(lx + Math.sin(a) * 10, 21); ctx.stroke();
    });
    ctx.fillStyle = '#a85d32'; ctx.strokeStyle = '#4a2511'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(0, 0, 17, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef6f9a'; rr(ctx, -8, -10, 16, 11, 4); ctx.fill();
    ctx.fillStyle = '#a85d32';
    ctx.beginPath(); ctx.ellipse(13, -10, 7.5, 11, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(20, -17, 10, 7.5, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#eab686';
    ctx.beginPath(); ctx.ellipse(28, -15, 5.5, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4a2511';
    ctx.beginPath(); ctx.moveTo(14, -23); ctx.lineTo(17, -30); ctx.lineTo(20, -22); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(10, -15, 4.5, 9, 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1e140c'; ctx.beginPath(); ctx.arc(22, -19, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(22.7, -19.7, 0.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function drawMiniCarrot(ctx, x, y, sc = 1, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(sc, sc);
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -10); ctx.lineTo(-6, -18);
    ctx.moveTo(0, -10); ctx.lineTo(0, -20);
    ctx.moveTo(0, -10); ctx.lineTo(6, -18);
    ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.strokeStyle = '#c2410c';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-6, -10);
    ctx.quadraticCurveTo(0, -13, 6, -10);
    ctx.lineTo(0, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,237,213,.7)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-2, -6); ctx.lineTo(-1, 2);
    ctx.stroke();
    ctx.restore();
  }
  function drawHeart(ctx, x, y, sz, col) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, sz * 0.35);
    ctx.bezierCurveTo(-sz, -sz * 0.2, -sz * 0.65, -sz, 0, -sz * 0.4);
    ctx.bezierCurveTo(sz * 0.65, -sz, sz, -sz * 0.2, 0, sz * 0.35);
    ctx.fill();
    ctx.restore();
  }
  function drawBlommanEatingScene(ts) {
    const cv = $('#ns-hur-cv');
    if (!cv) return;
    const ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
    const sc = typeof S !== 'undefined' ? S.scene : 'meadow';
    const t = (ts || 0) * 0.001;

    drawHurBg(ctx, W, H, sc, hr.dist);

    // Litet trästaket i bakgrunden
    ctx.fillStyle = sc === 'space' ? 'rgba(165,180,252,.22)' : 'rgba(146,64,14,.22)';
    for (let fx = 24; fx < W; fx += 58) ctx.fillRect(fx, HR_GROUND - 48, 8, 48);
    ctx.fillRect(0, HR_GROUND - 38, W, 6);
    ctx.fillRect(0, HR_GROUND - 19, W, 6);

    // Tugga-cykel (3.4 sek): böj ner -> hämta morot -> tugga nöjt
    const cyc = ((ts || 0) % 3400) / 3400;
    let neckAng = 0.12;
    let hasCarrot = true;
    let carrotLen = 1;
    let isChewing = false;
    if (cyc < 0.15) {
      const p = cyc / 0.15;
      neckAng = 0.12 + p * 0.56;
      hasCarrot = false;
    } else if (cyc < 0.26) {
      const p = (cyc - 0.15) / 0.11;
      neckAng = 0.68 - p * 0.56;
      hasCarrot = true;
      carrotLen = 1;
    } else {
      const cp = (cyc - 0.26) / 0.74;
      neckAng = 0.12 + Math.sin(t * 9.5) * 0.04;
      hasCarrot = cp < 0.94;
      carrotLen = Math.max(0.35, 1 - cp * 0.68);
      isChewing = true;
    }
    const jawBob = isChewing ? Math.abs(Math.sin(t * 11)) * 2.8 : 0;

    // Skuggor på marken
    ctx.fillStyle = 'rgba(0,0,0,.16)';
    ctx.beginPath(); ctx.ellipse(126, HR_GROUND + 3, 50, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(244, HR_GROUND + 3, 44, 6, 0, 0, Math.PI * 2); ctx.fill();

    // Morotshög framför Blomman
    drawMiniCarrot(ctx, 224, HR_GROUND - 16, 1.35, -0.58);
    drawMiniCarrot(ctx, 260, HR_GROUND - 17, 1.35, 0.52);
    drawMiniCarrot(ctx, 240, HR_GROUND - 22, 1.45, -0.18);
    drawMiniCarrot(ctx, 250, HR_GROUND - 12, 1.35, 0.85);
    drawMiniCarrot(ctx, 228, HR_GROUND - 10, 1.35, -0.88);
    // Liten grästuva framför högen
    ctx.fillStyle = sc === 'winter' ? '#cbd5e1' : (sc === 'beach' ? '#eab308' : (sc === 'space' ? '#6366f1' : '#16a34a'));
    ctx.beginPath();
    ctx.moveTo(205, HR_GROUND + 2); ctx.lineTo(212, HR_GROUND - 10); ctx.lineTo(218, HR_GROUND + 2);
    ctx.lineTo(268, HR_GROUND + 2); ctx.lineTo(276, HR_GROUND - 9); ctx.lineTo(283, HR_GROUND + 2);
    ctx.fill();

    // Blomman – svans (viftar glatt!)
    ctx.save();
    ctx.translate(86, 206);
    ctx.rotate(Math.sin(t * 4.5) * 0.16);
    ctx.fillStyle = '#4a2511';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-24, 6, -26, 36);
    ctx.quadraticCurveTo(-14, 34, -8, 12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Ben & hovar
    ctx.strokeStyle = '#6f3616'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    [[96, 224, 90, HR_GROUND - 3], [111, 226, 113, HR_GROUND - 3], [141, 224, 139, HR_GROUND - 3], [151, 222, 162, HR_GROUND - 3]].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.fillStyle = '#3b1d0c';
      ctx.beginPath(); ctx.ellipse(x2 + 1, y2 + 2, 6.5, 4, 0, 0, Math.PI * 2); ctx.fill();
    });

    // Kropp
    ctx.fillStyle = '#a85d32'; ctx.strokeStyle = '#4a2511'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(124, 214, 42, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Rosa sadeltäcke med gul kant
    ctx.fillStyle = '#ef6f9a'; ctx.strokeStyle = '#be185d'; ctx.lineWidth = 2;
    rr(ctx, 104, 189, 38, 23, 8); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(107, 207); ctx.lineTo(139, 207); ctx.stroke();

    // Hals, huvud & morot i munnen
    ctx.save();
    ctx.translate(150, 208);
    ctx.rotate(neckAng);

    // Man bakom halsen
    ctx.fillStyle = '#4a2511';
    ctx.beginPath();
    ctx.moveTo(-4, -12);
    ctx.quadraticCurveTo(6, -34, 24, -42);
    ctx.lineTo(28, -28);
    ctx.lineTo(8, -2);
    ctx.closePath();
    ctx.fill();

    // Hals
    ctx.fillStyle = '#a85d32'; ctx.strokeStyle = '#4a2511'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(16, -13, 15, 28, 0.56, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Öron
    ctx.fillStyle = '#7c3f1b';
    ctx.beginPath(); ctx.moveTo(22, -36); ctx.lineTo(25, -54); ctx.lineTo(34, -39); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#a85d32';
    ctx.beginPath(); ctx.moveTo(29, -37); ctx.lineTo(35, -56); ctx.lineTo(42, -38); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fbcfe8';
    ctx.beginPath(); ctx.moveTo(32, -38); ctx.lineTo(36, -50); ctx.lineTo(39, -39); ctx.closePath(); ctx.fill();

    // Huvud
    ctx.fillStyle = '#a85d32'; ctx.strokeStyle = '#4a2511'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(38, -26, 22, 15, 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Lugg + gul stjärnklämma
    ctx.fillStyle = '#4a2511';
    ctx.beginPath();
    ctx.moveTo(30, -40); ctx.quadraticCurveTo(44, -48, 52, -33); ctx.quadraticCurveTo(41, -32, 34, -36);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.arc(41, -39, 4.2, 0, Math.PI * 2); ctx.fill();

    // Ljus mule (guppar när hon tuggar)
    ctx.fillStyle = '#eab686'; ctx.strokeStyle = '#4a2511'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(57, -19 + jawBob * 0.45, 13, 10 + jawBob * 0.35, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Morot i munnen!
    if (hasCarrot) {
      drawMiniCarrot(ctx, 64, -14 + jawBob * 0.5, 0.95 * carrotLen, Math.PI / 2 - 0.18 + Math.sin(t * 11) * 0.06);
    }

    // Näsborre & leende mun
    ctx.fillStyle = '#4a2511';
    ctx.beginPath(); ctx.arc(62, -23, 2.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#4a2511'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(52, -14 + jawBob * 0.4); ctx.quadraticCurveTo(58, -11 + jawBob * 0.6, 65, -14 + jawBob * 0.4); ctx.stroke();

    // Rosig kind
    ctx.fillStyle = 'rgba(239,111,154,.45)';
    ctx.beginPath(); ctx.ellipse(42, -17, 5.5, 3.6, 0, 0, Math.PI * 2); ctx.fill();

    // Öga (glatt hopknipet när hon tuggar, annars piggt och runt)
    if (isChewing) {
      ctx.strokeStyle = '#1e140c'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(41, -26, 4.8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    } else {
      ctx.fillStyle = '#1e140c'; ctx.beginPath(); ctx.arc(41, -26, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(42, -27.2, 1.3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Smulor när hon tuggar
    if (isChewing && hasCarrot) {
      for (let i = 0; i < 4; i++) {
        const pt = ((t * 2.4 + i * 0.25) % 1);
        const cx = 216 + pt * (14 + i * 6) * (i % 2 === 0 ? 1 : 0.65);
        const cy = 198 + pt * pt * 34 - pt * 10;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - pt);
        ctx.fillStyle = i === 3 ? '#22c55e' : '#f97316';
        ctx.beginPath(); ctx.arc(cx, cy, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    // Svävande små hjärtan
    const h1 = (t * 0.55) % 1;
    const h2 = ((t * 0.55) + 0.5) % 1;
    ctx.save(); ctx.globalAlpha = Math.sin(h1 * Math.PI);
    drawHeart(ctx, 186 + Math.sin(t * 3) * 6, 154 - h1 * 34, 8, '#ef6f9a');
    ctx.restore();
    ctx.save(); ctx.globalAlpha = Math.sin(h2 * Math.PI);
    drawHeart(ctx, 214 + Math.cos(t * 2.7) * 5, 160 - h2 * 30, 6.5, '#fb7185');
    ctx.restore();

    // Pratbubbla
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#2f8f83'; ctx.lineWidth = 2.4;
    rr(ctx, 156, 78, 128, 36, 16); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(192, 113); ctx.lineTo(186, 125); ctx.lineTo(205, 113); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.strokeStyle = '#2f8f83'; ctx.beginPath(); ctx.moveTo(192, 113); ctx.lineTo(186, 125); ctx.lineTo(205, 113); ctx.stroke();
    ctx.fillStyle = '#23403b'; ctx.font = '600 15px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(Math.floor(t / 1.7) % 2 === 0 ? 'Mums! 🥕' : 'Knapra, knapra!', 220, 96);

    // Topp-poäng & ev. nytt rekord
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = sc === 'space' ? '#fff' : '#23403b';
    ctx.font = '600 16px Fredoka, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(`Poäng: ${hr.score}`, 10, 22);
    ctx.textAlign = 'right';
    ctx.fillText(`🏆 ${Math.max(getHurHi(hr.mode), hr.score)} p`, W - 10, 22);
    if (hr.isNewRecord) {
      ctx.fillStyle = '#ffd166'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
      rr(ctx, 90, 34, 140, 26, 13); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#4a3600'; ctx.font = '600 13px Fredoka, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('👑 NYTT REKORD!', 160, 52);
    }
  }
  function hurOverLoop(ts) {
    if (!hr.over) return;
    if (!$('#ns-hur-cv')) return;
    drawBlommanEatingScene(ts);
    hr.raf = requestAnimationFrame(hurOverLoop);
  }
  function finishHur() {
    hr.running = false; hr.over = true; cancelAnimationFrame(hr.raf);
    const prev = getHurHi(hr.mode);
    const isNew = hr.score > prev;
    hr.isNewRecord = isNew && hr.score > 0;
    if (isNew) setHurHi(hr.mode, hr.score);
    hr.endMsg = (hr.isNewRecord ? '🏆 Nytt rekord! ' : 'Vilket lopp! ') + `Du fick ${hr.score} poäng${hr.starsWon ? ` och ${hr.starsWon} ⭐` : ''}!`;
    gSave();
    if (hr.score >= 60) { gBurst(); gFanfare(1); }
    if (typeof render === 'function') render();
  }
  function hurLoop(ts) {
    if (!hr.running) return;
    const cv = $('#ns-hur-cv');
    if (!cv) { hr.running = false; return; }
    const dt = hr.lastT ? Math.min(0.05, (ts - hr.lastT) / 1000) : 0.016;
    hr.lastT = ts;

    const baseSpd = hr.speed === 'slow' ? 145 : 195;
    const spd = hr.started ? baseSpd + Math.min(85, hr.score * 0.4) : 45;
    hr.dist += spd * dt;

    if (hr.started) {
      hr.vy += 1080 * dt;
      hr.y += hr.vy * dt;
      if (hr.y >= HR_GROUND - 22) { hr.y = HR_GROUND - 22; hr.vy = 0; hr.jumps = 0; }

      hr.spawnT -= dt;
      if (hr.spawnT <= 0) {
        const k = gRnd(3);
        const h = k === 1 ? 38 : 28, w = k === 1 ? 18 : 30;
        const obsX = 350;
        hr.obs.push({ x: obsX, w, h, kind: k === 0 ? 'hay' : (k === 1 ? 'fence' : 'bush'), passed: false });
        // Lyft upp ev. befintligt lågt föremål / mattesvar så inget hamnar inne i det nya hindret
        hr.items.forEach(it => {
          if (it.y > 205 && Math.abs(it.x - obsX) < w * 0.5 + 42) {
            it.y = Math.min(188, HR_GROUND - h - 46);
          }
        });
        const nextSpawn = (hr.speed === 'slow' ? 1.75 : 1.38) + Math.random() * 0.45;
        hr.spawnT = nextSpawn;

        if (hr.mode === 'classic' && Math.random() < 0.78) {
          const itKind = Math.random() < 0.22 ? 'star' : 'carrot';
          if (Math.random() < 0.5) {
            // Hög båge rakt över hindret – tas smidigt i hoppet utan att krocka
            hr.items.push({ x: obsX, y: Math.min(192, HR_GROUND - h - 46), kind: itKind });
          } else {
            // Fritt mitt emellan nuvarande och nästa hinder
            const gapPx = spd * nextSpawn;
            const offsetX = Math.round(Math.max(84, Math.min(gapPx * 0.5, 170)));
            const ix = obsX + offsetX;
            const clearLow = !hr.obs.some(o => Math.abs(o.x - ix) < o.w * 0.5 + 38);
            hr.items.push({ x: ix, y: (clearLow && Math.random() < 0.65) ? 244 : 196, kind: itKind });
          }
        }
      }

      if (hr.mode === 'math') {
        hr.ansT -= dt;
        if (hr.ansT <= 0 && hr.mathQ) {
          const okTop = Math.random() < 0.5;
          const placeAns = (ax, wantLow, val, ok) => {
            const blocked = wantLow && hr.obs.some(o => Math.abs(o.x - ax) < o.w * 0.5 + 44);
            hr.items.push({ x: ax, y: (wantLow && !blocked) ? 246 : 184, kind: 'ans', val, ok });
          };
          placeAns(355, !okTop, hr.mathQ.a, true);
          placeAns(430, okTop, hr.mathQ.wrong, false);
          hr.ansT = 3.2;
        }
      }

      for (let i = hr.obs.length - 1; i >= 0; i--) {
        const o = hr.obs[i];
        o.x -= spd * dt;
        if (Math.abs(o.x - HR_X) < o.w * 0.45 + 11 && hr.y + 18 > HR_GROUND - o.h + 5) {
          gBeep(0); finishHur(); return;
        }
        if (!o.passed && o.x < HR_X) { o.passed = true; hr.score += 10; }
        if (o.x < -50) hr.obs.splice(i, 1);
      }

      for (let i = hr.items.length - 1; i >= 0; i--) {
        const it = hr.items[i];
        it.x -= spd * dt;
        if (Math.hypot(it.x - HR_X, it.y - hr.y) < 28) {
          if (it.kind === 'ans') {
            if (it.ok) {
              hr.score += 20; gBeep(1);
              hr.sparks.push({ x: it.x, y: it.y - 12, t: '+20 🌟', c: '#15803d', l: 1 });
              if ((hr.score >= 40 && hr.starsWon < 1) || (hr.score >= 80 && hr.starsWon < 2)) { hr.starsWon++; addStar(1); }
              hr.items = hr.items.filter(x => x.kind !== 'ans');
              newHurMath();
              continue;
            } else {
              hr.lives--; gBeep(0);
              hr.sparks.push({ x: it.x, y: it.y - 12, t: `Inte ${it.val}`, c: '#dc2626', l: 1 });
              hr.items.splice(i, 1);
              if (hr.lives <= 0) { finishHur(); return; }
              continue;
            }
          } else {
            const isSt = it.kind === 'star';
            hr.score += isSt ? 25 : 10;
            gBeep(1);
            if (isSt && hr.starsWon < 2) {
              hr.starsWon++; addStar(1);
              hr.sparks.push({ x: it.x, y: it.y - 12, t: '+1 ⭐', c: '#d97706', l: 1 });
            } else {
              hr.sparks.push({ x: it.x, y: it.y - 12, t: `+${isSt ? 25 : 10}`, c: '#15803d', l: 1 });
            }
            hr.items.splice(i, 1);
            continue;
          }
        }
        if (it.x < -40) hr.items.splice(i, 1);
      }
    }

    const ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
    const sc = typeof S !== 'undefined' ? S.scene : 'meadow';
    drawHurBg(ctx, W, H, sc, hr.dist);

    hr.obs.forEach(o => {
      if (o.kind === 'hay') {
        ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 2;
        rr(ctx, o.x - o.w / 2, HR_GROUND - o.h, o.w, o.h, 5); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#78350f'; ctx.beginPath();
        ctx.moveTo(o.x - o.w / 2 + 8, HR_GROUND - o.h); ctx.lineTo(o.x - o.w / 2 + 8, HR_GROUND);
        ctx.moveTo(o.x + o.w / 2 - 8, HR_GROUND - o.h); ctx.lineTo(o.x + o.w / 2 - 8, HR_GROUND); ctx.stroke();
      } else if (o.kind === 'fence') {
        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.6;
        ctx.fillRect(o.x - 5, HR_GROUND - o.h, 10, o.h); ctx.strokeRect(o.x - 5, HR_GROUND - o.h, 10, o.h);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(o.x - 9, HR_GROUND - o.h + 5, 18, 7);
        ctx.fillRect(o.x - 9, HR_GROUND - o.h + 20, 18, 7);
      } else {
        ctx.fillStyle = '#16a34a'; ctx.beginPath();
        ctx.arc(o.x - 7, HR_GROUND - 10, 11, 0, Math.PI * 2);
        ctx.arc(o.x + 7, HR_GROUND - 10, 11, 0, Math.PI * 2);
        ctx.arc(o.x, HR_GROUND - 18, 12, 0, Math.PI * 2); ctx.fill();
      }
    });

    hr.items.forEach(it => {
      if (it.kind === 'ans') {
        ctx.fillStyle = '#ffd166'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(it.x, it.y, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#4a3600'; ctx.font = '600 17px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(it.val), it.x, it.y + 1);
      } else {
        ctx.font = '24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(it.kind === 'star' ? '⭐' : '🥕', it.x, it.y);
      }
    });

    drawBlomman(ctx, HR_X, hr.y, hr.y < HR_GROUND - 24, hr.dist);

    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = sc === 'space' ? '#fff' : '#23403b';
    ctx.font = '600 16px Fredoka, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(`Poäng: ${hr.score}`, 10, 22);
    ctx.textAlign = 'center'; ctx.fillText(`🏆 ${Math.max(getHurHi(hr.mode), hr.score)} p`, 166, 22);
    if (hr.mode === 'math') { ctx.textAlign = 'right'; ctx.fillText('❤️'.repeat(Math.max(0, hr.lives)), W - 10, 22); }

    if (!hr.started) {
      ctx.fillStyle = 'rgba(255,209,102,.95)'; rr(ctx, 56, 152, 208, 36, 14); ctx.fill();
      ctx.fillStyle = '#4a3600'; ctx.font = '600 17px Fredoka, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Tryck för att hoppa! 🐎', 160, 175);
    }

    for (let i = hr.sparks.length - 1; i >= 0; i--) {
      const sp = hr.sparks[i]; sp.y -= 28 * dt; sp.l -= dt * 1.6;
      if (sp.l <= 0) { hr.sparks.splice(i, 1); continue; }
      ctx.save(); ctx.globalAlpha = Math.max(0, sp.l); ctx.fillStyle = sp.c;
      ctx.font = '600 16px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(sp.t, sp.x, sp.y); ctx.restore();
    }
    hr.raf = requestAnimationFrame(hurLoop);
  }
  window.nsHurJump = e => {
    if (e && e.cancelable) e.preventDefault();
    if (!hr.running) return;
    hr.started = true;
    if (hr.jumps < 2) {
      hr.vy = hr.jumps === 0 ? -430 : -380;
      hr.jumps++;
      playTone(hr.jumps === 1 ? 390 : 520, 0.12, 'sine', 0.08);
    }
  };
  window.nsHurMode = m => { hr.mode = m; resetHur(); if (typeof render === 'function') render(); };
  window.nsHurSpeed = sp => { hr.speed = sp; if (hr.over) resetHur(); if (typeof render === 'function') render(); };
  window.nsHurStart = () => { resetHur(); if (typeof render === 'function') render(); };

  CUSTOM_VIEWS['hurdle'] = {
    render() {
      if (!hr.running && !hr.over) resetHur();
      return `<div class="nav"><button onclick="home()">← Tillbaka</button></div>
      <div class="card" style="text-align:center">
        <h2 style="margin:2px 0">🐎 Blommans Hinderbana</h2>
        <div class="row" style="margin:6px 0">
          <button style="padding:7px 6px;min-height:44px;font-size:14px;line-height:1.2;${hr.mode === 'classic' ? 'background:var(--acc);color:#fff' : 'background:var(--soft)'}" onclick="nsHurMode('classic')">🏃 Klassisk<br><span style="font-size:12px">🏆 ${getHurHi('classic')} p</span></button>
          <button style="padding:7px 6px;min-height:44px;font-size:14px;line-height:1.2;${hr.mode === 'math' ? 'background:var(--acc);color:#fff' : 'background:var(--soft)'}" onclick="nsHurMode('math')">🔢 Matte-hopp<br><span style="font-size:12px">🏆 ${getHurHi('math')} p</span></button>
        </div>
        <div class="row" style="margin-bottom:8px">
          <button style="padding:5px;min-height:34px;font-size:14px;font-weight:600;${hr.speed === 'slow' ? 'background:var(--pink);color:#fff' : 'background:var(--soft)'}" onclick="nsHurSpeed('slow')">🐢 Lugn</button>
          <button style="padding:5px;min-height:34px;font-size:14px;font-weight:600;${hr.speed === 'fast' ? 'background:var(--pink);color:#fff' : 'background:var(--soft)'}" onclick="nsHurSpeed('fast')">🐇 Snabb</button>
        </div>
        ${hr.mode === 'math' && hr.mathQ ? `<div id="ns-hur-q" style="background:var(--sun);color:#4a3600;font-weight:600;font-size:20px;border-radius:14px;padding:5px 12px;max-width:220px;margin:0 auto 8px">${hr.mathQ.q}</div>` : ''}
        <div style="display:inline-block;border:4px solid var(--acc);border-radius:18px;overflow:hidden">
          <canvas id="ns-hur-cv" width="320" height="310" style="display:block;max-width:100%;height:auto;touch-action:none"></canvas>
        </div>
        ${hr.over
          ? `<p style="font-weight:600;font-size:18px;margin:8px 0">${esc(hr.endMsg)}</p><button class="big" style="width:100%" onclick="nsHurStart()">Spring igen! 🔄</button>`
          : `<button class="big" style="width:100%;margin-top:8px;min-height:56px;font-size:20px;user-select:none" onpointerdown="nsHurJump(event)">🐎 Hoppa! (dubbelhopp)</button>`}
      </div>`;
    },
    init() {
      const cv = $('#ns-hur-cv'); if (!cv) return;
      const onTap = e => window.nsHurJump(e);
      const onKey = e => { if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); window.nsHurJump(); } };
      cv.addEventListener('pointerdown', onTap);
      window.addEventListener('keydown', onKey);
      cancelAnimationFrame(hr.raf);
      if (hr.running) { hr.lastT = 0; hr.raf = requestAnimationFrame(hurLoop); }
      else if (hr.over) { drawBlommanEatingScene(0); hr.raf = requestAnimationFrame(hurOverLoop); }
      CLEANUPS.push(() => { hr.running = false; hr.over = false; cancelAnimationFrame(hr.raf); window.removeEventListener('keydown', onKey); });
    }
  };

  /* =========================================================
     5. 🫧 TIOKOMPIS-BUBBLOR (AIM & SHOOT)
     ========================================================= */
  const BB_R = 20, BB_DX = 42, BB_DY = 36, BB_X0 = 34, BB_Y0 = 38, BB_ROWS = 8, BB_SX = 160, BB_SY = 324, BB_DANGER = 274;
  const BB_COLS = [
    { hex: '#ef4444', sym: '♥' }, { hex: '#3b82f6', sym: '●' },
    { hex: '#facc15', sym: '★' }, { hex: '#22c55e', sym: '▲' }
  ];
  const BB_NUM_COLS = ['', '#f43f5e', '#fb923c', '#eab308', '#22c55e', '#14b8a6', '#3b82f6', '#6366f1', '#a855f7', '#ec4899'];

  let bb = { mode: 'ten', grid: [], cur: null, next: null, shot: null, aim: -Math.PI / 2, aiming: false, score: 0, starsWon: 0, running: false, over: false, parts: [], sparks: [], raf: 0, lastT: 0, msg: '' };

  function bbCols(r) { return r % 2 === 0 ? 7 : 6; }
  function bbPos(r, c) { return { x: BB_X0 + (r % 2 === 1 ? BB_DX / 2 : 0) + c * BB_DX, y: BB_Y0 + r * BB_DY }; }
  function bbList() {
    const out = [];
    for (let r = 0; r < BB_ROWS; r++) for (let c = 0; c < bbCols(r); c++) if (bb.grid[r] && bb.grid[r][c] !== null) out.push({ r, c, v: bb.grid[r][c] });
    return out;
  }
  function bbPickAmmo() {
    const occ = bbList();
    if (!occ.length) return bb.mode === 'ten' ? 1 + gRnd(9) : gRnd(4);
    const pick = occ[gRnd(occ.length)].v;
    return bb.mode === 'ten' ? (10 - pick) : pick;
  }
  function bbNewBoard() {
    bb.grid = Array.from({ length: BB_ROWS }, (_, r) => Array(bbCols(r)).fill(null));
    const initRows = isF() ? 3 : 4;
    for (let r = 0; r < initRows; r++) {
      for (let c = 0; c < bbCols(r); c++) {
        bb.grid[r][c] = bb.mode === 'ten' ? 1 + gRnd(9) : gRnd(4);
      }
    }
    bb.cur = bbPickAmmo(); bb.next = bbPickAmmo(); bb.shot = null;
  }
  function bbAddParts(x, y, col) {
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * 6.28, s = 40 + Math.random() * 90;
      bb.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 3 + Math.random() * 3, col, l: 1 });
    }
  }
  function bbNeighbors(r, c) {
    const p = bbPos(r, c), out = [];
    bbList().forEach(o => {
      if (o.r === r && o.c === c) return;
      const op = bbPos(o.r, o.c);
      if (Math.hypot(p.x - op.x, p.y - op.y) <= 46) out.push(o);
    });
    return out;
  }
  function bbDropFloating() {
    const seen = new Set(), q = [];
    bbList().filter(o => o.r === 0).forEach(o => { seen.add(`${o.r},${o.c}`); q.push(o); });
    while (q.length) {
      const cur = q.shift();
      bbNeighbors(cur.r, cur.c).forEach(nb => {
        const k = `${nb.r},${nb.c}`;
        if (!seen.has(k)) { seen.add(k); q.push(nb); }
      });
    }
    let dropped = 0;
    bbList().forEach(o => {
      if (!seen.has(`${o.r},${o.c}`)) {
        const p = bbPos(o.r, o.c);
        bbAddParts(p.x, p.y, bb.mode === 'ten' ? BB_NUM_COLS[o.v] : BB_COLS[o.v].hex);
        bb.grid[o.r][o.c] = null; dropped++;
      }
    });
    if (dropped > 0) bb.score += dropped * 10;
  }
  function bbSnap(px, py, val) {
    let best = null, bestD = 9999;
    for (let r = 0; r < BB_ROWS; r++) {
      for (let c = 0; c < bbCols(r); c++) {
        if (bb.grid[r][c] !== null) continue;
        const p = bbPos(r, c);
        const d = Math.hypot(p.x - px, p.y - py);
        if (d < bestD) { bestD = d; best = { r, c }; }
      }
    }
    if (!best) return;
    bb.grid[best.r][best.c] = val;
    const p = bbPos(best.r, best.c);
    let popped = 0;

    if (bb.mode === 'ten') {
      const hits = bbNeighbors(best.r, best.c).filter(nb => nb.v + val === 10);
      if (hits.length) {
        bb.grid[best.r][best.c] = null;
        bbAddParts(p.x, p.y, BB_NUM_COLS[val]);
        hits.forEach(nb => {
          const np = bbPos(nb.r, nb.c);
          bbAddParts(np.x, np.y, BB_NUM_COLS[nb.v]);
          bb.grid[nb.r][nb.c] = null;
        });
        popped = hits.length + 1;
        bb.score += popped * 15;
        bb.sparks.push({ x: p.x, y: p.y, t: `10! +${popped * 15}`, l: 1 });
      }
    } else {
      const seen = new Set([`${best.r},${best.c}`]), cluster = [{ r: best.r, c: best.c, v: val }], q = [cluster[0]];
      while (q.length) {
        const cur = q.shift();
        bbNeighbors(cur.r, cur.c).forEach(nb => {
          const k = `${nb.r},${nb.c}`;
          if (!seen.has(k) && nb.v === val) { seen.add(k); q.push(nb); cluster.push(nb); }
        });
      }
      if (cluster.length >= 2) {
        cluster.forEach(o => {
          const op = bbPos(o.r, o.c);
          bbAddParts(op.x, op.y, BB_COLS[o.v].hex);
          bb.grid[o.r][o.c] = null;
        });
        popped = cluster.length;
        bb.score += popped * 10;
        bb.sparks.push({ x: p.x, y: p.y, t: `+${popped * 10}`, l: 1 });
      }
    }

    if (popped > 0) { playPop(); bbDropFloating(); } else playTone(220, 0.08, 'sine', 0.07);

    if (bb.score >= 100 && bb.starsWon < 1) { bb.starsWon = 1; addStar(1); gBurst(); }
    if (bb.score >= 220 && bb.starsWon < 2) { bb.starsWon = 2; addStar(1); gBurst(); }

    const left = bbList();
    if (!left.length) {
      bb.score += 50; gBurst(); gFanfare(1);
      if (bb.starsWon < 2) { bb.starsWon++; addStar(1); }
      bb.sparks.push({ x: 160, y: 140, t: '🎉 Rensat! +50', l: 1.4 });
      bbNewBoard();
    } else if (left.some(o => o.r >= BB_ROWS - 1)) {
      bb.running = false; bb.over = true; cancelAnimationFrame(bb.raf);
      const isNew = bb.score > (S.bubblesHi || 0);
      if (isNew) S.bubblesHi = bb.score;
      bb.msg = (isNew && bb.score > 0 ? '🏆 Nytt rekord! ' : 'Bra spelat! ') + `Du fick ${bb.score} poäng${bb.starsWon ? ` och ${bb.starsWon} ⭐` : ''}!`;
      gSave();
      if (typeof render === 'function') render();
      return;
    } else {
      bb.cur = bb.next; bb.next = bbPickAmmo();
    }
    const scEl = $('#ns-bub-sc');
    if (scEl) scEl.textContent = `Poäng: ${bb.score}  •  🏆 ${Math.max(typeof S !== 'undefined' ? (S.bubblesHi || 0) : 0, bb.score)}`;
  }
  function drawBub(ctx, x, y, v, r = BB_R - 1) {
    const col = bb.mode === 'ten' ? BB_NUM_COLS[v] : BB_COLS[v].hex;
    ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.38)';
    ctx.beginPath(); ctx.ellipse(x - 6, y - 6, r * 0.28, r * 0.16, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = (bb.mode === 'color' && v === 2) || (bb.mode === 'ten' && v === 3) ? '#4a3600' : '#fff';
    ctx.font = '600 18px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(bb.mode === 'ten' ? String(v) : BB_COLS[v].sym, x, y + 1);
  }
  function bbLoop(ts) {
    if (!bb.running) return;
    const cv = $('#ns-bub-cv');
    if (!cv) { bb.running = false; return; }
    const dt = bb.lastT ? Math.min(0.05, (ts - bb.lastT) / 1000) : 0.016;
    bb.lastT = ts;

    if (bb.shot) {
      const steps = Math.ceil((520 * dt) / 7);
      const sDt = dt / steps;
      for (let i = 0; i < steps; i++) {
        bb.shot.x += bb.shot.vx * sDt;
        bb.shot.y += bb.shot.vy * sDt;
        if (bb.shot.x < BB_R) { bb.shot.x = BB_R; bb.shot.vx = Math.abs(bb.shot.vx); }
        if (bb.shot.x > 320 - BB_R) { bb.shot.x = 320 - BB_R; bb.shot.vx = -Math.abs(bb.shot.vx); }
        let hit = bb.shot.y <= BB_Y0 - 2;
        if (!hit) {
          for (const o of bbList()) {
            const p = bbPos(o.r, o.c);
            if (Math.hypot(p.x - bb.shot.x, p.y - bb.shot.y) <= BB_R * 1.82) { hit = true; break; }
          }
        }
        if (hit) {
          const val = bb.shot.v, sx = bb.shot.x, sy = bb.shot.y;
          bb.shot = null;
          bbSnap(sx, sy, val);
          break;
        }
      }
    }

    const ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#1e3a5f'); grad.addColorStop(1, '#14302c');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(248,113,113,.55)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(0, BB_DANGER); ctx.lineTo(W, BB_DANGER); ctx.stroke(); ctx.setLineDash([]);

    if (!bb.shot) {
      let ax = BB_SX, ay = BB_SY, dx = Math.cos(bb.aim), dy = Math.sin(bb.aim);
      ctx.fillStyle = 'rgba(255,255,255,.7)';
      for (let i = 1; i <= 14; i++) {
        ax += dx * 15; ay += dy * 15;
        if (ax < BB_R) { ax = BB_R + (BB_R - ax); dx = Math.abs(dx); }
        if (ax > W - BB_R) { ax = W - BB_R - (ax - (W - BB_R)); dx = -Math.abs(dx); }
        if (ay < 20) break;
        ctx.beginPath(); ctx.arc(ax, ay, 3, 0, Math.PI * 2); ctx.fill();
      }
    }

    bbList().forEach(o => { const p = bbPos(o.r, o.c); drawBub(ctx, p.x, p.y, o.v); });
    if (bb.shot) drawBub(ctx, bb.shot.x, bb.shot.y, bb.shot.v);
    drawBub(ctx, BB_SX, BB_SY, bb.cur);
    ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.font = '600 11px Fredoka, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Nästa', 48, 300);
    drawBub(ctx, 48, 326, bb.next, 14);

    for (let i = bb.parts.length - 1; i >= 0; i--) {
      const p = bb.parts[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 180 * dt; p.l -= dt * 2.2;
      if (p.l <= 0) { bb.parts.splice(i, 1); continue; }
      ctx.save(); ctx.globalAlpha = Math.max(0, p.l); ctx.fillStyle = p.col;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    for (let i = bb.sparks.length - 1; i >= 0; i--) {
      const s = bb.sparks[i]; s.y -= 28 * dt; s.l -= dt * 1.1;
      if (s.l <= 0) { bb.sparks.splice(i, 1); continue; }
      ctx.save(); ctx.globalAlpha = Math.min(1, s.l); ctx.fillStyle = '#fde047';
      ctx.font = '600 17px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(s.t, s.x, s.y); ctx.restore();
    }
    bb.raf = requestAnimationFrame(bbLoop);
  }
  function resetBub() {
    cancelAnimationFrame(bb.raf);
    bb.running = true; bb.over = false; bb.score = 0; bb.starsWon = 0;
    bb.parts = []; bb.sparks = []; bb.lastT = 0; bb.msg = ''; bb.aim = -Math.PI / 2;
    bbNewBoard();
  }
  window.nsBubMode = m => { bb.mode = m; resetBub(); if (typeof render === 'function') render(); };
  window.nsBubSwap = () => { if (bb.shot || !bb.running) return; [bb.cur, bb.next] = [bb.next, bb.cur]; playTone(460, 0.08, 'sine', 0.07); };
  window.nsBubStart = () => { resetBub(); if (typeof render === 'function') render(); };

  CUSTOM_VIEWS['bubbles'] = {
    render() {
      if (!bb.running && !bb.over) resetBub();
      return `<div class="nav"><button onclick="home()">← Tillbaka</button></div>
      <div class="card" style="text-align:center">
        <h2 style="margin:2px 0">🫧 Tiokompis-bubblor</h2>
        <div class="row" style="margin:6px 0">
          <button style="padding:6px;min-height:38px;font-size:14px;font-weight:600;${bb.mode === 'ten' ? 'background:var(--acc);color:#fff' : 'background:var(--soft)'}" onclick="nsBubMode('ten')">🔟 Tiokompisar</button>
          <button style="padding:6px;min-height:38px;font-size:14px;font-weight:600;${bb.mode === 'color' ? 'background:var(--acc);color:#fff' : 'background:var(--soft)'}" onclick="nsBubMode('color')">🎨 Färg &amp; Form</button>
        </div>
        <div id="ns-bub-sc" class="small" style="font-weight:600;margin-bottom:6px">Poäng: ${bb.score}  •  🏆 ${Math.max(typeof S !== 'undefined' ? (S.bubblesHi || 0) : 0, bb.score)}</div>
        <div style="display:inline-block;border:4px solid var(--acc);border-radius:18px;overflow:hidden">
          <canvas id="ns-bub-cv" width="320" height="356" style="display:block;max-width:100%;height:auto;touch-action:none"></canvas>
        </div>
        ${bb.over
          ? `<p style="font-weight:600;font-size:18px;margin:8px 0">${esc(bb.msg)}</p><button class="big" style="width:100%" onclick="nsBubStart()">Spela igen! 🔄</button>`
          : `<div class="row" style="margin-top:8px"><button style="background:var(--soft);font-weight:600;padding:8px" onclick="nsBubSwap()">🔄 Byt bubbla</button><button style="background:var(--soft);font-weight:600;padding:8px" onclick="nsBubStart()">🆕 Ny bana</button></div><p class="small" style="margin:6px 0 0">${bb.mode === 'ten' ? 'Skjut bubblan på sin tiokompis (t.ex. 4 på 6)!' : 'Skjut på samma färg &amp; form!'}</p>`}
      </div>`;
    },
    init() {
      const cv = $('#ns-bub-cv'); if (!cv) return;
      const updateAim = e => {
        const [x, y] = cvPt(e, cv);
        const dx = x - BB_SX, dy = Math.min(-24, y - BB_SY);
        bb.aim = Math.max(-Math.PI + 0.2, Math.min(-0.2, Math.atan2(dy, dx)));
      };
      cv.addEventListener('pointerdown', e => {
        if (!bb.running || bb.shot) return;
        e.preventDefault(); bb.aiming = true; updateAim(e);
      });
      cv.addEventListener('pointermove', e => {
        if (!bb.aiming || bb.shot) return;
        e.preventDefault(); updateAim(e);
      });
      const fire = e => {
        if (!bb.aiming || bb.shot || !bb.running) return;
        bb.aiming = false; updateAim(e);
        bb.shot = { x: BB_SX, y: BB_SY, vx: Math.cos(bb.aim) * 520, vy: Math.sin(bb.aim) * 520, v: bb.cur };
        playTone(340, 0.09, 'sine', 0.07);
      };
      cv.addEventListener('pointerup', fire);
      cv.addEventListener('pointercancel', () => { bb.aiming = false; });
      cancelAnimationFrame(bb.raf);
      if (bb.running) { bb.lastT = 0; bb.raf = requestAnimationFrame(bbLoop); }
      CLEANUPS.push(() => { bb.running = false; bb.over = false; bb.aiming = false; cancelAnimationFrame(bb.raf); });
    }
  };
})();