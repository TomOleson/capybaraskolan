(function () {
  const recentPool = [];

  function handCore(kind, uid) {
    const stroke = '#7c4620';

    const finger = (x, y, w, h, rot = 0) => {
      const cx = x + w / 2;
      const cy = y + h;
      const nw = Math.max(5.5, w - 6);
      const nh = Math.min(10, h * 0.24);
      return `
        <g transform="rotate(${rot} ${cx} ${cy})">
          <path d="M ${x + 1.5} ${y + h} L ${x + 0.5} ${y + w * 0.55} Q ${x + 0.5} ${y} ${cx} ${y} Q ${x + w - 0.5} ${y} ${x + w - 0.5} ${y + w * 0.55} L ${x + w - 1.5} ${y + h} Z"
                fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
          <path d="M ${x + 3.2} ${y + w * 0.5} L ${x + 3.5} ${y + h - 6}"
                stroke="#fff4ea" stroke-width="1.7" stroke-linecap="round" opacity=".55"/>
          <path d="M ${x + 3.5} ${y + h * 0.38} Q ${cx} ${y + h * 0.41} ${x + w - 3.5} ${y + h * 0.38}"
                fill="none" stroke="#b9774b" stroke-width="1.3" stroke-linecap="round" opacity=".65"/>
          <rect x="${cx - nw / 2}" y="${y + 2.5}" width="${nw}" height="${nh}" rx="${nw / 2}"
                fill="url(#${uid}nl)" stroke="#c6865c" stroke-width="1" opacity=".85"/>
        </g>`;
    };

    const fingerDown = (x, y, w, h, rot = 0) => {
      const cx = x + w / 2;
      return `
        <g transform="rotate(${rot} ${cx} ${y})">
          <path d="M ${x + 1} ${y} L ${x + 0.5} ${y + h - w * 0.5} Q ${x + 0.5} ${y + h} ${cx} ${y + h} Q ${x + w - 0.5} ${y + h} ${x + w - 0.5} ${y + h - w * 0.5} L ${x + w - 1} ${y} Z"
                fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
          <path d="M ${x + 3} ${y + h * 0.55} Q ${cx} ${y + h * 0.58} ${x + w - 3} ${y + h * 0.55}"
                fill="none" stroke="#b9774b" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>
        </g>`;
    };

    const curled = (x, y, w = 15.5, h = 23) => `
      <g>
        <rect x="${x}" y="${y + 3}" width="${w}" height="${h}" rx="${w / 2}" fill="rgba(92,48,18,.18)"/>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/>
        <path d="M ${x + 3} ${y + h * 0.48} Q ${x + w / 2} ${y + h * 0.52} ${x + w - 3} ${y + h * 0.48}"
              fill="none" stroke="#b9774b" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>
      </g>`;

    const hooked = (x, y, w = 15.5, h = 34) => `
      <g>
        <path d="M ${x + 1} ${y + h} L ${x + 1} ${y + 10} Q ${x + 1} ${y} ${x + w / 2 + 2} ${y} Q ${x + w + 4} ${y} ${x + w + 2} ${y + 14} L ${x + w - 1} ${y + 22} L ${x + w - 3} ${y + 14} Q ${x + w - 3} ${y + 9} ${x + w / 2} ${y + 9} L ${x + w - 2} ${y + h} Z"
              fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
      </g>`;

    const thumbOut = (x = 46, y = 96, rot = -34) => `
      <g transform="rotate(${rot} ${x + 32} ${y + 8})">
        <path d="M ${x + 36} ${y} L ${x + 9} ${y + 1} Q ${x} ${y + 1} ${x} ${y + 8} Q ${x} ${y + 15} ${x + 9} ${y + 15} L ${x + 36} ${y + 16} Z"
              fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
        <rect x="${x + 2.5}" y="${y + 4}" width="8" height="8" rx="4" fill="url(#${uid}nl)" stroke="#c6865c" stroke-width="1" opacity=".85"/>
      </g>`;

    const thumbAcross = (x = 84, y = 103, rot = -5) => `
      <g transform="rotate(${rot} ${x} ${y + 7})">
        <rect x="${x}" y="${y + 2.5}" width="40" height="14.5" rx="7.2" fill="rgba(92,48,18,.18)"/>
        <rect x="${x}" y="${y}" width="40" height="14.5" rx="7.2" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/>
      </g>`;

    const palmBase = () => `
      <g>
        <ellipse cx="110" cy="176" rx="34" ry="5" fill="rgba(35,64,59,.16)"/>
        <path d="M 85 150 Q 110 157 135 150 L 138 172 Q 110 179 82 172 Z"
              fill="#2f8f83" stroke="#1e5e56" stroke-width="2" stroke-linejoin="round"/>
        <path d="M 87 154 Q 110 160 133 154"
              fill="none" stroke="#7ce0d3" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
        <path d="M 78 130 C 73 112 75 90 84 80 C 95 75 125 75 136 80 C 145 90 147 112 142 130 L 135 153 C 122 159 98 159 85 153 Z"
              fill="url(#${uid}plm)" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M 85 103 Q 103 110 105 137" fill="none" stroke="#be7b4e" stroke-width="1.5" stroke-linecap="round" opacity=".6"/>
        <path d="M 94 98 Q 112 103 129 96" fill="none" stroke="#be7b4e" stroke-width="1.4" stroke-linecap="round" opacity=".5"/>
      </g>`;

    const dotsTwo = (y = 22) => `
      <circle class="dot-pulse" cx="96" cy="${y}" r="6" fill="#ef6f9a" stroke="#fff" stroke-width="1.8"/>
      <circle class="dot-pulse" style="animation-delay:.3s" cx="124" cy="${y}" r="6" fill="#ef6f9a" stroke="#fff" stroke-width="1.8"/>`;

    const shapes = {
      num0: () => `
        <g>
          <ellipse cx="110" cy="175" rx="32" ry="5" fill="rgba(35,64,59,.16)"/>
          <path d="M 86 145 Q 110 152 134 145 L 137 169 Q 110 176 83 169 Z" fill="#2f8f83" stroke="#1e5e56" stroke-width="2"/>
          <path d="M 86 122 L 134 122 L 132 147 Q 110 153 88 147 Z" fill="url(#${uid}plm)" stroke="${stroke}" stroke-width="2.2"/>
          <ellipse cx="110" cy="82" rx="35" ry="42" fill="url(#${uid}plm)" stroke="${stroke}" stroke-width="2.2"/>
          <ellipse cx="110" cy="82" rx="18" ry="23" fill="#e6f6f2" stroke="${stroke}" stroke-width="2"/>
        </g>`,
      num1: () => palmBase() + finger(82, 30, 16, 60, -2) + curled(99, 78) + curled(114, 80) + curled(128, 84, 14.5, 21) + thumbAcross(85, 101, -4),
      num2: () => palmBase() + finger(80, 32, 16, 58, -8) + finger(103, 30, 16, 60, 6) + curled(117, 80) + curled(130, 84, 14.5, 21) + thumbAcross(90, 103, -2),
      num3: () => palmBase() + thumbOut(46, 95, -34) + finger(82, 32, 16, 58, -5) + finger(104, 31, 16, 59, 6) + curled(118, 80) + curled(131, 84, 14.5, 21),
      num4: () => palmBase() + finger(77, 34, 14.5, 56, -9) + finger(94, 29, 14.5, 61, -2) + finger(111, 30, 14.5, 60, 3) + finger(127, 37, 13.5, 53, 9) + thumbAcross(86, 105, -3),
      num5: () => palmBase() + thumbOut(45, 96, -38) + finger(77, 34, 14.5, 56, -11) + finger(94, 29, 14.5, 61, -3) + finger(111, 30, 14.5, 60, 4) + finger(128, 38, 13.5, 52, 12),

      letA: () => palmBase() + curled(81, 78) + curled(97, 77) + curled(113, 79) + curled(128, 83, 14.5, 21) + `
        <g transform="rotate(-6 74 106)">
          <rect x="66" y="66" width="15" height="42" rx="7.5" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/>
          <rect x="69.5" y="69" width="8" height="8" rx="4" fill="url(#${uid}nl)" opacity=".85"/>
        </g>`,
      letB: () => palmBase() + finger(80, 32, 14.5, 58, 0) + finger(94.5, 29, 14.5, 61, 0) + finger(109, 30, 14.5, 60, 0) + finger(123.5, 36, 14, 54, 0) + thumbAcross(86, 104, -4),
      letC: () => `
        <g>
          <ellipse cx="116" cy="175" rx="32" ry="5" fill="rgba(35,64,59,.16)"/>
          <path d="M 94 146 Q 118 152 140 144 L 143 169 Q 118 176 91 169 Z" fill="#2f8f83" stroke="#1e5e56" stroke-width="2"/>
          <path d="M 148 44 C 110 24 68 44 68 90 C 68 136 110 154 148 134 C 156 129 152 116 142 120 C 114 134 90 120 90 90 C 90 60 114 46 142 60 C 152 64 156 50 148 44 Z"
                fill="url(#${uid}plm)" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        </g>`,
      letD: () => palmBase() + finger(82, 28, 16, 62, 0) + curled(99, 80) + curled(114, 82) + curled(128, 85, 14.5, 21) + `
        <circle cx="96" cy="104" r="11" fill="none" stroke="${stroke}" stroke-width="2.2"/>
        <path d="M 76 105 Q 92 94 105 104" fill="none" stroke="url(#${uid}fg)" stroke-width="11" stroke-linecap="round"/>`,
      letE: () => palmBase() + hooked(79, 56, 14, 32) + hooked(94, 53, 14, 35) + hooked(109, 54, 14, 34) + hooked(124, 60, 13.5, 28) + thumbAcross(86, 106, -4),
      letF: () => palmBase() + finger(98, 30, 14.5, 60, -4) + finger(113, 31, 14.5, 59, 3) + finger(128, 38, 13.5, 52, 10) + `
        <path d="M 70 100 Q 74 74 89 78 Q 98 84 92 102 Q 82 112 70 100 Z" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/>
        <circle cx="82" cy="91" r="6" fill="#e6f6f2" stroke="${stroke}" stroke-width="1.8"/>`,
      letG: () => palmBase() + curled(96, 79) + curled(112, 80) + curled(127, 84, 14.5, 21) + `
        <path d="M 96 82 L 42 82 Q 34 82 34 89 Q 34 96 42 96 L 96 96 Z" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/>
        <path d="M 92 98 L 52 98 Q 45 98 45 104 Q 45 110 52 110 L 94 110 Z" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/>`,
      letH: () => palmBase() + curled(112, 80) + curled(127, 84, 14.5, 21) + `
        <path d="M 98 76 L 40 76 Q 32 76 32 83 Q 32 90 40 90 L 98 90 Z" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/>
        <path d="M 98 91 L 42 91 Q 34 91 34 98 Q 34 105 42 105 L 98 105 Z" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/>`,
      letI: () => palmBase() + curled(80, 79) + curled(96, 77) + curled(112, 79) + finger(127, 36, 14.5, 54, 5) + thumbAcross(84, 102, -4),
      letJ: () => palmBase() + curled(80, 79) + curled(96, 77) + curled(112, 79) + finger(127, 36, 14.5, 54, 5) + thumbAcross(84, 102, -4) + `
        <path class="dot-pulse" d="M 150 42 L 150 96 Q 150 116 132 116 Q 120 116 118 104" fill="none" stroke="#ef6f9a" stroke-width="3.6" stroke-linecap="round"/>
        <polygon points="117,98 113,107 123,105" fill="#ef6f9a"/>`,
      letK: () => palmBase() + finger(81, 28, 15.5, 62, -3) + finger(104, 34, 15.5, 56, 22) + curled(118, 81) + curled(131, 85, 14.5, 21) + `
        <g transform="rotate(-24 88 106)">
          <rect x="82" y="68" width="14" height="40" rx="7" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/>
        </g>`,
      letL: () => palmBase() + thumbOut(44, 102, 0) + finger(82, 28, 16, 62, 0) + curled(99, 78) + curled(114, 80) + curled(128, 84, 14.5, 21),
      letM: () => palmBase() + thumbAcross(82, 92, 6) + fingerDown(80, 96, 15, 48, 4) + fingerDown(97, 96, 15, 50, 0) + fingerDown(114, 96, 15, 48, -4) + curled(129, 82, 14, 20),
      letN: () => palmBase() + thumbAcross(82, 92, 6) + fingerDown(84, 96, 15.5, 49, 3) + fingerDown(102, 96, 15.5, 49, -3) + curled(118, 80) + curled(131, 84, 14, 20),
      letO: () => shapes.num0(),
      letP: () => `<g transform="rotate(180 110 96)">${shapes.letK()}</g>`,
      letQ: () => `<g transform="rotate(-78 110 96)">${shapes.letG()}</g>`,
      letR: () => palmBase() + finger(83, 30, 15.5, 60, 8) + finger(99, 30, 15.5, 60, -10) + curled(118, 80) + curled(131, 84, 14.5, 21) + thumbAcross(88, 103, -3),
      letS: () => palmBase() + curled(80, 79) + curled(96, 77) + curled(112, 79) + curled(127, 83, 14.5, 21) + thumbAcross(78, 94, 0),
      letT: () => palmBase() + curled(98, 79) + curled(113, 80) + curled(128, 84, 14.5, 21) + `
        <rect x="84" y="64" width="15" height="42" rx="7.5" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/>` + hooked(74, 56, 16, 32),
      letU: () => palmBase() + finger(90, 30, 15.5, 60, 0) + finger(106.5, 30, 15.5, 60, 0) + curled(122, 80) + curled(134, 84, 14, 21) + thumbAcross(86, 102, -4),
      letV: () => palmBase() + finger(80, 32, 16, 58, -12) + finger(106, 32, 16, 58, 12) + curled(120, 80) + curled(133, 84, 14, 21) + thumbAcross(90, 103, -2),
      letW: () => palmBase() + finger(76, 34, 15, 56, -13) + finger(97.5, 29, 15, 61, 0) + finger(119, 34, 15, 56, 13) + curled(133, 83, 14, 21) + thumbAcross(86, 104, -3),
      letX: () => palmBase() + hooked(81, 46, 16, 44) + curled(99, 79) + curled(114, 80) + curled(128, 84, 14.5, 21) + thumbAcross(86, 103, -3),
      letY: () => palmBase() + thumbOut(46, 94, -32) + curled(81, 79) + curled(97, 77) + curled(113, 79) + finger(128, 40, 14.5, 50, 18),
      letZ: () => palmBase() + finger(82, 30, 16, 60, -2) + curled(99, 78) + curled(114, 80) + curled(128, 84, 14.5, 21) + thumbAcross(85, 101, -4) + `
        <polyline class="dot-pulse" points="116,32 156,32 122,68 160,68" fill="none" stroke="#ef6f9a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="164,68 156,63 156,73" fill="#ef6f9a"/>`,
      letAA: () => `<g transform="translate(0,12)">${shapes.letA()}</g>
        <ellipse class="dot-pulse" cx="110" cy="24" rx="22" ry="9" fill="none" stroke="#ef6f9a" stroke-width="3.2" stroke-dasharray="5 3"/>
        <polygon points="132,24 126,19 126,29" fill="#ef6f9a"/>`,
      letAE: () => `<g transform="translate(0,12)">${shapes.letA()}</g>${dotsTwo(22)}`,
      letOE: () => `<g transform="translate(0,12)">${shapes.letO()}</g>${dotsTwo(20)}`
    };

    return (shapes[kind] || shapes.num5)();
  }

  function svgDefs(uid) {
    return `
      <defs>
        <radialGradient id="${uid}plm" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fbe0ca"/>
          <stop offset="65%" stop-color="#f0be96"/>
          <stop offset="100%" stop-color="#d79668"/>
        </radialGradient>
        <linearGradient id="${uid}fg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fae0cb"/>
          <stop offset="60%" stop-color="#f0be96"/>
          <stop offset="100%" stop-color="#d59466"/>
        </linearGradient>
        <linearGradient id="${uid}nl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff8f3"/>
          <stop offset="100%" stop-color="#f3cbb0"/>
        </linearGradient>
      </defs>`;
  }

  function handSvg(kind) {
    const uid = 'h' + Math.random().toString(36).slice(2, 6);
    return `
      <div class="sketch" style="max-width:276px;background:linear-gradient(180deg,#f5fcfa 0%,#e2f3ee 100%);border:3px solid var(--acc);padding:8px">
        <svg viewBox="0 0 230 185" width="230" height="185" role="img" aria-label="Teckenspråksbild" style="display:block;margin:0 auto">
          ${svgDefs(uid)}
          ${handCore(kind, uid)}
        </svg>
      </div>`;
  }

  /* Visar ett eller flera talsteg (t.ex. 5+1 för 6, eller (5+2) -> 5 för 75, eller 1 -> 0 -> 0 för 100) */
  function multiNumSvg(badgeLabel, steps) {
    const uid = 'm' + Math.random().toString(36).slice(2, 6);
    const totalW = 300;
    const n = steps.length;
    const slotW = totalW / n;

    const renderedSteps = steps.map((st, idx) => {
      const centerX = slotW * idx + slotW / 2;
      const arrowHtml = idx > 0
        ? `<circle cx="${slotW * idx}" cy="108" r="13" fill="#ffd166" stroke="#d97706" stroke-width="1.8"/>
           <text x="${slotW * idx}" y="113" text-anchor="middle" font-size="15" font-weight="600" fill="#4a3600">${st.sep || '→'}</text>`
        : '';

      if (st.pair) {
        const sc = n >= 3 ? 0.44 : 0.56;
        const leftX = centerX - (n >= 3 ? 64 : 84);
        const rightX = centerX - (n >= 3 ? 18 : 26);
        const topY = n >= 3 ? 48 : 34;
        return `
          ${arrowHtml}
          <g transform="translate(${leftX}, ${topY}) scale(${sc})">${handCore(st.pair[0], uid)}</g>
          <g transform="translate(${rightX}, ${topY}) scale(${sc})">${handCore(st.pair[1], uid)}</g>`;
      }

      const sc = n >= 3 ? 0.56 : 0.72;
      const hx = centerX - 110 * sc;
      const hy = n >= 3 ? 36 : 24;
      return `
        ${arrowHtml}
        <g transform="translate(${hx}, ${hy}) scale(${sc})">${handCore(st.kind, uid)}</g>`;
    }).join('');

    return `
      <div class="sketch" style="max-width:312px;background:linear-gradient(180deg,#f5fcfa 0%,#e2f3ee 100%);border:3px solid var(--acc);padding:8px">
        <svg viewBox="0 0 300 185" width="290" height="179" role="img" aria-label="Tal på teckenspråk" style="display:block;margin:0 auto">
          ${svgDefs(uid)}
          <rect x="62" y="4" width="176" height="23" rx="11.5" fill="#2f8f83"/>
          <text x="150" y="20" text-anchor="middle" font-size="13" font-weight="600" fill="#fff">${badgeLabel}</text>
          ${renderedSteps}
        </svg>
      </div>`;
  }

  function capySignSvg(id) {
    const uid = 'c' + Math.random().toString(36).slice(2, 6);
    const arm = (x1, y1, cx, cy, x2, y2) => `
      <path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#c78e52" stroke-width="15" stroke-linecap="round"/>
      <path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#6e411d" stroke-width="2" stroke-linecap="round" opacity=".35"/>`;

    const paw = (x, y, rot = 0) => `
      <g transform="rotate(${rot} ${x} ${y})">
        <ellipse cx="${x}" cy="${y}" rx="14" ry="10.5" fill="#e2b278" stroke="#5e3616" stroke-width="2.1"/>
        <circle cx="${x - 6}" cy="${y - 6}" r="3.2" fill="#8c5427"/>
        <circle cx="${x}" cy="${y - 8}" r="3.2" fill="#8c5427"/>
        <circle cx="${x + 6}" cy="${y - 6}" r="3.2" fill="#8c5427"/>
      </g>`;

    const arrow = (d) => `
      <path class="dot-pulse" d="${d}" fill="none" stroke="#ef6f9a" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="5 4"/>`;

    let faceMood = `
      <circle cx="113" cy="73" r="4.8" fill="#231810"/>
      <circle cx="147" cy="73" r="4.8" fill="#231810"/>
      <circle cx="114.6" cy="71.4" r="1.7" fill="#fff"/>
      <circle cx="148.6" cy="71.4" r="1.7" fill="#fff"/>
      <path d="M122 99 Q130 106 138 99" stroke="#2b1608" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;

    if (['glad', 'hej', 'tack', 'hjarta', 'jul', 'julklapp', 'tomte', 'leka', 'snogubbe', 'pulka'].includes(id)) {
      faceMood = `
        <path d="M107 73 Q113 66 119 73" stroke="#231810" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        <path d="M141 73 Q147 66 153 73" stroke="#231810" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        <path d="M119 98 Q130 110 141 98" stroke="#2b1608" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
    } else if (id === 'ledsen' || id === 'forlat') {
      faceMood = `
        <path d="M107 75 Q113 80 119 75" stroke="#231810" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M141 75 Q147 80 153 75" stroke="#231810" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M120 105 Q130 96 140 105" stroke="#2b1608" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        ${id === 'ledsen' ? '<path d="M104 83 Q101 90 104 93 Q107 90 104 83 Z" fill="#38bdf8"/>' : ''}`;
    } else if (id === 'sova') {
      faceMood = `
        <path d="M107 74 Q113 79 119 74" stroke="#231810" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M141 74 Q147 79 153 74" stroke="#231810" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <circle cx="130" cy="101" r="3.5" fill="#2b1608"/>
        <text x="176" y="48" font-size="18" font-weight="600" fill="#2f8f83">Zzz</text>`;
    }

    const overlays = {
      hej: () => arm(164, 132, 178, 98, 172, 62) + paw(172, 60, 22) + arrow('M182 54 Q200 42 210 58') + `<polygon points="212,62 204,57 211,52" fill="#ef6f9a"/>`,
      tack: () => arm(160, 136, 154, 122, 132, 115) + paw(130, 115, 0) + arrow('M130 123 Q134 142 152 150') + `<polygon points="156,152 147,152 151,144" fill="#ef6f9a"/>`,
      forlat: () => arm(160, 138, 152, 136, 134, 138) + paw(132, 138, 0) + `<path class="dot-pulse" d="M 116 138 A 16 12 0 1 1 148 138" fill="none" stroke="#ef6f9a" stroke-width="3.4" stroke-linecap="round"/>`,
      ja: () => arm(164, 138, 174, 132, 172, 122) + paw(172, 120, 0) + arrow('M194 106 V136') + `<polygon points="194,140 189,132 199,132" fill="#ef6f9a"/><polygon points="194,102 189,110 199,110" fill="#ef6f9a"/>`,
      nej: () => arm(164, 136, 174, 124, 173, 116) + `<rect x="167" y="84" width="11" height="32" rx="5.5" fill="#e2b278" stroke="#5e3616" stroke-width="2"/>` + paw(172, 120, 0) + arrow('M152 80 H194') + `<polygon points="148,80 156,75 156,85" fill="#ef6f9a"/><polygon points="198,80 190,75 190,85" fill="#ef6f9a"/>`,
      glad: () => arm(94, 140, 96, 136, 108, 136) + arm(166, 140, 164, 136, 152, 136) + paw(108, 136, -12) + paw(152, 136, 12) + arrow('M88 152 V120') + arrow('M172 152 V120') + `<polygon points="88,116 83,124 93,124" fill="#ef6f9a"/><polygon points="172,116 167,124 177,124" fill="#ef6f9a"/>`,
      ledsen: () => arm(92, 138, 84, 114, 96, 94) + arm(168, 138, 176, 114, 164, 94) + paw(96, 94, -15) + paw(164, 94, 15) + arrow('M80 98 V126') + arrow('M180 98 V126') + `<polygon points="80,130 75,122 85,122" fill="#ef6f9a"/><polygon points="180,130 175,122 185,122" fill="#ef6f9a"/>`,
      sova: () => arm(164, 134, 178, 108, 166, 88) + paw(164, 86, 18) + paw(173, 92, 24),
      ata: () => arm(164, 136, 164, 116, 148, 104) + paw(146, 104, -25) + arrow('M170 116 L152 104') + `<polygon points="149,102 158,102 153,110" fill="#ef6f9a"/>`,
      dricka: () => arm(164, 136, 174, 116, 162, 102) + `<path d="M160 88 C146 88 146 110 160 110" fill="none" stroke="#e2b278" stroke-width="11" stroke-linecap="round"/><path d="M160 88 C146 88 146 110 160 110" fill="none" stroke="#5e3616" stroke-width="2.2" stroke-linecap="round"/>` + arrow('M172 114 Q165 96 150 92'),
      katt: () => arm(92, 138, 82, 112, 96, 92) + arm(168, 138, 178, 112, 164, 92) + paw(96, 92, -20) + paw(164, 92, 20) + arrow('M88 88 H60') + arrow('M172 88 H200') + `<polygon points="56,88 64,83 64,93" fill="#ef6f9a"/><polygon points="204,88 196,83 196,93" fill="#ef6f9a"/>`,
      hast: () => arm(164, 134, 182, 96, 174, 64) + `<rect x="163" y="32" width="9.5" height="27" rx="4.7" fill="#e2b278" stroke="#5e3616" stroke-width="2"/><rect x="174.5" y="34" width="9.5" height="26" rx="4.7" fill="#e2b278" stroke="#5e3616" stroke-width="2"/>` + paw(173, 63, 10) + arrow('M162 26 Q174 18 186 26'),
      hjarta: () => arm(94, 142, 98, 136, 112, 136) + arm(166, 142, 162, 136, 148, 136) + `<path d="M130 160 C102 140 96 121 113 114 C122 111 128 118 130 124 C132 118 138 111 147 114 C164 121 158 140 130 160 Z" fill="#ef6f9a" stroke="#be185d" stroke-width="1.8" opacity=".92"/>` + paw(112, 136, -25) + paw(148, 136, 25),
      bok: () => arm(92, 144, 88, 144, 92, 144) + arm(168, 144, 172, 144, 168, 144) + `<path d="M88 124 L130 132 L172 124 L172 160 L130 168 L88 160 Z" fill="#fff" stroke="#2f8f83" stroke-width="2.5"/><line x1="130" y1="132" x2="130" y2="168" stroke="#2f8f83" stroke-width="2.5"/>` + paw(92, 146, -10) + paw(168, 146, 10),
      hus: () => arm(94, 140, 98, 128, 114, 122) + arm(166, 140, 162, 128, 146, 122) + `<polyline points="82,146 130,111 178,146" fill="none" stroke="#ffd166" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="82,146 130,111 178,146" fill="none" stroke="#d97706" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` + paw(114, 122, -32) + paw(146, 122, 32),
      sol: () => arm(164, 132, 184, 100, 186, 68) + `<circle cx="194" cy="42" r="16" fill="#ffd166" stroke="#d97706" stroke-width="2"/>` + arrow('M173 42 A21 21 0 1 1 215 42') + paw(186, 66, 0),
      regn: () => arm(92, 138, 82, 114, 86, 96) + arm(168, 138, 178, 114, 174, 96) + paw(86, 96, 0) + paw(174, 96, 0) + arrow('M86 112 V148') + arrow('M174 112 V148') + `<path d="M74 128 Q71 134 74 137 Q77 134 74 128 Z" fill="#38bdf8"/><path d="M186 128 Q183 134 186 137 Q189 134 186 128 Z" fill="#38bdf8"/>`,
      mamma: () => arm(164, 136, 174, 116, 158, 100) + paw(156, 99, -18) + arrow('M162 92 Q168 102 158 112'),
      pappa: () => arm(164, 134, 180, 96, 166, 64) + paw(164, 62, 15) + arrow('M166 56 Q178 64 166 74'),
      kompis: () => arm(94, 142, 102, 138, 120, 138) + arm(166, 142, 158, 138, 140, 138) + paw(122, 138, -10) + paw(138, 138, 10) + arrow('M116 124 Q130 116 144 124'),
      hund: () => arm(164, 138, 186, 144, 190, 158) + paw(190, 158, 20) + arrow('M182 144 Q198 144 198 162'),
      fagel: () => arm(162, 136, 162, 118, 148, 105) + `<polygon points="138,101 154,96 151,105" fill="#ffd166" stroke="#b45309" stroke-width="1.6"/><polygon points="138,104 153,106 150,113" fill="#ffd166" stroke="#b45309" stroke-width="1.6"/>` + paw(154, 105, -20),
      fisk: () => arm(164, 138, 182, 132, 194, 132) + paw(194, 132, 0) + arrow('M176 120 Q188 112 200 120 Q212 128 224 120'),
      leka: () => arm(92, 138, 84, 120, 90, 108) + arm(168, 138, 176, 120, 170, 108) + paw(90, 108, -25) + paw(170, 108, 25) + arrow('M74 102 Q88 92 102 102') + arrow('M158 102 Q172 92 186 102'),
      rod: () => arm(160, 136, 154, 116, 140, 102) + `<ellipse cx="130" cy="100" rx="10" ry="4.5" fill="#ef4444" opacity=".8"/>` + paw(142, 103, -25) + arrow('M146 108 V124'),
      bla: () => arm(164, 136, 176, 112, 162, 88) + `<circle cx="154" cy="84" r="5" fill="#3b82f6" opacity=".75"/>` + paw(162, 88, 16) + arrow('M166 84 L188 78'),
      gron: () => arm(164, 136, 176, 114, 162, 94) + `<ellipse cx="154" cy="92" rx="7" ry="4" transform="rotate(-25 154 92)" fill="#22c55e" opacity=".8"/>` + paw(162, 94, 15) + arrow('M160 88 Q174 96 164 108'),
      gul: () => arm(164, 136, 178, 116, 166, 96) + `<circle cx="192" cy="96" r="10" fill="#facc15" stroke="#ca8a04" stroke-width="1.6"/>` + paw(166, 96, 10) + arrow('M176 86 Q190 78 202 88'),

      /* Jul & Vinter overlays */
      jul: () => `<polygon points="130,14 134,24 145,24 136,30 139,40 130,34 121,40 124,30 115,24 126,24" fill="#ffd166" stroke="#d97706" stroke-width="1.6"/>` + arm(94, 142, 102, 132, 116, 124) + arm(166, 142, 158, 132, 144, 124) + paw(116, 124, -25) + paw(144, 124, 25) + arrow('M102 120 L84 152') + arrow('M158 120 L176 152'),
      tomte: () => `<path d="M110 104 Q130 156 150 104 Q130 114 110 104 Z" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>` + arm(160, 138, 154, 126, 134, 122) + paw(132, 122, 0) + arrow('M130 116 V154') + `<polygon points="130,158 125,150 135,150" fill="#ef6f9a"/>`,
      julklapp: () => `<rect x="108" y="122" width="44" height="36" rx="6" fill="#ef4444" stroke="#991b1b" stroke-width="2"/><rect x="126" y="122" width="8" height="36" fill="#ffd166"/><rect x="108" y="136" width="44" height="8" fill="#ffd166"/>` + arm(94, 140, 98, 124, 114, 118) + arm(166, 140, 162, 124, 146, 118) + paw(114, 118, -15) + paw(146, 118, 15),
      sno: () => arm(92, 138, 82, 112, 86, 92) + arm(168, 138, 178, 112, 174, 92) + paw(86, 92, 0) + paw(174, 92, 0) + arrow('M86 108 Q80 126 88 146') + arrow('M174 108 Q180 126 172 146') + `<text x="64" y="126" font-size="16" fill="#0284c7">❄️</text><text x="184" y="136" font-size="16" fill="#0284c7">❄️</text>`,
      snogubbe: () => `<circle cx="192" cy="146" r="16" fill="#fff" stroke="#94a3b8" stroke-width="2"/><circle cx="192" cy="122" r="11" fill="#fff" stroke="#94a3b8" stroke-width="2"/><circle cx="189" cy="120" r="1.5" fill="#1e293b"/><circle cx="195" cy="120" r="1.5" fill="#1e293b"/>` + arm(164, 136, 174, 126, 180, 122) + paw(180, 122, 10),
      stjarna: () => arm(92, 136, 86, 102, 94, 72) + arm(168, 136, 174, 102, 166, 72) + `<rect x="90" y="46" width="9" height="26" rx="4.5" fill="#e2b278" stroke="#5e3616" stroke-width="2"/><rect x="161" y="46" width="9" height="26" rx="4.5" fill="#e2b278" stroke="#5e3616" stroke-width="2"/>` + paw(94, 72, 0) + paw(166, 72, 0) + `<text x="80" y="36" font-size="18">✨</text><text x="162" y="36" font-size="18">✨</text>`,
      julgran: () => `<polygon points="130,104 94,158 166,158" fill="#16a34a" stroke="#14532d" stroke-width="2" opacity=".88"/><polygon points="130,96 133,103 140,103 134,107 136,114 130,110 124,114 126,107 120,103 127,103" fill="#ffd166"/>` + arm(94, 142, 96, 128, 112, 116) + arm(166, 142, 164, 128, 148, 116) + paw(112, 116, -25) + paw(148, 116, 25),
      pepparkaka: () => `<path d="M150 96 C140 88 132 94 136 104 C140 112 150 118 150 118 C150 118 160 112 164 104 C168 94 160 88 150 96 Z" fill="#9a4e1c" stroke="#5e3616" stroke-width="2"/>` + arm(164, 136, 174, 118, 162, 106) + paw(162, 106, -20) + arrow('M166 112 L152 104'),
      lucia: () => `<ellipse cx="130" cy="46" rx="28" ry="6" fill="#16a34a" stroke="#14532d" stroke-width="1.6"/><rect x="114" y="30" width="4" height="15" fill="#fff"/><rect x="128" y="28" width="4" height="17" fill="#fff"/><rect x="142" y="30" width="4" height="15" fill="#fff"/><circle cx="116" cy="26" r="3" fill="#f59e0b"/><circle cx="130" cy="24" r="3" fill="#f59e0b"/><circle cx="144" cy="26" r="3" fill="#f59e0b"/>` + arm(92, 136, 80, 96, 94, 58) + arm(168, 136, 180, 96, 166, 58) + paw(94, 58, -15) + paw(166, 58, 15),
      ljus: () => `<rect x="184" y="72" width="10" height="36" rx="4" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/><path class="dot-pulse" d="M189 54 Q183 64 189 70 Q195 64 189 54 Z" fill="#f97316"/>` + arm(164, 134, 178, 114, 176, 98) + paw(176, 98, 15),
      pulka: () => `<path d="M100 154 Q130 164 160 154" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>` + arm(94, 140, 100, 136, 114, 136) + arm(166, 140, 160, 136, 146, 136) + paw(114, 136, -10) + paw(146, 136, 10) + arrow('M104 148 L156 158'),
      vantar: () => `<rect x="112" y="124" width="26" height="22" rx="10" fill="#ef6f9a" stroke="#be185d" stroke-width="2"/>` + arm(94, 142, 102, 136, 116, 134) + arm(166, 142, 156, 134, 140, 134) + paw(140, 134, 12) + arrow('M152 134 L132 134')
    };

    return `
      <div class="sketch" style="max-width:288px;background:linear-gradient(180deg,#f5fcfa 0%,#e2f3ee 100%);border:3px solid var(--acc);padding:8px">
        <svg viewBox="0 0 260 184" width="260" height="184" role="img" aria-label="Capy visar tecken" style="display:block;margin:0 auto">
          <defs>
            <linearGradient id="${uid}fur" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#e4b67c"/>
              <stop offset="100%" stop-color="#b57a3e"/>
            </linearGradient>
            <linearGradient id="${uid}sn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#8b5528"/>
              <stop offset="100%" stop-color="#613716"/>
            </linearGradient>
          </defs>
          <ellipse cx="130" cy="175" rx="56" ry="6" fill="rgba(35,64,59,.15)"/>
          <ellipse cx="130" cy="152" rx="46" ry="27" fill="url(#${uid}fur)" stroke="#6e411d" stroke-width="2"/>
          <path d="M 96 124 Q 130 135 164 124 L 160 136 Q 130 146 100 136 Z" fill="#2f8f83" stroke="#1e5e56" stroke-width="1.8"/>
          <ellipse cx="97" cy="53" rx="11.5" ry="14.5" transform="rotate(-22 97 53)" fill="#6e411d"/>
          <ellipse cx="98" cy="54" rx="6" ry="9" transform="rotate(-22 98 54)" fill="#9d6334"/>
          <ellipse cx="163" cy="53" rx="11.5" ry="14.5" transform="rotate(22 163 53)" fill="#6e411d"/>
          <ellipse cx="162" cy="54" rx="6" ry="9" transform="rotate(22 162 54)" fill="#9d6334"/>
          <path d="M89 80 C89 53 105 45 130 45 C155 45 171 53 171 80 C171 107 155 117 130 117 C105 117 89 107 89 80 Z"
                fill="url(#${uid}fur)" stroke="#6e411d" stroke-width="2"/>
          <ellipse cx="102" cy="88" rx="8.5" ry="5" fill="#ef6f9a" opacity=".32"/>
          <ellipse cx="158" cy="88" rx="8.5" ry="5" fill="#ef6f9a" opacity=".32"/>
          <path d="M107 64 Q113 61 119 64" stroke="#5e3616" stroke-width="2.2" stroke-linecap="round" fill="none"/>
          <path d="M141 64 Q147 61 153 64" stroke="#5e3616" stroke-width="2.2" stroke-linecap="round" fill="none"/>
          <rect x="107" y="79" width="46" height="32" rx="16" fill="url(#${uid}sn)"/>
          <ellipse cx="120" cy="90" rx="2.8" ry="3.8" transform="rotate(-14 120 90)" fill="#2b1608"/>
          <ellipse cx="140" cy="90" rx="2.8" ry="3.8" transform="rotate(14 140 90)" fill="#2b1608"/>
          ${faceMood}
          ${(overlays[id] || overlays.hej)()}
        </svg>
      </div>`;
  }

  function renderVisual(item) {
    const svgHtml = item.v();
    if (!item.img) return svgHtml;
    const safeSrc = String(item.img).replace(/"/g, '&quot;');
    return `
      <div class="sketch" style="max-width:288px;background:linear-gradient(180deg,#f5fcfa 0%,#e2f3ee 100%);border:3px solid var(--acc);padding:8px">
        <img src="${safeSrc}" alt="Teckenspråksbild"
             style="width:100%;max-height:190px;object-fit:contain;border-radius:14px;display:block;margin:0 auto"
             onerror="this.parentElement.outerHTML=this.nextElementSibling.innerHTML">
        <template>${svgHtml}</template>
      </div>`;
  }

  const STS_BANK = [
    /* === 1. JUL & VINTER (12 SÄSONGSÖVNINGAR) === */
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vilket julord tecknar Capy här?',
      a: 'Jul',
      o: ['Jul', 'Sommar', 'Skola', 'Fisk'],
      v: () => capySignSvg('jul'),
      how: {
        t: 'fact',
        tx: 'Händerna formar en julgran uppifrån och ner (eller J-rörelse) med glatt uttryck!',
        tip: 'Perfekt tecken att använda hela december!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vem kommer med klappar och har långt skägg?',
      a: 'Tomte',
      o: ['Tomte', 'Katt', 'Pappa', 'Fågel'],
      v: () => capySignSvg('tomte'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Händerna drar ett långt, fluffigt tomteskägg från hakan rakt nedåt.',
        tip: 'Tänk på tomtens långa vita skägg!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad knyter Capy snöre och rosett runt?',
      a: 'Julklapp / Paket',
      o: ['Julklapp / Paket', 'Bok', 'Pepparkaka', 'Regn'],
      v: () => capySignSvg('julklapp'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Händerna knyter ett snöre och en rosett ovanpå ett paket.',
        tip: 'Precis som när man slår in en julklapp!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vilket julträd formar Capy med händerna?',
      a: 'Julgran',
      o: ['Julgran', 'Hus', 'Sol', 'Häst'],
      v: () => capySignSvg('julgran'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Händerna ritar granens grenar från toppen och utåt nedåt.',
        tip: 'Tänk på hur en gran är smal i toppen och bred nertill!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad dalar mjukt ner från himlen på vintern?',
      a: 'Snö',
      o: ['Snö', 'Sol', 'Äta', 'Hund'],
      v: () => capySignSvg('sno'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Händerna med spretande fingrar svävar sakta från sida till sida nedåt.',
        tip: 'Låt händerna dansa som lätta snöflingor!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad bygger man av tre snöbollar på vintern?',
      a: 'Snögubbe',
      o: ['Snögubbe', 'Tomte', 'Hus', 'Bok'],
      v: () => capySignSvg('snogubbe'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Händerna formar runda snöbollar på varandra framför kroppen.',
        tip: 'Forma först en stor snöboll nertill och en mindre upptill!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad pekar Capy på som glittrar på vinterhimlen?',
      a: 'Stjärna',
      o: ['Stjärna', 'Regn', 'Bok', 'Sova'],
      v: () => capySignSvg('stjarna'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Pekfingrarna pekar uppåt mot himlen och blinkar/gnistrar.',
        tip: 'Titta upp mot stjärnorna när du tecknar!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vilket gott julbak tecknar Capy?',
      a: 'Pepparkaka / Kaka',
      o: ['Pepparkaka / Kaka', 'Dricka', 'Katt', 'Hus'],
      v: () => capySignSvg('pepparkaka'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Krökt hand (C-hand) förs mot munnen som när man tar en tugga av en kaka.',
        tip: 'Man kan också forma ett hjärta först för pepparkakshjärta!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vem har ljus i håret den 13 december?',
      a: 'Lucia',
      o: ['Lucia', 'Tomte', 'Kompis', 'Häst'],
      v: () => capySignSvg('lucia'),
      how: {
        t: 'fact',
        tx: 'Plats & handform: Händerna med spretande fingrar hålls ovanför huvudet som ljuslågor.',
        tip: 'Fingrarna föreställer ljusen i Luciakronan!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad tänder vi i adventsljusstaken på vintern?',
      a: 'Ljus / Stearinljus',
      o: ['Ljus / Stearinljus', 'Snö', 'Fisk', 'Regn'],
      v: () => capySignSvg('ljus'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Pekfingret hålls rakt upp som ett ljus medan andra handen viftar som lågan.',
        tip: 'Pekfingret är själva ljuset och fingrarna upptill är lågan!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad åker Capy nerför snöbacken i?',
      a: 'Pulka / Åka pulka',
      o: ['Pulka / Åka pulka', 'Bok', 'Sova', 'Katt'],
      v: () => capySignSvg('pulka'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Händerna håller i pulkasnöret och glider framåt/nedåt.',
        tip: 'Luta dig lite bakåt precis som när man susar nerför backen!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad drar Capy på händerna när det är kallt ute?',
      a: 'Vantar / Handskar',
      o: ['Vantar / Handskar', 'Sol', 'Äta', 'Häst'],
      v: () => capySignSvg('vantar'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Ena handen stryker över den andra handens ovansida som när man drar på en vante.',
        tip: 'Gör rörelsen på båda händerna precis som när du klär på dig!'
      }
    },

    /* === 2. VARDAGSORD, FAMILJ, KÄNSLOR, DJUR & FÄRGER (28 ÖVNINGAR) === */
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket tecken gör Capy här?',
      a: 'Hej',
      o: ['Hej', 'Sova', 'Katt', 'Regn'],
      v: () => capySignSvg('hej'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Öppen hand vid pannan/tinningen som vinkar utåt. Mimik: Ett glatt leende!',
        tip: 'Kom ihåg ögonkontakt och ett leende när du tecknar HEJ.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket artighetsord tecknar Capy?',
      a: 'Tack',
      o: ['Tack', 'Nej', 'Häst', 'Bok'],
      v: () => capySignSvg('tack'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Platt hand (handflatan inåt) vid hakan som förs mjukt framåt och nedåt.',
        tip: 'Nicka lätt med huvudet samtidigt som du för handen från hakan.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad tecknar Capy med en cirkelrörelse på bröstet?',
      a: 'Förlåt',
      o: ['Förlåt', 'Glad', 'Sol', 'Häst'],
      v: () => capySignSvg('forlat'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Handflatan läggs mot bröstet och gör en mjuk cirkelrörelse.',
        tip: 'Använd ett ångerfullt och vänligt ansiktsuttryck!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad svarar Capy med det här tecknet?',
      a: 'Ja',
      o: ['Ja', 'Nej', 'Tack', 'Ledsen'],
      v: () => capySignSvg('ja'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Knuten hand vid axeln som nickar upp och ner – precis som huvudet!',
        tip: 'Nicka med huvudet samtidigt som handen nickar.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad betyder det här tecknet?',
      a: 'Nej',
      o: ['Nej', 'Ja', 'Glad', 'Sol'],
      v: () => capySignSvg('nej'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Pekfingret rakt upp och vickar från sida till sida.',
        tip: 'Skaka lätt på huvudet samtidigt – mimiken är en del av grammatiken!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken familjemedlem tecknar Capy vid kinden?',
      a: 'Mamma',
      o: ['Mamma', 'Pappa', 'Hund', 'Sol'],
      v: () => capySignSvg('mamma'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Handen rör sig mjukt vid kinden/hakan.',
        tip: 'Tänk på en varm kram mot kinden!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken familjemedlem tecknar Capy vid pannan?',
      a: 'Pappa',
      o: ['Pappa', 'Mamma', 'Katt', 'Bok'],
      v: () => capySignSvg('pappa'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Handen rör sig vid pannan/tinningen.',
        tip: 'Mamma görs vid kinden/hakan och Pappa vid pannan!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad betyder det här tecknet när händerna möts?',
      a: 'Kompis / Vän',
      o: ['Kompis / Vän', 'Sova', 'Regn', 'Häst'],
      v: () => capySignSvg('kompis'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Händerna krokar i eller håller om varandra framför kroppen.',
        tip: 'Precis som två vänner som håller hand!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken känsla visar Capy?',
      a: 'Glad',
      o: ['Glad', 'Ledsen', 'Sova', 'Dricka'],
      v: () => capySignSvg('glad'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Båda flata händerna förs uppåt över bröstet med ett stort leende.',
        tip: 'Ansiktsuttrycket visar känslan lika mycket som händerna.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken känsla visar Capy här?',
      a: 'Ledsen',
      o: ['Ledsen', 'Glad', 'Hej', 'Hus'],
      v: () => capySignSvg('ledsen'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Fingertopparna förs nedåt längs kinderna som tårar.',
        tip: 'Låt ansiktsuttrycket visa att man är ledsen!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad betyder det här tecknet?',
      a: 'Sova',
      o: ['Sova', 'Äta', 'Katt', 'Bok'],
      v: () => capySignSvg('sova'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Lägg ihop båda händerna mot kinden och luta huvudet lite åt sidan.',
        tip: 'Blunda gärna en sekund så syns det direkt!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket vardagsord tecknar Capy?',
      a: 'Äta',
      o: ['Äta', 'Dricka', 'Sova', 'Regn'],
      v: () => capySignSvg('ata'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Samlade fingertoppar som förs mot munnen ett par gånger.',
        tip: 'Tänk på att du för en bit mat till munnen.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad tecknar Capy här?',
      a: 'Dricka',
      o: ['Dricka', 'Äta', 'Häst', 'Sol'],
      v: () => capySignSvg('dricka'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Forma handen som runt ett glas (C-hand) och luta den mot munnen.',
        tip: 'Tänk på hur handen håller i ett vattenglas.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad gör Capy med båda händerna som vickar glatt?',
      a: 'Leka',
      o: ['Leka', 'Sova', 'Grön', 'Bok'],
      v: () => capySignSvg('leka'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Båda händerna i Y-form (tumme och lillfinger ut) vickar fram och tillbaka.',
        tip: 'Ett glatt tecken med mycket energi!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket djur tecknar Capy?',
      a: 'Katt',
      o: ['Katt', 'Häst', 'Hund', 'Fisk'],
      v: () => capySignSvg('katt'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Händerna drar morrhår utåt åt sidorna från kinderna.',
        tip: 'Tänk på kattens långa morrhår!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket djur tecknar Capy här?',
      a: 'Häst',
      o: ['Häst', 'Katt', 'Hund', 'Fågel'],
      v: () => capySignSvg('hast'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Pek- och långfinger vid tinningen/örat som vickar som hästöron.',
        tip: 'Sätt handen vid sidan av huvudet där hästens öron sitter.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket djur klappar Capy på benet efter?',
      a: 'Hund',
      o: ['Hund', 'Fisk', 'Katt', 'Sol'],
      v: () => capySignSvg('hund'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Klappa lätt med handen på låret/benet som när man ropar på en hund.',
        tip: 'Precis som när man lockar på en vovve!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket djur visar Capy med en näbb vid munnen?',
      a: 'Fågel',
      o: ['Fågel', 'Fisk', 'Häst', 'Bok'],
      v: () => capySignSvg('fagel'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Tumme och pekfinger öppnas och stängs som en fågelnäbb framåt från munnen.',
        tip: 'Tänk på en liten fågel som kvittrar!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket djur simmar framåt med Capys hand?',
      a: 'Fisk',
      o: ['Fisk', 'Fågel', 'Hund', 'Hus'],
      v: () => capySignSvg('fisk'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Platt hand med tummen uppåt som slingrar sig framåt som en simmande fisk.',
        tip: 'Vicka handen från sida till sida precis som en fiskstjärt!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad betyder det här tecknet?',
      a: 'Hjärta / Älskar',
      o: ['Hjärta / Älskar', 'Bok', 'Hus', 'Regn'],
      v: () => capySignSvg('hjarta'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Händerna formar ett hjärta över bröstet.',
        tip: 'Ett fint tecken att visa för familjen!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket skolord tecknar Capy?',
      a: 'Bok',
      o: ['Bok', 'Hus', 'Sol', 'Tack'],
      v: () => capySignSvg('bok'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Lägg ihop handflatorna och öppna händerna som en bok.',
        tip: 'Precis som när du slår upp en sagobok!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad tecknar Capy här?',
      a: 'Hus',
      o: ['Hus', 'Bok', 'Sol', 'Hej'],
      v: () => capySignSvg('hus'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Fingertopparna möts i en spets som ett hustak.',
        tip: 'Forma takets spets med båda händerna framför dig.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket väderord tecknar Capy?',
      a: 'Sol',
      o: ['Sol', 'Regn', 'Hus', 'Sova'],
      v: () => capySignSvg('sol'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Rita en rund sol i luften och spreta med fingrarna som solstrålar.',
        tip: 'Titta lite upp mot solen när du gör tecknet.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket väderord visar Capy?',
      a: 'Regn',
      o: ['Regn', 'Sol', 'Katt', 'Glad'],
      v: () => capySignSvg('regn'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Båda händerna med spretande fingrar förs nedåt som regndroppar.',
        tip: 'Låt fingrarna vicka lätt på vägen ner.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken färg tecknar Capy vid läpparna?',
      a: 'Röd',
      o: ['Röd', 'Blå', 'Grön', 'Gul'],
      v: () => capySignSvg('rod'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Pekfingret rör sig nedåt från underläppen.',
        tip: 'Tänk på att läpparna är röda!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken färg tecknar Capy ut från kinden?',
      a: 'Blå',
      o: ['Blå', 'Röd', 'Grön', 'Gul'],
      v: () => capySignSvg('bla'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Handen förs utåt/uppåt från kinden mot himlens färg.',
        tip: 'Tänk på den blå himlen!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken färg tecknar Capy vid kinden?',
      a: 'Grön',
      o: ['Grön', 'Röd', 'Blå', 'Gul'],
      v: () => capySignSvg('gron'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Handen rör sig mjukt vid kinden som ett grönt blad.',
        tip: 'Tänk på gröna blad och gräs!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken solig färg tecknar Capy vid sidan av huvudet?',
      a: 'Gul',
      o: ['Gul', 'Röd', 'Blå', 'Grön'],
      v: () => capySignSvg('gul'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Handen vickar vid sidan av huvudet som solens gula sken.',
        tip: 'Tänk på en lysande gul sol!'
      }
    },

    /* === 3. HELA SVENSKA HANDALFABETET (A–Ö, 29 BOKSTÄVER) === */
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'A',
      o: ['A', 'B', 'S', 'Y'],
      v: () => handSvg('letA'),
      how: { t: 'fact', tx: 'Handform A: Knyt fingrarna och lägg tummen rakt upp utmed pekfingrets sida.', tip: 'Tummen står rakt upp bredvid knogen.' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'B',
      o: ['B', 'L', 'V', 'W'],
      v: () => handSvg('letB'),
      how: { t: 'fact', tx: 'Handform B: Alla fyra fingrar tätt ihop rakt upp och tummen invikt över handflatan.', tip: 'En helt platt hand framåt blir bokstaven B.' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'C',
      o: ['C', 'O', 'G', 'U'],
      v: () => handSvg('letC'),
      how: { t: 'fact', tx: 'Handform C: Böj fingrarna och tummen så att handen ser ut precis som ett C.', tip: 'Titta på handen från sidan så ser du ett C!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'D',
      o: ['D', 'I', 'L', 'P'],
      v: () => handSvg('letD'),
      how: { t: 'fact', tx: 'Handform D: Pekfingret rakt upp medan tummen och övriga fingrar möts i en ring.', tip: 'Stolpen och magen på ett litet d!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'E',
      o: ['E', 'C', 'M', 'S'],
      v: () => handSvg('letE'),
      how: { t: 'fact', tx: 'Handform E: Böj alla fyra fingrar som en klo/krok in mot tummen.', tip: 'Fingrarna ser ut som de tre strecken på ett E!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'F',
      o: ['F', 'W', 'B', 'K'],
      v: () => handSvg('letF'),
      how: { t: 'fact', tx: 'Handform F: Tumme och pekfinger möts i en ring medan de tre andra fingrarna pekar rakt upp.', tip: 'Ser ut precis som ett OK-tecken!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'G',
      o: ['G', 'H', 'Q', 'Z'],
      v: () => handSvg('letG'),
      how: { t: 'fact', tx: 'Handform G: Pekfingret och tummen pekar rakt ut åt sidan parallellt med varandra.', tip: 'Pekfinger och tumme åt sidan = G!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'H',
      o: ['H', 'G', 'U', 'N'],
      v: () => handSvg('letH'),
      how: { t: 'fact', tx: 'Handform H: Pek- och långfinger pekar rakt ut åt sidan tätt ihop.', tip: 'Två fingrar åt sidan = H (till skillnad från G som har ett)!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'I',
      o: ['I', 'J', 'L', 'Y'],
      v: () => handSvg('letI'),
      how: { t: 'fact', tx: 'Handform I: Sträck bara upp lillfingret rakt upp och håll ner de andra fingrarna.', tip: 'I är litet och smalt – precis som lillfingret!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav ritas med lillfingret i en krok?',
      a: 'J',
      o: ['J', 'I', 'Z', 'Y'],
      v: () => handSvg('letJ'),
      how: { t: 'fact', tx: 'Handform & rörelse J: Börja som I (lillfingret upp) och rita en krok nedåt åt sidan som ett J!', tip: 'I + krok i luften = J!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'K',
      o: ['K', 'P', 'V', 'R'],
      v: () => handSvg('letK'),
      how: { t: 'fact', tx: 'Handform K: Pekfinger uppåt, långfinger snett utåt och tummen emellan dem.', tip: 'Fingrarna bildar benen på bokstaven K!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'L',
      o: ['L', 'I', 'D', 'Y'],
      v: () => handSvg('letL'),
      how: { t: 'fact', tx: 'Handform L: Pekfingret rakt upp och tummen rakt ut åt sidan.', tip: 'Handen bildar ett tydligt L!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav har tre fingrar nedåt över tummen?',
      a: 'M',
      o: ['M', 'N', 'W', 'E'],
      v: () => handSvg('letM'),
      how: { t: 'fact', tx: 'Handform M: Pek-, lång- och ringfinger pekar nedåt över tummen.', tip: 'M har tre ben – därför tre fingrar nedåt!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav har två fingrar nedåt över tummen?',
      a: 'N',
      o: ['N', 'M', 'U', 'H'],
      v: () => handSvg('letN'),
      how: { t: 'fact', tx: 'Handform N: Pek- och långfinger pekar nedåt över tummen.', tip: 'N har två ben – därför två fingrar nedåt (M har tre)!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'O',
      o: ['O', 'Ö', 'C', 'Q'],
      v: () => handSvg('letO'),
      how: { t: 'fact', tx: 'Handform O: Låt fingertopparna möta tummen så att det blir en rund ring.', tip: 'En rund cirkel med fingrarna blir bokstaven O.' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav ser ut som ett upp-och-nervänt K?',
      a: 'P',
      o: ['P', 'K', 'Q', 'D'],
      v: () => handSvg('letP'),
      how: { t: 'fact', tx: 'Handform P: Samma handform som K men vänd nedåt så pekfingret pekar rakt ner.', tip: 'Stolpen på P går nedåt!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav pekar nedåt som ett G mot marken?',
      a: 'Q',
      o: ['Q', 'G', 'P', 'O'],
      v: () => handSvg('letQ'),
      how: { t: 'fact', tx: 'Handform Q: Tumme och pekfinger pekar snett nedåt.', tip: 'Som G men riktat nedåt!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav har pek- och långfingret korsade?',
      a: 'R',
      o: ['R', 'U', 'V', 'K'],
      v: () => handSvg('letR'),
      how: { t: 'fact', tx: 'Handform R: Korsa långfingret över pekfingret rakt upp.', tip: 'Korsade fingrar = R!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav är en knuten hand med tummen framför?',
      a: 'S',
      o: ['S', 'A', 'E', 'T'],
      v: () => handSvg('letS'),
      how: { t: 'fact', tx: 'Handform S: Knyt handen och lägg tummen tvärs över fingrarnas framsida.', tip: 'Till skillnad från A där tummen står upp på sidan!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'T',
      o: ['T', 'S', 'D', 'F'],
      v: () => handSvg('letT'),
      how: { t: 'fact', tx: 'Handform T: Pekfingret kröks ned mot tummen som tvärstrecket på ett T.', tip: 'Tummen och pekfingret bildar toppen på T!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'U',
      o: ['U', 'V', 'R', 'H'],
      v: () => handSvg('letU'),
      how: { t: 'fact', tx: 'Handform U: Pek- och långfinger rakt upp tätt ihop.', tip: 'U sitter ihop – till skillnad från V där fingrarna spretar!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'V',
      o: ['V', 'U', 'W', 'Y'],
      v: () => handSvg('letV'),
      how: { t: 'fact', tx: 'Handform V: Pek- och långfinger rakt upp isär som ett V.', tip: 'Precis som ett seger-V med två fingrar!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'W',
      o: ['W', 'V', 'M', 'F'],
      v: () => handSvg('letW'),
      how: { t: 'fact', tx: 'Handform W: Pek-, lång- och ringfinger spretar uppåt med tre toppar som ett W.', tip: 'Räkna de tre spetsarna upptill: W!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav görs med ett krökt pekfinger (krok)?',
      a: 'X',
      o: ['X', 'Z', 'T', 'E'],
      v: () => handSvg('letX'),
      how: { t: 'fact', tx: 'Handform X: Krök pekfingret till en tydlig krok medan övriga fingrar är knutna.', tip: 'Krokfingret = X!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'Y',
      o: ['Y', 'I', 'L', 'V'],
      v: () => handSvg('letY'),
      how: { t: 'fact', tx: 'Handform Y: Sträck ut tummen åt ena hållet och lillfingret åt andra hållet.', tip: 'Tummen och lillfingret bildar klykan i bokstaven Y.' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav ritar pekfingret i sicksack i luften?',
      a: 'Z',
      o: ['Z', 'X', 'J', 'G'],
      v: () => handSvg('letZ'),
      how: { t: 'fact', tx: 'Handform & rörelse Z: Pekfingret ritar ett tydligt Z i luften!', tip: 'Följ pilen: höger → snett ner → höger = Z!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken svensk bokstav har en cirkelrörelse ovanför?',
      a: 'Å',
      o: ['Å', 'Ä', 'Ö', 'A'],
      v: () => handSvg('letAA'),
      how: { t: 'fact', tx: 'Bokstaven Å: Handen gör en liten ringrörelse ovanför – precis som ringen över Å!', tip: 'A + ring i luften = Å!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken svensk bokstav visas med två prickar ovanför A?',
      a: 'Ä',
      o: ['Ä', 'Å', 'Ö', 'A'],
      v: () => handSvg('letAE'),
      how: { t: 'fact', tx: 'Bokstaven Ä: Handen i A-form med en dubbel prick-rörelse upptill.', tip: 'A + två prickar = Ä!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken svensk bokstav visas med två prickar ovanför O?',
      a: 'Ö',
      o: ['Ö', 'O', 'Å', 'Ä'],
      v: () => handSvg('letOE'),
      how: { t: 'fact', tx: 'Bokstaven Ö: Handen i O-form med en dubbel prick-rörelse upptill.', tip: 'O + två prickar = Ö!' }
    },

    /* === 4. RÄKNEORD UPP TILL 100 (26 ÖVNINGAR MED EXAKT TVÅHANDSGRAFIK) === */
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilken siffra visas på svenskt teckenspråk?',
      a: '1',
      o: ['1', '2', '4', '5'],
      v: () => handSvg('num1'),
      how: { t: 'fact', tx: 'Räkneord 1: Pekfingret rakt upp, tummen håller fast övriga fingrar.', tip: 'Ett finger upp = 1!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilken siffra visas på svenskt teckenspråk?',
      a: '2',
      o: ['2', '1', '3', '5'],
      v: () => handSvg('num2'),
      how: { t: 'fact', tx: 'Räkneord 2: Pek- och långfinger uppåt.', tip: 'Två fingrar uppe = 2!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilken siffra visas på svenskt teckenspråk?',
      a: '3',
      o: ['3', '2', '4', '6'],
      v: () => handSvg('num3'),
      how: { t: 'fact', tx: 'Räkneord 3: Tumme, pekfinger och långfinger utsträckta.', tip: 'Tre fingrar uppe = 3!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilken siffra visas på svenskt teckenspråk?',
      a: '4',
      o: ['4', '3', '5', '7'],
      v: () => handSvg('num4'),
      how: { t: 'fact', tx: 'Räkneord 4: Fyra fingrar rakt upp och tummen invikt över handflatan.', tip: 'Alla fingrar utom tummen = 4!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilken siffra visas på svenskt teckenspråk?',
      a: '5',
      o: ['5', '4', '6', '10'],
      v: () => handSvg('num5'),
      how: { t: 'fact', tx: 'Räkneord 5: Alla fem fingrar spretar på en öppen hand.', tip: 'Hela handen öppen = 5!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal visas här (5 + 1)?',
      a: '6',
      o: ['6', '5', '7', '16'],
      v: () => multiNumSvg('5 + 1', [{ kind: 'num5' }, { sep: '+', kind: 'num1' }]),
      how: { t: 'fact', tx: 'Tvåhandssiffra 6: Ena handen visar 5 och den andra visar 1.', tip: '5 + 1 = 6!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal visas här (5 + 2)?',
      a: '7',
      o: ['7', '6', '8', '17'],
      v: () => multiNumSvg('5 + 2', [{ kind: 'num5' }, { sep: '+', kind: 'num2' }]),
      how: { t: 'fact', tx: 'Tvåhandssiffra 7: Ena handen visar 5 och den andra visar 2.', tip: '5 + 2 = 7!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal visas här (5 + 3)?',
      a: '8',
      o: ['8', '6', '7', '18'],
      v: () => multiNumSvg('5 + 3', [{ kind: 'num5' }, { sep: '+', kind: 'num3' }]),
      how: { t: 'fact', tx: 'Tvåhandssiffra 8: Ena handen visar 5 och den andra visar 3.', tip: '5 + 3 = 8!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal visas här (5 + 4)?',
      a: '9',
      o: ['9', '7', '8', '19'],
      v: () => multiNumSvg('5 + 4', [{ kind: 'num5' }, { sep: '+', kind: 'num4' }]),
      how: { t: 'fact', tx: 'Tvåhandssiffra 9: Ena handen visar 5 och den andra visar 4.', tip: '5 + 4 = 9!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal visas här (5 + 5)?',
      a: '10',
      o: ['10', '5', '20', '100'],
      v: () => multiNumSvg('5 + 5', [{ kind: 'num5' }, { sep: '+', kind: 'num5' }]),
      how: { t: 'fact', tx: 'Tvåhandssiffra 10: Båda händerna öppna med alla tio fingrar!', tip: '5 + 5 = 10!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 1 följt av 2?',
      a: '12',
      o: ['12', '20', '21', '15'],
      v: () => multiNumSvg('Tiotal + ental', [{ kind: 'num1' }, { sep: '→', kind: 'num2' }]),
      how: { t: 'fact', tx: 'Tal över 10: Man tecknar tiotalet först och entalet direkt efter (1 → 2 = 12).', tip: '1 tiotal och 2 ental = 12!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 1 följt av 5?',
      a: '15',
      o: ['15', '50', '51', '12'],
      v: () => multiNumSvg('Tiotal + ental', [{ kind: 'num1' }, { sep: '→', kind: 'num5' }]),
      how: { t: 'fact', tx: 'Talet 15: Först 1 (tiotalet) och direkt efter 5 (entalet).', tip: '1 tiotal och 5 ental = 15!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 1 följt av 8 (5 + 3)?',
      a: '18',
      o: ['18', '80', '81', '15'],
      v: () => multiNumSvg('1 → (5 + 3)', [{ kind: 'num1' }, { sep: '→', pair: ['num5', 'num3'] }]),
      how: { t: 'fact', tx: 'Talet 18: Först 1 (tiotalet) och direkt efter 8 (5 + 3).', tip: '1 tiotal och 8 ental = 18!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här (2 följt av 0)?',
      a: '20',
      o: ['20', '12', '30', '200'],
      v: () => multiNumSvg('Jämnt tiotal', [{ kind: 'num2' }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (20): Visa först 2 och sedan 0 (O-hand) åt sidan.', tip: '2 och 0 blir 20!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 2 följt av 5?',
      a: '25',
      o: ['25', '52', '20', '15'],
      v: () => multiNumSvg('Tiotal + ental', [{ kind: 'num2' }, { sep: '→', kind: 'num5' }]),
      how: { t: 'fact', tx: 'Talet 25: Visa tiotalet 2 och direkt efter entalet 5.', tip: '2 tiotal och 5 ental = 25!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här (3 följt av 0)?',
      a: '30',
      o: ['30', '13', '40', '20'],
      v: () => multiNumSvg('Jämnt tiotal', [{ kind: 'num3' }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (30): Visa först 3 och sedan 0 åt sidan.', tip: '3 och 0 blir 30!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 3 följt av 6 (5 + 1)?',
      a: '36',
      o: ['36', '63', '30', '46'],
      v: () => multiNumSvg('3 → (5 + 1)', [{ kind: 'num3' }, { sep: '→', pair: ['num5', 'num1'] }]),
      how: { t: 'fact', tx: 'Talet 36: Först tiotalet 3 och sedan entalet 6 (5 + 1).', tip: '3 tiotal och 6 ental = 36!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här (4 följt av 0)?',
      a: '40',
      o: ['40', '14', '30', '50'],
      v: () => multiNumSvg('Jämnt tiotal', [{ kind: 'num4' }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (40): Visa först 4 och sedan 0 åt sidan.', tip: '4 och 0 blir 40!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här (5 följt av 0)?',
      a: '50',
      o: ['50', '15', '40', '60'],
      v: () => multiNumSvg('Jämnt tiotal', [{ kind: 'num5' }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (50): Visa först 5 (öppen hand) och sedan 0 åt sidan.', tip: '5 och 0 blir 50!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här: (5 + 1) följt av 0?',
      a: '60',
      o: ['60', '16', '50', '70'],
      v: () => multiNumSvg('(5 + 1) → 0', [{ pair: ['num5', 'num1'] }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (60): Visa först tvåhandssiffran 6 (5 + 1) och sedan 0 åt sidan.', tip: '6 tiotal och 0 ental = 60!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här: (5 + 2) följt av 0?',
      a: '70',
      o: ['70', '17', '60', '80'],
      v: () => multiNumSvg('(5 + 2) → 0', [{ pair: ['num5', 'num2'] }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (70): Visa först tvåhandssiffran 7 (5 + 2) och sedan 0 åt sidan.', tip: '7 tiotal och 0 ental = 70!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 7 (5 + 2) följt av 5?',
      a: '75',
      o: ['75', '57', '70', '85'],
      v: () => multiNumSvg('(5 + 2) → 5', [{ pair: ['num5', 'num2'] }, { sep: '→', kind: 'num5' }]),
      how: { t: 'fact', tx: 'Talet 75: Visa först 7 (5 + 2) och direkt efter 5.', tip: '7 tiotal och 5 ental = 75!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här: (5 + 3) följt av 0?',
      a: '80',
      o: ['80', '18', '70', '90'],
      v: () => multiNumSvg('(5 + 3) → 0', [{ pair: ['num5', 'num3'] }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (80): Visa först tvåhandssiffran 8 (5 + 3) och sedan 0 åt sidan.', tip: '8 tiotal och 0 ental = 80!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här: (5 + 4) följt av 0?',
      a: '90',
      o: ['90', '19', '80', '100'],
      v: () => multiNumSvg('(5 + 4) → 0', [{ pair: ['num5', 'num4'] }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (90): Visa först tvåhandssiffran 9 (5 + 4) och sedan 0 åt sidan.', tip: '9 tiotal och 0 ental = 90!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 9 (5 + 4) följt av 9 (5 + 4)?',
      a: '99',
      o: ['99', '90', '88', '100'],
      v: () => multiNumSvg('(5+4) → (5+4)', [{ pair: ['num5', 'num4'] }, { sep: '→', pair: ['num5', 'num4'] }]),
      how: { t: 'fact', tx: 'Talet 99: Sista talet före hundra – 9 tiotal och 9 ental!', tip: '99 + 1 = 100!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket stort tal visas här (1 → 0 → 0)?',
      a: '100',
      o: ['100', '10', '20', '90'],
      v: () => multiNumSvg('1 → 0 → 0', [{ kind: 'num1' }, { sep: '→', kind: 'num0' }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Talet 100 (HUNDRA): Man visar 1 följt av två nollor åt sidan.', tip: '1 och två nollor = 100!' }
    }
  ];

  function genTeckensprak() {
    let idx = Math.floor(Math.random() * STS_BANK.length);
    for (let tries = 0; tries < 20; tries++) {
      if (!recentPool.includes(idx)) break;
      idx = Math.floor(Math.random() * STS_BANK.length);
    }
    recentPool.push(idx);
    if (recentPool.length > 30) recentPool.shift();

    const item = STS_BANK[idx];
    const shufFn = typeof shuf === 'function' ? shuf : (a => a.slice().sort(() => Math.random() - 0.5));
    return {
      badge: '🤟 ' + (item.cat || 'Svenskt teckenspråk'),
      q: item.q,
      a: item.a,
      o: shufFn([...item.o]),
      v: renderVisual(item),
      how: item.how
    };
  }

  if (typeof GEN !== 'undefined') GEN['teckensprak'] = genTeckensprak;
  if (typeof SUBJ !== 'undefined' && !SUBJ.some(x => x[0] === 'teckensprak')) {
    SUBJ.push(['teckensprak', '🤟 Teckenspråk']);
  }
  if (typeof CATS !== 'undefined') {
    const langCat = CATS.find(c => c.id === 'lang');
    if (langCat) {
      langCat.t = 'Språk';
      langCat.desc = 'Teckenspråk, engelska och franska med bildstöd';
      if (!langCat.keys.includes('teckensprak')) langCat.keys.unshift('teckensprak');
    }
  }
})();
