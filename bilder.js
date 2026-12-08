/* === GEMENSAM BILDMOTOR FÖR CAPYBARASKOLAN === */
(function(){
  // 1. Lägg till filnamn (utan .webp) här när du laddat upp egna bilder i mappen bilder/
  // Exempel: ['drake', 'rav'] -> laddar bilder/drake.webp och bilder/rav.webp
  const CUSTOM_IMG = [
    // 'drake',
  ];

  let ART_UID = 0;

  // 2. Uppgraderade SVG-illustrationer i Capybara-stil (med toningar, konturer & skuggor)
  const ART_SVG = {
    sol: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#bae6fd'/><stop offset='100%' stop-color='#e0f2fe'/></linearGradient>
      <radialGradient id='g2' cx='40%' cy='35%' r='65%'><stop offset='0%' stop-color='#fef08a'/><stop offset='60%' stop-color='#facc15'/><stop offset='100%' stop-color='#f59e0b'/></radialGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <circle cx='100' cy='46' r='31' fill='#fde047' opacity='.35'/>
      ${[0,30,60,90,120,150,180,210,240,270,300,330].map(d=>{const r=d*Math.PI/180;return `<line x1='${(100+25*Math.cos(r)).toFixed(1)}' y1='${(46+25*Math.sin(r)).toFixed(1)}' x2='${(100+36*Math.cos(r)).toFixed(1)}' y2='${(46+36*Math.sin(r)).toFixed(1)}' stroke='#f59e0b' stroke-width='3.5' stroke-linecap='round'/>`;}).join('')}
      <circle cx='100' cy='46' r='20' fill='url(#g2)' stroke='#d97706' stroke-width='2'/>
      <circle cx='93' cy='43' r='2.5' fill='#451a03'/><circle cx='107' cy='43' r='2.5' fill='#451a03'/>
      <ellipse cx='89' cy='48' rx='3.2' ry='2' fill='#fb7185' opacity='.65'/><ellipse cx='111' cy='48' rx='3.2' ry='2' fill='#fb7185' opacity='.65'/>
      <path d='M94 50 Q100 56 106 50' stroke='#451a03' stroke-width='2.2' fill='none' stroke-linecap='round'/>
    </svg>`,

    mane: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#0f172a'/><stop offset='100%' stop-color='#1e3a5f'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#fef08a'/><stop offset='100%' stop-color='#eab308'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <circle cx='100' cy='46' r='32' fill='#fef08a' opacity='.12'/>
      <path d='M108 20 A26 26 0 1 0 124 64 A21 21 0 1 1 108 20 Z' fill='url(#g2)' stroke='#ca8a04' stroke-width='1.8' stroke-linejoin='round'/>
      <circle cx='88' cy='42' r='2.5' fill='#ca8a04' opacity='.45'/><circle cx='93' cy='58' r='3.5' fill='#ca8a04' opacity='.35'/>
      <path d='M52 24 L54 29 L59 31 L54 33 L52 38 L50 33 L45 31 L50 29 Z' fill='#fef08a'/>
      <path d='M148 26 L149.5 30 L153.5 31.5 L149.5 33 L148 37 L146.5 33 L142.5 31.5 L146.5 30 Z' fill='#fff'/>
      <circle cx='62' cy='66' r='2' fill='#fff' opacity='.8'/><circle cx='144' cy='64' r='2.2' fill='#fef08a'/>
    </svg>`,

    rav: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#dcfce7'/><stop offset='100%' stop-color='#bbf7d0'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#fb923c'/><stop offset='100%' stop-color='#c2410c'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <ellipse cx='100' cy='82' rx='46' ry='5' fill='rgba(20,83,45,.15)'/>
      <path d='M118 68 Q154 74 156 50 Q156 38 142 44 Q132 50 116 58 Z' fill='url(#g2)' stroke='#7c2d12' stroke-width='1.8' stroke-linejoin='round'/>
      <path d='M144 43 Q156 39 156 50 Q148 52 142 48 Z' fill='#fff'/>
      <ellipse cx='96' cy='64' rx='22' ry='16' fill='url(#g2)' stroke='#7c2d12' stroke-width='1.8'/>
      <path d='M84 56 Q96 74 108 56 Z' fill='#fff7ed'/>
      <polygon points='72,38 74,14 91,30' fill='url(#g2)' stroke='#7c2d12' stroke-width='1.8' stroke-linejoin='round'/>
      <polygon points='120,38 118,14 101,30' fill='url(#g2)' stroke='#7c2d12' stroke-width='1.8' stroke-linejoin='round'/>
      <polygon points='76,34 77,20 87,30' fill='#fed7aa'/><polygon points='116,34 115,20 105,30' fill='#fed7aa'/>
      <path d='M68 42 Q68 24 96 24 Q124 24 124 42 Q124 58 96 64 Q68 58 68 42 Z' fill='url(#g2)' stroke='#7c2d12' stroke-width='1.8'/>
      <path d='M69 44 Q84 44 96 63 Q76 58 69 44 Z' fill='#fff'/><path d='M123 44 Q108 44 96 63 Q116 58 123 44 Z' fill='#fff'/>
      <circle cx='85' cy='41' r='3.5' fill='#1e293b'/><circle cx='86.2' cy='39.8' r='1.3' fill='#fff'/>
      <circle cx='107' cy='41' r='3.5' fill='#1e293b'/><circle cx='108.2' cy='39.8' r='1.3' fill='#fff'/>
      <ellipse cx='78' cy='48' rx='4' ry='2.5' fill='#fb7185' opacity='.65'/><ellipse cx='114' cy='48' rx='4' ry='2.5' fill='#fb7185' opacity='.65'/>
      <ellipse cx='96' cy='61' rx='4.2' ry='3' fill='#1e293b'/>
    </svg>`,

    fisk: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#bae6fd'/><stop offset='100%' stop-color='#7dd3fc'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#fde047'/><stop offset='50%' stop-color='#fb923c'/><stop offset='100%' stop-color='#ea580c'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <path d='M130 46 Q158 22 164 30 Q154 46 164 62 Q158 70 130 46 Z' fill='#fb923c' stroke='#9a3412' stroke-width='1.8' stroke-linejoin='round'/>
      <path d='M88 26 Q102 12 114 27 Z' fill='#facc15' stroke='#9a3412' stroke-width='1.6' stroke-linejoin='round'/>
      <ellipse cx='96' cy='46' rx='38' ry='21' fill='url(#g2)' stroke='#9a3412' stroke-width='2'/>
      <path d='M92 31 Q104 46 92 61' stroke='#fff7ed' stroke-width='3' fill='none' stroke-linecap='round' opacity='.85'/>
      <path d='M104 34 Q113 46 104 58' stroke='#fff7ed' stroke-width='2.5' fill='none' stroke-linecap='round' opacity='.7'/>
      <path d='M96 48 L110 43 L108 55 Z' fill='#fde047' stroke='#9a3412' stroke-width='1.4' stroke-linejoin='round'/>
      <circle cx='74' cy='41' r='4.5' fill='#1e293b'/><circle cx='75.6' cy='39.4' r='1.7' fill='#fff'/>
      <ellipse cx='70' cy='49' rx='4' ry='2.5' fill='#fb7185' opacity='.7'/>
      <path d='M59 48 Q64 53 69 49' stroke='#7c2d12' stroke-width='2' fill='none' stroke-linecap='round'/>
      <circle cx='44' cy='34' r='4.5' fill='rgba(255,255,255,.5)' stroke='#0284c7' stroke-width='1.5'/>
      <circle cx='35' cy='21' r='3' fill='rgba(255,255,255,.5)' stroke='#0284c7' stroke-width='1.5'/>
    </svg>`,

    bat: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#bae6fd'/><stop offset='100%' stop-color='#e0f2fe'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#f87171'/><stop offset='100%' stop-color='#b91c1c'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <line x1='100' y1='11' x2='100' y2='58' stroke='#78350f' stroke-width='3' stroke-linecap='round'/>
      <polygon points='100,11 116,15 100,19' fill='#facc15'/>
      <path d='M98 18 Q72 34 62 54 H98 Z' fill='#fff' stroke='#94a3b8' stroke-width='1.6' stroke-linejoin='round'/>
      <path d='M102 22 Q124 36 134 54 H102 Z' fill='#fde047' stroke='#ca8a04' stroke-width='1.6' stroke-linejoin='round'/>
      <path d='M50 56 H150 L136 76 H64 Z' fill='url(#g2)' stroke='#7f1d1d' stroke-width='2' stroke-linejoin='round'/>
      <line x1='56' y1='63' x2='144' y2='63' stroke='#fef08a' stroke-width='2.5'/>
      <path d='M0 74 Q35 67 70 74 T140 74 T200 74 V92 H0 Z' fill='#0284c7'/>
      <path d='M0 80 Q45 74 90 80 T180 80 T200 80 V92 H0 Z' fill='#38bdf8' opacity='.7'/>
    </svg>`,

    apple: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#dcfce7'/><stop offset='100%' stop-color='#bbf7d0'/></linearGradient>
      <radialGradient id='g2' cx='35%' cy='30%' r='70%'><stop offset='0%' stop-color='#fca5a5'/><stop offset='35%' stop-color='#ef4444'/><stop offset='100%' stop-color='#991b1b'/></radialGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <ellipse cx='100' cy='80' rx='30' ry='5' fill='rgba(20,83,45,.16)'/>
      <path d='M100 28 Q102 16 107 13' stroke='#78350f' stroke-width='4' stroke-linecap='round' fill='none'/>
      <path d='M102 21 Q118 10 126 20 Q114 27 102 21 Z' fill='#22c55e' stroke='#15803d' stroke-width='1.6' stroke-linejoin='round'/>
      <path d='M100 29 C84 22 68 34 70 54 C72 72 88 80 100 76 C112 80 128 72 130 54 C132 34 116 22 100 29 Z' fill='url(#g2)' stroke='#7f1d1d' stroke-width='2'/>
      <ellipse cx='83' cy='43' rx='5.5' ry='10' transform='rotate(-22 83 43)' fill='#fff' opacity='.45'/>
    </svg>`,

    katt: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#fef3c7'/><stop offset='100%' stop-color='#fde68a'/></linearGradient>
      <radialGradient id='g2' cx='42%' cy='32%' r='68%'><stop offset='0%' stop-color='#94a3b8'/><stop offset='100%' stop-color='#475569'/></radialGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <ellipse cx='100' cy='82' rx='38' ry='5' fill='rgba(120,53,15,.15)'/>
      <polygon points='70,38 72,13 91,29' fill='url(#g2)' stroke='#1e293b' stroke-width='1.8' stroke-linejoin='round'/>
      <polygon points='130,38 128,13 109,29' fill='url(#g2)' stroke='#1e293b' stroke-width='1.8' stroke-linejoin='round'/>
      <polygon points='74,34 75,19 87,29' fill='#fda4af'/><polygon points='126,34 125,19 113,29' fill='#fda4af'/>
      <ellipse cx='100' cy='52' rx='31' ry='27' fill='url(#g2)' stroke='#1e293b' stroke-width='2'/>
      <path d='M94 26 V33 M100 25 V34 M106 26 V33' stroke='#334155' stroke-width='2.2' stroke-linecap='round'/>
      <circle cx='88' cy='47' r='4.2' fill='#1e293b'/><circle cx='89.4' cy='45.6' r='1.5' fill='#fff'/>
      <circle cx='112' cy='47' r='4.2' fill='#1e293b'/><circle cx='113.4' cy='45.6' r='1.5' fill='#fff'/>
      <ellipse cx='80' cy='54' rx='4.5' ry='2.8' fill='#fb7185' opacity='.65'/><ellipse cx='120' cy='54' rx='4.5' ry='2.8' fill='#fb7185' opacity='.65'/>
      <polygon points='96,54 104,54 100,59' fill='#fb7185' stroke='#9f1239' stroke-width='1'/>
      <path d='M93 62 Q97 66 100 61 Q103 66 107 62' stroke='#1e293b' stroke-width='2' fill='none' stroke-linecap='round'/>
      <path d='M58 51 H77 M58 58 H77 M123 51 H142 M123 58 H142' stroke='#fff' stroke-width='2' stroke-linecap='round'/>
    </svg>`,

    hund: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#dcfce7'/><stop offset='100%' stop-color='#bbf7d0'/></linearGradient>
      <radialGradient id='g2' cx='42%' cy='32%' r='68%'><stop offset='0%' stop-color='#eab308'/><stop offset='45%' stop-color='#d99b66'/><stop offset='100%' stop-color='#9a6332'/></radialGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <ellipse cx='100' cy='82' rx='38' ry='5' fill='rgba(20,83,45,.15)'/>
      <ellipse cx='68' cy='49' rx='12' ry='23' transform='rotate(16 68 49)' fill='#78350f' stroke='#451a03' stroke-width='1.8'/>
      <ellipse cx='132' cy='49' rx='12' ry='23' transform='rotate(-16 132 49)' fill='#78350f' stroke='#451a03' stroke-width='1.8'/>
      <ellipse cx='100' cy='49' rx='29' ry='27' fill='url(#g2)' stroke='#451a03' stroke-width='2'/>
      <ellipse cx='100' cy='59' rx='16' ry='12' fill='#fef3c7'/>
      <circle cx='88' cy='42' r='4.2' fill='#1e293b'/><circle cx='89.4' cy='40.6' r='1.5' fill='#fff'/>
      <circle cx='112' cy='42' r='4.2' fill='#1e293b'/><circle cx='113.4' cy='40.6' r='1.5' fill='#fff'/>
      <ellipse cx='80' cy='50' rx='4.2' ry='2.6' fill='#fb7185' opacity='.65'/><ellipse cx='120' cy='50' rx='4.2' ry='2.6' fill='#fb7185' opacity='.65'/>
      <path d='M96 64 Q100 73 104 64 Z' fill='#fb7185' stroke='#9f1239' stroke-width='1.2'/>
      <ellipse cx='100' cy='54' rx='5.5' ry='3.8' fill='#1e293b'/>
      <path d='M93 61 Q97 65 100 60 Q103 65 107 61' stroke='#451a03' stroke-width='2' fill='none' stroke-linecap='round'/>
    </svg>`,

    groda: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#bae6fd'/><stop offset='100%' stop-color='#7dd3fc'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#86efac'/><stop offset='50%' stop-color='#22c55e'/><stop offset='100%' stop-color='#15803d'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <ellipse cx='100' cy='78' rx='66' ry='9' fill='#16a34a' stroke='#14532d' stroke-width='1.6'/>
      <circle cx='81' cy='29' r='12' fill='url(#g2)' stroke='#14532d' stroke-width='2'/>
      <circle cx='119' cy='29' r='12' fill='url(#g2)' stroke='#14532d' stroke-width='2'/>
      <ellipse cx='100' cy='54' rx='35' ry='22' fill='url(#g2)' stroke='#14532d' stroke-width='2'/>
      <path d='M78 58 Q100 72 122 58 Q114 73 100 73 Q86 73 78 58 Z' fill='#dcfce7'/>
      <circle cx='81' cy='29' r='6.5' fill='#fff'/><circle cx='119' cy='29' r='6.5' fill='#fff'/>
      <circle cx='82' cy='29' r='3.5' fill='#1e293b'/><circle cx='83.2' cy='27.8' r='1.3' fill='#fff'/>
      <circle cx='118' cy='29' r='3.5' fill='#1e293b'/><circle cx='119.2' cy='27.8' r='1.3' fill='#fff'/>
      <ellipse cx='76' cy='49' rx='5' ry='3' fill='#fb7185' opacity='.7'/><ellipse cx='124' cy='49' rx='5' ry='3' fill='#fb7185' opacity='.7'/>
      <path d='M80 54 Q100 68 120 54' stroke='#14532d' stroke-width='2.5' fill='none' stroke-linecap='round'/>
    </svg>`,

    moln: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#38bdf8'/><stop offset='100%' stop-color='#bae6fd'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#ffffff'/><stop offset='100%' stop-color='#e2e8f0'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <path d='M66 68 A17 17 0 0 1 68 35 A22 22 0 0 1 110 29 A20 20 0 0 1 136 44 A15 15 0 0 1 132 68 Z' fill='url(#g2)' stroke='#94a3b8' stroke-width='2' stroke-linejoin='round'/>
      <circle cx='90' cy='49' r='2.8' fill='#334155'/><circle cx='110' cy='49' r='2.8' fill='#334155'/>
      <ellipse cx='84' cy='54' rx='3.8' ry='2.2' fill='#fda4af' opacity='.8'/><ellipse cx='116' cy='54' rx='3.8' ry='2.2' fill='#fda4af' opacity='.8'/>
      <path d='M95 55 Q100 60 105 55' stroke='#334155' stroke-width='2.2' fill='none' stroke-linecap='round'/>
    </svg>`,

    buss: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#e0f2fe'/><stop offset='100%' stop-color='#dcfce7'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#fde047'/><stop offset='100%' stop-color='#eab308'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <rect x='14' y='74' width='172' height='10' rx='5' fill='#64748b'/>
      <rect x='38' y='20' width='124' height='50' rx='11' fill='url(#g2)' stroke='#854d0e' stroke-width='2'/>
      <rect x='38' y='48' width='124' height='6' fill='#ef4444'/>
      <rect x='48' y='28' width='22' height='16' rx='4' fill='#bae6fd' stroke='#0284c7' stroke-width='1.5'/>
      <rect x='76' y='28' width='22' height='16' rx='4' fill='#bae6fd' stroke='#0284c7' stroke-width='1.5'/>
      <rect x='104' y='28' width='22' height='16' rx='4' fill='#bae6fd' stroke='#0284c7' stroke-width='1.5'/>
      <rect x='132' y='28' width='20' height='26' rx='4' fill='#bae6fd' stroke='#0284c7' stroke-width='1.5'/>
      <circle cx='157' cy='60' r='3.5' fill='#fef9c3' stroke='#ca8a04' stroke-width='1.2'/>
      <circle cx='66' cy='71' r='10' fill='#1e293b'/><circle cx='66' cy='71' r='4.5' fill='#cbd5e1'/>
      <circle cx='134' cy='71' r='10' fill='#1e293b'/><circle cx='134' cy='71' r='4.5' fill='#cbd5e1'/>
    </svg>`,

    trad: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#bae6fd'/><stop offset='100%' stop-color='#e0f2fe'/></linearGradient>
      <radialGradient id='g2' cx='40%' cy='30%' r='70%'><stop offset='0%' stop-color='#86efac'/><stop offset='55%' stop-color='#22c55e'/><stop offset='100%' stop-color='#15803d'/></radialGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <path d='M0 76 Q100 66 200 76 V92 H0 Z' fill='#4ade80'/>
      <path d='M92 78 L94 46 H106 L108 78 Z' fill='#92400e' stroke='#451a03' stroke-width='1.8'/>
      <circle cx='78' cy='43' r='19' fill='url(#g2)' stroke='#14532d' stroke-width='1.8'/>
      <circle cx='122' cy='43' r='19' fill='url(#g2)' stroke='#14532d' stroke-width='1.8'/>
      <circle cx='100' cy='28' r='23' fill='url(#g2)' stroke='#14532d' stroke-width='1.8'/>
      <circle cx='84' cy='38' r='3' fill='#ef4444'/><circle cx='114' cy='42' r='3' fill='#ef4444'/><circle cx='102' cy='24' r='3' fill='#ef4444'/>
    </svg>`,

    drake: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#fef3c7'/><stop offset='100%' stop-color='#fde68a'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#6ee7b7'/><stop offset='55%' stop-color='#34d399'/><stop offset='100%' stop-color='#059669'/></linearGradient>
      <linearGradient id='g3' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#a7f3d0'/><stop offset='100%' stop-color='#10b981'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <ellipse cx='96' cy='81' rx='42' ry='5' fill='rgba(120,53,15,.14)'/>
      <path d='M78 44 Q46 12 34 34 Q52 36 60 48 Q46 50 42 60 Q62 58 76 53 Z' fill='url(#g3)' stroke='#065f46' stroke-width='1.8' stroke-linejoin='round'/>
      <path d='M68 68 Q36 76 30 58 Q42 58 49 65 Q58 61 70 63' fill='none' stroke='#10b981' stroke-width='7' stroke-linecap='round'/>
      <path d='M68 68 Q36 76 30 58' fill='none' stroke='#065f46' stroke-width='1.6' stroke-linecap='round'/>
      <polygon points='76,45 81,35 87,45' fill='#fbbf24' stroke='#92400e' stroke-width='1.3' stroke-linejoin='round'/>
      <polygon points='89,44 94,34 100,44' fill='#fbbf24' stroke='#92400e' stroke-width='1.3' stroke-linejoin='round'/>
      <ellipse cx='94' cy='61' rx='26' ry='18' fill='url(#g2)' stroke='#065f46' stroke-width='2'/>
      <path d='M79 65 Q94 76 109 64' fill='#d1fae5'/>
      <rect x='77' y='71' width='10' height='10' rx='4' fill='#10b981' stroke='#065f46' stroke-width='1.6'/>
      <rect x='101' y='71' width='10' height='10' rx='4' fill='#10b981' stroke='#065f46' stroke-width='1.6'/>
      <polygon points='113,30 106,16 119,27' fill='#fbbf24' stroke='#92400e' stroke-width='1.3' stroke-linejoin='round'/>
      <polygon points='124,29 121,15 130,27' fill='#fbbf24' stroke='#92400e' stroke-width='1.3' stroke-linejoin='round'/>
      <path d='M108 48 Q110 26 128 26 Q143 26 143 40 Q143 52 126 52 L114 57 Z' fill='url(#g2)' stroke='#065f46' stroke-width='2' stroke-linejoin='round'/>
      <circle cx='127' cy='36' r='4.2' fill='#1e293b'/><circle cx='128.4' cy='34.6' r='1.5' fill='#fff'/>
      <ellipse cx='135' cy='43' rx='4' ry='2.5' fill='#f472b6' opacity='.65'/>
      <path d='M145 41 Q166 29 178 39 Q166 43 176 51 Q158 53 145 45 Z' fill='#f97316'/>
      <path d='M145 42 Q158 37 166 42 Q157 47 145 44 Z' fill='#fde047'/>
    </svg>`,

    brod: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#fef9c3'/><stop offset='100%' stop-color='#fef08a'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#f59e0b'/><stop offset='65%' stop-color='#d97706'/><stop offset='100%' stop-color='#92400e'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <ellipse cx='100' cy='76' rx='56' ry='6' fill='rgba(120,53,15,.16)'/>
      <path d='M48 56 C48 28 152 28 152 56 V68 C152 72 148 74 142 74 H58 C52 74 48 72 48 68 Z' fill='url(#g2)' stroke='#78350f' stroke-width='2'/>
      <path d='M52 63 H148' stroke='#fde68a' stroke-width='3' opacity='.6'/>
      <path d='M74 37 L84 49 M98 35 L107 48 M120 37 L129 49' stroke='#fef3c7' stroke-width='3.5' stroke-linecap='round'/>
    </svg>`,

    ros: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#ffe4e6'/><stop offset='100%' stop-color='#fecdd3'/></linearGradient>
      <radialGradient id='g2' cx='40%' cy='35%' r='65%'><stop offset='0%' stop-color='#fb7185'/><stop offset='55%' stop-color='#e11d48'/><stop offset='100%' stop-color='#881337'/></radialGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <path d='M100 44 Q98 64 100 84' stroke='#15803d' stroke-width='4.5' stroke-linecap='round' fill='none'/>
      <polygon points='100,56 106,54 100,60' fill='#15803d'/><polygon points='100,70 94,68 100,74' fill='#15803d'/>
      <path d='M101 60 Q118 50 126 60 Q114 68 101 60 Z' fill='#22c55e' stroke='#14532d' stroke-width='1.5'/>
      <path d='M99 68 Q82 58 74 68 Q86 76 99 68 Z' fill='#4ade80' stroke='#14532d' stroke-width='1.5'/>
      <circle cx='100' cy='31' r='20' fill='url(#g2)' stroke='#881337' stroke-width='1.8'/>
      <path d='M86 30 Q100 15 114 30 Q108 44 92 38 Q86 32 95 25 Q104 22 106 31' stroke='#fecdd3' stroke-width='2.4' fill='none' stroke-linecap='round'/>
    </svg>`,

    ris: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#eaf8f5'/><stop offset='100%' stop-color='#ccfbf1'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#2dd4bf'/><stop offset='100%' stop-color='#0f766e'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <ellipse cx='100' cy='79' rx='34' ry='5' fill='rgba(15,118,110,.18)'/>
      <line x1='114' y1='34' x2='152' y2='16' stroke='#92400e' stroke-width='3' stroke-linecap='round'/>
      <line x1='118' y1='38' x2='156' y2='24' stroke='#b45309' stroke-width='3' stroke-linecap='round'/>
      <path d='M64 46 Q100 18 136 46 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.5'/>
      <ellipse cx='88' cy='37' rx='4' ry='2' fill='#cbd5e1'/><ellipse cx='103' cy='33' rx='4' ry='2' fill='#cbd5e1'/><ellipse cx='115' cy='40' rx='4' ry='2' fill='#cbd5e1'/>
      <path d='M58 46 H142 C142 68 124 78 100 78 C76 78 58 68 58 46 Z' fill='url(#g2)' stroke='#115e59' stroke-width='2'/>
      <path d='M64 54 H136' stroke='#fef08a' stroke-width='2.5' stroke-dasharray='4 4'/>
    </svg>`,

    gris: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#fce7f3'/><stop offset='100%' stop-color='#fbcfe8'/></linearGradient>
      <radialGradient id='g2' cx='42%' cy='32%' r='68%'><stop offset='0%' stop-color='#fbcfe8'/><stop offset='55%' stop-color='#f472b6'/><stop offset='100%' stop-color='#db2777'/></radialGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <ellipse cx='100' cy='82' rx='36' ry='5' fill='rgba(157,23,77,.15)'/>
      <path d='M72 36 L68 16 L89 28 Z' fill='#f472b6' stroke='#9d174d' stroke-width='1.8' stroke-linejoin='round'/>
      <path d='M128 36 L132 16 L111 28 Z' fill='#f472b6' stroke='#9d174d' stroke-width='1.8' stroke-linejoin='round'/>
      <ellipse cx='100' cy='51' rx='30' ry='27' fill='url(#g2)' stroke='#9d174d' stroke-width='2'/>
      <circle cx='87' cy='42' r='4' fill='#1e293b'/><circle cx='88.4' cy='40.6' r='1.4' fill='#fff'/>
      <circle cx='113' cy='42' r='4' fill='#1e293b'/><circle cx='114.4' cy='40.6' r='1.4' fill='#fff'/>
      <ellipse cx='79' cy='52' rx='4.5' ry='2.8' fill='#e11d48' opacity='.45'/><ellipse cx='121' cy='52' rx='4.5' ry='2.8' fill='#e11d48' opacity='.45'/>
      <ellipse cx='100' cy='56' rx='14' ry='10' fill='#f9a8d4' stroke='#9d174d' stroke-width='1.8'/>
      <ellipse cx='95' cy='56' rx='2.5' ry='3.5' fill='#831843'/><ellipse cx='105' cy='56' rx='2.5' ry='3.5' fill='#831843'/>
    </svg>`,

    orm: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#dcfce7'/><stop offset='100%' stop-color='#bbf7d0'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='1' y2='0'><stop offset='0%' stop-color='#16a34a'/><stop offset='50%' stop-color='#22c55e'/><stop offset='100%' stop-color='#4ade80'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <path d='M36 66 Q58 34 82 58 T126 54 Q142 36 154 44' fill='none' stroke='#14532d' stroke-width='15' stroke-linecap='round'/>
      <path d='M36 66 Q58 34 82 58 T126 54 Q142 36 154 44' fill='none' stroke='url(#g2)' stroke-width='11.5' stroke-linecap='round'/>
      <circle cx='62' cy='49' r='2.5' fill='#fef08a'/><circle cx='104' cy='59' r='2.5' fill='#fef08a'/><circle cx='136' cy='46' r='2.5' fill='#fef08a'/>
      <ellipse cx='156' cy='44' rx='11' ry='9' fill='#22c55e' stroke='#14532d' stroke-width='1.8'/>
      <circle cx='158' cy='40' r='3.2' fill='#fff'/><circle cx='159' cy='40' r='1.8' fill='#1e293b'/>
      <ellipse cx='155' cy='47' rx='3' ry='1.8' fill='#fb7185' opacity='.75'/>
      <path d='M167 45 L179 41 M167 45 L179 49' stroke='#ef4444' stroke-width='2.2' stroke-linecap='round'/>
    </svg>`,

    raket: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#0f172a'/><stop offset='100%' stop-color='#1e293b'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='1' y2='0'><stop offset='0%' stop-color='#f8fafc'/><stop offset='100%' stop-color='#cbd5e1'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <circle cx='38' cy='24' r='2' fill='#fff'/><circle cx='162' cy='22' r='2.2' fill='#fef08a'/><circle cx='48' cy='68' r='1.8' fill='#fff'/><circle cx='154' cy='66' r='2' fill='#fff'/>
      <polygon points='84,48 66,68 84,65' fill='#ef4444' stroke='#991b1b' stroke-width='1.6' stroke-linejoin='round'/>
      <polygon points='116,48 134,68 116,65' fill='#ef4444' stroke='#991b1b' stroke-width='1.6' stroke-linejoin='round'/>
      <path d='M84 65 V36 Q100 12 116 36 V65 Z' fill='url(#g2)' stroke='#334155' stroke-width='1.8' stroke-linejoin='round'/>
      <path d='M87 32 Q100 12 113 32 Z' fill='#ef4444' stroke='#991b1b' stroke-width='1.6'/>
      <circle cx='100' cy='46' r='8' fill='#38bdf8' stroke='#1e293b' stroke-width='2.2'/>
      <circle cx='97.5' cy='43.5' r='2.5' fill='#fff' opacity='.75'/>
      <path d='M90 66 Q100 88 110 66 Z' fill='#f97316'/>
      <path d='M94 66 Q100 80 106 66 Z' fill='#fde047'/>
    </svg>`,

    svamp: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#eaf8f5'/><stop offset='100%' stop-color='#dcfce7'/></linearGradient>
      <radialGradient id='g2' cx='40%' cy='25%' r='70%'><stop offset='0%' stop-color='#f87171'/><stop offset='55%' stop-color='#dc2626'/><stop offset='100%' stop-color='#991b1b'/></radialGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <ellipse cx='100' cy='80' rx='36' ry='5' fill='rgba(20,83,45,.16)'/>
      <path d='M90 46 H110 L113 76 C113 79 87 79 87 76 Z' fill='#fef9c3' stroke='#a16207' stroke-width='1.8'/>
      <path d='M58 48 C58 18 142 18 142 48 C142 52 58 52 58 48 Z' fill='url(#g2)' stroke='#7f1d1d' stroke-width='2'/>
      <circle cx='80' cy='34' r='5.5' fill='#fff'/><circle cx='102' cy='25' r='6' fill='#fff'/><circle cx='122' cy='36' r='5' fill='#fff'/><circle cx='96' cy='41' r='4' fill='#fff'/>
    </svg>`,

    bok: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#fef3c7'/><stop offset='100%' stop-color='#fde68a'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <rect x='48' y='24' width='104' height='50' rx='6' fill='#2f8f83' stroke='#134e4a' stroke-width='2'/>
      <path d='M52 21 Q76 17 100 25 V70 Q76 62 52 66 Z' fill='#fff' stroke='#0f766e' stroke-width='1.8'/>
      <path d='M148 21 Q124 17 100 25 V70 Q124 62 148 66 Z' fill='#fff' stroke='#0f766e' stroke-width='1.8'/>
      <polygon points='124,20 132,19 132,38 128,34 124,38' fill='#ef4444'/>
      <line x1='62' y1='35' x2='90' y2='38' stroke='#94a3b8' stroke-width='2.5' stroke-linecap='round'/>
      <line x1='62' y1='45' x2='90' y2='48' stroke='#94a3b8' stroke-width='2.5' stroke-linecap='round'/>
      <line x1='62' y1='55' x2='84' y2='57' stroke='#94a3b8' stroke-width='2.5' stroke-linecap='round'/>
      <line x1='110' y1='45' x2='138' y2='42' stroke='#94a3b8' stroke-width='2.5' stroke-linecap='round'/>
      <line x1='110' y1='55' x2='134' y2='52' stroke='#94a3b8' stroke-width='2.5' stroke-linecap='round'/>
    </svg>`,

    hjul: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#e0f2fe'/><stop offset='100%' stop-color='#dcfce7'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <ellipse cx='100' cy='81' rx='30' ry='4.5' fill='rgba(15,23,42,.2)'/>
      <circle cx='100' cy='46' r='31' fill='none' stroke='#1e293b' stroke-width='11'/>
      <circle cx='100' cy='46' r='25' fill='none' stroke='#cbd5e1' stroke-width='3'/>
      ${[0,45,90,135].map(d=>{const r=d*Math.PI/180;return `<line x1='${(100-23*Math.cos(r)).toFixed(1)}' y1='${(46-23*Math.sin(r)).toFixed(1)}' x2='${(100+23*Math.cos(r)).toFixed(1)}' y2='${(46+23*Math.sin(r)).toFixed(1)}' stroke='#64748b' stroke-width='2.5'/>`;}).join('')}
      <circle cx='100' cy='46' r='7.5' fill='#facc15' stroke='#854d0e' stroke-width='2'/>
    </svg>`,

    polis: `<svg viewBox='0 0 200 92' width='190'>
      <defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#dbeafe'/><stop offset='100%' stop-color='#bfdbfe'/></linearGradient>
      <linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#2563eb'/><stop offset='100%' stop-color='#1e3a8a'/></linearGradient></defs>
      <rect width='200' height='92' rx='14' fill='url(#g1)'/>
      <path d='M100 12 L132 25 V49 C132 68 100 81 100 81 C100 81 68 68 68 49 V25 Z' fill='url(#g2)' stroke='#facc15' stroke-width='3.5' stroke-linejoin='round'/>
      <polygon points='100,28 105,41 119,41 108,49 112,62 100,54 88,62 92,49 81,41 95,41' fill='#fde047' stroke='#ca8a04' stroke-width='1.4' stroke-linejoin='round'/>
    </svg>`,

    // Extra par för Tunggympa (RÄV/VÄV, ROS/LÅS, RIS/VIS)
    vav: `<svg viewBox='0 0 200 92' width='190'>
      <rect width='200' height='92' rx='14' fill='#fef3c7'/>
      <rect x='54' y='14' width='92' height='64' rx='8' fill='#fff' stroke='#92400e' stroke-width='3'/>
      <path d='M54 30 H146 M54 46 H146 M54 62 H146' stroke='#fb7185' stroke-width='5'/>
      <path d='M76 14 V78 M100 14 V78 M124 14 V78' stroke='#facc15' stroke-width='4' opacity='.85'/>
    </svg>`,

    las: `<svg viewBox='0 0 200 92' width='190'>
      <rect width='200' height='92' rx='14' fill='#e2e8f0'/>
      <path d='M82 42 V28 A18 18 0 0 1 118 28 V42' fill='none' stroke='#64748b' stroke-width='7' stroke-linecap='round'/>
      <rect x='72' y='40' width='56' height='40' rx='9' fill='#facc15' stroke='#854d0e' stroke-width='2.2'/>
      <circle cx='100' cy='56' r='5' fill='#451a03'/><rect x='97.5' y='58' width='5' height='10' rx='2' fill='#451a03'/>
    </svg>`,

    vis: `<svg viewBox='0 0 200 92' width='190'>
      <rect width='200' height='92' rx='14' fill='#fef9c3'/>
      <circle cx='100' cy='46' r='28' fill='#fde047' stroke='#ca8a04' stroke-width='2.4'/>
      <circle cx='90' cy='41' r='3.5' fill='#1e293b'/><circle cx='110' cy='41' r='3.5' fill='#1e293b'/>
      <ellipse cx='84' cy='49' rx='4.5' ry='2.5' fill='#fb7185' opacity='.65'/><ellipse cx='116' cy='49' rx='4.5' ry='2.5' fill='#fb7185' opacity='.65'/>
      <path d='M89 53 Q100 63 111 53' stroke='#1e293b' stroke-width='2.8' fill='none' stroke-linecap='round'/>
    </svg>`
  };

  // Gör gradient-ID:n unika så två kort på samma skärm aldrig krockar
  function scopedSvg(key, w){
    const raw = ART_SVG[key];
    if(!raw) return '';
    const u = ++ART_UID;
    return raw
      .replace(/width='190'/g, `width='${w}'`)
      .replace(/id='([^']+)'/g, `id='$1_${u}'`)
      .replace(/url\(#([^)]+)\)/g, `url(#$1_${u})`);
  }

  // Huvudfunktion: returnerar egen .webp från bilder/ om den finns i CUSTOM_IMG, annars Capybara-SVG
  function getArt(key, w = 190){
    const svg = scopedSvg(key, w);
    if(CUSTOM_IMG.includes(key)){
      return `<span style="display:inline-block;width:${w}px;max-width:100%">` +
        `<img src="bilder/${key}.webp" alt="${key}" loading="lazy" ` +
        `style="width:100%;height:auto;border-radius:14px;display:block;margin:0 auto" ` +
        `onerror="this.style.display='none';this.nextElementSibling.style.display='block'">` +
        `<span style="display:none">${svg}</span></span>`;
    }
    return svg;
  }

  // Hjälpfunktion för upphovsrättsfria vektor-emojis (Google Noto Emoji, Apache 2.0) med offline-reserv
  function openArt(hexCode, alt, fallbackEmoji, size = 44){
    const url = `https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/svg/emoji_u${hexCode.toLowerCase()}.svg`;
    return `<img src="${url}" alt="${alt}" loading="lazy" ` +
      `style="width:${size}px;height:${size}px;object-fit:contain;vertical-align:middle" ` +
      `onerror="this.replaceWith(document.createTextNode('${fallbackEmoji}'))">`;
  }

  window.ART_SVG = ART_SVG;
  window.getArt = getArt;
  window.openArt = openArt;
})();
