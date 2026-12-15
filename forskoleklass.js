(function () {
  const pools = { matte: [], svenska: [], no: [], so: [], teknik: [] };

  function pickFrom(bank, key) {
    const recent = pools[key] || (pools[key] = []);
    let idx = Math.floor(Math.random() * bank.length);
    for (let tries = 0; tries < 18; tries++) {
      if (!recent.includes(idx)) break;
      idx = Math.floor(Math.random() * bank.length);
    }
    recent.push(idx);
    if (recent.length > Math.min(14, Math.floor(bank.length * 0.6))) {
      recent.shift();
    }
    return bank[idx];
  }

  function isF() {
    if (typeof window.isPreschoolClass === 'function') return window.isPreschoolClass();
    return typeof S !== 'undefined' && S && S.grade === 'f';
  }

  function wrapSvg(inner, maxW = 300) {
    return `
      <div class="sketch" style="max-width:${maxW}px;background:linear-gradient(180deg,#f8fffd 0%,#e6f6f2 100%);border:3px solid var(--acc);padding:8px">
        ${inner}
      </div>`;
  }

  /* =========================================================
     1. VISUELLA BILDSTÖD FÖR FÖRSKOLEKLASS (10-RAM, FORMER, MÖNSTER)
     ========================================================= */

  /* Pedagogisk 10-ram (5x2) som tränar taluppfattning & tiokompisar */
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

  /* Två grupper bredvid varandra (för subtraktion eller jämförelse) */
  function groupItemsSvg(emoji, total, crossed = 0) {
    const cols = Math.min(5, Math.max(total, 1));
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

  function shapeSvg(kind) {
    const shapes = {
      circle: `<circle cx="130" cy="72" r="46" fill="#ff85ad" stroke="#be185d" stroke-width="3.5"/>`,
      triangle: `<polygon points="130,22 76,116 184,116" fill="#ffd166" stroke="#b45309" stroke-width="3.5" stroke-linejoin="round"/>`,
      square: `<rect x="84" y="26" width="92" height="92" rx="6" fill="#38bdf8" stroke="#0369a1" stroke-width="3.5"/>`,
      rectangle: `<rect x="54" y="38" width="152" height="68" rx="6" fill="#4ade80" stroke="#15803d" stroke-width="3.5"/>`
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

  function pictureCardSvg(emoji, caption = '') {
    return wrapSvg(`
      <svg viewBox="0 0 260 124" width="252" height="120" role="img" aria-label="Bildkort" style="display:block;margin:0 auto">
        <circle cx="130" cy="54" r="42" fill="#ffffff" stroke="#2f8f83" stroke-width="2.5"/>
        <text x="130" y="70" text-anchor="middle" font-size="48">${emoji}</text>
        ${caption ? `<text x="130" y="114" text-anchor="middle" font-size="18" font-weight="700" fill="#1e4e48">${caption}</text>` : ''}
      </svg>
    `);
  }

  function miniRoomSvg(room) {
    if (room === 'kitchen') {
      return wrapSvg(`
        <svg viewBox="0 0 280 155" width="272" height="150" role="img" aria-label="Kök med teknik och frukt" style="display:block;margin:0 auto">
          <rect x="0" y="0" width="280" height="115" fill="#f1faee"/>
          <rect x="0" y="115" width="280" height="40" fill="#e9c46a"/>
          <!-- Kylskåp -->
          <rect x="16" y="24" width="44" height="92" rx="5" fill="#fff" stroke="#475569" stroke-width="2"/>
          <line x1="16" y1="60" x2="60" y2="60" stroke="#64748b" stroke-width="1.8"/>
          <!-- Brödrost på bänk -->
          <rect x="74" y="76" width="84" height="40" fill="#a8dadc" stroke="#457b9d" stroke-width="2"/>
          <rect x="96" y="54" width="32" height="22" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <rect x="103" y="45" width="8" height="10" rx="2" fill="#d97706"/>
          <rect x="114" y="45" width="8" height="10" rx="2" fill="#d97706"/>
          <!-- Träbord med äpple -->
          <rect x="176" y="92" width="84" height="8" rx="3" fill="#bc6c25"/>
          <line x1="186" y1="100" x2="186" y2="132" stroke="#603808" stroke-width="3"/>
          <line x1="250" y1="100" x2="250" y2="132" stroke="#603808" stroke-width="3"/>
          <circle cx="218" cy="84" r="8" fill="#e63946"/>
        </svg>
      `);
    }
    return wrapSvg(`
      <svg viewBox="0 0 280 155" width="272" height="150" role="img" aria-label="Vardagsrum med soffa, blomma och TV" style="display:block;margin:0 auto">
        <rect x="0" y="0" width="280" height="115" fill="#fef6e4"/>
        <rect x="0" y="115" width="280" height="40" fill="#d4a373"/>
        <!-- Blomma -->
        <polygon points="24,115 38,115 35,95 27,95" fill="#e07a5f"/>
        <circle cx="31" cy="84" r="9" fill="#2a9d8f"/>
        <!-- Soffa -->
        <rect x="52" y="78" width="86" height="36" rx="8" fill="#52796f" stroke="#2f3e46" stroke-width="2"/>
        <!-- TV på bänk -->
        <rect x="160" y="92" width="98" height="24" rx="4" fill="#9c6644"/>
        <rect x="174" y="44" width="68" height="42" rx="5" fill="#1e293b"/>
        <rect x="179" y="49" width="58" height="32" rx="3" fill="#38bdf8"/>
        <polygon points="203,58 203,72 215,65" fill="#fff"/>
      </svg>
    `);
  }

  /* =========================================================
     2. ÖVNINGSBANKER FÖR FÖRSKOLEKLASS (LGR22)
     ========================================================= */

  /* --- MATTE (HITTA MATEMATIKEN: ANTAL, 10-RAM, FORMER, MÖNSTER) --- */
  const F_MATTE = [
    {
      cat: 'Matte 🌱 • Räkna antal',
      q: 'Hur många äpplen ligger i tioramen?',
      a: '4',
      o: ['4', '3', '5', '6'],
      v: () => tenFrameSvg(4, '🍎'),
      how: { t: 'fact', tx: 'Räkna äpplena i den översta raden: 1, 2, 3, 4.', tip: 'En hel rad har 5 rutor – här är en ruta tom!' }
    },
    {
      cat: 'Matte 🌱 • Räkna antal',
      q: 'Hur många stjärnor ser du i tioramen?',
      a: '5',
      o: ['5', '4', '6', '10'],
      v: () => tenFrameSvg(5, '⭐'),
      how: { t: 'fact', tx: 'Hela översta raden är full – det är 5 stjärnor!', tip: 'Precis som fingrarna på en hand: 5!' }
    },
    {
      cat: 'Matte 🌱 • Räkna antal',
      q: 'Hur många jordgubbar är det sammanlagt (5 + 2)?',
      a: '7',
      o: ['7', '6', '8', '5'],
      v: () => tenFrameSvg(7, '🍓'),
      how: { t: 'fact', tx: 'Översta raden har 5 jordgubbar och undre raden har 2. 5 + 2 = 7!', tip: 'Börja räkna från 5 och fortsätt: 6, 7!' }
    },
    {
      cat: 'Matte 🌱 • Räkna antal',
      q: 'Hur många katter ser du i rutorna?',
      a: '9',
      o: ['9', '8', '10', '7'],
      v: () => tenFrameSvg(9, '🐱'),
      how: { t: 'fact', tx: 'Alla rutor utom en är fyllda. 10 minus 1 = 9!', tip: 'Det saknas bara 1 till 10!' }
    },
    {
      cat: 'Matte 🌱 • Tiokompisar',
      q: 'Tiokompisar! Det är 6 bollar. Hur många saknas för att det ska bli 10?',
      a: '4',
      o: ['4', '3', '5', '6'],
      v: () => tenFrameSvg(6, '⚽', 0, '', true),
      how: { t: 'fact', tx: 'Räkna de gula rutorna med frågetecken: 1, 2, 3, 4. 6 och 4 är tiokompisar!', tip: '6 + 4 = 10!' }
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
      q: 'Tiokompisar! Det är 5 solar i övre raden. Hur många saknas till 10?',
      a: '5',
      o: ['5', '4', '6', '10'],
      v: () => tenFrameSvg(5, '☀️', 0, '', true),
      how: { t: 'fact', tx: 'Hela nedre raden (5 rutor) är ledig. 5 + 5 = 10!', tip: 'Två händer med 5 fingrar på varje blir 10!' }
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
      q: '4 ballonger och 4 ballonger till. Hur många blir det dubbelt?',
      a: '8',
      o: ['8', '6', '7', '10'],
      v: () => tenFrameSvg(4, '🎈', 4, '🎈'),
      how: { t: 'fact', tx: 'Dubbelt av 4 är 4 + 4 = 8!', tip: 'Räkna alla ballongerna: 8!' }
    },
    {
      cat: 'Matte 🌱 • Former',
      q: 'Vad heter den här runda formen utan hörn?',
      a: 'Cirkel',
      o: ['Cirkel', 'Triangel', 'Kvadrat', 'Rektangel'],
      v: () => shapeSvg('circle'),
      how: { t: 'fact', tx: 'En cirkel är helt rund och har inga hörn alls – precis som ett hjul eller en boll!', tip: 'Cirkel = rund!' }
    },
    {
      cat: 'Matte 🌱 • Former',
      q: 'Vad heter den här formen som har tre hörn och tre sidor?',
      a: 'Triangel',
      o: ['Triangel', 'Cirkel', 'Kvadrat', 'Rektangel'],
      v: () => shapeSvg('triangle'),
      how: { t: 'fact', tx: 'Tri betyder tre – en triangel har tre hörn och tre raka sidor.', tip: 'Räkna hörnen: 1, 2, 3 = Triangel!' }
    },
    {
      cat: 'Matte 🌱 • Former',
      q: 'Vad heter den här formen där alla fyra sidor är lika långa?',
      a: 'Kvadrat',
      o: ['Kvadrat', 'Triangel', 'Cirkel', 'Rektangel'],
      v: () => shapeSvg('square'),
      how: { t: 'fact', tx: 'En kvadrat har fyra hörn och fyra sidor som är exakt lika långa.', tip: 'Kvadrat = fyrkant med lika långa sidor!' }
    },
    {
      cat: 'Matte 🌱 • Former',
      q: 'Vad heter den här avlånga fyrkanten (som en dörr eller ett papper)?',
      a: 'Rektangel',
      o: ['Rektangel', 'Kvadrat', 'Cirkel', 'Triangel'],
      v: () => shapeSvg('rectangle'),
      how: { t: 'fact', tx: 'En rektangel har fyra hörn där två sidor är långa och två sidor är kortare.', tip: 'Lång fyrkant = Rektangel!' }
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
    },
    {
      cat: 'Matte 🌱 • Begrepp',
      q: 'Vad är hälften av 6 godisbitar?',
      a: '3',
      o: ['3', '2', '4', '6'],
      v: () => groupItemsSvg('🍬', 6, 0),
      how: { t: 'fact', tx: 'Om två kompisar delar lika på 6 godisbitar får de 3 var. Hälften av 6 är 3!', tip: '3 + 3 = 6!' }
    },
    {
      cat: 'Matte 🌱 • Begrepp',
      q: 'Vilket tal kommer precis efter 7 när du räknar uppåt?',
      a: '8',
      o: ['8', '6', '9', '10'],
      how: { t: 'fact', tx: 'När vi räknar 5, 6, 7 kommer 8 direkt efter 7.', tip: 'Räkna: 5, 6, 7, 8!' }
    }
  ];

  /* --- SVENSKA (HITTA SPRÅKET: SPRÅKLJUD, RIM, STAVELSER & BOKSTÄVER) --- */
  const F_SVENSKA = [
    {
      cat: 'Svenska 🌱 • Första ljudet',
      q: 'Lyssna på ordet SOL. Vilken bokstav börjar SOL på?',
      a: 'S',
      o: ['S', 'M', 'L', 'K'],
      v: () => pictureCardSvg('☀️', 'S O L'),
      how: { t: 'fact', tx: 'Säg ordet långsamt: Sss-o-l. Det första ljudet är S!', tip: 'Sss som en orm = S!' }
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
      q: 'Vilken bokstav börjar ordet APELSIN på?',
      a: 'A',
      o: ['A', 'O', 'E', 'I'],
      v: () => pictureCardSvg('🍊', '_ P E L S I N'),
      how: { t: 'fact', tx: 'A-pelsin börjar på vokalen A!', tip: 'A som i apa och apelsin!' }
    },
    {
      cat: 'Svenska 🌱 • Första ljudet',
      q: 'Vilken bokstav börjar ordet ORM på?',
      a: 'O',
      o: ['O', 'A', 'U', 'Å'],
      v: () => pictureCardSvg('🐍', '_ R M'),
      how: { t: 'fact', tx: 'O-r-m börjar på bokstaven O!', tip: 'Forma munnen runt som ett O!' }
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
      how: { t: 'fact', tx: 'Klappa händerna för varje del: BA (klapp) – NAN (klapp) = 2 klapp!', tip: 'Prova att klappa händerna samtidigt som du säger ordet!' }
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
      how: { t: 'fact', tx: 'Stora A och lilla a är samma bokstav.', tip: 'A – a!' }
    },
    {
      cat: 'Svenska 🌱 • Stora & små bokstäver',
      q: 'Vilken liten bokstav hör ihop med stora B?',
      a: 'b',
      o: ['b', 'd', 'p', 'q'],
      how: { t: 'fact', tx: 'Lilla b har magen åt höger – precis som stora B har sina två magar åt höger!', tip: 'Kom ihåg: B och b har magen åt samma håll!' }
    },
    {
      cat: 'Svenska 🌱 • Stora & små bokstäver',
      q: 'Vilken liten bokstav hör ihop med stora M?',
      a: 'm',
      o: ['m', 'n', 'w', 'r'],
      how: { t: 'fact', tx: 'Stora M och lilla m har båda två bågar/ben.', tip: 'M – m som i mamma!' }
    },
    {
      cat: 'Svenska 🌱 • Motsatsord',
      q: 'Vad är motsatsen till STOR?',
      a: 'Liten',
      o: ['Liten', 'Hög', 'Snabb', 'Varm'],
      how: { t: 'fact', tx: 'Motsatsord betyder tvärtom: stor och liten!', tip: 'En elefant är stor, en myra är liten.' }
    },
    {
      cat: 'Svenska 🌱 • Motsatsord',
      q: 'Vad är motsatsen till VARM?',
      a: 'Kall',
      o: ['Kall', 'Solig', 'Mjuk', 'Glad'],
      how: { t: 'fact', tx: 'Motsatsen till varm är kall – som varm choklad och kall glass!', tip: 'Varm ↔ Kall!' }
    }
  ];

  /* --- NO & NATUR (ÅRSTIDER, DJUR, SINNEN & VATTEN) --- */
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
    },
    {
      cat: 'NO & Natur 🌱',
      q: 'Vilket djur lägger ägg och har fjädrar och vingar?',
      a: 'Fågeln 🐦',
      o: ['Fågeln 🐦', 'Hunden 🐶', 'Katten 🐱', 'Häst 🐴'],
      v: () => pictureCardSvg('🐦'),
      how: { t: 'fact', tx: 'Alla fåglar har fjädrar, näbb, två vingar och lägger ägg.', tip: 'Till exempel talgoxe, skata och and!' }
    },
    {
      cat: 'NO & Natur 🌱',
      q: 'Var ska man slänga ett bananskal eller äppelskrutt om man är ute i skogen?',
      a: 'Ta med det hem eller i soptunnan 🗑️',
      o: ['Ta med det hem eller i soptunnan 🗑️', 'Kasta det mitt på stigen', 'Gömma det under en sten', 'Slänga det i sjön'],
      how: { t: 'fact', tx: 'Vi skräpar aldrig ner i naturen – ta alltid med skräp och matrester till närmaste papperskorg eller kompost.', tip: 'Håll naturen ren för djuren!' }
    }
  ];

  /* --- SO & TRAFIK (SAMHÄLLE, TRAFIKREGLER & KAMRATSKAP) --- */
  const F_SO = [
    {
      cat: 'SO & Trafik 🚦',
      q: 'Vad betyder det när trafikljuset lyser RÖTT vid övergångsstället?',
      a: 'Stanna och vänta 🛑',
      o: ['Stanna och vänta 🛑', 'Spring fort över', 'Cykla rakt ut', 'Blunda och gå'],
      v: () => pictureCardSvg('🚦'),
      how: { t: 'fact', tx: 'Röd gubbe betyder STOPP – stanna på trottoaren och vänta tills det blir grönt!', tip: 'Rött = Stopp, Grönt = Gå (men titta alltid åt båda hållen ändå)!' }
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

  /* --- TEKNIK (VARDAGSTEKNIK FÖR FÖRSKOLEKLASS – FLERVAL UTAN STAVNING) --- */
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
      cat: 'Teknik 🌱 • Vardagsteknik',
      q: 'Vilken av dessa saker är TEKNIK som människor byggt?',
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
    },
    {
      cat: 'Teknik 🌱 • Vardagsteknik',
      q: 'Varför har en cykel runda hjul i stället för fyrkantiga?',
      a: 'För att runda hjul rullar lätt utan att studsa',
      o: [
        'För att runda hjul rullar lätt utan att studsa',
        'För att fyrkantiga hjul är för tunga',
        'För att runda hjul inte kan bli smutsiga',
        'För att cykeln ska kunna flyga'
      ],
      how: { t: 'fact', tx: 'Ett runt hjul har lika långt från mitten till marken hela tiden och rullar jämnt och lätt!', tip: 'Hjulet är en av världens smartaste uppfinningar!' }
    },
    {
      cat: 'Teknik 🌱 • Vardagsteknik',
      q: 'Vad gör du när du trycker på strömbrytaren (lampknappen) på väggen?',
      a: 'Släpper fram ström så lampan lyser 💡',
      o: [
        'Släpper fram ström så lampan lyser 💡',
        'Fyller rummet med vatten',
        'Öppnar ytterdörren',
        'Sätter på spisen'
      ],
      v: () => pictureCardSvg('💡'),
      how: { t: 'fact', tx: 'Strömbrytaren öppnar och stänger vägen för elektriciteten till lampan.', tip: 'Släck gärna lampan när du går ut ur ett rum!' }
    }
  ];

  /* =========================================================
     3. KOPPLA IN FÖRSKOLEKLASS-GENERATORERNA NÄR S.grade === 'f'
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
    GEN[key] = function () {
      if (isF()) {
        return buildQuestion(pickFrom(bank, key), defaultBadge);
      }
      return typeof orig === 'function' ? orig() : buildQuestion(pickFrom(bank, key), defaultBadge);
    };
  }

  wrapGenerator('matte', F_MATTE, 'Matte 🌱');
  wrapGenerator('svenska', F_SVENSKA, 'Svenska 🌱');
  wrapGenerator('no', F_NO, 'NO & Natur 🌱');
  wrapGenerator('so', F_SO, 'SO & Trafik 🌱');
  wrapGenerator('teknik', F_TEKNIK, 'Teknik 🌱');

  /* Visa diskret årskurs-etikett i toppen när Förskoleklass är aktiv */
  function syncGradePill() {
    const app = document.getElementById('app');
    if (!app) return;
    let pill = document.getElementById('grade-active-pill');

    if (!isF() || (typeof window.CSYNC !== 'undefined' && window.CSYNC.getRole && window.CSYNC.getRole() === 'parent')) {
      if (pill) pill.remove();
      return;
    }

    if (!pill) {
      pill = document.createElement('div');
      pill.id = 'grade-active-pill';
      pill.style.cssText = 'text-align:center;margin:2px 0 6px';
      const topEl = app.querySelector('.top');
      if (topEl && topEl.nextSibling) {
        app.insertBefore(pill, topEl.nextSibling);
      }
    }

    pill.innerHTML = `<span style="display:inline-block;background:rgba(47,143,131,.15);color:#134e4a;border:1.5px solid var(--acc);border-radius:999px;padding:2px 10px;font-size:12.5px;font-weight:700">🌱 Förskoleklass</span>`;
  }

  const _fOrigRender = window.render;
  if (typeof _fOrigRender === 'function') {
    window.render = function () {
      _fOrigRender();
      syncGradePill();
    };
  }
  setTimeout(syncGradePill, 150);
})();