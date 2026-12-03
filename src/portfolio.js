const projects = [
  ['timeless', 'Timeless', 'Visual design'], ['game', 'Play / Game', 'Digital artwork'], ['build', 'Built worlds', 'Visual design'],
  ['driven', 'Driven', 'Creative direction'], ['ideas', 'Ideas in form', 'Concept artwork'], ['sound', 'Sound & vision', 'Visual design'],
  ['food', 'Made to savour', 'Campaign artwork'], ['travel', 'Somewhere else', 'Visual design'], ['space', 'Into the unknown', 'Concept artwork'],
  ['play', 'Playful by nature', 'Digital artwork'], ['cleaner', 'A cleaner world', 'Campaign artwork'], ['steps', 'One step further', 'Visual design'],
];
const services = [
  ['Video Editing', 'Story-first edits with considered pacing, music and a finish that feels right.', 'p01_timeless.png'],
  ['VFX & CGI', 'Compositing, visual effects and dimensional imagery that give an idea a new reality.', 'p09_space.png'],
  ['Motion Graphics', 'Graphic systems brought to life with rhythm, clarity and a little cinematic energy.', 'p05_ideas.png'],
  ['AI Video Creation', 'AI-assisted visual exploration and video crafted around your brief and creative direction.', 'p04_driven.png'],
  ['Graphic Design', 'Distinctive graphic identities, layouts and campaign visuals built for real screens.', 'p03_build.png'],
  ['Photo Editing', 'Thoughtful retouching, colour and image finishing with the original story intact.', 'p06_sound.png'],
  ['Website Development', 'Responsive, expressive web experiences that make the screen part of the story.', 'p11_cleaner.png'],
  ['App Development', 'Useful mobile-first product experiences shaped around the people using them.', 'p02_game.png'],
];
const chapters = [
  ['2021', 'The first frame', 'Every creative journey starts with a spark — and the decision to follow it.'],
  ['2022', 'Finding the rhythm', 'Learning how a cut, a pause and a sound can change the feeling of a story.'],
  ['2023', 'Beyond the frame', 'Exploring new ways to combine images, motion and visual effects.'],
  ['2024', 'Worlds in motion', 'Building richer visual ideas through design, compositing and movement.'],
  ['2025', 'A new set of tools', 'Exploring how emerging creative tools can open up the imagination.'],
  ['2026', 'The next chapter', 'More ideas to explore. More stories to bring to life.'],
];
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function mountProjects() {
  const grid = $('#projectGrid');
  projects.forEach(([id, title, category], i) => {
    const button = document.createElement('button');
    button.className = 'project-card'; button.type = 'button';
    button.setAttribute('aria-label', `Open ${title} portfolio visual`);
    const img = document.createElement('img');
    img.src = `public/projects/p${String(i + 1).padStart(2, '0')}_${id.replaceAll('-', '_')}.png`;
    // Filenames are source-of-truth in the existing asset library.
    img.alt = `${title} — portfolio artwork`; img.loading = i < 3 ? 'eager' : 'lazy'; img.decoding = 'async';
    // Keep mappings explicit: source filenames do not necessarily match display names.
    img.src = `public/projects/${['p01_timeless.png','p02_game.png','p03_build.png','p04_driven.png','p05_ideas.png','p06_sound.png','p07_food.png','p08_travel.png','p09_space.png','p10_play.png','p11_cleaner.png','p12_steps.png'][i]}`;
    const meta = document.createElement('span'); meta.className = 'project-card__meta';
    const text = document.createElement('span'); text.innerHTML = `<span class="project-card__name"></span><span class="project-card__category"></span>`;
    $('.project-card__name', text).textContent = title; $('.project-card__category', text).textContent = category;
    const arrow = document.createElement('span'); arrow.className = 'project-card__arrow'; arrow.setAttribute('aria-hidden', 'true'); arrow.textContent = '↗';
    meta.append(text, arrow); button.append(img, meta); button.dataset.projectIndex = String(i);
    button.addEventListener('click', () => openProject(i)); grid.append(button);
  });
}
function mountServices() {
  const list = $('#serviceList');
  services.forEach(([name, description, image], i) => {
    const row = document.createElement('article'); row.className = 'service-row';
    row.innerHTML = `<span class="service-row__num">0${i + 1}</span><h3></h3><p></p><img class="service-row__image" loading="lazy" decoding="async" alt=""><a class="service-row__link" aria-label="Ask about ${name}" href="mailto:anjanvfxgfx@gmail.com?subject=${encodeURIComponent(`Inquiry: ${name}`)}">↗</a>`;
    $('h3', row).textContent = name; $('p', row).textContent = description;
    const img = $('.service-row__image', row); img.src = `public/projects/${image}`; img.alt = `${name} visual example`;
    list.append(row);
  });
}
const dialog = $('#projectDialog'); let dialogReturnFocus = null;
function openProject(index) {
  const [id, title, category] = projects[index];
  const files = ['p01_timeless.png','p02_game.png','p03_build.png','p04_driven.png','p05_ideas.png','p06_sound.png','p07_food.png','p08_travel.png','p09_space.png','p10_play.png','p11_cleaner.png','p12_steps.png'];
  dialogReturnFocus = document.activeElement;
  $('#dialogImage').src = `public/projects/${files[index]}`; $('#dialogImage').alt = `${title} — portfolio artwork`;
  $('#dialogTitle').textContent = title; $('#dialogCategory').textContent = category.toUpperCase();
  if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  $('#dialogClose').focus();
}
$('#dialogClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => dialogReturnFocus?.focus());

function mountTimeline() {
  const buttons = $('#yearButtons');
  chapters.forEach(([year, title, description], index) => {
    const button = document.createElement('button'); button.className = 'year-button'; button.type = 'button';
    button.innerHTML = `<span>${year}</span>`; button.setAttribute('aria-pressed', String(index === 0));
    button.setAttribute('aria-label', `Show ${year}: ${title}`);
    button.addEventListener('click', () => selectChapter(index));
    button.addEventListener('keydown', e => {
      if (!['ArrowRight','ArrowLeft','Home','End'].includes(e.key)) return;
      e.preventDefault(); const next = e.key === 'Home' ? 0 : e.key === 'End' ? chapters.length - 1 : (index + (e.key === 'ArrowRight' ? 1 : -1) + chapters.length) % chapters.length;
      selectChapter(next); $$('.year-button')[next].focus();
    });
    buttons.append(button);
  });
  selectChapter(0);
}
function selectChapter(index) {
  const [year, title, description] = chapters[index];
  $$('.year-button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  $('#journeyNumber').textContent = `${String(index + 1).padStart(2, '0')} / 06`;
  $('#journeyYear').textContent = year; $('#journeyMilestone').textContent = title; $('#journeyDescription').textContent = description;
  const progress = index / (chapters.length - 1);
  const line = $('#timelineProgress'), spark = $('.timeline-rail__spark');
  if (innerWidth <= 680) { line.style.height = `${progress * 100}%`; line.style.width = '2px'; spark.style.top = `${progress * 100}%`; spark.style.left = '50%'; }
  else { line.style.width = `${progress * 100}%`; line.style.height = '2px'; spark.style.left = `${progress * 100}%`; spark.style.top = '50%'; }
  $('#clockMinute').style.transform = `rotate(${index * 72}deg)`;
  $('#clockHour').style.transform = `rotate(${index * 54}deg)`;
}

function setupNavigation() {
  const toggle = $('#menuToggle'), nav = $('#mobileNav');
  function closeMenu() { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation'); nav.hidden = true; }
  toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); nav.hidden = !open; if (open) $('a', nav).focus(); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', e => { if (!nav.hidden && !nav.contains(e.target) && !toggle.contains(e.target)) closeMenu(); });
  const targets = $$('main section[id]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) $$('.desktop-nav a').forEach(a => a.toggleAttribute('aria-current', a.hash === `#${entry.target.id}`)); }), { rootMargin: '-40% 0px -50% 0px' });
    targets.forEach(section => observer.observe(section));
  }
}
function setupReveal() {
  if (!('IntersectionObserver' in window) || prefersReduced) { $$('.project-card').forEach(el => el.classList.add('is-visible')); return; }
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); } }), { threshold: .12 });
  $$('.project-card').forEach(el => revealObserver.observe(el));
  $$('.section-heading,.intro__grid,.journey__head,.about__grid,.testimonials__inner,.contact__main').forEach(el => { el.classList.add('reveal'); revealObserver.observe(el); });
}

// A quiet, optional synthesized sound bed; no audio starts until the visitor opts in.
function setupSound() {
  const button = $('#soundToggle'), label = $('.sound-toggle__label', button); let context = null, nodes = [], enabled = false;
  const key = 'anjan-vfx-sound';
  function stop() { nodes.forEach(node => { try { node.stop?.(); node.disconnect?.(); } catch {} }); nodes = []; if (context?.state === 'running') context.suspend(); enabled = false; }
  async function start() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) { label.textContent = 'AUDIO UNAVAILABLE'; button.disabled = true; return; }
    context ??= new Audio(); await context.resume();
    const master = context.createGain(); master.gain.value = .025; master.connect(context.destination);
    [55, 82.4, 110].forEach((frequency, index) => { const osc = context.createOscillator(), gain = context.createGain(); osc.type = index === 1 ? 'triangle' : 'sine'; osc.frequency.value = frequency; gain.gain.value = index === 0 ? .44 : .15; osc.connect(gain); gain.connect(master); osc.start(); nodes.push(osc, gain); });
    nodes.push(master); enabled = true;
  }
  button.addEventListener('click', async () => {
    if (enabled) stop(); else await start();
    button.setAttribute('aria-pressed', String(enabled)); label.textContent = enabled ? 'SOUND ON' : 'SOUND OFF'; button.setAttribute('aria-label', enabled ? 'Turn cinematic sound off' : 'Turn cinematic sound on');
    try { sessionStorage.setItem(key, enabled ? 'on' : 'off'); } catch {}
  });
  try { if (sessionStorage.getItem(key) === 'on') { label.textContent = 'SOUND READY'; } } catch {}
  document.addEventListener('visibilitychange', () => { if (document.hidden && enabled) { context?.suspend(); } else if (!document.hidden && enabled) context?.resume(); });
}

function setupAtmosphere() {
  const canvas = $('#atmosphere'), gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const vertex = `attribute vec2 p; varying vec2 uv; void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
  const fragment = `precision mediump float; varying vec2 uv; uniform vec2 resolution; uniform float time; uniform vec2 pointer; float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);} void main(){vec2 p=uv;float aspect=resolution.x/resolution.y;p.x*=aspect;vec2 q=p-vec2(aspect*.52,.48);q+=pointer*.035;float n=0.;vec2 z=q*3.;for(int i=0;i<4;i++){n+=noise(z+time*.018)*.5;z*=1.83;}float cloud=smoothstep(.56,.94,n)*exp(-length(q)*1.75);float ember=exp(-length(q-vec2(.12,-.12))*4.2);float vignette=smoothstep(1.2,.1,length((uv-.5)*vec2(aspect,1.)));vec3 red=vec3(.31,.025,.035)*cloud+vec3(.20,.018,.022)*ember;float a=clamp((cloud*.29+ember*.12)*vignette,0.,.24);gl_FragColor=vec4(red,a);}`;
  function compile(type, source) { const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader); if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { gl.deleteShader(shader); return null; } return shader; }
  const vs = compile(gl.VERTEX_SHADER, vertex), fs = compile(gl.FRAGMENT_SHADER, fragment); if (!vs || !fs) return;
  const program = gl.createProgram(); gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program); const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW); const loc = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const resLoc=gl.getUniformLocation(program,'resolution'), timeLoc=gl.getUniformLocation(program,'time'), pointerLoc=gl.getUniformLocation(program,'pointer'); let w=0,h=0,raf=0,start=performance.now(),px=0,py=0,live=true;
  function resize(){const dpr=Math.min(devicePixelRatio||1,1.5);w=Math.floor(innerWidth*dpr);h=Math.floor(innerHeight*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}}
  function frame(now){if(!live||document.hidden)return;resize();gl.uniform2f(resLoc,w,h);gl.uniform1f(timeLoc,prefersReduced?0:(now-start)/1000);gl.uniform2f(pointerLoc,px,py);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!prefersReduced)raf=requestAnimationFrame(frame);}
  window.addEventListener('resize',resize,{passive:true});window.addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5},{passive:true});document.addEventListener('visibilitychange',()=>{live=!document.hidden;if(live)raf=requestAnimationFrame(frame);else cancelAnimationFrame(raf)});frame(performance.now());
}

mountProjects(); mountServices(); mountTimeline(); setupNavigation(); setupReveal(); setupSound(); setupAtmosphere();
$('#currentYear').textContent = String(new Date().getFullYear());
document.documentElement.classList.add('js-ready');
window.addEventListener('resize', () => { const active = $('.year-button[aria-pressed="true"]'); if (active) selectChapter($$('.year-button').indexOf(active)); }, { passive: true });
