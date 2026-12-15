(function () {
  const recentPool = [];

  /* =========================================================
     1. DETALJERADE HANDFORMER (FÖR HANDALFABET & SIFFROR)
     ========================================================= */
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

  function suVideoFooter(item) {
    const queryWord = encodeURIComponent(item.su || item.a.split('/')[0].trim().toLowerCase());
    const url = `https://teckensprakslexikon.su.se/sok?q=${queryWord}`;
    return `
      <div style="margin-top:7px;padding-top:6px;border-top:1px dashed rgba(47,143,131,.35);text-align:center">
        <a href="${url}" target="_blank" rel="noopener noreferrer"
           style="display:inline-block;background:#2f8f83;color:#fff;text-decoration:none;font-size:13px;font-weight:600;padding:5px 12px;border-radius:999px;box-shadow:0 2px 0 #1e5e56">
          🎬 Se video i Svenskt teckenspråkslexikon
        </a>
        <div style="font-size:10px;color:#3d5a54;margin-top:3px">
          Video: Svenskt teckenspråkslexikon, Stockholms universitet (CC BY-NC-SA)
        </div>
      </div>`;
  }

  function handSvg(kind) {
    const uid = 'h' + Math.random().toString(36).slice(2, 6);
    return `
      <svg viewBox="0 0 230 185" width="224" height="180" role="img" aria-label="Handform i svenskt teckenspråk" style="display:block;margin:0 auto">
        ${svgDefs(uid)}
        ${handCore(kind, uid)}
      </svg>`;
  }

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
      <svg viewBox="0 0 300 185" width="286" height="176" role="img" aria-label="Tal på svenskt teckenspråk" style="display:block;margin:0 auto">
        ${svgDefs(uid)}
        <rect x="62" y="4" width="176" height="23" rx="11.5" fill="#2f8f83"/>
        <text x="150" y="20" text-anchor="middle" font-size="13" font-weight="600" fill="#fff">${badgeLabel}</text>
        ${renderedSteps}
      </svg>`;
  }

  /* =========================================================
     2. TECKENLÄRARE MED RIKTIGA ARTIKULERADE HÄNDER & FINGRAR
     ========================================================= */
  function miniHand(type, x, y, rot = 0, flipX = false, scale = 1) {
    const stroke = '#7c4620';
    const skin = '#f3c39d';
    const shade = '#df9f73';
    const scX = flipX ? -scale : scale;

    const fUp = (fx, fy, fw, fh, frot = 0) => `
      <g transform="rotate(${frot} ${fx + fw / 2} ${fy + fh})">
        <rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="${fw / 2}" fill="${skin}" stroke="${stroke}" stroke-width="1.5"/>
      </g>`;

    const fCurl = (fx, fy, fw = 5.4, fh = 8) =>
      `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="2.7" fill="${shade}" stroke="${stroke}" stroke-width="1.4"/>`;

    const palm = `<rect x="-11" y="-11" width="22" height="22" rx="7" fill="${skin}" stroke="${stroke}" stroke-width="1.6"/>`;

    const types = {
      /* Platt B-hand med 4 raka fingrar och invikt/ansluten tumme */
      flat: () => palm
        + fUp(-10.5, -28, 5, 19, 0)
        + fUp(-5.2, -30, 5, 21, 0)
        + fUp(0.1, -29, 5, 20, 0)
        + fUp(5.4, -26, 4.8, 17, 0)
        + `<rect x="-8" y="-5" width="15" height="5" rx="2.5" fill="${shade}" stroke="${stroke}" stroke-width="1.4"/>`,

      /* Platt hand från sidan med tummen upp (t.ex. Fisk) */
      flat_side: () => `<ellipse cx="0" cy="0" rx="17" ry="9" fill="${skin}" stroke="${stroke}" stroke-width="1.6"/>`
        + `<line x1="-2" y1="-3" x2="15" y2="-3" stroke="${stroke}" stroke-width="1.1" opacity=".55"/>`
        + `<line x1="-2" y1="1" x2="15" y2="1" stroke="${stroke}" stroke-width="1.1" opacity=".55"/>`
        + `<line x1="-2" y1="5" x2="13" y2="5" stroke="${stroke}" stroke-width="1.1" opacity=".55"/>`
        + fUp(-10, -17, 5.5, 12, -18),

      /* Knuten hand (A/S-hand, t.ex. Ja, Pulka) */
      fist: () => `<rect x="-11" y="-10" width="22" height="20" rx="8" fill="${skin}" stroke="${stroke}" stroke-width="1.6"/>`
        + fCurl(-10, -11) + fCurl(-4.8, -12) + fCurl(0.4, -11) + fCurl(5.6, -10, 5, 7.5)
        + `<rect x="-10" y="-4" width="17" height="5.5" rx="2.7" fill="${skin}" stroke="${stroke}" stroke-width="1.5"/>`,

      /* Pekfinger (G-hand, t.ex. Nej, Röd, Stjärna, Ljus) */
      point: () => palm
        + fUp(-9.5, -30, 5.6, 21, -2)
        + fCurl(-3.5, -11) + fCurl(1.8, -10.5) + fCurl(6.8, -9.5, 4.8, 7.5)
        + `<rect x="-8" y="-4" width="14" height="5" rx="2.5" fill="${shade}" stroke="${stroke}" stroke-width="1.4"/>`,

      /* V-hand (pek- och långfinger isär, t.ex. Häst) */
      v_hand: () => palm
        + fUp(-10, -29, 5.4, 20, -11)
        + fUp(-1, -29, 5.4, 20, 11)
        + fCurl(3.5, -10.5) + fCurl(7.8, -9.5, 4.6, 7.5)
        + `<rect x="-7" y="-4" width="13" height="5" rx="2.5" fill="${shade}" stroke="${stroke}" stroke-width="1.4"/>`,

      /* C-hand / grepphand (t.ex. Dricka, Tomte, Snögubbe, Pepparkaka) */
      c_hand: () => `
        <path d="M 10 -16 C -4 -22 -16 -12 -16 0 C -16 12 -4 22 10 16 C 14 14 12 9 8 11 C -1 15 -8 9 -8 0 C -8 -9 -1 -15 8 -11 C 12 -9 14 -14 10 -16 Z"
              fill="${skin}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>`,

      /* Samlade fingertoppar / nypgrepp (t.ex. Äta, Katt, Julklapp) */
      pinch: () => `
        <path d="M -8 10 L -11 -4 L -3 -19 L 4 -19 L 11 -4 L 8 10 Z"
              fill="${skin}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>
        <line x1="-4" y1="-6" x2="-2" y2="-18" stroke="${stroke}" stroke-width="1.2" opacity=".6"/>
        <line x1="0" y1="-6" x2="0" y2="-18" stroke="${stroke}" stroke-width="1.2" opacity=".6"/>
        <line x1="4" y1="-6" x2="2" y2="-18" stroke="${stroke}" stroke-width="1.2" opacity=".6"/>`,

      /* Näbbhand (tumme och pekfinger öppna som en näbb, t.ex. Fågel) */
      beak: () => palm
        + fCurl(-2, -11) + fCurl(3, -10.5) + fCurl(7.5, -9.5, 4.6, 7.5)
        + `<polygon points="-6,-10 -22,-17 -6,-5" fill="${skin}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>
           <polygon points="-6,-2 -21,3 -6,4" fill="${shade}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>`,

      /* Öppen 5-hand med spretande fingrar (t.ex. Sol, Regn, Snö, Julgran, Lucia) */
      spread: () => palm
        + `<g transform="rotate(-38 -9 2)"><rect x="-21" y="-1" width="13" height="5" rx="2.5" fill="${skin}" stroke="${stroke}" stroke-width="1.5"/></g>`
        + fUp(-11, -27, 4.8, 18, -13)
        + fUp(-5.2, -30, 4.8, 21, -4)
        + fUp(0.8, -29, 4.8, 20, 5)
        + fUp(6.5, -25, 4.6, 16, 15),

      /* Y-hand (tumme och lillfinger utsträckta, t.ex. Leka, Gul) */
      y_hand: () => palm
        + `<g transform="rotate(-32 -9 0)"><rect x="-22" y="-2" width="14" height="5.2" rx="2.6" fill="${skin}" stroke="${stroke}" stroke-width="1.5"/></g>`
        + fCurl(-9.5, -11) + fCurl(-4.2, -11.5) + fCurl(1, -11)
        + fUp(6.2, -25, 4.8, 16, 18),

      /* Krokfinger (t.ex. Kompis) */
      hook: () => palm
        + `<path d="M -9 -10 L -9 -22 Q -9 -27 -3 -27 Q 2 -27 1 -20" fill="none" stroke="${skin}" stroke-width="5.5" stroke-linecap="round"/>
           <path d="M -9 -10 L -9 -22 Q -9 -27 -3 -27 Q 2 -27 1 -20" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>`
        + fCurl(-2, -11) + fCurl(3, -10.5) + fCurl(7.5, -9.5, 4.6, 7.5)
    };

    return `
      <g transform="translate(${x}, ${y}) scale(${scX}, ${scale}) rotate(${rot})">
        ${(types[type] || types.flat)()}
      </g>`;
  }

  function personSignSvg(id) {
    const uid = 'p' + Math.random().toString(36).slice(2, 6);
    const stroke = '#6e411d';
    const skin = '#f4c49e';

    const arm = (x1, y1, cx, cy, x2, y2) => `
      <path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#267a70" stroke-width="17" stroke-linecap="round"/>
      <path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#184e48" stroke-width="2" stroke-linecap="round" opacity=".35"/>`;

    const arrow = (d) => `
      <path class="dot-pulse" d="${d}" fill="none" stroke="#ef6f9a" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="5 4"/>`;

    /* Ansiktsmimik (icke-manuella signaler är en viktig del av teckenspråkets grammatik) */
    let faceExpr = `
      <circle cx="127" cy="68" r="3.4" fill="#231810"/>
      <circle cx="153" cy="68" r="3.4" fill="#231810"/>
      <circle cx="128" cy="67" r="1.2" fill="#fff"/>
      <circle cx="154" cy="67" r="1.2" fill="#fff"/>
      <path d="M 133 88 Q 140 93 147 88" stroke="#8c3b2b" stroke-width="2.3" fill="none" stroke-linecap="round"/>`;

    if (['glad', 'hej', 'tack', 'hjarta', 'jul', 'julklapp', 'tomte', 'leka', 'snogubbe', 'pulka'].includes(id)) {
      faceExpr = `
        <path d="M 122 68 Q 127 63 132 68" stroke="#231810" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M 148 68 Q 153 63 158 68" stroke="#231810" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M 131 87 Q 140 97 149 87" stroke="#8c3b2b" stroke-width="2.6" fill="#fff" stroke-linecap="round"/>`;
    } else if (id === 'ledsen' || id === 'forlat') {
      faceExpr = `
        <path d="M 122 69 Q 127 73 132 69" stroke="#231810" stroke-width="2.3" fill="none" stroke-linecap="round"/>
        <path d="M 148 69 Q 153 73 158 69" stroke="#231810" stroke-width="2.3" fill="none" stroke-linecap="round"/>
        <path d="M 132 93 Q 140 86 148 93" stroke="#8c3b2b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        ${id === 'ledsen' ? '<path d="M 118 76 Q 115 83 118 86 Q 121 83 118 76 Z" fill="#38bdf8"/>' : ''}`;
    } else if (id === 'sova') {
      faceExpr = `
        <path d="M 122 69 Q 127 73 132 69" stroke="#231810" stroke-width="2.3" fill="none" stroke-linecap="round"/>
        <path d="M 148 69 Q 153 73 158 69" stroke="#231810" stroke-width="2.3" fill="none" stroke-linecap="round"/>
        <circle cx="140" cy="90" r="2.8" fill="#8c3b2b"/>
        <text x="184" y="42" font-size="17" font-weight="600" fill="#2f8f83">Zzz</text>`;
    }

    const headTilt = id === 'sova' ? 'transform="rotate(11 140 72)"' : '';

    const overlays = {
      /* Vardag, familj, känslor, djur & färger */
      hej: () => arm(176, 134, 198, 102, 186, 62) + miniHand('flat', 186, 60, 14, true, 1.05) + arrow('M 198 46 Q 214 36 226 52') + `<polygon points="228,56 220,51 227,46" fill="#ef6f9a"/>`,
      tack: () => arm(176, 136, 174, 114, 152, 102) + miniHand('flat', 150, 102, -32, false, 1.0) + arrow('M 150 112 Q 156 130 176 138') + `<polygon points="180,140 171,140 175,132" fill="#ef6f9a"/>`,
      forlat: () => arm(176, 138, 168, 134, 146, 134) + miniHand('flat', 144, 134, -15, false, 1.0) + `<path class="dot-pulse" d="M 128 134 A 16 12 0 1 1 160 134" fill="none" stroke="#ef6f9a" stroke-width="3.2" stroke-linecap="round"/>`,
      ja: () => arm(176, 136, 194, 124, 188, 106) + miniHand('fist', 188, 104, 0, true, 1.05) + arrow('M 208 88 V 118') + `<polygon points="208,122 203,114 213,114" fill="#ef6f9a"/><polygon points="208,84 203,92 213,92" fill="#ef6f9a"/>`,
      nej: () => arm(176, 136, 194, 124, 188, 108) + miniHand('point', 188, 106, 0, true, 1.05) + arrow('M 168 74 H 208') + `<polygon points="164,74 172,69 172,79" fill="#ef6f9a"/><polygon points="212,74 204,69 204,79" fill="#ef6f9a"/>`,
      mamma: () => arm(176, 136, 184, 110, 168, 86) + miniHand('flat', 166, 86, -18, false, 1.0) + arrow('M 176 76 Q 184 86 174 98'),
      pappa: () => arm(176, 134, 192, 92, 174, 56) + miniHand('flat', 172, 56, -12, false, 1.0) + arrow('M 182 48 Q 192 56 182 68'),
      kompis: () => arm(104, 138, 114, 136, 132, 136) + arm(176, 138, 166, 136, 148, 136) + miniHand('hook', 132, 138, 70, false, 0.95) + miniHand('hook', 148, 134, -70, true, 0.95) + arrow('M 124 120 Q 140 112 156 120'),
      glad: () => arm(104, 140, 108, 136, 122, 134) + arm(176, 140, 172, 136, 158, 134) + miniHand('flat', 122, 134, 18, false, 0.95) + miniHand('flat', 158, 134, -18, true, 0.95) + arrow('M 102 152 V 118') + arrow('M 178 152 V 118') + `<polygon points="102,114 97,122 107,122" fill="#ef6f9a"/><polygon points="178,114 173,122 183,122" fill="#ef6f9a"/>`,
      ledsen: () => arm(104, 138, 96, 112, 112, 88) + arm(176, 138, 184, 112, 168, 88) + miniHand('point', 112, 88, 12, false, 0.95) + miniHand('point', 168, 88, -12, true, 0.95) + arrow('M 94 84 V 114') + arrow('M 186 84 V 114') + `<polygon points="94,118 89,110 99,110" fill="#ef6f9a"/><polygon points="186,118 181,110 191,110" fill="#ef6f9a"/>`,
      sova: () => arm(176, 134, 190, 104, 174, 80) + miniHand('flat', 172, 80, -24, false, 1.0) + miniHand('flat', 177, 83, -24, false, 1.0),
      ata: () => arm(176, 136, 178, 114, 158, 96) + miniHand('pinch', 156, 96, -28, false, 1.05) + arrow('M 178 108 L 160 96') + `<polygon points="157,94 166,94 161,102" fill="#ef6f9a"/>`,
      dricka: () => arm(176, 136, 188, 114, 172, 94) + miniHand('c_hand', 168, 92, -25, false, 1.05) + arrow('M 186 106 Q 178 88 162 84'),
      leka: () => arm(104, 138, 94, 118, 102, 104) + arm(176, 138, 186, 118, 178, 104) + miniHand('y_hand', 102, 104, -15, false, 1.0) + miniHand('y_hand', 178, 104, 15, true, 1.0) + arrow('M 84 94 Q 100 84 116 94') + arrow('M 164 94 Q 180 84 196 94'),
      katt: () => arm(104, 138, 94, 110, 112, 88) + arm(176, 138, 186, 110, 168, 88) + miniHand('pinch', 112, 88, -65, false, 0.95) + miniHand('pinch', 168, 88, 65, true, 0.95) + arrow('M 102 82 H 72') + arrow('M 178 82 H 208') + `<polygon points="68,82 76,77 76,87" fill="#ef6f9a"/><polygon points="212,82 204,77 204,87" fill="#ef6f9a"/>`,
      hast: () => arm(176, 134, 196, 94, 180, 56) + miniHand('v_hand', 178, 56, 12, true, 1.05) + arrow('M 168 24 Q 180 16 192 24'),
      hund: () => arm(176, 138, 198, 144, 204, 162) + miniHand('flat', 204, 162, 145, true, 1.0) + arrow('M 192 144 Q 212 144 212 166'),
      fagel: () => arm(174, 136, 174, 114, 158, 94) + miniHand('beak', 158, 94, 0, false, 1.1) + arrow('M 134 80 Q 124 88 134 96'),
      fisk: () => arm(176, 138, 194, 132, 208, 132) + miniHand('flat_side', 208, 132, 0, false, 1.1) + arrow('M 190 116 Q 204 108 218 116 Q 232 124 246 116'),
      hjarta: () => arm(104, 140, 110, 136, 126, 136) + arm(176, 140, 170, 136, 154, 136) + `<path d="M 140 162 C 112 142 106 123 123 116 C 132 113 138 120 140 126 C 142 120 148 113 157 116 C 174 123 168 142 140 162 Z" fill="#ef6f9a" stroke="#be185d" stroke-width="1.8" opacity=".92"/>` + miniHand('pinch', 124, 136, 35, false, 0.9) + miniHand('pinch', 156, 136, -35, true, 0.9),
      bok: () => arm(104, 142, 98, 142, 106, 144) + arm(176, 142, 182, 142, 174, 144) + `<path d="M 98 124 L 140 132 L 182 124 L 182 160 L 140 168 L 98 160 Z" fill="#fff" stroke="#2f8f83" stroke-width="2.4"/><line x1="140" y1="132" x2="140" y2="168" stroke="#2f8f83" stroke-width="2.4"/>` + miniHand('flat', 106, 146, 75, false, 0.9) + miniHand('flat', 174, 146, -75, true, 0.9),
      hus: () => arm(104, 140, 108, 126, 124, 118) + arm(176, 140, 172, 126, 156, 118) + `<polyline points="92,146 140,108 188,146" fill="none" stroke="#ffd166" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><polyline points="92,146 140,108 188,146" fill="none" stroke="#d97706" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` + miniHand('flat', 126, 120, 42, false, 0.95) + miniHand('flat', 154, 120, -42, true, 0.95),
      sol: () => arm(176, 132, 198, 98, 200, 62) + `<circle cx="208" cy="34" r="15" fill="#ffd166" stroke="#d97706" stroke-width="2"/>` + arrow('M 188 34 A 20 20 0 1 1 228 34') + miniHand('spread', 200, 60, 0, true, 1.0),
      regn: () => arm(104, 138, 92, 112, 98, 92) + arm(176, 138, 188, 112, 182, 92) + miniHand('spread', 98, 92, 160, false, 0.95) + miniHand('spread', 182, 92, -160, true, 0.95) + arrow('M 94 114 V 148') + arrow('M 186 114 V 148') + `<path d="M 80 128 Q 77 134 80 137 Q 83 134 80 128 Z" fill="#38bdf8"/><path d="M 200 128 Q 197 134 200 137 Q 203 134 200 128 Z" fill="#38bdf8"/>`,
      rod: () => arm(174, 136, 168, 114, 152, 96) + `<ellipse cx="140" cy="91" rx="9" ry="4" fill="#ef4444" opacity=".8"/>` + miniHand('point', 152, 98, -22, false, 1.0) + arrow('M 162 104 V 124'),
      bla: () => arm(176, 136, 192, 110, 176, 82) + `<circle cx="166" cy="78" r="5" fill="#3b82f6" opacity=".75"/>` + miniHand('flat', 176, 82, 18, true, 1.0) + arrow('M 184 74 L 210 66'),
      gron: () => arm(176, 136, 188, 112, 172, 88) + `<ellipse cx="164" cy="86" rx="7" ry="4" transform="rotate(-25 164 86)" fill="#22c55e" opacity=".8"/>` + miniHand('flat', 172, 88, -14, false, 1.0) + arrow('M 176 80 Q 190 88 178 102'),
      gul: () => arm(176, 136, 194, 112, 184, 86) + `<circle cx="212" cy="84" r="10" fill="#facc15" stroke="#ca8a04" stroke-width="1.6"/>` + miniHand('y_hand', 184, 86, 10, true, 1.0) + arrow('M 196 74 Q 210 66 222 76'),

      /* Jul & Vinter */
      jul: () => `<polygon points="140,10 144,20 155,20 146,26 149,36 140,30 131,36 134,26 125,20 136,20" fill="#ffd166" stroke="#d97706" stroke-width="1.6"/>` + arm(104, 140, 112, 128, 126, 118) + arm(176, 140, 168, 128, 154, 118) + miniHand('spread', 126, 118, -20, false, 0.95) + miniHand('spread', 154, 118, 20, true, 0.95) + arrow('M 110 116 L 92 150') + arrow('M 170 116 L 188 150'),
      tomte: () => `<path d="M 122 94 Q 140 152 158 94 Q 140 104 122 94 Z" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>` + arm(174, 138, 168, 124, 148, 118) + miniHand('c_hand', 146, 118, 0, false, 1.0) + arrow('M 140 112 V 154') + `<polygon points="140,158 135,150 145,150" fill="#ef6f9a"/>`,
      julklapp: () => `<rect x="118" y="122" width="44" height="36" rx="6" fill="#ef4444" stroke="#991b1b" stroke-width="2"/><rect x="136" y="122" width="8" height="36" fill="#ffd166"/><rect x="118" y="136" width="44" height="8" fill="#ffd166"/>` + arm(104, 140, 110, 124, 126, 116) + arm(176, 140, 170, 124, 154, 116) + miniHand('pinch', 126, 116, 40, false, 0.95) + miniHand('pinch', 154, 116, -40, true, 0.95),
      sno: () => arm(104, 138, 92, 110, 98, 88) + arm(176, 138, 188, 110, 182, 88) + miniHand('spread', 98, 88, -10, false, 0.95) + miniHand('spread', 182, 88, 10, true, 0.95) + arrow('M 94 106 Q 86 126 96 146') + arrow('M 186 106 Q 194 126 184 146') + `<text x="70" y="126" font-size="16">❄️</text><text x="196" y="136" font-size="16">❄️</text>`,
      snogubbe: () => `<circle cx="206" cy="146" r="16" fill="#fff" stroke="#94a3b8" stroke-width="2"/><circle cx="206" cy="122" r="11" fill="#fff" stroke="#94a3b8" stroke-width="2"/><circle cx="203" cy="120" r="1.5" fill="#1e293b"/><circle cx="209" cy="120" r="1.5" fill="#1e293b"/>` + arm(176, 136, 186, 126, 192, 122) + miniHand('c_hand', 192, 122, 10, true, 0.95),
      stjarna: () => arm(104, 136, 94, 100, 104, 68) + arm(176, 136, 186, 100, 176, 68) + miniHand('point', 104, 68, -8, false, 1.0) + miniHand('point', 176, 68, 8, true, 1.0) + `<text x="88" y="34" font-size="18">✨</text><text x="174" y="34" font-size="18">✨</text>`,
      julgran: () => `<polygon points="140,104 104,158 176,158" fill="#16a34a" stroke="#14532d" stroke-width="2" opacity=".88"/><polygon points="140,96 143,103 150,103 144,107 146,114 140,110 134,114 136,107 130,103 137,103" fill="#ffd166"/>` + arm(104, 140, 108, 126, 122, 114) + arm(176, 140, 172, 126, 158, 114) + miniHand('spread', 122, 114, -20, false, 0.95) + miniHand('spread', 158, 114, 20, true, 0.95),
      pepparkaka: () => `<path d="M 164 92 C 154 84 146 90 150 100 C 154 108 164 114 164 114 C 164 114 174 108 178 100 C 182 90 174 84 164 92 Z" fill="#9a4e1c" stroke="#5e3616" stroke-width="2"/>` + arm(176, 136, 186, 116, 174, 102) + miniHand('c_hand', 174, 102, -20, false, 1.0) + arrow('M 178 108 L 162 98'),
      lucia: () => `<ellipse cx="140" cy="40" rx="28" ry="6" fill="#16a34a" stroke="#14532d" stroke-width="1.6"/><rect x="124" y="24" width="4" height="15" fill="#fff"/><rect x="138" y="22" width="4" height="17" fill="#fff"/><rect x="152" y="24" width="4" height="15" fill="#fff"/><circle cx="126" cy="20" r="3" fill="#f59e0b"/><circle cx="140" cy="18" r="3" fill="#f59e0b"/><circle cx="154" cy="20" r="3" fill="#f59e0b"/>` + arm(104, 136, 90, 94, 104, 54) + arm(176, 136, 190, 94, 176, 54) + miniHand('spread', 104, 54, -10, false, 0.95) + miniHand('spread', 176, 54, 10, true, 0.95),
      ljus: () => `<path class="dot-pulse" d="M 190 48 Q 184 58 190 64 Q 196 58 190 48 Z" fill="#f97316"/>` + arm(176, 134, 194, 114, 190, 94) + miniHand('point', 190, 94, 0, true, 1.05),
      pulka: () => `<path d="M 108 156 Q 140 166 172 156" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>` + arm(104, 140, 110, 136, 124, 136) + arm(176, 140, 170, 136, 156, 136) + miniHand('fist', 124, 136, 0, false, 0.95) + miniHand('fist', 156, 136, 0, true, 0.95) + arrow('M 114 148 L 166 158'),
      vantar: () => arm(104, 140, 112, 136, 128, 136) + arm(176, 140, 166, 134, 150, 132) + miniHand('flat', 128, 138, 75, false, 0.95) + miniHand('flat', 150, 130, -75, true, 0.95) + arrow('M 162 128 L 138 134')
    };

    return `
      <svg viewBox="0 0 280 192" width="272" height="186" role="img" aria-label="Teckenlärare visar tecken" style="display:block;margin:0 auto">
        <defs>
          <linearGradient id="${uid}sh" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38a396"/>
            <stop offset="100%" stop-color="#226c63"/>
          </linearGradient>
        </defs>
        <ellipse cx="140" cy="182" rx="64" ry="6" fill="rgba(35,64,59,.15)"/>
        <!-- Bål / Tröja -->
        <path d="M 94 178 C 94 138 112 122 140 122 C 168 122 186 138 186 178 Z"
              fill="url(#${uid}sh)" stroke="#184e48" stroke-width="2"/>
        <path d="M 126 123 L 140 137 L 154 123" fill="#fff" stroke="#184e48" stroke-width="1.6"/>
        <!-- Hals -->
        <rect x="131" y="102" width="18" height="24" rx="7" fill="${skin}" stroke="${stroke}" stroke-width="1.8"/>
        <!-- Huvud & Ansikte -->
        <g ${headTilt}>
          <circle cx="113" cy="74" r="6" fill="${skin}" stroke="${stroke}" stroke-width="1.6"/>
          <circle cx="167" cy="74" r="6" fill="${skin}" stroke="${stroke}" stroke-width="1.6"/>
          <path d="M 114 68 C 114 44 126 38 140 38 C 154 38 166 44 166 68 C 166 91 154 104 140 104 C 126 104 114 91 114 68 Z"
                fill="${skin}" stroke="${stroke}" stroke-width="2"/>
          <!-- Hår -->
          <path d="M 113 64 C 112 40 126 33 142 33 C 158 33 168 42 167 64 C 163 48 152 46 140 48 C 128 50 118 52 113 64 Z"
                fill="#5c3818" stroke="#3b220c" stroke-width="1.6"/>
          <!-- Ögonbryn & Kinder -->
          <path d="M 122 61 Q 127 58 132 61" stroke="#4a2c12" stroke-width="1.8" stroke-linecap="round" fill="none"/>
          <path d="M 148 61 Q 153 58 158 61" stroke="#4a2c12" stroke-width="1.8" stroke-linecap="round" fill="none"/>
          <ellipse cx="122" cy="79" rx="5.5" ry="3.2" fill="#ef6f9a" opacity=".28"/>
          <ellipse cx="158" cy="79" rx="5.5" ry="3.2" fill="#ef6f9a" opacity=".28"/>
          <path d="M 140 69 L 138 78 L 142 79" stroke="#b9774b" stroke-width="1.7" fill="none" stroke-linecap="round"/>
          ${faceExpr}
        </g>
        ${(overlays[id] || overlays.hej)()}
      </svg>`;
  }

  function renderVisual(item) {
    const svgHtml = item.v();
    let mediaHtml = svgHtml;
    if (item.img) {
      const safeSrc = String(item.img).replace(/"/g, '&quot;');
      mediaHtml = `
        <img src="${safeSrc}" alt="Teckenspråksbild"
             style="width:100%;max-height:190px;object-fit:contain;border-radius:14px;display:block;margin:0 auto"
             onerror="this.outerHTML=this.nextElementSibling.innerHTML">
        <template>${svgHtml}</template>`;
    }
    return `
      <div class="sketch" style="max-width:308px;background:linear-gradient(180deg,#f5fcfa 0%,#e2f3ee 100%);border:3px solid var(--acc);padding:8px">
        ${mediaHtml}
        ${suVideoFooter(item)}
      </div>`;
  }

  /* =========================================================
     3. FRÅGEBANK (95 ÖVNINGAR MED PEDAGOGISKA FÖRKLARINGAR)
     ========================================================= */
  const STS_BANK = [
    /* === 1. JUL & VINTER (12 SÄSONGSÖVNINGAR) === */
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vilket julord tecknas här?',
      a: 'Jul',
      su: 'jul',
      o: ['Jul', 'Sommar', 'Skola', 'Fisk'],
      v: () => personSignSvg('jul'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Båda 5-händerna formar en julgran uppifrån och utåt nedåt med ett glatt leende.',
        tip: 'Perfekt tecken att använda hela december!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vem kommer med klappar och har långt skägg?',
      a: 'Tomte',
      su: 'tomte',
      o: ['Tomte', 'Katt', 'Pappa', 'Fågel'],
      v: () => personSignSvg('tomte'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: C-handen drar ett långt, fluffigt tomteskägg från hakan rakt nedåt.',
        tip: 'Tänk på tomtens långa vita skägg!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad knyter händerna snöre och rosett runt?',
      a: 'Julklapp / Paket',
      su: 'julklapp',
      o: ['Julklapp / Paket', 'Bok', 'Pepparkaka', 'Regn'],
      v: () => personSignSvg('julklapp'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Fingrarna knyter ett snöre och en rosett ovanpå ett paket.',
        tip: 'Precis som när man slår in en julklapp!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vilket julträd formas med båda händerna?',
      a: 'Julgran',
      su: 'julgran',
      o: ['Julgran', 'Hus', 'Sol', 'Häst'],
      v: () => personSignSvg('julgran'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Båda 5-händerna ritar granens grenar från toppen och utåt nedåt.',
        tip: 'Tänk på hur en gran är smal i toppen och bred nertill!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad dalar mjukt ner från himlen på vintern?',
      a: 'Snö',
      su: 'snö',
      o: ['Snö', 'Sol', 'Äta', 'Hund'],
      v: () => personSignSvg('sno'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Båda 5-händerna med spretande fingrar svävar sakta från sida till sida nedåt.',
        tip: 'Låt händerna dansa som lätta snöflingor!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad formas av runda snöbollar på vintern?',
      a: 'Snögubbe',
      su: 'snögubbe',
      o: ['Snögubbe', 'Tomte', 'Hus', 'Bok'],
      v: () => personSignSvg('snogubbe'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: C-händerna formar runda snöbollar staplade på varandra.',
        tip: 'Forma först en stor snöboll nertill och en mindre upptill!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad pekar fingrarna på som glittrar på vinterhimlen?',
      a: 'Stjärna',
      su: 'stjärna',
      o: ['Stjärna', 'Regn', 'Bok', 'Sova'],
      v: () => personSignSvg('stjarna'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Pekfingrarna (G-händer) pekar uppåt mot himlen och blinkar/gnistrar.',
        tip: 'Titta upp mot stjärnorna när du tecknar!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vilket gott julbak tecknas här?',
      a: 'Pepparkaka / Kaka',
      su: 'pepparkaka',
      o: ['Pepparkaka / Kaka', 'Dricka', 'Katt', 'Hus'],
      v: () => personSignSvg('pepparkaka'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Krökt C-hand förs mot munnen som när man tar en tugga av en kaka.',
        tip: 'Man kan också forma ett hjärta först för pepparkakshjärta!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vem har ljus i håret den 13 december?',
      a: 'Lucia',
      su: 'lucia',
      o: ['Lucia', 'Tomte', 'Kompis', 'Häst'],
      v: () => personSignSvg('lucia'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Båda 5-händerna hålls ovanför huvudet med spretande fingrar som ljuslågor.',
        tip: 'Fingrarna föreställer ljusen i Luciakronan!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad tänder vi i adventsljusstaken på vintern?',
      a: 'Ljus / Stearinljus',
      su: 'ljus',
      o: ['Ljus / Stearinljus', 'Snö', 'Fisk', 'Regn'],
      v: () => personSignSvg('ljus'),
      how: {
        t: 'fact',
        tx: 'Handform: Pekfingret hålls rakt upp som ett ljus medan lågan glöder i toppen.',
        tip: 'Pekfingret är själva ljuset!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad åker man nerför snöbacken i?',
      a: 'Pulka / Åka pulka',
      su: 'pulka',
      o: ['Pulka / Åka pulka', 'Bok', 'Sova', 'Katt'],
      v: () => personSignSvg('pulka'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Knutna händer håller i pulkasnöret och glider framåt/nedåt.',
        tip: 'Luta dig lite bakåt precis som när man susar nerför backen!'
      }
    },
    {
      cat: 'Jul & Vinter 🎄',
      q: 'Vad drar man på händerna när det är kallt ute?',
      a: 'Vantar / Handskar',
      su: 'vante',
      o: ['Vantar / Handskar', 'Sol', 'Äta', 'Häst'],
      v: () => personSignSvg('vantar'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Ena flata handen stryker över den andra handens ovansida som när man drar på en vante.',
        tip: 'Gör rörelsen på båda händerna precis som när du klär på dig!'
      }
    },

    /* === 2. VARDAGSORD, FAMILJ, KÄNSLOR, DJUR & FÄRGER (28 ÖVNINGAR) === */
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket hälsningsord tecknas här?',
      a: 'Hej',
      su: 'hej',
      o: ['Hej', 'Sova', 'Katt', 'Regn'],
      v: () => personSignSvg('hej'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Öppen flat B-hand vid pannan/tinningen som vinkar utåt. Mimik: Ett glatt leende!',
        tip: 'Kom ihåg ögonkontakt och ett leende när du tecknar HEJ.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket artighetsord tecknas från hakan?',
      a: 'Tack',
      su: 'tack',
      o: ['Tack', 'Nej', 'Häst', 'Bok'],
      v: () => personSignSvg('tack'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Flat B-hand (handflatan inåt) vid hakan som förs mjukt framåt och nedåt.',
        tip: 'Nicka lätt med huvudet samtidigt som du för handen från hakan.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad tecknas med en cirkelrörelse på bröstet?',
      a: 'Förlåt',
      su: 'förlåt',
      o: ['Förlåt', 'Glad', 'Sol', 'Häst'],
      v: () => personSignSvg('forlat'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Flat handflata läggs mot bröstet och gör en mjuk cirkelrörelse.',
        tip: 'Använd ett vänligt och ångerfullt ansiktsuttryck!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad betyder det här tecknet med knuten hand?',
      a: 'Ja',
      su: 'ja',
      o: ['Ja', 'Nej', 'Tack', 'Ledsen'],
      v: () => personSignSvg('ja'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Knuten hand vid axeln som nickar upp och ner – precis som huvudet!',
        tip: 'Nicka med huvudet samtidigt som handen nickar.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad betyder det här tecknet med pekfingret?',
      a: 'Nej',
      su: 'nej',
      o: ['Nej', 'Ja', 'Glad', 'Sol'],
      v: () => personSignSvg('nej'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Pekfingret (G-hand) rakt upp och vickar från sida till sida.',
        tip: 'Skaka lätt på huvudet samtidigt – mimiken är en del av grammatiken!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken familjemedlem tecknas vid kinden?',
      a: 'Mamma',
      su: 'mamma',
      o: ['Mamma', 'Pappa', 'Hund', 'Sol'],
      v: () => personSignSvg('mamma'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Flat hand rör sig mjukt vid kinden/hakan.',
        tip: 'Mamma görs vid kinden/hakan och Pappa vid pannan!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken familjemedlem tecknas vid pannan?',
      a: 'Pappa',
      su: 'pappa',
      o: ['Pappa', 'Mamma', 'Katt', 'Bok'],
      v: () => personSignSvg('pappa'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Flat hand rör sig vid pannan/tinningen.',
        tip: 'Mamma görs vid kinden och Pappa vid pannan!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad betyder det här tecknet när pekfingrarna krokar i varandra?',
      a: 'Kompis / Vän',
      su: 'kompis',
      o: ['Kompis / Vän', 'Sova', 'Regn', 'Häst'],
      v: () => personSignSvg('kompis'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Båda pekfingrarna krokar i varandra framför kroppen.',
        tip: 'Precis som två kompisar som hakar i varandra!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken känsla visas med båda händerna uppåt över bröstet?',
      a: 'Glad',
      su: 'glad',
      o: ['Glad', 'Ledsen', 'Sova', 'Dricka'],
      v: () => personSignSvg('glad'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Båda flata händerna förs uppåt över bröstet med ett stort leende.',
        tip: 'Ansiktsuttrycket visar känslan lika mycket som händerna.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken känsla visas längs kinderna?',
      a: 'Ledsen',
      su: 'ledsen',
      o: ['Ledsen', 'Glad', 'Hej', 'Hus'],
      v: () => personSignSvg('ledsen'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Pekfingrarna förs nedåt längs kinderna som tårar.',
        tip: 'Låt ansiktsuttrycket visa att man är ledsen!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad betyder det här tecknet vid kinden?',
      a: 'Sova',
      su: 'sova',
      o: ['Sova', 'Äta', 'Katt', 'Bok'],
      v: () => personSignSvg('sova'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Lägg ihop båda flata händerna mot kinden och luta huvudet lite åt sidan.',
        tip: 'Blunda gärna en sekund så syns det direkt!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket vardagsord tecknas mot munnen?',
      a: 'Äta',
      su: 'äta',
      o: ['Äta', 'Dricka', 'Sova', 'Regn'],
      v: () => personSignSvg('ata'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Samlade fingertoppar (nyphand) som förs mot munnen ett par gånger.',
        tip: 'Tänk på att du för en bit mat till munnen.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad tecknas med C-handen mot munnen?',
      a: 'Dricka',
      su: 'dricka',
      o: ['Dricka', 'Äta', 'Häst', 'Sol'],
      v: () => personSignSvg('dricka'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Forma handen som runt ett glas (C-hand) och luta den mot munnen.',
        tip: 'Tänk på hur handen håller i ett vattenglas.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad gör händerna när tumme och lillfinger (Y-hand) vickar glatt?',
      a: 'Leka',
      su: 'leka',
      o: ['Leka', 'Sova', 'Grön', 'Bok'],
      v: () => personSignSvg('leka'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Båda händerna i Y-form (tumme och lillfinger ut) vickar fram och tillbaka.',
        tip: 'Ett glatt tecken med mycket energi!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket djur tecknas med morrhår ut från kinderna?',
      a: 'Katt',
      su: 'katt',
      o: ['Katt', 'Häst', 'Hund', 'Fisk'],
      v: () => personSignSvg('katt'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Samlade fingertoppar drar morrhår utåt åt sidorna från kinderna.',
        tip: 'Tänk på kattens långa morrhår!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket djur visas med två fingrar vid tinningen?',
      a: 'Häst',
      su: 'häst',
      o: ['Häst', 'Katt', 'Hund', 'Fågel'],
      v: () => personSignSvg('hast'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Pek- och långfinger (V-hand) vid tinningen/örat som vickar som hästöron.',
        tip: 'Sätt handen vid sidan av huvudet där hästens öron sitter.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket djur klappar handen på benet efter?',
      a: 'Hund',
      su: 'hund',
      o: ['Hund', 'Fisk', 'Katt', 'Sol'],
      v: () => personSignSvg('hund'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Klappa lätt med flat hand på låret/benet som när man ropar på en hund.',
        tip: 'Precis som när man lockar på en vovve!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket djur visas med en näbb vid munnen?',
      a: 'Fågel',
      su: 'fågel',
      o: ['Fågel', 'Fisk', 'Häst', 'Bok'],
      v: () => personSignSvg('fagel'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Tumme och pekfinger öppnas och stängs som en fågelnäbb framåt från munnen.',
        tip: 'Tänk på en liten fågel som kvittrar!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket djur simmar framåt med handen?',
      a: 'Fisk',
      su: 'fisk',
      o: ['Fisk', 'Fågel', 'Hund', 'Hus'],
      v: () => personSignSvg('fisk'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Flat hand med tummen uppåt som slingrar sig framåt som en simmande fisk.',
        tip: 'Vicka handen från sida till sida precis som en fiskstjärt!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad betyder det här tecknet över bröstet?',
      a: 'Hjärta / Älskar',
      su: 'hjärta',
      o: ['Hjärta / Älskar', 'Bok', 'Hus', 'Regn'],
      v: () => personSignSvg('hjarta'),
      how: {
        t: 'fact',
        tx: 'Plats & rörelse: Händerna formar ett hjärta över bröstet.',
        tip: 'Ett fint tecken att visa för familjen!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket skolord tecknas när händerna öppnas som sidor?',
      a: 'Bok',
      su: 'bok',
      o: ['Bok', 'Hus', 'Sol', 'Tack'],
      v: () => personSignSvg('bok'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Lägg ihop flata handflator och öppna händerna som en bok.',
        tip: 'Precis som när du slår upp en sagobok!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vad tecknas när händerna möts i ett tak?',
      a: 'Hus',
      su: 'hus',
      o: ['Hus', 'Bok', 'Sol', 'Hej'],
      v: () => personSignSvg('hus'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Flata händer möts i en spets som ett hustak.',
        tip: 'Forma takets spets med båda händerna framför dig.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket väderord tecknas uppe i luften?',
      a: 'Sol',
      su: 'sol',
      o: ['Sol', 'Regn', 'Hus', 'Sova'],
      v: () => personSignSvg('sol'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Rita en rund sol och öppna 5-handen med spretande fingrar som solstrålar.',
        tip: 'Titta lite upp mot solen när du gör tecknet.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilket väderord visas med fingrar som faller nedåt?',
      a: 'Regn',
      su: 'regn',
      o: ['Regn', 'Sol', 'Katt', 'Glad'],
      v: () => personSignSvg('regn'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Båda 5-händerna med spretande fingrar förs nedåt som regndroppar.',
        tip: 'Låt fingrarna vicka lätt på vägen ner.'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken färg tecknas med pekfingret vid läpparna?',
      a: 'Röd',
      su: 'röd',
      o: ['Röd', 'Blå', 'Grön', 'Gul'],
      v: () => personSignSvg('rod'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Pekfingret (G-hand) rör sig nedåt från underläppen.',
        tip: 'Tänk på att läpparna är röda!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken färg tecknas ut från kinden mot himlen?',
      a: 'Blå',
      su: 'blå',
      o: ['Blå', 'Röd', 'Grön', 'Gul'],
      v: () => personSignSvg('bla'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Flat hand förs utåt/uppåt från kinden mot himlens färg.',
        tip: 'Tänk på den blå himlen!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken färg tecknas mjukt vid kinden?',
      a: 'Grön',
      su: 'grön',
      o: ['Grön', 'Röd', 'Blå', 'Gul'],
      v: () => personSignSvg('gron'),
      how: {
        t: 'fact',
        tx: 'Handform & plats: Flat hand rör sig mjukt vid kinden som ett grönt blad.',
        tip: 'Tänk på gröna blad och gräs!'
      }
    },
    {
      cat: 'Vardag & Familj 🏡',
      q: 'Vilken solig färg tecknas med Y-hand vid sidan av huvudet?',
      a: 'Gul',
      su: 'gul',
      o: ['Gul', 'Röd', 'Blå', 'Grön'],
      v: () => personSignSvg('gul'),
      how: {
        t: 'fact',
        tx: 'Handform & rörelse: Y-handen (tumme och lillfinger ut) vickar vid sidan av huvudet.',
        tip: 'Tänk på en lysande gul sol!'
      }
    },

    /* === 3. HELA SVENSKA HANDALFABETET (A–Ö, 29 BOKSTÄVER) === */
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'A',
      su: 'a',
      o: ['A', 'B', 'S', 'Y'],
      v: () => handSvg('letA'),
      how: { t: 'fact', tx: 'Handform A: Knyt fingrarna och lägg tummen rakt upp utmed pekfingrets sida.', tip: 'Tummen står rakt upp bredvid knogen.' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'B',
      su: 'b',
      o: ['B', 'L', 'V', 'W'],
      v: () => handSvg('letB'),
      how: { t: 'fact', tx: 'Handform B: Alla fyra fingrar tätt ihop rakt upp och tummen invikt över handflatan.', tip: 'En helt platt hand framåt blir bokstaven B.' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'C',
      su: 'c',
      o: ['C', 'O', 'G', 'U'],
      v: () => handSvg('letC'),
      how: { t: 'fact', tx: 'Handform C: Böj fingrarna och tummen så att handen ser ut precis som ett C.', tip: 'Titta på handen från sidan så ser du ett C!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'D',
      su: 'd',
      o: ['D', 'I', 'L', 'P'],
      v: () => handSvg('letD'),
      how: { t: 'fact', tx: 'Handform D: Pekfingret rakt upp medan tummen och övriga fingrar möts i en ring.', tip: 'Stolpen och magen på ett litet d!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'E',
      su: 'e',
      o: ['E', 'C', 'M', 'S'],
      v: () => handSvg('letE'),
      how: { t: 'fact', tx: 'Handform E: Böj alla fyra fingrar som en klo/krok in mot tummen.', tip: 'Fingrarna ser ut som de tre strecken på ett E!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'F',
      su: 'f',
      o: ['F', 'W', 'B', 'K'],
      v: () => handSvg('letF'),
      how: { t: 'fact', tx: 'Handform F: Tumme och pekfinger möts i en ring medan de tre andra fingrarna pekar rakt upp.', tip: 'Ser ut precis som ett OK-tecken!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'G',
      su: 'g',
      o: ['G', 'H', 'Q', 'Z'],
      v: () => handSvg('letG'),
      how: { t: 'fact', tx: 'Handform G: Pekfingret och tummen pekar rakt ut åt sidan parallellt med varandra.', tip: 'Pekfinger och tumme åt sidan = G!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'H',
      su: 'h',
      o: ['H', 'G', 'U', 'N'],
      v: () => handSvg('letH'),
      how: { t: 'fact', tx: 'Handform H: Pek- och långfinger pekar rakt ut åt sidan tätt ihop.', tip: 'Två fingrar åt sidan = H (till skillnad från G som har ett)!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'I',
      su: 'i',
      o: ['I', 'J', 'L', 'Y'],
      v: () => handSvg('letI'),
      how: { t: 'fact', tx: 'Handform I: Sträck bara upp lillfingret rakt upp och håll ner de andra fingrarna.', tip: 'I är litet och smalt – precis som lillfingret!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav ritas med lillfingret i en krok?',
      a: 'J',
      su: 'j',
      o: ['J', 'I', 'Z', 'Y'],
      v: () => handSvg('letJ'),
      how: { t: 'fact', tx: 'Handform & rörelse J: Börja som I (lillfingret upp) och rita en krok nedåt åt sidan som ett J!', tip: 'I + krok i luften = J!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'K',
      su: 'k',
      o: ['K', 'P', 'V', 'R'],
      v: () => handSvg('letK'),
      how: { t: 'fact', tx: 'Handform K: Pekfinger uppåt, långfinger snett utåt och tummen emellan dem.', tip: 'Fingrarna bildar benen på bokstaven K!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'L',
      su: 'l',
      o: ['L', 'I', 'D', 'Y'],
      v: () => handSvg('letL'),
      how: { t: 'fact', tx: 'Handform L: Pekfingret rakt upp och tummen rakt ut åt sidan.', tip: 'Handen bildar ett tydligt L!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav har tre fingrar nedåt över tummen?',
      a: 'M',
      su: 'm',
      o: ['M', 'N', 'W', 'E'],
      v: () => handSvg('letM'),
      how: { t: 'fact', tx: 'Handform M: Pek-, lång- och ringfinger pekar nedåt över tummen.', tip: 'M har tre ben – därför tre fingrar nedåt!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav har två fingrar nedåt över tummen?',
      a: 'N',
      su: 'n',
      o: ['N', 'M', 'U', 'H'],
      v: () => handSvg('letN'),
      how: { t: 'fact', tx: 'Handform N: Pek- och långfinger pekar nedåt över tummen.', tip: 'N har två ben – därför två fingrar nedåt (M har tre)!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'O',
      su: 'o',
      o: ['O', 'Ö', 'C', 'Q'],
      v: () => handSvg('letO'),
      how: { t: 'fact', tx: 'Handform O: Låt fingertopparna möta tummen så att det blir en rund ring.', tip: 'En rund cirkel med fingrarna blir bokstaven O.' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav ser ut som ett upp-och-nervänt K?',
      a: 'P',
      su: 'p',
      o: ['P', 'K', 'Q', 'D'],
      v: () => handSvg('letP'),
      how: { t: 'fact', tx: 'Handform P: Samma handform som K men vänd nedåt så pekfingret pekar rakt ner.', tip: 'Stolpen på P går nedåt!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav pekar nedåt som ett G mot marken?',
      a: 'Q',
      su: 'q',
      o: ['Q', 'G', 'P', 'O'],
      v: () => handSvg('letQ'),
      how: { t: 'fact', tx: 'Handform Q: Tumme och pekfinger pekar snett nedåt.', tip: 'Som G men riktat nedåt!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav har pek- och långfingret korsade?',
      a: 'R',
      su: 'r',
      o: ['R', 'U', 'V', 'K'],
      v: () => handSvg('letR'),
      how: { t: 'fact', tx: 'Handform R: Korsa långfingret över pekfingret rakt upp.', tip: 'Korsade fingrar = R!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav är en knuten hand med tummen framför?',
      a: 'S',
      su: 's',
      o: ['S', 'A', 'E', 'T'],
      v: () => handSvg('letS'),
      how: { t: 'fact', tx: 'Handform S: Knyt handen och lägg tummen tvärs över fingrarnas framsida.', tip: 'Till skillnad från A där tummen står upp på sidan!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'T',
      su: 't',
      o: ['T', 'S', 'D', 'F'],
      v: () => handSvg('letT'),
      how: { t: 'fact', tx: 'Handform T: Pekfingret kröks ned mot tummen som tvärstrecket på ett T.', tip: 'Tummen och pekfingret bildar toppen på T!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'U',
      su: 'u',
      o: ['U', 'V', 'R', 'H'],
      v: () => handSvg('letU'),
      how: { t: 'fact', tx: 'Handform U: Pek- och långfinger rakt upp tätt ihop.', tip: 'U sitter ihop – till skillnad från V där fingrarna spretar!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'V',
      su: 'v',
      o: ['V', 'U', 'W', 'Y'],
      v: () => handSvg('letV'),
      how: { t: 'fact', tx: 'Handform V: Pek- och långfinger rakt upp isär som ett V.', tip: 'Precis som ett seger-V med två fingrar!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'W',
      su: 'w',
      o: ['W', 'V', 'M', 'F'],
      v: () => handSvg('letW'),
      how: { t: 'fact', tx: 'Handform W: Pek-, lång- och ringfinger spretar uppåt med tre toppar som ett W.', tip: 'Räkna de tre spetsarna upptill: W!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav görs med ett krökt pekfinger (krok)?',
      a: 'X',
      su: 'x',
      o: ['X', 'Z', 'T', 'E'],
      v: () => handSvg('letX'),
      how: { t: 'fact', tx: 'Handform X: Krök pekfingret till en tydlig krok medan övriga fingrar är knutna.', tip: 'Krokfingret = X!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav i svenska handalfabetet är detta?',
      a: 'Y',
      su: 'y',
      o: ['Y', 'I', 'L', 'V'],
      v: () => handSvg('letY'),
      how: { t: 'fact', tx: 'Handform Y: Sträck ut tummen åt ena hållet och lillfingret åt andra hållet.', tip: 'Tummen och lillfingret bildar klykan i bokstaven Y.' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken bokstav ritar pekfingret i sicksack i luften?',
      a: 'Z',
      su: 'z',
      o: ['Z', 'X', 'J', 'G'],
      v: () => handSvg('letZ'),
      how: { t: 'fact', tx: 'Handform & rörelse Z: Pekfingret ritar ett tydligt Z i luften!', tip: 'Följ pilen: höger → snett ner → höger = Z!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken svensk bokstav har en cirkelrörelse ovanför?',
      a: 'Å',
      su: 'å',
      o: ['Å', 'Ä', 'Ö', 'A'],
      v: () => handSvg('letAA'),
      how: { t: 'fact', tx: 'Bokstaven Å: Handen gör en liten ringrörelse ovanför – precis som ringen över Å!', tip: 'A + ring i luften = Å!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken svensk bokstav visas med två prickar ovanför A?',
      a: 'Ä',
      su: 'ä',
      o: ['Ä', 'Å', 'Ö', 'A'],
      v: () => handSvg('letAE'),
      how: { t: 'fact', tx: 'Bokstaven Ä: Handen i A-form med en dubbel prick-rörelse upptill.', tip: 'A + två prickar = Ä!' }
    },
    {
      cat: 'Handalfabetet A–Ö 🔤',
      q: 'Vilken svensk bokstav visas med två prickar ovanför O?',
      a: 'Ö',
      su: 'ö',
      o: ['Ö', 'O', 'Å', 'Ä'],
      v: () => handSvg('letOE'),
      how: { t: 'fact', tx: 'Bokstaven Ö: Handen i O-form med en dubbel prick-rörelse upptill.', tip: 'O + två prickar = Ö!' }
    },

    /* === 4. RÄKNEORD UPP TILL 100 (26 ÖVNINGAR MED EXAKT TVÅHANDSGRAFIK) === */
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilken siffra visas på svenskt teckenspråk?',
      a: '1',
      su: 'en',
      o: ['1', '2', '4', '5'],
      v: () => handSvg('num1'),
      how: { t: 'fact', tx: 'Räkneord 1: Pekfingret rakt upp, tummen håller fast övriga fingrar.', tip: 'Ett finger upp = 1!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilken siffra visas på svenskt teckenspråk?',
      a: '2',
      su: 'två',
      o: ['2', '1', '3', '5'],
      v: () => handSvg('num2'),
      how: { t: 'fact', tx: 'Räkneord 2: Pek- och långfinger uppåt.', tip: 'Två fingrar uppe = 2!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilken siffra visas på svenskt teckenspråk?',
      a: '3',
      su: 'tre',
      o: ['3', '2', '4', '6'],
      v: () => handSvg('num3'),
      how: { t: 'fact', tx: 'Räkneord 3: Tumme, pekfinger och långfinger utsträckta.', tip: 'Tre fingrar uppe = 3!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilken siffra visas på svenskt teckenspråk?',
      a: '4',
      su: 'fyra',
      o: ['4', '3', '5', '7'],
      v: () => handSvg('num4'),
      how: { t: 'fact', tx: 'Räkneord 4: Fyra fingrar rakt upp och tummen invikt över handflatan.', tip: 'Alla fingrar utom tummen = 4!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilken siffra visas på svenskt teckenspråk?',
      a: '5',
      su: 'fem',
      o: ['5', '4', '6', '10'],
      v: () => handSvg('num5'),
      how: { t: 'fact', tx: 'Räkneord 5: Alla fem fingrar spretar på en öppen hand.', tip: 'Hela handen öppen = 5!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal visas här (5 + 1)?',
      a: '6',
      su: 'sex',
      o: ['6', '5', '7', '16'],
      v: () => multiNumSvg('5 + 1', [{ kind: 'num5' }, { sep: '+', kind: 'num1' }]),
      how: { t: 'fact', tx: 'Tvåhandssiffra 6: Ena handen visar 5 och den andra visar 1.', tip: '5 + 1 = 6!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal visas här (5 + 2)?',
      a: '7',
      su: 'sju',
      o: ['7', '6', '8', '17'],
      v: () => multiNumSvg('5 + 2', [{ kind: 'num5' }, { sep: '+', kind: 'num2' }]),
      how: { t: 'fact', tx: 'Tvåhandssiffra 7: Ena handen visar 5 och den andra visar 2.', tip: '5 + 2 = 7!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal visas här (5 + 3)?',
      a: '8',
      su: 'åtta',
      o: ['8', '6', '7', '18'],
      v: () => multiNumSvg('5 + 3', [{ kind: 'num5' }, { sep: '+', kind: 'num3' }]),
      how: { t: 'fact', tx: 'Tvåhandssiffra 8: Ena handen visar 5 och den andra visar 3.', tip: '5 + 3 = 8!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal visas här (5 + 4)?',
      a: '9',
      su: 'nio',
      o: ['9', '7', '8', '19'],
      v: () => multiNumSvg('5 + 4', [{ kind: 'num5' }, { sep: '+', kind: 'num4' }]),
      how: { t: 'fact', tx: 'Tvåhandssiffra 9: Ena handen visar 5 och den andra visar 4.', tip: '5 + 4 = 9!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal visas här (5 + 5)?',
      a: '10',
      su: 'tio',
      o: ['10', '5', '20', '100'],
      v: () => multiNumSvg('5 + 5', [{ kind: 'num5' }, { sep: '+', kind: 'num5' }]),
      how: { t: 'fact', tx: 'Tvåhandssiffra 10: Båda händerna öppna med alla tio fingrar!', tip: '5 + 5 = 10!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 1 följt av 2?',
      a: '12',
      su: 'tolv',
      o: ['12', '20', '21', '15'],
      v: () => multiNumSvg('Tiotal + ental', [{ kind: 'num1' }, { sep: '→', kind: 'num2' }]),
      how: { t: 'fact', tx: 'Tal över 10: Man tecknar tiotalet först och entalet direkt efter (1 → 2 = 12).', tip: '1 tiotal och 2 ental = 12!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 1 följt av 5?',
      a: '15',
      su: 'femton',
      o: ['15', '50', '51', '12'],
      v: () => multiNumSvg('Tiotal + ental', [{ kind: 'num1' }, { sep: '→', kind: 'num5' }]),
      how: { t: 'fact', tx: 'Talet 15: Först 1 (tiotalet) och direkt efter 5 (entalet).', tip: '1 tiotal och 5 ental = 15!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 1 följt av 8 (5 + 3)?',
      a: '18',
      su: 'arton',
      o: ['18', '80', '81', '15'],
      v: () => multiNumSvg('1 → (5 + 3)', [{ kind: 'num1' }, { sep: '→', pair: ['num5', 'num3'] }]),
      how: { t: 'fact', tx: 'Talet 18: Först 1 (tiotalet) och direkt efter 8 (5 + 3).', tip: '1 tiotal och 8 ental = 18!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här (2 följt av 0)?',
      a: '20',
      su: 'tjugo',
      o: ['20', '12', '30', '200'],
      v: () => multiNumSvg('Jämnt tiotal', [{ kind: 'num2' }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (20): Visa först 2 och sedan 0 (O-hand) åt sidan.', tip: '2 och 0 blir 20!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 2 följt av 5?',
      a: '25',
      su: 'tjugo',
      o: ['25', '52', '20', '15'],
      v: () => multiNumSvg('Tiotal + ental', [{ kind: 'num2' }, { sep: '→', kind: 'num5' }]),
      how: { t: 'fact', tx: 'Talet 25: Visa tiotalet 2 och direkt efter entalet 5.', tip: '2 tiotal och 5 ental = 25!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här (3 följt av 0)?',
      a: '30',
      su: 'trettio',
      o: ['30', '13', '40', '20'],
      v: () => multiNumSvg('Jämnt tiotal', [{ kind: 'num3' }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (30): Visa först 3 och sedan 0 åt sidan.', tip: '3 och 0 blir 30!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 3 följt av 6 (5 + 1)?',
      a: '36',
      su: 'trettio',
      o: ['36', '63', '30', '46'],
      v: () => multiNumSvg('3 → (5 + 1)', [{ kind: 'num3' }, { sep: '→', pair: ['num5', 'num1'] }]),
      how: { t: 'fact', tx: 'Talet 36: Först tiotalet 3 och sedan entalet 6 (5 + 1).', tip: '3 tiotal och 6 ental = 36!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här (4 följt av 0)?',
      a: '40',
      su: 'fyrtio',
      o: ['40', '14', '30', '50'],
      v: () => multiNumSvg('Jämnt tiotal', [{ kind: 'num4' }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (40): Visa först 4 och sedan 0 åt sidan.', tip: '4 och 0 blir 40!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här (5 följt av 0)?',
      a: '50',
      su: 'femtio',
      o: ['50', '15', '40', '60'],
      v: () => multiNumSvg('Jämnt tiotal', [{ kind: 'num5' }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (50): Visa först 5 (öppen hand) och sedan 0 åt sidan.', tip: '5 och 0 blir 50!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här: (5 + 1) följt av 0?',
      a: '60',
      su: 'sextio',
      o: ['60', '16', '50', '70'],
      v: () => multiNumSvg('(5 + 1) → 0', [{ pair: ['num5', 'num1'] }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (60): Visa först tvåhandssiffran 6 (5 + 1) och sedan 0 åt sidan.', tip: '6 tiotal och 0 ental = 60!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här: (5 + 2) följt av 0?',
      a: '70',
      su: 'sjuttio',
      o: ['70', '17', '60', '80'],
      v: () => multiNumSvg('(5 + 2) → 0', [{ pair: ['num5', 'num2'] }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (70): Visa först tvåhandssiffran 7 (5 + 2) och sedan 0 åt sidan.', tip: '7 tiotal och 0 ental = 70!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 7 (5 + 2) följt av 5?',
      a: '75',
      su: 'sjuttio',
      o: ['75', '57', '70', '85'],
      v: () => multiNumSvg('(5 + 2) → 5', [{ pair: ['num5', 'num2'] }, { sep: '→', kind: 'num5' }]),
      how: { t: 'fact', tx: 'Talet 75: Visa först 7 (5 + 2) och direkt efter 5.', tip: '7 tiotal och 5 ental = 75!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här: (5 + 3) följt av 0?',
      a: '80',
      su: 'åttio',
      o: ['80', '18', '70', '90'],
      v: () => multiNumSvg('(5 + 3) → 0', [{ pair: ['num5', 'num3'] }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (80): Visa först tvåhandssiffran 8 (5 + 3) och sedan 0 åt sidan.', tip: '8 tiotal och 0 ental = 80!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket jämnt tiotal visas här: (5 + 4) följt av 0?',
      a: '90',
      su: 'nittio',
      o: ['90', '19', '80', '100'],
      v: () => multiNumSvg('(5 + 4) → 0', [{ pair: ['num5', 'num4'] }, { sep: '→', kind: 'num0' }]),
      how: { t: 'fact', tx: 'Jämna tiotal (90): Visa först tvåhandssiffran 9 (5 + 4) och sedan 0 åt sidan.', tip: '9 tiotal och 0 ental = 90!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket tal tecknas med 9 (5 + 4) följt av 9 (5 + 4)?',
      a: '99',
      su: 'nittio',
      o: ['99', '90', '88', '100'],
      v: () => multiNumSvg('(5+4) → (5+4)', [{ pair: ['num5', 'num4'] }, { sep: '→', pair: ['num5', 'num4'] }]),
      how: { t: 'fact', tx: 'Talet 99: Sista talet före hundra – 9 tiotal och 9 ental!', tip: '99 + 1 = 100!' }
    },
    {
      cat: 'Siffror 1–100 🔢',
      q: 'Vilket stort tal visas här (1 → 0 → 0)?',
      a: '100',
      su: 'hundra',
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
