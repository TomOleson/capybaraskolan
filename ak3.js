(function () {
  const pools = {};
  const shufFn = a => (typeof shuf === 'function' ? shuf(a) : a.slice().sort(() => Math.random() - 0.5));
  const rInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];

  function isG3() {
    if (typeof window.isGrade3 === 'function') return window.isGrade3();
    return typeof S !== 'undefined' && S && S.grade === '3';
  }

  function pickFrom(bank, key) {
    const recent = pools[key] || (pools[key] = []);
    let idx = Math.floor(Math.random() * bank.length);
    for (let tries = 0; tries < 20; tries++) {
      if (!recent.includes(idx)) break;
      idx = Math.floor(Math.random() * bank.length);
    }
    recent.push(idx);
    if (recent.length > Math.min(12, Math.floor(bank.length * 0.65))) recent.shift();
    return bank[idx];
  }

  function uniqOpts(correct, candidates) {
    const cStr = String(correct);
    const out = [cStr];
    for (let i = 0; i < candidates.length && out.length < 4; i++) {
      const s = String(candidates[i]);
      if (!out.includes(s)) out.push(s);
    }
    if (!isNaN(Number(correct))) {
      const base = Number(correct);
      let d = 1;
      while (out.length < 4) {
        const up = String(base + d);
        if (!out.includes(up)) out.push(up);
        d++;
      }
    }
    return shufFn(out);
  }

  function box(svg, maxW = 308) {
    return `<div class="sketch" style="max-width:${maxW}px;background:linear-gradient(180deg,#f8fffd 0%,#e6f6f2 100%);border:3px solid var(--acc);padding:8px">${svg}</div>`;
  }

  function safeFrBtn(fr) {
    const safe = String(fr).replace(/\\/g, '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
    return `<button type="button" class="small" style="padding:6px 14px;min-height:40px;background:var(--sun);color:#4a3600;font-weight:600" onclick="if(window.speakFr)speakFr('${safe}')">🇫🇷 Lyssna på uttalet</button>`;
  }

  /* =========================================================
     1. PEDAGOGISKA ILLUSTRATIONER (ÅRSKURS 3)
     ========================================================= */
  function placeValueSvg(h, t, o) {
    let parts = '';
    for (let i = 0; i < h; i++) {
      const x = 18 + i * 16, y = 26 + i * 7;
      parts += `<rect x="${x}" y="${y}" width="54" height="54" rx="5" fill="#fde68a" stroke="#b45309" stroke-width="2"/>`
        + `<path d="M${x + 18} ${y}V${y + 54}M${x + 36} ${y}V${y + 54}M${x} ${y + 18}H${x + 54}M${x} ${y + 36}H${x + 54}" stroke="#d97706" stroke-width="1" opacity=".55"/>`;
    }
    for (let i = 0; i < t; i++) {
      const x = 114 + i * 13;
      parts += `<rect x="${x}" y="28" width="9" height="62" rx="3" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>`;
    }
    for (let i = 0; i < o; i++) {
      const col = i % 3, row = Math.floor(i / 3);
      const x = 216 + col * 18, y = 74 - row * 18;
      parts += `<rect x="${x}" y="${y}" width="14" height="14" rx="3" fill="#86efac" stroke="#15803d" stroke-width="1.5"/>`;
    }
    return box(`
      <svg viewBox="0 0 284 124" width="276" height="120" role="img" aria-label="Tiobasblock" style="display:block;margin:0 auto">
        ${parts}
        <text x="52" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Hundratal</text>
        <text x="150" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">Tiotal</text>
        <text x="242" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">Ental</text>
      </svg>`);
  }

  function jumpLineSvg(a, s1, mid, s2, b, isSub) {
    const lbl1 = isSub ? `−${s1}` : `+${s1}`;
    const lbl2 = isSub ? `−${s2}` : `+${s2}`;
    const xL = 36, xM = 144, xR = 248;
    const p1 = isSub
      ? `M ${xR} 66 Q ${(xR + xM) / 2} 18 ${xM + 3} 63`
      : `M ${xL} 66 Q ${(xL + xM) / 2} 18 ${xM - 3} 63`;
    const p2 = isSub
      ? `M ${xM} 66 Q ${(xM + xL) / 2} 18 ${xL + 3} 63`
      : `M ${xM} 66 Q ${(xM + xR) / 2} 18 ${xR - 3} 63`;
    return box(`
      <svg viewBox="0 0 284 106" width="276" height="102" role="img" aria-label="Tallinje med hopp" style="display:block;margin:0 auto">
        <line x1="18" y1="68" x2="266" y2="68" stroke="#2f8f83" stroke-width="3.5" stroke-linecap="round"/>
        <path d="${p1}" fill="none" stroke="#ef6f9a" stroke-width="3" stroke-dasharray="5 3"/>
        <path d="${p2}" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5 3"/>
        <text x="${isSub ? (xR + xM) / 2 : (xL + xM) / 2}" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#be185d">${lbl1}</text>
        <text x="${isSub ? (xM + xL) / 2 : (xM + xR) / 2}" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">${lbl2}</text>
        <circle cx="${xL}" cy="68" r="5" fill="#1e4e48"/><circle cx="${xM}" cy="68" r="5" fill="#1e4e48"/><circle cx="${xR}" cy="68" r="5" fill="#1e4e48"/>
        <text x="${xL}" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${isSub ? b : a}</text>
        <text x="${xM}" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${mid}</text>
        <text x="${xR}" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${isSub ? a : b}</text>
      </svg>`);
  }

  function arrayDivSvg(rows, cols, emoji) {
    const gapX = Math.min(28, 224 / cols);
    const gapY = Math.min(28, 128 / rows);
    const w = cols * gapX + 18, h = rows * gapY + 18;
    const ox = (280 - w) / 2, oy = (h < 90 ? 12 : 8);
    let inner = '';
    for (let r = 0; r < rows; r++) {
      const ry = oy + r * gapY;
      inner += `<rect x="${ox}" y="${ry + 2}" width="${w}" height="${gapY - 2}" rx="8" fill="${r % 2 ? '#e0f2fe' : '#fef3c7'}" stroke="#2f8f83" stroke-width="1.3"/>`;
      for (let c = 0; c < cols; c++) {
        inner += `<text x="${ox + 9 + c * gapX + gapX / 2}" y="${ry + gapY * 0.72}" text-anchor="middle" font-size="${Math.min(18, gapY - 6)}">${emoji}</text>`;
      }
    }
    return box(`
      <svg viewBox="0 0 280 ${rows * gapY + oy * 2 + 12}" width="272" role="img" aria-label="${rows} rader med ${cols} i varje" style="display:block;margin:0 auto">
        ${inner}
      </svg>`);
  }

  function analogClock3Svg(hour, min) {
    const cx = 130, cy = 78, r = 64;
    let marks = '';
    for (let i = 0; i < 60; i++) {
      const ang = (i * 6 - 90) * Math.PI / 180;
      const len = i % 5 === 0 ? 7 : 3;
      const x1 = cx + (r - len) * Math.cos(ang), y1 = cy + (r - len) * Math.sin(ang);
      const x2 = cx + (r - 1) * Math.cos(ang), y2 = cy + (r - 1) * Math.sin(ang);
      marks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${i % 5 === 0 ? '#1e293b' : '#94a3b8'}" stroke-width="${i % 5 === 0 ? 2.2 : 1}"/>`;
    }
    for (let n = 1; n <= 12; n++) {
      const ang = (n * 30 - 90) * Math.PI / 180;
      marks += `<text x="${(cx + 46 * Math.cos(ang)).toFixed(1)}" y="${(cy + 46 * Math.sin(ang) + 4.5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${n}</text>`;
    }
    const hAng = (((hour % 12) * 30 + min * 0.5) - 90) * Math.PI / 180;
    const mAng = ((min * 6) - 90) * Math.PI / 180;
    return box(`
      <svg viewBox="0 0 260 156" width="252" height="151" role="img" aria-label="Analog klocka" style="display:block;margin:0 auto">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#2f8f83" stroke-width="4"/>
        ${marks}
        <line x1="${cx}" y1="${cy}" x2="${(cx + 44 * Math.cos(mAng)).toFixed(1)}" y2="${(cy + 44 * Math.sin(mAng)).toFixed(1)}" stroke="#2563eb" stroke-width="3.6" stroke-linecap="round"/>
        <line x1="${cx}" y1="${cy}" x2="${(cx + 29 * Math.cos(hAng)).toFixed(1)}" y2="${(cy + 29 * Math.sin(hAng)).toFixed(1)}" stroke="#dc2626" stroke-width="5.2" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy}" r="5" fill="#1e293b"/>
      </svg>`);
  }

  function digitalClockSvg(h24, m) {
    const str = `${String(h24).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    return box(`
      <svg viewBox="0 0 260 96" width="252" height="92" role="img" aria-label="Digital klocka ${str}" style="display:block;margin:0 auto">
        <rect x="34" y="14" width="192" height="68" rx="16" fill="#0f172a" stroke="#2f8f83" stroke-width="4"/>
        <text x="130" y="61" text-anchor="middle" font-size="40" font-weight="700" font-family="monospace" fill="#5eead4">${str}</text>
      </svg>`);
  }

  function fractionBarSvg(num, den, col = '#ef6f9a') {
    const bw = 240, seg = bw / den, x0 = 20;
    let rects = '';
    for (let i = 0; i < den; i++) {
      rects += `<rect x="${(x0 + i * seg).toFixed(1)}" y="24" width="${seg.toFixed(1)}" height="44" fill="${i < num ? col : '#ffffff'}" stroke="#1e4e48" stroke-width="2.2"/>`;
    }
    return box(`
      <svg viewBox="0 0 280 92" width="272" height="88" role="img" aria-label="Bråkremsa" style="display:block;margin:0 auto">
        ${rects}
        <text x="140" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#1e4e48">${den} lika stora delar</text>
      </svg>`);
  }

  function gridRectSvg(w, h) {
    const sz = 28, gw = w * sz, gh = h * sz;
    const ox = (260 - gw) / 2, oy = (150 - gh) / 2;
    let cells = '';
    for (let r = 0; r < h; r++) {
      for (let c = 0; c < w; c++) {
        cells += `<rect x="${ox + c * sz}" y="${oy + r * sz}" width="${sz}" height="${sz}" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>`;
      }
    }
    cells += `<rect x="${ox}" y="${oy}" width="${gw}" height="${gh}" fill="none" stroke="#1e3a8a" stroke-width="3.2"/>`;
    return box(`
      <svg viewBox="0 0 260 156" width="252" height="150" role="img" aria-label="Rutnät ${w} gånger ${h}" style="display:block;margin:0 auto">
        ${cells}
        <text x="${ox + gw / 2}" y="${oy - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">${w} rutor</text>
        <text x="${ox - 10}" y="${oy + gh / 2 + 4}" text-anchor="end" font-size="12" font-weight="700" fill="#1e3a8a">${h}</text>
      </svg>`);
  }

  function rulerSvg(cm) {
    const x0 = 24, px = 22;
    let ticks = '';
    for (let i = 0; i <= 10; i++) {
      const x = x0 + i * px;
      ticks += `<line x1="${x}" y1="48" x2="${x}" y2="66" stroke="#1e293b" stroke-width="2"/>`
        + `<text x="${x}" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${i}</text>`;
      if (i < 10) ticks += `<line x1="${x + px / 2}" y1="48" x2="${x + px / 2}" y2="58" stroke="#64748b" stroke-width="1.2"/>`;
    }
    return box(`
      <svg viewBox="0 0 272 96" width="264" height="92" role="img" aria-label="Linjal med penna" style="display:block;margin:0 auto">
        <rect x="${x0}" y="22" width="${cm * px}" height="18" rx="4" fill="#ef6f9a" stroke="#9d174d" stroke-width="2"/>
        <rect x="${x0 - 8}" y="48" width="${10 * px + 16}" height="38" rx="5" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
        ${ticks}
        <text x="136" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#4a3600">cm</text>
      </svg>`);
  }

  function wordCardSvg(before, target, after) {
    return box(`
      <svg viewBox="0 0 288 76" width="280" height="72" role="img" aria-label="Mening" style="display:block;margin:0 auto">
        <rect x="6" y="10" width="276" height="56" rx="14" fill="#fff" stroke="#2f8f83" stroke-width="2.2"/>
        <text x="144" y="45" text-anchor="middle" font-size="18" font-weight="700" fill="#1e293b">
          ${before}<tspan fill="#be185d" text-decoration="underline">${target}</tspan>${after}
        </text>
      </svg>`);
  }

  /* =========================================================
     2. DYNAMISK MATTE, KLOCKAN & FORM/BRÅK/ENHETER (ÅK 3)
     ========================================================= */
  function genMattePlace() {
    const mode = pick(['pv', 'round', 'seq']);
    if (mode === 'pv') {
      const h = rInt(1, 4), t = rInt(1, 6), o = rInt(1, 8);
      const val = h * 100 + t * 10 + o;
      return {
        badge: 'Matte ⭐ • Positionssystemet',
        q: 'Vilket tal visar hundratalsplattorna, tiotalsstavarna och entalen?',
        a: String(val),
        o: uniqOpts(val, [t * 100 + h * 10 + o, h * 100 + o * 10 + t, val + 10, val - 10, val + 100]),
        v: placeValueSvg(h, t, o),
        how: { t: 'fact', tx: `${h} hundratal (${h * 100}) + ${t} tiotal (${t * 10}) + ${o} ental (${o}) = ${val}!`, tip: 'Räkna stora plattor (100), stavar (10) och små kuber (1) var för sig.' }
      };
    }
    if (mode === 'round') {
      const n = rInt(12, 88) * 10 + pick([1, 2, 3, 4, 6, 7, 8, 9]);
      const ans = Math.round(n / 10) * 10;
      const other = ans > n ? ans - 10 : ans + 10;
      return {
        badge: 'Matte ⭐ • Avrundning',
        q: `Avrunda talet ${n} till närmaste tiotal:`,
        a: String(ans),
        o: uniqOpts(ans, [other, ans + 10, ans - 10, ans + 20]),
        how: { t: 'fact', tx: `Titta på entalet i ${n}: slutar det på 0–4 avrundar du neråt, och på 5–9 uppåt → ${ans}!`, tip: 'Entalet avgör vilket tiotal som ligger närmast.' }
      };
    }
    const step = pick([10, 20, 25, 50, 100]);
    const start = rInt(1, 5) * step;
    const seq = [start, start + step, start + step * 2, start + step * 3];
    const ans = start + step * 4;
    return {
      badge: 'Matte ⭐ • Talmönster',
      q: `Vilket tal kommer härnäst i talserien: ${seq.join(', ')}, ?`,
      a: String(ans),
      o: uniqOpts(ans, [ans + step, ans - 5, ans + 10, seq[3] + step / 2]),
      how: { t: 'fact', tx: `Varje hopp ökar med +${step}. Alltså: ${seq[3]} + ${step} = ${ans}!`, tip: 'Hitta hur stort hoppet är mellan två tal bredvid varandra.' }
    };
  }

  function genMatteDivMult() {
    const type = pick(['div', 'miss', 'word']);
    const groups = rInt(2, 7), per = rInt(2, 9);
    const total = groups * per;
    const em = pick(['🍊', '⭐', '🍎', '🍓', '🍪']);
    if (type === 'div') {
      return {
        badge: 'Matte ⭐ • Division',
        q: `Räkna ut divisionen: ${total} ÷ ${groups} = ?`,
        a: String(per),
        o: uniqOpts(per, [per + 1, per - 1, groups, per + 2]),
        v: arrayDivSvg(groups, per, em),
        how: { t: 'fact', tx: `Tänk baklänges med gånger: ${groups} · __ = ${total}? Svaret är ${per}!`, tip: `${groups} rader med ${per} i varje blir ${total}.` }
      };
    }
    if (type === 'miss') {
      return {
        badge: 'Matte ⭐ • Saknad faktor',
        q: `Vilket tal fattas i multiplikationen: ${groups} · __ = ${total}?`,
        a: String(per),
        o: uniqOpts(per, [per + 1, per - 1, groups + 1, total - groups]),
        v: arrayDivSvg(groups, per, em),
        how: { t: 'fact', tx: `Dela ${total} i ${groups} lika rader: ${total} ÷ ${groups} = ${per}!`, tip: 'Multiplikation och division hör ihop!' }
      };
    }
    return {
      badge: 'Matte ⭐ • Textuppgift',
      q: `Du ska dela ${total} ${em} lika mellan ${groups} kompisar. Hur många får var och en?`,
      a: `${per} st`,
      o: uniqOpts(per, [per + 1, Math.max(1, per - 1), groups + 2]).map(x => `${x} st`),
      v: arrayDivSvg(groups, per, em),
      how: { t: 'fact', tx: `Dela lika betyder division: ${total} ÷ ${groups} = ${per} stycken till varje kompis!`, tip: `Kontroll: ${groups} · ${per} = ${total}.` }
    };
  }

  function genMatteJump() {
    const isSub = Math.random() < 0.45;
    if (!isSub) {
      const a = rInt(1, 5) * 100 + rInt(1, 8) * 10 + rInt(4, 9);
      const nextTen = Math.ceil(a / 10) * 10;
      const s1 = nextTen - a;
      const s2 = pick([10, 20, 30, 40]) + rInt(2, 8);
      const b = s1 + s2;
      const ans = a + b;
      return {
        badge: 'Matte ⭐ • Huvudräkning',
        q: `Räkna ut i huvudet (använd hopp!): ${a} + ${b} = ?`,
        a: String(ans),
        o: uniqOpts(ans, [ans + 10, ans - 10, ans + 2, ans - 1]),
        how: {
          t: 'fact',
          tx: `Fyll först upp till tiotal: ${a} + ${s1} = ${nextTen}. Lägg sedan till resten (${s2}): ${nextTen} + ${s2} = ${ans}!`,
          v: jumpLineSvg(a, s1, nextTen, s2, ans, false),
          tip: 'Hoppa alltid till närmaste tiotal eller hundratal först.'
        }
      };
    }
    const a = rInt(2, 6) * 100 + rInt(2, 8) * 10 + rInt(1, 4);
    const prevTen = Math.floor(a / 10) * 10;
    const s1 = a - prevTen;
    const s2 = pick([10, 20, 30]) + rInt(2, 7);
    const b = s1 + s2;
    const ans = a - b;
    return {
      badge: 'Matte ⭐ • Huvudräkning',
      q: `Räkna ut i huvudet: ${a} − ${b} = ?`,
      a: String(ans),
      o: uniqOpts(ans, [ans + 10, ans - 10, ans + 1, ans + 2]),
      how: {
        t: 'fact',
        tx: `Hoppa först ner till tiotal: ${a} − ${s1} = ${prevTen}. Dra sedan bort resten (${s2}): ${prevTen} − ${s2} = ${ans}!`,
        v: jumpLineSvg(a, s1, prevTen, s2, ans, true),
        tip: 'Dela upp talet du ska ta bort i smarta bitar!'
      }
    };
  }

  function genMatte3() {
    const strat = (typeof S !== 'undefined' && S && S.mstrat) || 'all';
    if (strat === 'ten') return genMattePlace();
    if (strat === 'dbl') return genMatteDivMult();
    if (strat === 'over') return genMatteJump();
    return pick([genMattePlace, genMatteDivMult, genMatteJump])();
  }

  const H_WORD = ['', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv'];
  function clockPhrase(h12, m) {
    const nxt = h12 === 12 ? 1 : h12 + 1;
    const hw = H_WORD[h12], nw = H_WORD[nxt];
    return {
      0: `klockan ${hw}`,
      5: `fem över ${hw}`,
      10: `tio över ${hw}`,
      15: `kvart över ${hw}`,
      20: `tjugo över ${hw}`,
      25: `fem i halv ${nw}`,
      30: `halv ${nw}`,
      35: `fem över halv ${nw}`,
      40: `tjugo i ${nw}`,
      45: `kvart i ${nw}`,
      50: `tio i ${nw}`,
      55: `fem i ${nw}`
    }[m];
  }

  function genClock3() {
    const mode = pick(['analog', 'digital', 'diff']);
    if (mode === 'analog') {
      const h = rInt(1, 12);
      const m = pick([5, 10, 20, 25, 35, 40, 50, 55]);
      const ans = clockPhrase(h, m);
      const opts = [ans];
      const tries = [
        clockPhrase(h === 12 ? 1 : h + 1, m),
        clockPhrase(h, (m + 10) % 60),
        clockPhrase(h, (60 - m) % 60),
        clockPhrase(h === 1 ? 12 : h - 1, m),
        clockPhrase(h, (m + 30) % 60)
      ];
      for (const t of tries) if (opts.length < 4 && !opts.includes(t)) opts.push(t);
      return {
        badge: 'Klockan ⭐ • Exakta minuter',
        q: 'Titta på båda visarna! Vad är klockan?',
        a: ans,
        o: shufFn(opts),
        v: analogClock3Svg(h, m),
        how: {
          t: 'fact',
          tx: `Långa blå visaren pekar på ${m} minuter och korta röda har passerat ${h} → ”${ans}”.`,
          tip: 'Mellan varje siffra är det 5 minuter! Efter 25 säger man ”fem i halv…”!'
        }
      };
    }
    if (mode === 'digital') {
      const h24 = rInt(13, 22), m = pick([0, 10, 15, 20, 30, 40, 45, 50]);
      const h12 = h24 - 12;
      const period = h24 < 18 ? 'på eftermiddagen' : 'på kvällen';
      const ans = `${clockPhrase(h12, m)} ${period}`;
      const o1 = `${clockPhrase(h12 === 12 ? 1 : h12 + 1, m)} ${period}`;
      const o2 = `${clockPhrase(h12, (m + 15) % 60)} ${period}`;
      const o3 = `${clockPhrase(h12 === 1 ? 12 : h12 - 1, m)} ${period}`;
      return {
        badge: 'Klockan ⭐ • Digital 24h',
        q: 'Vad betyder den här digitala tiden i vardagligt språk?',
        a: ans,
        o: shufFn([ans, o1, o2, o3]),
        v: digitalClockSvg(h24, m),
        how: {
          t: 'fact',
          tx: `Dra bort 12 från timmarna efter lunch: ${h24} − 12 = ${h12}. Så ${String(h24).padStart(2, '0')}:${String(m).padStart(2, '0')} är ${ans}!`,
          tip: '12:00 → lunch, 13:00 → kl 1, 18:00 → kl 6 på kvällen.'
        }
      };
    }
    const h = rInt(8, 18), m = pick([0, 10, 15, 20, 30, 40, 45, 50]);
    const add = pick([15, 20, 25, 30, 35, 40, 45]);
    const tot = h * 60 + m + add;
    const ah = Math.floor(tot / 60) % 24, am = tot % 60;
    const fmt = (hh, mm) => `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    const ans = fmt(ah, am);
    const bads = [fmt(ah, (am + 10) % 60), fmt((ah + 1) % 24, am), fmt(h, (m + 10) % 60), fmt(ah, (am + 50) % 60)];
    return {
      badge: 'Klockan ⭐ • Tidsskillnad',
      q: `Nu är klockan ${fmt(h, m)}. Vad är klockan om ${add} minuter?`,
      a: ans,
      o: uniqOpts(ans, bads),
      v: digitalClockSvg(h, m),
      how: {
        t: 'fact',
        tx: `Kom ihåg att 1 timme = 60 minuter! ${fmt(h, m)} + ${add} min = ${ans}.`,
        tip: 'Fyll först upp till nästa hela timme om minuterna går över 60!'
      }
    };
  }

  const UNIT_QS = [
    { q: 'Hur många millimeter (mm) går det på 1 centimeter (cm)?', a: '10 mm', o: ['10 mm', '100 mm', '5 mm', '1 000 mm'], tx: 'De små strecken mellan varje centimeter på en linjal är millimeter: 1 cm = 10 mm.' },
    { q: 'Hur många centimeter (cm) är 1 meter (m)?', a: '100 cm', o: ['100 cm', '10 cm', '50 cm', '1 000 cm'], tx: '1 meter = 10 decimeter (dm) = 100 centimeter (cm).' },
    { q: 'Hur många gram (g) väger 1 kilogram (kg)?', a: '1 000 g', o: ['1 000 g', '100 g', '10 g', '500 g'], tx: 'Kilo betyder tusen! Så 1 kilogram = 1 000 gram.' },
    { q: 'Hur många deciliter (dl) får plats i 1 liter (l)?', a: '10 dl', o: ['10 dl', '100 dl', '4 dl', '5 dl'], tx: 'Deci betyder tiondel – det går 10 deciliter på 1 hel liter.' },
    { q: 'Ett mjölkpaket väger ungefär 1 kg. Vad väger en halv liter (½ kg) smör?', a: '500 g', o: ['500 g', '50 g', '100 g', '250 g'], tx: 'Hälften av 1 000 gram är 500 gram!' }
  ];

  function genPlan3() {
    const mode = pick(['frac', 'area', 'unit', 'ruler']);
    if (mode === 'frac') {
      const den = pick([3, 4, 5, 6]);
      const num = rInt(1, den - 1);
      const ans = `${num}/${den}`;
      const bads = [`${den - num}/${den}`, `${num}/${den + 1}`, `${Math.max(1, num - 1)}/${den}`, `${Math.min(den, num + 1)}/${den}`, `${num}/${den - 1}`];
      return {
        badge: 'Bråk ⭐ • Del av hel',
        q: 'Hur stor del av remsan är färglagd?',
        a: ans,
        o: uniqOpts(ans, bads),
        v: fractionBarSvg(num, den),
        how: { t: 'fact', tx: `Remsan är delad i ${den} lika stora delar (nämnare) och ${num} av dem är färgade (täljare) → ${num}/${den}.`, tip: 'Räkna färgade delar upptill, och ALLA delar nedtill!' }
      };
    }
    if (mode === 'area') {
      const [w, h] = pick([[3, 2], [4, 2], [5, 2], [4, 3], [5, 3], [6, 2], [3, 3], [5, 4]]);
      const askArea = Math.random() < 0.5;
      const area = w * h, perim = 2 * (w + h);
      return askArea
        ? {
            badge: 'Form & area ⭐',
            q: `Hur stor AREA (antal rutor inuti) har rektangeln på bilden?`,
            a: `${area} rutor`,
            o: uniqOpts(area, [perim, area + w, area - 2, w + h]).map(x => `${x} rutor`),
            v: gridRectSvg(w, h),
            how: { t: 'fact', tx: `Area räknas som rader gånger kolumner: ${h} · ${w} = ${area} rutor inuti!`, tip: 'Omkrets är bara kanten runt om, area är ytan inuti!' }
          }
        : {
            badge: 'Form & omkrets ⭐',
            q: 'Hur lång är OMKRETSEN (hela vägen runt kanten) på rektangeln?',
            a: `${perim} rutkanter`,
            o: uniqOpts(perim, [area, w + h, perim + 2, perim - 2]).map(x => `${x} rutkanter`),
            v: gridRectSvg(w, h),
            how: { t: 'fact', tx: `Lägg ihop alla fyra sidor: ${w} + ${h} + ${w} + ${h} = ${perim} rutkanter!`, tip: 'Tänk att en myra går hela varvet runt kanten.' }
          };
    }
    if (mode === 'ruler') {
      const cm = rInt(3, 9);
      return {
        badge: 'Längd & enheter ⭐',
        q: 'Titta på linjalen! Hur lång är den rosa biten i millimeter (mm)?',
        a: `${cm * 10} mm`,
        o: uniqOpts(cm * 10, [cm, cm * 10 + 10, cm * 10 - 5, cm * 100]).map(x => `${x} mm`),
        v: rulerSvg(cm),
        how: { t: 'fact', tx: `Den rosa biten är ${cm} cm lång. Eftersom 1 cm = 10 mm blir det ${cm} · 10 = ${cm * 10} mm!`, tip: 'Lägg på en nolla när du går från cm till mm!' }
      };
    }
    const u = pickFrom(UNIT_QS, 'ak3_unit');
    return {
      badge: 'Enheter ⭐',
      q: u.q,
      a: u.a,
      o: shufFn([...u.o]),
      how: { t: 'fact', tx: u.tx, tip: 'Kilo = 1 000, deci = en tiondel (10 i en hel), centi = en hundradel (100 i en hel).' }
    };
  }

  /* =========================================================
     3. SVENSKA, NO, SO, ENGELSKA & FRANSKA (ÅRSKURS 3)
     ========================================================= */
  const G3_SVENSKA = [
    { cat: 'Svenska ⭐ • Ordklasser', q: 'Vilken ordklass tillhör det markerade ordet?', a: 'Substantiv', o: ['Substantiv', 'Verb', 'Adjektiv', 'Räkneord'], v: () => wordCardSvg('En glad ', 'ryggsäck', ' hängde.'), how: { t: 'fact', tx: 'Substantiv är namn på saker, djur, platser och personer – du kan ofta sätta en, ett eller flera framför!', tip: 'En ryggsäck, flera ryggsäckar = substantiv.' } },
    { cat: 'Svenska ⭐ • Ordklasser', q: 'Vilken ordklass tillhör det markerade ordet?', a: 'Verb', o: ['Verb', 'Substantiv', 'Adjektiv', 'Namn'], v: () => wordCardSvg('Katten ', 'klättrar', ' i trädet.'), how: { t: 'fact', tx: 'Verb är ord som talar om vad någon gör eller vad som händer – du kan sätta ”att” framför (att klättra).', tip: 'Testa att säga: jag …, nu … och igår …!' } },
    { cat: 'Svenska ⭐ • Ordklasser', q: 'Vilken ordklass tillhör det markerade ordet?', a: 'Adjektiv', o: ['Adjektiv', 'Verb', 'Substantiv', 'Frågeord'], v: () => wordCardSvg('Hunden har en ', 'fluffig', ' svans.'), how: { t: 'fact', tx: 'Adjektiv beskriver hur något är eller ser ut (färg, form, känsla, storlek).', tip: 'Adjektiv kan oftast jämföras: fluffig, fluffigare, fluffigast!' } },
    { cat: 'Svenska ⭐ • Ordklasser', q: 'Vilket ord är ett VERB i den här meningen: ”Maja sjunger en vacker sång.”?', a: 'sjunger', o: ['sjunger', 'Maja', 'vacker', 'sång'], how: { t: 'fact', tx: 'Sjunger är det man gör (att sjunga). Maja och sång är substantiv, vacker är adjektiv.', tip: 'Verb = gör-ord!' } },
    { cat: 'Svenska ⭐ • Dubbelteckning', q: 'Vilken stavning är rätt i meningen: ”Vi åt en god ___ i solen.”?', a: 'glass', o: ['glass', 'glas', 'gläss', 'glasse'], how: { t: 'fact', tx: 'Kort a-ljud följs av två konsonanter: g-l-a-s-s! Med ett s blir det långt a (dricksglas).', tip: 'Kort vokal → oftast dubbel konsonant efteråt!' } },
    { cat: 'Svenska ⭐ • Dubbelteckning', q: 'Vilken stavning är rätt i meningen: ”Lukas satte på sig en varm ___.”?', a: 'hatt', o: ['hatt', 'hat', 'haat', 'hätt'], how: { t: 'fact', tx: '”Hatt” har ett kort a-ljud och stavas därför med två t (tt).', tip: 'Hör skillnaden: lång vokal i ”hat”, kort i ”hatt”.' } },
    { cat: 'Svenska ⭐ • Stavning (sj-/tj-ljud)', q: 'Hur stavas klädesplagget man har på överkroppen med knappar?', a: 'skjorta', o: ['skjorta', 'sjorta', 'schorta', 'tjorta'], how: { t: 'fact', tx: 'Ordet skjorta stavas med skj- i början (precis som skjuta).', tip: 'Sj-ljudet kan stavas på många sätt: sj, skj, stj, sk.' } },
    { cat: 'Svenska ⭐ • Stavning (sj-/tj-ljud)', q: 'Hur stavas himlakroppen som blinkar på natten?', a: 'stjärna', o: ['stjärna', 'sjärna', 'skjärna', 'tjärna'], how: { t: 'fact', tx: 'Ordet stjärna stavas med stj- i början (precis som stjälk).', tip: 'Det är bara några få vanliga ord med stj-: stjärna, stjäla, stjälk.' } },
    { cat: 'Svenska ⭐ • Stavning (tj-ljud)', q: 'Vilket ord stavas med K i början (fast det låter som tj-ljud)?', a: 'kyckling', o: ['kyckling', 'tjuckling', 'skickling', 'syckling'], how: { t: 'fact', tx: 'Före mjuka vokaler (e, i, y, ä, ö) låter k ofta som ett tj-ljud: kyckling, kök, kind, kyla.', tip: 'Mjuka vokaler: e, i, y, ä, ö!' } },
    { cat: 'Svenska ⭐ • Stavning (ng-ljud)', q: 'Vilket ord är rätt stavat?', a: 'regn', o: ['regn', 'reng', 'rejn', 'ren'], how: { t: 'fact', tx: 'Regn stavas med gn (inte ng), precis som vagn och ugn!', tip: 'Om man böjer ordet: det regnar.' } },
    { cat: 'Svenska ⭐ • Skiljetecken', q: 'Vilket skiljetecken passar bäst i slutet av meningen: ”Vilken tid börjar fotbollen___”', a: 'Frågetecken (?)', o: ['Frågetecken (?)', 'Punkt (.)', 'Utropstecken (!)', 'Kommatecken (,)'], how: { t: 'fact', tx: 'Meningen ställer en fråga (”Vilken tid…?”) och ska därför avslutas med frågetecken (?).', tip: 'Frågeord: vad, vem, var, när, hur, varför, vilken!' } },
    { cat: 'Svenska ⭐ • Skiljetecken', q: 'Vilket skiljetecken passar bäst efter en glatt ropad mening: ”Vilken fantastisk målgest___”', a: 'Utropstecken (!)', o: ['Utropstecken (!)', 'Frågetecken (?)', 'Kommatecken (,)'], how: { t: 'fact', tx: 'När man ropar, uppmanar eller visar stark känsla använder man utropstecken (!).', tip: 'Glatt utrop eller hejarop → !' } },
    { cat: 'Svenska ⭐ • Synonymer', q: 'Vilket ord är en SYNONYM (betyder ungefär samma sak) som ”modig”?', a: 'Orädd / tapper', o: ['Orädd / tapper', 'Rädd', 'Trött', 'Långsam'], how: { t: 'fact', tx: 'Synonymer är olika ord som betyder samma eller nästan samma sak: modig = orädd/tapper.', tip: 'Motsatsord (antonymer) betyder tvärtom: modig ↔ rädd.' } },
    { cat: 'Svenska ⭐ • Läsförståelse', q: 'Läs texten: ”Ali hängde sin blöta hjälm på kroken och ställde skidorna mot väggen. Han gnuggade sina röda kinder och satte på vattenkokaren.” Var hade Ali varit?', a: 'Ute och åkt skidor i kylan', o: ['Ute och åkt skidor i kylan', 'På stranden och badat', 'I ett varmt växthus', 'Och spelat tennis inomhus'], how: { t: 'fact', tx: 'Texten säger inte ”vinter” rakt ut – du läste mellan raderna med ledtrådarna skidor, hjälm och röda kalla kinder!', tip: 'Detektiv-läsning = leta ledtrådar i texten!' } },
    { cat: 'Svenska ⭐ • Läsförståelse', q: 'Läs texten: ”Vi har sparat 20 kronor varje vecka. Nu saknas bara 10 kronor till biobiljetten!” Vad kan man lista ut om barnen?', a: 'De väntar snart på att kunna gå på bio', o: ['De väntar snart på att kunna gå på bio', 'De har tappat bort sina cyklar', 'De ogillar att se film', 'De ska köpa en hundvalp'], how: { t: 'fact', tx: 'Ledtråden ”sparat” och ”bara 10 kr saknas till biobiljetten” visar att de snart har råd att gå på bio!', tip: 'Använd både det som står i texten och det du redan vet.' } },
    { cat: 'Svenska ⭐ • Sammansatta ord', q: 'Vilka två ord är ihopslagna i ”snögubbe”?', a: 'snö + gubbe', o: ['snö + gubbe', 'sn + ögubbe', 'snög + ubbe', 'snö + gub'], how: { t: 'fact', tx: 'Sammansatta ord skrivs ihop i svenskan: det sista ordet (gubbe) berättar vad saken ÄR, och första ordet (snö) beskriver vilken sort.', tip: 'Skilj på ”sjuksköterska” och ”sjuk sköterska”!' } }
  ];

  const G3_NO = [
    { cat: 'NO ⭐ • Ekologi', q: 'I näringskedjan ”gräs → kanin → räv” – varifrån får gräset sin energi?', a: 'Från solen (fotosyntes)', o: ['Från solen (fotosyntes)', 'Från räven', 'Från kaninen', 'Från stenarna i marken'], how: { t: 'fact', tx: 'Växter är producenter! De fångar solljus, vatten och koldioxid för att växa och bygga näring.', tip: 'Solen driver nästan alla näringskedjor på jorden!' } },
    { cat: 'NO ⭐ • Vattnets kretslopp', q: 'Vad kallas det när osynlig vattenånga kyls ner högt uppe och blir molndroppar?', a: 'Kondensering', o: ['Kondensering', 'Avdunstning', 'Smältning', 'Nederbörd'], how: { t: 'fact', tx: 'När varm vattenånga stiger och möter kall luft bildar den små droppar – moln! När dropparna blir för tunga faller de som regn eller snö (nederbörd).', tip: 'Kretsloppet: Avdunstning → Moln (kondensering) → Nederbörd!' } },
    { cat: 'NO ⭐ • Människokroppen', q: 'Vilket organ pumpar runt blodet i hela kroppen?', a: 'Hjärtat', o: ['Hjärtat', 'Magsäcken', 'Lungorna', 'Njurarna'], how: { t: 'fact', tx: 'Hjärtat är en stark muskel stor som din knytnäve som slår dygnet runt för att skicka syre och näring via blodet.', tip: 'Känn pulsen på handleden när du sprungit!' } },
    { cat: 'NO ⭐ • Människokroppen', q: 'Vilket organ tar upp syre ur luften när du andas in?', a: 'Lungorna', o: ['Lungorna', 'Hjärtat', 'Hjärnan', 'Levern'], how: { t: 'fact', tx: 'I lungorna flyttas syre från inandningsluften till blodet, samtidigt som koldioxid andas ut.', tip: 'Alla muskler behöver syre för att orka!' } },
    { cat: 'NO ⭐ • Människokroppen', q: 'Vilket organ styr våra tankar, minnen och alla rörelser via nerverna?', a: 'Hjärnan', o: ['Hjärnan', 'Hjärtat', 'Magsäcken', 'Lungorna'], how: { t: 'fact', tx: 'Hjärnan skyddas av skallbenet och skickar blixtsnabba signaler genom nervsystemet till resten av kroppen.', tip: 'Därför är cykelhjälm så viktig!' } },
    { cat: 'NO ⭐ • Växter', q: 'Vilken gas släpper växter ut när de gör sin fotosyntes i solljus?', a: 'Syre', o: ['Syre', 'Koldioxid', 'Vattenånga', 'Rök'], how: { t: 'fact', tx: 'Växterna tar in koldioxid och släpper ut syre – precis den gas människor och djur behöver andas in!', tip: 'Tack vare skogar och växter har vi syrerik luft.' } },
    { cat: 'NO ⭐ • Allemansrätten', q: 'Vilken gyllene regel sammanfattar allemansrätten i naturen?', a: 'Inte störa – inte förstöra', o: ['Inte störa – inte förstöra', 'Ta allt du hittar hem', 'Bryt grenar till eldar', 'Lämna skräp bakom träden'], how: { t: 'fact', tx: 'I Sverige får vi gå i skog och mark nästan överallt, så länge vi visar hänsyn till djur, växter och de som bor där.', tip: 'Stäng grindar och ta alltid med allt skräp hem!' } },
    { cat: 'NO ⭐ • Djurklasser', q: 'Vilken djurgrupp har fjädrar, näbb och lägger ägg med hårt skal?', a: 'Fåglar', o: ['Fåglar', 'Däggdjur', 'Groddjur', 'Kräldjur'], how: { t: 'fact', tx: 'Fåglar har fjädrar och vingar. Däggdjur har päls/hår och diar sina ungar.', tip: 'En pingvin är också en fågel även om den inte kan flyga!' } },
    { cat: 'NO ⭐ • Djurklasser', q: 'Vilken egenskap har ALLA däggdjur gemensamt?', a: 'Ungarna dricker mjölk från sin mamma', o: ['Ungarna dricker mjölk från sin mamma', 'Alla lägger ägg i vatten', 'Alla kan flyga', 'Alla har fyra ben'], how: { t: 'fact', tx: 'Däggdjur (t.ex. människor, katter, valar och fladdermöss) diar sina ungar och andas med lungor.', tip: 'Valen är ett däggdjur fast den simmar i havet!' } },
    { cat: 'NO ⭐ • Året runt', q: 'Varför fäller lövträd sina löv på hösten i Sverige?', a: 'För att spara vatten och energi under den kalla vintern', o: ['För att spara vatten och energi under den kalla vintern', 'För att trädet ska dö varje år', 'För att skugga fåglarna', 'För att bli tyngre i snön'], how: { t: 'fact', tx: 'När marken fryser kan rötterna inte suga upp vatten. Utan löv avdunstar inget vatten, och trädet vilar till våren!', tip: 'Barrträd har vaxade barr som klarar kylan bättre.' } }
  ];

  const G3_SO = [
    { cat: 'SO ⭐ • Sverige', q: 'Vilka två länder har Sverige LANDGRÄNS mot?', a: 'Norge och Finland', o: ['Norge och Finland', 'Danmark och Tyskland', 'Norge och Danmark', 'Finland och Polen'], how: { t: 'fact', tx: 'Sverige sitter ihop på land med Norge i väster och Finland i nordost. Till Danmark åker man över hav/bro!', tip: 'Kolla Sverigekartan: Norge till vänster, Finland uppe till höger.' } },
    { cat: 'SO ⭐ • Sverige', q: 'Vilka är Sveriges tre största städer (i storleksordning)?', a: 'Stockholm, Göteborg och Malmö', o: ['Stockholm, Göteborg och Malmö', 'Uppsala, Örebro och Kiruna', 'Malmö, Kalmar och Visby', 'Stockholm, Umeå och Gotland'], how: { t: 'fact', tx: 'Stockholm är huvudstad och störst, sedan Göteborg på västkusten och Malmö i Skåne.', tip: 'Kom ihåg: S – G – M!' } },
    { cat: 'SO ⭐ • Världen', q: 'Hur många världsdelar brukar vi räkna med att det finns på jorden?', a: '7 världsdelar', o: ['7 världsdelar', '4 världsdelar', '12 världsdelar', '3 världsdelar'], how: { t: 'fact', tx: 'De sju världsdelarna är Europa, Asien, Afrika, Nordamerika, Sydamerika, Oceanien (Australien) och Antarktis.', tip: 'Sverige ligger i norra Europa!' } },
    { cat: 'SO ⭐ • Världen', q: 'Vilket av världshaven är allra störst?', a: 'Stilla havet', o: ['Stilla havet', 'Atlanten', 'Indiska oceanen', 'Östersjön'], how: { t: 'fact', tx: 'Stilla havet (mellan Asien/Oceanien och Amerika) täcker ungefär en tredjedel av hela jordens yta!', tip: 'Östersjön är ett innanhav bredvid Sverige.' } },
    { cat: 'SO ⭐ • Historia', q: 'I vilken ordning kom de äldsta tidsåldrarna i Norden?', a: 'Stenålder → Bronsålder → Järnålder', o: ['Stenålder → Bronsålder → Järnålder', 'Järnålder → Stenålder → Bronsålder', 'Vikingatid → Stenålder → Bronsålder', 'Bronsålder → Järnålder → Stenålder'], how: { t: 'fact', tx: 'Först gjorde människor verktyg av sten, sedan upptäcktes brons (koppar + tenn) och till sist starkare järn.', tip: 'Vikingatiden kom i slutet av järnåldern!' } },
    { cat: 'SO ⭐ • Historia', q: 'Vad levde jägar-stenålderns människor främst av i början?', a: 'Jakt, fiske och att samla bär, nötter och rötter', o: ['Jakt, fiske och att samla bär, nötter och rötter', 'Att odla i stora växthus', 'Att handla mat i affären', 'Att köra traktorer'], how: { t: 'fact', tx: 'I början flyttade man efter djuren och årstiderna. Senare på stenåldern (bondestenåldern) började man odla och skaffa djur.', tip: 'Redskapen gjordes av flinta, ben och trä.' } },
    { cat: 'SO ⭐ • Demokrati', q: 'Vad betyder ordet ”demokrati”?', a: 'Folkstyre – medborgarna får rösta och bestämma', o: ['Folkstyre – medborgarna får rösta och bestämma', 'Att bara en kung bestämmer allt', 'Att bara den rikaste får rösta', 'Att ingen behöver regler'], how: { t: 'fact', tx: 'I Sverige är det val vart fjärde år. Alla svenska medborgare som fyllt 18 år får rösta på vilket parti de vill!', tip: 'Demokrati kommer från grekiskans ord för ”folk” och ”styre”.' } },
    { cat: 'SO ⭐ • Barnkonventionen', q: 'Vilket av följande är en rättighet som finns i FN:s barnkonvention?', a: 'Rätt till skola, lek och att vara trygg', o: ['Rätt till skola, lek och att vara trygg', 'Rätt att äta godis varje timme', 'Rätt att köra bil som 8-åring', 'Rätt att slippa alla regler i trafiken'], how: { t: 'fact', tx: 'Barnkonventionen är lag i Sverige! Den säger bland annat att alla barn har lika värde, rätt till utbildning, vila, lek och skydd.', tip: 'Gäller alla barn i hela världen upp till 18 år.' } },
    { cat: 'SO ⭐ • Källkritik', q: 'Du ser en video på nätet som säger: ”Världens bästa skor gör att du hoppar till månen – köp nu!”. Vad bör du tänka?', a: 'Det är nog reklam som överdriver', o: ['Det är nog reklam som överdriver', 'Det måste vara sant eftersom det är en video', 'Alla skor på nätet flyger', 'Man ska köpa den direkt utan att fråga'], how: { t: 'fact', tx: 'Källkritik betyder att fråga: ”Vem har gjort det här, och varför?” Reklam vill ofta sälja något och kan överdriva.', tip: 'Fråga gärna en vuxen om något verkar för bra för att vara sant!' } },
    { cat: 'SO ⭐ • Karta', q: 'Om du tittar rakt uppåt på en vanlig karta (i riktning mot toppen), vilket väderstreck är det oftast?', a: 'Norr', o: ['Norr', 'Söder', 'Öster', 'Väster'], how: { t: 'fact', tx: 'De fyra väderstrecken är Norr (upp), Öster (höger), Söder (ner) och Väster (vänster).', tip: 'Minnesramsa: ”Nalle Önskar Söta Våfflor” (medsols)!' } }
  ];

  const G3_ENGELSKA = [
    { cat: 'Engelska ⭐ • Pronomen & be', q: 'Välj rätt ord i meningen: ”She ___ my best friend.”', a: 'is', o: ['is', 'are', 'am', 'be'], how: { t: 'fact', tx: 'He/she/it → is! I → am, you/we/they → are.', tip: 'She IS, I AM, They ARE!' } },
    { cat: 'Engelska ⭐ • Pronomen & be', q: 'Välj rätt ord i meningen: ”They ___ playing football in the park.”', a: 'are', o: ['are', 'is', 'am', 'do'], how: { t: 'fact', tx: '”They” betyder ”de” (flera personer) och får därför verbet ”are”.', tip: 'Flera personer (we/they/you) → are!' } },
    { cat: 'Engelska ⭐ • Siffror 20–100', q: 'Vilket tal är ”forty-two” på svenska?', a: '42', o: ['42', '24', '14', '52'], how: { t: 'fact', tx: 'Forty = 40, two = 2 → 42! (Fourteen = 14.)', tip: 'Se skillnaden på -teen (ton) och -ty (tiotal)!' } },
    { cat: 'Engelska ⭐ • Siffror 20–100', q: 'Hur säger man 70 på engelska?', a: 'seventy', o: ['seventy', 'seventeen', 'sixty', 'seven'], how: { t: 'fact', tx: 'Seventy = 70, seventeen = 17.', tip: 'Alla tiotal slutar på -ty: twenty, thirty, forty, fifty, sixty, seventy!' } },
    { cat: 'Engelska ⭐ • Läsförståelse', q: 'Läs: ”The blue book is under the chair.” Var är boken?', a: 'Under stolen', o: ['Under stolen', 'På bordet', 'Bredvid sängen', 'I skolväskan'], how: { t: 'fact', tx: 'Under = under, chair = stol, blue book = blå bok.', tip: 'Lägesord: on (på), under (under), in (i), behind (bakom).' } },
    { cat: 'Engelska ⭐ • Vardagsfraser', q: 'Hur frågar man artigt om man kan få ett glas vatten?', a: 'Can I have some water, please?', o: ['Can I have some water, please?', 'Where is the red dog?', 'What time is it today?', 'Close the window now!'], how: { t: 'fact', tx: '”Please” gör frågan artig och snäll på engelska!', tip: 'Tack heter ”Thank you”.' } },
    { cat: 'Engelska ⭐ • Motsatser', q: 'Vad är motsatsen till ”heavy” (tung) på engelska?', a: 'light (lätt)', o: ['light (lätt)', 'slow (långsam)', 'dark (mörk)', 'cold (kall)'], how: { t: 'fact', tx: 'Heavy = tung, light = lätt (betyder även ljus).', tip: 'Fast ↔ slow, heavy ↔ light!' } },
    { cat: 'Engelska ⭐ • Klockan', q: 'Vad betyder meningen ”It is half past three”?', a: 'Halv fyra (3:30)', o: ['Halv fyra (3:30)', 'Halv tre (2:30)', 'Kvart över tre (3:15)', 'Klockan tre (3:00)'], how: { t: 'fact', tx: 'Klurig engelsk regel! ”Half past three” betyder ”halv förbi tre”, alltså halv FYRA (3:30)!', tip: 'På svenska tittar vi mot nästa timme (fyra), på engelska tillbaka (past three).' } },
    { cat: 'Engelska ⭐ • Familj', q: 'Vad heter ”morbror/farbror” på engelska?', a: 'uncle', o: ['uncle', 'aunt', 'cousin', 'brother'], how: { t: 'fact', tx: 'Uncle = morbror/farbror, aunt = moster/faster, cousin = kusin.', tip: 'Brother = bror, sister = syster!' } },
    { cat: 'Engelska ⭐ • Frågeord', q: 'Vilket ord betyder ”VARFÖR” på engelska?', a: 'Why', o: ['Why', 'Where', 'When', 'Who'], how: { t: 'fact', tx: 'Why = varför, Where = var, When = när, Who = vem.', tip: 'Svarar man på Why? börjar man ofta med ”Because…”!' } }
  ];

  const G3_FRANSKA = [
    { cat: 'Franska ⭐ • Siffror 10–20', q: 'Vilket tal är ”douze” på franska?', a: '12', o: ['12', '2', '10', '20'], fr: 'douze', how: { t: 'fact', tx: 'Douze (uttalas dos) betyder 12! Onze = 11, douze = 12, treize = 13.', tip: 'Räkna vidare: dix (10), onze (11), douze (12).' } },
    { cat: 'Franska ⭐ • Siffror 10–20', q: 'Vilket tal är ”quinze” på franska?', a: '15', o: ['15', '5', '14', '50'], fr: 'quinze', how: { t: 'fact', tx: 'Quinze (uttalas käns) betyder 15! (Cinq = 5.)', tip: 'Tänk att quinze och cinq båda handlar om 5!' } },
    { cat: 'Franska ⭐ • Siffror 10–20', q: 'Vad heter 20 på franska?', a: 'vingt', o: ['vingt', 'dix', 'trente', 'douze'], fr: 'vingt', how: { t: 'fact', tx: 'Vingt (uttalas vän – både g och t är stumma!) betyder 20.', tip: 'Dix = 10, vingt = 20!' } },
    { cat: 'Franska ⭐ • Presentera sig', q: 'Vad betyder ”Je m’appelle Léa.”?', a: 'Jag heter Léa.', o: ['Jag heter Léa.', 'Jag gillar Léa.', 'Var är Léa?', 'God morgon Léa.'], fr: "Je m'appelle Léa", how: { t: 'fact', tx: '”Je m’appelle” (uttalas zjö ma-päll) betyder ”jag heter”.', tip: 'Fråga: Comment tu t’appelles? (Vad heter du?)' } },
    { cat: 'Franska ⭐ • Ålder', q: 'Vad betyder ”J’ai neuf ans.”?', a: 'Jag är nio år.', o: ['Jag är nio år.', 'Jag har nio katter.', 'Klockan är nio.', 'Vi ses om nio dagar.'], fr: "J'ai neuf ans", how: { t: 'fact', tx: 'På franska säger man bokstavligen ”jag HAR nio år” (J’ai neuf ans – uttalas zjä nöf ann).', tip: 'Neuf = 9!' } },
    { cat: 'Franska ⭐ • Tycka om', q: 'Hur säger man ”Jag gillar äpplen” på franska?', a: 'J’aime les pommes.', o: ['J’aime les pommes.', 'Je mange un chat.', 'Il fait froid.', 'Merci beaucoup.'], fr: "J'aime les pommes", how: { t: 'fact', tx: '”J’aime” (uttalas zjäm) betyder ”jag gillar / jag älskar”, och ”les pommes” betyder äpplen!', tip: 'Vill du säga att du gillar glass? J’aime la glace!' } },
    { cat: 'Franska ⭐ • Väder', q: 'Vad betyder ”Il fait froid.”?', a: 'Det är kallt.', o: ['Det är kallt.', 'Det är varmt och soligt.', 'Klockan är fem.', 'God natt.'], fr: 'Il fait froid', how: { t: 'fact', tx: '”Il fait froid” (uttalas il fä froa) betyder ”det är kallt”. Motsatsen är ”il fait chaud” (varmt)!', tip: 'Froid = kallt, chaud = varmt.' } },
    { cat: 'Franska ⭐ • Veckodagar', q: 'Vilken veckodag är ”lundi” på franska?', a: 'Måndag', o: ['Måndag', 'Fredag', 'Lördag', 'Söndag'], fr: 'lundi', how: { t: 'fact', tx: 'Lundi (uttalas lön-di) betyder måndag – veckans första dag! Samedi = lördag, dimanche = söndag.', tip: 'Lundi kommer från ordet för månen (lune), precis som måndag!' } },
    { cat: 'Franska ⭐ • Veckodagar', q: 'Vilken veckodag är ”samedi”?', a: 'Lördag', o: ['Lördag', 'Tisdag', 'Onsdag', 'Måndag'], fr: 'samedi', how: { t: 'fact', tx: 'Samedi (uttalas sam-di) betyder lördag!', tip: 'Helgen i Frankrike: samedi och dimanche.' } },
    { cat: 'Franska ⭐ • Mening', q: 'Vad betyder ”Le ciel est bleu.”?', a: 'Himlen är blå.', o: ['Himlen är blå.', 'Havet är grönt.', 'Katten är vit.', 'Skolan är stor.'], fr: 'Le ciel est bleu', how: { t: 'fact', tx: 'Le ciel = himlen, est = är, bleu = blå (uttalas lö själl ä blö)!', tip: '”est” (är) uttalas bara ”ä”!' } }
  ];

  /* =========================================================
     4. KOPPLA IN ÅRSKURS 3-GENERATORER (F & 2 ORÖRDA)
     ========================================================= */
  function buildFromBank(bank, key, defaultBadge) {
    const item = pickFrom(bank, 'g3_' + key);
    const out = {
      badge: item.cat || defaultBadge,
      q: item.q,
      a: item.a,
      o: shufFn([...item.o]),
      how: item.how
    };
    if (item.v) out.v = item.v();
    else if (item.fr) out.v = safeFrBtn(item.fr);
    return out;
  }

  function wrapGen(key, fn) {
    if (typeof GEN === 'undefined') return;
    const orig = GEN[key];
    GEN[key] = function (...args) {
      if (isG3()) return fn();
      return typeof orig === 'function' ? orig.apply(this, args) : fn();
    };
  }

  wrapGen('matte', genMatte3);
  wrapGen('klockan', genClock3);
  wrapGen('plan', genPlan3);
  wrapGen('svenska', () => buildFromBank(G3_SVENSKA, 'svenska', 'Svenska ⭐'));
  wrapGen('no', () => buildFromBank(G3_NO, 'no', 'NO ⭐'));
  wrapGen('so', () => buildFromBank(G3_SO, 'so', 'SO ⭐'));
  wrapGen('engelska', () => buildFromBank(G3_ENGELSKA, 'engelska', 'Engelska ⭐'));
  wrapGen('franska', () => buildFromBank(G3_FRANSKA, 'franska', 'Franska ⭐'));

  /* =========================================================
     5. UI-ANPASSNING (ÅRSKURS 3-MÄRKE & MATTE-STRATEGIER)
     ========================================================= */
  function syncGrade3Ui() {
    const app = document.getElementById('app');
    if (!app) return;
    const isParent = typeof window.CSYNC !== 'undefined' && window.CSYNC.getRole && window.CSYNC.getRole() === 'parent';
    const g3Mode = isG3() && !isParent;

    let pill = document.getElementById('ak3-active-pill');
    if (!g3Mode) {
      if (pill) pill.remove();
      return;
    }

    if (!pill) {
      pill = document.createElement('div');
      pill.id = 'ak3-active-pill';
      pill.style.cssText = 'text-align:center;margin:4px 0 6px';
      const topEl = app.querySelector('.top');
      if (topEl && topEl.nextSibling) app.insertBefore(pill, topEl.nextSibling);
    }
    pill.innerHTML = `<span style="display:inline-block;background:#fef3c7;color:#78350f;border:2px solid #f59e0b;border-radius:999px;padding:3px 12px;font-size:13px;font-weight:700;box-shadow:0 2px 6px rgba(0,0,0,.15)">⭐ Årskurs 3</span>`;

    /* Byt etiketter på matte-strategiknapparna när man tränar Åk 3 */
    if (typeof view !== 'undefined' && view === 'quiz' && typeof R !== 'undefined' && R && R.k === 'matte' && !R.rep) {
      const stratBtns = app.querySelectorAll('.strat-grid button');
      const labels = ['🎲 Blandat', '💯 Tal & tiotal', '➗ Gånger & delat', '🚀 Huvudräkning'];
      stratBtns.forEach((b, i) => {
        if (labels[i]) b.textContent = labels[i];
      });
    }
  }

  const _origRender = window.render;
  if (typeof _origRender === 'function') {
    window.render = function (...args) {
      _origRender.apply(this, args);
      syncGrade3Ui();
    };
  }
  setTimeout(syncGrade3Ui, 150);
})();