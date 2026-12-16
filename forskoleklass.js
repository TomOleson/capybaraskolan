(function () {
  const pools = {};
  let origCatsSnapshot = null;
  let origSubjSnapshot = null;
  let lastAppliedGrade = null;

  function isF() {
    if (typeof window.isPreschoolClass === 'function') return window.isPreschoolClass();
    return typeof S !== 'undefined' && S && S.grade === 'f';
  }

  function pickFrom(bank, key) {
    const recent = pools[key] || (pools[key] = []);
    let idx = Math.floor(Math.random() * bank.length);
    for (let tries = 0; tries < 20; tries++) {
      if (!recent.includes(idx)) break;
      idx = Math.floor(Math.random() * bank.length);
    }
    recent.push(idx);
    if (recent.length > Math.min(16, Math.floor(bank.length * 0.65))) {
      recent.shift();
    }
    return bank[idx];
  }

  function wrapSvg(inner, maxW = 304) {
    return `
      <div class="sketch" style="max-width:${maxW}px;background:linear-gradient(180deg,#f8fffd 0%,#e6f6f2 100%);border:3px solid var(--acc);padding:8px">
        ${inner}
      </div>`;
  }

  /* =========================================================
     1. PEDAGOGISKA ILLUSTRATIONER (10-RAM, SNABB-ÖGA, BALANSVÅG, KLOCKA)
     ========================================================= */

  function tenFrameSvg(count, emoji = '🍎', secondCount = 0, secondEmoji = '🍌', showEmptyHint = false) {
    const cells = [];
    for (let i = 0; i < 10; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = 14 + col * 52;
      const y = 16 + row * 54;
      let content = '';
      let fill = '#ffffff';

      if (i < count) {
        content = `<text x="${x + 23}" y="${y + 34}" text-anchor="middle" font-size="28">${emoji}</text>`;
      } else if (i < count + secondCount) {
        content = `<text x="${x + 23}" y="${y + 34}" text-anchor="middle" font-size="28">${secondEmoji}</text>`;
      } else if (showEmptyHint) {
        fill = '#fef3c7';
        content = `<text x="${x + 23}" y="${y + 32}" text-anchor="middle" font-size="20" font-weight="700" fill="#d97706">?</text>`;
      }

      cells.push(`
        <rect x="${x}" y="${y}" width="46" height="46" rx="10" fill="${fill}" stroke="#2f8f83" stroke-width="2.2"/>
        ${content}
      `);
    }

    return wrapSvg(`
      <svg viewBox="0 0 284 134" width="276" height="130" role="img" aria-label="Tioram med bilder" style="display:block;margin:0 auto">
        ${cells.join('')}
      </svg>
    `);
  }

  /* Tärningsmönster för subitisering ("Snabb-öga") */
  function diceDotsSvg(count) {
    const layouts = {
      1: [[130, 72]],
      2: [[98, 44], [162, 100]],
      3: [[96, 42], [130, 72], [164, 102]],
      4: [[98, 44], [162, 44], [98, 100], [162, 100]],
      5: [[98, 44], [162, 44], [130, 72], [98, 100], [162, 100]],
      6: [[98, 40], [162, 40], [98, 72], [162, 72], [98, 104], [162, 104]]
    };
    const pts = layouts[count] || layouts[3];
    const dots = pts.map(([cx, cy]) =>
      `<circle cx="${cx}" cy="${cy}" r="11" fill="#ef6f9a" stroke="#9d174d" stroke-width="2.2"/>`
    ).join('');

    return wrapSvg(`
      <svg viewBox="0 0 260 144" width="252" height="140" role="img" aria-label="Prickmönster med ${count} prickar" style="display:block;margin:0 auto">
        <rect x="66" y="14" width="128" height="116" rx="22" fill="#ffffff" stroke="#2f8f83" stroke-width="3.5"/>
        ${dots}
      </svg>
    `);
  }

  /* Konkret balansvåg för likhetstecknets innebörd (leftA + ? = rightTotal) */
  function balanceScaleSvg(leftKnown, rightTotal) {
    const leftEmojis = '🍎'.repeat(leftKnown) + ' ❓';
    const rightEmojis = '🍎'.repeat(rightTotal);
    return wrapSvg(`
      <svg viewBox="0 0 290 156" width="282" height="151" role="img" aria-label="Balansvåg i jämvikt" style="display:block;margin:0 auto">
        <!-- Fot & pelare -->
        <polygon points="145,76 124,144 166,144" fill="#2f8f83" stroke="#1e5e56" stroke-width="2"/>
        <rect x="104" y="140" width="82" height="10" rx="5" fill="#1e5e56"/>
        <!-- Vågbalk i jämvikt -->
        <line x1="48" y1="76" x2="242" y2="76" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>
        <circle cx="145" cy="76" r="7" fill="#ffd166" stroke="#b45309" stroke-width="2"/>
        <!-- Vänster skål -->
        <path d="M 16 64 Q 56 80 96 64 Z" fill="#ffd166" stroke="#d97706" stroke-width="2"/>
        <text x="56" y="54" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b">${leftEmojis}</text>
        <text x="56" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="#1e4e48">${leftKnown} + ?</text>
        <!-- Höger skål -->
        <path d="M 194 64 Q 234 80 274 64 Z" fill="#ffd166" stroke="#d97706" stroke-width="2"/>
        <text x="234" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${rightEmojis}</text>
        <text x="234" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="#1e4e48">${rightTotal} st</text>
      </svg>
    `);
  }

  function groupItemsSvg(emoji, total, crossed = 0) {
    const items = [];
    for (let i = 0; i < total; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = 34 + col * 48;
      const y = 44 + row * 48;
      const isCrossed = i >= total - crossed;
      items.push(`
        <text x="${x}" y="${y}" text-anchor="middle" font-size="30" opacity="${isCrossed ? '0.42' : '1'}">${emoji}</text>
        ${isCrossed ? `<line x1="${x - 15}" y1="${y - 22}" x2="${x + 15}" y2="${y + 4}" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>` : ''}
      `);
    }
    const h = total > 5 ? 112 : 68;
    return wrapSvg(`
      <svg viewBox="0 0 264 ${h}" width="256" height="${h}" role="img" aria-label="Räknebilder" style="display:block;margin:0 auto">
        ${items.join('')}
      </svg>
    `);
  }

  function analogClockSvg(hour) {
    const cx = 130, cy = 78, r = 64;
    const nums = [];
    for (let n = 1; n <= 12; n++) {
      const ang = (n * 30 - 90) * Math.PI / 180;
      const nx = cx + 49 * Math.cos(ang);
      const ny = cy + 49 * Math.sin(ang) + 5;
      nums.push(`<text x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${n}</text>`);
    }
    const hAng = ((hour % 12) * 30 - 90) * Math.PI / 180;
    const hx = cx + 31 * Math.cos(hAng);
    const hy = cy + 31 * Math.sin(hAng);

    return wrapSvg(`
      <svg viewBox="0 0 260 156" width="252" height="151" role="img" aria-label="Klocka som visar ${hour}" style="display:block;margin:0 auto">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#2f8f83" stroke-width="4"/>
        ${nums.join('')}
        <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 44}" stroke="#3b82f6" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#ef4444" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy}" r="5" fill="#1e293b"/>
      </svg>
    `);
  }

  function positionSvg(pos) {
    const table = `
      <rect x="64" y="88" width="132" height="12" rx="4" fill="#b08968" stroke="#7f5539" stroke-width="2"/>
      <line x1="78" y1="100" x2="78" y2="146" stroke="#7f5539" stroke-width="5" stroke-linecap="round"/>
      <line x1="182" y1="100" x2="182" y2="146" stroke="#7f5539" stroke-width="5" stroke-linecap="round"/>
    `;
    const ball = (cx, cy) => `
      <circle cx="${cx}" cy="${cy}" r="16" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>
      <path d="M ${cx - 10} ${cy - 6} Q ${cx} ${cy - 13} ${cx + 10} ${cy - 6}" fill="none" stroke="#ffd166" stroke-width="2.2" stroke-linecap="round"/>
    `;

    let scene = '';
    if (pos === 'under') scene = table + ball(130, 128);
    else if (pos === 'over') scene = table + ball(130, 70);
    else if (pos === 'beside') scene = table + ball(222, 130);
    else scene = ball(142, 76) + table;

    return wrapSvg(`
      <svg viewBox="0 0 260 158" width="252" height="153" role="img" aria-label="Lägesord med bord och boll" style="display:block;margin:0 auto">
        <rect x="0" y="144" width="260" height="14" fill="#e9c46a"/>
        ${scene}
      </svg>
    `);
  }

  function shapeSvg(kind) {
    const shapes = {
      circle: `<circle cx="130" cy="72" r="46" fill="#ff85ad" stroke="#be185d" stroke-width="3.5"/>`,
      triangle: `<polygon points="130,22 76,116 184,116" fill="#ffd166" stroke="#b45309" stroke-width="3.5" stroke-linejoin="round"/>`,
      square: `<rect x="84" y="26" width="92" height="92" rx="6" fill="#38bdf8" stroke="#0369a1" stroke-width="3.5"/>`,
      rectangle: `<rect x="54" y="38" width="152" height="68" rx="6" fill="#4ade80" stroke="#15803d" stroke-width="3.5"/>`,
      oval: `<ellipse cx="130" cy="72" rx="66" ry="38" fill="#c084fc" stroke="#6b21a8" stroke-width="3.5"/>`
    };
    return wrapSvg(`
      <svg viewBox="0 0 260 142" width="252" height="138" role="img" aria-label="Geometrisk form" style="display:block;margin:0 auto">
        ${shapes[kind] || shapes.circle}
      </svg>
    `);
  }

  function patternSvg(seq) {
    const boxes = seq.map((sym, idx) => {
      const x = 12 + idx * 54;
      const isQ = sym === '?';
      return `
        <rect x="${x}" y="18" width="46" height="48" rx="12" fill="${isQ ? '#fef3c7' : '#ffffff'}" stroke="${isQ ? '#f59e0b' : '#2f8f83'}" stroke-width="2.4"/>
        <text x="${x + 23}" y="51" text-anchor="middle" font-size="26" font-weight="700" fill="#b45309">${sym}</text>
      `;
    }).join('');
    return wrapSvg(`
      <svg viewBox="0 0 286 84" width="278" height="82" role="img" aria-label="Mönster" style="display:block;margin:0 auto">
        ${boxes}
      </svg>
    `);
  }

  function pictureCardSvg(emoji, caption = '', bg = '#ffffff') {
    return wrapSvg(`
      <svg viewBox="0 0 260 124" width="252" height="120" role="img" aria-label="Bildkort" style="display:block;margin:0 auto">
        <circle cx="130" cy="54" r="42" fill="${bg}" stroke="#2f8f83" stroke-width="2.5"/>
        <text x="130" y="70" text-anchor="middle" font-size="48">${emoji}</text>
        ${caption ? `<text x="130" y="114" text-anchor="middle" font-size="18" font-weight="700" fill="#1e4e48">${caption}</text>` : ''}
      </svg>
    `);
  }

  function colorSwatchSvg(hex, strokeHex) {
    return wrapSvg(`
      <svg viewBox="0 0 260 120" width="252" height="116" role="img" aria-label="Färgkort" style="display:block;margin:0 auto">
        <circle cx="130" cy="60" r="44" fill="${hex}" stroke="${strokeHex}" stroke-width="4"/>
      </svg>
    `);
  }

  function miniRoomSvg(room) {
    if (room === 'kitchen') {
      return wrapSvg(`
        <svg viewBox="0 0 280 155" width="272" height="150" role="img" aria-label="Kök med teknik och frukt" style="display:block;margin:0 auto">
          <rect x="0" y="0" width="280" height="115" fill="#f1faee"/>
          <rect x="0" y="115" width="280" height="40" fill="#e9c46a"/>
          <rect x="16" y="24" width="44" height="92" rx="5" fill="#fff" stroke="#475569" stroke-width="2"/>
          <line x1="16" y1="60" x2="60" y2="60" stroke="#64748b" stroke-width="1.8"/>
          <rect x="74" y="76" width="84" height="40" fill="#a8dadc" stroke="#457b9d" stroke-width="2"/>
          <rect x="96" y="54" width="32" height="22" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <rect x="103" y="45" width="8" height="10" rx="2" fill="#d97706"/>
          <rect x="114" y="45" width="8" height="10" rx="2" fill="#d97706"/>
          <rect x="176" y="92" width="84" height="8" rx="3" fill="#bc6c25"/>
          <line x1="186" y1="100" x2="186" y2="132" stroke="#603808" stroke-width="3"/>
          <line x1="250" y1="100" x2="250" y2="132" stroke="#603808" stroke-width="3"/>
          <circle cx="218" cy="84" r="8" fill="#e63946"/>
        </svg>
      `);
    }
    if (room === 'bedroom') {
      return wrapSvg(`
        <svg viewBox="0 0 280 155" width="272" height="150" role="img" aria-label="Sovrum med säng, nalle och dator" style="display:block;margin:0 auto">
          <rect x="0" y="0" width="280" height="115" fill="#ede9fe"/>
          <rect x="0" y="115" width="280" height="40" fill="#ddb892"/>
          <rect x="16" y="88" width="96" height="26" rx="5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
          <circle cx="52" cy="79" r="9" fill="#b08968" stroke="#6f4518" stroke-width="1.6"/>
          <rect x="142" y="86" width="120" height="8" rx="3" fill="#b08968"/>
          <line x1="152" y1="94" x2="152" y2="128" stroke="#7f5539" stroke-width="3"/>
          <line x1="252" y1="94" x2="252" y2="128" stroke="#7f5539" stroke-width="3"/>
          <rect x="164" y="54" width="46" height="29" rx="3" fill="#334155"/>
          <rect x="168" y="58" width="38" height="21" rx="2" fill="#7dd3fc"/>
          <rect x="158" y="82" width="58" height="4" rx="2" fill="#64748b"/>
        </svg>
      `);
    }
    return wrapSvg(`
      <svg viewBox="0 0 280 155" width="272" height="150" role="img" aria-label="Vardagsrum med soffa, blomma och TV" style="display:block;margin:0 auto">
        <rect x="0" y="0" width="280" height="115" fill="#fef6e4"/>
        <rect x="0" y="115" width="280" height="40" fill="#d4a373"/>
        <polygon points="24,115 38,115 35,95 27,95" fill="#e07a5f"/>
        <circle cx="31" cy="84" r="9" fill="#2a9d8f"/>
        <rect x="52" y="78" width="86" height="36" rx="8" fill="#52796f" stroke="#2f3e46" stroke-width="2"/>
        <rect x="160" y="92" width="98" height="24" rx="4" fill="#9c6644"/>
        <rect x="174" y="44" width="68" height="42" rx="5" fill="#1e293b"/>
        <rect x="179" y="49" width="58" height="32" rx="3" fill="#38bdf8"/>
        <polygon points="203,58 203,72 215,65" fill="#fff"/>
      </svg>
    `);
  }

  /* =========================================================
     2. ÄMNESBANKER FÖR FÖRSKOLEKLASS (LGR22 & SKOLVERKET)
     ========================================================= */

  /* --- 1. MATTE (TIORAM, ANTAL, PLUS/MINUS, LÄGESORD & MÖNSTER) --- */
  const F_MATTE = [
    {
      cat: 'Matte 🌱 • Subitisering & Antal',
      q: 'Hur många äpplen ligger i tioramen?',
      a: '4',
      o: ['4', '3', '5', '6'],
      v: () => tenFrameSvg(4, '🍎'),
      how: { t: 'fact', tx: 'Översta raden har 5 rutor och här är 1 ruta tom: 5 − 1 = 4 äpplen.', tip: 'Se att det saknas 1 till 5!' }
    },
    {
      cat: 'Matte 🌱 • Subitisering & Antal',
      q: 'Hur många stjärnor ser du när hela översta raden är full?',
      a: '5',
      o: ['5', '4', '6', '10'],
      v: () => tenFrameSvg(5, '⭐'),
      how: { t: 'fact', tx: 'En hel rad i en tioram är alltid 5!', tip: 'Precis som fem fingrar på en hand.' }
    },
    {
      cat: 'Matte 🌱 • Subitisering & Antal',
      q: 'Hur många jordgubbar är det sammanlagt (5 + 2)?',
      a: '7',
      o: ['7', '6', '8', '5'],
      v: () => tenFrameSvg(7, '🍓'),
      how: { t: 'fact', tx: 'Översta raden är full (5) och i nedre raden ligger 2. 5 + 2 = 7!', tip: 'Börja på 5 och räkna vidare: 6, 7!' }
    },
    {
      cat: 'Matte 🌱 • Subitisering & Antal',
      q: 'Hur många katter ser du i tioramen?',
      a: '9',
      o: ['9', '8', '10', '7'],
      v: () => tenFrameSvg(9, '🐱'),
      how: { t: 'fact', tx: 'Hela tioramen har 10 rutor och bara 1 är tom: 10 − 1 = 9!', tip: 'Det fattas bara 1 till 10!' }
    },
    {
      cat: 'Matte 🌱 • Tiokompisar',
      q: 'Tiokompisar! Det är 6 bollar. Hur många saknas för att fylla tioramen (10)?',
      a: '4',
      o: ['4', '3', '5', '6'],
      v: () => tenFrameSvg(6, '⚽', 0, '', true),
      how: { t: 'fact', tx: 'Räkna de gula rutorna med frågetecken: 4 stycken. 6 och 4 är tiokompisar!', tip: '6 + 4 = 10!' }
    },
    {
      cat: 'Matte 🌱 • Tiokompisar',
      q: 'Tiokompisar! Det är 8 hjärtan. Hur många saknas till 10?',
      a: '2',
      o: ['2', '1', '3', '4'],
      v: () => tenFrameSvg(8, '❤️', 0, '', true),
      how: { t: 'fact', tx: 'Det är 2 gula rutor kvar till full tioram. 8 och 2 är tiokompisar!', tip: '8 + 2 = 10!' }
    },
    {
      cat: 'Matte 🌱 • Tiokompisar',
      q: 'Tiokompisar! Det är 7 solar. Hur många saknas till 10?',
      a: '3',
      o: ['3', '2', '4', '5'],
      v: () => tenFrameSvg(7, '☀️', 0, '', true),
      how: { t: 'fact', tx: '7 solar + 3 gula rutor = 10. 7 och 3 är tiokompisar!', tip: '7 + 3 = 10!' }
    },
    {
      cat: 'Matte 🌱 • Plus & Minus',
      q: '3 äpplen och 2 bananer. Hur många frukter blir det tillsammans?',
      a: '5',
      o: ['5', '4', '6', '3'],
      v: () => tenFrameSvg(3, '🍎', 2, '🍌'),
      how: { t: 'fact', tx: '3 äpplen + 2 bananer fyller hela översta raden = 5 frukter!', tip: '3 + 2 = 5!' }
    },
    {
      cat: 'Matte 🌱 • Plus & Minus',
      q: 'Du har 5 kakor och äter upp 2 stycken. Hur många kakor är kvar?',
      a: '3',
      o: ['3', '2', '4', '5'],
      v: () => groupItemsSvg('🍪', 5, 2),
      how: { t: 'fact', tx: '5 kakor minus 2 överkorsade kakor = 3 kakor kvar!', tip: '5 − 2 = 3!' }
    },
    {
      cat: 'Matte 🌱 • Plus & Minus',
      q: 'Det är 7 stjärnor och 3 försvinner. Hur många är kvar?',
      a: '4',
      o: ['4', '3', '5', '6'],
      v: () => groupItemsSvg('⭐', 7, 3),
      how: { t: 'fact', tx: '7 minus 3 överkorsade stjärnor = 4 stjärnor kvar!', tip: '7 − 3 = 4!' }
    },
    {
      cat: 'Matte 🌱 • Lägesord',
      q: 'Titta på bilden! Var ligger den röda bollen?',
      a: 'Under bordet',
      o: ['Under bordet', 'På (över) bordet', 'Bakom bordet', 'Bredvid bordet'],
      v: () => positionSvg('under'),
      how: { t: 'fact', tx: 'Bollen ligger på golvet under bordsskivan.', tip: 'Lägesord beskriver var saker finns!' }
    },
    {
      cat: 'Matte 🌱 • Lägesord',
      q: 'Titta på bilden! Var ligger den röda bollen nu?',
      a: 'På (över) bordet',
      o: ['På (över) bordet', 'Under bordet', 'Bredvid bordet', 'Bakom bordet'],
      v: () => positionSvg('over'),
      how: { t: 'fact', tx: 'Bollen ligger uppe på bordsskivan.', tip: 'På / ovanpå betyder att den vilar uppe på bordet!' }
    },
    {
      cat: 'Matte 🌱 • Lägesord',
      q: 'Titta på bilden! Var ligger bollen i förhållande till bordet?',
      a: 'Bredvid bordet',
      o: ['Bredvid bordet', 'Under bordet', 'På bordet', 'Inuti bordet'],
      v: () => positionSvg('beside'),
      how: { t: 'fact', tx: 'Bollen ligger vid sidan av – alltså bredvid – bordet.', tip: 'Bredvid = vid sidan av!' }
    },
    {
      cat: 'Matte 🌱 • Mönster & Logik',
      q: 'Fortsätt mönstret! Vilken symbol ska vara i den gula rutan?',
      a: '🔴',
      o: ['🔴', '🔵', '⭐', '🟢'],
      v: () => patternSvg(['🔴', '🔵', '🔴', '🔵', '?']),
      how: { t: 'fact', tx: 'Mönstret upprepar röd, blå, röd, blå – därför kommer röd (🔴) härnäst!', tip: 'Säg färgerna högt i takt!' }
    },
    {
      cat: 'Matte 🌱 • Mönster & Logik',
      q: 'Fortsätt mönstret! Vad kommer efter äpple, äpple, banan, äpple...?',
      a: '🍎',
      o: ['🍎', '🍌', '🍓', '🍊'],
      v: () => patternSvg(['🍎', '🍎', '🍌', '🍎', '?']),
      how: { t: 'fact', tx: 'Mönstret är två äpplen och en banan (🍎 🍎 🍌). Efter ett äpple kommer ett äpple till!', tip: '🍎 🍎 🍌 → 🍎 🍎 🍌!' }
    }
  ];

  /* --- 2. SNABB-ÖGA (SUBITISERING MED TÄRNINGSPRICKAR 1–6) --- */
  const F_SNABBOGA = [1, 2, 3, 4, 5, 6].map(n => {
    const opts = ['1', '2', '3', '4', '5', '6'].filter(x => x !== String(n)).slice(0, 3);
    opts.push(String(n));
    return {
      cat: 'Snabb-öga 🌱 • Subitisering',
      q: 'Se med snabb-ögat! Hur många prickar är det på tärningen?',
      a: String(n),
      o: opts,
      v: () => diceDotsSvg(n),
      how: {
        t: 'fact',
        tx: `Tärningsmönstret visar ${n} prickar – försök känna igen mönstret direkt utan att peka och räkna en i taget!`,
        tip: `Det är ${n} prickar!`
      }
    };
  });

  /* --- 3. BALANSVÅGEN (VISUELL JÄMVIKT MED SMÅ TAL 1–10) --- */
  const F_BALANS = [
    { left: 2, right: 5, ans: '3', o: ['3', '2', '4', '5'] },
    { left: 3, right: 5, ans: '2', o: ['2', '1', '3', '4'] },
    { left: 4, right: 6, ans: '2', o: ['2', '1', '3', '4'] },
    { left: 3, right: 7, ans: '4', o: ['4', '3', '5', '2'] },
    { left: 5, right: 8, ans: '3', o: ['3', '2', '4', '5'] },
    { left: 6, right: 10, ans: '4', o: ['4', '3', '5', '6'] }
  ].map(b => ({
    cat: 'Balansvågen 🌱 • Jämvikt',
    q: `Gör vågen lika tung på båda sidor! Hur många äpplen fattas i vänstra skålen (${b.left} + ? = ${b.right})?`,
    a: b.ans,
    o: b.o,
    v: () => balanceScaleSvg(b.left, b.right),
    how: {
      t: 'fact',
      tx: `För att vågen ska vara i jämvikt måste det vara ${b.right} äpplen på båda sidor. ${b.left} + ${b.ans} = ${b.right}!`,
      tip: `Räkna från ${b.left} upp till ${b.right}: ${b.ans} stycken!`
    }
  }));

  /* --- 4. FORMER (ERSÄTTER "FORM & BRÅK" UTAN BRÅKRÄKNING) --- */
  const F_FORMER = [
    {
      cat: 'Former 🌱 • Geometri',
      q: 'Vad heter den här runda formen som saknar hörn?',
      a: 'Cirkel',
      o: ['Cirkel', 'Triangel', 'Kvadrat', 'Rektangel'],
      v: () => shapeSvg('circle'),
      how: { t: 'fact', tx: 'En cirkel är helt rund och har 0 hörn – precis som ett hjul eller en boll!', tip: 'Cirkel = helt rund!' }
    },
    {
      cat: 'Former 🌱 • Geometri',
      q: 'Vad heter den här formen som har tre hörn och tre raka sidor?',
      a: 'Triangel',
      o: ['Triangel', 'Cirkel', 'Kvadrat', 'Rektangel'],
      v: () => shapeSvg('triangle'),
      how: { t: 'fact', tx: 'Tri betyder tre – en triangel har tre hörn och tre sidor.', tip: 'Räkna hörnen: 1, 2, 3 = Triangel!' }
    },
    {
      cat: 'Former 🌱 • Geometri',
      q: 'Vad heter den här fyrkanten där alla fyra sidor är lika långa?',
      a: 'Kvadrat',
      o: ['Kvadrat', 'Triangel', 'Cirkel', 'Rektangel'],
      v: () => shapeSvg('square'),
      how: { t: 'fact', tx: 'En kvadrat har fyra hörn och fyra sidor som är exakt lika långa.', tip: 'Kvadrat = fyrkant med lika långa sidor!' }
    },
    {
      cat: 'Former 🌱 • Geometri',
      q: 'Vad heter den här avlånga fyrkanten (som en dörr eller ett papper)?',
      a: 'Rektangel',
      o: ['Rektangel', 'Kvadrat', 'Cirkel', 'Triangel'],
      v: () => shapeSvg('rectangle'),
      how: { t: 'fact', tx: 'En rektangel har fyra hörn där två sidor är långa och två sidor är kortare.', tip: 'Lång fyrkant = Rektangel!' }
    },
    {
      cat: 'Former 🌱 • Geometri',
      q: 'Vad heter den här äggformade runda formen?',
      a: 'Oval',
      o: ['Oval', 'Kvadrat', 'Triangel', 'Rektangel'],
      v: () => shapeSvg('oval'),
      how: { t: 'fact', tx: 'En oval är en utdragen cirkel utan hörn – precis som ett ägg!', tip: 'Oval = äggformad!' }
    },
    {
      cat: 'Former 🌱 • Hörn & Sidor',
      q: 'Hur många hörn har en triangel?',
      a: '3 hörn',
      o: ['3 hörn', '0 hörn', '4 hörn', '5 hörn'],
      v: () => shapeSvg('triangle'),
      how: { t: 'fact', tx: 'Peka på spetsarna: 1 upptill och 2 nertill = 3 hörn!', tip: 'Triangel = tre hörn!' }
    },
    {
      cat: 'Former 🌱 • Hörn & Sidor',
      q: 'Hur många hörn har en kvadrat?',
      a: '4 hörn',
      o: ['4 hörn', '3 hörn', '0 hörn', '6 hörn'],
      v: () => shapeSvg('square'),
      how: { t: 'fact', tx: 'En kvadrat har 4 hörn och 4 lika långa sidor.', tip: 'Fyrkant = 4 hörn!' }
    },
    {
      cat: 'Former 🌱 • Hörn & Sidor',
      q: 'Hur många hörn har en cirkel?',
      a: '0 hörn',
      o: ['0 hörn', '1 hörn', '3 hörn', '4 hörn'],
      v: () => shapeSvg('circle'),
      how: { t: 'fact', tx: 'En cirkel är helt rund och har inga vassa hörn alls (0 hörn).', tip: 'Runt = 0 hörn!' }
    }
  ];

  /* --- 5. KLOCKAN (HEL TIMME MED ANALOG URTAVLA) --- */
  const F_KLOCKAN = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(h => {
    const wrong1 = h === 12 ? 1 : h + 1;
    const wrong2 = h === 1 ? 12 : h - 1;
    const wrong3 = h <= 6 ? h + 6 : h - 6;
    return {
      cat: 'Klockan 🌱 • Hel timme',
      q: 'Titta på den röda timvisaren! Vad är klockan?',
      a: `Klockan ${h}`,
      o: [`Klockan ${h}`, `Klockan ${wrong1}`, `Klockan ${wrong2}`, `Klockan ${wrong3}`],
      v: () => analogClockSvg(h),
      how: {
        t: 'fact',
        tx: `När den långa blå visaren pekar rakt upp på 12 och den korta röda pekar på ${h} är klockan ${h}!`,
        tip: `Den korta visaren pekar på siffran ${h}!`
      }
    };
  });

  /* --- 6. SVENSKA (BORNHOLMSMODELLEN: RIM, STAVELSER, SPRÅKLJUD & HÖRFÖRSTÅELSE) --- */
  const F_SVENSKA = [
    {
      cat: 'Svenska 🌱 • Första ljudet',
      q: 'Lyssna på ordet SOL. Vilken bokstav börjar SOL på?',
      a: 'S',
      o: ['S', 'M', 'L', 'K'],
      v: () => pictureCardSvg('☀️', 'S O L'),
      how: { t: 'fact', tx: 'Bornholmsmodellen: Säg ordet långsamt: Sss-o-l. Det första språkljudet är S!', tip: 'Sss som en orm = S!' }
    },
    {
      cat: 'Svenska 🌱 • Första ljudet',
      q: 'Vilken bokstav börjar ordet FISK på?',
      a: 'F',
      o: ['F', 'B', 'V', 'P'],
      v: () => pictureCardSvg('🐟', '_ I S K'),
      how: { t: 'fact', tx: 'Säg ordet: Fff-i-s-k. Det börjar på bokstaven F!', tip: 'F som i fisk och fågel!' }
    },
    {
      cat: 'Svenska 🌱 • Första ljudet',
      q: 'Vilken bokstav börjar ordet KATT på?',
      a: 'K',
      o: ['K', 'T', 'H', 'S'],
      v: () => pictureCardSvg('🐱', '_ A T T'),
      how: { t: 'fact', tx: 'K-a-t-t börjar på bokstaven K!', tip: 'K som i katt och ko!' }
    },
    {
      cat: 'Svenska 🌱 • Första ljudet',
      q: 'Vilken bokstav börjar ordet BIL på?',
      a: 'B',
      o: ['B', 'P', 'D', 'L'],
      v: () => pictureCardSvg('🚗', '_ I L'),
      how: { t: 'fact', tx: 'B-i-l börjar på bokstaven B!', tip: 'B som i bil, boll och banan!' }
    },
    {
      cat: 'Svenska 🌱 • Första ljudet',
      q: 'Vilken bokstav börjar ordet MÅNE på?',
      a: 'M',
      o: ['M', 'N', 'S', 'R'],
      v: () => pictureCardSvg('🌙', '_ Å N E'),
      how: { t: 'fact', tx: 'Mmm-åne börjar på bokstaven M!', tip: 'M som i måne och mamma!' }
    },
    {
      cat: 'Svenska 🌱 • Sista ljudet',
      q: 'Lyssna noga på slutet av ordet BIL. Vilken bokstav slutar BI-L på?',
      a: 'L',
      o: ['L', 'B', 'I', 'S'],
      v: () => pictureCardSvg('🚗', 'B I _'),
      how: { t: 'fact', tx: 'Säg ordet och håll kvar sista ljudet: bi-lll. Det slutar på L!', tip: 'Börjar på B, slutar på L!' }
    },
    {
      cat: 'Svenska 🌱 • Sista ljudet',
      q: 'Lyssna på slutet av ordet ORM. Vilken bokstav slutar OR-M på?',
      a: 'M',
      o: ['M', 'O', 'R', 'N'],
      v: () => pictureCardSvg('🐍', 'O R _'),
      how: { t: 'fact', tx: 'Säg ordet: or-mmm. Läpparna stängs på M!', tip: 'Börjar på O, slutar på M!' }
    },
    {
      cat: 'Svenska 🌱 • Rimord',
      q: 'Vilket ord rimmar på KATT?',
      a: 'Hatt 🎩',
      o: ['Hatt 🎩', 'Bil 🚗', 'Sol ☀️', 'Fisk 🐟'],
      v: () => pictureCardSvg('🐱', 'KATT'),
      how: { t: 'fact', tx: 'Ord som rimmar låter likadant på slutet: k-ATT och h-ATT!', tip: 'Katt – hatt – natt – skratt!' }
    },
    {
      cat: 'Svenska 🌱 • Rimord',
      q: 'Vilket ord rimmar på SOL?',
      a: 'Stol 🪑',
      o: ['Stol 🪑', 'Hus 🏠', 'Boll ⚽', 'Katt 🐱'],
      v: () => pictureCardSvg('☀️', 'SOL'),
      how: { t: 'fact', tx: 'S-OL och st-OL slutar på samma ljud (-ol)!', tip: 'Sol – stol – kjol!' }
    },
    {
      cat: 'Svenska 🌱 • Rimord',
      q: 'Vilket ord rimmar på BIL?',
      a: 'Pil 🏹',
      o: ['Pil 🏹', 'Båt ⛵', 'Tåg 🚂', 'Cykel 🚲'],
      v: () => pictureCardSvg('🚗', 'BIL'),
      how: { t: 'fact', tx: 'B-IL och p-IL rimmar eftersom båda slutar på -il!', tip: 'Bil – pil – mil – sil!' }
    },
    {
      cat: 'Svenska 🌱 • Rimord',
      q: 'Vilket ord rimmar på HUS?',
      a: 'Mus 🐭',
      o: ['Mus 🐭', 'Hund 🐶', 'Träd 🌲', 'Bok 📖'],
      v: () => pictureCardSvg('🏠', 'HUS'),
      how: { t: 'fact', tx: 'H-US och m-US låter likadant på slutet!', tip: 'Hus – mus – ljus – bus!' }
    },
    {
      cat: 'Svenska 🌱 • Stavelser',
      q: 'Klappa ordet BA-NAN. Hur många klapp (stavelser) har ordet?',
      a: '2 klapp (ba-nan)',
      o: ['2 klapp (ba-nan)', '1 klapp', '4 klapp', '5 klapp'],
      v: () => pictureCardSvg('🍌', 'BA - NAN'),
      how: { t: 'fact', tx: 'Klappa händerna för varje del: BA (klapp) – NAN (klapp) = 2 klapp!', tip: 'Klappa händerna samtidigt som du säger ordet!' }
    },
    {
      cat: 'Svenska 🌱 • Stavelser',
      q: 'Klappa ordet KRO-KO-DIL. Hur många klapp (stavelser) har ordet?',
      a: '3 klapp (kro-ko-dil)',
      o: ['3 klapp (kro-ko-dil)', '1 klapp', '2 klapp', '5 klapp'],
      v: () => pictureCardSvg('🐊', 'KRO - KO - DIL'),
      how: { t: 'fact', tx: 'KRO (1) – KO (2) – DIL (3) = 3 klapp!', tip: 'Långa ord har fler klapp än korta ord!' }
    },
    {
      cat: 'Svenska 🌱 • Stora & små bokstäver',
      q: 'Vilken liten bokstav hör ihop med stora A?',
      a: 'a',
      o: ['a', 'e', 'o', 'b'],
      how: { t: 'fact', tx: 'Stora A (versal) och lilla a (gemen) är samma bokstav.', tip: 'A – a!' }
    },
    {
      cat: 'Svenska 🌱 • Stora & små bokstäver',
      q: 'Vilken liten bokstav hör ihop med stora B?',
      a: 'b',
      o: ['b', 'd', 'p', 'q'],
      how: { t: 'fact', tx: 'Lilla b har magen åt höger – precis som stora B har sina två magar åt höger!', tip: 'B och b har magen åt samma håll!' }
    },
    {
      cat: 'Svenska 🌱 • Motsatsord',
      q: 'Vad är motsatsen till STOR?',
      a: 'Liten',
      o: ['Liten', 'Hög', 'Snabb', 'Varm'],
      how: { t: 'fact', tx: 'Motsatsord betyder tvärtom: stor och liten!', tip: 'En elefant är stor, en myra är liten.' }
    },
    {
      cat: 'Svenska 🌱 • Hörförståelse',
      q: 'Lyssna på berättelsen (tryck gärna på Läs upp): ”Maja tar på sig gummistövlar och regnjacka innan hon går ut.” Hur är vädret ute?',
      a: 'Det regnar 🌧️',
      o: ['Det regnar 🌧️', 'Det är strålande sol och badväder 🏖️', 'Det är snöstorm ❄️', 'Det är natt och läggdags 🌙'],
      v: () => pictureCardSvg('☔'),
      how: { t: 'fact', tx: 'Gummistövlar och regnjacka använder man när det regnar ute!', tip: 'Gummistövlar skyddar fötterna mot vattenpölar!' }
    }
  ];

  /* --- 7. NO & NATUR --- */
  const F_NO = [
    {
      cat: 'NO & Natur 🌱',
      q: 'Vilken årstid är det när snön faller och man kan åka pulka?',
      a: 'Vinter ❄️',
      o: ['Vinter ❄️', 'Sommar ☀️', 'Vår 🌱', 'Höst 🍂'],
      v: () => pictureCardSvg('⛄', 'VINTER'),
      how: { t: 'fact', tx: 'På vintern är det kallt ute och vattnet fryser till snö och is.', tip: 'De fyra årstiderna är vår, sommar, höst och vinter.' }
    },
    {
      cat: 'NO & Natur 🌱',
      q: 'Vilken årstid är det när löven blir gula och röda och faller från träden?',
      a: 'Höst 🍂',
      o: ['Höst 🍂', 'Sommar ☀️', 'Vår 🌱', 'Vinter ❄️'],
      v: () => pictureCardSvg('🍁', 'HÖST'),
      how: { t: 'fact', tx: 'På hösten blir det svalare och lövträden släpper sina löv inför vintern.', tip: 'På hösten mognar också äpplen och svamp!' }
    },
    {
      cat: 'NO & Natur 🌱',
      q: 'Vilken årstid kommer efter vintern när snön smälter och tussilagon blommar?',
      a: 'Vår 🌱',
      o: ['Vår 🌱', 'Höst 🍂', 'Vinter ❄️', 'Sommar ☀️'],
      v: () => pictureCardSvg('🌼', 'VÅR'),
      how: { t: 'fact', tx: 'På våren blir dagarna ljusare och varmare, och flyttfåglarna kommer tillbaka.', tip: 'Vinter → Vår → Sommar → Höst!' }
    },
    {
      cat: 'NO & Natur 🌱',
      q: 'Vilket djur i svenska skogen sover i ett ide hela vintern?',
      a: 'Björnen 🐻',
      o: ['Björnen 🐻', 'Älgen 🫎', 'Räven 🦊', 'Haren 🐇'],
      v: () => pictureCardSvg('🐻'),
      how: { t: 'fact', tx: 'Björnen och igelkotten sover i ide på vintern när det är svårt att hitta mat.', tip: 'Älgen, räven och haren är vakna hela vintern!' }
    },
    {
      cat: 'NO & Natur 🌱',
      q: 'Vad händer med vatten om man ställer in det i frysen där det är minusgrader?',
      a: 'Det fryser till is 🧊',
      o: ['Det fryser till is 🧊', 'Det börjar koka', 'Det försvinner direkt', 'Det blir till sand'],
      v: () => pictureCardSvg('🧊'),
      how: { t: 'fact', tx: 'När vatten blir kallare än 0 grader fryser det till fast is.', tip: 'När isen blir varm igen smälter den tillbaka till vatten!' }
    },
    {
      cat: 'NO & Natur 🌱',
      q: 'Vilket sinne använder du med ögonen när du tittar på en regnbåge?',
      a: 'Synen 👀',
      o: ['Synen 👀', 'Hörseln 👂', 'Lukten 👃', 'Smaken 👅'],
      v: () => pictureCardSvg('🌈'),
      how: { t: 'fact', tx: 'Med ögonen ser vi färger och former – det kallas synen.', tip: 'De fem sinnena är syn, hörsel, lukt, smak och känsel!' }
    }
  ];

  /* --- 8. SO & TRAFIK --- */
  const F_SO = [
    {
      cat: 'SO & Trafik 🚦',
      q: 'Vad betyder det när trafikljuset lyser RÖTT vid övergångsstället?',
      a: 'Stanna och vänta 🛑',
      o: ['Stanna och vänta 🛑', 'Spring fort över', 'Cykla rakt ut', 'Blunda och gå'],
      v: () => pictureCardSvg('🚦'),
      how: { t: 'fact', tx: 'Röd gubbe betyder STOPP – stanna på trottoaren och vänta tills det blir grönt!', tip: 'Rött = Stopp, Grönt = Gå (titta alltid åt båda hållen ändå)!' }
    },
    {
      cat: 'SO & Trafik 🚦',
      q: 'Vad ska du alltid ha på huvudet när du cyklar eller åker sparkcykel?',
      a: 'Cykelhjälm 🪖',
      o: ['Cykelhjälm 🪖', 'Keps', 'Solglasögon', 'Hörlurar'],
      v: () => pictureCardSvg('🚲'),
      how: { t: 'fact', tx: 'Cykelhjälmen skyddar huvudet om man ramlar – i Sverige är det lag på hjälm för alla barn upp till 15 år!', tip: 'Spänn hakbandet lagom hårt under hakan!' }
    },
    {
      cat: 'SO & Trafik 🚦',
      q: 'Varför ska man ha reflex på jackan när det är mörkt ute?',
      a: 'Så att bilar ser dig på långt håll ✨',
      o: ['Så att bilar ser dig på långt håll ✨', 'För att hålla sig varm', 'För att springa snabbare', 'För att det ska regna mindre'],
      how: { t: 'fact', tx: 'En reflex studsar tillbaka bilens strålkastarljus så att föraren ser dig redan på 125 meters håll!', tip: 'Utan reflex syns man först på 20–30 meters håll.' }
    },
    {
      cat: 'SO & Trafik 🚦',
      q: 'Hur är man en bra kompis i skolan och på förskolan?',
      a: 'Lyssnar, delar med sig och låter alla vara med ❤️',
      o: [
        'Lyssnar, delar med sig och låter alla vara med ❤️',
        'Tar alla leksaker själv',
        'Säger att ingen annan får leka',
        'Knuffas i kön'
      ],
      how: { t: 'fact', tx: 'En bra kompis är snäll, lyssnar och hjälper till om någon är ledsen eller utanför.', tip: 'Alla barn har rätt att känna sig trygga i skolan!' }
    }
  ];

  /* --- 9. TEKNIK --- */
  const F_TEKNIK = [
    {
      cat: 'Teknik 🌱 • Hitta tekniken',
      q: 'Titta i vardagsrummet! Soffan och blomman är inte teknik. Vilken sak i rummet är TEKNIK?',
      a: 'TV:n 📺',
      o: ['TV:n 📺', 'Soffan 🛋️', 'Blomman 🪴', 'Golvet'],
      v: () => miniRoomSvg('living'),
      how: { t: 'fact', tx: 'TV:n på bänken är teknik som använder el för att visa bild och spela ljud.', tip: 'Soffan och blomman är möbler och växter!' }
    },
    {
      cat: 'Teknik 🌱 • Hitta tekniken',
      q: 'Titta i köket! Träbordet och äpplet är inte teknik. Vilken sak på bilden är TEKNIK?',
      a: 'Brödrosten & Kylskåpet',
      o: ['Brödrosten & Kylskåpet', 'Äpplet & Träbordet', 'Bara äpplet', 'Bara träbordet'],
      v: () => miniRoomSvg('kitchen'),
      how: { t: 'fact', tx: 'Kylskåpet (som håller maten kall) och den röda brödrosten är köksteknik!', tip: 'Äpplet växer på ett träd i naturen.' }
    },
    {
      cat: 'Teknik 🌱 • Hitta tekniken',
      q: 'Titta i sovrummet! Sängen och nallen är inte teknik. Vilken sak på skrivbordet är TEKNIK?',
      a: 'Datorn 💻',
      o: ['Datorn 💻', 'Nallen 🧸', 'Sängen 🛏️', 'Golvet'],
      v: () => miniRoomSvg('bedroom'),
      how: { t: 'fact', tx: 'Datorn på skrivbordet är teknik med skärm och tangentbord.', tip: 'Nallen är ett mjukt gosedjur!' }
    },
    {
      cat: 'Teknik 🌱 • Vardagsteknik',
      q: 'Vilken av dessa saker är TEKNIK som människor uppfunnit och byggt?',
      a: 'En cykel 🚲',
      o: ['En cykel 🚲', 'En kotte 🌲', 'En sten 🪨', 'Ett moln ☁️'],
      how: { t: 'fact', tx: 'Cykeln har hjul, kedja, styre och broms – smart teknik som tar oss fram snabbt!', tip: 'Kotte, sten och moln finns i naturen.' }
    },
    {
      cat: 'Teknik 🌱 • Vardagsteknik',
      q: 'Vilket verktyg använder du för att klippa papper i skolan?',
      a: 'En sax ✂️',
      o: ['En sax ✂️', 'En sked 🥄', 'En pensel 🖌️', 'Ett suddgummi'],
      v: () => pictureCardSvg('✂️'),
      how: { t: 'fact', tx: 'Saxen är ett smart tekniskt verktyg med två vassa blad som möts när du klämmer ihop handtagen.', tip: 'Håll alltid saxen med spetsen nedåt när du går med den!' }
    }
  ];

  /* --- 10. ENGELSKA --- */
  const F_ENGELSKA = [
    {
      cat: 'Engelska 🌱 • Djur',
      q: 'Vad heter HUND på engelska?',
      a: 'Dog 🐶',
      o: ['Dog 🐶', 'Cat 🐱', 'Fish 🐟', 'Bird 🐦'],
      v: () => pictureCardSvg('🐶'),
      how: { t: 'fact', tx: 'Hund heter dog på engelska (uttalas dågg).', tip: 'Dog = hund, Cat = katt!' }
    },
    {
      cat: 'Engelska 🌱 • Djur',
      q: 'Vad heter KATT på engelska?',
      a: 'Cat 🐱',
      o: ['Cat 🐱', 'Dog 🐶', 'Horse 🐴', 'Pig 🐷'],
      v: () => pictureCardSvg('🐱'),
      how: { t: 'fact', tx: 'Katt heter cat på engelska (uttalas kätt).', tip: 'Nästan som på svenska!' }
    },
    {
      cat: 'Engelska 🌱 • Färger',
      q: 'Vilken färg är RED på engelska?',
      a: 'Röd',
      o: ['Röd', 'Blå', 'Gul', 'Grön'],
      v: () => colorSwatchSvg('#ef4444', '#991b1b'),
      how: { t: 'fact', tx: 'Red betyder röd på engelska.', tip: 'Red = röd!' }
    },
    {
      cat: 'Engelska 🌱 • Färger',
      q: 'Vilken färg är BLUE på engelska?',
      a: 'Blå',
      o: ['Blå', 'Röd', 'Gul', 'Grön'],
      v: () => colorSwatchSvg('#3b82f6', '#1d4ed8'),
      how: { t: 'fact', tx: 'Blue betyder blå på engelska (uttalas blo).', tip: 'Blue = blå som himlen!' }
    },
    {
      cat: 'Engelska 🌱 • Räkna 1–5',
      q: 'Hur många äpplen är THREE apples?',
      a: '3 (tre)',
      o: ['3 (tre)', '1 (ett)', '2 (två)', '5 (fem)'],
      v: () => tenFrameSvg(3, '🍎'),
      how: { t: 'fact', tx: 'One (1), two (2), three (3) – three betyder tre!', tip: '1 = one, 2 = two, 3 = three!' }
    },
    {
      cat: 'Engelska 🌱 • Hälsa',
      q: 'Vad säger man när man säger HEJ på engelska?',
      a: 'Hello 👋',
      o: ['Hello 👋', 'Good night 🌙', 'Thank you 🙏', 'Apple 🍎'],
      v: () => pictureCardSvg('👋'),
      how: { t: 'fact', tx: 'Hello (eller Hi) betyder hej på engelska!', tip: 'Hello = Hej!' }
    }
  ];

  /* --- 11. FRANSKA (SNÄLLA NYBÖRJARÖVNINGAR MED BILDSTÖD) --- */
  const F_FRANSKA = [
    {
      cat: 'Franska 🌱 • Hälsa',
      q: 'Vad säger man när man säger HEJ på franska?',
      a: 'Bonjour 👋',
      o: ['Bonjour 👋', 'Merci 🙏', 'Chat 🐱', 'Pomme 🍎'],
      v: () => pictureCardSvg('👋', 'BONJOUR'),
      how: { t: 'fact', tx: 'Bonjour (uttalas bånn-zjor) betyder god dag / hej på franska!', tip: 'Bonjour = Hej!' }
    },
    {
      cat: 'Franska 🌱 • Artighet',
      q: 'Vad betyder MERCI på franska?',
      a: 'Tack 🙏',
      o: ['Tack 🙏', 'Hejdå 👋', 'God natt 🌙', 'Vatten 💧'],
      v: () => pictureCardSvg('🙏', 'MERCI'),
      how: { t: 'fact', tx: 'Merci (uttalas mär-si) betyder tack på franska.', tip: 'Merci = Tack!' }
    },
    {
      cat: 'Franska 🌱 • Hälsa',
      q: 'Vad säger man när man vinkar HEJDÅ på franska?',
      a: 'Au revoir 👋',
      o: ['Au revoir 👋', 'Bonjour ☀️', 'Oui 👍', 'Maman ❤️'],
      v: () => pictureCardSvg('👋', 'AU REVOIR'),
      how: { t: 'fact', tx: 'Au revoir (uttalas å röv-voar) betyder hejdå!', tip: 'Au revoir = Hejdå!' }
    },
    {
      cat: 'Franska 🌱 • Vardagsord',
      q: 'Vad betyder OUI på franska?',
      a: 'Ja 👍',
      o: ['Ja 👍', 'Nej 👎', 'Katt 🐱', 'Blå 🔵'],
      how: { t: 'fact', tx: 'Oui (uttalas oi/vi) betyder ja, och non (uttalas nånn) betyder nej!', tip: 'Oui = Ja, Non = Nej!' }
    },
    {
      cat: 'Franska 🌱 • Djur',
      q: 'Vilket djur är UN CHAT på franska?',
      a: 'Katt 🐱',
      o: ['Katt 🐱', 'Hund 🐶', 'Fisk 🐟', 'Häst 🐴'],
      v: () => pictureCardSvg('🐱', 'UN CHAT'),
      how: { t: 'fact', tx: 'Chat (uttalas sja – t:et på slutet är stumt!) betyder katt på franska.', tip: 'Chat = Katt!' }
    },
    {
      cat: 'Franska 🌱 • Djur',
      q: 'Vilket djur är UN CHIEN på franska?',
      a: 'Hund 🐶',
      o: ['Hund 🐶', 'Katt 🐱', 'Fågel 🐦', 'Björn 🐻'],
      v: () => pictureCardSvg('🐶', 'UN CHIEN'),
      how: { t: 'fact', tx: 'Chien (uttalas sjäng) betyder hund på franska.', tip: 'Chien = Hund, Chat = Katt!' }
    },
    {
      cat: 'Franska 🌱 • Djur',
      q: 'Vilket djur simmar i vattnet och heter POISSON på franska?',
      a: 'Fisk 🐟',
      o: ['Fisk 🐟', 'Häst 🐴', 'Katt 🐱', 'Fågel 🐦'],
      v: () => pictureCardSvg('🐟', 'POISSON'),
      how: { t: 'fact', tx: 'Poisson (uttalas poa-sånn) betyder fisk på franska.', tip: 'Poisson = Fisk!' }
    },
    {
      cat: 'Franska 🌱 • Djur',
      q: 'Vilket djur är UN CHEVAL på franska?',
      a: 'Häst 🐴',
      o: ['Häst 🐴', 'Hund 🐶', 'Katt 🐱', 'Fisk 🐟'],
      v: () => pictureCardSvg('🐴', 'UN CHEVAL'),
      how: { t: 'fact', tx: 'Cheval (uttalas sjö-vall) betyder häst på franska.', tip: 'Un cheval = En häst!' }
    },
    {
      cat: 'Franska 🌱 • Färger',
      q: 'Vilken färg är ROUGE på franska?',
      a: 'Röd',
      o: ['Röd', 'Blå', 'Gul', 'Grön'],
      v: () => colorSwatchSvg('#ef4444', '#991b1b'),
      how: { t: 'fact', tx: 'Rouge (uttalas rozj) betyder röd på franska.', tip: 'Rouge = Röd!' }
    },
    {
      cat: 'Franska 🌱 • Färger',
      q: 'Vilken färg är BLEU på franska?',
      a: 'Blå',
      o: ['Blå', 'Röd', 'Gul', 'Grön'],
      v: () => colorSwatchSvg('#3b82f6', '#1d4ed8'),
      how: { t: 'fact', tx: 'Bleu (uttalas blö) betyder blå på franska.', tip: 'Bleu = Blå!' }
    },
    {
      cat: 'Franska 🌱 • Färger',
      q: 'Vilken solig färg är JAUNE på franska?',
      a: 'Gul',
      o: ['Gul', 'Blå', 'Röd', 'Grön'],
      v: () => colorSwatchSvg('#facc15', '#ca8a04'),
      how: { t: 'fact', tx: 'Jaune (uttalas zjån) betyder gul på franska.', tip: 'Jaune = Gul som solen!' }
    },
    {
      cat: 'Franska 🌱 • Färger',
      q: 'Vilken färg är VERT på franska?',
      a: 'Grön',
      o: ['Grön', 'Gul', 'Röd', 'Blå'],
      v: () => colorSwatchSvg('#22c55e', '#15803d'),
      how: { t: 'fact', tx: 'Vert (uttalas vär) betyder grön på franska.', tip: 'Vert = Grön som gräset!' }
    },
    {
      cat: 'Franska 🌱 • Räkna 1–5',
      q: 'Hur många äpplen är TROIS pommes på franska?',
      a: '3 (tre)',
      o: ['3 (tre)', '1 (ett)', '2 (två)', '5 (fem)'],
      v: () => tenFrameSvg(3, '🍎'),
      how: { t: 'fact', tx: 'Un (1), deux (2), trois (3 – uttalas troa)! Trois betyder tre.', tip: 'Un, deux, trois = 1, 2, 3!' }
    },
    {
      cat: 'Franska 🌱 • Räkna 1–5',
      q: 'Hur många stjärnor är CINQ étoiles på franska?',
      a: '5 (fem)',
      o: ['5 (fem)', '2 (två)', '3 (tre)', '4 (fyra)'],
      v: () => tenFrameSvg(5, '⭐'),
      how: { t: 'fact', tx: 'Un (1), deux (2), trois (3), quatre (4), cinq (5 – uttalas sänk)!', tip: 'Cinq = 5!' }
    },
    {
      cat: 'Franska 🌱 • Frukt & Mat',
      q: 'Vilken frukt är UNE POMME på franska?',
      a: 'Äpple 🍎',
      o: ['Äpple 🍎', 'Banan 🍌', 'Jordgubbe 🍓', 'Apelsin 🍊'],
      v: () => pictureCardSvg('🍎', 'UNE POMME'),
      how: { t: 'fact', tx: 'Pomme (uttalas påmm) betyder äpple på franska.', tip: 'Une pomme = Ett äpple!' }
    },
    {
      cat: 'Franska 🌱 • Familj',
      q: 'Vilka är MAMAN och PAPA på franska?',
      a: 'Mamma och pappa ❤️',
      o: ['Mamma och pappa ❤️', 'Katt och hund 🐾', 'Sol och måne ☀️', 'Äpple och päron 🍏'],
      how: { t: 'fact', tx: 'Maman (ma-mann) och Papa (pa-pa) betyder mamma och pappa!', tip: 'Nästan precis som på svenska!' }
    }
  ];

  /* =========================================================
     3. FILTRERA BORT AVANCERADE ÄMNEN (ENDAST NÄR S.grade === 'f')
     ========================================================= */
  const HIDE_IN_F_RE = /robin|läsläxa|laslaxa|gånger|ganger|mult|table|pengar|money|växel|vaxel|grammatik|ordklass|stavning|geografi|historia|religion/i;

  function captureOriginals() {
    if (!origCatsSnapshot && typeof CATS !== 'undefined' && Array.isArray(CATS)) {
      origCatsSnapshot = CATS.map(c => ({
        id: c.id,
        t: c.t,
        desc: c.desc,
        keys: Array.isArray(c.keys) ? [...c.keys] : []
      }));
    }
    if (!origSubjSnapshot && typeof SUBJ !== 'undefined' && Array.isArray(SUBJ)) {
      origSubjSnapshot = SUBJ.map(pair => [...pair]);
    }
  }

  function getKeyLabel(k) {
    if (origSubjSnapshot) {
      const found = origSubjSnapshot.find(x => x[0] === k);
      if (found) return found[1];
    }
    if (typeof itemMeta === 'function') {
      const m = itemMeta(k);
      if (m && m.t) return m.t;
    }
    return '';
  }

  function applyGradeMenus() {
    captureOriginals();
    const fMode = isF();
    if (lastAppliedGrade === (fMode ? 'f' : '2')) return;
    lastAppliedGrade = fMode ? 'f' : '2';

    if (typeof CATS !== 'undefined' && Array.isArray(CATS) && origCatsSnapshot) {
      CATS.forEach(c => {
        const snap = origCatsSnapshot.find(s => s.id === c.id && s.t === c.t);
        if (!snap) return;
        if (fMode) {
          c.keys = snap.keys.filter(k => {
            if (HIDE_IN_F_RE.test(k)) return false;
            const lbl = getKeyLabel(k);
            if (lbl && HIDE_IN_F_RE.test(lbl)) return false;
            return true;
          });
          if (c.id === 'math' || /matte/i.test(c.t || '')) {
            c.desc = 'Antal, tioramar, klockan, former & snabb-öga';
          } else if (c.id === 'lang' || /språk/i.test(c.t || '')) {
            c.desc = 'Teckenspråk, engelska och lekfull franska med bildstöd';
          }
        } else {
          c.keys = [...snap.keys];
          c.desc = snap.desc;
        }
      });
    }

    if (typeof SUBJ !== 'undefined' && Array.isArray(SUBJ) && origSubjSnapshot) {
      SUBJ.length = 0;
      origSubjSnapshot.forEach(pair => {
        if (fMode) {
          if (HIDE_IN_F_RE.test(pair[0]) || HIDE_IN_F_RE.test(pair[1])) return;
        }
        const copy = [...pair];
        if (fMode && /form\s*&\s*bråk/i.test(copy[1])) {
          copy[1] = '📐 Former';
        }
        SUBJ.push(copy);
      });
    }
  }

  /* =========================================================
     4. KOPPLA IN FÖRSKOLEKLASS-GENERATORERNA (KLASS 2 ORÖRD)
     ========================================================= */
  function buildQuestion(item, defaultBadge) {
    const shufFn = typeof shuf === 'function' ? shuf : (a => a.slice().sort(() => Math.random() - 0.5));
    const out = {
      badge: item.cat || defaultBadge,
      q: item.q,
      a: item.a,
      o: shufFn([...item.o]),
      how: item.how
    };
    if (item.v) out.v = item.v();
    return out;
  }

  function wrapGenerator(key, bank, defaultBadge) {
    if (typeof GEN === 'undefined') return;
    const orig = GEN[key];
    GEN[key] = function (...args) {
      if (isF()) {
        return buildQuestion(pickFrom(bank, key), defaultBadge);
      }
      return typeof orig === 'function' ? orig.apply(this, args) : buildQuestion(pickFrom(bank, key), defaultBadge);
    };
  }

  wrapGenerator('matte', F_MATTE, 'Matte 🌱');
  wrapGenerator('svenska', F_SVENSKA, 'Svenska 🌱');
  wrapGenerator('no', F_NO, 'NO & Natur 🌱');
  wrapGenerator('so', F_SO, 'SO & Trafik 🌱');
  wrapGenerator('teknik', F_TEKNIK, 'Teknik 🌱');
  wrapGenerator('engelska', F_ENGELSKA, 'Engelska 🌱');
  wrapGenerator('franska', F_FRANSKA, 'Franska 🌱');

  /* Dedikerade nycklar för Snabb-öga och Balansvågen i Förskoleklass */
  if (typeof GEN !== 'undefined') {
    GEN['f_snabb'] = () => buildQuestion(pickFrom(F_SNABBOGA, 'snabb'), 'Snabb-öga 🌱');
    GEN['f_balans'] = () => buildQuestion(pickFrom(F_BALANS, 'balans'), 'Balansvågen 🌱');

    Object.keys(GEN).forEach(k => {
      if (k === 'f_snabb' || k === 'f_balans') return;
      if (typeof GEN[k] !== 'function') return;

      if (/form|shape|geom|brak|bråk/i.test(k)) {
        const origForm = GEN[k];
        GEN[k] = function (...args) {
          if (isF()) return buildQuestion(pickFrom(F_FORMER, 'former'), 'Former 🌱');
          return origForm.apply(this, args);
        };
      } else if (/klock|clock|time/i.test(k)) {
        const origClock = GEN[k];
        GEN[k] = function (...args) {
          if (isF()) return buildQuestion(pickFrom(F_KLOCKAN, 'klockan'), 'Klockan 🌱');
          return origClock.apply(this, args);
        };
      } else if (/snabb|subit|eye/i.test(k)) {
        const origSnabb = GEN[k];
        GEN[k] = function (...args) {
          if (isF()) return buildQuestion(pickFrom(F_SNABBOGA, 'snabb'), 'Snabb-öga 🌱');
          return origSnabb.apply(this, args);
        };
      } else if (/balans|balance|vag/i.test(k)) {
        const origBalans = GEN[k];
        GEN[k] = function (...args) {
          if (isF()) return buildQuestion(pickFrom(F_BALANS, 'balans'), 'Balansvågen 🌱');
          return origBalans.apply(this, args);
        };
      } else if (/robin|läs|las/i.test(k)) {
        const origRobin = GEN[k];
        GEN[k] = function (...args) {
          if (isF()) return buildQuestion(pickFrom(F_SVENSKA, 'svenska'), 'Svenska 🌱');
          return origRobin.apply(this, args);
        };
      } else if (/gånger|ganger|mult|table|pengar|money|växel|vaxel/i.test(k)) {
        const origAdv = GEN[k];
        GEN[k] = function (...args) {
          if (isF()) return buildQuestion(pickFrom(F_MATTE, 'matte'), 'Matte 🌱');
          return origAdv.apply(this, args);
        };
      } else if (/geografi|historia|religion/i.test(k)) {
        const origSoSub = GEN[k];
        GEN[k] = function (...args) {
          if (isF()) return buildQuestion(pickFrom(F_SO, 'so'), 'SO & Trafik 🌱');
          return origSoSub.apply(this, args);
        };
      }
    });

    /* I Förskoleklass: håll Teckenspråk till bokstäver, vardagsord & tal 1–10 */
    if (typeof GEN['teckensprak'] === 'function') {
      const origSts = GEN['teckensprak'];
      GEN['teckensprak'] = function (...args) {
        let q = origSts.apply(this, args);
        if (isF()) {
          for (let i = 0; i < 16; i++) {
            const numVal = parseInt(String(q && q.a).trim(), 10);
            if (isNaN(numVal) || numVal <= 10) break;
            q = origSts.apply(this, args);
          }
        }
        return q;
      };
    }
  }

  /* Om Snabb-öga eller Balansvågen är egna minispelsvyer i Klass 2, dirigera dem till F-klass-quizet när isF() är true */
  const _origGo = window.go;
  if (typeof _origGo === 'function') {
    window.go = function (target, ...rest) {
      if (isF() && typeof target === 'string') {
        if (/snabb|subit/i.test(target) && typeof window.start === 'function') {
          return window.start('f_snabb');
        }
        if (/balans|balance/i.test(target) && typeof window.start === 'function') {
          return window.start('f_balans');
        }
      }
      return _origGo.call(this, target, ...rest);
    };
  }

  /* =========================================================
     5. UI-ANPASSNING (DÖLJ AVANCERADE KNAPPAR & BYT ETIKETT PÅ FORM)
     ========================================================= */
  function syncPreschoolUi() {
    applyGradeMenus();
    const app = document.getElementById('app');
    if (!app) return;

    const isParent = typeof window.CSYNC !== 'undefined' && window.CSYNC.getRole && window.CSYNC.getRole() === 'parent';
    const fMode = isF() && !isParent;

    app.querySelectorAll('button').forEach(btn => {
      if (btn.closest('#student-grade-card')) return;
      const txt = btn.textContent || '';

      if (HIDE_IN_F_RE.test(txt)) {
        btn.style.display = fMode ? 'none' : '';
      } else if (/form\s*&\s*bråk/i.test(txt) && fMode) {
        btn.innerHTML = '📐 Former';
        btn.dataset.fRenamedForm = '1';
      } else if (btn.dataset.fRenamedForm === '1' && !fMode) {
        btn.innerHTML = '📐 Form & bråk';
        delete btn.dataset.fRenamedForm;
      }
    });

    app.querySelectorAll('.small, p, div').forEach(el => {
      if (el.children.length > 0) return;
      const t = el.textContent || '';
      if (fMode && /siffror,\s*klockan,\s*pengar,\s*form\s*&\s*gångertabellen/i.test(t)) {
        el.textContent = 'Antal, tioramar, klockan, former & snabb-öga';
        el.dataset.fRenamedDesc = '1';
      } else if (!fMode && el.dataset.fRenamedDesc === '1') {
        el.textContent = 'Siffror, klockan, pengar, form & gångertabellen';
        delete el.dataset.fRenamedDesc;
      }
    });

    let pill = document.getElementById('grade-active-pill');
    if (!fMode) {
      if (pill) pill.remove();
      return;
    }

    if (!pill) {
      pill = document.createElement('div');
      pill.id = 'grade-active-pill';
      pill.style.cssText = 'text-align:center;margin:4px 0 6px';
      const topEl = app.querySelector('.top');
      if (topEl && topEl.nextSibling) {
        app.insertBefore(pill, topEl.nextSibling);
      }
    }

    pill.innerHTML = `<span style="display:inline-block;background:#d1fae5;color:#064e3b;border:2px solid #34d399;border-radius:999px;padding:3px 12px;font-size:13px;font-weight:700;box-shadow:0 2px 6px rgba(0,0,0,.15)">🌱 Förskoleklass</span>`;
  }

  applyGradeMenus();

  const _fOrigRender = window.render;
  if (typeof _fOrigRender === 'function') {
    window.render = function (...args) {
      applyGradeMenus();
      _fOrigRender.apply(this, args);
      syncPreschoolUi();
    };
  }
  setTimeout(syncPreschoolUi, 150);
})();
