(function () {
  const recentPool = [];
  let activeTeknikItem = null;
  let pendingFeedbackTip = null;

  /* =========================================================
     1. RUMSILLUSTRATIONER (MÖBLER/VÄXTER + TEKNISKA PRYLAR)
     ========================================================= */
  function roomLivingSvg() {
    return `
      <svg viewBox="0 0 320 205" width="306" height="196" role="img" aria-label="Vardagsrum med möbler, växt och tekniska prylar" style="display:block;margin:0 auto">
        <rect x="0" y="0" width="320" height="148" fill="#fef6e4"/>
        <rect x="0" y="148" width="320" height="57" fill="#d4a373"/>
        <line x1="0" y1="148" x2="320" y2="148" stroke="#9c6644" stroke-width="2"/>

        <!-- Fönster & krukväxt (ej teknik) -->
        <rect x="18" y="18" width="66" height="62" rx="6" fill="#bae6fd" stroke="#7f5539" stroke-width="3"/>
        <line x1="51" y1="18" x2="51" y2="80" stroke="#7f5539" stroke-width="2.5"/>
        <line x1="18" y1="49" x2="84" y2="49" stroke="#7f5539" stroke-width="2.5"/>
        <polygon points="34,148 48,148 45,126 37,126" fill="#e07a5f" stroke="#7f5539" stroke-width="1.6"/>
        <path d="M 41 126 Q 30 112 34 102 Q 42 110 41 126 Z" fill="#2a9d8f"/>
        <path d="M 41 126 Q 52 110 48 100 Q 40 108 41 126 Z" fill="#40916c"/>
        <circle cx="41" cy="100" r="6" fill="#f4a261"/>

        <!-- Soffa & matta (ej teknik) -->
        <rect x="64" y="102" width="96" height="32" rx="8" fill="#52796f" stroke="#2f3e46" stroke-width="2"/>
        <rect x="58" y="114" width="14" height="34" rx="5" fill="#354f52" stroke="#2f3e46" stroke-width="2"/>
        <rect x="152" y="114" width="14" height="34" rx="5" fill="#354f52" stroke="#2f3e46" stroke-width="2"/>
        <rect x="70" y="124" width="84" height="22" rx="5" fill="#84a98c" stroke="#2f3e46" stroke-width="1.8"/>
        <rect x="78" y="108" width="22" height="16" rx="4" fill="#ffd166" stroke="#b45309" stroke-width="1.4"/>
        <ellipse cx="115" cy="176" rx="54" ry="14" fill="#f28482" stroke="#9d4edd" stroke-width="1.5" opacity=".85"/>

        <!-- Soffbord med fjärrkontroll -->
        <rect x="86" y="156" width="58" height="8" rx="3" fill="#b08968" stroke="#7f5539" stroke-width="1.6"/>
        <line x1="94" y1="164" x2="94" y2="182" stroke="#7f5539" stroke-width="3"/>
        <line x1="136" y1="164" x2="136" y2="182" stroke="#7f5539" stroke-width="3"/>
        <rect x="105" y="150" width="20" height="6" rx="2" fill="#1e293b"/>
        <circle cx="109" cy="153" r="1.2" fill="#ef4444"/>
        <circle cx="114" cy="153" r="1.1" fill="#38bdf8"/>
        <circle cx="119" cy="153" r="1.1" fill="#ffd166"/>

        <!-- TV-bänk -->
        <rect x="184" y="122" width="116" height="30" rx="5" fill="#9c6644" stroke="#582f0e" stroke-width="2"/>
        <line x1="242" y1="122" x2="242" y2="152" stroke="#582f0e" stroke-width="1.8"/>

        <!-- TV-apparat -->
        <rect x="196" y="64" width="76" height="48" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="201" y="69" width="66" height="38" rx="3" fill="#38bdf8"/>
        <polygon points="228,81 228,95 241,88" fill="#fff" opacity=".9"/>
        <rect x="229" y="112" width="10" height="10" fill="#334155"/>
        <rect x="218" y="119" width="32" height="4" rx="2" fill="#334155"/>
        <circle cx="266" cy="109" r="1.8" fill="#22c55e"/>

        <!-- Högtalare -->
        <rect x="278" y="84" width="20" height="38" rx="4" fill="#334155" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="288" cy="95" r="4.5" fill="#64748b" stroke="#cbd5e1" stroke-width="1.2"/>
        <circle cx="288" cy="110" r="6" fill="#475569" stroke="#cbd5e1" stroke-width="1.4"/>

        <!-- Golvlampa som lyser -->
        <line x1="174" y1="152" x2="174" y2="72" stroke="#475569" stroke-width="3.2"/>
        <rect x="164" y="150" width="20" height="4" rx="2" fill="#334155"/>
        <polygon points="160,74 188,74 182,52 166,52" fill="#ffd166" stroke="#d97706" stroke-width="1.8"/>
        <polygon points="160,74 188,74 198,108 150,108" fill="#fef08a" opacity=".32"/>
      </svg>`;
  }

  function roomKitchenSvg() {
    return `
      <svg viewBox="0 0 320 205" width="306" height="196" role="img" aria-label="Kök med matbord, frukt och köksteknik" style="display:block;margin:0 auto">
        <rect x="0" y="0" width="320" height="150" fill="#f1faee"/>
        <rect x="0" y="150" width="320" height="55" fill="#e9c46a"/>
        <line x1="0" y1="150" x2="320" y2="150" stroke="#b08968" stroke-width="2"/>

        <!-- Kylskåp -->
        <rect x="16" y="34" width="54" height="118" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>
        <line x1="16" y1="78" x2="70" y2="78" stroke="#64748b" stroke-width="2"/>
        <line x1="61" y1="50" x2="61" y2="68" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
        <line x1="61" y1="88" x2="61" y2="114" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>

        <!-- Köksbänk & Spis -->
        <rect x="76" y="96" width="132" height="56" fill="#a8dadc" stroke="#457b9d" stroke-width="2"/>
        <rect x="74" y="92" width="136" height="7" rx="2" fill="#64748b"/>
        <rect x="84" y="99" width="50" height="53" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <rect x="91" y="112" width="36" height="28" rx="3" fill="#1e293b"/>
        <circle cx="93" cy="105" r="2.2" fill="#ef4444"/>
        <circle cx="103" cy="105" r="2.2" fill="#334155"/>
        <circle cx="113" cy="105" r="2.2" fill="#334155"/>
        <circle cx="123" cy="105" r="2.2" fill="#334155"/>
        <rect x="96" y="80" width="24" height="12" rx="2" fill="#475569"/>

        <!-- Brödrost -->
        <rect x="144" y="74" width="28" height="18" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
        <rect x="149" y="66" width="8" height="9" rx="2" fill="#d97706"/>
        <rect x="159" y="66" width="8" height="9" rx="2" fill="#d97706"/>

        <!-- Vattenkokare -->
        <path d="M 180 92 L 184 70 L 198 70 L 202 92 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>
        <path d="M 199 74 C 207 74 207 86 200 86" fill="none" stroke="#0369a1" stroke-width="2.4"/>

        <!-- Träbord och fruktskål (ej teknik) -->
        <rect x="224" y="122" width="82" height="8" rx="3" fill="#bc6c25" stroke="#603808" stroke-width="1.8"/>
        <line x1="234" y1="130" x2="234" y2="164" stroke="#603808" stroke-width="3.5"/>
        <line x1="296" y1="130" x2="296" y2="164" stroke="#603808" stroke-width="3.5"/>
        <path d="M 248 112 Q 265 126 282 112 Z" fill="#f4a261" stroke="#9c6644" stroke-width="1.6"/>
        <circle cx="258" cy="109" r="5.5" fill="#e63946"/>
        <circle cx="270" cy="108" r="5.5" fill="#52b788"/>
      </svg>`;
  }

  function roomBedroomSvg() {
    return `
      <svg viewBox="0 0 320 205" width="306" height="196" role="img" aria-label="Sovrum med säng, gosedjur och skrivbordsteknik" style="display:block;margin:0 auto">
        <rect x="0" y="0" width="320" height="150" fill="#ede9fe"/>
        <rect x="0" y="150" width="320" height="55" fill="#ddb892"/>
        <line x1="0" y1="150" x2="320" y2="150" stroke="#9c6644" stroke-width="2"/>

        <!-- Säng med kudde & nalle (ej teknik) -->
        <rect x="16" y="96" width="14" height="64" rx="4" fill="#7f5539"/>
        <rect x="28" y="122" width="114" height="24" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.8"/>
        <rect x="16" y="142" width="128" height="14" rx="3" fill="#7f5539"/>
        <rect x="32" y="112" width="26" height="12" rx="5" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <circle cx="76" cy="112" r="8" fill="#b08968" stroke="#6f4518" stroke-width="1.5"/>
        <circle cx="70" cy="105" r="3" fill="#b08968"/>
        <circle cx="82" cy="105" r="3" fill="#b08968"/>

        <!-- Skrivbord -->
        <rect x="166" y="114" width="138" height="9" rx="3" fill="#b08968" stroke="#7f5539" stroke-width="1.8"/>
        <line x1="176" y1="123" x2="176" y2="162" stroke="#7f5539" stroke-width="3.5"/>
        <line x1="294" y1="123" x2="294" y2="162" stroke="#7f5539" stroke-width="3.5"/>

        <!-- Bärbar dator -->
        <rect x="184" y="82" width="46" height="29" rx="3" fill="#334155" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="188" y="86" width="38" height="21" rx="2" fill="#7dd3fc"/>
        <rect x="178" y="110" width="58" height="4" rx="2" fill="#64748b"/>

        <!-- Hörlurar -->
        <path d="M 244 104 A 11 11 0 0 1 266 104" fill="none" stroke="#ef6f9a" stroke-width="3.5" stroke-linecap="round"/>
        <rect x="241" y="102" width="6" height="11" rx="3" fill="#be185d"/>
        <rect x="263" y="102" width="6" height="11" rx="3" fill="#be185d"/>

        <!-- Väckarklocka -->
        <circle cx="286" cy="103" r="10" fill="#ffd166" stroke="#b45309" stroke-width="2"/>
        <line x1="286" y1="103" x2="286" y2="97" stroke="#1e293b" stroke-width="1.8"/>
        <line x1="286" y1="103" x2="291" y2="103" stroke="#1e293b" stroke-width="1.8"/>
      </svg>`;
  }

  function roomBathroomSvg() {
    return `
      <svg viewBox="0 0 320 205" width="306" height="196" role="img" aria-label="Badrum med badkar, handduk och badrumsteknik" style="display:block;margin:0 auto">
        <rect x="0" y="0" width="320" height="150" fill="#e0f2fe"/>
        <rect x="0" y="150" width="320" height="55" fill="#94a3b8"/>
        <line x1="0" y1="150" x2="320" y2="150" stroke="#475569" stroke-width="2"/>

        <!-- Handduk & badkar med badanka (ej teknik) -->
        <circle cx="34" cy="48" r="3" fill="#475569"/>
        <rect x="22" y="52" width="24" height="42" rx="4" fill="#ff85ad" stroke="#be185d" stroke-width="1.6"/>
        <path d="M 64 114 H 176 L 168 152 H 72 Z" fill="#fff" stroke="#64748b" stroke-width="2.2"/>
        <ellipse cx="112" cy="108" rx="8" ry="6" fill="#facc15" stroke="#ca8a04" stroke-width="1.4"/>
        <circle cx="117" cy="102" r="5" fill="#facc15" stroke="#ca8a04" stroke-width="1.4"/>

        <!-- Tvättmaskin -->
        <rect x="194" y="76" width="58" height="76" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="2.2"/>
        <circle cx="223" cy="118" r="18" fill="#bae6fd" stroke="#475569" stroke-width="3"/>
        <circle cx="206" cy="86" r="2.5" fill="#22c55e"/>
        <rect x="226" y="83" width="18" height="6" rx="2" fill="#cbd5e1"/>

        <!-- Hylla med hårtork & eltandborste -->
        <rect x="258" y="96" width="52" height="6" rx="2" fill="#64748b"/>
        <rect x="262" y="74" width="22" height="11" rx="4" fill="#ef6f9a" stroke="#9d174d" stroke-width="1.6"/>
        <rect x="268" y="83" width="7" height="12" rx="2" fill="#be185d"/>
        <rect x="295" y="72" width="6" height="23" rx="3" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
        <rect x="295" y="66" width="6" height="6" rx="1.5" fill="#fff"/>
      </svg>`;
  }

  /* =========================================================
     2. PEDAGOGISKA DIAGRAM (MEKANIK, BROAR, ELKRETS)
     ========================================================= */
  function diagramSvg(kind) {
    const diagrams = {
      lever: `
        <svg viewBox="0 0 280 175" width="268" height="167" role="img" aria-label="Hävstång" style="display:block;margin:0 auto">
          <rect x="0" y="142" width="280" height="33" fill="#d4a373"/>
          <polygon points="140,104 118,142 162,142" fill="#2f8f83" stroke="#1e5e56" stroke-width="2"/>
          <line x1="42" y1="122" x2="238" y2="86" stroke="#b45309" stroke-width="8" stroke-linecap="round"/>
          <rect x="44" y="94" width="32" height="26" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <text x="60" y="111" text-anchor="middle" font-size="11" font-weight="600" fill="#fff">TUNG</text>
          <path d="M 224 52 V 78" stroke="#ef6f9a" stroke-width="4" stroke-linecap="round"/>
          <polygon points="224,83 218,74 230,74" fill="#ef6f9a"/>
          <text x="224" y="44" text-anchor="middle" font-size="12" font-weight="600" fill="#23403b">Tryck ner</text>
        </svg>`,
      inclined: `
        <svg viewBox="0 0 280 175" width="268" height="167" role="img" aria-label="Lutande planet" style="display:block;margin:0 auto">
          <rect x="0" y="144" width="280" height="31" fill="#d4a373"/>
          <polygon points="44,144 234,144 234,76" fill="#ffd166" stroke="#d97706" stroke-width="2.2"/>
          <g transform="rotate(-20 135 104)">
            <rect x="115" y="82" width="36" height="24" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
            <circle cx="122" cy="109" r="5" fill="#1e293b"/>
            <circle cx="144" cy="109" r="5" fill="#1e293b"/>
          </g>
          <path d="M 92 98 L 166 71" stroke="#ef6f9a" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="171,69 161,67 165,77" fill="#ef6f9a"/>
        </svg>`,
      truss: `
        <svg viewBox="0 0 280 175" width="268" height="167" role="img" aria-label="Fackverksbro med trianglar" style="display:block;margin:0 auto">
          <rect x="0" y="138" width="280" height="37" fill="#38bdf8" opacity=".45"/>
          <rect x="10" y="114" width="34" height="61" fill="#94a3b8"/>
          <rect x="236" y="114" width="34" height="61" fill="#94a3b8"/>
          <polyline points="40,114 90,62 140,114 190,62 240,114" fill="none" stroke="#ef4444" stroke-width="5" stroke-linejoin="round"/>
          <line x1="90" y1="62" x2="190" y2="62" stroke="#ef4444" stroke-width="5"/>
          <line x1="36" y1="114" x2="244" y2="114" stroke="#334155" stroke-width="7"/>
        </svg>`,
      circuit: `
        <svg viewBox="0 0 280 175" width="268" height="167" role="img" aria-label="Sluten elektrisk krets" style="display:block;margin:0 auto">
          <rect x="54" y="42" width="172" height="96" rx="14" fill="none" stroke="#ef4444" stroke-width="4"/>
          <rect x="38" y="68" width="32" height="44" rx="5" fill="#334155" stroke="#0f172a" stroke-width="2"/>
          <rect x="47" y="62" width="14" height="6" rx="2" fill="#ffd166"/>
          <text x="54" y="95" text-anchor="middle" font-size="14" font-weight="600" fill="#ffd166">+</text>
          <circle cx="226" cy="90" r="18" fill="#fef08a" stroke="#eab308" stroke-width="2.5"/>
          <rect x="219" y="106" width="14" height="10" rx="2" fill="#64748b"/>
          <text x="140" y="32" text-anchor="middle" font-size="13" font-weight="600" fill="#23403b">Sluten krets → Lampan lyser!</text>
        </svg>`
    };

    return `
      <div class="sketch" style="max-width:306px;background:#fff;border:3px solid var(--acc);padding:8px">
        ${diagrams[kind] || diagrams.lever}
      </div>`;
  }

  function roomBox(svgHtml) {
    return `
      <div class="sketch" style="max-width:316px;background:#fff;border:3px solid var(--acc);padding:6px">
        ${svgHtml}
      </div>`;
  }

  /* =========================================================
     3. FRÅGEBANK – TEKNIK (42 ÖVNINGAR ENLIGT LGR22)
     ========================================================= */
  const LIVING_GROUPS = [
    { label: 'TV', words: ['tv', 'tv-apparat', 'tvapparat', 'tvn', 'tv:n', 'tv-n', 'television', 'teve'] },
    { label: 'Högtalare', words: ['högtalare', 'högtalaren', 'högtalarna', 'musikspelare'] },
    { label: 'Lampa', words: ['lampa', 'lampan', 'golvlampa', 'golvlampan'] },
    { label: 'Fjärrkontroll', words: ['fjärrkontroll', 'fjärrkontrollen', 'fjärr'] }
  ];
  const KITCHEN_GROUPS = [
    { label: 'Kylskåp', words: ['kylskåp', 'kylskåpet', 'kyl', 'kylen', 'frys', 'frysen'] },
    { label: 'Spis', words: ['spis', 'spisen', 'spisplatta', 'ugn', 'ugnen'] },
    { label: 'Brödrost', words: ['brödrost', 'brödrosten'] },
    { label: 'Vattenkokare', words: ['vattenkokare', 'vattenkokaren'] }
  ];
  const BEDROOM_GROUPS = [
    { label: 'Dator', words: ['dator', 'datorn', 'bärbar dator', 'bärbardator', 'laptop', 'laptopen'] },
    { label: 'Hörlurar', words: ['hörlurar', 'hörlurarna', 'hörlur', 'lurar', 'headset'] },
    { label: 'Väckarklocka', words: ['väckarklocka', 'väckarklockan', 'klocka', 'klockan'] }
  ];
  const BATHROOM_GROUPS = [
    { label: 'Tvättmaskin', words: ['tvättmaskin', 'tvättmaskinen'] },
    { label: 'Hårtork', words: ['hårtork', 'hårtorken', 'hårfön', 'fön', 'fönen'] },
    { label: 'Eltandborste', words: ['eltandborste', 'eltandborsten', 'tandborste', 'tandborsten'] }
  ];

  const NON_TECH_WORDS = new Set([
    'soffa', 'soffan', 'matta', 'mattan', 'kudde', 'kudden', 'blomma', 'blomman', 'kruka', 'krukan',
    'fönster', 'fönstret', 'bord', 'bordet', 'träbord', 'träbordet', 'äpple', 'äpplen', 'frukt',
    'fruktskål', 'säng', 'sängen', 'täcke', 'täcket', 'nalle', 'nallen', 'gosedjur', 'badkar',
    'badkaret', 'handduk', 'handduken', 'badanka', 'badankan'
  ]);

  const TEKNIK_BANK = [
    /* === 1. HITTA TEKNIKEN I RUMMET (SKRIV- & BILDÖVNINGAR) === */
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i vardagsrummet! Soffan, mattan och blomman är inte teknik. Skriv minst två tekniska saker du ser (t.ex. tv, lampa):',
      a: 'TV, högtalare, lampa, fjärrkontroll',
      t: 1,
      groups: LIVING_GROUPS,
      minCount: 2,
      v: () => roomBox(roomLivingSvg()),
      how: {
        t: 'fact',
        tx: 'I vardagsrummet finns fyra tekniska prylar: TV, högtalare, golvlampa och fjärrkontroll. Soffan, mattan och blomman är möbler och växter.',
        tip: 'Skriv minst två av dem med kommatecken, mellanslag eller ”och” emellan!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i vardagsrummet! Skriv vad den stora skärmen på bänken heter:',
      a: 'TV',
      t: 1,
      accept: ['tv', 'tv-apparat', 'tvapparat', 'tvn', 'tv:n', 'tv-n', 'television', 'teve'],
      v: () => roomBox(roomLivingSvg()),
      how: {
        t: 'fact',
        tx: 'På TV-bänken står en TV (tv-apparat) som visar bild och ljud.',
        tip: 'Skriv ordet TV i rutan!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i vardagsrummet igen! Bredvid TV:n står en teknisk sak som spelar musik. Skriv vad den heter:',
      a: 'Högtalare',
      t: 1,
      accept: ['högtalare', 'högtalaren', 'högtalarna', 'musikspelare'],
      v: () => roomBox(roomLivingSvg()),
      how: {
        t: 'fact',
        tx: 'Bredvid TV:n står en högtalare som omvandlar elektriska signaler till ljudvågor.',
        tip: 'Skriv ordet högtalare i rutan!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Hitta en sak i vardagsrummet som lyser upp rummet med el! Skriv vad den heter:',
      a: 'Lampa',
      t: 1,
      accept: ['lampa', 'lampan', 'golvlampa', 'golvlampan'],
      v: () => roomBox(roomLivingSvg()),
      how: {
        t: 'fact',
        tx: 'Golvlampan bredvid soffan är teknik som omvandlar elektrisk energi till ljus.',
        tip: 'Skriv lampa eller golvlampa!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta på vardagsrummet! Vilka av sakerna i rummet är TEKNIK (och inte möbler eller växter)?',
      a: 'TV, högtalare, lampa & fjärrkontroll',
      o: [
        'TV, högtalare, lampa & fjärrkontroll',
        'Soffa, matta, kudde & blomma',
        'Fönster, golv, bord & blomkruka',
        'Blomma, soffkudde & matta'
      ],
      v: () => roomBox(roomLivingSvg()),
      how: {
        t: 'fact',
        tx: 'TV:n, högtalaren, golvlampan och fjärrkontrollen på bordet är tekniska prylar. Soffan, mattan och blomman är möbler och växter.',
        tip: 'Leta efter prylar med elektronik, knappar eller sladd!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i köket! Bordet och fruktskålen är inte teknik. Skriv minst två tekniska saker du ser på bilden (t.ex. spis, brödrost):',
      a: 'Kylskåp, spis, brödrost, vattenkokare',
      t: 1,
      groups: KITCHEN_GROUPS,
      minCount: 2,
      v: () => roomBox(roomKitchenSvg()),
      how: {
        t: 'fact',
        tx: 'I köket finns kylskåp, spis, brödrost och vattenkokare. Träbordet och äpplena i skålen är inte teknik.',
        tip: 'Skriv två av köksmaskinerna i rutan!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i köket! Skriv namnet på den röda apparaten på bänken som rostar bröd:',
      a: 'Brödrost',
      t: 1,
      accept: ['brödrost', 'brödrosten'],
      v: () => roomBox(roomKitchenSvg()),
      how: {
        t: 'fact',
        tx: 'På köksbänken står en brödrost. Den värmer brödet med glödande eltrådar inuti.',
        tip: 'Skriv brödrost!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i köket! Till vänster står ett högt skåp som håller maten kall med el. Skriv vad det heter:',
      a: 'Kylskåp',
      t: 1,
      accept: ['kylskåp', 'kylskåpet', 'kyl', 'kylen'],
      v: () => roomBox(roomKitchenSvg()),
      how: {
        t: 'fact',
        tx: 'Kylskåpet använder en kompressor och en termostat för att hålla rätt temperatur.',
        tip: 'Skriv kylskåp!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i köket! Vilka saker i köket är TEKNIK (och inte möbler eller frukt)?',
      a: 'Kylskåp, spis, brödrost & vattenkokare',
      o: [
        'Kylskåp, spis, brödrost & vattenkokare',
        'Äpplen, fruktskål & träbord',
        'Fruktskål, vägg & trägolv',
        'Äpplen & träbord'
      ],
      v: () => roomBox(roomKitchenSvg()),
      how: {
        t: 'fact',
        tx: 'Kylskåp, spis, brödrost och vattenkokare är köksteknik. Träbordet och frukten i skålen är det inte.',
        tip: 'Titta på allt som står längs köksbänken till vänster!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i sovrummet! Sängen, kudden och nallen är inte teknik. Skriv minst två tekniska saker på skrivbordet:',
      a: 'Dator, hörlurar, väckarklocka',
      t: 1,
      groups: BEDROOM_GROUPS,
      minCount: 2,
      v: () => roomBox(roomBedroomSvg()),
      how: {
        t: 'fact',
        tx: 'På skrivbordet ligger en bärbar dator, hörlurar och en väckarklocka.',
        tip: 'Skriv till exempel: dator, hörlurar!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i sovrummet! På skrivbordet står en teknisk sak med skärm och tangentbord. Skriv vad den heter:',
      a: 'Dator',
      t: 1,
      accept: ['dator', 'datorn', 'bärbar dator', 'bärbardator', 'laptop', 'laptopen'],
      v: () => roomBox(roomBedroomSvg()),
      how: {
        t: 'fact',
        tx: 'På skrivbordet står en bärbar dator. Bredvid den ligger hörlurar och en väckarklocka.',
        tip: 'Skriv dator!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i sovrummet! Vilka saker på bilden är TEKNIK (och inte sängkläder eller gosedjur)?',
      a: 'Dator, hörlurar & väckarklocka',
      o: [
        'Dator, hörlurar & väckarklocka',
        'Nalle, kudde & täcke',
        'Säng, kudde & gosedjur',
        'Kudde, sänggavel & nalle'
      ],
      v: () => roomBox(roomBedroomSvg()),
      how: {
        t: 'fact',
        tx: 'På skrivbordet finns tre tekniska prylar: dator, hörlurar och väckarklocka. Nallen och kudden är mjuka saker.',
        tip: 'Titta på skrivbordet till höger!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i badrummet! Handduken och badankan är inte teknik. Skriv minst två tekniska saker du ser i badrummet:',
      a: 'Tvättmaskin, hårtork, eltandborste',
      t: 1,
      groups: BATHROOM_GROUPS,
      minCount: 2,
      v: () => roomBox(roomBathroomSvg()),
      how: {
        t: 'fact',
        tx: 'I badrummet finns tvättmaskin, hårtork och eltandborste.',
        tip: 'Skriv till exempel: tvättmaskin, hårtork!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i badrummet! Skriv vad den stora maskinen med runt fönster heter:',
      a: 'Tvättmaskin',
      t: 1,
      accept: ['tvättmaskin', 'tvättmaskinen'],
      v: () => roomBox(roomBathroomSvg()),
      how: {
        t: 'fact',
        tx: 'Tvättmaskinen tvättar kläder med vatten, tvättmedel och en elmotor som snurrar trumman.',
        tip: 'Skriv tvättmaskin!'
      }
    },
    {
      cat: 'Hitta tekniken i rummet 🏠',
      q: 'Titta i badrummet! Vilka tre saker på bilden är TEKNIK?',
      a: 'Tvättmaskin, hårtork & eltandborste',
      o: [
        'Tvättmaskin, hårtork & eltandborste',
        'Handduk, badanka & badkar',
        'Badanka, handduk & väggkrok',
        'Handduk & badanka'
      ],
      v: () => roomBox(roomBathroomSvg()),
      how: {
        t: 'fact',
        tx: 'Tvättmaskinen, hårtorken och eltandborsten på hyllan är teknik. Handduken och badankan är det inte.',
        tip: 'Kolla både på golvet och på hyllan till höger!'
      }
    },

    /* === 2. TEKNIK I VARDAGEN (ÄVEN UTAN SLADD & BATTERI) === */
    {
      cat: 'Teknik i vardagen 🛠️',
      q: 'Vad räknas egentligen som TEKNIK?',
      a: 'Allt människor skapat för att lösa problem',
      o: [
        'Allt människor skapat för att lösa problem',
        'Bara saker som har sladd eller skärm',
        'Bara datorer och mobiltelefoner',
        'Bara saker som växer i naturen'
      ],
      how: {
        t: 'fact',
        tx: 'Teknik är allt som människan har uppfunnit och tillverkat för att underlätta vardagen – från en enkel sax eller cykel till en rymdraket!',
        tip: 'En osthyvel och en trappa är också teknik!'
      }
    },
    {
      cat: 'Teknik i vardagen 🛠️',
      q: 'Vilken av dessa saker är TEKNIK fast den varken har sladd eller batteri?',
      a: 'En sax',
      o: ['En sax', 'En sten', 'Ett äpple', 'En maskros'],
      how: {
        t: 'fact',
        tx: 'En sax är ett smart tekniskt verktyg (två hävstänger och två kilar som möts) skapat av människor.',
        tip: 'Sten, äpple och maskros kommer direkt från naturen.'
      }
    },
    {
      cat: 'Teknik i vardagen 🛠️',
      q: 'Vilket av följande är INTE teknik?',
      a: 'En gran i skogen',
      o: ['En gran i skogen', 'En cykel', 'En osthyvel', 'Ett blixtlås'],
      how: {
        t: 'fact',
        tx: 'Granen växer naturligt i skogen. Cykeln, osthyveln och blixtlåset är skapade av människor.',
        tip: 'Fråga dig själv: Har en människa uppfunnit och byggt den?'
      }
    },
    {
      cat: 'Teknik i vardagen 🛠️',
      q: 'Vilken teknik använder vi för att knäppa ihop en jacka snabbt?',
      a: 'Blixtlås / Dragkedja',
      o: ['Blixtlås / Dragkedja', 'Hävstång', 'Skiftnyckel', 'Kompass'],
      how: {
        t: 'fact',
        tx: 'Blixtlåset (dragkedjan) använder en liten kil inuti löparen som hakar ihop tänderna.',
        tip: 'Svensk-amerikanen Gideon Sundbäck utvecklade det moderna blixtlåset!'
      }
    },
    {
      cat: 'Teknik i vardagen 🛠️',
      q: 'Vilken del på en cykel gör att du kan stanna säkert?',
      a: 'Bromsen',
      o: ['Bromsen', 'Ringklockan', 'Pakethållaren', 'Stänkskärmen'],
      how: {
        t: 'fact',
        tx: 'Bromsen skapar friktion mot hjulet eller bromsskivan så att rörelseenergin bromsas upp.',
        tip: 'Kolla alltid att bromsarna tar innan du cyklar!'
      }
    },
    {
      cat: 'Teknik i vardagen 🛠️',
      q: 'Varför har en kastrull ofta handtag i plast eller trä fast grytan är av metall?',
      a: 'Plast och trä leder inte värme lika lätt',
      o: [
        'Plast och trä leder inte värme lika lätt',
        'Metall kan inte smälta',
        'Plast är tyngre än metall',
        'För att kastrullen ska flyta'
      ],
      how: {
        t: 'fact',
        tx: 'Metall leder värme bra så maten blir varm, medan plast och trä isolerar så att vi inte bränner händerna.',
        tip: 'Olika material har olika egenskaper!'
      }
    },
    {
      cat: 'Teknik i vardagen 🛠️',
      q: 'Var ska trasig elektronik och gamla batterier lämnas?',
      a: 'I el-återvinningen / batteriholken',
      o: [
        'I el-återvinningen / batteriholken',
        'I vanliga hushållssoporna',
        'I pappersinsamlingen',
        'I komposten'
      ],
      how: {
        t: 'fact',
        tx: 'Elektronik och batterier innehåller metaller som kan återanvändas och ämnen som inte får hamna i naturen.',
        tip: 'El-avfall sorteras alltid för sig!'
      }
    },

    /* === 3. DE FEM ENKLA MASKINERNA (LGR22 MEKANIK) === */
    {
      cat: 'Enkla maskiner ⚙️',
      q: 'Vilken enkel maskin visas på bilden och används i en gungbräda?',
      a: 'Hävstången',
      o: ['Hävstången', 'Skruven', 'Kilen', 'Kugghjulet'],
      v: () => diagramSvg('lever'),
      how: {
        t: 'fact',
        tx: 'Hävstången har en stödpunkt i mitten eller vid ena änden som gör det lättare att lyfta tunga saker.',
        tip: 'Gungbräda, kofot och skottkärra är exempel på hävstänger!'
      }
    },
    {
      cat: 'Enkla maskiner ⚙️',
      q: 'Vilken enkel maskin visas på bilden (en ramp eller rutschkana)?',
      a: 'Lutande planet',
      o: ['Lutande planet', 'Hävstången', 'Skruven', 'Hjulet'],
      v: () => diagramSvg('inclined'),
      how: {
        t: 'fact',
        tx: 'Lutande planet gör sträckan längre men kräver mindre kraft än att lyfta rakt upp.',
        tip: 'Rullstolsramper och slingriga bergsvägar är lutande plan!'
      }
    },
    {
      cat: 'Enkla maskiner ⚙️',
      q: 'Vilken enkel maskin sitter på en cykel, en bil och en skottkärra?',
      a: 'Hjulet (och axeln)',
      o: ['Hjulet (och axeln)', 'Kilen', 'Skruven', 'Lutande planet'],
      how: {
        t: 'fact',
        tx: 'Hjulet rullar i stället för att släpa mot marken, vilket minskar friktionen enormt.',
        tip: 'Hjulet är en av världens viktigaste uppfinningar!'
      }
    },
    {
      cat: 'Enkla maskiner ⚙️',
      q: 'Vilken enkel maskin är vass i ena änden och används i en yxa eller kniv?',
      a: 'Kilen',
      o: ['Kilen', 'Hjulet', 'Hävstången', 'Fjädern'],
      how: {
        t: 'fact',
        tx: 'Kilen pressar isär material när man trycker eller slår på den.',
        tip: 'Kniv, yxa, spik och blixtlås använder kilens form!'
      }
    },
    {
      cat: 'Enkla maskiner ⚙️',
      q: 'Vilken enkel maskin är egentligen ett lutande plan som lindats runt en pinne?',
      a: 'Skruven',
      o: ['Skruven', 'Kilen', 'Hjulet', 'Hävstången'],
      how: {
        t: 'fact',
        tx: 'Gängorna på en skruv (eller ett burklock) är ett spiralformat lutande plan som drar ihop två delar.',
        tip: 'Titta nära på en skruv eller ett syltburkslock så ser du spiralen!'
      }
    },
    {
      cat: 'Enkla maskiner ⚙️',
      q: 'Vad kallas hjul med små tänder som hakar i varandra i en klocka eller cykel?',
      a: 'Kugghjul',
      o: ['Kugghjul', 'Stödhjul', 'Rattar', 'Skruvar'],
      how: {
        t: 'fact',
        tx: 'Kugghjul överför kraft och kan ändra hastighet eller riktning när de snurrar mot varandra.',
        tip: 'Två kugghjul som sitter ihop snurrar alltid åt motsatt håll!'
      }
    },

    /* === 4. KONSTRUKTIONER, BROAR & HÅLLFASTHET === */
    {
      cat: 'Broar & Konstruktioner 🌉',
      q: 'Vilken geometrisk form används i bron på bilden för att göra den extra stark?',
      a: 'Triangeln',
      o: ['Triangeln', 'Cirkeln', 'Kvadraten', 'Ovalen'],
      v: () => diagramSvg('truss'),
      how: {
        t: 'fact',
        tx: 'Triangeln kan inte tryckas ihop snett utan att sidorna ändrar längd. Därför byggs broar, kranar och Eiffeltornet av trianglar (fackverk)!',
        tip: 'Triangeln är den stabilaste formen i konstruktionsteknik!'
      }
    },
    {
      cat: 'Broar & Konstruktioner 🌉',
      q: 'Vad kallas en bro som vilar på en stark båge under körbanan?',
      a: 'Bågbro',
      o: ['Bågbro', 'Hängbro', 'Balkbro', 'Flotte'],
      how: {
        t: 'fact',
        tx: 'I en bågbro leds tyngden ut åt sidorna längs bågen ner i marken på båda sidor.',
        tip: 'Redan romarna byggde stenbroar som bågbroar!'
      }
    },
    {
      cat: 'Broar & Konstruktioner 🌉',
      q: 'Vad kallas en lång bro där körbanan hänger i tjocka stålkablar från höga torn?',
      a: 'Hängbro',
      o: ['Hängbro', 'Balkbro', 'Bågbro', 'Stenbro'],
      how: {
        t: 'fact',
        tx: 'Hängbroar (som Öresundsbrons högbro eller Höga kusten-bron) kan spänna över mycket breda vatten.',
        tip: 'De höga tornen kallas pyloner!'
      }
    },
    {
      cat: 'Broar & Konstruktioner 🌉',
      q: 'Varför lägger man ofta en planka på högkant i stället för platt när man bygger en bro?',
      a: 'Den böjer sig mycket mindre då',
      o: [
        'Den böjer sig mycket mindre då',
        'Den väger mindre då',
        'Den blir halare då',
        'Den blir kortare då'
      ],
      how: {
        t: 'fact',
        tx: 'När en balk står på högkant blir den mycket styvare och tål tung last utan att svikta.',
        tip: 'Prova med en linjal – den är lätt att böja platt men jättestark på högkant!'
      }
    },

    /* === 5. ELEKTRICITET, STYRNING & SENSORER === */
    {
      cat: 'El & Styrning 💡',
      q: 'Vad krävs för att glödlampan på bilden ska lysa?',
      a: 'En sluten krets utan avbrott',
      o: [
        'En sluten krets utan avbrott',
        'Att en sladd är avklippt',
        'Bara en glödlampa utan batteri',
        'Att lampan ligger i vatten'
      ],
      v: () => diagramSvg('circuit'),
      how: {
        t: 'fact',
        tx: 'Elektrisk ström måste kunna gå hela vägen runt från batteriet, genom lampan och tillbaka – det kallas en sluten krets.',
        tip: 'När du trycker på en strömbrytare sluter eller bryter du kretsen!'
      }
    },
    {
      cat: 'El & Styrning 💡',
      q: 'Vad gör en strömbrytare (lampknapp) på väggen?',
      a: 'Öppnar eller sluter den elektriska kretsen',
      o: [
        'Öppnar eller sluter den elektriska kretsen',
        'Tillverkar nya batterier',
        'Kyler ner sladdarna med vatten',
        'Byter färg på väggen'
      ],
      how: {
        t: 'fact',
        tx: 'När strömbrytaren är på sitter metalldelarna ihop (sluten krets). När du släcker bryts kontakten.',
        tip: 'Samma sak händer när du trycker på en ficklampa!'
      }
    },
    {
      cat: 'El & Styrning 💡',
      q: 'Hur vet en utelampa att den ska tändas automatiskt när någon går förbi?',
      a: 'Den har en rörelsesensor',
      o: [
        'Den har en rörelsesensor',
        'Den har en termometer',
        'Den lyssnar på musik',
        'Den har ett förstoringsglas'
      ],
      how: {
        t: 'fact',
        tx: 'En rörelsesensor känner av förändringar framför lampan och skickar en signal som tänder ljuset.',
        tip: 'Automatiska dörrar i affären använder också rörelsesensorer!'
      }
    },
    {
      cat: 'El & Styrning 💡',
      q: 'Vad kallas delen i ett kylskåp eller element som känner av temperaturen och styr värmen/kylan?',
      a: 'Termostat',
      o: ['Termostat', 'Högtalare', 'Kugghjul', 'Kompass'],
      how: {
        t: 'fact',
        tx: 'Termostaten mäter temperaturen och slår på eller av kylningen/värmen så att den håller sig lagom.',
        tip: 'Ordet termo betyder värme!'
      }
    },
    {
      cat: 'El & Styrning 💡',
      q: 'Vilket material leder elektrisk ström bäst i sladdar?',
      a: 'Metall (t.ex. koppar)',
      o: ['Metall (t.ex. koppar)', 'Plast', 'Trä', 'Gummi'],
      how: {
        t: 'fact',
        tx: 'Koppar är en metall som leder ström väldigt bra. Runt kopparn sitter plast som isolerar så att vi inte får stötar.',
        tip: 'Därför är alla elsladdar klädda med plast eller gummi utanpå!'
      }
    },

    /* === 6. TEKNIKHISTORIA & SVENSKA UPPFINNINGAR === */
    {
      cat: 'Uppfinningar & Historia 🚀',
      q: 'Vilken svensk uppfinning används för att skruva åt muttrar i olika storlekar?',
      a: 'Skiftnyckeln',
      o: ['Skiftnyckeln', 'Osthylven', 'Kompassen', 'Tandborsten'],
      how: {
        t: 'fact',
        tx: 'Johan Petter Johansson uppfann den ställbara skiftnyckeln i Enköping år 1892.',
        tip: 'Innan skiftnyckeln behövde man bära med sig massor av olika fasta nycklar!'
      }
    },
    {
      cat: 'Uppfinningar & Historia 🚀',
      q: 'Vilken viktig säkerhetsuppfinning i bilar utvecklades i Sverige av Nils Bohlin 1959?',
      a: 'Trepunktsbältet',
      o: ['Trepunktsbältet', 'Bilradion', 'Vindrutetorkaren', 'Bilhornet'],
      how: {
        t: 'fact',
        tx: 'Trepunktsbältet håller fast både överkroppen och höften och har räddat över en miljon liv.',
        tip: 'Ta alltid på bilbältet innan bilen rullar!'
      }
    },
    {
      cat: 'Uppfinningar & Historia 🚀',
      q: 'Vad använde man ofta för att tvätta kläder innan tvättmaskinen uppfanns?',
      a: 'Tvättbräda och handkraft',
      o: [
        'Tvättbräda och handkraft',
        'Mikrovågsugn',
        'Dammsugare',
        'Brödrost'
      ],
      how: {
        t: 'fact',
        tx: 'Förr gnuggade man kläderna mot en räfflad tvättbräda i trä eller plåt – ett tungt jobb som tvättmaskinen nu sköter.',
        tip: 'Teknikutveckling sparar mycket tid och tungt arbete!'
      }
    },
    {
      cat: 'Uppfinningar & Historia 🚀',
      q: 'Hur lyste man upp hus på kvällen innan elektriciteten kom till hemmen?',
      a: 'Stearinljus, fotogenlampor och eldstad',
      o: [
        'Stearinljus, fotogenlampor och eldstad',
        'LED-lampor och ficklampor',
        'Datorskärmar',
        'Gatlampor med el'
      ],
      how: {
        t: 'fact',
        tx: 'Före glödlampan användes eldstäder, talg- och stearinljus samt olje- och fotogenlampor.',
        tip: 'Med elektriciteten blev ljuset både starkare och säkrare!'
      }
    },
    {
      cat: 'Uppfinningar & Historia 🚀',
      q: 'Vad använde man förr för att skicka snabba meddelanden långt bort innan telefonen fanns?',
      a: 'Telegraf (med morsekod) och brev',
      o: [
        'Telegraf (med morsekod) och brev',
        'SMS och chatt',
        'Videosamtal',
        'E-post'
      ],
      how: {
        t: 'fact',
        tx: 'Telegrafen skickade korta och långa elektriska signaler (morsekod) genom ledningar mellan städer.',
        tip: 'SOS i morsekod är tre korta, tre långa och tre korta signaler!'
      }
    }
  ];

  /* =========================================================
     4. SVENSK LJUDENLIG & MJUK STAVNINGSKOLL (T.EX. TVETMASJIN)
     ========================================================= */
  function cleanWord(s) {
    return String(s || '')
      .trim()
      .toLowerCase()
      .replace(/^[\s.,;:!?()[\]"'–-]+|[\s.,;:!?()[\]"'–-]+$/g, '')
      .replace(/^(en|ett|den|det)\s+/i, '')
      .trim();
  }

  function phoneticSv(s) {
    return cleanWord(s)
      .replace(/[\s-]+/g, '')
      .replace(/ä/g, 'e')
      .replace(/å/g, 'o')
      .replace(/ck/g, 'k')
      .replace(/sk(?=[eiyäö])/g, 'S')
      .replace(/sj|skj|stj|sch|sh/g, 'S')
      .replace(/k(?=[eiyäö])/g, 'C')
      .replace(/tj|kj|ch/g, 'C')
      .replace(/([bcdfghjklmnpqrstvwxz])\1+/g, '$1');
  }

  function editDistance(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      let prev = dp[0];
      dp[0] = i;
      for (let j = 1; j <= n; j++) {
        const tmp = dp[j];
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
        prev = tmp;
      }
    }
    return dp[n];
  }

  /* Returnerar { ok: boolean, exact: boolean } */
  function matchCandidate(rawToken, targetWords) {
    const cleaned = cleanWord(rawToken);
    if (!cleaned) return { ok: false, exact: false };
    const compact = cleaned.replace(/[\s-]+/g, '');

    for (let i = 0; i < targetWords.length; i++) {
      const w = cleanWord(targetWords[i]);
      if (cleaned === w || compact === w.replace(/[\s-]+/g, '')) {
        return { ok: true, exact: true };
      }
    }

    /* Korta ord (2–3 bokstäver som "tv", "kyl", "ugn") kräver exakt träff */
    if (compact.length < 4) return { ok: false, exact: false };

    const pIn = phoneticSv(cleaned);
    for (let i = 0; i < targetWords.length; i++) {
      const w = cleanWord(targetWords[i]);
      const wCompact = w.replace(/[\s-]+/g, '');
      if (wCompact.length < 4) continue;
      const pTarget = phoneticSv(w);
      if (pIn === pTarget) {
        return { ok: true, exact: false };
      }
      const maxDist = wCompact.length >= 8 ? 2 : 1;
      if (Math.abs(pIn.length - pTarget.length) <= maxDist && editDistance(pIn, pTarget) <= maxDist) {
        return { ok: true, exact: false };
      }
    }
    return { ok: false, exact: false };
  }

  function extractTokens(raw) {
    const primary = String(raw || '')
      .split(/[,;./\\+&|\n]+|\boch\b|\bsamt\b/i)
      .map(s => cleanWord(s))
      .filter(Boolean);

    const expanded = [];
    primary.forEach(chunk => {
      expanded.push(chunk);
      const parts = chunk.split(/\s+/).filter(Boolean);
      if (parts.length > 1) {
        parts.forEach(p => expanded.push(cleanWord(p)));
        for (let i = 0; i < parts.length - 1; i++) {
          expanded.push(cleanWord(parts[i] + ' ' + parts[i + 1]));
        }
      }
    });
    return expanded;
  }

  function applySmartAnswerMatch() {
    if (!activeTeknikItem) return;
    if (typeof view !== 'undefined' && view !== 'quiz') return;
    const inp = document.querySelector('#app input');
    if (!inp) return;
    const raw = String(inp.value || '').trim();
    if (!raw) return;

    /* 1. Flera tekniska saker i samma rum (t.ex. "tv, högtalare." eller "tvetmasjin och hårtork") */
    if (Array.isArray(activeTeknikItem.groups)) {
      const tokens = extractTokens(raw);
      const matchedGroups = new Map();
      const nonTechFound = [];

      tokens.forEach(tok => {
        if (NON_TECH_WORDS.has(tok) && !nonTechFound.includes(tok)) {
          nonTechFound.push(tok);
        }
        activeTeknikItem.groups.forEach((grp, gIdx) => {
          const res = matchCandidate(tok, grp.words);
          if (res.ok) {
            const prev = matchedGroups.get(gIdx);
            if (!prev || (!prev.exact && res.exact)) {
              matchedGroups.set(gIdx, {
                typed: tok,
                label: grp.label,
                exact: res.exact
              });
            }
          }
        });
      });

      const minNeeded = activeTeknikItem.minCount || 2;
      if (matchedGroups.size >= minNeeded) {
        const spellingFixes = [];
        matchedGroups.forEach(info => {
          if (!info.exact) {
            spellingFixes.push({ typed: info.typed, correct: info.label });
          }
        });
        pendingFeedbackTip = spellingFixes.length
          ? { type: 'spelling', q: activeTeknikItem.q, fixes: spellingFixes }
          : null;
        inp.value = activeTeknikItem.a;
        return;
      }

      if (matchedGroups.size === 1) {
        const foundOne = Array.from(matchedGroups.values())[0];
        pendingFeedbackTip = {
          type: 'hint',
          q: activeTeknikItem.q,
          text: `Bra början – du hittade <b>${foundOne.label}</b>! Skriv minst en teknisk sak till från rummet.`
        };
        return;
      }

      if (nonTechFound.length) {
        pendingFeedbackTip = {
          type: 'hint',
          q: activeTeknikItem.q,
          text: `”<b>${nonTechFound[0]}</b>” är en vanlig sak/växt i rummet, inte teknik. Leta efter prylar med el, skärm eller knappar!`
        };
        return;
      }
    }

    /* 2. Enskilt tekniskt ord med ljudenlig & mjuk stavningskoll */
    if (Array.isArray(activeTeknikItem.accept)) {
      const res = matchCandidate(raw, activeTeknikItem.accept);
      if (res.ok) {
        const cleaned = cleanWord(raw);
        pendingFeedbackTip = !res.exact
          ? {
              type: 'spelling',
              q: activeTeknikItem.q,
              fixes: [{ typed: cleaned, correct: activeTeknikItem.a }]
            }
          : null;
        inp.value = activeTeknikItem.a;
      } else if (NON_TECH_WORDS.has(cleanWord(raw))) {
        pendingFeedbackTip = {
          type: 'hint',
          q: activeTeknikItem.q,
          text: `”<b>${cleanWord(raw)}</b>” är inte teknik – titta på de tekniska prylarna i rummet!`
        };
      }
    }
  }

  function syncTeknikFeedbackBanner() {
    const old = document.getElementById('teknik-spelling-tip');
    if (typeof view !== 'undefined' && view !== 'quiz') {
      if (old) old.remove();
      return;
    }
    const card = document.querySelector('#app .card');
    if (!card || !pendingFeedbackTip) {
      if (old) old.remove();
      return;
    }
    if (!card.textContent.includes(pendingFeedbackTip.q.slice(0, 24))) {
      if (old) old.remove();
      return;
    }

    let box = old;
    if (!box) {
      box = document.createElement('div');
      box.id = 'teknik-spelling-tip';
      card.appendChild(box);
    }

    if (pendingFeedbackTip.type === 'spelling') {
      const parts = pendingFeedbackTip.fixes
        .map(f => `<i>”${f.typed}”</i> stavas <b>${f.correct}</b>`)
        .join(' • ');
      box.style.cssText = 'margin-top:10px;padding:10px 12px;border-radius:14px;background:rgba(255,209,102,.28);border:2px solid #f59e0b;font-size:15px;line-height:1.4';
      box.innerHTML = `✏️ <b>Rätt tänkt!</b> Tips på stavning till nästa gång: ${parts}.`;
    } else {
      box.style.cssText = 'margin-top:10px;padding:10px 12px;border-radius:14px;background:rgba(56,189,248,.18);border:2px solid #0284c7;font-size:15px;line-height:1.4';
      box.innerHTML = `💡 ${pendingFeedbackTip.text}`;
    }
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      applySmartAnswerMatch();
      setTimeout(syncTeknikFeedbackBanner, 40);
    }
  }, true);

  document.addEventListener('submit', () => {
    applySmartAnswerMatch();
    setTimeout(syncTeknikFeedbackBanner, 40);
  }, true);

  document.addEventListener('click', e => {
    const btn = e.target && e.target.closest && e.target.closest('#app button');
    if (!btn) return;
    if (!/tillbaka|läs upp|visa hur/i.test(btn.textContent || '')) {
      applySmartAnswerMatch();
      setTimeout(syncTeknikFeedbackBanner, 40);
    }
  }, true);

  const _tOrigRender = window.render;
  if (typeof _tOrigRender === 'function') {
    window.render = function () {
      _tOrigRender();
      syncTeknikFeedbackBanner();
    };
  }
  setInterval(syncTeknikFeedbackBanner, 350);

  /* =========================================================
     5. GENERATOR & REGISTRERING UNDER "UPPTÄCK VÄRLDEN"
     ========================================================= */
  function genTeknik() {
    let idx = Math.floor(Math.random() * TEKNIK_BANK.length);
    for (let tries = 0; tries < 18; tries++) {
      if (!recentPool.includes(idx)) break;
      idx = Math.floor(Math.random() * TEKNIK_BANK.length);
    }
    recentPool.push(idx);
    if (recentPool.length > 18) recentPool.shift();

    const item = TEKNIK_BANK[idx];
    activeTeknikItem = item;
    pendingFeedbackTip = null;
    const shufFn = typeof shuf === 'function' ? shuf : (a => a.slice().sort(() => Math.random() - 0.5));

    const out = {
      badge: '⚙️ ' + (item.cat || 'Teknik'),
      q: item.q,
      a: item.a,
      how: item.how
    };
    if (item.v) out.v = item.v();
    if (item.t) out.t = 1;
    else if (Array.isArray(item.o)) out.o = shufFn([...item.o]);
    return out;
  }

  if (typeof GEN !== 'undefined') {
    GEN['teknik'] = genTeknik;

    /* Flytta bort rena teknikfrågor från NO så de bara ligger under Teknik */
    if (typeof GEN['no'] === 'function') {
      const _origNo = GEN['no'];
      const techInNoRe = /teknik|hävstång|lutande plan|kugghjul|uppfinning|fackverk|bågbro|hängbro|balkbro|strömbrytare|elektrisk krets|maskin|verktyg|skiftnyckel|blixtlås|broar|konstruktion/i;
      GEN['no'] = function () {
        let q = _origNo();
        for (let i = 0; i < 15; i++) {
          const txt = ((q && q.q) || '') + ' ' + ((q && q.a) || '');
          if (!techInNoRe.test(txt)) break;
          q = _origNo();
        }
        return q;
      };
    }
  }

  if (typeof SUBJ !== 'undefined' && !SUBJ.some(x => x[0] === 'teknik')) {
    SUBJ.push(['teknik', '⚙️ Teknik']);
  }

  if (typeof CATS !== 'undefined') {
    const worldCat = CATS.find(c =>
      /upptäck världen/i.test(c.t || '') ||
      c.id === 'world' ||
      c.id === 'discover' ||
      (Array.isArray(c.keys) && c.keys.includes('no'))
    );
    if (worldCat) {
      if (!worldCat.keys.includes('teknik')) worldCat.keys.push('teknik');
      if (worldCat.desc && !/teknik/i.test(worldCat.desc)) {
        worldCat.desc = worldCat.desc.replace(/\.$/, '') + ' samt teknik i vardagen';
      }
    }
  }
})();