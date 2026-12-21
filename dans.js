(function () {
  const PREFS_KEY = 'capy_dance_prefs';
  const esc = s => String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const rnd = n => Math.floor(Math.random() * n);
  const pick = arr => arr[rnd(arr.length)];
  const shuf = arr => arr.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const midi = n => 440 * Math.pow(2, (n - 69) / 12);

  /* --- INSTÄLLNINGAR --- */
  let prefs = { theme: 'meadow', dur: 300, mode: 'beat', ownBpm: 120 };
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
    if (saved && typeof saved === 'object') Object.assign(prefs, saved);
  } catch (e) {}
  if (!['winter', 'meadow', 'beach', 'space', 'random'].includes(prefs.theme)) prefs.theme = 'meadow';
  if (![120, 300].includes(prefs.dur)) prefs.dur = 300;
  if (!['beat', 'own'].includes(prefs.mode)) prefs.mode = 'beat';
  prefs.ownBpm = Math.max(75, Math.min(165, Number(prefs.ownBpm) || 120));
  const savePrefs = () => { try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) {} };

  /* --- RÖRELSER --- */
  const MOVES = {
    stretch:   { ico: '🙌', lbl: 'STRÄCK UPP!', hint: 'Räck händerna högt mot taket', cue: ['⬆️', '✨'], beats: 16 },
    shoulders: { ico: '🤷', lbl: 'AXELRULL!',   hint: 'Rulla axlarna i stora cirklar', cue: ['↻', '↺'], beats: 16 },
    clap:      { ico: '👏', lbl: 'KLAPPA!',     hint: 'Klappa händerna i takt',        cue: ['✨', '👏'], beats: 16 },
    shake:     { ico: '🫨', lbl: 'SKAKA LOSS!', hint: 'Skaka armar, händer & ben',     cue: ['〰️', '〰️'], beats: 16 },
    sidestep:  { ico: '↔️', lbl: 'SIDOSTEG!',   hint: 'Kliv glatt höger och vänster',  cue: ['⬅️', '➡️'], beats: 16 },
    jump:      { ico: '🦘', lbl: 'SMÅ HOPP!',   hint: 'Hoppa rakt upp på din plats',   cue: ['⬆️', '⬆️'], beats: 16 },
    spin:      { ico: '🔄', lbl: 'SNURRA!',     hint: 'Ett lugnt varv på stället',     cue: ['🔄', '🔄'], beats: 8 },
    run:       { ico: '🏃', lbl: 'SPRING!',     hint: 'Snabba fötter på stället',      cue: ['💨', '💨'], beats: 16 },
    wiggle:    { ico: '💃', lbl: 'RUMPVICK!',   hint: 'Vicka glatt i sidled',          cue: ['〰️', '🎵'], beats: 16 },
    squat:     { ico: '🐸', lbl: 'GRODHOPP!',   hint: 'Huka dig ner och poppa upp',    cue: ['⬇️', '⬆️'], beats: 16 },
    flamingo:  { ico: '🦩', lbl: 'FLAMINGO!',   hint: 'Balansera på ett ben',          cue: ['⚖️', '✨'], beats: 16 },
    swim:      { ico: '🏊', lbl: 'CAPY-SIM!',   hint: 'Stora simtag med armarna',      cue: ['🌊', '🌊'], beats: 16 },
    wave:      { ico: '🌊', lbl: 'VÅGOR!',      hint: 'Mjuka vågor med armarna',       cue: ['〰️', '🌊'], beats: 16 },
    mandarin:  { ico: '🍊', lbl: 'BALANSERA!',  hint: 'Mandarin på huvudet – gå fint!',cue: ['⚖️', '🍊'], beats: 16, head: '🍊' },
    penguin:   { ico: '🐧', lbl: 'PINGVIN!',    hint: 'Vagga från sida till sida',     cue: ['⬅️', '➡️'], beats: 16 },
    snowball:  { ico: '⛄', lbl: 'SNÖBOLL!',    hint: 'Kasta låtsas-snöbollar åt sidan',cue: ['❄️', '❄️'], beats: 16 },
    skate:     { ico: '⛸️', lbl: 'SKRIDSKO!',   hint: 'Glid långt åt höger & vänster', cue: ['↙️', '↘️'], beats: 16 },
    robot:     { ico: '🤖', lbl: 'ROBOT!',      hint: 'Stela, hackiga & coola rörelser',cue: ['⚡', '⚡'], beats: 16 },
    rocket:    { ico: '🚀', lbl: 'RAKET!',      hint: 'Huka dig & skjut rakt upp!',    cue: ['🔥', '🚀'], beats: 16 },
    stars:     { ico: '✨', lbl: 'PLOCKA!',     hint: 'Fånga stjärnor uppe i taket',   cue: ['⭐', '🌟'], beats: 16 },
    flap:      { ico: '🐦', lbl: 'FLAXA!',      hint: 'Stora glada fågelvingar',       cue: ['🪶', '🪶'], beats: 16 },
    sneak:     { ico: '🦊', lbl: 'SMYG!',       hint: 'Tyst på tå som en räv',         cue: ['🤫', '🐾'], beats: 16 },
    duck:      { ico: '🦆', lbl: 'DUCKA!',      hint: 'Ducka ner under grenen!',       cue: ['⬇️', '⬇️'], beats: 16 },
    cooldown:  { ico: '🌙', lbl: 'ANDAS LUGNT', hint: 'Följ cirkeln – andas in & ut',  cue: ['🫧', '✨'], beats: 16 }
  };

  /* --- 4 TEMAN / BANOR + EGNA BEATS --- */
  const THEMES = {
    winter: {
      id: 'winter', ico: '❄️', name: 'Vinter', sub: 'Pingvinparad & snödisco',
      bpm: 118, beatTag: 'Bjällror & glockenspiel',
      bg: 'linear-gradient(180deg,#1e3a5f 0%,#3b82b6 54%,#cbe9f8 82%,#f4fbff 100%)',
      decos: ['❄️', '✨', '⛄', '❄️', '🌨️', '⭐'],
      warmup: ['stretch', 'shoulders', 'shake'],
      main: ['penguin', 'snowball', 'skate', 'clap', 'jump', 'wiggle', 'spin', 'squat', 'run', 'flamingo'],
      poses: ['Stå som en pingvin!', 'Superhjälte!', 'I knäböj!', 'Som en isstaty!', 'På ett ben!', 'Som en liten snöboll!', 'Vinka glatt!'],
      song: {
        chords: [[67, 71, 74], [64, 67, 71], [60, 64, 67], [62, 66, 69]],
        bass: [55, 52, 48, 50],
        mel: [
          { 0: 79, 2: 83, 4: 86, 6: 83, 8: 81, 10: 79, 12: 83, 14: 81 },
          { 0: 76, 2: 79, 4: 83, 6: 81, 8: 79, 10: 76, 12: 79, 14: 81 },
          { 0: 84, 2: 83, 4: 79, 6: 76, 8: 79, 10: 84, 12: 86, 14: 83 },
          { 0: 86, 2: 84, 4: 81, 6: 78, 8: 81, 10: 83, 12: 81, 14: 78 }
        ],
        lead: 'bell',
        freezeChord: [79, 83, 86, 91]
      }
    },
    meadow: {
      id: 'meadow', ico: '🌲', name: 'Glänta', sub: 'Gläntans djurparty',
      bpm: 122, beatTag: 'Glad marimba-pop',
      bg: 'linear-gradient(180deg,#56c2f5 0%,#9be7ff 46%,#79c956 76%,#3f8f3d 100%)',
      decos: ['🌼', '🦋', '🍀', '🌸', '🍃', '☁️'],
      warmup: ['stretch', 'clap', 'shake'],
      main: ['squat', 'flap', 'sneak', 'wiggle', 'sidestep', 'duck', 'run', 'spin', 'jump', 'flamingo'],
      poses: ['Smyg som en räv!', 'På ett ben som en fågel!', 'Stora vingar!', 'Superhjälte!', 'Som en liten sten!', 'Tokig grimas!', 'Vinka som en kändis!'],
      song: {
        chords: [[60, 64, 67], [65, 69, 72], [57, 60, 64], [55, 59, 62]],
        bass: [48, 53, 45, 43],
        mel: [
          { 0: 76, 2: 79, 4: 76, 6: 72, 8: 74, 10: 76, 12: 79, 14: 76 },
          { 0: 81, 2: 77, 4: 84, 6: 81, 8: 79, 10: 77, 12: 76, 14: 77 },
          { 0: 76, 2: 72, 4: 69, 6: 72, 8: 76, 10: 81, 12: 79, 14: 76 },
          { 0: 74, 2: 79, 4: 83, 6: 81, 8: 79, 10: 77, 12: 74, 14: 76 }
        ],
        lead: 'marimba',
        freezeChord: [72, 76, 79, 84]
      }
    },
    beach: {
      id: 'beach', ico: '🏝️', name: 'Strand', sub: 'Mandarinfest vid havet',
      bpm: 126, beatTag: 'Tropisk steel-drum',
      bg: 'linear-gradient(180deg,#26b3e8 0%,#6ee2f5 48%,#1aa6c7 68%,#fbd38d 82%,#f6ad55 100%)',
      decos: ['🍊', '🌴', 'Shell', '☀️', '🌊', '🌺'].map(x => x === 'Shell' ? '🐚' : x),
      warmup: ['stretch', 'wave', 'shake'],
      main: ['swim', 'mandarin', 'wave', 'sidestep', 'wiggle', 'jump', 'clap', 'spin', 'stars', 'flamingo'],
      poses: ['Balansera mandarinen!', 'Surfar-pose!', 'På ett ben!', 'Osynlig high-five!', 'Händerna i luften!', 'Som en sjöstjärna!', 'Solbrille-pose!'],
      song: {
        chords: [[65, 69, 72], [62, 65, 69], [58, 62, 65], [60, 64, 67]],
        bass: [53, 50, 46, 48],
        mel: [
          { 0: 81, 3: 84, 6: 81, 8: 79, 10: 77, 12: 81, 14: 79 },
          { 0: 77, 3: 81, 6: 86, 8: 84, 10: 81, 12: 79, 14: 77 },
          { 0: 74, 3: 77, 6: 82, 8: 81, 10: 77, 12: 74, 14: 77 },
          { 0: 79, 3: 76, 6: 84, 8: 82, 10: 81, 12: 79, 14: 76 }
        ],
        lead: 'steel',
        freezeChord: [77, 81, 84, 89]
      }
    },
    space: {
      id: 'space', ico: '🌌', name: 'Natt', sub: 'Rymddisco bland stjärnor',
      bpm: 128, beatTag: 'Retro rymddisco-synth',
      bg: 'linear-gradient(180deg,#0f102e 0%,#261a59 48%,#4b2278 78%,#1e1b4b 100%)',
      decos: ['⭐', '🪐', '✨', '🚀', '🌟', '💫'],
      warmup: ['shoulders', 'stretch', 'clap'],
      main: ['robot', 'rocket', 'stars', 'sidestep', 'spin', 'wiggle', 'run', 'jump', 'duck', 'flamingo'],
      poses: ['Stel som en robot!', 'Astronaut på månen!', 'Fånga en stjärna!', 'Superhjälte!', 'Som en raket!', 'Tokig rymdgrimas!', 'Helt viktlös!'],
      song: {
        chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]],
        bass: [45, 41, 48, 43],
        mel: [
          { 0: 81, 4: 84, 6: 83, 8: 81, 10: 79, 12: 76, 14: 79 },
          { 0: 77, 4: 81, 6: 84, 8: 83, 10: 81, 12: 79, 14: 76 },
          { 0: 79, 4: 88, 6: 86, 8: 84, 10: 83, 12: 79, 14: 81 },
          { 0: 86, 4: 83, 6: 79, 8: 81, 10: 83, 12: 84, 14: 83 }
        ],
        lead: 'synth',
        freezeChord: [69, 72, 76, 81]
      }
    }
  };

  /* --- CSS --- */
  (function injectCss() {
    if (document.getElementById('dans-styles')) return;
    const st = document.createElement('style');
    st.id = 'dans-styles';
    st.textContent = `
#dance-entry-card{background:linear-gradient(135deg,#fff0f6 0%,#e0f7fa 100%);color:#1e3a36;border:2.5px solid var(--acc);border-radius:20px;padding:10px 12px;margin:8px 0;display:flex;align-items:center;gap:10px;cursor:pointer;box-shadow:0 4px 12px rgba(47,143,131,.16);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#dance-entry-card:active{transform:translateY(2px)}
.dn-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:8px 0}
.dn-theme-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:11px 8px;border-radius:16px;background:var(--soft);min-height:76px;box-shadow:0 3px 0 rgba(35,64,59,.14)}
.dn-theme-btn.on{background:linear-gradient(180deg,#39a396 0%,var(--acc) 100%);color:#fff;box-shadow:0 3px 0 var(--acc2)}
.dn-theme-btn.rnd{grid-column:1/-1;min-height:52px;flex-direction:row;gap:8px}
.dn-theme-btn.rnd.on{background:linear-gradient(180deg,#ff85ad 0%,var(--pink) 100%);color:#fff;box-shadow:0 3px 0 #b83b66}
.dn-tap-dot{display:inline-block;width:16px;height:16px;border-radius:50%;background:var(--pink);vertical-align:middle;margin-left:6px;transition:transform .08s,opacity .08s;opacity:.35}
.dn-tap-dot.lit{transform:scale(1.45);opacity:1;box-shadow:0 0 12px var(--pink)}

#dance-overlay{position:fixed;inset:0;z-index:900;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;color:#fff;font-family:Fredoka,"Trebuchet MS",system-ui,sans-serif;height:100vh;height:100dvh;padding:max(8px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation;--beat-s:.5s}
#dance-overlay.dn-freeze-frame{box-shadow:inset 0 0 0 12px #bae6fd,inset 0 0 70px rgba(56,189,248,.65)}
#dance-overlay.dn-melt-frame{box-shadow:inset 0 0 0 12px #f5d0fe,inset 0 0 70px rgba(217,70,239,.55)}
#dance-overlay.dn-beat-pulse .dn-floor-ring{transform:scale(1.1);opacity:.95}
#dance-overlay.dn-beat-pulse .dn-spot{opacity:.38}
#dance-overlay.dn-cooldown::after{content:'';position:absolute;inset:0;background:rgba(15,23,42,.38);pointer-events:none;z-index:1}

.dn-deco{position:absolute;pointer-events:none;opacity:.55;font-size:clamp(22px,3.6vw,42px);animation:dnFloat 6s ease-in-out infinite;z-index:0}
.dn-spot{position:absolute;top:-15%;width:38%;height:125%;pointer-events:none;background:radial-gradient(ellipse at top,rgba(255,255,255,.45) 0%,rgba(255,255,255,0) 72%);opacity:.18;transition:opacity .12s;z-index:0}
.dn-spot-l{left:2%;transform:rotate(-16deg);transform-origin:50% 0%}
.dn-spot-r{right:2%;transform:rotate(16deg);transform-origin:50% 0%}
@keyframes dnFloat{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-14px) rotate(6deg)}}

.dn-top{position:relative;z-index:4;display:flex;align-items:center;gap:10px;padding:2px 2px 4px}
.dn-energy-wrap{flex:1;min-width:0}
.dn-energy-track{position:relative;height:18px;background:rgba(0,0,0,.32);border:2px solid rgba(255,255,255,.55);border-radius:999px;overflow:hidden}
.dn-energy-fill{height:100%;width:0%;background:linear-gradient(90deg,#ffd166 0%,#ff85ad 42%,#5cc8b9 74%,#818cf8 100%);border-radius:999px;transition:width .25s linear}
.dn-marks{position:relative;height:18px;font-size:13px;font-weight:600;text-shadow:0 1px 4px rgba(0,0,0,.45)}
.dn-marks span{position:absolute;transform:translateX(-50%);white-space:nowrap}
.dn-pill{background:rgba(0,0,0,.32);border:1.5px solid rgba(255,255,255,.35);border-radius:999px;padding:4px 11px;font-size:clamp(12px,2vw,16px);font-weight:600;white-space:nowrap}
.dn-min-pause{width:42px;height:42px;min-height:42px;padding:0;border-radius:50%;background:rgba(0,0,0,.28);color:#fff;font-size:18px;box-shadow:none;opacity:.55;flex:0 0 auto}
.dn-min-pause:active{opacity:1}

.dn-center{position:relative;z-index:3;flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(4px,1.2vh,12px);text-align:center}
.dn-move-head{text-shadow:0 4px 14px rgba(0,0,0,.38);max-width:96%}
.dn-move-title{font-size:clamp(28px,6.2vh,58px);font-weight:600;line-height:1.05;letter-spacing:.5px}
.dn-move-hint{font-size:clamp(15px,2.8vh,26px);opacity:.95;font-weight:400;margin-top:2px}

.dn-stage-row{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:clamp(8px,3.2vw,44px);width:100%;max-width:960px;padding:6px 4px 0}
.dn-cue{font-size:clamp(28px,6.5vh,62px);line-height:1;animation:dnCuePop var(--beat-s) ease-in-out infinite;filter:drop-shadow(0 4px 8px rgba(0,0,0,.3));flex:0 0 auto}
@keyframes dnCuePop{0%,100%{transform:scale(1) translateY(0)}50%{transform:scale(1.22) translateY(-8px)}}

.dn-trio{display:flex;align-items:flex-end;justify-content:center;gap:clamp(6px,2.5vw,32px);position:relative}
.dn-char{position:relative;display:flex;flex-direction:column;align-items:center;width:clamp(88px,21vw,210px)}
.dn-mover{position:relative;transform-origin:50% 90%;will-change:transform}
.dn-mover svg{width:100%;height:auto;max-height:42vh;display:block;filter:drop-shadow(0 10px 14px rgba(0,0,0,.22))}
.dn-mover .av-box{display:block;width:100%}
.dn-head-prop{position:absolute;top:-16%;left:50%;transform:translateX(-50%);font-size:clamp(22px,4.5vh,44px);pointer-events:none;z-index:2;filter:drop-shadow(0 2px 4px rgba(0,0,0,.25))}
.dn-floor-ring{width:82%;height:clamp(10px,2vh,18px);border-radius:50%;background:radial-gradient(ellipse,rgba(255,255,255,.65) 0%,rgba(255,255,255,.15) 70%);border:2px solid rgba(255,255,255,.7);margin-top:-6px;transition:transform .12s,opacity .12s}

.dn-breath{position:absolute;left:50%;top:50%;width:min(54vh,54vw);height:min(54vh,54vw);margin-left:calc(min(54vh,54vw) / -2);margin-top:calc(min(54vh,54vw) / -2);border-radius:50%;background:radial-gradient(circle,rgba(196,181,253,.42) 0%,rgba(129,140,248,.16) 55%,rgba(129,140,248,0) 75%);pointer-events:none;z-index:-1;animation:dnBreath 8s ease-in-out infinite}
@keyframes dnBreath{0%,100%{transform:scale(.62);opacity:.5}50%{transform:scale(1.16);opacity:.95}}

/* Dance moves */
.dn-mv-stretch   {animation:dmStretch   calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-shoulders {animation:dmShoulders calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-clap      {animation:dmClap      var(--beat-s) ease-in-out infinite}
.dn-mv-shake     {animation:dmShake     calc(var(--beat-s)*0.5) linear infinite}
.dn-mv-sidestep  {animation:dmSide      calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-jump      {animation:dmJump      var(--beat-s) cubic-bezier(.3,1.4,.5,1) infinite}
.dn-mv-spin      {animation:dmSpin      calc(var(--beat-s)*4) ease-in-out infinite}
.dn-mv-run       {animation:dmRun       calc(var(--beat-s)*0.5) ease-in-out infinite}
.dn-mv-wiggle    {animation:dmWiggle    var(--beat-s) ease-in-out infinite}
.dn-mv-squat     {animation:dmSquat     calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-flamingo  {animation:dmFlamingo  calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-swim      {animation:dmSwim      calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-wave      {animation:dmWave      calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-mandarin  {animation:dmMandarin  calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-penguin   {animation:dmPenguin   calc(var(--beat-s)*1) ease-in-out infinite}
.dn-mv-snowball  {animation:dmSnowball  calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-skate     {animation:dmSkate     calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-robot     {animation:dmRobot     calc(var(--beat-s)*2) steps(2,end) infinite}
.dn-mv-rocket    {animation:dmRocket    calc(var(--beat-s)*4) ease-in-out infinite}
.dn-mv-stars     {animation:dmStars     calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-flap      {animation:dmFlap      var(--beat-s) ease-in-out infinite}
.dn-mv-sneak     {animation:dmSneak     calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-duck      {animation:dmDuck      calc(var(--beat-s)*2) ease-in-out infinite}
.dn-mv-cooldown  {animation:dmCalm      4s ease-in-out infinite}
.dn-mv-celebrate {animation:dmJump      0.55s cubic-bezier(.3,1.5,.5,1) infinite}

.dn-frozen{animation:none !important}
.dn-frozen *{animation-play-state:paused !important}
.dn-fz-0{transform:rotate(-13deg) translateY(-10px)}
.dn-fz-1{transform:translateY(20px) scale(1.16,0.74)}
.dn-fz-2{transform:scale(1.06,1.12) translateY(-14px)}
.dn-fz-3{transform:rotate(14deg) translateY(-8px) scaleX(0.95)}
.dn-fz-4{transform:scale(1.15,0.86) rotate(-5deg)}
.dn-fz-5{transform:rotate(9deg) translateY(-18px) scale(1.04)}
.dn-fz-6{transform:scale(0.94,1.12) translateY(-6px)}
.dn-melt{animation:dmMelt 3.6s ease-in forwards !important}
.dn-melt *{animation-play-state:paused !important}

@keyframes dmStretch   {0%,100%{transform:translateY(-6px) scale(0.96,1.09) rotate(-5deg)}50%{transform:translateY(-14px) scale(0.95,1.12) rotate(5deg)}}
@keyframes dmShoulders {0%,100%{transform:translateY(0) rotate(-7deg)}50%{transform:translateY(-8px) rotate(7deg)}}
@keyframes dmClap      {0%,100%{transform:scale(1.07,0.92) translateY(0)}50%{transform:scale(0.95,1.08) translateY(-14px)}}
@keyframes dmShake     {0%,100%{transform:translateX(-6px) rotate(-4deg)}50%{transform:translateX(6px) rotate(4deg)}}
@keyframes dmSide      {0%,100%{transform:translateX(-18px) rotate(-8deg) translateY(-4px)}25%,75%{transform:translateY(-12px)}50%{transform:translateX(18px) rotate(8deg) translateY(-4px)}}
@keyframes dmJump      {0%,100%{transform:translateY(4px) scale(1.08,0.9)}45%{transform:translateY(-36px) scale(0.95,1.09)}}
@keyframes dmSpin      {0%{transform:perspective(600px) rotateY(0deg) translateY(0)}25%{transform:perspective(600px) rotateY(180deg) translateY(-18px)}50%{transform:perspective(600px) rotateY(360deg) translateY(0)}100%{transform:perspective(600px) rotateY(360deg) translateY(0)}}
@keyframes dmRun       {0%,100%{transform:translateY(-12px) rotate(-7deg)}50%{transform:translateY(0) rotate(7deg)}}
@keyframes dmWiggle    {0%,100%{transform:skewX(-10deg) translateX(-10px)}50%{transform:skewX(10deg) translateX(10px)}}
@keyframes dmSquat     {0%,100%{transform:translateY(22px) scale(1.16,0.74)}50%{transform:translateY(-26px) scale(0.94,1.1)}}
@keyframes dmFlamingo  {0%,100%{transform:rotate(12deg) translateY(-10px)}50%{transform:rotate(9deg) translateY(-2px)}}
@keyframes dmSwim      {0%,100%{transform:translateX(-10px) rotate(-11deg) scaleX(1.06)}50%{transform:translateX(10px) rotate(11deg) scaleX(0.94)}}
@keyframes dmWave      {0%,100%{transform:translateX(-12px) skewX(-6deg) translateY(-4px)}50%{transform:translateX(12px) skewX(6deg) translateY(4px)}}
@keyframes dmMandarin  {0%,100%{transform:translateX(-9px) translateY(0)}25%,75%{transform:translateY(-5px)}50%{transform:translateX(9px) translateY(0)}}
@keyframes dmPenguin   {0%,100%{transform:rotate(-14deg) translateY(-6px)}50%{transform:rotate(14deg) translateY(-6px)}}
@keyframes dmSnowball  {0%,100%{transform:translateX(-10px) rotate(-12deg)}50%{transform:translateX(16px) rotate(16deg) translateY(-8px)}}
@keyframes dmSkate     {0%,100%{transform:translateX(-24px) skewX(10deg) translateY(-6px)}50%{transform:translateX(24px) skewX(-10deg) translateY(-6px)}}
@keyframes dmRobot     {0%{transform:rotate(-10deg) translateX(-10px)}50%{transform:rotate(10deg) translateX(10px) translateY(-10px)}}
@keyframes dmRocket    {0%,55%{transform:translateY(22px) scale(1.14,0.76)}75%{transform:translateY(-44px) scale(0.92,1.12)}100%{transform:translateY(0) scale(1)}}
@keyframes dmStars     {0%,100%{transform:translate(-10px,-18px) rotate(-8deg) scale(1.02,1.06)}50%{transform:translate(10px,-18px) rotate(8deg) scale(1.02,1.06)}}
@keyframes dmFlap      {0%,100%{transform:translateY(0) scaleX(1.14)}50%{transform:translateY(-20px) scaleX(0.92)}}
@keyframes dmSneak     {0%,100%{transform:translate(-15px,14px) scale(1.05,0.88)}50%{transform:translate(15px,14px) scale(1.05,0.88)}}
@keyframes dmDuck      {0%,100%{transform:translateY(26px) scale(1.18,0.7)}50%{transform:translateY(4px) scale(1.02,0.96)}}
@keyframes dmCalm      {0%,100%{transform:rotate(-4deg) translateY(0)}50%{transform:rotate(4deg) translateY(-5px)}}
@keyframes dmMelt      {0%{transform:translateY(0) scale(1,1)}100%{transform:translateY(34px) scale(1.3,0.52)}}

.dn-bottom{position:relative;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:10px;background:rgba(0,0,0,.36);border:2px solid rgba(255,255,255,.28);border-radius:20px;padding:8px 12px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.dn-slot{display:flex;align-items:center;gap:8px;min-width:0;flex:1}
.dn-slot-cur{background:rgba(255,209,102,.22);border:2.5px solid #ffd166;border-radius:14px;padding:5px 10px}
.dn-slot-next{justify-content:flex-end;text-align:right;opacity:.92;padding:5px 8px}
.dn-slot-ico{font-size:clamp(22px,4.2vh,36px);line-height:1;flex:0 0 auto}
.dn-slot-txt{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dn-slot-kicker{font-size:clamp(10px,1.5vh,12px);text-transform:uppercase;letter-spacing:.6px;opacity:.82;font-weight:600}
.dn-slot-lbl{font-size:clamp(13px,2.4vh,21px);font-weight:600}
.dn-beat-center{display:flex;flex-direction:column;align-items:center;gap:3px;flex:0 0 auto;min-width:86px}
.dn-dots{display:flex;gap:7px}
.dn-dot{width:clamp(12px,2vh,18px);height:clamp(12px,2vh,18px);border-radius:50%;background:rgba(255,255,255,.28);transition:transform .09s,background .09s}
.dn-dot.lit{background:#ffd166;transform:scale(1.32);box-shadow:0 0 10px #ffd166}
.dn-dot.alert{background:#ff85ad;transform:scale(1.42);box-shadow:0 0 12px #ff85ad}
.dn-cd-mini{font-size:clamp(11px,1.8vh,15px);font-weight:600;min-height:16px;color:#ffd166;letter-spacing:.5px}

.dn-banner{position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;text-align:center;padding:16px}
.dn-banner-box{background:rgba(15,23,42,.58);border:4px solid #fff;border-radius:28px;padding:16px 28px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);box-shadow:0 12px 32px rgba(0,0,0,.35);max-width:90%}
.dn-banner-big{font-size:clamp(42px,10vh,92px);font-weight:600;line-height:1.05;text-shadow:0 4px 12px rgba(0,0,0,.4)}
.dn-banner-sub{font-size:clamp(18px,3.6vh,32px);font-weight:600;margin-top:6px;color:#ffd166}

.dn-hud{position:fixed;left:50%;bottom:clamp(74px,13vh,112px);transform:translateX(-50%);z-index:10;display:none;gap:8px;flex-wrap:wrap;justify-content:center;background:rgba(15,23,42,.82);border:2px solid rgba(255,255,255,.35);border-radius:20px;padding:10px 12px;max-width:94vw;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
#dance-overlay.dn-hud-open .dn-hud{display:flex}
.dn-hud button{min-height:44px;padding:8px 13px;font-size:15px;font-weight:600;border-radius:14px;background:rgba(255,255,255,.16);color:#fff;box-shadow:none;white-space:nowrap}
.dn-hud button.dn-ice{background:#0ea5e9}
.dn-hud button.dn-quit{background:#ef4444}

.dn-done-wrap{position:absolute;inset:0;z-index:11;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,.42);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);padding:16px}
.dn-done-card{background:var(--card,#fff);color:var(--ink,#23403b);border-radius:28px;padding:22px 26px;text-align:center;max-width:440px;width:100%;box-shadow:0 16px 44px rgba(0,0,0,.35)}
.dn-cf{position:absolute;top:-28px;font-size:24px;pointer-events:none;z-index:9;animation:dnCf 2.2s cubic-bezier(.25,.6,.45,1) forwards}
@keyframes dnCf{0%{transform:translateY(0) rotate(0deg);opacity:1}85%{opacity:1}100%{transform:translateY(110vh) rotate(560deg);opacity:0}}

@media (orientation:portrait){
  .dn-mover svg{max-height:28vh}
  .dn-char{width:clamp(82px,27vw,140px)}
  .dn-cue{display:none}
  .dn-bottom{flex-wrap:wrap;gap:6px}
  .dn-beat-center{order:-1;width:100%;flex-direction:row;justify-content:center;gap:12px}
}
`;
    document.head.appendChild(st);
  })();

  /* --- HJÄLPARE FÖR AVATARER & KLÄDER --- */
  function uniqueSvg(html, prefix) {
    const ids = new Set();
    const re = /\bid=(["'])([^"']+)\1/g;
    let m;
    while ((m = re.exec(html)) !== null) ids.add(m[2]);
    if (!ids.size) return html;
    let out = html;
    ids.forEach(id => {
      const escId = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const next = `${prefix}_${id}`;
      out = out.replace(new RegExp(`\\bid=(["'])${escId}\\1`, 'g'), `id=$1${next}$1`);
      out = out.replace(new RegExp(`url\\(#${escId}\\)`, 'g'), `url(#${next})`);
      out = out.replace(new RegExp(`(xlink:href|href)=(["'])#${escId}\\2`, 'g'), `$1=$2#${next}$2`);
    });
    return out;
  }

  function getActiveWorn() {
    try {
      if (window.CSYNC && window.CSYNC.getRole && window.CSYNC.getRole() === 'parent') {
        const eff = window.CSYNC.getEffectiveChildState && window.CSYNC.getEffectiveChildState();
        if (eff && eff.worn && typeof eff.worn === 'object') return eff.worn;
      }
    } catch (e) {}
    return (typeof S !== 'undefined' && S.worn && typeof S.worn === 'object') ? S.worn : {};
  }

  function renderDancerSvg(avId, fallbackEmoji, prefix) {
    if (typeof avSvg !== 'function' || typeof S === 'undefined') {
      return `<div style="font-size:clamp(54px,13vh,118px);line-height:1">${fallbackEmoji}</div>`;
    }
    const origAv = S.av, origWorn = S.worn;
    try {
      S.av = avId;
      S.worn = getActiveWorn();
      const raw = avSvg(190, '');
      return uniqueSvg(raw, prefix);
    } catch (e) {
      return `<div style="font-size:clamp(54px,13vh,118px);line-height:1">${fallbackEmoji}</div>`;
    } finally {
      S.av = origAv;
      S.worn = origWorn;
    }
  }

  /* --- WEB AUDIO MOTOR (100% originala upphovsrättsfria beats) --- */
  let audioCtx = null, musicGain = null, sfxGain = null, noiseBuf = null;
  let schedTimer = null, nextNoteTime = 0, stepIdx = 0;

  function ensureAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) {
      audioCtx = new AC();
      musicGain = audioCtx.createGain();
      sfxGain = audioCtx.createGain();
      musicGain.gain.value = 0.85;
      sfxGain.gain.value = 0.9;
      musicGain.connect(audioCtx.destination);
      sfxGain.connect(audioCtx.destination);
      const len = Math.floor(audioCtx.sampleRate * 0.45);
      noiseBuf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const ch = noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function kick(t, vol = 0.42) {
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(145, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.12);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    o.connect(g); g.connect(musicGain);
    o.start(t); o.stop(t + 0.18);
  }

  function noiseHit(t, filterType, freq, q, dur, vol, dest) {
    const s = audioCtx.createBufferSource();
    s.buffer = noiseBuf;
    const f = audioCtx.createBiquadFilter();
    f.type = filterType;
    f.frequency.setValueAtTime(freq, t);
    if (q) f.Q.value = q;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || musicGain);
    s.start(t); s.stop(t + dur + 0.02);
  }

  function clap(t, vol = 0.16) {
    noiseHit(t, 'bandpass', 1500, 1.4, 0.045, vol * 0.7);
    noiseHit(t + 0.014, 'bandpass', 1750, 1.2, 0.09, vol);
  }

  function sleigh(t, vol = 0.06) {
    noiseHit(t, 'highpass', 6500, 0.7, 0.08, vol);
    [2793, 3520].forEach(f => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(vol * 0.25, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      o.connect(g); g.connect(musicGain);
      o.start(t); o.stop(t + 0.09);
    });
  }

  function tone(t, freq, dur, vol, type, cutoff, harm, dest) {
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type || 'triangle';
    o.frequency.setValueAtTime(freq, t);
    let node = o;
    if (cutoff) {
      const f = audioCtx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(cutoff, t);
      o.connect(f); node = f;
    }
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    node.connect(g); g.connect(dest || musicGain);
    o.start(t); o.stop(t + dur + 0.03);
    if (harm) {
      const o2 = audioCtx.createOscillator(), g2 = audioCtx.createGain();
      o2.type = 'sine'; o2.frequency.setValueAtTime(freq * harm, t);
      g2.gain.setValueAtTime(0.001, t);
      g2.gain.linearRampToValueAtTime(vol * 0.35, t + 0.01);
      g2.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.72);
      o2.connect(g2); g2.connect(dest || musicGain);
      o2.start(t); o2.stop(t + dur + 0.02);
    }
  }

  function scheduleLead(t, style, noteMidi, dur, vol) {
    const f = midi(noteMidi);
    if (style === 'bell') tone(t, f, dur * 1.4, vol, 'sine', 0, 2);
    else if (style === 'marimba') tone(t, f, dur * 0.85, vol * 1.15, 'triangle', 2600, 3);
    else if (style === 'steel') tone(t, f, dur * 1.1, vol, 'sine', 0, 2);
    else tone(t, f, dur * 0.95, vol * 0.75, 'sawtooth', 1750, 0);
  }

  function scheduleSongStep(t, step) {
    if (!state || !state.theme) return;
    const theme = state.theme;
    const song = theme.song;
    const bar = Math.floor(step / 16) % 4;
    const s = step % 16;
    const spb = 60 / state.bpm;
    const sec = state.section;

    if (sec === 'cooldown') {
      if (s === 0) {
        song.chords[bar].forEach(m => tone(t, midi(m), spb * 3.8, 0.06, 'sine', 1200, 0));
      }
      if (s === 0 || s === 8) {
        const n = song.chords[bar][s === 0 ? 2 : 0] + 12;
        tone(t, midi(n), spb * 1.9, 0.055, 'sine', 0, 2);
      }
      return;
    }

    const warm = sec === 'warmup';
    const high = sec === 'freeze';

    // Trummor per bana
    if (theme.id === 'winter') {
      if (warm ? (s === 0 || s === 8) : (s % 4 === 0 || (high && s === 14))) kick(t, warm ? 0.24 : 0.38);
      if (!warm && (s === 4 || s === 12)) clap(t, high ? 0.17 : 0.12);
      if (s % 2 === 0) sleigh(t, warm ? 0.032 : (high ? 0.075 : 0.052));
    } else if (theme.id === 'meadow') {
      if (warm ? (s === 0 || s === 8) : (s === 0 || s === 6 || s === 8 || s === 14)) kick(t, warm ? 0.22 : 0.36);
      if (!warm && (s === 4 || s === 12)) clap(t, high ? 0.17 : 0.13);
      if (s % 2 === 1) noiseHit(t, 'bandpass', 4200, 1.2, 0.04, warm ? 0.025 : 0.045);
    } else if (theme.id === 'beach') {
      if (warm ? (s === 0 || s === 8) : (s % 4 === 0)) kick(t, warm ? 0.24 : 0.36);
      if (!warm && (s === 3 || s === 6 || s === 11 || s === 14)) noiseHit(t, 'bandpass', 2200, 2.0, 0.07, 0.09);
      if (!warm && high && (s === 4 || s === 12)) clap(t, 0.14);
      noiseHit(t, 'highpass', 5800, 0.8, 0.028, s % 2 === 0 ? 0.035 : 0.018);
    } else {
      // space disco
      if (warm ? (s === 0 || s === 8) : (s % 4 === 0)) kick(t, warm ? 0.26 : 0.44);
      if (!warm && (s === 4 || s === 12)) { noiseHit(t, 'bandpass', 1800, 1.0, 0.11, 0.11); clap(t, high ? 0.16 : 0.12); }
      if (!warm && s % 4 === 2) noiseHit(t, 'highpass', 6200, 0.6, 0.12, high ? 0.07 : 0.05);
    }

    // Ackord-pad / komp
    if (s === 0) {
      song.chords[bar].forEach(m => tone(t, midi(m), spb * 3.6, warm ? 0.05 : 0.042, 'triangle', 1200, 0));
    } else if (!warm && theme.id === 'beach' && (s === 6 || s === 10 || s === 14)) {
      song.chords[bar].forEach(m => tone(t, midi(m), spb * 0.35, 0.04, 'triangle', 1800, 0));
    }

    // Bas
    const bMidi = song.bass[bar];
    if (theme.id === 'space' && !warm) {
      if (s % 2 === 0) tone(t, midi(s % 4 === 2 ? bMidi + 12 : bMidi), spb * 0.42, 0.17, 'sawtooth', 620, 0);
    } else if (theme.id === 'beach' && !warm) {
      if (s === 0 || s === 3 || s === 6 || s === 8 || s === 11 || s === 14) tone(t, midi(bMidi), spb * 0.48, 0.19, 'triangle', 750, 0);
    } else if (s === 0 || (!warm && s === 8)) {
      tone(t, midi(bMidi), spb * (warm ? 1.8 : 0.9), 0.18, 'triangle', 680, 0);
    }

    // Melodi / Rymd-arpeggio
    if (theme.id === 'space' && !warm && s % 2 === 0) {
      const ch = song.chords[bar];
      const arp = ch[(s / 2) % ch.length] + 12;
      tone(t, midi(arp), spb * 0.35, 0.048, 'triangle', 2600, 0);
    }
    const melNote = song.mel[bar][s];
    if (melNote && (!warm || s === 0 || s === 8)) {
      scheduleLead(t, song.lead, melNote, spb * (warm ? 1.1 : 0.52), warm ? 0.08 : (high ? 0.11 : 0.095));
    }
  }

  function playSfx(kind) {
    if (!state || state.mode !== 'beat' || state.muted || !audioCtx) return;
    const t = audioCtx.currentTime + 0.01;
    if (kind === 'tick') tone(t, midi(76), 0.1, 0.16, 'triangle', 0, 0, sfxGain);
    else if (kind === 'go') [72, 76, 79, 84].forEach((m, i) => tone(t + i * 0.055, midi(m), 0.24, 0.16, 'triangle', 0, 2, sfxGain));
    else if (kind === 'cue') tone(t, midi(88), 0.09, 0.11, 'sine', 0, 0, sfxGain);
    else if (kind === 'freeze') {
      const ch = (state.theme && state.theme.song.freezeChord) || [79, 83, 86, 91];
      ch.forEach((m, i) => tone(t + i * 0.02, midi(m), 0.65, 0.13, 'sine', 0, 2, sfxGain));
    } else if (kind === 'melt') {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(720, t);
      o.frequency.exponentialRampToValueAtTime(160, t + 0.9);
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.95);
      o.connect(g); g.connect(sfxGain);
      o.start(t); o.stop(t + 1.0);
    } else if (kind === 'fake') {
      [64, 71, 76].forEach((m, i) => tone(t + i * 0.05, midi(m), 0.16, 0.16, 'triangle', 0, 0, sfxGain));
    } else if (kind === 'resume') {
      [72, 79].forEach((m, i) => tone(t + i * 0.06, midi(m), 0.18, 0.14, 'triangle', 0, 0, sfxGain));
    } else if (kind === 'done') {
      [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => tone(t + i * 0.075, midi(m), 0.48, 0.15, 'triangle', 0, 2, sfxGain));
    }
  }

  function setMusicActive(on) {
    if (!audioCtx || !musicGain) return;
    const t = audioCtx.currentTime;
    musicGain.gain.cancelScheduledValues(t);
    const target = (on && state && !state.muted) ? 0.85 : 0.0001;
    musicGain.gain.setTargetAtTime(target, t, on ? 0.03 : 0.015);
    if (on) nextNoteTime = Math.max(nextNoteTime, t + 0.03);
  }

  function startScheduler() {
    stopScheduler();
    if (!audioCtx || !state || state.mode !== 'beat') return;
    nextNoteTime = audioCtx.currentTime + 0.05;
    schedTimer = setInterval(() => {
      if (!state || !state.running || state.paused || state.mode !== 'beat') return;
      if (state.eventActive) { nextNoteTime = audioCtx.currentTime + 0.06; return; }
      const stepDur = (60 / state.bpm) / 4;
      while (nextNoteTime < audioCtx.currentTime + 0.12) {
        if (stepIdx % 4 === 0 && nextNoteTime >= audioCtx.currentTime - 0.04) {
          state.beatPulseAt = performance.now();
        }
        scheduleSongStep(nextNoteTime, stepIdx);
        nextNoteTime += stepDur;
        stepIdx++;
      }
    }, 25);
  }

  function stopScheduler() {
    if (schedTimer) { clearInterval(schedTimer); schedTimer = null; }
  }

  /* --- LOKAL LJUDFIL (valfri) --- */
  let localAudioEl = null, localFileUrl = '', localFileName = '';
  function clearLocalFile() {
    if (localAudioEl) { try { localAudioEl.pause(); } catch (e) {} localAudioEl = null; }
    if (localFileUrl) { try { URL.revokeObjectURL(localFileUrl); } catch (e) {} localFileUrl = ''; }
    localFileName = '';
  }

  /* --- WAKE LOCK (så skärmen inte slocknar under AirPlay) --- */
  let wakeLock = null;
  async function reqWakeLock() {
    try {
      if ('wakeLock' in navigator && navigator.wakeLock && navigator.wakeLock.request) {
        wakeLock = await navigator.wakeLock.request('screen');
      }
    } catch (e) {}
  }
  function relWakeLock() {
    try { if (wakeLock) { wakeLock.release(); wakeLock = null; } } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && state && state.running && !state.done) reqWakeLock();
  });

  /* --- TAPPA I TAKT --- */
  let tapTimes = [], tapDotTimer = null;
  function registerTap() {
    const now = performance.now();
    if (tapTimes.length && now - tapTimes[tapTimes.length - 1] > 2000) tapTimes = [];
    tapTimes.push(now);
    if (tapTimes.length > 6) tapTimes.shift();
    if (tapTimes.length >= 2) {
      let sum = 0;
      for (let i = 1; i < tapTimes.length; i++) sum += tapTimes[i] - tapTimes[i - 1];
      const bpm = Math.max(75, Math.min(165, Math.round(60000 / (sum / (tapTimes.length - 1)))));
      prefs.ownBpm = bpm;
      savePrefs();
      if (state && state.mode === 'own') {
        state.bpm = bpm;
        state.beatPhase = 0;
        const ov = document.getElementById('dance-overlay');
        if (ov) ov.style.setProperty('--beat-s', (60 / bpm).toFixed(3) + 's');
        const btn = document.getElementById('dn-hud-tap');
        if (btn) btn.textContent = `🎵 Takt: ${bpm}`;
      }
    }
    const lbl = document.getElementById('dn-bpm-lbl');
    if (lbl) lbl.textContent = `${prefs.ownBpm} BPM`;
    const dot = document.getElementById('dn-tap-dot');
    if (dot) {
      dot.classList.add('lit');
      clearTimeout(tapDotTimer);
      tapDotTimer = setTimeout(() => dot.classList.remove('lit'), 140);
    }
  }

  /* --- PASS-BYGGARE --- */
  function buildMovePool(list) {
    const out = [];
    shuf(list).forEach(k => {
      if (k === 'spin' && out[out.length - 1] === 'spin') return;
      out.push(k);
    });
    return out;
  }

  function sectionAt(elapsed, dur) {
    const p = dur === 120
      ? { w: 20, d: 72, f: 105 }
      : { w: 45, d: 165, f: 255 };
    if (elapsed < p.w) return 'warmup';
    if (elapsed < p.d) return 'dance';
    if (elapsed < p.f) return 'freeze';
    return 'cooldown';
  }

  const SECTION_LABEL = {
    warmup: '🔥 Uppvärmning',
    dance: '💃 Dansparty',
    freeze: '🧊 Frysdans',
    cooldown: '🌙 Nedvarvning'
  };

  /* --- KÖRANDE TILLSTÅND --- */
  let state = null, rafId = 0, lastFrame = 0, hudTimer = null, cfTimer = null;

  function pickNextMove(section, prevId) {
    if (section === 'cooldown') return 'cooldown';
    if (!state.pools[section] || !state.pools[section].length) {
      const src = section === 'warmup' ? state.theme.warmup : state.theme.main;
      state.pools[section] = buildMovePool(src);
    }
    let id = state.pools[section].shift();
    if (id === prevId && state.pools[section].length) {
      state.pools[section].push(id);
      id = state.pools[section].shift();
    }
    if (id === 'spin' && prevId === 'spin') id = 'sidestep';
    return id || 'sidestep';
  }

  function triggerEvent(kind, durSec) {
    if (!state || state.eventActive || state.section === 'cooldown') return;
    state.eventActive = kind;
    state.eventLeft = durSec;
    if (kind === 'freeze') {
      let pose = pick(state.theme.poses);
      if (pose === state.lastPose) pose = pick(state.theme.poses);
      state.lastPose = pose;
      state.freezePose = pose;
      state.freezePoseIdx = rnd(7);
      if (state.mode === 'beat') { setMusicActive(false); playSfx('freeze'); }
      if (state.mode === 'own' && localAudioEl) try { localAudioEl.pause(); } catch (e) {}
    } else if (kind === 'melt') {
      if (state.mode === 'beat') { setMusicActive(false); playSfx('melt'); }
      if (state.mode === 'own' && localAudioEl) try { localAudioEl.pause(); } catch (e) {}
    } else if (kind === 'fake') {
      if (state.mode === 'beat') { setMusicActive(false); }
      if (state.mode === 'own' && localAudioEl) try { localAudioEl.pause(); } catch (e) {}
    }
    updateOverlayDom();
  }

  function endEvent() {
    if (!state || !state.eventActive) return;
    const was = state.eventActive;
    state.eventActive = null;
    state.eventLeft = 0;
    if (was === 'fake') {
      state.flashBanner = { big: '😜 LURAD!', sub: 'Kör vidare!', left: 1.4 };
      if (state.mode === 'beat') { setMusicActive(true); playSfx('fake'); }
    } else {
      state.flashBanner = { big: '🎶 KÖR!', sub: 'Bra fryst!', left: 0.9 };
      if (state.mode === 'beat') { setMusicActive(true); playSfx('resume'); }
    }
    if (state.mode === 'own' && localAudioEl && !state.paused) {
      localAudioEl.play().catch(() => {});
    }
    state.nextAutoEvent = 9 + rnd(7);
    updateOverlayDom();
  }

  function advanceMove() {
    state.curMoveId = state.nextMoveId;
    state.nextMoveId = pickNextMove(state.section, state.curMoveId);
    state.moveBeatIdx = 0;
    state.curMoveTotalBeats = (MOVES[state.curMoveId] || MOVES.sidestep).beats;
    updateOverlayDom();
  }

  function spawnConfettiBurst() {
    const ov = document.getElementById('dance-overlay');
    if (!ov) return;
    const icons = ['🎉', '⭐', '✨', '💖', '🌟', '🎈', '🎊'];
    for (let i = 0; i < 34; i++) {
      const el = document.createElement('div');
      el.className = 'dn-cf';
      el.textContent = pick(icons);
      el.style.left = (2 + rnd(96)) + '%';
      el.style.animationDelay = (rnd(55) * 15) + 'ms';
      el.style.animationDuration = (1.6 + rnd(10) * 0.14) + 's';
      ov.appendChild(el);
      setTimeout(() => el.remove(), 3400);
    }
  }

  function finishDance() {
    state.done = true;
    state.running = false;
    state.eventActive = null;
    stopScheduler();
    if (state.mode === 'beat') { setMusicActive(false); playSfx('done'); }
    if (localAudioEl) { try { localAudioEl.pause(); } catch (e) {} }
    if (typeof burst === 'function') burst();
    spawnConfettiBurst();
    cfTimer = setInterval(spawnConfettiBurst, 2200);
    updateOverlayDom();
  }

  function updateOverlayDom() {
    const ov = document.getElementById('dance-overlay');
    if (!ov || !state) return;

    ov.classList.toggle('dn-freeze-frame', state.eventActive === 'freeze');
    ov.classList.toggle('dn-melt-frame', state.eventActive === 'melt');
    ov.classList.toggle('dn-cooldown', state.section === 'cooldown' && !state.done);

    const fill = document.getElementById('dn-energy-fill');
    if (fill) fill.style.width = Math.min(100, (state.elapsed / state.dur) * 100).toFixed(2) + '%';

    const pill = document.getElementById('dn-sec-pill');
    if (pill) pill.textContent = state.done ? '🎉 Klar!' : (SECTION_LABEL[state.section] || '');

    const move = MOVES[state.curMoveId] || MOVES.sidestep;
    const nextMove = MOVES[state.nextMoveId] || MOVES.clap;

    const titleEl = document.getElementById('dn-mv-title');
    const hintEl = document.getElementById('dn-mv-hint');
    if (titleEl && hintEl) {
      if (state.section === 'cooldown' && !state.done) {
        const inhale = (state.elapsed % 8) < 4;
        titleEl.textContent = inhale ? '🫧 ANDAS IN…' : '💨 BLÅS UT…';
        hintEl.textContent = inhale ? 'Stort som en ballong!' : 'Långsamt och mjukt';
      } else if (state.done) {
        titleEl.textContent = '🎉 GRYMT DANSAT!';
        hintEl.textContent = 'Alla klarade hela lektionen tillsammans!';
      } else {
        titleEl.textContent = `${move.ico} ${move.lbl}`;
        hintEl.textContent = move.hint;
      }
    }

    const cueL = document.getElementById('dn-cue-l'), cueR = document.getElementById('dn-cue-r');
    if (cueL && cueR) {
      cueL.textContent = state.eventActive ? '🧊' : move.cue[0];
      cueR.textContent = state.eventActive ? '🧊' : move.cue[1];
    }

    const movers = ov.querySelectorAll('.dn-mover');
    movers.forEach((m, idx) => {
      const prop = m.querySelector('.dn-head-prop');
      if (prop) prop.textContent = (!state.done && !state.eventActive && move.head) ? move.head : '';
      if (state.done) m.className = 'dn-mover dn-mv-celebrate';
      else if (state.eventActive === 'freeze') m.className = `dn-mover dn-frozen dn-fz-${(state.freezePoseIdx + idx) % 7}`;
      else if (state.eventActive === 'melt') m.className = 'dn-mover dn-melt';
      else if (state.eventActive === 'fake') m.className = 'dn-mover dn-frozen dn-fz-2';
      else if (state.paused || state.intro > 0) m.className = 'dn-mover dn-mv-cooldown';
      else m.className = `dn-mover dn-mv-${state.curMoveId}`;
    });

    const br = document.getElementById('dn-breath-ring');
    if (br) br.style.display = (state.section === 'cooldown' && !state.done) ? 'block' : 'none';

    const curI = document.getElementById('dn-cur-ico'), curL = document.getElementById('dn-cur-lbl');
    if (curI && curL) { curI.textContent = move.ico; curL.textContent = move.lbl; }
    const nxtI = document.getElementById('dn-nxt-ico'), nxtL = document.getElementById('dn-nxt-lbl');
    if (nxtI && nxtL) {
      const showNext = state.section !== 'cooldown' && !state.done;
      nxtI.textContent = showNext ? nextMove.ico : '🎉';
      nxtL.textContent = showNext ? nextMove.lbl : 'Snart mål!';
    }

    const ban = document.getElementById('dn-banner');
    if (ban) {
      if (state.intro > 0) {
        const n = Math.ceil(state.intro);
        ban.innerHTML = `<div class="dn-banner-box"><div class="dn-banner-big">${n > 0 ? n : 'KÖR!'}</div><div class="dn-banner-sub">Sträck ut armarna – hitta din egen plats!</div></div>`;
      } else if (state.eventActive === 'freeze') {
        ban.innerHTML = `<div class="dn-banner-box" style="border-color:#7dd3fc"><div class="dn-banner-big">🧊 FRYS!</div><div class="dn-banner-sub">${esc(state.freezePose)}</div></div>`;
      } else if (state.eventActive === 'melt') {
        ban.innerHTML = `<div class="dn-banner-box" style="border-color:#f0abfc"><div class="dn-banner-big">🫠 SMÄLT!</div><div class="dn-banner-sub">Sakta ner mot golvet…</div></div>`;
      } else if (state.eventActive === 'fake') {
        ban.innerHTML = `<div class="dn-banner-box" style="border-color:#7dd3fc"><div class="dn-banner-big">🧊 FRYS!</div></div>`;
      } else if (state.flashBanner) {
        ban.innerHTML = `<div class="dn-banner-box" style="border-color:#ffd166"><div class="dn-banner-big">${esc(state.flashBanner.big)}</div><div class="dn-banner-sub">${esc(state.flashBanner.sub)}</div></div>`;
      } else if (state.paused) {
        ban.innerHTML = `<div class="dn-banner-box"><div class="dn-banner-big">⏸ PAUS</div><div class="dn-banner-sub">Ta lite vatten – fortsätt när ni är redo!</div></div>`;
      } else {
        ban.innerHTML = '';
      }
    }

    const doneBox = document.getElementById('dn-done-wrap');
    if (doneBox) doneBox.style.display = state.done ? 'flex' : 'none';

    const pBtn = document.getElementById('dn-hud-pause');
    if (pBtn) pBtn.textContent = state.paused ? '▶ Fortsätt' : '⏸ Pausa';
    const mBtn = document.getElementById('dn-hud-mute');
    if (mBtn) mBtn.textContent = state.muted ? '🔇 Ljud av' : '🔊 Ljud på';
  }

  function updateBeatDots() {
    const ov = document.getElementById('dance-overlay');
    if (!ov || !state) return;
    const activeBeat = state.beatIdx % 4;
    const rem = state.curMoveTotalBeats - state.moveBeatIdx;
    const isAlert = !state.eventActive && state.section !== 'cooldown' && !state.done && rem <= 4 && rem > 0;
    for (let i = 0; i < 4; i++) {
      const d = document.getElementById('dn-dot-' + i);
