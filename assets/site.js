/* Just Relax Bookkeeping — site behaviour and the design panel */
(function () {
  var root = document.documentElement;
  var KEY = 'jrb-design2';
  var fine = window.matchMedia && matchMedia('(pointer: fine)').matches;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var DEFAULTS = { theme: 'jrb', font: 'fraunces', size: 'normal', corners: 'soft', depth: 'soft',
    buttons: 'solid', bg: 'fields', hero: 'split', width: 'normal', motion: 'calm', cursor: 'leaves', brand: '' };

  // ---------------------------------------------------------------- options
  var THEMES = [
    ['jrb', 'Фирменный', ['#0F7C7D', '#D2A24C', '#F7FAFA']],
    ['meadow', 'Луг', ['#3E7A57', '#E2A54A', '#FAF8F2']],
    ['harvest', 'Урожай', ['#2F5D3A', '#C9973B', '#FBF7EF']],
    ['lake', 'Озеро', ['#23707E', '#E58B6D', '#F6FAFA']],
    ['linen', 'Лён', ['#A85B3B', '#6F8A5B', '#FAF6F0']],
    ['lavender', 'Лаванда', ['#6457A6', '#E39BB6', '#F9F8FC']],
    ['trust', 'Надёжный', ['#24477A', '#F2B544', '#F7F9FC']],
    ['barn', 'Амбар', ['#9A3B32', '#4E6E58', '#FAF6F2']],
    ['night', 'Тёмный', ['#121619', '#7ED3A4', '#F2C94C']]
  ];
  var FONTS = [
    ['mont', 'Как в логотипе', "'Montserrat',sans-serif"],
    ['fraunces', 'Тёплая классика', "'Fraunces',serif"],
    ['lora', 'Книжный', "'Lora',serif"],
    ['merri', 'Газетный', "'Merriweather',serif"],
    ['dm', 'Элегантный', "'DM Serif Display',serif"],
    ['nunito', 'Дружелюбный', "'Nunito',sans-serif"],
    ['quick', 'Мягкий', "'Quicksand',sans-serif"],
    ['inter', 'Современный', "'Inter',sans-serif"],
    ['atkinson', 'Очень читаемый', "'Atkinson Hyperlegible',sans-serif"]
  ];
  var SECTIONS = [
    { key: 'size', title: 'Размер текста', hint: 'для 65+ лучше «Крупнее»', items: [['normal', 'Обычный'], ['large', 'Крупнее'], ['xl', 'Самый крупный']] },
    { key: 'corners', title: 'Углы', items: [['sharp', 'Строгие'], ['soft', 'Мягкие'], ['round', 'Круглые'], ['pebble', 'Галька']] },
    { key: 'depth', title: 'Тени', items: [['flat', 'Плоско'], ['soft', 'Мягкие'], ['lifted', 'Объёмные']] },
    { key: 'buttons', title: 'Кнопки', items: [['solid', 'Сплошные'], ['soft', 'Мягкие'], ['glow', 'С сиянием']] },
    { key: 'bg', title: 'Фон страницы', items: [['clean', 'Чистый'], ['blobs', 'Пятна'], ['fields', 'Поля'], ['dots', 'Точки'], ['ledger', 'Тетрадь'], ['grid', 'Клетка']] },
    { key: 'hero', title: 'Верх страницы', items: [['split', 'Текст + картинка'], ['reverse', 'Картинка + текст'], ['center', 'По центру']] },
    { key: 'width', title: 'Ширина', items: [['narrow', 'Узкая'], ['normal', 'Обычная'], ['wide', 'Широкая']] },
    { key: 'motion', title: 'Анимации', items: [['off', 'Выкл'], ['calm', 'Спокойные'], ['lively', 'Живые']] },
    { key: 'cursor', title: 'Указатель мыши', hint: 'попробуйте кликнуть', items: [['plain', 'Обычный'], ['glow', 'Свечение'], ['ring', 'Кольцо'], ['leaves', 'Листочки']] }
  ];
  var PRESETS = [
    { name: 'Как логотип', desc: 'фирменные цвета', set: { theme: 'jrb', font: 'mont', size: 'normal', corners: 'round', depth: 'soft', buttons: 'solid', bg: 'blobs', hero: 'split', width: 'normal', motion: 'calm', cursor: 'leaves' } },
    { name: 'Бухгалтер 60+', desc: 'крупно и спокойно', set: { theme: 'meadow', font: 'atkinson', size: 'large', corners: 'soft', depth: 'soft', buttons: 'solid', bg: 'blobs', hero: 'split', width: 'normal', motion: 'calm', cursor: 'glow' } },
    { name: 'Ферма и семья', desc: 'тепло, по-домашнему', set: { theme: 'harvest', font: 'fraunces', size: 'normal', corners: 'round', depth: 'soft', buttons: 'solid', bg: 'fields', hero: 'split', width: 'normal', motion: 'calm', cursor: 'leaves' } },
    { name: 'Современный офис', desc: 'чётко и уверенно', set: { theme: 'trust', font: 'inter', size: 'normal', corners: 'soft', depth: 'lifted', buttons: 'glow', bg: 'grid', hero: 'split', width: 'wide', motion: 'lively', cursor: 'ring' } },
    { name: 'Мягко и легко', desc: 'дружелюбно, светло', set: { theme: 'lake', font: 'quick', size: 'normal', corners: 'pebble', depth: 'soft', buttons: 'soft', bg: 'dots', hero: 'center', width: 'normal', motion: 'lively', cursor: 'leaves' } }
  ];

  // ---------------------------------------------------------------- state
  var state = Object.assign({}, DEFAULTS);
  if (reduce) { state.motion = 'off'; state.cursor = 'plain'; }
  // saved choices are accepted only if they are one of the known options (nothing else gets into the page)
  function allowed(key) {
    if (key === 'theme') return THEMES.map(function (t) { return t[0]; });
    if (key === 'font') return FONTS.map(function (f) { return f[0]; });
    for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].key === key) return SECTIONS[i].items.map(function (it) { return it[0]; });
    return [];
  }
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved === 'object') Object.keys(DEFAULTS).forEach(function (k) {
      var v = saved[k];
      if (k === 'brand') { if (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v)) state.brand = v; }
      else if (allowed(k).indexOf(v) >= 0) state[k] = v;
    });
  } catch (e) {}

  function inkFor(hex) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) > 165 ? '#14201A' : '#FFFFFF';
  }

  function apply() {
    Object.keys(DEFAULTS).forEach(function (k) { if (k !== 'brand') root.setAttribute('data-' + k, state[k]); });
    if (state.brand) {
      root.style.setProperty('--brand', state.brand);
      root.style.setProperty('--brand-ink', inkFor(state.brand));
    } else {
      root.style.removeProperty('--brand'); root.style.removeProperty('--brand-ink');
    }
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    refreshPanel();
    if (state.motion === 'off') revealAll();
  }

  // ---------------------------------------------------------------- panel
  var dp = document.getElementById('dp');
  var toggle = document.getElementById('dp-toggle');

  function btn(key, value, inner, extraStyle) {
    return '<button data-k="' + key + '" data-v="' + value + '"' + (extraStyle ? ' style="' + extraStyle + '"' : '') + '>' + inner + '</button>';
  }

  function buildPanel() {
    var h = '<div class="dp-head"><b>🎨 Дизайн сайта</b><button id="dp-x" aria-label="Закрыть">✕</button></div><div class="dp-body">';
    h += '<div class="dp-sec"><h5>Готовые наборы <small>под нашего покупателя</small></h5><div class="dp-pre">';
    PRESETS.forEach(function (p, i) { h += '<button data-pre="' + i + '"><b>' + p.name + '</b><span>' + p.desc + '</span></button>'; });
    h += '</div></div>';
    h += '<div class="dp-sec"><h5>Цвета</h5><div class="dp-row">';
    THEMES.forEach(function (t) {
      h += btn('theme', t[0], '<span class="dp-sw"><i style="background:' + t[2][0] + '"></i><i style="background:' + t[2][1] + '"></i><i style="background:' + t[2][2] + '"></i></span>' + t[1]);
    });
    h += '</div><div class="dp-color" style="margin-top:10px"><input type="color" id="dp-brand" aria-label="Свой основной цвет"><span>Свой основной цвет</span><button id="dp-brand-x">Убрать</button></div></div>';
    h += '<div class="dp-sec"><h5>Шрифт</h5><div class="dp-row">';
    FONTS.forEach(function (f) { h += btn('font', f[0], f[1], 'font-family:' + f[2]); });
    h += '</div></div>';
    SECTIONS.forEach(function (s) {
      h += '<div class="dp-sec"><h5>' + s.title + (s.hint ? ' <small>' + s.hint + '</small>' : '') + '</h5><div class="dp-row">';
      s.items.forEach(function (it) { h += btn(s.key, it[0], it[1]); });
      h += '</div></div>';
    });
    h += '</div><div class="dp-foot"><div id="dp-code"></div><div class="dp-btns"><button id="dp-copy">Скопировать</button><button class="sec" id="dp-reset">Сбросить всё</button></div>';
    h += '<div class="dp-hint">Понравилось — нажмите «Скопировать» и пришлите строку мне.</div></div>';
    dp.innerHTML = h;

    dp.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.k) { state[b.dataset.k] = b.dataset.v; if (b.dataset.k === 'theme') state.brand = ''; apply(); }
      else if (b.dataset.pre) { Object.assign(state, PRESETS[+b.dataset.pre].set, { brand: '' }); apply(); }
      else if (b.id === 'dp-x') openPanel(false);
      else if (b.id === 'dp-brand-x') { state.brand = ''; apply(); }
      else if (b.id === 'dp-reset') { state = Object.assign({}, DEFAULTS); apply(); }
      else if (b.id === 'dp-copy') copyCode(b);
    });
    document.getElementById('dp-brand').addEventListener('input', function (e) { if (/^#[0-9a-fA-F]{6}$/.test(e.target.value)) { state.brand = e.target.value; apply(); } });
  }

  function codeText() {
    return Object.keys(DEFAULTS).filter(function (k) { return k !== 'brand' || state.brand; })
      .map(function (k) { return k + '=' + state[k]; }).join(' ');
  }

  function refreshPanel() {
    if (!dp.firstChild) return;
    dp.querySelectorAll('button[data-k]').forEach(function (b) { b.classList.toggle('on', state[b.dataset.k] === b.dataset.v); });
    var picker = document.getElementById('dp-brand');
    picker.value = state.brand || getComputedStyle(root).getPropertyValue('--brand').trim().slice(0, 7) || '#3E7A57';
    document.getElementById('dp-code').textContent = codeText();
  }

  function copyCode(b) {
    var text = codeText(), done = function () { b.textContent = 'Скопировано ✓'; setTimeout(function () { b.textContent = 'Скопировать'; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    function fallback() {
      var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (e) {} t.remove();
    }
  }

  function openPanel(open) {
    dp.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  toggle.addEventListener('click', function () { openPanel(!dp.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') openPanel(false); });

  // ---------------------------------------------------------------- reveal on scroll + counters
  var counted = new WeakSet();
  function countUp(el) {
    if (counted.has(el)) return; counted.add(el);
    var target = +el.dataset.count;
    if (state.motion === 'off') { el.textContent = target; return; }
    var t0 = performance.now(), dur = 1400;
    (function step(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * e);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  function show(el) {
    el.classList.add('in');
    el.querySelectorAll('[data-count]').forEach(countUp);
  }
  function revealAll() { document.querySelectorAll('.rv').forEach(show); }

  // headings are split into words so they can arrive one after another (screen readers get the whole line)
  function splitWords(node, n) {
    Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
      if (ch.nodeType === 3) {
        var frag = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var w = document.createElement('span'); w.className = 'w'; w.textContent = part;
          w.style.setProperty('--wi', n.i++); frag.appendChild(w);
        });
        node.replaceChild(frag, ch);
      } else if (ch.nodeType === 1) {
        if (ch.classList.contains('u')) { ch.classList.add('w'); ch.style.setProperty('--wi', n.i++); }
        else splitWords(ch, n);
      }
    });
  }
  document.querySelectorAll('h1.rv, h2.rv').forEach(function (h) {
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    splitWords(h, { i: 0 }); h.classList.add('split');
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  } else revealAll();

  // ---------------------------------------------------------------- header, menu, form
  var hdr = document.getElementById('hdr');
  addEventListener('scroll', function () { hdr.classList.toggle('scrolled', scrollY > 10); }, { passive: true });
  var nav = document.getElementById('nav');
  document.getElementById('burger').addEventListener('click', function () { nav.classList.toggle('open'); });
  nav.querySelectorAll('.links a, .nav > .btn').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); }); });
  var form = document.getElementById('form');          // only on the main page
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault(); document.getElementById('sent').classList.add('show');
  });
  document.getElementById('yr').textContent = new Date().getFullYear();

  // ---------------------------------------------------------------- pointer: glow, ring, leaves, tilt
  if (fine) {
    var glow = document.getElementById('cglow');
    var ring = document.createElement('div'); ring.className = 'cring'; document.body.appendChild(ring);
    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, gx = mx, gy = my;

    addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; ring.classList.add('live'); }, { passive: true });
    document.addEventListener('mouseleave', function () { ring.classList.remove('live'); });
    document.addEventListener('mouseover', function (e) {
      ring.classList.toggle('hover', !!e.target.closest('a,button,summary,input,select,textarea,label,.hov'));
    });
    (function loop() {
      rx += (mx - rx) * 0.22; ry += (my - ry) * 0.22;
      gx += (mx - gx) * 0.07; gy += (my - gy) * 0.07;
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      glow.style.transform = 'translate3d(' + gx + 'px,' + gy + 'px,0)';
      requestAnimationFrame(loop);
    })();

    var LEAF = '<svg viewBox="0 0 24 24"><path d="M9 18c6.2 0 10.5-3.3 11-12-4 0-9.5.5-11.5 4.5C7 13.5 8 16 9 18z"/><path d="M5 21c.5-4.5 2.5-8 7-10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    addEventListener('pointerdown', function (e) {
      if (state.cursor !== 'leaves' || state.motion === 'off' || e.target.closest('#dp')) return;
      for (var i = 0; i < 7; i++) {
        var el = document.createElement('span');
        el.className = 'leaf'; el.innerHTML = LEAF;
        el.style.left = e.clientX + 'px'; el.style.top = e.clientY + 'px';
        el.style.color = i % 3 === 0 ? 'var(--accent)' : 'var(--brand)';
        var size = 11 + Math.random() * 9; el.style.width = el.style.height = size + 'px';
        document.body.appendChild(el);
        var a = Math.random() * Math.PI * 2, d = 36 + Math.random() * 54;
        var dx = Math.cos(a) * d, dy = Math.sin(a) * d * 0.7 - 34, rot = (Math.random() - 0.5) * 300;
        el.animate([
          { transform: 'translate(-50%,-50%) rotate(0deg) scale(.3)', opacity: 1 },
          { transform: 'translate(calc(-50% + ' + dx * 0.7 + 'px),calc(-50% + ' + dy * 0.6 + 'px)) rotate(' + rot * 0.6 + 'deg) scale(1)', opacity: 1, offset: 0.55 },
          { transform: 'translate(calc(-50% + ' + dx + 'px),calc(-50% + ' + (dy + 26) + 'px)) rotate(' + rot + 'deg) scale(.9)', opacity: 0 }
        ], { duration: 1000 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = (function (n) { return function () { n.remove(); }; })(el);
      }
    });

    document.querySelectorAll('.tilt').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        if (state.motion !== 'lively') return;
        var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(900px) rotateY(' + px * 7 + 'deg) rotateX(' + (-py * 7) + 'deg)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  // ---------------------------------------------------------------- motion layer
  var moving = function () { return state.motion !== 'off'; };

  // looping illustrations wait off-screen, so each starts from its first frame when it comes into view
  if ('IntersectionObserver' in window) {
    var idleIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle('idle', !en.isIntersecting); });
    }, { rootMargin: '80px 0px' });
    document.querySelectorAll('.stage, .mini, .ill-box, .video, .land, .mug, .strip').forEach(function (el) {
      el.classList.add('idle'); idleIO.observe(el);
    });

    // the menu shows which section is being read
    var links = {};
    nav.querySelectorAll('.links a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('on', k === en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });
  }

  // reconciliation: the difference counts down to zero each time the green bar appears
  document.querySelectorAll('.diff').forEach(function (bar) {
    var num = bar.querySelector('.dnum'); if (!num) return;
    var from = parseFloat(num.dataset.from) || 0;
    function run() {
      if (!moving()) return;
      num.textContent = from.toFixed(2);
      setTimeout(function () {
        var t0 = performance.now(), dur = 700;
        (function step(t) {
          var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
          num.textContent = (from * (1 - e)).toFixed(2);
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      }, 650);
    }
    bar.addEventListener('animationstart', run);
    bar.addEventListener('animationiteration', run);
  });

  // scroll: reading progress, slow background, gentle depth on a few pictures
  var sprog = document.getElementById('sprog');
  var deco = document.querySelector('.deco');
  var par = [['.hero-visual', 0.07], ['.land', 0.06], ['.mug', 0.1]].map(function (p) { return { el: document.querySelector(p[0]), k: p[1] }; })
    .filter(function (p) { return p.el; });
  var ticking = false;
  function onScroll() {
    ticking = false;
    var max = document.documentElement.scrollHeight - innerHeight;
    sprog.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0);
    var on = moving();
    deco.style.setProperty('--sy', on ? Math.min(scrollY, 2400) : 0);
    par.forEach(function (p) {
      if (!on) { p.el.style.translate = ''; return; }
      var r = p.el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      p.el.style.translate = '0 ' + (-(r.top + r.height / 2 - innerHeight / 2) * p.k).toFixed(1) + 'px';
    });
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  onScroll();

  if (fine) {
    // hero layers drift with the pointer
    var stage = document.querySelector('.stage'), pend = null;
    addEventListener('mousemove', function (e) {
      if (!stage || !moving() || scrollY > innerHeight * 1.2) return;
      if (!pend) requestAnimationFrame(function () {
        stage.style.setProperty('--px', pend[0]); stage.style.setProperty('--py', pend[1]); pend = null;
      });
      pend = [((e.clientX / innerWidth) - 0.5) * 2, ((e.clientY / innerHeight) - 0.5) * 2].map(function (v) { return v.toFixed(3); });
    }, { passive: true });

    // spotlight inside cards
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.hov'); if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });

    // buttons lean towards the pointer
    document.querySelectorAll('.btn, .bigplay').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        if (!moving()) return;
        var r = b.getBoundingClientRect();
        b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.16).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.26).toFixed(1) + 'px';
      });
      b.addEventListener('mouseleave', function () { b.style.translate = ''; });
    });
  }

  // ---------------------------------------------------------------- go
  buildPanel();
  apply();
})();
