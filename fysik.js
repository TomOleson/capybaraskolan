(function () {
  const pools = {};

  function getGrade() {
    if (typeof window.getStudentGrade === 'function') return window.getStudentGrade();
    return typeof S !== 'undefined' && S && S.grade ? S.grade : '2';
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

  function box(svg) {
    return `<div class="sketch" style="max-width:308px;background:linear-gradient(180deg,#f8fffd 0%,#e6f6f2 100%);border:3px solid var(--acc);padding:8px">${svg}</div>`;
  }

  /* =========================================================
     1. PEDAGOGISKA FYSIK-ILLUSTRATIONER (SVG)
     ========================================================= */
  function magnetSvg(mode) {
    if (mode === 'repel') {
      return box(`
        <svg viewBox="0 0 280 120" width="272" height="116" role="img" aria-label="Två magnetpoler som stöter bort varandra" style="display:block;margin:0 auto">
          <rect x="28" y="42" width="54" height="36" rx="5" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
          <rect x="82" y="42" width="38" height="36" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <text x="101" y="66" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">N</text>
          <path d="M 118 28 L 88 28" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="83,28 92,22 92,34" fill="#ef4444"/>
          <rect x="160" y="42" width="38" height="36" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <rect x="198" y="42" width="54" height="36" rx="5" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
          <text x="179" y="66" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">N</text>
          <path d="M 162 28 L 192 28" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="197,28 188,22 188,34" fill="#ef4444"/>
          <text x="140" y="66" text-anchor="middle" font-size="22" font-weight="700" fill="#d97706">⚡</text>
          <text x="140" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#1e4e48">Lika poler mot varandra (N – N)</text>
        </svg>`);
    }
    if (mode === 'attract') {
      return box(`
        <svg viewBox="0 0 280 120" width="272" height="116" role="img" aria-label="Två olika magnetpoler mot varandra" style="display:block;margin:0 auto">
          <rect x="34" y="42" width="48" height="36" rx="5" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
          <rect x="82" y="42" width="40" height="36" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <text x="102" y="66" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">N</text>
          <rect x="158" y="42" width="40" height="36" rx="5" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/>
          <rect x="198" y="42" width="48" height="36" rx="5" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
          <text x="178" y="66" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">S</text>
          <path d="M 108 26 L 132 26" stroke="#2e9e5b" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="137,26 128,20 128,32" fill="#2e9e5b"/>
          <path d="M 172 26 L 148 26" stroke="#2e9e5b" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="143,26 152,20 152,32" fill="#2e9e5b"/>
          <text x="140" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#1e4e48">Olika poler mot varandra (N – S)</text>
        </svg>`);
    }
    return box(`
      <svg viewBox="0 0 280 122" width="272" height="118" role="img" aria-label="Hästskomagnet och föremål" style="display:block;margin:0 auto">
        <path d="M 48 32 H 92 A 28 28 0 0 1 92 88 H 48 V 68 H 88 A 8 8 0 0 0 88 52 H 48 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
        <rect x="44" y="32" width="18" height="20" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <rect x="44" y="68" width="18" height="20" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <text x="166" y="42" text-anchor="middle" font-size="28">🔩</text>
        <text x="220" y="42" text-anchor="middle" font-size="28">🪵</text>
        <text x="166" y="88" text-anchor="middle" font-size="28">🧊</text>
        <text x="220" y="88" text-anchor="middle" font-size="28">🍌</text>
      </svg>`);
  }

  function floatSinkSvg(boatMode) {
    return box(`
      <svg viewBox="0 0 280 130" width="272" height="126" role="img" aria-label="Flyta och sjunka i vatten" style="display:block;margin:0 auto">
        <rect x="20" y="14" width="240" height="102" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="2.5"/>
        <rect x="22" y="54" width="236" height="60" rx="8" fill="#bae6fd"/>
        <path d="M 22 54 Q 60 48 100 54 T 180 54 T 258 54" fill="none" stroke="#0284c7" stroke-width="2.5"/>
        ${boatMode
          ? `<path d="M 96 42 H 184 L 168 62 H 112 Z" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
             <rect x="128" y="28" width="24" height="14" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
             <path d="M 140 84 V 66" stroke="#2e9e5b" stroke-width="3.5" stroke-linecap="round"/>
             <polygon points="140,61 134,70 146,70" fill="#2e9e5b"/>
             <text x="140" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#0c4a6e">Luft inuti skrovet → lyftkraft uppåt!</text>`
          : `<rect x="58" y="42" width="52" height="18" rx="4" fill="#b08968" stroke="#7f5539" stroke-width="2"/>
             <text x="84" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#1e4e48">Träbit</text>
             <ellipse cx="196" cy="100" rx="22" ry="12" fill="#64748b" stroke="#334155" stroke-width="2"/>
             <text x="196" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Sten</text>`}
      </svg>`);
  }

  function statesSvg() {
    return box(`
      <svg viewBox="0 0 288 112" width="280" height="108" role="img" aria-label="Vattnets tre former: is, vatten, ånga" style="display:block;margin:0 auto">
        <rect x="8" y="20" width="76" height="62" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
        <text x="46" y="50" text-anchor="middle" font-size="26">🧊</text>
        <text x="46" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#0c4a6e">Fast (is)</text>
        <text x="95" y="52" text-anchor="middle" font-size="18" font-weight="700" fill="#ef4444">→</text>
        <text x="95" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">0 °C</text>
        <rect x="106" y="20" width="76" height="62" rx="12" fill="#bae6fd" stroke="#0369a1" stroke-width="2.2"/>
        <text x="144" y="50" text-anchor="middle" font-size="26">💧</text>
        <text x="144" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#0c4a6e">Flytande</text>
        <text x="193" y="52" text-anchor="middle" font-size="18" font-weight="700" fill="#ef4444">→</text>
        <text x="193" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">100 °C</text>
        <rect x="204" y="20" width="76" height="62" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2.2" stroke-dasharray="5 3"/>
        <text x="242" y="50" text-anchor="middle" font-size="26">💨</text>
        <text x="242" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Gas (ånga)</text>
      </svg>`);
  }

  function shadowSvg(lowSun) {
    return box(`
      <svg viewBox="0 0 280 124" width="272" height="120" role="img" aria-label="Sol och skugga" style="display:block;margin:0 auto">
        <rect x="0" y="98" width="280" height="26" fill="#d4a373"/>
        <circle cx="${lowSun ? 36 : 108}" cy="${lowSun ? 66 : 26}" r="18" fill="#ffd166" stroke="#d97706" stroke-width="2"/>
        <rect x="122" y="56" width="14" height="42" rx="3" fill="#7f5539"/>
        <circle cx="129" cy="48" r="16" fill="#2e9e5b"/>
        <ellipse cx="${lowSun ? 204 : 152}" cy="100" rx="${lowSun ? 68 : 24}" ry="8" fill="#1e293b" opacity=".38"/>
        <line x1="${lowSun ? 52 : 114}" y1="${lowSun ? 64 : 42}" x2="122" y2="52" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 4"/>
      </svg>`);
  }

  function frictionSvg() {
    return box(`
      <svg viewBox="0 0 280 122" width="272" height="118" role="img" aria-label="Friktion på is och grus" style="display:block;margin:0 auto">
        <rect x="12" y="34" width="256" height="18" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
        <rect x="26" y="18" width="32" height="16" rx="4" fill="#ef4444"/>
        <path d="M 64 26 H 214" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="220,26 210,20 210,32" fill="#0284c7"/>
        <text x="242" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Is</text>
        <rect x="12" y="88" width="256" height="18" rx="6" fill="#d6c29f" stroke="#785a2d" stroke-width="1.8"/>
        <rect x="26" y="72" width="32" height="16" rx="4" fill="#ef4444"/>
        <path d="M 64 80 H 112" stroke="#b45309" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="118,80 108,74 108,86" fill="#b45309"/>
        <text x="238" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Grus</text>
      </svg>`);
  }

  function lightSvg(kind) {
    if (kind === 'refract') {
      return box(`
        <svg viewBox="0 0 280 124" width="272" height="120" role="img" aria-label="Sugrör i glas med vatten" style="display:block;margin:0 auto">
          <path d="M 102 20 L 110 106 H 170 L 178 20 Z" fill="#f8fafc" stroke="#475569" stroke-width="2.5"/>
          <path d="M 106 54 L 110 105 H 170 L 174 54 Z" fill="#bae6fd" opacity=".82"/>
          <line x1="158" y1="10" x2="138" y2="54" stroke="#ef6f9a" stroke-width="6" stroke-linecap="round"/>
          <line x1="128" y1="54" x2="120" y2="102" stroke="#be185d" stroke-width="6" stroke-linecap="round"/>
          <text x="140" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#1e4e48">Sugröret ser ut att vara brutet!</text>
        </svg>`);
    }
    if (kind === 'mirror') {
      return box(`
        <svg viewBox="0 0 280 118" width="272" height="114" role="img" aria-label="Ljusstråle som studsar mot en spegel" style="display:block;margin:0 auto">
          <rect x="70" y="90" width="140" height="12" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
          <line x1="48" y1="22" x2="140" y2="90" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
          <line x1="140" y1="90" x2="232" y2="22" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
          <polygon points="236,19 224,20 232,30" fill="#f59e0b"/>
          <text x="140" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#1e4e48">Blank yta / spegel</text>
        </svg>`);
    }
    return box(`
      <svg viewBox="0 0 280 118" width="272" height="114" role="img" aria-label="Prisma som delar vitt ljus i regnbågens färger" style="display:block;margin:0 auto">
        <line x1="18" y1="62" x2="112" y2="54" stroke="#f8fafc" stroke-width="5"/>
        <line x1="18" y1="62" x2="112" y2="54" stroke="#cbd5e1" stroke-width="1.5"/>
        <polygon points="138,18 98,96 178,96" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>
        <line x1="158" y1="48" x2="256" y2="30" stroke="#ef4444" stroke-width="4"/>
        <line x1="160" y1="53" x2="256" y2="42" stroke="#f59e0b" stroke-width="4"/>
        <line x1="162" y1="58" x2="256" y2="54" stroke="#facc15" stroke-width="4"/>
        <line x1="164" y1="63" x2="256" y2="66" stroke="#22c55e" stroke-width="4"/>
        <line x1="166" y1="68" x2="256" y2="78" stroke="#3b82f6" stroke-width="4"/>
        <line x1="168" y1="73" x2="256" y2="90" stroke="#a855f7" stroke-width="4"/>
      </svg>`);
  }

  function soundSvg() {
    return box(`
      <svg viewBox="0 0 280 108" width="272" height="104" role="img" aria-label="Ljudvågor från en högtalare mot ett öra" style="display:block;margin:0 auto">
        <text x="48" y="66" text-anchor="middle" font-size="44">🥁</text>
        <path d="M 96 36 Q 116 54 96 72" fill="none" stroke="#ef6f9a" stroke-width="4" stroke-linecap="round"/>
        <path d="M 118 26 Q 146 54 118 82" fill="none" stroke="#2f8f83" stroke-width="4" stroke-linecap="round"/>
        <path d="M 142 16 Q 178 54 142 92" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
        <text x="224" y="66" text-anchor="middle" font-size="44">👂</text>
      </svg>`);
  }

  function solarSvg() {
    return box(`
      <svg viewBox="0 0 290 112" width="280" height="108" role="img" aria-label="Solen och planeterna" style="display:block;margin:0 auto">
        <rect x="0" y="0" width="290" height="112" rx="10" fill="#1e1b4b"/>
        <circle cx="28" cy="56" r="24" fill="#ffd166"/>
        <circle cx="66" cy="56" r="3.5" fill="#cbd5e1"/>
        <circle cx="84" cy="56" r="5.5" fill="#fdba74"/>
        <circle cx="108" cy="56" r="6.5" fill="#38bdf8"/>
        <circle cx="132" cy="56" r="4.8" fill="#ef4444"/>
        <circle cx="168" cy="56" r="14" fill="#d97706"/>
        <ellipse cx="218" cy="56" rx="22" ry="6" transform="rotate(-14 218 56)" fill="none" stroke="#fde68a" stroke-width="3"/>
        <circle cx="218" cy="56" r="10.5" fill="#eab308"/>
        <circle cx="256" cy="56" r="7" fill="#67e8f9"/>
        <circle cx="278" cy="56" r="6.8" fill="#6366f1"/>
      </svg>`);
  }

  /* =========================================================
     2. FRÅGEBANKER: FÖRSKOLEKLASS, KLASS 2 & ÅRSKURS 3
     ========================================================= */
  const F_FYSIK = [
    {
      cat: 'Fysik 🌱 • Flyta & Sjunka',
      q: 'Om du släpper en sten och en träbit i vattnet – vad händer?',
      a: 'Träbiten flyter 🪵',
      o: ['Träbiten flyter 🪵', 'Stenen flyter 🪨', 'Båda försvinner', 'Båda hoppar upp igen'],
      v: () => floatSinkSvg(false),
      how: { t: 'fact', tx: 'Trä är lättare än vatten så det flyter på ytan, medan en tung sten sjunker till botten!', tip: 'Kork och badankor flyter också.' }
    },
    {
      cat: 'Fysik 🌱 • Magnet',
      q: 'Vilken sak på bilden fastnar på en magnet?',
      a: 'En spik av järn 🔩',
      o: ['En spik av järn 🔩', 'En träbit 🪵', 'En banan 🍌', 'En isbit 🧊'],
      v: () => magnetSvg('pick'),
      how: { t: 'fact', tx: 'Magneter drar till sig järn och stål! Trä, frukt och is är inte magnetiska.', tip: 'Prova försiktigt hemma på kylskåpet!' }
    },
    {
      cat: 'Fysik 🌱 • Ljus & Skugga',
      q: 'Var hamnar din skugga när solen skiner rakt framifrån på dig?',
      a: 'Bakom dig',
      o: ['Bakom dig', 'Framför näsan', 'Uppe i molnen', 'Skuggan försvinner'],
      v: () => shadowSvg(true),
      how: { t: 'fact', tx: 'Kroppen stoppar solens ljus – därför blir det en mörk skugga på marken bakom dig.', tip: 'Skuggan ligger alltid på motsatt sida från solen!' }
    },
    {
      cat: 'Fysik 🌱 • Värme & Kyla',
      q: 'Vad händer med en isbit om du lägger den framme i ett varmt rum?',
      a: 'Den smälter till vatten 💧',
      o: ['Den smälter till vatten 💧', 'Den blir till en sten', 'Den växer sig dubbelt så stor', 'Den blir ännu kallare'],
      v: () => statesSvg(),
      how: { t: 'fact', tx: 'När is blir varmare än 0 °C smälter den från fast is till flytande vatten.', tip: 'Lägg tillbaka vattnet i frysen så blir det is igen!' }
    },
    {
      cat: 'Fysik 🌱 • Ljud',
      q: 'Vad händer när du slår på en trumma så att det låter?',
      a: 'Trumskinnet vibrerar (darrar)',
      o: ['Trumskinnet vibrerar (darrar)', 'Trumman blir till is', 'Luften stannar helt', 'Ljudet kommer från skorna'],
      v: soundSvg,
      how: { t: 'fact', tx: 'Alla ljud skapas av små snabba darrningar som kallas vibrationer!', tip: 'Lägg fingrarna lätt på halsen när du nynnar så känner du!' }
    },
    {
      cat: 'Fysik 🌱 • Krafter',
      q: 'När du släpper en boll mitt i luften, vart tar den vägen?',
      a: 'Den faller ner mot marken',
      o: ['Den faller ner mot marken', 'Den flyger rakt upp till solen', 'Den står helt stilla i luften', 'Den åker bakåt'],
      how: { t: 'fact', tx: 'Jorden drar allt neråt mot marken med en osynlig kraft som heter tyngdkraften.', tip: 'Det är därför vi står kvar på jorden!' }
    },
    {
      cat: 'Fysik 🌱 • Rymden',
      q: 'Vilken lyser med sitt alldeles egna ljus på himlen?',
      a: 'Solen ☀️',
      o: ['Solen ☀️', 'Månen 🌙', 'Ett moln ☁️', 'En sten 🪨'],
      how: { t: 'fact', tx: 'Solen är en glödande stjärna som ger oss både ljus och värme!', tip: 'Månen lyser bara för att solen skiner på den.' }
    },
    {
      cat: 'Fysik 🌱 • Luft',
      q: 'Luft syns inte – men hur märker du att luften rör på sig (blåser)?',
      a: 'Trädens löv vajar och moln flyttar sig',
      o: ['Trädens löv vajar och moln flyttar sig', 'Stenar börjar smälta', 'Vattnet blir lila', 'Fönstren växer'],
      how: { t: 'fact', tx: 'Vind är luft som flyttar sig! Den puttar på löv, drakar, flaggor och ditt hår.', tip: 'Blås i din hand så känner du luft som rör sig!' }
    }
  ];

  const G2_FYSIK = [
    {
      cat: 'Fysik 🧲 • Magnetism',
      q: 'Vad händer när du håller två LIKADANA magnetpoler (N mot N) nära varandra?',
      a: 'De stöter bort varandra',
      o: ['De stöter bort varandra', 'De smälter ihop', 'De drar sig mot varandra', 'De tappar färgen'],
      v: () => magnetSvg('repel'),
      how: { t: 'fact', tx: 'Lika poler (N–N eller S–S) knuffar alltid bort varandra, som om det satt en osynlig fjäder emellan!', tip: 'Lika stöter bort – olika drar ihop!' }
    },
    {
      cat: 'Fysik 🧲 • Magnetism',
      q: 'Vad händer när en nordpol (N) möter en sydpol (S)?',
      a: 'De drar sig mot varandra',
      o: ['De drar sig mot varandra', 'De stöter bort varandra', 'Ingenting alls', 'De blir varma'],
      v: () => magnetSvg('attract'),
      how: { t: 'fact', tx: 'Olika magnetpoler (N och S) dras starkt till varandra.', tip: 'Alla magneter har alltid både en nordpol och en sydpol.' }
    },
    {
      cat: 'Fysik 🧲 • Magnetism',
      q: 'Vilken metall är tydligt magnetisk och fastnar på en magnet?',
      a: 'Järn (och stål)',
      o: ['Järn (och stål)', 'Plast', 'Trä', 'Gummi'],
      v: () => magnetSvg('pick'),
      how: { t: 'fact', tx: 'Järn, stål, nickel och kobolt är magnetiska. Alla metaller (t.ex. guld och aluminium) är inte magnetiska!', tip: 'Ett gem av stål fastnar direkt!' }
    },
    {
      cat: 'Fysik 🧲 • Flyta & Sjunka',
      q: 'En stor båt av tung metall kan ändå flyta på havet. Varför då?',
      a: 'Skrovet är fullt med luft',
      o: ['Skrovet är fullt med luft', 'Metallen är mjuk som bomull', 'Havsvattnet är alltid fryst', 'Båten står på sanden'],
      v: () => floatSinkSvg(true),
      how: { t: 'fact', tx: 'Båten är skålformad och fylld med luft, så den väger mindre än lika mycket vatten skulle göra – vattnet pressar upp den!', tip: 'Knycklar du ihop en metallklump sjunker den, formar du en skål flyter den!' }
    },
    {
      cat: 'Fysik 🧲 • Ljus & Skugga',
      q: 'Varför lyser månen så starkt på natthimlen?',
      a: 'Den speglar solens ljus',
      o: ['Den speglar solens ljus', 'Den har lampor inuti', 'Den brinner som solen', 'Den lyser bara när det regnar'],
      how: { t: 'fact', tx: 'Månen har inget eget ljus – solen skiner på månen, som studsar ljuset vidare till oss på jorden.', tip: 'Solen är en ljuskälla, månen är en reflektor!' }
    },
    {
      cat: 'Fysik 🧲 • Ljus & Skugga',
      q: 'När solen står lågt på himlen (morgon eller sen eftermiddag), hur blir skuggan?',
      a: 'Lång skugga',
      o: ['Lång skugga', 'Ingen skugga alls', 'Pytteliten rund skugga', 'Den försvinner rakt upp'],
      v: () => shadowSvg(true),
      how: { t: 'fact', tx: 'Ju lägre solen står, desto snedare träffar ljuset och desto längre dras skuggan ut på marken!', tip: 'Mitt på dagen när solen står högt är skuggan som kortast.' }
    },
    {
      cat: 'Fysik 🧲 • Värme & Faser',
      q: 'Vid vilken temperatur fryser vanligt vatten till is?',
      a: '0 °C',
      o: ['0 °C', '10 °C', '50 °C', '100 °C'],
      v: statesSvg,
      how: { t: 'fact', tx: '0 °C är vattnets fryspunkt (och smältpunkt). Under noll blir det is och snö!', tip: 'Vid 100 °C börjar vattnet koka.' }
    },
    {
      cat: 'Fysik 🧲 • Krafter & Friktion',
      q: 'Varför glider en kälke mycket längre på is än på grus?',
      a: 'Isen har mindre friktion',
      o: ['Isen har mindre friktion', 'Grus drar uppåt', 'Isen väger mer', 'Kälken krymper på is'],
      v: frictionSvg,
      how: { t: 'fact', tx: 'Friktion är bromskraften mellan två ytor som skaver mot varandra. Slät is ger låg friktion, strävt grus ger hög friktion!', tip: 'Låg friktion = halt!' }
    },
    {
      cat: 'Fysik 🧲 • Krafter',
      q: 'Vad heter den osynliga kraft som drar alla saker ner mot jorden?',
      a: 'Tyngdkraften (gravitation)',
      o: ['Tyngdkraften (gravitation)', 'Magnetism', 'Vindkraft', 'Friktion'],
      how: { t: 'fact', tx: 'Jordens stora massa drar föremål mot jordens mitt – det kallas tyngdkraft eller gravitation.', tip: 'Det är därför äpplen faller neråt!' }
    },
    {
      cat: 'Fysik 🧲 • Ljud',
      q: 'Vad består ljud egentligen av när det färdas från en gitarr till ditt öra?',
      a: 'Vibrationer som rör sig genom luften',
      o: ['Vibrationer som rör sig genom luften', 'Små osynliga vattenpölar', 'Ljusblixtar', 'Varm luft från solen'],
      v: soundSvg,
      how: { t: 'fact', tx: 'När en sträng vibrerar knuffar den luften fram och tillbaka i ljudvågor som når örats trumhinna.', tip: 'Ju snabbare vibration, desto ljusare ton!' }
    },
    {
      cat: 'Fysik 🧲 • Rymden',
      q: 'Vilken planet i vårt solsystem är mest känd för sina stora, tydliga ringar?',
      a: 'Saturnus',
      o: ['Saturnus', 'Mars', 'Jorden', 'Merkurius'],
      v: solarSvg,
      how: { t: 'fact', tx: 'Saturnus har stora ringar som består av miljarder små bitar av is och sten som kretsar runt planeten!', tip: 'Jorden är tredje planeten från solen.' }
    },
    {
      cat: 'Fysik 🧲 • Värme & Isolering',
      q: 'Varför håller en tjock ullvante händerna varma på vintern?',
      a: 'Ull stänger inne luft och isolerar värmen',
      o: ['Ull stänger inne luft och isolerar värmen', 'Ull har ett eget batteri', 'Ull gör snön varm', 'Ull väger mer än plast'],
      how: { t: 'fact', tx: 'Stilla luft är en superbra värmeisolator! Vanten fångar luft så att kroppsvärmen inte smiter ut.', tip: 'Fluffiga kläder och lager-på-lager värmer bäst.' }
    }
  ];

  const G3_FYSIK = [
    {
      cat: 'Fysik ⭐ • Krafter & Friktion',
      q: 'Varför sandar man gator och trottoarer på vintern när det är halt?',
      a: 'För att öka friktionen',
      o: ['För att öka friktionen', 'För att öka tyngdkraften', 'För att få isen att lysa', 'För att ta bort luftmotståndet'],
      v: frictionSvg,
      how: { t: 'fact', tx: 'Sandkornen gör ytan sträv så friktionen mellan skor/däck och marken ökar – då halkar vi mindre!', tip: 'Friktion är en kraft som alltid bromsar rörelse.' }
    },
    {
      cat: 'Fysik ⭐ • Krafter',
      q: 'Vad beskriver bäst vad en KRAFT är inom fysiken?',
      a: 'En knuff eller dragning som kan ändra fart eller form',
      o: ['En knuff eller dragning som kan ändra fart eller form', 'Bara någonting som drivs av el', 'Ett mått på hur varmt det är', 'En typ av gas'],
      how: { t: 'fact', tx: 'Krafter (som muskelkraft, friktion, tyngdkraft och magnetism) kan starta, bromsa, svänga eller trycka ihop saker.', tip: 'Kraft mäts i enheten newton (N)!' }
    },
    {
      cat: 'Fysik ⭐ • Krafter & Värme',
      q: 'När du gnuggar händerna snabbt mot varandra blir de varma. Vad händer?',
      a: 'Friktion omvandlar rörelse till värme',
      o: ['Friktion omvandlar rörelse till värme', 'Kylan sugs upp av armarna', 'Händerna skapar elektricitet', 'Tyngdkraften minskar'],
      how: { t: 'fact', tx: 'Energi kan inte försvinna, bara byta form! Rörelseenergin bromsas av friktion och blir värmeenergi.', tip: 'Bromsar på en cykel blir också varma efter en lång nedförsbacke.' }
    },
    {
      cat: 'Fysik ⭐ • Värme & Faser',
      q: 'Vid vilken temperatur kokar vatten och övergår till ånga (gas)?',
      a: '100 °C',
      o: ['100 °C', '0 °C', '50 °C', '20 °C'],
      v: statesSvg,
      how: { t: 'fact', tx: 'Vid normalt lufttryck fryser vatten vid 0 °C och kokar vid 100 °C.', tip: 'Vattenånga är egentligen osynlig gas – det vita molnet ovanför kastrullen är pyttesmå vattendroppar!' }
    },
    {
      cat: 'Fysik ⭐ • Värme & Faser',
      q: 'Vad kallas det när en vattenpöl på asfalten torkar i solen utan att koka?',
      a: 'Avdunstning (flytande → gas)',
      o: ['Avdunstning (flytande → gas)', 'Kondensering', 'Smältning', 'Stelning'],
      v: statesSvg,
      how: { t: 'fact', tx: 'Vatten kan avdunsta även när det är under 100 °C: de snabbaste vattenmolekylerna lämnar ytan och blir vattenånga.', tip: 'Motsatsen (gas → droppar på ett kallt glas) heter kondensering!' }
    },
    {
      cat: 'Fysik ⭐ • Ljud & Ljus',
      q: 'Under ett åskväder ser du blixten FÖRE du hör mullret. Varför?',
      a: 'Ljuset färdas mycket snabbare än ljudet',
      o: ['Ljuset färdas mycket snabbare än ljudet', 'Blixten kommer alltid en minut tidigare', 'Öronen sover lite när det blinkar', 'Ljudet kan inte åka i regn'],
      v: soundSvg,
      how: { t: 'fact', tx: 'Ljuset färdas ungefär 300 000 km per sekund! Ljudet färdas bara ~340 meter per sekund i luft.', tip: 'Räkna sekunder mellan blixt och muller och dela med 3 för ungefärligt avstånd i km!' }
    },
    {
      cat: 'Fysik ⭐ • Ljusets brytning',
      q: 'Ett sugrör i ett vattenglas ser ut att vara lite ”brutet” vid vattenytan. Varför?',
      a: 'Ljuset bryts mellan luft och vatten',
      o: ['Ljuset bryts mellan luft och vatten', 'Vattnet smälter plasten', 'Sugröret böjs av tyngdkraften', 'Glaset suger in ljuset'],
      v: () => lightSvg('refract'),
      how: { t: 'fact', tx: 'Ljus ändrar riktning (bryts) när det passerar från ett genomskinligt material till ett annat, som från vatten till luft.', tip: 'Det är samma princip som får glasögon och förstoringsglas att funka!' }
    },
    {
      cat: 'Fysik ⭐ • Ljus & Färg',
      q: 'Vad händer när vitt solljus passerar genom ett trekantigt glasprisma (eller regndroppar)?',
      a: 'Det delas upp i regnbågens färger',
      o: ['Det delas upp i regnbågens färger', 'Det blir helt svart', 'Det slutar lysa', 'Det blir bara blått'],
      v: () => lightSvg('prism'),
      how: { t: 'fact', tx: 'Vitt ljus består egentligen av alla regnbågens färger blandade tillsammans! Olika färger bryts lite olika mycket.', tip: 'Det är därför vi ser en regnbåge när solen lyser på regndroppar!' }
    },
    {
      cat: 'Fysik ⭐ • Reflektion',
      q: 'Vilken yta reflekterar (studsar tillbaka) ljuset rakast så att du ser din spegelbild?',
      a: 'En blank spegel',
      o: ['En blank spegel', 'En skrynklig ylletröja', 'En mörk sten', 'En gräsmatta'],
      v: () => lightSvg('mirror'),
      how: { t: 'fact', tx: 'En slät, blank yta studsar alla ljusstrålar i ordnad riktning (spegling). En skrovlig yta sprider ljuset åt alla håll!', tip: 'Infallsvinkeln är lika stor som reflektionsvinkeln.' }
    },
    {
      cat: 'Fysik ⭐ • Ljud',
      q: 'Vad kallas fenomenet när ljudvågor studsar tillbaka mot en bergvägg så att du hör dig själv igen?',
      a: 'Eko',
      o: ['Eko', 'Skugga', 'Refraktion', 'Friktion'],
      v: soundSvg,
      how: { t: 'fact', tx: 'Eko bildas när ljudvågorna träffar en hård, slät yta en bit bort och studsar tillbaka till dina öron.', tip: 'Mjuka saker som gardiner och mattor fångar upp ljudet i stället!' }
    },
    {
      cat: 'Fysik ⭐ • Rymden & Tyngdkraft',
      q: 'Hur känns tyngdkraften på månen jämfört med på jorden?',
      a: 'Svagare – du skulle hoppa mycket högre',
      o: ['Svagare – du skulle hoppa mycket högre', 'Ungefär tio gånger starkare', 'Exakt likadan som på jorden', 'Det finns bara magnetism på månen'],
      how: { t: 'fact', tx: 'Månen är mycket mindre och lättare än jorden, så dess tyngdkraft är bara ungefär en sjättedel av jordens!', tip: 'Astronauterna på månen har fortfarande lika stor kropp (massa), men väger mindre.' }
    },
    {
      cat: 'Fysik ⭐ • Jord & Rymd',
      q: 'Vad är den främsta orsaken till att vi har årstider (sommar och vinter) på jorden?',
      a: 'Att jordaxeln lutar',
      o: ['Att jordaxeln lutar', 'Att månen skuggar solen varje vinter', 'Att jorden står helt stilla i januari', 'Att solen stänger av halva värmen'],
      v: solarSvg,
      how: { t: 'fact', tx: 'Jordaxeln lutar ca 23,5°! När norra halvklotet lutar mot solen får vi långa, ljusa sommardagar och mer koncentrerat solljus.', tip: 'Det beror alltså INTE på avståndet till solen!' }
    },
    {
      cat: 'Fysik ⭐ • Jord & Rymd',
      q: 'Vad beror växlingen mellan dag och natt på?',
      a: 'Att jorden snurrar runt sin egen axel',
      o: ['Att jorden snurrar runt sin egen axel', 'Att jorden åker runt solen på ett dygn', 'Att solen snurrar runt månen', 'Att molnen täcker solen varje kväll'],
      how: { t: 'fact', tx: 'Jorden roterar ett helt varv runt sin egen axel på 24 timmar (ett dygn). Den sida som vetter mot solen har dag!', tip: 'Ett varv runt solen tar ett helt år (365 dagar).' }
    },
    {
      cat: 'Fysik ⭐ • Magnetism',
      q: 'Varför pekar en kompassnål alltid ungefär mot norr?',
      a: 'Jorden har ett eget magnetfält',
      o: ['Jorden har ett eget magnetfält', 'Norr är kallare än söder', 'Nålen blåser åt norr', 'Vindkraft drar den dit'],
      v: () => magnetSvg('attract'),
      how: { t: 'fact', tx: 'Inuti jorden finns flytande järn som skapar ett jättestort magnetfält som den lilla magnetnålen i kompassen riktar in sig efter.', tip: 'Se till att inga andra magneter ligger nära kompassen!' }
    },
    {
      cat: 'Fysik ⭐ • Värmeledning',
      q: 'Du ställer en metallsked och en träsked i en varm kopp soppa. Vilken sked blir snabbast varm i handtaget?',
      a: 'Metallskeden',
      o: ['Metallskeden', 'Träskeden', 'Båda blir kalla', 'Ingen av dem ändrar temperatur'],
      how: { t: 'fact', tx: 'Metall är en bra värmeledare – värmen vandrar snabbt genom skeden. Trä isolerar värmen mycket bättre.', tip: 'Därför har stekpannor och kastruller ofta handtag i trä eller plast!' }
    },
    {
      cat: 'Fysik ⭐ • Energi',
      q: 'Vilken energiomvandling sker inuti en solcell på ett hustak?',
      a: 'Ljusenergi blir elektrisk energi',
      o: ['Ljusenergi blir elektrisk energi', 'El blir ljud', 'Vind blir is', 'Rörelse blir magnetism'],
      how: { t: 'fact', tx: 'Solceller fångar upp solljusets energi och omvandlar den direkt till elektricitet utan avgaser!', tip: 'En lampa gör tvärtom: elenergi → ljus (och lite värme).' }
    }
  ];

  /* =========================================================
     3. GENERATOR & REGISTRERING UNDER "UPPTÄCK VÄRLDEN"
     ========================================================= */
  function genFysik() {
    const g = getGrade();
    const bank = g === 'f' ? F_FYSIK : g === '3' ? G3_FYSIK : G2_FYSIK;
    const item = pickFrom(bank, 'fysik_' + g);
    const shufFn = typeof shuf === 'function' ? shuf : (a => a.slice().sort(() => Math.random() - 0.5));
    const out = {
      badge: item.cat || 'Fysik 🧲',
      q: item.q,
      a: item.a,
      o: shufFn([...item.o]),
      how: item.how
    };
    if (item.v) out.v = item.v();
    return out;
  }

  if (typeof GEN !== 'undefined') {
    GEN['fysik'] = genFysik;

    if (typeof GEN['no'] === 'function') {
      const _origNo = GEN['no'];
      const physInNoRe = /magnet|friktion|tyngdkraft|gravitation|skugga|eko|ljudvåg|ljudets|ljusets|bryts|prisma|flyta|sjunka|avdunst|kondenser|aggregations|solsystem|planet.*ringar|kompass|värmeled|kokpunkt|fryspunkt/i;
      GEN['no'] = function (...args) {
        let q = _origNo.apply(this, args);
        for (let i = 0; i < 15; i++) {
          const txt = ((q && q.q) || '') + ' ' + ((q && q.a) || '');
          if (!physInNoRe.test(txt)) break;
          q = _origNo.apply(this, args);
        }
        return q;
      };
    }
  }

  if (typeof SUBJ !== 'undefined' && !SUBJ.some(x => x[0] === 'fysik')) {
    SUBJ.push(['fysik', '🧲 Fysik']);
  }

  if (typeof CATS !== 'undefined') {
    const worldCat = CATS.find(c =>
      /upptäck världen/i.test(c.t || '') ||
      c.id === 'world' ||
      c.id === 'discover' ||
      (Array.isArray(c.keys) && c.keys.includes('no'))
    );
    if (worldCat) {
      if (!worldCat.keys.includes('fysik')) worldCat.keys.push('fysik');
      if (worldCat.desc && !/fysik/i.test(worldCat.desc)) {
        worldCat.desc = worldCat.desc.replace(/\.$/, '') + ', teknik & fysik';
      }
    }
  }
})();