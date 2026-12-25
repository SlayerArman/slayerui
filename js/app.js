window.addEventListener('DOMContentLoaded', () => {
  /* ----------------------------------------------------------------------
     TOAST & CLIPBOARD
     ---------------------------------------------------------------------- */
  function showToast(msg) {
    const wrap = document.getElementById('globalToasts');
    const el = document.createElement('div');
    el.className = 'pointer-events-auto px-4 py-2.5 rounded-xl bg-[#25134D] text-[#F2E9FF] border border-[#9D71E8]/50 font-mono text-xs shadow-xl flex items-center gap-2.5 transition-all duration-300 translate-y-2 opacity-0';
    el.innerHTML = `<span class="w-2 h-2 rounded-full bg-[#9D71E8] shrink-0"></span><span>${msg}</span>`;
    wrap.appendChild(el);
    requestAnimationFrame(() => el.classList.remove('translate-y-2', 'opacity-0'));
    setTimeout(() => { el.classList.add('translate-y-2', 'opacity-0'); setTimeout(() => el.remove(), 280); }, 2000);
  }

  function copyText(text, msg) {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(msg); } catch { showToast('Copy failed'); }
    document.body.removeChild(ta);
  }

  function fitCanvasToStage(canvas, stage, context) {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * scale);
    const pixelHeight = Math.round(height * scale);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    context.setTransform(scale, 0, 0, scale, 0, 0);
    return { width, height };
  }

  /* ----------------------------------------------------------------------
     BOOKMARKS
     ---------------------------------------------------------------------- */
  let saved = new Set(JSON.parse(localStorage.getItem('SLAYERed') || '[]'));
  function syncSaved() {
    localStorage.setItem('SLAYER_saved', JSON.stringify([...saved]));
    document.querySelectorAll('.saved-cnt').forEach(el => el.textContent = saved.size);
  }
  syncSaved();

  /* ----------------------------------------------------------------------
     7 SECTIONS & ALL 76 LIVE ELEMENTS
     ---------------------------------------------------------------------- */
  const sectionsMeta = [
    { id:'sec-01', num:'01', title:'Button Hover & Click Micro-Interactions', sub:'15 Elements' },
    { id:'sec-02', num:'02', title:'Text Hover & Kinetic Typography', sub:'14 Elements' },
    { id:'sec-03', num:'03', title:'Cursor, Pointer & Trackpad Physics', sub:'8 Isolated Trackpads' },
    { id:'sec-04', num:'04', title:'Cards, Media & Selection Patterns', sub:'12 Elements' },
    { id:'sec-05', num:'05', title:'UI/UX Components & Micro-Patterns', sub:'11 Elements' },
    { id:'sec-06', num:'06', title:'Visual Design Systems & Layout Architecture', sub:'8 Interactive Labs' },
    { id:'sec-07', num:'07', title:'Scroll, Page Transitions & Ambient Effects', sub:'8 Elements' },
  ];

  const elements = [
    // ==================== SECTION 01 (01–15) ====================
    { id:'01', sec:'sec-01', name:'Slide Fill Wipe', badge:'Hover', tags:'hover',
      stage:`<button class="btn-01 px-6 py-2.5 rounded-lg font-medium text-sm">Explore Atlas</button>`,
      code:`.btn-01 { position:relative; overflow:hidden; border:1.5px solid #9D71E8; z-index:1; }\n.btn-01::before { content:''; position:absolute; inset:0; background:#6A2FC8; transform:translateX(-101%); transition:transform .36s cubic-bezier(.22,1,.36,1); z-index:-1; }\n.btn-01:hover::before { transform:translateX(0); }` },
    { id:'02', sec:'sec-01', name:'Radial Circle Expand', badge:'Hover', tags:'hover',
      stage:`<button class="btn-02 px-6 py-2.5 rounded-full font-medium text-sm">Launch Orbit</button>`,
      code:`.btn-02::before { content:''; position:absolute; left:50%; top:50%; width:14px; height:14px; border-radius:50%; background:linear-gradient(135deg,#6A2FC8,#9D71E8); transform:translate(-50%,-50%) scale(0); transition:transform .48s; z-index:-1; }\n.btn-02:hover::before { transform:translate(-50%,-50%) scale(20); }` },
    { id:'03', sec:'sec-01', name:'Column Blinds Shutter', badge:'Hover', tags:'hover',
      stage:`<button class="btn-03 px-6 py-2.5 rounded-lg font-medium text-sm"><span class="bl"></span><span class="bl"></span><span class="bl"></span><span class="bl"></span>Open Shutter</button>`,
      code:`.btn-03 .bl { position:absolute; top:0; bottom:0; width:26%; background:#6A2FC8; transform:scaleY(0); transition:transform .34s; }\n.btn-03:hover .bl { transform:scaleY(1); }` },
    { id:'04', sec:'sec-01', name:'Conic Gradient Border Spin', badge:'Ambient', tags:'ambient hover',
      stage:`<div class="btn-04-wrap inline-block"><button class="btn-04-in px-6 py-2.5 font-medium text-sm">Orbital Rim</button></div>`,
      code:`@property --ca { syntax:'<angle>'; initial-value:0deg; inherits:false; }\n@keyframes spin-ca { to { --ca:360deg; } }\n.wrap { padding:2px; border-radius:999px; background:conic-gradient(from var(--ca),#25134D,#6A2FC8,#9D71E8,#F2E9FF,#6A2FC8); animation:spin-ca 2.6s linear infinite; }` },
    { id:'05', sec:'sec-01', name:'SVG Stroke Dash Revolve', badge:'Hover', tags:'hover',
      stage:`<button class="btn-05 px-6 py-2.5 rounded-md font-mono text-xs uppercase tracking-wider"><svg viewBox="0 0 180 44" preserveAspectRatio="none"><rect x="1" y="1" width="178" height="42" rx="6"/></svg>Trace Outline</button>`,
      code:`.btn-05 rect { fill:none; stroke:#9D71E8; stroke-width:2.2; stroke-dasharray:460; stroke-dashoffset:460; transition:stroke-dashoffset .6s; }\n.btn-05:hover rect { stroke-dashoffset:0; }` },
    { id:'06', sec:'sec-01', name:'Magnetic Cursor Pull', badge:'Move', tags:'move hover',
      stage:`<div id="st06" class="w-full h-full flex items-center justify-center"><button id="b06" class="px-6 py-2.5 rounded-full bg-[#6A2FC8] text-[#F2E9FF] font-medium text-sm shadow-lg transition-transform duration-150"><span id="t06" class="inline-block transition-transform duration-150">Pull Closer</span></button></div>`,
      code:`stage.addEventListener('mousemove', e => {\n  const r = btn.getBoundingClientRect();\n  btn.style.transform = \`translate(\${(e.clientX-(r.left+r.width/2))*.32}px,\${(e.clientY-(r.top+r.height/2))*.32}px)\`;\n});` },
    { id:'07', sec:'sec-01', name:'3D Tactile Mechanical Push', badge:'Click', tags:'click',
      stage:`<button class="btn-07 px-6 py-2.5 rounded-xl font-semibold text-sm">Press Switch</button>`,
      code:`.btn-07 { background:linear-gradient(180deg,#9D71E8,#6A2FC8); box-shadow:0 6px 0 #25134D; }\n.btn-07:active { transform:translateY(5px); box-shadow:0 1px 0 #25134D; }` },
    { id:'08', sec:'sec-01', name:'Holographic Shimmer Sweep', badge:'Hover', tags:'hover',
      stage:`<button class="btn-08 px-6 py-2.5 rounded-lg font-medium text-sm">Specular Sheen</button>`,
      code:`.btn-08::after { content:''; position:absolute; top:-50%; left:-120%; width:65%; height:200%; transform:skewX(-22deg); background:linear-gradient(105deg,transparent 20%,rgba(242,233,255,.55) 50%,transparent 80%); transition:left .65s; }\n.btn-08:hover::after { left:150%; }` },
    { id:'09', sec:'sec-01', name:'Particle Spark Burst', badge:'Click', tags:'click',
      stage:`<div id="st09" class="w-full h-full flex items-center justify-center"><button id="b09" class="relative z-10 px-6 py-2.5 rounded-lg bg-[#6A2FC8] text-[#F2E9FF] font-medium text-sm active:scale-95 transition">Click to Burst</button></div>`,
      code:`// Emit 18 violet/lilac sparks radially using Math.cos & Math.sin` },
    { id:'10', sec:'sec-01', name:'Liquid Gooey Morph', badge:'Hover', tags:'hover',
      stage:`<div class="goo-wrap"><div class="relative z-10 px-5 py-2.5 rounded-full bg-[#6A2FC8] text-[#F2E9FF] text-sm font-medium">Liquid Pill</div><div class="goo-sat"></div></div>`,
      code:`.goo-wrap { filter:url(#goo10); }\n.goo-wrap:hover .goo-sat { transform:translateX(38px); }` },
    { id:'11', sec:'sec-01', name:'Icon Slide & Label Swap', badge:'Hover', tags:'hover',
      stage:`<button class="btn-11 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full panel text-sm font-medium"><span>View Specs</span><span class="ic-box text-[#9D71E8]"><svg class="ic-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14m-6-6 6 6-6 6"/></svg><svg class="ic-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></button>`,
      code:`.ic-2 { transform:translateX(-130%); }\n.btn:hover .ic-1 { transform:translateX(130%); } .btn:hover .ic-2 { transform:translateX(0); }` },
    { id:'12', sec:'sec-01', name:'Origin-Aware Ripple Click', badge:'Click', tags:'click',
      stage:`<button id="b12" class="relative overflow-hidden px-6 py-2.5 rounded-lg bg-[#6A2FC8] text-[#F2E9FF] font-medium text-sm select-none">Click Anywhere</button>`,
      code:`rip.style.left = (e.clientX - r.left - sz/2) + 'px'; rip.style.top = (e.clientY - r.top - sz/2) + 'px';` },
    { id:'13', sec:'sec-01', name:'Liquid Glass Glow Pill', badge:'Move', tags:'move hover',
      stage:`<button id="b13" class="btn-13 px-7 py-2.5 rounded-full font-medium text-sm">Glide Across Pill</button>`,
      code:`btn.style.setProperty('--lx', e.clientX - r.left + 'px'); btn.style.setProperty('--ly', e.clientY - r.top + 'px');` },
    { id:'14', sec:'sec-01', name:'Submit-to-Spinner-to-Check Morph', badge:'Click', tags:'click ui',
      stage:`<button id="b14" class="h-10 w-36 rounded-full bg-[#6A2FC8] text-[#F2E9FF] font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2">Submit</button>`,
      code:`// Morph width to 40px spinner -> expand to #9D71E8 Saved ✓ -> Reset` },
    { id:'15', sec:'sec-01', name:'Split-Button Action Reveal', badge:'Click', tags:'click ui',
      stage:`<div class="relative inline-flex rounded-lg shadow-md"><button class="px-4 py-2 rounded-l-lg bg-[#6A2FC8] text-[#F2E9FF] text-xs font-medium">Deploy</button><button id="b15" class="px-2.5 py-2 rounded-r-lg bg-[#25134D] text-[#D1B8FF] text-xs border-l border-[#D1B8FF]/20">▾</button><div id="m15" class="absolute right-0 top-full mt-1.5 w-36 rounded-xl bg-[#25134D] text-[#F2E9FF] border border-[#D1B8FF]/20 p-1 shadow-xl opacity-0 scale-95 pointer-events-none transition-all duration-150 z-20 text-xs"><div class="px-2.5 py-1.5 rounded hover:bg-[#6A2FC8]/40 cursor-pointer">Preview URL</div><div class="px-2.5 py-1.5 rounded hover:bg-[#6A2FC8]/40 cursor-pointer">Rollback</div></div></div>`,
      code:`.menu.open { opacity:1; transform:scale(1); pointer-events:auto; }` },

    // ==================== SECTION 02 (16–29) ====================
    { id:'16', sec:'sec-02', name:'Double Text Vertical Roll', badge:'Hover', tags:'hover',
      stage:`<div class="t-roll font-display font-bold text-2xl tracking-tight"><span>SLAYER</span><span>SLAYER</span></div>`,
      code:`.t-roll span:last-child { position:absolute; top:100%; color:#9D71E8; }\n.t-roll:hover span { transform:translateY(-100%); }` },
    { id:'17', sec:'sec-02', name:'Matrix / Decipher Scramble', badge:'Hover', tags:'hover',
      stage:`<span id="t17" data-v="SLAYER_303" class="font-mono text-xl font-medium text-[#D1B8FF] cursor-pointer tracking-wider">ORCHID_604</span>`,
      code:`// Cycle unresolved characters through cipher alphabet on hover` },
    { id:'18', sec:'sec-02', name:'Center-Out Underline', badge:'Hover', tags:'hover',
      stage:`<span class="t-ul font-serif italic text-4xl">Editorial Line</span>`,
      code:`.t-ul::after { left:50%; transform:translateX(-50%) scaleX(0); transition:transform .34s; }\n.t-ul:hover::after { transform:translateX(-50%) scaleX(1); }` },
    { id:'19', sec:'sec-02', name:'Marker Highlight Sweep', badge:'Hover', tags:'hover',
      stage:`<span class="t-mark font-serif italic text-3xl">Highlighted</span>`,
      code:`.t-mark::before { background:#6A2FC8; transform:scaleX(0) skewX(-9deg); transform-origin:left; }\n.t-mark:hover::before { transform:scaleX(1) skewX(-9deg); }` },
    { id:'20', sec:'sec-02', name:'Metallic Orchid Text Shine', badge:'Ambient', tags:'ambient',
      stage:`<span class="t-shine font-display font-extrabold text-3xl tracking-wide">MOONLIT</span>`,
      code:`.t-shine { background:linear-gradient(110deg,#6A2FC8 28%,#D1B8FF 46%,#F2E9FF 52%,#9D71E8 68%); background-size:250% auto; -webkit-background-clip:text; color:transparent; animation:shine-t 3s linear infinite; }` },
    { id:'21', sec:'sec-02', name:'Chromatic Glitch Split', badge:'Hover', tags:'hover',
      stage:`<span class="t-glitch font-mono text-2xl font-bold tracking-widest" data-text="SIGNAL">SIGNAL</span>`,
      code:`.t-glitch:hover::before { color:#9D71E8; animation:g1 .24s steps(2) infinite; }\n.t-glitch:hover::after { color:#D1B8FF; animation:g2 .24s steps(2) infinite; }` },
    { id:'22', sec:'sec-02', name:'Kinetic Weight & Tracking', badge:'Hover', tags:'hover',
      stage:`<span class="t-kin font-sans text-2xl">KINETIC</span>`,
      code:`.t-kin:hover { font-weight:700; letter-spacing:.16em; color:#9D71E8; }` },
    { id:'23', sec:'sec-02', name:'Hollow Stroke-to-Solid Fill', badge:'Hover', tags:'hover',
      stage:`<span class="t-hol font-display font-extrabold text-3xl" data-text="VIOLET">VIOLET</span>`,
      code:`.t-hol { color:transparent; -webkit-text-stroke:1.3px #9D71E8; }\n.t-hol::before { color:#F2E9FF; clip-path:inset(100% 0 0 0); }\n.t-hol:hover::before { clip-path:inset(0 0 0 0); }` },
    { id:'24', sec:'sec-02', name:'Staggered Letter Wave', badge:'Hover', tags:'hover',
      stage:`<div id="t24" class="t-wave font-display font-bold text-2xl"></div>`,
      code:`// Wrap each letter in <span> with staggered transition-delay` },
    { id:'25', sec:'sec-02', name:'Editorial Bracket Reveal', badge:'Hover', tags:'hover',
      stage:`<span class="t-brk font-mono text-lg"><span class="b bl">[</span>ATLAS_025<span class="b br">]</span></span>`,
      code:`.bl { transform:translateX(10px); opacity:0; } .br { transform:translateX(-10px); opacity:0; }\n.t-brk:hover .b { opacity:1; transform:translateX(0); }` },
    { id:'26', sec:'sec-02', name:'Blur-to-Crisp Focus Reveal', badge:'Hover', tags:'hover',
      stage:`<span class="t-blur font-serif italic text-4xl text-[#D1B8FF]">Razor Sharp</span>`,
      code:`.t-blur { filter:blur(5px); opacity:.55; }\n.t-blur:hover { filter:blur(0); opacity:1; }` },
    { id:'27', sec:'sec-02', name:'Typewriter & Blinking Caret', badge:'Click', tags:'click ambient',
      stage:`<div class="flex flex-col items-center gap-3"><div class="font-mono text-xs"><span id="tw27"></span><span class="tw-bar"></span></div><button id="b27" class="px-3 py-1 rounded-md panel font-mono text-[10px] text-[#D1B8FF]">↻ Replay</button></div>`,
      code:`setInterval(() => { out.textContent += str[i++]; }, 55);` },
    { id:'28', sec:'sec-02', name:'Wavy SVG Squiggle Underline', badge:'Hover', tags:'hover',
      stage:`<span class="t-squiggle font-serif italic text-3xl">Sine Underline</span>`,
      code:`.t-squiggle:hover { animation:wave-slide .55s linear infinite; }` },
    { id:'29', sec:'sec-02', name:'Rotating Circular Stamp Text', badge:'Hover', tags:'ambient hover',
      stage:`<svg class="stamp-rot w-28 h-28" viewBox="0 0 120 120"><defs><path id="cp29" d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"/></defs><text fill="#D1B8FF" font-size="10.5" font-family="JetBrains Mono" letter-spacing="2.8"><textPath href="#cp29">SLAYER UI • DESIGN ATLAS •</textPath></text><circle cx="60" cy="60" r="6" fill="#6A2FC8"/></svg>`,
      code:`.stamp-rot { animation:spin-slow 12s linear infinite; }\n.stamp-rot:hover { animation-play-state:paused; transform:scale(1.1); }` },

    // ==================== SECTION 03 (30–37) ====================
    { id:'30', sec:'sec-03', name:'Dot & Lagging Ring Follower', badge:'Move', tags:'move',
      stage:`<div id="st30" class="w-full h-44 flex items-center justify-center cursor-none select-none"><div id="tg30" class="px-4 py-2 rounded-lg panel font-mono text-xs text-[#D1B8FF]">Hover Target</div><div id="d30" class="pointer-events-none absolute w-2 h-2 rounded-full bg-[#F2E9FF] -translate-x-1/2 -translate-y-1/2 opacity-0"></div><div id="r30" class="pointer-events-none absolute w-9 h-9 rounded-full border-2 border-[#9D71E8] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-[width,height] duration-200"></div></div>`,
      code:`rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;` },
    { id:'31', sec:'sec-03', name:'Floating Pill Label Pointer', badge:'Move', tags:'move',
      stage:`<div id="st31" class="w-full h-44 flex items-center justify-center gap-2.5 cursor-none select-none"><div class="p31-t w-20 h-16 rounded-xl panel flex items-center justify-center font-mono text-[10px]" data-lbl="VIEW">01</div><div class="p31-t w-20 h-16 rounded-xl panel flex items-center justify-center font-mono text-[10px]" data-lbl="DRAG">02</div><div class="p31-t w-20 h-16 rounded-xl panel flex items-center justify-center font-mono text-[10px]" data-lbl="PLAY">03</div><div id="pl31" class="pointer-events-none absolute px-2.5 py-1 rounded-full bg-[#6A2FC8] text-[#F2E9FF] font-mono text-[10px] font-semibold -translate-x-1/2 -translate-y-1/2 opacity-0 shadow-lg">VIEW</div></div>`,
      code:`pill.style.left = (e.clientX - r.left) + 'px'; pill.textContent = target.dataset.lbl;` },
    { id:'32', sec:'sec-03', name:'Spotlight Torch Illumination', badge:'Move', tags:'move',
      stage:`<div id="st32" class="w-full h-44 relative flex items-center justify-center select-none bg-[#0B0720]"><div class="text-center pointer-events-none"><div class="font-mono text-[10px] tracking-[0.3em] text-[#9D71E8]">ILLUMINATED</div><div class="font-serif italic text-3xl text-[#F2E9FF] mt-1">Torch Beam</div></div><div id="m32" class="absolute inset-0 pointer-events-none" style="background:radial-gradient(88px circle at 50% 50%, transparent 0%, rgba(11,7,32,0.96) 100%)"></div></div>`,
      code:`mask.style.background = \`radial-gradient(88px circle at \${x}px \${y}px, transparent 0%, rgba(11,7,32,.96) 100%)\`;` },
    { id:'33', sec:'sec-03', name:'Blend-Mode Difference Inverter', badge:'Move', tags:'move',
      stage:`<div id="st33" class="w-full h-44 relative flex items-center justify-center cursor-none select-none"><div class="w-full h-full grid grid-cols-2 pointer-events-none"><div class="bg-[#F2E9FF] flex items-center justify-end pr-2 font-display font-bold text-xl text-[#0B0720]">DIFF</div><div class="bg-[#0B0720] flex items-center justify-start pl-2 font-display font-bold text-xl text-[#F2E9FF]">ERENCE</div></div><div id="c33" class="pointer-events-none absolute w-14 h-14 rounded-full bg-[#F2E9FF] mix-blend-difference -translate-x-1/2 -translate-y-1/2 opacity-0"></div></div>`,
      code:`.cursor { background:#F2E9FF; mix-blend-mode:difference; }` },
    { id:'34', sec:'sec-03', name:'Floating Preview Card Follower', badge:'Move', tags:'move hover',
      stage:`<div id="st34" class="w-full h-44 relative flex flex-col justify-center px-5 select-none"><div class="divide-y divide-[var(--border-hair)]"><div class="r34 py-2 flex justify-between cursor-pointer text-xs" data-bg="linear-gradient(135deg,#25134D,#6A2FC8)"><span>01 / Void Study</span><span class="font-mono text-[10px] text-[#9D71E8]">WEB</span></div><div class="r34 py-2 flex justify-between cursor-pointer text-xs" data-bg="linear-gradient(135deg,#6A2FC8,#9D71E8)"><span>02 / Iris System</span><span class="font-mono text-[10px] text-[#9D71E8]">UI</span></div><div class="r34 py-2 flex justify-between cursor-pointer text-xs" data-bg="linear-gradient(135deg,#9D71E8,#F2E9FF)"><span>03 / Orchid Type</span><span class="font-mono text-[10px] text-[#9D71E8]">TYPE</span></div></div><div id="pr34" class="pointer-events-none absolute w-24 h-16 rounded-lg shadow-xl border border-[#F2E9FF]/50 opacity-0 -rotate-6 transition-opacity duration-200 z-20"></div></div>`,
      code:`preview.style.left = (e.clientX - r.left + 14) + 'px'; preview.style.background = row.dataset.bg;` },
    { id:'35', sec:'sec-03', name:'Canvas Sparkle & Comet Trail', badge:'Move', tags:'move ambient',
      stage:`<div id="st35" class="w-full h-44 relative flex items-center justify-center"><canvas id="cv35" class="absolute inset-0 w-full h-full"></canvas><span class="pointer-events-none font-mono text-[11px] text-[var(--ink-muted)]">Move pointer to paint sparks</span></div>`,
      code:`// HTML5 canvas emitting decaying #6A2FC8, #9D71E8, #D1B8FF, #F2E9FF particles` },
    { id:'36', sec:'sec-03', name:'Magnetic Dot Grid Field', badge:'Move', tags:'move',
      stage:`<div id="st36" class="w-full h-44 grid grid-cols-7 gap-3 p-5 place-items-center"></div>`,
      code:`// Repel/attract grid dots smoothly within 75px cursor radius` },
    { id:'37', sec:'sec-03', name:'Click Shockwave Ripple Pad', badge:'Click', tags:'click move',
      stage:`<div id="st37" class="w-full h-44 relative flex items-center justify-center cursor-crosshair select-none"><span class="pointer-events-none font-mono text-[11px] text-[var(--ink-muted)]">Click anywhere for shockwave</span></div>`,
      code:`// Spawn 2 staggered concentric expanding rings at click (x, y)` },

    // ==================== SECTION 04 (38–49) ====================
    { id:'38', sec:'sec-04', name:'3D Perspective Tilt Card', badge:'Move', tags:'move hover',
      stage:`<div class="w-full h-44 flex items-center justify-center" style="perspective:800px"><div id="c38" class="relative w-48 h-28 rounded-xl bg-gradient-to-br from-[#25134D] via-[#6A2FC8] to-[#9D71E8] text-[#F2E9FF] p-4 flex flex-col justify-between overflow-hidden transition-transform duration-150 shadow-xl"><div id="g38" class="pointer-events-none absolute inset-0 opacity-0"></div><span class="font-mono text-[10px] text-[#D1B8FF]">SPATIAL 3D</span><span class="font-display font-bold text-lg">Tilt Sheen</span></div></div>`,
      code:`card.style.transform = \`rotateX(\${(0.5-py)*22}deg) rotateY(\${(px-0.5)*22}deg)\`;` },
    { id:'39', sec:'sec-04', name:'3D Double-Sided Flip Card', badge:'Hover', tags:'hover click',
      stage:`<div class="flip-p w-48 h-28 cursor-pointer" onclick="this.classList.toggle('flipped')"><div class="flip-in"><div class="flip-f panel p-3.5 flex flex-col justify-between"><span class="font-mono text-[10px] text-[#9D71E8]">FRONT</span><span class="font-serif italic text-2xl">Hover / Click</span></div><div class="flip-f flip-b bg-[#6A2FC8] text-[#F2E9FF] p-3.5 flex flex-col justify-between"><span class="font-mono text-[10px] text-[#D1B8FF]">BACK SPECS</span><span class="font-mono text-[11px]">rotateY(180deg)</span></div></div></div>`,
      code:`.flip-in { transform-style:preserve-3d; transition:transform .62s; }\n.flip-p:hover .flip-in { transform:rotateY(180deg); }` },
    { id:'40', sec:'sec-04', name:'Holographic Prismatic Foil Card', badge:'Move', tags:'move',
      stage:`<div id="c40" class="relative w-48 h-28 rounded-xl bg-[#0B0720] border border-[#D1B8FF]/30 p-3.5 flex flex-col justify-between overflow-hidden cursor-pointer"><div id="f40" class="pointer-events-none absolute inset-0 opacity-55 mix-blend-screen" style="background:linear-gradient(125deg,#25134D,#6A2FC8,#9D71E8,#F2E9FF)"></div><span class="relative z-10 font-mono text-[10px] text-[#D1B8FF]">PRISMATIC</span><span class="relative z-10 font-display font-bold text-lg text-[#F2E9FF]">Violet Foil</span></div>`,
      code:`foil.style.background = \`linear-gradient(\${deg}deg,#25134D,#6A2FC8,#9D71E8,#F2E9FF)\`;` },
    { id:'41', sec:'sec-04', name:'Spotlight Sibling Dimming Grid', badge:'Hover', tags:'hover',
      stage:`<div class="spot-g grid grid-cols-2 gap-2 w-full max-w-[230px]"><div class="spot-c p-2.5 rounded-lg panel font-mono text-xs cursor-pointer">01. Void</div><div class="spot-c p-2.5 rounded-lg panel font-mono text-xs cursor-pointer">02. Violet</div><div class="spot-c p-2.5 rounded-lg panel font-mono text-xs cursor-pointer">03. Iris</div><div class="spot-c p-2.5 rounded-lg panel font-mono text-xs cursor-pointer">04. Orchid</div></div>`,
      code:`.spot-g:hover .spot-c:not(:hover) { opacity:.35; filter:blur(1px); transform:scale(.97); }` },
    { id:'42', sec:'sec-04', name:'Border Glow Tracking Bento', badge:'Move', tags:'move bento',
      stage:`<div id="g42" class="grid grid-cols-2 gap-2 w-full max-w-[240px]"><div class="bglow-c h-14"><div class="bglow-in p-2 font-mono text-[10px] text-[#D1B8FF]">A // Grid</div></div><div class="bglow-c h-14"><div class="bglow-in p-2 font-mono text-[10px] text-[#9D71E8]">B // Edge</div></div><div class="bglow-c h-14"><div class="bglow-in p-2 font-mono text-[10px] text-[#9D71E8]">C // Node</div></div><div class="bglow-c h-14"><div class="bglow-in p-2 font-mono text-[10px] text-[#D1B8FF]">D // Core</div></div></div>`,
      code:`card.style.setProperty('--bx', e.clientX - r.left + 'px');` },
    { id:'43', sec:'sec-04', name:'Clip-Path Curtain Reveal', badge:'Hover', tags:'hover',
      stage:`<div class="curt-b relative w-52 h-28 rounded-xl panel overflow-hidden cursor-pointer flex items-center justify-center"><span class="font-mono text-xs text-[var(--ink-muted)]">Hover to Unveil</span><div class="curt-art absolute inset-0 bg-gradient-to-tr from-[#25134D] via-[#6A2FC8] to-[#D1B8FF] flex items-end p-3"><span class="font-serif italic text-2xl text-[#F2E9FF]">SLAYER</span></div></div>`,
      code:`.curt-art { clip-path:inset(100% 0 0 0); transition:clip-path .52s; }\n.curt-b:hover .curt-art { clip-path:inset(0 0 0 0); }` },
    { id:'44', sec:'sec-04', name:'Ken Burns Zoom & Duotone Shift', badge:'Hover', tags:'hover',
      stage:`<div class="kb-b relative w-52 h-28 rounded-xl border border-[var(--border-hair)] overflow-hidden cursor-pointer"><div class="kb-img w-full h-full bg-gradient-to-br from-[#25134D] via-[#6A2FC8] to-[#D1B8FF]"><svg class="w-full h-full" viewBox="0 0 220 120" preserveAspectRatio="none"><circle cx="62" cy="36" r="18" fill="#F2E9FF"/><polygon points="0,120 82,45 162,120" fill="#9D71E8"/><polygon points="95,120 172,35 220,120" fill="#0B0720"/></svg></div></div>`,
      code:`.kb-img { filter:grayscale(80%); transition:filter .6s, transform 1.5s; }\n.kb-b:hover .kb-img { filter:grayscale(0%); transform:scale(1.14); }` },
    { id:'45', sec:'sec-04', name:'Before / After Comparison Slider', badge:'Drag', tags:'move ui', span:true,
      stage:`<div id="cmp45" class="relative w-full max-w-md h-36 rounded-xl border border-[var(--border-strong)] overflow-hidden select-none cursor-ew-resize"><div class="absolute inset-0 bg-gradient-to-r from-[#25134D] via-[#6A2FC8] to-[#9D71E8] flex items-center justify-end pr-5"><span class="font-mono text-xs font-semibold bg-[#F2E9FF] text-[#0B0720] px-2.5 py-1 rounded">STYLED UI</span></div><div id="cb45" class="absolute inset-0 bg-[#0B0720] flex items-center justify-start pl-5" style="clip-path:inset(0 50% 0 0)"><span class="font-mono text-xs font-semibold border border-[#D1B8FF]/40 text-[#D1B8FF] px-2.5 py-1 rounded">WIREFRAME</span></div><div id="ch45" class="absolute top-0 bottom-0 w-0.5 bg-[#F2E9FF]" style="left:50%"><div class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-[#F2E9FF] text-[#0B0720] flex items-center justify-center text-xs font-bold shadow">↔</div></div></div>`,
      code:`before.style.clipPath = \`inset(0 \${100-pct}% 0 0)\`; handle.style.left = pct + '%';` },
    { id:'46', sec:'sec-04', name:'Stacked Card Fan / Deck', badge:'Hover', tags:'hover',
      stage:`<div class="deck-w"><div class="deck-c dc-1 bg-[#25134D] border border-[#D1B8FF]/20 text-[#D1B8FF] p-2.5 flex items-end font-mono text-[10px]">03</div><div class="deck-c dc-2 bg-[#6A2FC8] text-[#F2E9FF] p-2.5 flex items-end font-mono text-[10px]">02</div><div class="deck-c dc-3 bg-gradient-to-br from-[#9D71E8] to-[#6A2FC8] text-[#F2E9FF] p-3 flex flex-col justify-between shadow-xl"><span class="font-mono text-[10px]">DECK</span><span class="font-display font-bold text-sm">Hover Fan</span></div></div>`,
      code:`.deck-w:hover .dc-1 { transform:translate(-28px,-4px) rotate(-11deg); }\n.deck-w:hover .dc-3 { transform:translate(28px,-4px) rotate(11deg); }` },
    { id:'47', sec:'sec-04', name:'Smooth Animated Accordion', badge:'Click', tags:'click ui',
      stage:`<div id="acc47" class="w-full max-w-[240px] space-y-1.5"><div class="acc-i open rounded-lg panel px-3 py-2 cursor-pointer"><div class="flex justify-between text-xs font-medium"><span>Grid Rows</span><span class="acc-p text-[#9D71E8] transition-transform duration-300">+</span></div><div class="acc-b"><div class="overflow-hidden text-[11px] text-[var(--ink-muted)] pt-1">Animates 0fr to 1fr smoothly.</div></div></div><div class="acc-i rounded-lg panel px-3 py-2 cursor-pointer"><div class="flex justify-between text-xs font-medium"><span>Zero Jitter</span><span class="acc-p text-[#9D71E8] transition-transform duration-300">+</span></div><div class="acc-b"><div class="overflow-hidden text-[11px] text-[var(--ink-muted)] pt-1">Pure CSS hardware timing.</div></div></div><div class="acc-i rounded-lg panel px-3 py-2 cursor-pointer"><div class="flex justify-between text-xs font-medium"><span>Accessible</span><span class="acc-p text-[#9D71E8] transition-transform duration-300">+</span></div><div class="acc-b"><div class="overflow-hidden text-[11px] text-[var(--ink-muted)] pt-1">Clean keyboard &amp; click support.</div></div></div></div>`,
      code:`.acc-b { display:grid; grid-template-rows:0fr; transition:grid-template-rows .34s; }\n.acc-i.open .acc-b { grid-template-rows:1fr; }` },
    { id:'48', sec:'sec-04', name:'Spring Toggle & Morphing Checkbox', badge:'Click', tags:'click ui',
      stage:`<div class="flex items-center gap-7"><button id="tg48" class="w-14 h-8 rounded-full bg-[#25134D] border border-[#D1B8FF]/25 p-1 flex items-center transition-colors"><span class="sp-knob w-6 h-6 rounded-full bg-[#F2E9FF] shadow"></span></button><button id="mk48" class="mk-btn checked w-9 h-9 rounded-lg bg-[#6A2FC8]/25 border-2 border-[#9D71E8] flex items-center justify-center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path class="mk-path" d="M5 13l4 4L19 7" stroke="#F2E9FF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>`,
      code:`.sp-knob { transition:transform .42s cubic-bezier(.34,1.56,.64,1); }` },
    { id:'49', sec:'sec-04', name:'Sliding Pill Segmented Tabs', badge:'Click', tags:'click ui',
      stage:`<div id="sg49" class="relative inline-flex p-1 rounded-full panel"><div id="sp49" class="absolute top-1 bottom-1 rounded-full bg-[#6A2FC8] transition-all duration-300 ease-out"></div><button class="sb49 relative z-10 px-3 py-1 font-mono text-xs text-[#F2E9FF]">Grid</button><button class="sb49 relative z-10 px-3 py-1 font-mono text-xs text-[var(--ink-muted)]">List</button><button class="sb49 relative z-10 px-3 py-1 font-mono text-xs text-[var(--ink-muted)]">Deck</button></div>`,
      code:`pill.style.width = btn.offsetWidth + 'px'; pill.style.transform = \`translateX(\${btn.offsetLeft-4}px)\`;` },

    // ==================== SECTION 05 (50–60) ====================
    { id:'50', sec:'sec-05', name:'Live Visual Style Switcher (6 Aesthetics)', badge:'Interactive', tags:'click ui', span:true,
      stage:`<div class="w-full py-3 px-4 flex flex-col items-center gap-4"><div class="flex flex-wrap justify-center gap-1.5"><button data-k="glass" class="s50b px-3 py-1 rounded-full font-mono text-[11px] bg-[#6A2FC8] text-[#F2E9FF]">Glassmorphism</button><button data-k="clay" class="s50b px-3 py-1 rounded-full font-mono text-[11px] panel text-[var(--ink-muted)]">Claymorphism</button><button data-k="neu" class="s50b px-3 py-1 rounded-full font-mono text-[11px] panel text-[var(--ink-muted)]">Neumorphism</button><button data-k="brutal" class="s50b px-3 py-1 rounded-full font-mono text-[11px] panel text-[var(--ink-muted)]">Neo-Brutalism</button><button data-k="liquid" class="s50b px-3 py-1 rounded-full font-mono text-[11px] panel text-[var(--ink-muted)]">Liquid Glass</button><button data-k="swiss" class="s50b px-3 py-1 rounded-full font-mono text-[11px] panel text-[var(--ink-muted)]">Swiss Editorial</button></div><div class="w-full max-w-md h-36 rounded-2xl flex items-center justify-center p-4" style="background:radial-gradient(circle at 25% 30%,rgba(106,47,200,.38),transparent 55%),radial-gradient(circle at 80% 70%,rgba(209,184,255,.22),transparent 55%),#0B0720"><div id="sCard50" class="w-64 p-4 transition-all duration-300"><div class="font-mono text-[10px] uppercase tracking-wider opacity-75">Aesthetic</div><div id="sTitle50" class="font-display font-bold text-xl mt-0.5">Glassmorphism</div><div class="text-xs opacity-80 mt-1">6-shade purple surface physics.</div></div></div></div>`,
      code:`// Dynamically swap Glass, Clay, Neumorphic, Neo-Brutal, Liquid Glass & Swiss classes` },
    { id:'51', sec:'sec-05', name:'macOS Magnifying Dock', badge:'Move', tags:'move ui', span:true,
      stage:`<div class="dock-demo"><div class="dock-hint">HOVER TO MAGNIFY</div><nav id="dk51" class="dock-shell" aria-label="Interactive app dock"><button type="button" class="di51" aria-label="Finder" style="--dock-a:#2486D8;--dock-b:#79D7FF"><svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="finderFace51" x1="5" y1="5" x2="27" y2="27" gradientUnits="userSpaceOnUse"><stop stop-color="#A7E9FF"/><stop offset="1" stop-color="#5AB6F2"/></linearGradient><clipPath id="finderClip51"><rect x="4" y="4" width="24" height="24" rx="7"/></clipPath></defs><g clip-path="url(#finderClip51)"><rect x="4" y="4" width="24" height="24" fill="url(#finderFace51)"/><path d="M16 4v24" stroke="#EAF9FF" stroke-width="1.4" opacity=".8"/><path d="M17 4h11v24H17z" fill="#2784CF" opacity=".52"/><path d="M10 13.2h2.1m7.8 0H22" stroke="#123D69" stroke-width="1.6" stroke-linecap="round"/><path d="M9.5 18.2c3.4 3.4 9.6 3.4 13 0" fill="none" stroke="#123D69" stroke-width="1.5" stroke-linecap="round"/></g><rect x="4.7" y="4.7" width="22.6" height="22.6" rx="6.3" fill="none" stroke="#EAF9FF" stroke-width="1.4"/></svg><span class="dock-label">Finder</span><span class="dock-indicator"></span></button><button type="button" class="di51" aria-label="Launchpad" style="--dock-a:#7544D6;--dock-b:#B78CFF"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="7" width="7" height="7" rx="2" fill="currentColor"/><rect x="18" y="7" width="7" height="7" rx="2" fill="currentColor"/><rect x="7" y="18" width="7" height="7" rx="2" fill="currentColor"/><rect x="18" y="18" width="7" height="7" rx="2" fill="currentColor"/></svg><span class="dock-label">Launchpad</span><span class="dock-indicator"></span></button><button type="button" class="di51" aria-label="Safari" style="--dock-a:#1676C4;--dock-b:#55C8E8"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20.5 11.5-3 7-6 2 3-7z" fill="currentColor"/><circle cx="16" cy="16" r="1.4" fill="#F2E9FF"/></svg><span class="dock-label">Safari</span><span class="dock-indicator"></span></button><button type="button" class="di51" aria-label="Mail" style="--dock-a:#D78C31;--dock-b:#FFD477"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5.5" y="8" width="21" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="m7 10 9 7 9-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="dock-label">Mail</span><span class="dock-indicator"></span></button><button type="button" class="di51" aria-label="Settings" style="--dock-a:#E6E9F2;--dock-b:#AAB4C8"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M13.5 5h5l.8 3.2 2.1 1.2 3-.8 2.5 4.3-2.2 2.4v2.4l2.2 2.4-2.5 4.3-3-.8-2.1 1.2-.8 3.2h-5l-.8-3.2-2.1-1.2-3 .8-2.5-4.3 2.2-2.4v-2.4l-2.2-2.4 2.5-4.3 3 .8 2.1-1.2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="16" cy="16.5" r="4" fill="none" stroke="currentColor" stroke-width="2"/></svg><span class="dock-label">Settings</span><span class="dock-indicator"></span></button></nav></div>`,
      code:`const scale = dist < 105 ? 1 + 0.6 * Math.cos((dist/105)*(Math.PI/2)) : 1;` },
    { id:'52', sec:'sec-05', name:'Mini Command Palette', badge:'Interactive', tags:'ui click',
      stage:`<div class="w-full max-w-[240px] rounded-xl panel overflow-hidden"><div class="px-3 py-1.5 border-b border-[var(--border-hair)] flex items-center gap-2"><span class="font-mono text-[10px] text-[#9D71E8]">⌘K</span><input id="cm52" type="text" placeholder="Filter actions..." class="w-full bg-transparent text-xs focus:outline-none"/></div><div class="p-1 text-xs space-y-0.5"><div class="ci52 px-2 py-1 rounded hover:bg-[#6A2FC8]/35 flex justify-between cursor-pointer"><span>New Element</span><span class="font-mono text-[10px] text-[var(--ink-muted)]">⌘N</span></div><div class="ci52 px-2 py-1 rounded hover:bg-[#6A2FC8]/35 flex justify-between cursor-pointer"><span>Copy Palette</span><span class="font-mono text-[10px] text-[var(--ink-muted)]">⌘C</span></div><div class="ci52 px-2 py-1 rounded hover:bg-[#6A2FC8]/35 flex justify-between cursor-pointer"><span>Easing Studio</span><span class="font-mono text-[10px] text-[var(--ink-muted)]">⌘E</span></div></div></div>`,
      code:`items.forEach(i => i.hidden = !i.textContent.toLowerCase().includes(q));` },
    { id:'53', sec:'sec-05', name:'Floating Label & Focus Beam Input', badge:'Interactive', tags:'ui',
      stage:`<div class="relative w-full max-w-[230px]"><input id="i53" type="text" placeholder=" " class="peer w-full bg-transparent border-b border-[var(--border-strong)] px-1 pt-4 pb-1.5 text-xs focus:outline-none"/><label for="i53" class="absolute left-1 top-3 text-xs text-[var(--ink-muted)] transition-all peer-placeholder-shown:top-3.5 peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-[#9D71E8] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px]">Workspace Name</label><span class="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#6A2FC8] via-[#9D71E8] to-[#F2E9FF] transition-all duration-300 peer-focus:w-full"></span></div>`,
      code:`/* Tailwind peer-focus expands bottom gradient beam from 0% to 100% */` },
    { id:'54', sec:'sec-05', name:'Interactive Toast Notification Stack', badge:'Click', tags:'click ui',
      stage:`<div class="flex flex-col items-center gap-2.5 w-full px-3"><div class="flex gap-1.5"><button class="t54 px-2.5 py-1 rounded bg-[#6A2FC8] text-[#F2E9FF] font-mono text-[10px]" data-m="Deployed to Void">Deploy</button><button class="t54 px-2.5 py-1 rounded bg-[#9D71E8] text-[#0B0720] font-mono text-[10px]" data-m="Tokens Synced">Sync</button></div><div id="sk54" class="w-full max-w-[220px] h-14 flex flex-col justify-end gap-1 overflow-hidden"></div></div>`,
      code:`// Push toast item into stack container with auto-remove` },
    { id:'55', sec:'sec-05', name:'Skeleton Shimmer vs. Loaded State', badge:'Click', tags:'click ui',
      stage:`<div class="w-full max-w-[230px] flex flex-col items-center gap-2.5"><div id="sk55" class="w-full p-3 rounded-xl panel flex items-center gap-3"><div class="w-9 h-9 rounded-full skel-l shrink-0"></div><div class="flex-1 space-y-1.5"><div class="h-2.5 w-3/4 rounded skel-l"></div><div class="h-2 w-1/2 rounded skel-l"></div></div></div><button id="b55" class="px-3 py-1 rounded-md panel font-mono text-[10px] text-[#D1B8FF]">Toggle Hydrated</button></div>`,
      code:`.skel-l { background:linear-gradient(90deg,rgba(157,113,232,.14) 25%,rgba(209,184,255,.32) 50%,rgba(157,113,232,.14) 75%); background-size:200% 100%; animation:skel-mv 1.5s infinite linear; }` },
    { id:'56', sec:'sec-05', name:'Animated Multi-Step Progress Stepper', badge:'Click', tags:'click ui',
      stage:`<div class="w-full max-w-[230px] flex flex-col items-center gap-3.5"><div class="relative w-full flex justify-between items-center"><div class="absolute left-3 right-3 h-0.5 bg-[var(--border-hair)] top-1/2 -translate-y-1/2"><div id="br56" class="h-full bg-[#9D71E8] transition-all duration-300" style="width:0%"></div></div><div class="d56 relative z-10 w-6 h-6 rounded-full bg-[#6A2FC8] text-[#F2E9FF] font-mono text-[11px] flex items-center justify-center">1</div><div class="d56 relative z-10 w-6 h-6 rounded-full panel font-mono text-[11px] flex items-center justify-center">2</div><div class="d56 relative z-10 w-6 h-6 rounded-full panel font-mono text-[11px] flex items-center justify-center">3</div></div><div class="flex gap-2"><button id="p56" class="px-2.5 py-1 rounded panel text-[11px]">Prev</button><button id="n56" class="px-2.5 py-1 rounded bg-[#6A2FC8] text-[#F2E9FF] text-[11px]">Next</button></div></div>`,
      code:`bar.style.width = ((step - 1) / (total - 1)) * 100 + '%';` },
    { id:'57', sec:'sec-05', name:'Radial / Floating Action Popover', badge:'Click', tags:'click ui',
      stage:`<div class="relative flex items-center justify-center h-28 w-full"><button id="fab57" class="relative z-10 w-11 h-11 rounded-full bg-[#6A2FC8] text-[#F2E9FF] text-xl shadow-lg transition-transform duration-300">+</button><button class="fi57 absolute w-8 h-8 rounded-full bg-[#9D71E8] text-[#0B0720] text-xs opacity-0 pointer-events-none transition-all duration-300">✦</button><button class="fi57 absolute w-8 h-8 rounded-full bg-[#D1B8FF] text-[#0B0720] text-xs opacity-0 pointer-events-none transition-all duration-300">✎</button><button class="fi57 absolute w-8 h-8 rounded-full bg-[#F2E9FF] text-[#0B0720] text-xs opacity-0 pointer-events-none transition-all duration-300">↗</button></div>`,
      code:`// Fan out 3 radial satellite actions at -50°, 0°, +50° when FAB opens` },
    { id:'58', sec:'sec-05', name:'Interactive Tag Pills', badge:'Click', tags:'click ui',
      stage:`<div id="tg58" class="flex flex-wrap justify-center gap-1.5 max-w-[230px]"><button class="tp58 px-3 py-1 rounded-full font-mono text-[11px] bg-[#6A2FC8] text-[#F2E9FF] transition active:scale-95">✓ Motion</button><button class="tp58 px-3 py-1 rounded-full font-mono text-[11px] panel text-[var(--ink-muted)] transition active:scale-95">Glass</button><button class="tp58 px-3 py-1 rounded-full font-mono text-[11px] panel text-[var(--ink-muted)] transition active:scale-95">Shader</button><button class="tp58 px-3 py-1 rounded-full font-mono text-[11px] panel text-[var(--ink-muted)] transition active:scale-95">Physics</button></div>`,
      code:`btn.classList.toggle('active'); // Toggle check prefix + spring scale` },
    { id:'59', sec:'sec-05', name:'Interactive Star Rating & Burst', badge:'Click', tags:'click hover ui',
      stage:`<div id="st59" class="flex items-center gap-1.5 text-2xl cursor-pointer select-none"><span class="sr59 text-[#9D71E8]" data-v="1">★</span><span class="sr59 text-[#9D71E8]" data-v="2">★</span><span class="sr59 text-[#9D71E8]" data-v="3">★</span><span class="sr59 text-[#D1B8FF]/30" data-v="4">★</span><span class="sr59 text-[#D1B8FF]/30" data-v="5">★</span></div>`,
      code:`// Hover preview stars + click pops lilac sparkle burst` },
    { id:'60', sec:'sec-05', name:'Expanding Morphing Search Bar', badge:'Click', tags:'click ui',
      stage:`<div id="sb60" class="flex items-center rounded-full panel p-1 transition-all duration-300 w-10 overflow-hidden"><button id="bt60" class="w-8 h-8 rounded-full bg-[#6A2FC8] text-[#F2E9FF] flex items-center justify-center shrink-0">⌕</button><input id="in60" type="text" placeholder="Search atlas..." class="bg-transparent text-xs px-2 w-full focus:outline-none"/></div>`,
      code:`wrap.style.width = open ? '210px' : '40px';` },

    // ==================== SECTION 06 (61–68) ====================
    { id:'61', sec:'sec-06', name:'Interactive Bento Grid Layout', badge:'Hover', tags:'hover ui bento',
      stage:`<div class="grid grid-cols-3 grid-rows-2 gap-1.5 w-full max-w-[240px] h-28"><div class="col-span-2 row-span-1 rounded-lg panel p-2 hover:bg-[#6A2FC8]/35 transition font-mono text-[10px]">Hero Tile</div><div class="col-span-1 row-span-2 rounded-lg bg-[#6A2FC8]/30 border border-[#9D71E8]/40 p-2 hover:scale-[1.03] transition font-mono text-[10px]">Tall</div><div class="rounded-lg panel p-2 hover:bg-[#6A2FC8]/35 transition font-mono text-[10px]">A</div><div class="rounded-lg panel p-2 hover:bg-[#6A2FC8]/35 transition font-mono text-[10px]">B</div></div>`,
      code:`/* CSS Grid asymmetric 3x2 bento with hover scale & glow */` },
    { id:'62', sec:'sec-06', name:'Live Typography & Font Pairing Tester', badge:'Click', tags:'click ui',
      stage:`<div class="w-full max-w-[245px] space-y-2 text-center"><div id="fp62" class="font-display font-bold text-2xl leading-tight">SLAYER Type</div><div class="flex justify-center gap-1"><button data-f="font-display font-bold" class="fb62 px-2 py-0.5 rounded bg-[#6A2FC8] text-[#F2E9FF] font-mono text-[10px]">Syne</button><button data-f="font-serif italic" class="fb62 px-2 py-0.5 rounded panel font-mono text-[10px]">Serif</button><button data-f="font-sans font-semibold" class="fb62 px-2 py-0.5 rounded panel font-mono text-[10px]">Space</button><button data-f="font-mono" class="fb62 px-2 py-0.5 rounded panel font-mono text-[10px]">Mono</button></div></div>`,
      code:`preview.className = btn.dataset.f + ' text-2xl';` },
    { id:'63', sec:'sec-06', name:'Interactive 6-Shade Gradient Lab', badge:'Interactive', tags:'click ui',
      stage:`<div class="w-full max-w-[245px] space-y-2"><div id="gr63" class="h-16 rounded-xl border border-[#D1B8FF]/25" style="background:linear-gradient(135deg,#0B0720,#6A2FC8,#D1B8FF)"></div><div class="flex items-center justify-between gap-2"><input id="ang63" type="range" min="0" max="360" value="135" class="flex-1 accent-[#9D71E8]"/><button id="cp63" class="px-2.5 py-1 rounded bg-[#6A2FC8] text-[#F2E9FF] font-mono text-[10px]">Copy CSS</button></div></div>`,
      code:`background: linear-gradient(135deg, #0B0720, #6A2FC8, #D1B8FF);` },
    { id:'64', sec:'sec-06', name:'Elevation & Ambient Glow Scale', badge:'Hover', tags:'hover ui',
      stage:`<div class="flex items-center gap-2"><div class="w-10 h-12 rounded-lg bg-[#25134D] border border-[#D1B8FF]/15 flex items-center justify-center font-mono text-[10px] hover:-translate-y-1 transition">Z1</div><div class="w-10 h-12 rounded-lg bg-[#25134D] border border-[#9D71E8]/30 shadow-[0_6px_16px_rgba(106,47,200,0.3)] flex items-center justify-center font-mono text-[10px] hover:-translate-y-1.5 transition">Z2</div><div class="w-10 h-12 rounded-lg bg-[#6A2FC8]/45 border border-[#9D71E8]/55 shadow-[0_10px_24px_rgba(106,47,200,0.5)] flex items-center justify-center font-mono text-[10px] hover:-translate-y-2 transition">Z3</div><div class="w-10 h-12 rounded-lg bg-[#6A2FC8]/75 border border-[#D1B8FF]/70 shadow-[0_14px_32px_rgba(157,113,232,0.65)] flex items-center justify-center font-mono text-[10px] hover:-translate-y-2.5 transition">Z4</div></div>`,
      code:`box-shadow: 0 14px 32px rgba(157, 113, 232, 0.65);` },
    { id:'65', sec:'sec-06', name:'Border Radius & Spacing Explorer', badge:'Interactive', tags:'ui',
      stage:`<div class="flex flex-col items-center gap-3 w-full max-w-[220px]"><div id="rd65" class="w-28 h-14 bg-gradient-to-r from-[#6A2FC8] to-[#9D71E8] text-[#F2E9FF] flex items-center justify-center font-mono text-xs" style="border-radius:12px">12px</div><input id="sl65" type="range" min="0" max="28" value="12" class="w-full accent-[#9D71E8]"/></div>`,
      code:`box.style.borderRadius = slider.value + 'px';` },
    { id:'66', sec:'sec-06', name:'Backdrop-Filter Glass Blur Inspector', badge:'Interactive', tags:'ui',
      stage:`<div class="w-full max-w-[240px] flex flex-col items-center gap-2.5"><div class="relative w-full h-20 rounded-xl bg-[#0B0720] overflow-hidden flex items-center justify-center"><div class="w-14 h-14 rounded-full bg-[#6A2FC8] absolute left-6"></div><div class="w-12 h-12 rounded-full bg-[#D1B8FF] absolute right-8"></div><div id="gl66" class="relative z-10 px-4 py-2 rounded-lg bg-[#F2E9FF]/15 border border-[#F2E9FF]/30 text-[#F2E9FF] font-mono text-[11px]" style="backdrop-filter:blur(10px)">blur(10px)</div></div><input id="sl66" type="range" min="0" max="24" value="10" class="w-full accent-[#9D71E8]"/></div>`,
      code:`el.style.backdropFilter = \`blur(\${slider.value}px)\`;` },
    { id:'67', sec:'sec-06', name:'Infinite Kinetic Marquee Ticker', badge:'Ambient', tags:'ambient hover',
      stage:`<div class="mq-wrap w-full overflow-hidden py-3" style="mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)"><div class="mq-track gap-4 font-display font-bold text-xl"><span class="px-2">VOID</span><span class="text-[#9D71E8]">✦</span><span class="px-2">VIOLET</span><span class="text-[#9D71E8]">✦</span><span class="px-2">IRIS</span><span class="text-[#9D71E8]">✦</span><span class="px-2">ORCHID</span><span class="text-[#9D71E8]">✦</span><span class="px-2">VOID</span><span class="text-[#9D71E8]">✦</span><span class="px-2">VIOLET</span><span class="text-[#9D71E8]">✦</span><span class="px-2">IRIS</span><span class="text-[#9D71E8]">✦</span><span class="px-2">ORCHID</span><span class="text-[#9D71E8]">✦</span></div></div>`,
      code:`.mq-track { animation:mq-l 18s linear infinite; } .mq-wrap:hover .mq-track { animation-play-state:paused; }` },
    { id:'68', sec:'sec-06', name:'Editorial Split-Pane Mini Preview', badge:'Scroll', tags:'scroll ui',
      stage:`<div class="w-full max-w-[250px] h-28 rounded-xl panel overflow-y-auto grid grid-cols-2"><div class="sticky top-0 p-2.5 font-serif italic text-lg self-start text-[#D1B8FF]">Sticky Title</div><div class="p-2.5 space-y-2 text-[10px] text-[var(--ink-muted)]"><div class="p-2 rounded bg-[var(--bg-stage)]">Chapter 01 — Grid</div><div class="p-2 rounded bg-[var(--bg-stage)]">Chapter 02 — Motion</div><div class="p-2 rounded bg-[var(--bg-stage)]">Chapter 03 — Light</div></div></div>`,
      code:`.left { position:sticky; top:0; align-self:start; }` },

    // ==================== SECTION 07 (69–76) ====================
    { id:'69', sec:'sec-07', name:'Text Opacity Scrub Reveal', badge:'Scroll', tags:'scroll',
      stage:`<div class="w-full max-w-[250px] space-y-2"><p id="tx69" class="font-serif italic text-lg leading-snug"></p><input id="sl69" type="range" min="0" max="100" value="45" aria-label="Scroll or drag to reveal text" class="w-full accent-[#9D71E8]"/></div>`,
      code:`words.forEach((w,i) => w.style.opacity = pct >= i/words.length ? 1 : 0.2);` },
    { id:'70', sec:'sec-07', name:'Multi-Layer Parallax Depth Stage', badge:'Move', tags:'move scroll',
      stage:`<div id="st70" class="w-full h-40 relative overflow-hidden rounded-lg bg-[#0B0720] border border-[var(--border-hair)]"><div id="p70a" class="absolute right-8 top-4 w-9 h-9 rounded-full bg-[#F2E9FF] shadow-[0_0_20px_#D1B8FF] transition-transform duration-100"></div><svg id="p70b" class="absolute bottom-0 w-[115%] -left-[7%] h-24 transition-transform duration-100" viewBox="0 0 300 100" preserveAspectRatio="none"><path d="M0 100 L70 30 L160 72 L240 22 L300 100 Z" fill="#6A2FC8" opacity="0.75"/></svg><svg id="p70c" class="absolute bottom-0 w-[120%] -left-[10%] h-16 transition-transform duration-100" viewBox="0 0 300 80" preserveAspectRatio="none"><path d="M0 80 L95 22 L195 58 L300 18 L300 80 Z" fill="#25134D"/></svg></div>`,
      code:`mid.style.transform = \`translateX(\${nx*18}px)\`; fore.style.transform = \`translateX(\${nx*32}px)\`;` },
    { id:'71', sec:'sec-07', name:'Staggered Entrance Cascade', badge:'Click', tags:'click ambient',
      stage:`<div class="flex flex-col items-center gap-3 w-full px-3"><div id="cg71" class="grid grid-cols-4 gap-2 w-full max-w-[240px]"><div class="st-it in h-12 rounded-lg bg-[#6A2FC8]/30 border border-[#9D71E8]/40 flex items-center justify-center font-mono text-xs">01</div><div class="st-it in h-12 rounded-lg bg-[#6A2FC8]/45 border border-[#9D71E8]/50 flex items-center justify-center font-mono text-xs">02</div><div class="st-it in h-12 rounded-lg bg-[#6A2FC8]/60 border border-[#D1B8FF]/50 flex items-center justify-center font-mono text-xs">03</div><div class="st-it in h-12 rounded-lg bg-[#6A2FC8]/80 border border-[#F2E9FF]/50 flex items-center justify-center font-mono text-xs">04</div></div><button id="b71" class="px-3 py-1 rounded-md panel font-mono text-[10px] text-[#D1B8FF]">↻ Replay Cascade</button></div>`,
      code:`items.forEach((el,i) => setTimeout(() => el.classList.add('in'), i * 90));` },
    { id:'72', sec:'sec-07', name:'Page Transition Simulator', badge:'Click', tags:'click ambient',
      stage:`<div class="w-full h-44 relative flex flex-col items-center justify-center overflow-hidden rounded-lg"><div class="absolute inset-0 bg-[#25134D] flex items-center justify-center font-display font-bold text-xl text-[#D1B8FF]">Route A</div><div id="ov72" class="absolute inset-0 bg-gradient-to-br from-[#6A2FC8] to-[#9D71E8] flex items-center justify-center font-display font-bold text-xl text-[#F2E9FF] transition-all duration-500" style="clip-path:circle(0% at 50% 85%)">Route B</div><div class="relative z-10 mt-24 flex gap-1.5"><button id="pt1" class="px-2 py-1 rounded bg-[#0B0720] text-[#F2E9FF] font-mono text-[10px]">Circle</button><button id="pt2" class="px-2 py-1 rounded bg-[#0B0720] text-[#F2E9FF] font-mono text-[10px]">Curtain</button><button id="pt3" class="px-2 py-1 rounded bg-[#0B0720] text-[#F2E9FF] font-mono text-[10px]">Diagonal</button></div></div>`,
      code:`overlay.style.clipPath = 'circle(150% at 50% 85%)';` },
    { id:'73', sec:'sec-07', name:'Shared Element FLIP Morph', badge:'Click', tags:'click',
      stage:`<div class="w-full h-40 p-3 flex items-center justify-start"><div id="fl73" class="w-24 h-16 rounded-xl bg-gradient-to-br from-[#6A2FC8] to-[#9D71E8] text-[#F2E9FF] p-2.5 cursor-pointer flex flex-col justify-between shadow-lg"><span class="font-mono text-[9px]">CLICK</span><span class="font-display font-bold text-sm">Hero</span></div></div>`,
      code:`// FLIP: measure first -> toggle size -> measure last -> animate inverse` },
    { id:'74', sec:'sec-07', name:'Aurora Mesh Gradient Drift', badge:'Ambient', tags:'ambient',
      stage:`<div class="w-full h-44 relative flex items-center justify-center overflow-hidden bg-[#0B0720]"><div class="au-a absolute -top-10 -left-10 w-48 h-48 rounded-full"></div><div class="au-b absolute -bottom-10 -right-10 w-48 h-48 rounded-full"></div><div class="au-core absolute w-32 h-32 rounded-full bg-[#D1B8FF]/25"></div><span class="relative z-10 font-mono text-xs tracking-widest text-[#F2E9FF]">AURORA_MESH</span></div>`,
      code:`@keyframes au-1 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(18%,-14%) scale(1.18)} }` },
    { id:'75', sec:'sec-07', name:'Morphing SVG Blob + Film Grain', badge:'Ambient', tags:'ambient click',
      stage:`<div class="w-full h-44 relative flex flex-col items-center justify-center gap-2"><div class="blob-org w-24 h-24 bg-gradient-to-tr from-[#25134D] via-[#6A2FC8] to-[#D1B8FF] shadow-xl"></div><div id="gr75" class="grain-ov absolute inset-0 pointer-events-none"></div><button id="b75" class="relative z-10 px-2.5 py-0.5 rounded panel font-mono text-[10px] text-[#D1B8FF]">Toggle Grain</button></div>`,
      code:`@keyframes blob { 0%,100%{border-radius:44% 56% 62% 38%/42% 48% 52% 58%} 50%{border-radius:64% 36% 42% 58%/58% 36% 64% 42%} }` },
    { id:'76', sec:'sec-07', name:'Interactive Particle Constellation', badge:'Move', tags:'move ambient', span:true,
      stage:`<div id="st76" class="w-full h-56 relative bg-[#0B0720]"><canvas id="cv76" class="absolute inset-0 w-full h-full"></canvas><span class="pointer-events-none absolute bottom-3 left-4 font-mono text-[11px] text-[#D1B8FF]/65">Move cursor to connect lilac nodes</span></div>`,
      code:`// HTML5 Canvas connecting drifting #D1B8FF/#9D71E8 nodes to cursor` },
  ];

  const searchMetadata = {
    '01':'button cta slide wipe fill reveal cover action',
    '02':'button cta radial circle expand grow zoom round',
    '03':'button shutter blinds slats curtain reveal',
    '04':'button conic border gradient spinning rotating ring ambient',
    '05':'button svg stroke outline trace dash draw path',
    '06':'button magnetic cursor attract pull follow',
    '07':'button tactile mechanical press push 3d physical click',
    '08':'button holographic shimmer sweep shine foil',
    '09':'button particles sparks burst confetti click',
    '10':'liquid gooey fluid stretchy elastic sticky blob morph',
    '11':'icon label swap slide translate motion',
    '12':'button click ripple wave origin shockwave circle',
    '13':'liquid glass glossy pill cursor glow sheen',
    '14':'button submit loading spinner success check morph form',
    '15':'button split action dropdown deploy menu reveal',
    '16':'text vertical roll slide duplicate letters',
    '17':'text matrix scramble cipher decode decrypt random',
    '18':'text underline center grow line',
    '19':'text marker highlight sweep background',
    '20':'metallic text shine orchid shimmer foil',
    '21':'chromatic glitch rgb split text signal',
    '22':'kinetic weight tracking stretchy elastic font scale',
    '23':'hollow stroke outline solid fill text',
    '24':'staggered letters wave bounce typography',
    '25':'bracket reveal frame editorial',
    '26':'blur focus crisp sharpen text',
    '27':'typewriter typing caret blinking cursor',
    '28':'wavy svg squiggle underline path',
    '29':'circular stamp rotate badge seal',
    '30':'cursor dot ring lag follower trail',
    '31':'cursor floating pill pointer label tooltip',
    '32':'cursor spotlight torch flashlight illumination mask',
    '33':'cursor blend difference invert color mode',
    '34':'cursor preview card floating follower',
    '35':'canvas sparkle comet trail particles',
    '36':'magnetic dots grid cursor physics',
    '37':'click shockwave ripple burst ring',
    '38':'card 3d tilt perspective hover depth mouse',
    '39':'card 3d flip two sided front back rotate',
    '40':'card holographic prism foil rainbow',
    '41':'card grid spotlight sibling dim fade',
    '42':'border glow tracking bento card cursor pointer light',
    '43':'image clip path curtain reveal wipe',
    '44':'image zoom pan ken burns photo duotone',
    '45':'slider comparison before after drag range',
    '46':'card stack deck fan carousel pile',
    '47':'accordion expand collapse panel',
    '48':'checkbox toggle spring stretchy elastic bounce morph control',
    '49':'tabs segmented sliding pill selection navigation',
    '50':'style switcher aesthetics theme colors palette preset',
    '51':'macos dock magnifying zoom icons cursor',
    '52':'command palette keyboard shortcut command search actions',
    '53':'floating label focus beam input field form',
    '54':'toast notification stack alert message',
    '55':'skeleton shimmer loading placeholder hydrate',
    '56':'multi step progress stepper indicator',
    '57':'radial floating action popover menu button',
    '58':'tag pills chips interactive labels selection',
    '59':'star rating burst reviews favorite feedback',
    '60':'expanding morphing search bar input morph focus capsule',
    '61':'interactive bento grid layout tiles cards',
    '62':'typography font pairing tester typeface',
    '63':'gradient shade lab color picker palette',
    '64':'elevation ambient glow scale shadow depth layers',
    '65':'border radius spacing explorer design tokens',
    '66':'backdrop filter frosted glass blur inspector',
    '67':'marquee ticker infinite scrolling text loop',
    '68':'editorial split pane sticky scroll preview panel',
    '69':'text opacity scrub reveal scroll',
    '70':'parallax depth layers scroll mouse',
    '71':'stagger entrance cascade sequential cards',
    '72':'page transition route curtain circle wipe',
    '73':'shared element flip morph layout transition',
    '74':'aurora mesh gradient drift ambient',
    '75':'morphing svg blob film grain organic liquid noise',
    '76':'interactive particle constellation cursor nodes connection network'
  };
  const normalizeSearchText = value => String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
  const searchableText = new Map();
  elements.forEach(element => {
    const section = sectionsMeta.find(item => item.id === element.sec);
    const visibleText = element.stage.replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/gi, ' ');
    const buttonTerms = /<button\b/i.test(element.stage) ? 'button buttons cta control action' : '';
    searchableText.set(element.id, normalizeSearchText([
      element.id,
      element.name,
      element.badge,
      element.tags,
      section ? section.title : '',
      visibleText,
      buttonTerms,
      searchMetadata[element.id]
    ].join(' ')));
  });

  /* ----------------------------------------------------------------------
     RENDER 7 SECTIONS & 76 ELEMENTS
     ---------------------------------------------------------------------- */
  const root = document.getElementById('catalogRoot');
  sectionsMeta.forEach(sec => {
    const items = elements.filter(s => s.sec === sec.id);
    const secEl = document.createElement('section');
    secEl.id = sec.id;
    secEl.className = 'cat-sec scroll-mt-24';
    secEl.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5 pb-3 border-b border-[var(--border-hair)]">
        <div class="flex items-center gap-3">
          <span class="font-mono text-xs font-medium text-[#9D71E8]">${sec.num}</span>
          <h2 class="font-display font-bold text-2xl sm:text-3xl" style="color:var(--ink-heading)">${sec.title}</h2>
        </div>
        <span class="font-mono text-[11px] text-[var(--ink-muted)]">${sec.sub}</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        ${items.map(s => {
          const searchText = searchableText.get(s.id);
          return `
          <article class="element-card ${s.span ? 'md:col-span-2 xl:col-span-3' : ''}" data-id="${s.id}" data-name="${s.name}" data-tags="${s.tags}" data-search="${searchText}" data-sec="${s.sec}">
            <div class="px-4 py-3">
              <h3 class="font-semibold text-[clamp(0.625rem,3.5vw,0.875rem)] whitespace-nowrap">${s.name}</h3>
              <div class="flex items-center justify-between gap-2 mt-2">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="font-mono text-[11px] font-medium text-[#9D71E8] shrink-0">${s.id}</span>
                  <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-stage)] text-[var(--ink-muted)] border border-[var(--border-hair)]">${s.badge}</span>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button class="star-btn w-7 h-7 rounded-md bg-[var(--bg-stage)] border border-[var(--border-hair)] text-xs ${saved.has(s.id) ? 'text-[#F2E9FF] bg-[#6A2FC8] border-[#9D71E8]' : 'text-[var(--ink-muted)] hover:text-[#D1B8FF]'} transition" data-id="${s.id}" title="Bookmark">★</button>
                  <button class="code-btn px-2 py-1 rounded-md bg-[var(--bg-stage)] border border-[var(--border-hair)] font-mono text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition" data-id="${s.id}">&lt;/&gt; Code</button>
                </div>
              </div>
            </div>
            <div class="demo-stage flex items-center justify-center p-4">${s.stage}</div>
          </article>
        `;
        }).join('')}
      </div>
    `;
    root.appendChild(secEl);
  });

  const parallaxBg = document.getElementById('parallaxBg');
  const ambientShapeLayer = document.getElementById('ambientShapes');
  const ambientShapeElements = ['star', 'diamond', 'crystal', 'crown', 'bear', 'crystal', 'star', 'bear', 'diamond', 'crown'].map(shapeName => {
    const shape = document.createElement('span');
    const image = document.createElement('img');
    shape.className = 'ambient-shape-position';
    image.className = 'ambient-shape';
    image.src = `assets/particles/${shapeName}.webp`;
    image.alt = '';
    image.draggable = false;
    image.style.setProperty('--float-distance', `${6 + Math.random() * 12}px`);
    image.style.setProperty('--float-duration', `${4.5 + Math.random() * 4.5}s`);
    image.style.setProperty('--float-delay', `${-Math.random() * 8}s`);
    shape.style.top = '0';
    shape.dataset.baseSize = `${Math.round(44 + Math.random() * 92)}`;
    shape.dataset.drift = `${0.12 + Math.random() * 0.48}`;
    shape.dataset.baseRotation = `${Math.random() * 360}`;
    shape.dataset.rotationSpeed = `${(Math.random() < 0.5 ? -1 : 1) * (0.035 + Math.random() * 0.065)}`;
    shape.appendChild(image);
    ambientShapeLayer.appendChild(shape);
    return shape;
  });
  function positionAmbientShapes() {
    const columns = 5;
    const rows = Math.ceil(ambientShapeElements.length / columns);
    const cellWidth = window.innerWidth / columns;
    const cellHeight = window.innerHeight / rows;
    ambientShapeElements.forEach((shape, index) => {
      const size = Math.round(Math.min(Number(shape.dataset.baseSize), cellWidth * 0.82, cellHeight * 0.82));
      const maxTop = Math.max(0, window.innerHeight - size);
      const column = index % columns;
      const row = Math.floor(index / columns);
      const left = column * cellWidth + Math.random() * Math.max(0, cellWidth - size);
      const top = row * cellHeight + Math.random() * Math.max(0, cellHeight - size);
      shape.dataset.size = `${size}`;
      shape.dataset.baseTop = `${Math.min(maxTop, top)}`;
      shape.style.width = `${size}px`;
      shape.style.height = `${size}px`;
      shape.style.left = `${left}px`;
    });
  }
  positionAmbientShapes();
  const reduceParallaxMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const parallaxFactor = 0.08;
  const heroBlob = document.querySelector('.hero-blob');
  let parallaxFrame = 0;
  let maxParallaxScroll = 0;
  let blobResumeTimer;
  function updateParallaxPosition() {
    if (parallaxFrame) return;
    parallaxFrame = requestAnimationFrame(() => {
      parallaxFrame = 0;
      const scrollProgress = reduceParallaxMotion ? 0 : Math.min(window.scrollY, maxParallaxScroll);
      if (!reduceParallaxMotion) parallaxBg.style.setProperty('--parallax-offset', `${-scrollProgress * parallaxFactor}px`);
      ambientShapeElements.forEach(shape => {
        const size = Number(shape.dataset.size);
        const travelDistance = window.innerHeight + size;
        const rawTop = Number(shape.dataset.baseTop) - scrollProgress * Number(shape.dataset.drift);
        const top = ((rawTop + size) % travelDistance + travelDistance) % travelDistance - size;
        const rotation = (Number(shape.dataset.baseRotation) + scrollProgress * Number(shape.dataset.rotationSpeed)) % 360;
        shape.style.transform = `translate3d(0, ${top}px, 0) rotate(${rotation}deg)`;
      });
    });
  }
  function updateParallaxBounds() {
    maxParallaxScroll = reduceParallaxMotion ? 0 : Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    parallaxBg.style.setProperty('--parallax-range', `${maxParallaxScroll * parallaxFactor}px`);
    updateParallaxPosition();
  }
  function handleParallaxScroll() {
    document.body.classList.add('is-scrolling');
    if (heroBlob) heroBlob.classList.add('is-scrolling');
    ambientShapeLayer.classList.add('is-scrolling');
    clearTimeout(blobResumeTimer);
    blobResumeTimer = setTimeout(() => {
      document.body.classList.remove('is-scrolling');
      if (heroBlob) heroBlob.classList.remove('is-scrolling');
      ambientShapeLayer.classList.remove('is-scrolling');
    }, 160);
    updateParallaxPosition();
  }
  if (!reduceParallaxMotion) window.addEventListener('scroll', handleParallaxScroll, { passive: true });
  window.addEventListener('resize', () => {
    positionAmbientShapes();
    updateParallaxBounds();
  });
  new ResizeObserver(updateParallaxBounds).observe(document.body);
  updateParallaxBounds();

  /* ----------------------------------------------------------------------
     SEARCH, SHORTCUTS (/ or Cmd+K), FILTERS, BOOKMARKS & SCROLL-SPY
     ---------------------------------------------------------------------- */
  const searchIn = document.getElementById('searchInput');
  const fPills = document.querySelectorAll('.f-pill');
  fPills.forEach(pill => {
    pill.setAttribute('aria-pressed', String(pill.dataset.f === 'all'));
    pill.addEventListener('pointermove', event => {
      const bounds = pill.getBoundingClientRect();
      pill.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`);
      pill.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`);
    });
    pill.addEventListener('pointerleave', () => {
      pill.style.removeProperty('--glow-x');
      pill.style.removeProperty('--glow-y');
    });
  });
  const allCards = document.querySelectorAll('.element-card');
  const allSecs = document.querySelectorAll('.cat-sec');
  const cardVisibilityObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('is-visible', entry.isIntersecting));
  }, { rootMargin: '200px 0px' });
  allCards.forEach(card => cardVisibilityObserver.observe(card));
  const emptySt = document.getElementById('emptyState');
  const shownMeta = document.getElementById('shownMeta');
  let activeFilters = new Set(), curQ = '';
  const ignoredSearchTerms = new Set([
    'a', 'an', 'the', 'is', 'of', 'for', 'to', 'with', 'about', 'show', 'find',
    'me', 'please', 'give', 'want', 'need', 'some', 'something', 'that', 'what',
    'how', 'can', 'i', 'and', 'or', 'effect', 'effects', 'animation', 'animations',
    'element', 'elements'
  ]);
  function getSearchVariants(term) {
    const variants = [term];
    if (term.length > 3 && term.endsWith('ies')) variants.push(`${term.slice(0, -3)}y`);
    else if (term.length > 3 && term.endsWith('es')) variants.push(term.slice(0, -2));
    else if (term.length > 3 && term.endsWith('s')) variants.push(term.slice(0, -1));
    else if (term.length > 2) variants.push(`${term}s`);
    return variants;
  }

  window.addEventListener('keydown', e => {
    if ((e.key === '/' && document.activeElement.tagName !== 'INPUT') || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault(); searchIn.focus();
    }
  });

  function applyFilters() {
    let vis = 0;
    const queryTerms = normalizeSearchText(curQ).split(' ').filter(term => term && !ignoredSearchTerms.has(term));
    const cnts = { 'sec-01':0,'sec-02':0,'sec-03':0,'sec-04':0,'sec-05':0,'sec-06':0,'sec-07':0 };
    allCards.forEach(c => {
      const tags = c.dataset.tags.split(/\s+/);
      const searchableTerms = c.dataset.search.split(' ');
      const okF = activeFilters.size === 0 || tags.some(tag => activeFilters.has(tag));
      const okQ = queryTerms.every(term => {
        const variants = getSearchVariants(term);
        return c.dataset.id.includes(term) || variants.some(variant => searchableTerms.some(searchableTerm => searchableTerm === variant || searchableTerm.startsWith(variant)));
      });
      const ok = okF && okQ;
      c.classList.toggle('hidden', !ok);
      if (ok) { vis++; cnts[c.dataset.sec]++; }
    });
    allSecs.forEach(s => {
      s.classList.toggle('hidden', cnts[s.id] === 0);
      const b = document.querySelector(`[data-sc="${s.id}"]`);
      if (b) b.textContent = cnts[s.id];
    });
    shownMeta.textContent = `${vis} / 76 shown`;
    emptySt.classList.toggle('hidden', vis > 0);
  }

  searchIn.addEventListener('input', e => { curQ = e.target.value.trim(); applyFilters(); });
  fPills.forEach(b => b.addEventListener('click', () => {
    if (b.dataset.f === 'all') activeFilters.clear();
    else if (activeFilters.has(b.dataset.f)) activeFilters.delete(b.dataset.f);
    else activeFilters.add(b.dataset.f);
    fPills.forEach(p => {
      const act = p.dataset.f === 'all' ? activeFilters.size === 0 : activeFilters.has(p.dataset.f);
      p.className = act ? 'f-pill px-2 py-1 rounded-md font-mono text-[11px] bg-[#6A2FC8] text-[#F2E9FF]' : 'f-pill px-2 py-1 rounded-md font-mono text-[11px] bg-[var(--bg-stage)] text-[var(--ink-muted)] border border-[var(--border-hair)]';
      p.setAttribute('aria-pressed', String(act));
    });
    applyFilters();
  }));
  document.getElementById('resetFilterBtn').addEventListener('click', () => { searchIn.value = ''; curQ = ''; document.querySelector('[data-f="all"]').click(); });

  document.querySelectorAll('.star-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      if (saved.has(id)) { saved.delete(id); showToast(`Removed #${id}`); }
      else { saved.add(id); showToast(`Bookmarked #${id}`); }
      btn.classList.toggle('bg-[#6A2FC8]', saved.has(id));
      btn.classList.toggle('text-[#F2E9FF]', saved.has(id));
      btn.classList.toggle('border-[#9D71E8]', saved.has(id));
      syncSaved();
    });
  });

  const tocLinks = document.querySelectorAll('.toc-link');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        tocLinks.forEach(l => {
          const act = l.dataset.sec === e.target.id;
          l.classList.toggle('bg-[#6A2FC8]/25', act);
          l.classList.toggle('text-[#F2E9FF]', act);
          l.classList.toggle('font-semibold', act);
        });
      }
    });
  }, { rootMargin: '-20% 0px -65% 0px' });
  allSecs.forEach(s => spy.observe(s));

  // Sidebar
  const sb = document.getElementById('sidebar'), sbBk = document.getElementById('sbBackdrop');
  const mobMenuBtn = document.getElementById('mobMenuBtn');
  const closeSbBtn = document.getElementById('closeSbBtn');
  const desktopMenuBtn = document.getElementById('desktopMenuBtn');
  const mobileViewport = window.matchMedia('(max-width: 1023px)');
  function setSb(open) {
    document.body.classList.toggle('mobile-sidebar-open', open);
    sb.classList.toggle('-translate-x-full', !open);
    sbBk.classList.toggle('opacity-0', !open);
    sbBk.classList.toggle('pointer-events-none', !open);
    mobMenuBtn.setAttribute('aria-expanded', String(open));
    closeSbBtn.setAttribute('aria-expanded', String(open));
  }
  function setDesktopSb(open) {
    document.body.classList.toggle('sidebar-collapsed', !open);
    desktopMenuBtn.setAttribute('aria-expanded', String(open));
    desktopMenuBtn.setAttribute('aria-label', open ? 'Close sidebar' : 'Open sidebar');
    desktopMenuBtn.title = open ? 'Close sidebar' : 'Open sidebar';
  }
  setSb(false);
  setDesktopSb(false);
  mobMenuBtn.addEventListener('click', () => setSb(true));
  closeSbBtn.addEventListener('click', () => setSb(false));
  desktopMenuBtn.addEventListener('click', () => setDesktopSb(document.body.classList.contains('sidebar-collapsed')));
  sbBk.addEventListener('click', () => setSb(false));
  document.getElementById('tocNav').addEventListener('click', e => {
    if (mobileViewport.matches && e.target.closest('a')) setSb(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (mobileViewport.matches) setSb(false);
    else if (!document.body.classList.contains('sidebar-collapsed')) setDesktopSb(false);
  });

  /* ----------------------------------------------------------------------
     CODE DRAWER, EASING STUDIO & SHORTLIST MODALS
     ---------------------------------------------------------------------- */
  const cDr = document.getElementById('codeDrawer'), cBk = document.getElementById('codeBackdrop');
  const dNum = document.getElementById('drawerNum'), dTit = document.getElementById('drawerTitle'), dCd = document.getElementById('drawerCode');
  document.querySelectorAll('.code-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const s = elements.find(x => x.id === btn.dataset.id);
      dNum.textContent = `ELEMENT #${s.id}`; dTit.textContent = s.name; dCd.textContent = s.code;
      cBk.classList.remove('hidden');
      requestAnimationFrame(() => { cBk.classList.remove('opacity-0'); cDr.classList.remove('translate-x-full'); });
    });
  });
  function closeCode() { cBk.classList.add('opacity-0'); cDr.classList.add('translate-x-full'); setTimeout(() => cBk.classList.add('hidden'), 250); }
  document.getElementById('closeCodeBtn').addEventListener('click', closeCode);
  cBk.addEventListener('click', closeCode);
  document.getElementById('copySnippetBtn').addEventListener('click', () => copyText(dCd.textContent, 'Snippet copied!'));

  // Easing Studio
  const easeModal = document.getElementById('easingModal');
  const easePresets = [
    { name:'Ease-Out Expo', css:'cubic-bezier(0.22, 1, 0.36, 1)', p:[0.22,1,0.36,1] },
    { name:'Spring Bounce', css:'cubic-bezier(0.34, 1.56, 0.64, 1)', p:[0.34,1.35,0.64,1] },
    { name:'Smooth Quart', css:'cubic-bezier(0.25, 1, 0.5, 1)', p:[0.25,1,0.5,1] },
    { name:'Linear', css:'linear', p:[0,0,1,1] },
  ];
  let selEase = easePresets[0], raceT = false;
  const epWrap = document.getElementById('easePresets');
  easePresets.forEach((ep, idx) => {
    const b = document.createElement('button');
    b.className = 'ep-b px-2.5 py-1 rounded-md font-mono text-[11px] border border-[var(--border-hair)] ' + (idx===0 ? 'bg-[#6A2FC8] text-[#F2E9FF]' : 'bg-[var(--bg-stage)] text-[var(--ink-muted)]');
    b.textContent = ep.name;
    b.addEventListener('click', () => {
      selEase = ep;
      epWrap.querySelectorAll('.ep-b').forEach(x => x.className='ep-b px-2.5 py-1 rounded-md font-mono text-[11px] border border-[var(--border-hair)] bg-[var(--bg-stage)] text-[var(--ink-muted)]');
      b.className = 'ep-b px-2.5 py-1 rounded-md font-mono text-[11px] bg-[#6A2FC8] text-[#F2E9FF]';
      const [x1,y1,x2,y2] = ep.p;
      document.getElementById('easePath').setAttribute('d', `M20,120 C${20+x1*120},${120-y1*100} ${20+x2*120},${120-y2*100} 140,20`);
      document.getElementById('easeCssOut').textContent = ep.css;
    });
    epWrap.appendChild(b);
  });
  document.getElementById('runRaceBtn').addEventListener('click', () => {
    raceT = !raceT;
    const r1 = document.getElementById('raceStd'), r2 = document.getElementById('raceSel');
    r1.style.transition = 'transform 0.9s linear'; r2.style.transition = `transform 0.9s ${selEase.css}`;
    r1.style.transform = r2.style.transform = raceT ? 'translateX(150px)' : 'translateX(0)';
  });
  document.getElementById('copyEaseBtn').addEventListener('click', () => copyText(selEase.css, 'Easing copied!'));
  document.getElementById('openEasingBtn').addEventListener('click', () => { easeModal.classList.remove('hidden'); easeModal.classList.add('flex'); });
  document.getElementById('closeEasingBtn').addEventListener('click', () => { easeModal.classList.add('hidden'); easeModal.classList.remove('flex'); });

  // Shortlist Modal
  const slModal = document.getElementById('shortlistModal'), slBody = document.getElementById('shortlistBody');
  function openShortlist() {
    const list = elements.filter(s => saved.has(s.id));
    slBody.innerHTML = list.length
      ? list.map(s => `<div class="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-stage)] border border-[var(--border-hair)]"><div><span class="font-mono text-xs text-[#9D71E8] mr-2">#${s.id}</span><span>${s.name}</span></div><button class="rm-sl font-mono text-[10px] text-[#D1B8FF]" data-id="${s.id}">Remove</button></div>`).join('')
      : `<p class="text-center text-[var(--ink-muted)] py-8 font-mono text-xs">No bookmarks yet. Click ★ on any element.</p>`;
    slModal.classList.remove('hidden'); slModal.classList.add('flex');
  }
  slBody.addEventListener('click', e => {
    const rm = e.target.closest('.rm-sl');
    if (rm) { saved.delete(rm.dataset.id); syncSaved(); openShortlist(); }
  });
  document.getElementById('openShortlistBtn').addEventListener('click', openShortlist);
  document.getElementById('mobStarBtn').addEventListener('click', openShortlist);
  document.getElementById('closeShortlistBtn').addEventListener('click', () => { slModal.classList.add('hidden'); slModal.classList.remove('flex'); });
  document.getElementById('clearShortlistBtn').addEventListener('click', () => { saved.clear(); syncSaved(); openShortlist(); });
  document.getElementById('copyMdBtn').addEventListener('click', () => {
    const md = elements.filter(s => saved.has(s.id)).map(s => `- **#${s.id} ${s.name}** (${s.badge})`).join('\n');
    if (md) copyText(md, 'Shortlist copied as Markdown!');
  });

  /* ----------------------------------------------------------------------
     INTERACTIVE ELEMENT CONTROLLERS
     ---------------------------------------------------------------------- */
  // 06. Magnetic
  const st06=document.getElementById('st06'), b06=document.getElementById('b06'), t06=document.getElementById('t06');
  st06.addEventListener('mousemove', e => { const r=b06.getBoundingClientRect(), dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height/2); if(Math.hypot(dx,dy)<110){b06.style.transform=`translate(${dx*.32}px,${dy*.32}px)`;t06.style.transform=`translate(${dx*.12}px,${dy*.12}px)`;}else{b06.style.transform=t06.style.transform='translate(0,0)';} });
  st06.addEventListener('mouseleave', () => b06.style.transform=t06.style.transform='translate(0,0)');

  // 09. Spark Burst
  const st09=document.getElementById('st09');
  document.getElementById('b09').addEventListener('click', () => {
    const cols=['#6A2FC8','#9D71E8','#D1B8FF','#F2E9FF'];
    for(let i=0;i<18;i++){ const p=document.createElement('span'), a=(Math.PI*2*i)/18, d=36+Math.random()*42; p.style.cssText=`position:absolute;left:50%;top:50%;width:6px;height:6px;border-radius:50%;background:${cols[i%4]};pointer-events:none;transition:transform .55s cubic-bezier(.16,1,.3,1),opacity .55s`; st09.appendChild(p); requestAnimationFrame(()=>{p.style.transform=`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(0)`;p.style.opacity='0';}); setTimeout(()=>p.remove(),580); }
  });

  // 12. Ripple
  const b12=document.getElementById('b12');
  b12.addEventListener('click', e => { const r=b12.getBoundingClientRect(), sz=Math.max(r.width,r.height), c=document.createElement('span'); c.className='rip-dot'; c.style.width=c.style.height=sz+'px'; c.style.left=(e.clientX-r.left-sz/2)+'px'; c.style.top=(e.clientY-r.top-sz/2)+'px'; b12.appendChild(c); setTimeout(()=>c.remove(),600); });

  // 13. Liquid Glass Glow
  const b13=document.getElementById('b13');
  b13.addEventListener('mousemove', e => { const r=b13.getBoundingClientRect(); b13.style.setProperty('--lx',(e.clientX-r.left)+'px'); b13.style.setProperty('--ly',(e.clientY-r.top)+'px'); });

  // 14. Submit Morph
  const b14=document.getElementById('b14'); let busy14=false;
  b14.addEventListener('click', () => {
    if(busy14) return; busy14=true; b14.style.width='40px'; b14.innerHTML='<span class="w-4 h-4 border-2 border-[#F2E9FF] border-t-transparent rounded-full animate-spin"></span>';
    setTimeout(()=>{ b14.style.width='9rem'; b14.style.background='#9D71E8'; b14.style.color='#0B0720'; b14.innerHTML='✓ Saved'; setTimeout(()=>{ b14.style.background='#6A2FC8'; b14.style.color='#F2E9FF'; b14.innerHTML='Submit'; busy14=false; },1200); },800);
  });

  // 15. Split Action
  const m15=document.getElementById('m15');
  document.getElementById('b15').addEventListener('click', () => { const o=m15.classList.contains('opacity-100'); m15.classList.toggle('opacity-100',!o); m15.classList.toggle('scale-100',!o); m15.classList.toggle('pointer-events-none',o); });

  // 17. Matrix Scramble
  const t17=document.getElementById('t17'), gl='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_#'; let tm17;
  t17.addEventListener('mouseenter', () => { let it=0, tgt=t17.dataset.v; clearInterval(tm17); tm17=setInterval(()=>{ t17.textContent=tgt.split('').map((c,i)=>i<it?tgt[i]:gl[Math.floor(Math.random()*gl.length)]).join(''); if(it>=tgt.length) clearInterval(tm17); it+=.5; },28); });

  // 24. Letter Wave
  const t24=document.getElementById('t24');
  'SLAYER'.split('').forEach((c,i)=>{ const s=document.createElement('span'); s.textContent=c; s.style.transitionDelay=(i*30)+'ms'; t24.appendChild(s); });

  // 27. Typewriter
  const tw27=document.getElementById('tw27'); let tm27;
  function run27(){ clearInterval(tm27); const s='SLAYER.init({ theme: "void" });'; let i=0; tw27.textContent=''; tm27=setInterval(()=>{ tw27.textContent+=s[i++]; if(i>=s.length) clearInterval(tm27); },52); }
  run27(); document.getElementById('b27').addEventListener('click', run27);

  // 30. Dot & Ring
  const st30=document.getElementById('st30'), d30=document.getElementById('d30'), r30=document.getElementById('r30'), tg30=document.getElementById('tg30');
  let mx30=0,my30=0,rx30=0,ry30=0,on30=false,frame30=0;
  function lp30(){
    frame30=0;
    if(!on30) return;
    rx30+=(mx30-rx30)*0.16; ry30+=(my30-ry30)*0.16;
    r30.style.left=rx30+'px'; r30.style.top=ry30+'px';
    if(Math.abs(mx30-rx30)+Math.abs(my30-ry30)>.1) frame30=requestAnimationFrame(lp30);
  }
  st30.addEventListener('mousemove', e => { const r=st30.getBoundingClientRect(); mx30=e.clientX-r.left; my30=e.clientY-r.top; d30.style.left=mx30+'px'; d30.style.top=my30+'px'; d30.style.opacity=r30.style.opacity='1'; on30=true; if(!frame30) frame30=requestAnimationFrame(lp30); });
  st30.addEventListener('mouseleave', ()=>{ d30.style.opacity=r30.style.opacity='0'; on30=false; if(frame30) cancelAnimationFrame(frame30); frame30=0; });
  tg30.addEventListener('mouseenter', ()=>{ r30.style.width=r30.style.height='52px'; });
  tg30.addEventListener('mouseleave', ()=>{ r30.style.width=r30.style.height='36px'; });

  // 31. Pill Pointer
  const st31=document.getElementById('st31'), pl31=document.getElementById('pl31');
  st31.querySelectorAll('.p31-t').forEach(t => t.addEventListener('mouseenter', ()=> pl31.textContent = t.dataset.lbl));
  st31.addEventListener('mousemove', e => { const r=st31.getBoundingClientRect(); pl31.style.left=(e.clientX-r.left)+'px'; pl31.style.top=(e.clientY-r.top)+'px'; pl31.style.opacity='1'; });
  st31.addEventListener('mouseleave', ()=> pl31.style.opacity='0');

  // 32. Torch
  const st32=document.getElementById('st32'), m32=document.getElementById('m32');
  st32.addEventListener('mousemove', e => { const r=st32.getBoundingClientRect(); m32.style.background=`radial-gradient(88px circle at ${e.clientX-r.left}px ${e.clientY-r.top}px, transparent 0%, rgba(11,7,32,0.96) 100%)`; });

  // 33. Difference
  const st33=document.getElementById('st33'), c33=document.getElementById('c33');
  st33.addEventListener('mousemove', e => { const r=st33.getBoundingClientRect(); c33.style.left=(e.clientX-r.left)+'px'; c33.style.top=(e.clientY-r.top)+'px'; c33.style.opacity='1'; });
  st33.addEventListener('mouseleave', ()=> c33.style.opacity='0');

  // 34. Floating Preview
  const st34=document.getElementById('st34'), pr34=document.getElementById('pr34');
  st34.querySelectorAll('.r34').forEach(r => { r.addEventListener('mouseenter', ()=>{ pr34.style.background=r.dataset.bg; pr34.style.opacity='1'; }); r.addEventListener('mouseleave', ()=> pr34.style.opacity='0'); });
  st34.addEventListener('mousemove', e => { const r=st34.getBoundingClientRect(); pr34.style.left=(e.clientX-r.left+14)+'px'; pr34.style.top=(e.clientY-r.top-30)+'px'; });

  // 35. Sparkle Canvas
  const st35=document.getElementById('st35'), cv35=document.getElementById('cv35'), cx35=cv35.getContext('2d');
  let sp35=[],frame35=0; const cols35=['#6A2FC8','#9D71E8','#D1B8FF','#F2E9FF'];
  let width35=0,height35=0;
  function rs35(){ ({width:width35,height:height35}=fitCanvasToStage(cv35,st35,cx35)); }
  const resizeObserver35=new ResizeObserver(rs35);
  resizeObserver35.observe(st35);
  window.addEventListener('resize', rs35);
  function lp35(){
    frame35=0;
    cx35.clearRect(0,0,width35,height35);
    sp35=sp35.filter(p=>p.life>.02);
    sp35.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.life*=.92;cx35.globalAlpha=p.life;cx35.fillStyle=p.c;cx35.beginPath();cx35.arc(p.x,p.y,2.6*p.life,0,Math.PI*2);cx35.fill();});
    cx35.globalAlpha=1;
    if(sp35.length) frame35=requestAnimationFrame(lp35);
  }
  st35.addEventListener('mousemove', e => { const r=st35.getBoundingClientRect(); for(let i=0;i<2;i++) sp35.push({x:e.clientX-r.left,y:e.clientY-r.top,vx:(Math.random()-.5)*1.4,vy:(Math.random()-.5)*1.4,life:1,c:cols35[Math.floor(Math.random()*4)]}); if(!frame35) frame35=requestAnimationFrame(lp35); });

  // 36. Magnetic Dot Grid
  const st36=document.getElementById('st36');
  for(let i=0;i<28;i++){ const d=document.createElement('div'); d.className='w-2 h-2 rounded-full bg-[#D1B8FF]/35 transition-transform duration-100'; st36.appendChild(d); }
  let dotCenters36=[];
  function cacheDotCenters36(){
    const r=st36.getBoundingClientRect();
    dotCenters36=[...st36.children].map(d=>{
      const bounds=d.getBoundingClientRect();
      return {element:d,x:bounds.left-r.left+bounds.width/2,y:bounds.top-r.top+bounds.height/2};
    });
  }
  st36.addEventListener('mouseenter', cacheDotCenters36);
  st36.addEventListener('mousemove', e => {
    const r=st36.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top;
    dotCenters36.forEach(({element:d,x:dotX,y:dotY}) => {
      const dx=x-dotX, dy=y-dotY, distSquared=dx*dx+dy*dy;
      if(distSquared<75*75){ d.style.transform=`translate(${dx*.22}px,${dy*.22}px) scale(1.4)`; d.style.background='#9D71E8'; }
      else { d.style.transform=''; d.style.background=''; }
    });
  });
  st36.addEventListener('mouseleave', ()=> [...st36.children].forEach(d=>{ d.style.transform=''; d.style.background=''; }));

  // 37. Shockwave Pad
  const st37=document.getElementById('st37');
  st37.addEventListener('click', e => {
    const r=st37.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top;
    [0,110].forEach(del => setTimeout(()=>{ const el=document.createElement('span'); el.className='shock-ring'; el.style.left=x+'px'; el.style.top=y+'px'; st37.appendChild(el); setTimeout(()=>el.remove(),760); }, del));
  });

  // 38. 3D Tilt
  const c38=document.getElementById('c38'), g38=document.getElementById('g38');
  c38.addEventListener('mousemove', e => { const r=c38.getBoundingClientRect(), px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height; c38.style.transform=`rotateX(${(0.5-py)*22}deg) rotateY(${(px-0.5)*22}deg)`; g38.style.opacity='1'; g38.style.background=`radial-gradient(circle at ${px*100}% ${py*100}%, rgba(242,233,255,0.35), transparent 60%)`; });
  c38.addEventListener('mouseleave', ()=>{ c38.style.transform=''; g38.style.opacity='0'; });

  // 40. Holographic Foil
  const c40=document.getElementById('c40'), f40=document.getElementById('f40');
  c40.addEventListener('mousemove', e => { const r=c40.getBoundingClientRect(), deg=((e.clientX-r.left)/r.width)*180+45; f40.style.background=`linear-gradient(${deg}deg,#25134D,#6A2FC8,#9D71E8,#F2E9FF)`; f40.style.opacity='0.82'; });
  c40.addEventListener('mouseleave', ()=> f40.style.opacity='0.55');

  // 42. Border Glow Bento
  const g42=document.getElementById('g42');
  g42.addEventListener('mousemove', e => g42.querySelectorAll('.bglow-c').forEach(c => { const r=c.getBoundingClientRect(); c.style.setProperty('--bx',(e.clientX-r.left)+'px'); c.style.setProperty('--by',(e.clientY-r.top)+'px'); }));

  // 45. Before/After
  const cmp45=document.getElementById('cmp45'), cb45=document.getElementById('cb45'), ch45=document.getElementById('ch45'); let dr45=false;
  function u45(cx){ const r=cmp45.getBoundingClientRect(), p=Math.max(5,Math.min(95,((cx-r.left)/r.width)*100)); cb45.style.clipPath=`inset(0 ${100-p}% 0 0)`; ch45.style.left=p+'%'; }
  cmp45.addEventListener('pointerdown', e => { dr45=true; u45(e.clientX); });
  window.addEventListener('pointermove', e => { if(dr45) u45(e.clientX); });
  window.addEventListener('pointerup', ()=> dr45=false);

  // 47. Accordion
  document.querySelectorAll('#acc47 .acc-i').forEach(it => it.addEventListener('click', ()=> it.classList.toggle('open')));

  // 48. Toggle & Check
  const tg48=document.getElementById('tg48'), kn48=tg48.querySelector('.sp-knob'); let on48=false;
  tg48.addEventListener('click', ()=>{ on48=!on48; tg48.style.background=on48?'#6A2FC8':'#25134D'; kn48.style.transform=on48?'translateX(24px)':'translateX(0)'; });
  document.getElementById('mk48').addEventListener('click', function(){ this.classList.toggle('checked'); });

  // 49. Segmented Tabs
  const sg49=document.getElementById('sg49'), sp49=document.getElementById('sp49'), sb49=sg49.querySelectorAll('.sb49');
  function mv49(b){ sp49.style.width=b.offsetWidth+'px'; sp49.style.transform=`translateX(${b.offsetLeft-4}px)`; sb49.forEach(x=>{ x.classList.toggle('text-[#F2E9FF]',x===b); x.classList.toggle('text-[var(--ink-muted)]',x!==b); }); }
  setTimeout(()=> mv49(sb49[0]), 80); sb49.forEach(b => b.addEventListener('click', ()=> mv49(b)));

  // 50. Live Visual Style Switcher
  const sCard50=document.getElementById('sCard50'), sTitle50=document.getElementById('sTitle50');
  const sMap50 = {
    glass:  { t:'Glassmorphism', cls:'rounded-2xl bg-[#F2E9FF]/12 backdrop-blur-md border border-[#D1B8FF]/30 text-[#F2E9FF] shadow-xl' },
    clay:   { t:'Claymorphism', cls:'rounded-3xl bg-[#9D71E8] text-[#0B0720] shadow-[inset_4px_4px_10px_rgba(242,233,255,0.6),inset_-6px_-6px_12px_rgba(37,19,77,0.4),8px_12px_20px_rgba(11,7,32,0.5)]' },
    neu:    { t:'Neumorphism', cls:'rounded-2xl bg-[#25134D] text-[#F2E9FF] shadow-[7px_7px_14px_#0B0720,-6px_-6px_14px_rgba(157,113,232,0.2)]' },
    brutal: { t:'Neo-Brutalism', cls:'rounded-none bg-[#D1B8FF] text-[#0B0720] border-2 border-[#0B0720] shadow-[6px_6px_0_#6A2FC8]' },
    liquid: { t:'Liquid Glass', cls:'rounded-3xl bg-gradient-to-br from-[#F2E9FF]/22 to-[#6A2FC8]/20 backdrop-blur-xl border border-[#F2E9FF]/40 text-[#F2E9FF] shadow-[inset_0_1px_1px_rgba(242,233,255,0.6),0_12px_28px_rgba(106,47,200,0.45)]' },
    swiss:  { t:'Swiss Editorial', cls:'rounded-none bg-[#F2E9FF] text-[#0B0720] border-t-4 border-t-[#6A2FC8]' },
  };
  function set50(k){ sCard50.className='w-64 p-4 transition-all duration-300 '+sMap50[k].cls; sTitle50.textContent=sMap50[k].t; }
  set50('glass');
  document.querySelectorAll('.s50b').forEach(b => b.addEventListener('click', ()=>{
    document.querySelectorAll('.s50b').forEach(x=> x.className='s50b px-3 py-1 rounded-full font-mono text-[11px] panel text-[var(--ink-muted)]');
    b.className='s50b px-3 py-1 rounded-full font-mono text-[11px] bg-[#6A2FC8] text-[#F2E9FF]';
    set50(b.dataset.k);
  }));

  // 51. macOS Dock
  const dk51=document.getElementById('dk51'), di51=dk51.querySelectorAll('.di51');
  let dockX51=null, dockFrame51=0, dockCenters51=[];
  function measureDock51(){
    const bounds=dk51.getBoundingClientRect();
    dockCenters51=[...di51].map(icon=>{
      const rect=icon.getBoundingClientRect();
      return rect.left-bounds.left+rect.width/2;
    });
  }
  function animateDock51(){
    dockFrame51=0;
    if(dockX51===null){ di51.forEach(icon=>icon.style.transform=''); return; }
    const bounds=dk51.getBoundingClientRect();
    const x=dockX51-bounds.left;
    di51.forEach((icon,index)=>{
      const distance=Math.abs(x-dockCenters51[index]);
      const influence=Math.max(0,1-distance/112);
      const scale=1+0.62*Math.sin(influence*Math.PI/2);
      icon.style.transform=`translateY(${-influence*9}px) scale(${scale})`;
    });
  }
  function scheduleDock51(){
    if(!dockFrame51) dockFrame51=requestAnimationFrame(animateDock51);
  }
  dk51.addEventListener('pointerenter', e=>{
    measureDock51();
    dockX51=e.clientX;
    scheduleDock51();
  });
  dk51.addEventListener('pointermove', e=>{
    dockX51=e.clientX;
    scheduleDock51();
  });
  dk51.addEventListener('pointerleave', ()=>{
    dockX51=null;
    if(!dockFrame51) dockFrame51=requestAnimationFrame(animateDock51);
  });
  dk51.addEventListener('focusin', measureDock51);
  dk51.addEventListener('focusout', ()=>{
    if(dockX51===null) di51.forEach(icon=>icon.style.transform='');
  });
  new ResizeObserver(measureDock51).observe(dk51);

  // 52. Command Palette
  document.getElementById('cm52').addEventListener('input', e => { const q=e.target.value.toLowerCase(); document.querySelectorAll('.ci52').forEach(i => i.classList.toggle('hidden', !i.textContent.toLowerCase().includes(q))); });

  // 54. Toast Stack
  const sk54=document.getElementById('sk54');
  document.querySelectorAll('.t54').forEach(b => b.addEventListener('click', ()=>{
    const el=document.createElement('div'); el.className='px-2.5 py-1 rounded-lg bg-[#25134D] border border-[#9D71E8]/40 text-[#F2E9FF] font-mono text-[10px] flex items-center gap-2';
    el.innerHTML=`<span class="w-1.5 h-1.5 rounded-full bg-[#9D71E8]"></span>${b.dataset.m}`;
    sk54.appendChild(el); if(sk54.children.length>2) sk54.firstElementChild.remove();
  }));

  // 55. Skeleton
  let ld55=false;
  document.getElementById('b55').addEventListener('click', ()=>{
    ld55=!ld55;
    document.getElementById('sk55').innerHTML = ld55
      ? `<div class="w-9 h-9 rounded-full bg-[#6A2FC8] text-[#F2E9FF] flex items-center justify-center font-display font-bold">N</div><div><div class="text-xs font-semibold">Nova Vance</div><div class="font-mono text-[10px] text-[#9D71E8]">Motion Engineer</div></div>`
      : `<div class="w-9 h-9 rounded-full skel-l shrink-0"></div><div class="flex-1 space-y-1.5"><div class="h-2.5 w-3/4 rounded skel-l"></div><div class="h-2 w-1/2 rounded skel-l"></div></div>`;
  });

  // 56. Stepper
  let st56=1; const br56=document.getElementById('br56'), d56=document.querySelectorAll('.d56');
  function u56(){ br56.style.width=((st56-1)*50)+'%'; d56.forEach((d,i)=>{ const dn=i+1<=st56; d.style.background=dn?'#6A2FC8':''; d.style.color=dn?'#F2E9FF':''; }); }
  document.getElementById('n56').addEventListener('click', ()=>{ st56=Math.min(3,st56+1); u56(); });
  document.getElementById('p56').addEventListener('click', ()=>{ st56=Math.max(1,st56-1); u56(); });

  // 57. Radial FAB
  const fab57=document.getElementById('fab57'), fi57=document.querySelectorAll('.fi57'); let o57=false;
  const pos57=[[-48,-24],[0,-52],[48,-24]];
  fab57.addEventListener('click', ()=>{ o57=!o57; fab57.style.transform=o57?'rotate(45deg)':''; fi57.forEach((f,i)=>{ f.style.opacity=o57?'1':'0'; f.style.pointerEvents=o57?'auto':'none'; f.style.transform=o57?`translate(${pos57[i][0]}px,${pos57[i][1]}px)`:'translate(0,0)'; }); });

  // 58. Tag Pills
  document.querySelectorAll('.tp58').forEach(b => b.addEventListener('click', ()=>{
    const on = b.classList.toggle('bg-[#6A2FC8]');
    b.classList.toggle('text-[#F2E9FF]', on); b.classList.toggle('panel', !on); b.classList.toggle('text-[var(--ink-muted)]', !on);
    const lbl = b.textContent.replace(/^✓\s*/,''); b.textContent = on ? '✓ ' + lbl : lbl;
  }));

  // 59. Star Rating
  const sr59=document.querySelectorAll('.sr59'); let rv59=3;
  function p59(n){ sr59.forEach(s => { const on=+s.dataset.v<=n; s.classList.toggle('text-[#9D71E8]',on); s.classList.toggle('text-[#D1B8FF]/30',!on); }); }
  sr59.forEach(s => { s.addEventListener('mouseenter', ()=> p59(+s.dataset.v)); s.addEventListener('click', ()=>{ rv59=+s.dataset.v; p59(rv59); }); });
  document.getElementById('st59').addEventListener('mouseleave', ()=> p59(rv59));

  // 60. Expanding Search
  const sb60=document.getElementById('sb60'), in60=document.getElementById('in60'); let o60=false;
  document.getElementById('bt60').addEventListener('click', ()=>{ o60=!o60; sb60.style.width=o60?'210px':'40px'; if(o60) setTimeout(()=>in60.focus(),150); });

  // 62. Font Pairing Tester
  const fp62=document.getElementById('fp62');
  document.querySelectorAll('.fb62').forEach(b => b.addEventListener('click', ()=>{
    document.querySelectorAll('.fb62').forEach(x=> x.className='fb62 px-2 py-0.5 rounded panel font-mono text-[10px]');
    b.className='fb62 px-2 py-0.5 rounded bg-[#6A2FC8] text-[#F2E9FF] font-mono text-[10px]';
    fp62.className = b.dataset.f + ' text-2xl leading-tight';
  }));

  // 63. Gradient Lab
  const gr63=document.getElementById('gr63'), ang63=document.getElementById('ang63');
  ang63.addEventListener('input', ()=> gr63.style.background=`linear-gradient(${ang63.value}deg,#0B0720,#6A2FC8,#D1B8FF)`);
  document.getElementById('cp63').addEventListener('click', ()=> copyText(`background: linear-gradient(${ang63.value}deg, #0B0720, #6A2FC8, #D1B8FF);`, 'Gradient CSS copied!'));

  // 65. Radius Explorer
  const rd65=document.getElementById('rd65'), sl65=document.getElementById('sl65');
  sl65.addEventListener('input', ()=>{ rd65.style.borderRadius=sl65.value+'px'; rd65.textContent=sl65.value+'px'; });

  // 66. Blur Inspector
  const gl66=document.getElementById('gl66'), sl66=document.getElementById('sl66');
  sl66.addEventListener('input', ()=>{ gl66.style.backdropFilter=`blur(${sl66.value}px)`; gl66.textContent=`blur(${sl66.value}px)`; });

  // 69. Text Opacity Scrub
  const tx69=document.getElementById('tx69'), sl69=document.getElementById('sl69');
  const w69='Luminous purple motion brings stillness and depth to digital interfaces.'.split(' ');
  tx69.innerHTML=w69.map(w=>`<span class="transition-opacity duration-150 opacity-20">${w} </span>`).join('');
  function u69(){ const p=sl69.value/100; [...tx69.children].forEach((s,i)=> s.style.opacity=p>=i/w69.length?'1':'0.2'); }
  sl69.addEventListener('input', u69); u69();
  let revealVisible69=false, revealFrame69=0;
  function syncScrollReveal69(){
    revealFrame69=0;
    if(!revealVisible69) return;
    const bounds=tx69.parentElement.getBoundingClientRect();
    const progress=Math.max(0,Math.min(1,(window.innerHeight-bounds.top)/(window.innerHeight+bounds.height)));
    const value=String(Math.round(progress*100));
    if(sl69.value!==value){ sl69.value=value; u69(); }
  }
  const revealObserver69=new IntersectionObserver(entries=>{
    revealVisible69=entries.some(entry=>entry.isIntersecting);
    if(revealVisible69) syncScrollReveal69();
  });
  revealObserver69.observe(tx69.parentElement);
  window.addEventListener('scroll',()=>{
    if(revealVisible69&&!revealFrame69) revealFrame69=requestAnimationFrame(syncScrollReveal69);
  },{passive:true});

  // 70. Parallax
  const st70=document.getElementById('st70');
  st70.addEventListener('mousemove', e => { const r=st70.getBoundingClientRect(), nx=(e.clientX-r.left)/r.width-.5; document.getElementById('p70a').style.transform=`translateX(${nx*8}px)`; document.getElementById('p70b').style.transform=`translateX(${nx*18}px)`; document.getElementById('p70c').style.transform=`translateX(${nx*32}px)`; });

  // 71. Cascade
  const c71=document.querySelectorAll('#cg71 .st-it');
  document.getElementById('b71').addEventListener('click', ()=>{ c71.forEach(x=>x.classList.remove('in')); setTimeout(()=> c71.forEach((x,i)=> setTimeout(()=>x.classList.add('in'),i*90)),100); });

  // 72. Page Transitions
  const ov72=document.getElementById('ov72'); let o72=false;
  document.getElementById('pt1').addEventListener('click', ()=>{ o72=!o72; ov72.style.clipPath=o72?'circle(150% at 50% 85%)':'circle(0% at 50% 85%)'; });
  document.getElementById('pt2').addEventListener('click', ()=>{ o72=!o72; ov72.style.clipPath=o72?'inset(0 0 0 0)':'inset(0 100% 0 0)'; });
  document.getElementById('pt3').addEventListener('click', ()=>{ o72=!o72; ov72.style.clipPath=o72?'polygon(0 0,100% 0,100% 100%,0 100%)':'polygon(0 0,0 0,0 100%,0 100%)'; });

  // 73. FLIP Morph
  const fl73=document.getElementById('fl73'); let ex73=false;
  fl73.addEventListener('click', ()=>{
    const a=fl73.getBoundingClientRect(); ex73=!ex73;
    fl73.style.width=ex73?'100%':'6rem'; fl73.style.height=ex73?'100%':'4rem';
    const b=fl73.getBoundingClientRect();
    fl73.animate([{transformOrigin:'top left',transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width},${a.height/b.height})`},{transformOrigin:'top left',transform:'none'}],{duration:400,easing:'cubic-bezier(.22,1,.36,1)'});
  });

  // 75. Film Grain Toggle
  document.getElementById('b75').addEventListener('click', ()=> document.getElementById('gr75').classList.toggle('hidden'));

  // 76. Particle Constellation
  const st76=document.getElementById('st76'), cv76=document.getElementById('cv76'), cx76=cv76.getContext('2d');
  const pCols76=['#6A2FC8','#9D71E8','#D1B8FF','#F2E9FF'];
  let nd76=[], ms76={x:-999,y:-999},frame76=0,visible76=false,width76=0,height76=0;
  function in76(){
    ({width:width76,height:height76}=fitCanvasToStage(cv76,st76,cx76));
    nd76=width76&&height76?Array.from({length:44},(_,i)=>({x:Math.random()*width76,y:Math.random()*height76,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,c:pCols76[i%4]})):[];
    if(visible76&&width76&&height76&&!frame76) frame76=requestAnimationFrame(lp76);
  }
  const resizeObserver76=new ResizeObserver(in76);
  resizeObserver76.observe(st76);
  window.addEventListener('resize',in76);
  st76.addEventListener('mousemove', e => { const r=st76.getBoundingClientRect(); ms76.x=e.clientX-r.left; ms76.y=e.clientY-r.top; });
  st76.addEventListener('mouseleave', ()=>{ ms76.x=-999; ms76.y=-999; });
  function lp76(){
    frame76=0;
    if(!visible76||!width76||!height76) return;
    cx76.clearRect(0,0,width76,height76);
    nd76.forEach((n,i)=>{
      n.x+=n.vx; n.y+=n.vy; if(n.x<0||n.x>width76) n.vx*=-1; if(n.y<0||n.y>height76) n.vy*=-1;
      cx76.fillStyle=n.c; cx76.beginPath(); cx76.arc(n.x,n.y,2.2,0,Math.PI*2); cx76.fill();
      for(let j=i+1;j<nd76.length;j++){
        const o=nd76[j], dx=n.x-o.x, dy=n.y-o.y, distanceSquared=dx*dx+dy*dy;
        if(distanceSquared<92*92){ const d=Math.sqrt(distanceSquared); cx76.strokeStyle=`rgba(209,184,255,${(1-d/92)*.24})`; cx76.lineWidth=.8; cx76.beginPath(); cx76.moveTo(n.x,n.y); cx76.lineTo(o.x,o.y); cx76.stroke(); }
      }
      const dx=n.x-ms76.x, dy=n.y-ms76.y, distanceSquared=dx*dx+dy*dy;
      if(distanceSquared<120*120){ const dm=Math.sqrt(distanceSquared); cx76.strokeStyle=`rgba(157,113,232,${(1-dm/120)*.7})`; cx76.beginPath(); cx76.moveTo(n.x,n.y); cx76.lineTo(ms76.x,ms76.y); cx76.stroke(); }
    });
    frame76=requestAnimationFrame(lp76);
  }
  const observer76=new IntersectionObserver(entries=>{
    visible76=entries.some(entry=>entry.isIntersecting);
    if(visible76&&width76&&height76&&!frame76) frame76=requestAnimationFrame(lp76);
    else if(!visible76&&frame76){ cancelAnimationFrame(frame76); frame76=0; }
  });
  observer76.observe(st76);
});
