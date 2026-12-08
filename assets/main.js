/* ============================================================
   站点共用脚本：导航 / 折纸猫狗 / 动效 / 筛选 / 灯箱 / 翻页
   ============================================================ */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 折纸猫狗 SVG ---------- */
  var catSVG = [
    '<svg class="mascot mascot--cat" viewBox="0 0 220 230" role="img" aria-label="折纸小猫">',
    '<g class="tail-group"><path d="M150 176 L186 158 L205 186 L178 188 L162 204 Z" fill="#3fa583" stroke="#22745c" stroke-width="2"/></g>',
    '<polygon points="52,190 168,190 190,224 30,224" fill="#9ed8bf" stroke="#22745c" stroke-width="2"/>',
    '<polygon points="52,190 110,150 168,190" fill="#e3f3e9" stroke="#22745c" stroke-width="2"/>',
    '<polygon points="46,96 58,30 96,74" fill="#9b7bcf" stroke="#6d4fa5" stroke-width="2"/>',
    '<polygon points="174,96 162,30 124,74" fill="#9b7bcf" stroke="#6d4fa5" stroke-width="2"/>',
    '<polygon points="46,96 110,52 174,96 158,158 110,178 62,158" fill="#3fa583" stroke="#22745c" stroke-width="2"/>',
    '<polygon points="110,52 174,96 110,112" fill="#57b893" opacity=".85"/>',
    '<g class="eye"><ellipse cx="86" cy="112" rx="6" ry="8" fill="#123b32"/><ellipse cx="134" cy="112" rx="6" ry="8" fill="#123b32"/></g>',
    '<polygon points="102,137 118,137 110,148" fill="#6d4fa5"/>',
    '<path d="M110 148 L110 155 M110 155 Q100 163 92 156 M110 155 Q120 163 128 156" stroke="#22745c" stroke-width="2" fill="none" stroke-linecap="round"/>',
    '<path d="M70 143 L40 138 M70 149 L42 152 M150 143 L180 138 M150 149 L178 152" stroke="#22745c" stroke-width="1.5" opacity=".7"/>',
    '</svg>'
  ].join('');

  var dogSVG = [
    '<svg class="mascot mascot--dog" viewBox="0 0 230 230" role="img" aria-label="折纸小狗">',
    '<g class="tail-group"><path d="M60 174 L28 152 L18 178 L46 184 L56 200 Z" fill="#9b7bcf" stroke="#6d4fa5" stroke-width="2"/></g>',
    '<polygon points="70,186 166,186 194,224 42,224" fill="#e5dbf5" stroke="#6d4fa5" stroke-width="2"/>',
    '<polygon points="70,186 118,150 166,186" fill="#ffffff" stroke="#6d4fa5" stroke-width="2"/>',
    '<g class="ear-flap"><polygon points="52,92 26,88 34,158 70,140" fill="#3fa583" stroke="#22745c" stroke-width="2"/></g>',
    '<g class="ear-flap" style="transform-origin:170px 92px;animation-delay:-1s"><polygon points="186,92 212,88 204,158 168,140" fill="#3fa583" stroke="#22745c" stroke-width="2"/></g>',
    '<polygon points="52,92 118,52 186,92 176,158 118,180 60,158" fill="#9b7bcf" stroke="#6d4fa5" stroke-width="2"/>',
    '<polygon points="118,52 186,92 118,110" fill="#b79add" opacity=".8"/>',
    '<polygon points="86,126 150,126 164,158 118,176 72,158" fill="#f7f8f3" stroke="#6d4fa5" stroke-width="1.5"/>',
    '<g class="eye"><ellipse cx="92" cy="112" rx="6" ry="7" fill="#332454"/><ellipse cx="144" cy="112" rx="6" ry="7" fill="#332454"/></g>',
    '<ellipse cx="118" cy="142" rx="10" ry="7" fill="#332454"/>',
    '<path d="M118 149 L118 156 M118 156 Q108 164 100 157 M118 156 Q128 164 136 157" stroke="#6d4fa5" stroke-width="2" fill="none" stroke-linecap="round"/>',
    '</svg>'
  ].join('');

  var craneSVG = '<svg class="crane" viewBox="0 0 120 120" aria-hidden="true">' +
    '<polygon points="10,70 60,20 110,70 60,100" fill="#3fa583" opacity=".72"/>' +
    '<polygon points="60,20 90,10 70,48" fill="#6d4fa5" opacity=".8"/>' +
    '<polygon points="10,70 34,54 46,86" fill="#9b7bcf" opacity=".72"/></svg>';

  document.querySelectorAll('[data-mascot]').forEach(function (box) {
    var kind = box.getAttribute('data-mascot');
    if (kind === 'cat') box.innerHTML = catSVG;
    else if (kind === 'dog') box.innerHTML = dogSVG;
    else if (kind === 'crane') box.innerHTML = craneSVG;
  });
  document.querySelectorAll('[data-stage-crane]').forEach(function (box) { box.innerHTML = craneSVG; });

  /* ---------- 共用顶部导航与页脚 ---------- */
  var navLinks = [
    ['index.html', '首页'], ['index.html#about', '关于我'], ['index.html#works', '作品'],
    ['index05.html', '荣誉经历'], ['index.html#contact', '联系']
  ];
  var header = '<div class="progress" id="progress"></div>' +
    '<header class="topbar" id="topbar"><div class="nav-in">' +
    '<a class="brand" href="index.html"><span class="brand-mark"><i></i><i></i></span>' +
    '<span class="brand-txt">薛彤 · 作品集<small>XUE TONG / PORTFOLIO 2026</small></span></a>' +
    '<nav class="nav-links" id="navLinks">' + navLinks.map(function (l) {
      return '<a href="' + l[0] + '">' + l[1] + '</a>';
    }).join('') + '</nav>' +
    '<a class="menu-btn" href="index05.html">我的经历 ↗</a>' +
    '<button class="nav-toggle" id="navToggle" aria-label="展开菜单"><span></span><span></span><span></span></button>' +
    '</div>' +
    '<div class="sys-bar" id="sysBar"><span class="sys-tag">SYSTEM</span>' +
    '<span class="sys-text">副本已载入 · 玩家：薛彤<span class="sys-extra"> · 当前节点：<b id="sysNode">Lv.00 / 入口</b></span></span>' +
    '<span class="sys-right">SURVIVAL <b>100%</b> <i class="blink-dot">●</i></span></div>' +
    '</header>';

  var footer = '<footer class="footer"><div class="wrap"><div class="footer-top">' +
    '<div><h3>薛彤 · 无限回廊</h3><p>四份作业是四个副本，通关后留下一点光。<br>绿与紫，是这个世界仅有的两种信号。</p></div>' +
    '<div><h4>快速导航</h4><ul>' + navLinks.map(function (l) {
      return '<li><a href="' + l[0] + '">' + l[1] + '</a></li>';
    }).join('') + '</ul></div>' +
    '<div><h4>作品索引</h4><ul>' +
    '<li><a href="index01.html">01 · 基督山伯爵讲解</a></li>' +
    '<li><a href="index02.html">02 · 个人知识库</a></li>' +
    '<li><a href="index03.html">03 · 雾都迷案</a></li>' +
    '<li><a href="index04.html">04 · 传播学知识树</a></li>' +
    '</ul></div></div>' +
    '<div class="footer-bottom"><span>© 2026 薛彤 · 西北大学新闻传播学院</span>' +
    '<span>网络与新媒体（智能传播）· 2025106006</span></div></div></footer>' +
    '<a class="to-top" id="toTop" aria-label="回到顶部">↑</a>' +
    '<div class="lightbox" id="lightbox"><button aria-label="关闭">×</button><img alt="放大预览"><p></p></div>';

  var h = document.querySelector('[data-site-header]');
  var f = document.querySelector('[data-site-footer]');
  if (h) h.innerHTML = header;
  if (f) f.innerHTML = footer;

  /* ---------- 滚动状态 ---------- */
  var topbar = document.getElementById('topbar');
  var progress = document.getElementById('progress');
  var toTop = document.getElementById('toTop');
  var nav = document.getElementById('navLinks');
  var toggle = document.getElementById('navToggle');

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (topbar) topbar.classList.toggle('scrolled', y > 20);
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (toTop) toTop.classList.toggle('show', y > 420);
    if (nav && nav.classList.contains('open')) nav.classList.remove('open');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toggle) toggle.addEventListener('click', function (e) {
    e.stopPropagation(); if (nav) nav.classList.toggle('open');
  });
  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- 当前区块高亮 ---------- */
  var navAnchors = nav ? Array.prototype.slice.call(nav.querySelectorAll('a')) : [];
  var here = window.location.pathname.split('/').pop() || 'index.html';
  navAnchors.forEach(function (a) {
    var href = a.getAttribute('href');
    var file = href.split('#')[0];
    var anchor = href.split('#')[1];
    if (file === here && !anchor) a.classList.add('active');
  });
  var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
  if (sections.length && 'IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navAnchors.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === here + '#' + en.target.id);
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(function (s) { obs.observe(s); });
  }

  /* ---------- 进场显现 ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
  /* 兜底：若观察器因浏览器调度未及时回调，仍保证首屏内容可见 */
  setTimeout(function () {
    reveals.forEach(function (el) {
      if (el.classList.contains('in')) return;
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.1 && r.bottom > 0) el.classList.add('in');
    });
  }, 2200);

  /* ---------- 条形图 ---------- */
  var bars = document.querySelectorAll('.bar i[data-w]');
  if (bars.length) {
    var bo = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) { en.target.style.width = en.target.getAttribute('data-w'); bo.unobserve(en.target); }
      });
    }, { threshold: 0.4 }) : null;
    bars.forEach(function (b) { if (bo) bo.observe(b); else b.style.width = b.getAttribute('data-w'); });
  }

  /* ---------- 微打字机 ---------- */
  var typing = document.getElementById('typingText');
  if (typing && !reduce) {
    var words = ['副本 01：把经典折成五屏叙事', '副本 03：追问热度是否等于事实', '正在解锁：作品回廊 · 04 个节点', '无限循环中，每个想法都能重来'];
    var wi = 0, ci = 0, deleting = false, pause = 0;
    setInterval(function () {
      if (pause > 0) { pause--; return; }
      var w = words[wi];
      ci += deleting ? -1 : 1;
      typing.textContent = w.slice(0, ci);
      if (!deleting && ci >= w.length) { deleting = true; pause = 8; }
      if (deleting && ci <= 0) { deleting = false; wi = (wi + 1) % words.length; pause = 2; }
    }, 110);
  } else if (typing) {
    typing.textContent = '副本 01：把经典折成五屏叙事';
  }

  /* ---------- 猫狗说话 + 爪印轨迹 ---------- */
  var phrases = ['喵～欢迎来到我的纸世界！', '汪！四份作品都值得看看哦', '今天也要元气满满呀～', '点我一下，收获好运 ✦', '折纸做完了，请查收！'];
  var speech = document.querySelector('.speech');
  document.querySelectorAll('.mascot').forEach(function (m) {
    m.addEventListener('click', function (e) {
      if (speech) {
        speech.textContent = phrases[Math.floor(Math.random() * phrases.length)];
        speech.classList.add('show');
        clearTimeout(speech._t);
        speech._t = setTimeout(function () { speech.classList.remove('show'); }, 2200);
      }
      e.stopPropagation();
    });
  });
  var lastPaw = 0;
  if (!reduce && window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('pointermove', function (e) {
      var now = Date.now();
      if (now - lastPaw < 110) return;
      lastPaw = now;
      var p = document.createElement('div');
      p.className = 'paw-trail';
      p.style.left = (e.clientX + (Math.random() * 12 - 6)) + 'px';
      p.style.top = (e.clientY + (Math.random() * 12 - 6)) + 'px';
      document.body.appendChild(p);
      setTimeout(function () { p.remove(); }, 780);
    }, { passive: true });
  }

  /* ---------- 飘落的纸叶 ---------- */
  if (!reduce) {
    setInterval(function () {
      if (document.querySelectorAll('.leaf').length > 9) return;
      var l = document.createElement('div');
      l.className = 'leaf';
      l.style.left = Math.random() * 100 + 'vw';
      l.style.animationDuration = (10 + Math.random() * 9) + 's';
      l.style.background = Math.random() > .5 ? '#3fa583' : '#9b7bcf';
      document.body.appendChild(l);
      setTimeout(function () { l.remove(); }, 20000);
    }, 2600);
  }

  /* ---------- 作品筛选 ---------- */
  var filters = document.querySelectorAll('.filter[data-filter]');
  var cards = document.querySelectorAll('.work-card[data-cat]');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on');
      var key = btn.getAttribute('data-filter');
      cards.forEach(function (c) {
        c.style.display = (key === 'all' || c.getAttribute('data-cat') === key) ? '' : 'none';
      });
    });
  });

  /* ---------- 画廊灯箱 ---------- */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img'), lbCap = lb.querySelector('p');
    document.querySelectorAll('.gal-item img').forEach(function (img) {
      img.parentElement.addEventListener('click', function () {
        lbImg.src = img.getAttribute('src');
        lbImg.alt = img.alt;
        lbCap.textContent = img.parentElement.getAttribute('data-cap') || img.alt;
        lb.classList.add('open');
      });
    });
    function closeLB() { lb.classList.remove('open'); lbImg.src = ''; }
    lb.querySelector('button').addEventListener('click', closeLB);
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLB(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLB(); });
  }

  /* ---------- 首页：折纸作品幻灯片（自动轮播 / 拖拽 / 点击展开） ---------- */
  var deckViewport = document.getElementById('deckViewport');
  if (deckViewport) {
    var deckWorks = [
      { no: '01', cat: '文本叙事', title: '《基督山伯爵》经典名著讲解',
        desc: '作者、内容、意义、影响四维度拆解大仲马的复仇史诗，图文音视频五屏沉浸滚动。',
        img: '../images/thumb-classic.svg', page: 'index01.html', origin: '../works/assignment1/index.html',
        tags: ['HTML / CSS / JS', '音视频叙事', '响应式'] },
      { no: '02', cat: '知识整理', title: '薛彤的知识库 · 智能传播',
        desc: '单文件静态知识库：6 个专题、12 篇笔记、实时搜索、分类联动与收藏反馈。',
        img: '../images/thumb-knowledge.svg', page: 'index02.html', origin: '../works/knowledge-base/index.html',
        tags: ['知识架构', '搜索 / 筛选', '单文件站点'] },
      { no: '03', cat: '媒介研究', title: '雾都迷案 · 谁制造了「开膛手杰克」',
        desc: '以新闻传播视角重访百年悬案：九页卷宗、八种转场，追问热度是否等于事实。',
        img: '../images/thumb-jack.svg', page: 'index03.html', origin: '../works/jack/index.html',
        tags: ['媒介建构', '8 种转场', '16:9 可放映'] },
      { no: '04', cat: '创意编程', title: '传播学知识圣诞树 · Vibe Coding',
        desc: '六个经典理论挂上互动知识树，含 5W 动画、议程设置模拟器与浏览器实时生成视频。',
        img: '../images/thumb-vibe.svg', page: 'index04.html', origin: '../works/vibe-coding/index.html',
        tags: ['SVG 交互', 'Canvas 视频', '小测验'] }
    ];

    var deckFrame = document.getElementById('deckFrame');
    var deckDots = document.getElementById('deckDots');
    var deckStatus = document.getElementById('deckStatus');
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };

    deckViewport.innerHTML = deckWorks.map(function (w, i) {
      return '<article class="fold-slide' + (i === 0 ? ' active' : '') + '" data-i="' + i + '" tabindex="0" role="button" aria-label="展开作品：' + w.title + '">' +
        '<div class="fs-top"><span class="fs-no">FILE ' + w.no + '<span class="fs-lv">LV.' + w.no + ' 副本</span></span><span class="fs-cat">' + w.cat + '</span></div>' +
        '<div class="fs-thumb"><img src="' + w.img + '" alt="' + w.title + '"><span class="loop-ring" style="--p:' + ((i + 1) * 22) + '%"></span></div>' +
        '<div class="fs-body"><h3>' + w.title + '</h3><p>' + w.desc + '</p>' +
        '<div class="fs-tags">' + w.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div></div>' +
        '<div class="fs-open">进入副本 <em>↗</em></div><span class="fs-crease"></span></article>';
    }).join('');
    deckDots.innerHTML = deckWorks.map(function (w, i) {
      return '<button class="deck-dot' + (i === 0 ? ' on' : '') + '" data-i="' + i + '" aria-label="切换到作品 ' + w.no + '"></button>';
    }).join('');

    var slides = Array.prototype.slice.call(deckViewport.querySelectorAll('.fold-slide'));
    var dots = Array.prototype.slice.call(deckDots.querySelectorAll('.deck-dot'));
    var cur = 0, paused = false;

    function go(n) {
      var next = (n + deckWorks.length) % deckWorks.length;
      if (next === cur) return;
      var oldEl = slides[cur], newEl = slides[next];
      oldEl.classList.remove('active');
      oldEl.classList.add('out');
      newEl.classList.remove('out');
      newEl.classList.add('active');
      dots.forEach(function (d, i) { d.classList.toggle('on', i === next); });
      if (deckStatus) deckStatus.textContent = 'AUTO · ' + pad(next + 1) + '/04';
      setTimeout(function () { oldEl.classList.remove('out'); }, 680);
      cur = next;
    }
    if (deckStatus) deckStatus.textContent = 'AUTO · 01/04';
    var timer = setInterval(function () { if (!paused && !document.hidden) go(cur + 1); }, 5200);
    if (deckFrame) {
      deckFrame.addEventListener('mouseenter', function () { paused = true; });
      deckFrame.addEventListener('mouseleave', function () { paused = false; });
    }

    var prev = document.getElementById('deckPrev'), nextBtn = document.getElementById('deckNext');
    if (prev) prev.addEventListener('click', function () { go(cur - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { go(cur + 1); });
    dots.forEach(function (d) { d.addEventListener('click', function () { go(parseInt(d.getAttribute('data-i'), 10)); }); });

    /* 点击展开：弹出原作预览窗口 */
    var modal = document.createElement('div');
    modal.className = 'work-modal';
    modal.id = 'workModal';
    modal.innerHTML = '<div class="wm-backdrop"></div><div class="wm-panel fold">' +
      '<button class="wm-close" aria-label="关闭预览">×</button>' +
      '<div class="wm-bar"><span class="wm-dots"><i></i><i></i><i></i></span>' +
      '<span class="wm-title" id="wmTitle"></span><span class="wm-file" id="wmFile"></span></div>' +
      '<iframe id="wmFrame" title="作品预览" loading="lazy"></iframe>' +
      '<div class="wm-info"><p id="wmDesc"></p><div class="wm-actions">' +
      '<a class="btn btn-primary" id="wmDetail" href="#"><span>查看作品详情 →</span></a>' +
      '<a class="btn btn-ghost" id="wmOrigin" href="#" target="_blank">在新窗口打开原作 ↗</a></div></div></div>';
    document.body.appendChild(modal);
    var wmTitle = document.getElementById('wmTitle'), wmFile = document.getElementById('wmFile');
    var wmDesc = document.getElementById('wmDesc'), wmFrame = document.getElementById('wmFrame');
    var wmDetail = document.getElementById('wmDetail'), wmOrigin = document.getElementById('wmOrigin');
    var modalOpen = false;

    function openModal(i) {
      var w = deckWorks[i];
      paused = true;
      wmTitle.textContent = w.no + ' / ' + w.title;
      wmFile.textContent = 'FILE ' + w.no + ' · ' + w.cat;
      wmDesc.textContent = w.desc;
      wmDetail.href = w.page;
      wmOrigin.href = w.origin;
      wmFrame.src = w.origin;
      modal.classList.add('open');
      document.body.classList.add('modal-open');
      modalOpen = true;
    }
    function closeModal() {
      modal.classList.remove('open');
      document.body.classList.remove('modal-open');
      wmFrame.src = 'about:blank';
      modalOpen = false;
      paused = false;
    }
    slides.forEach(function (s) {
      var i = parseInt(s.getAttribute('data-i'), 10);
      s.addEventListener('click', function () { if (!justDragged) openModal(i); });
      s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(i); } });
    });
    modal.querySelector('.wm-close').addEventListener('click', closeModal);
    modal.querySelector('.wm-backdrop').addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { if (modalOpen) closeModal(); return; }
      if (modalOpen) return;
      if (e.key === 'ArrowLeft') go(cur - 1);
      if (e.key === 'ArrowRight') go(cur + 1);
    });

    /* 拖拽切换 */
    var startX = 0, dragging = false, justDragged = false;
    deckFrame.addEventListener('pointerdown', function (e) { startX = e.clientX; dragging = true; justDragged = false; });
    window.addEventListener('pointerup', function (e) {
      if (!dragging) return;
      dragging = false;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 55) {
        justDragged = true;
        go(cur + (dx < 0 ? 1 : -1));
        setTimeout(function () { justDragged = false; }, 80);
      }
    });
  }

  /* ---------- 无限流：系统条 / 终端 / 准星 / 关卡解锁 / 计数 / 倾斜 ---------- */
  var pad2 = function (n) { return n < 10 ? '0' + n : '' + n; };
  var levelMap = {
    top: ['Lv.00', '入口'], about: ['Lv.01', '身份档案'], experience: ['Lv.02', '组织副本'],
    works: ['Lv.03', '作品回廊'], gallery: ['Lv.04', '影像切片'], contact: ['Lv.05', '通讯节点']
  };
  var allSections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
  var secCount = 0;
  allSections.forEach(function (s) {
    var e = s.querySelector('.eyebrow');
    if (!e) return;
    var lv = levelMap[s.id] || ['Lv.' + pad2(secCount + 1), (s.id || 'NODE').toUpperCase()];
    secCount++;
    var tag = document.createElement('span');
    tag.className = 'lvl';
    tag.textContent = lv[0];
    e.insertBefore(tag, e.firstChild);
  });

  var fx = document.createElement('div');
  fx.innerHTML = '<div class="cyber-floor" aria-hidden="true"></div>' +
    '<div class="cyber-cursor" id="cyberCursor" aria-hidden="true"><i></i></div>' +
    '<div class="unlock-toast" id="unlockToast"></div>' +
    '<div class="terminal" id="terminal">' +
    '<button class="term-toggle" id="termToggle">▸ TERMINAL</button>' +
    '<div class="term-body"><div class="term-log" id="termLog"><span class="dim">SYSTEM://PORTFOLIO v2.6.0</span><br>副本已载入。输入 <span class="ok">help</span> 查看可用指令。</div>' +
    '<div class="term-input-row"><span>root@xuetong:~$</span><input id="termInput" autocomplete="off" spellcheck="false" placeholder="输入指令..."></div></div></div>';
  document.body.appendChild(fx);

  var sysNode = document.getElementById('sysNode');
  var toast = document.getElementById('unlockToast');
  var toastTimer;
  function showToast(title, sub) {
    if (!toast) return;
    toast.innerHTML = '<b>【系统】' + title + '</b><small>' + sub + '</small>';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2800);
  }
  var seen = {};
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id, lv = levelMap[id];
        if (!lv) return;
        if (sysNode) sysNode.textContent = lv[0] + ' / ' + lv[1];
        if (!seen[id]) { seen[id] = 1; showToast(lv[0] + ' 节点解锁', lv[1] + ' · 已进入当前副本'); }
      });
    }, { rootMargin: '-18% 0px -62% 0px' });
    allSections.forEach(function (s) { so.observe(s); });
  }

  /* 终端指令 */
  var term = document.getElementById('terminal');
  var termToggle = document.getElementById('termToggle');
  var termInput = document.getElementById('termInput');
  var termLog = document.getElementById('termLog');
  function tlog(txt, cls) {
    if (!termLog) return;
    var d = document.createElement('div');
    if (cls) d.className = cls;
    d.innerHTML = txt;
    termLog.appendChild(d);
    termLog.scrollTop = termLog.scrollHeight;
  }
  if (termToggle && term) {
    termToggle.addEventListener('click', function () {
      term.classList.toggle('open');
      termToggle.textContent = term.classList.contains('open') ? '▾ TERMINAL' : '▸ TERMINAL';
      if (term.classList.contains('open') && termInput) termInput.focus();
    });
  }
  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    else tlog('未找到节点：' + id, 'warn');
  }
  function runCmd(raw) {
    var c = raw.trim().toLowerCase();
    if (!c) return;
    tlog('<span class="dim">root@xuetong:~$</span> ' + raw);
    if (c === 'help') {
      tlog('<span class="ok">help</span> · <span class="ok">whoami</span> · <span class="ok">ls</span> · <span class="ok">about</span> · <span class="ok">exp</span> · <span class="ok">works</span> · <span class="ok">gallery</span> · <span class="ok">contact</span>', 'ok');
      tlog('<span class="ok">open 1-4</span> 进入指定副本 · <span class="ok">clear</span> 清空 · <span class="ok">unlock</span> 彩蛋');
    } else if (c === 'whoami') {
      tlog('薛彤 / 西北大学新闻传播学院 / 网络与新媒体（智能传播）2025 级', 'ok');
      tlog('绩点 3.45/4 · 专业排名 12 · 当前身份：副本玩家', 'ok');
    } else if (c === 'ls' || c === 'list') {
      tlog('01 基督山伯爵讲解　02 知识库　03 雾都迷案　04 传播学知识树', 'ok');
      tlog('输入 <span class="ok">open 1</span> ~ <span class="ok">open 4</span> 进入副本');
    } else if (c === 'about' || c === 'profile') { scrollToId('about'); tlog('正在载入 Lv.01 身份档案...', 'ok'); }
    else if (c === 'exp' || c === 'experience') { scrollToId('experience'); tlog('正在载入 Lv.02 组织副本...', 'ok'); }
    else if (c === 'works') { scrollToId('works'); tlog('正在载入 Lv.03 作品回廊...', 'ok'); }
    else if (c === 'gallery') { scrollToId('gallery'); tlog('正在载入 Lv.04 影像切片...', 'ok'); }
    else if (c === 'contact') { scrollToId('contact'); tlog('正在建立 Lv.05 通讯连接...', 'ok'); }
    else if (/^open\s*[1-4]$/.test(c)) {
      var n = parseInt(c.replace(/\D/g, ''), 10);
      tlog('正在进入副本 0' + n + ' ...', 'ok');
      window.location.href = 'index0' + n + '.html';
    } else if (c === 'clear') { termLog.innerHTML = ''; }
    else if (c === 'unlock') { tlog('<span class="warn">隐藏成就达成：在无限循环里仍愿意停下来读一行字。</span>', 'warn'); showToast('隐藏成就已解锁', '你找到了终端彩蛋 ◈'); }
    else { tlog('未知指令：' + c + ' ，输入 <span class="ok">help</span> 查看指令。', 'warn'); }
  }
  if (termInput) {
    termInput.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      runCmd(termInput.value);
      termInput.value = '';
    });
  }

  /* 霓虹准星 */
  if (!reduce && window.matchMedia && window.matchMedia('(pointer:fine)').matches) {
    var cursor = document.getElementById('cyberCursor');
    window.addEventListener('pointermove', function (e) {
      if (!cursor) return;
      cursor.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px) translate(-50%,-50%)';
      cursor.classList.add('on');
    }, { passive: true });
  }

  /* 数据滚动计数 */
  document.querySelectorAll('.stat-strip .st b').forEach(function (b) {
    var txt = b.textContent.trim(), target = parseFloat(txt);
    if (isNaN(target)) return;
    var dec = (txt.split('.')[1] || '').length, padLen = txt.length;
    var played = false;
    function play() {
      if (played) return; played = true;
      var t0 = performance.now(), dur = 1300;
      function step(t) {
        var p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        var out = (target * eased).toFixed(dec);
        while (out.length < padLen) out = '0' + out;
        b.textContent = out;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { play(); io.disconnect(); }
      }, { threshold: .5 });
      io.observe(b);
    } else play();
  });

  /* 作品卡片倾斜 + 点击故障闪烁 */
  document.querySelectorAll('.work-card').forEach(function (c, i) {
    var ring = document.createElement('span');
    ring.className = 'loop-ring';
    ring.style.setProperty('--p', ((i + 1) * 22) + '%');
    var thumb = c.querySelector('.work-thumb');
    if (thumb) thumb.appendChild(ring);
    c.addEventListener('mousemove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--rx', (((e.clientY - r.top) / r.height) - .5) * -8 + 'deg');
      c.style.setProperty('--ry', (((e.clientX - r.left) / r.width) - .5) * 10 + 'deg');
      c.classList.add('tilt');
    });
    c.addEventListener('mouseleave', function () { c.classList.remove('tilt'); });
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.btn,.work-card,.deck-arrow,.filter,.term-toggle')) {
      document.body.classList.add('glitching');
      setTimeout(function () { document.body.classList.remove('glitching'); }, 230);
    }
  });

  /* ---------- 翻页折纸过渡 ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(mailto:|tel:|javascript:)/.test(href)) return;
    var url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.hash) return;
    var link = href.split('#')[0];
    if (!/\.html?($|\?)/.test(link)) return;
    e.preventDefault();
    if (reduce) { window.location.href = href; return; }
    var fold = document.createElement('div');
    fold.className = 'page-fold';
    document.body.appendChild(fold);
    requestAnimationFrame(function () { fold.classList.add('run'); });
    setTimeout(function () { window.location.href = href; }, 400);
  });
})();
