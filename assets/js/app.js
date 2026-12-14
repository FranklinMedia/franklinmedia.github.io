(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- skill filtering ----------
     The skill cards are rendered at build time. Filtering hides the
     server-rendered nodes instead of rebuilding the list, so the counts and
     the markup stay the source of truth. */
  const filtersEl = $('filters'), searchEl = $('search'), emptyEl = $('empty-state');
  let activeCategory = 'all';

  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  function renderFilters(){
    filtersEl.querySelectorAll('.fbtn').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.cat === activeCategory));
    });
  }

  function renderSkills(){
    const q = searchEl.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll('#skill-groups .sk-group').forEach(group => {
      const cat = group.dataset.group;
      let groupShown = 0;
      group.querySelectorAll('.sk-card').forEach(card => {
        const show = (activeCategory === 'all' || cat === activeCategory) &&
                     (!q || card.dataset.search.includes(q));
        card.hidden = !show;
        if (show) groupShown++;
      });
      group.hidden = groupShown === 0;
      group.querySelector('.cnt').textContent = String(groupShown);
      shown += groupShown;
    });
    emptyEl.hidden = shown > 0;
    $('sk-n').textContent = String(shown).padStart(2,'0');
  }

  filtersEl.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    activeCategory = b.dataset.cat;
    renderFilters();
    renderSkills();
  });
  searchEl.addEventListener('input', renderSkills);

  /* ---------- statement word split ---------- */
  $('say').innerHTML = $('say').textContent.split(' ').map(w =>
    '<span class="w'+(/^craft/.test(w)?' a':'')+'">'+esc(w)+'</span>'
  ).join(' ');

  /* ---------- mobile menu ---------- */
  const mtog = $('mtog'), mnav = $('mnav');
  const setMenu = open => {
    mtog.setAttribute('aria-expanded', String(open));
    mtog.setAttribute('aria-label', open ? mtog.dataset.labelClose : mtog.dataset.labelOpen);
    document.documentElement.classList.toggle('mn-open', open);
    // Lenis keeps scrolling the page behind the overlay unless it is stopped.
    if (window.__lenis) window.__lenis[open ? 'stop' : 'start']();
    if (open) {
      mnav.hidden = false;
      // The overlay flips visibility instantly on open, so its links are
      // focusable in this tick. focus() on a still-hidden element fails
      // silently, so retry on the next frame if it did not take, and never
      // retry into an overlay that has since closed.
      const f = mnav.querySelector('.mn-l a');
      if (f) {
        f.focus({preventScroll:true});
        if (document.activeElement !== f && !mnav.hidden) {
          requestAnimationFrame(() => { if (!mnav.hidden) f.focus({preventScroll:true}); });
        }
      }
    }
    else { mnav.hidden = true; mtog.focus({preventScroll:true}); }
  };
  mtog.addEventListener('click', () => setMenu(mtog.getAttribute('aria-expanded') !== 'true'));
  mnav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && mtog.getAttribute('aria-expanded') === 'true') setMenu(false); });

  /* ---------- nav backing ----------
     The nav's difference blend turns body copy into a ghost behind the links, so
     it takes a solid backing. It also has to do that before the hero's dot
     matrix scrolls up behind it: difference blending inverts those dots straight
     through the white logo. matrixInkTop is the topmost dot row of the matrix,
     in canvas pixels, published by the matrix below. */
  let matrixInkTop = Infinity;
  let navSolidAt = 40;
  const nav = document.querySelector('.nav');
  const navState = () => nav.classList.toggle('solid', window.scrollY > navSolidAt);
  addEventListener('scroll', navState, { passive:true });
  window.addEventListener('matrix:built', navState);
  navState();

  /* ---------- signature: dot-matrix wordmark, cursor reactive ---------- */
  (function(){
    const cv = $('dots'), ctx = cv.getContext('2d');
    let W, H, dpr, pts = [], mx = -9999, my = -9999, t0 = performance.now(), lastW = 0, raf = 0, visible = true;
    const FONT = '"Big Shoulders Display", Impact, sans-serif';

    // The wordmark is the brand logo, not type. The SVG is fetched, its ™ path
    // dropped (an 8px dot grid cannot resolve a mark that small, it renders as
    // scattered specks), and the rest is rasterised into the offscreen canvas
    // that is sampled for dot positions. Same-origin, so the canvas stays
    // readable. If the fetch fails, the name is set as type instead.
    const logoSrc = cv.dataset.logo;
    let logoImg = null;
    const logoReady = logoSrc
      ? fetch(logoSrc).then(r => r.text()).then(txt => {
          const doc = new DOMParser().parseFromString(txt, 'image/svg+xml');
          const tm = doc.querySelector('path[aria-label="TM"]');
          if (tm) tm.remove();
          return new Promise((res, rej) => {
            const url = URL.createObjectURL(new Blob([doc.documentElement.outerHTML], {type:'image/svg+xml'}));
            const img = new Image();
            img.onload = () => { URL.revokeObjectURL(url); logoImg = img; res(); };
            img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('logo decode failed')); };
            img.src = url;
          });
        }).catch(() => {})
      : Promise.resolve();

    function paintWordmark(c, W, H, mob){
      if (logoImg && logoImg.complete && logoImg.naturalWidth){
        const ar = logoImg.naturalWidth / logoImg.naturalHeight;
        // Sized to the same footprint the two-line name used to occupy: the
        // logo is a wide lockup, so it takes the width and gives back the height.
        const lw = mob ? W - 40 : W - 96;
        const lx = mob ? 20 : 48;
        const ly = mob ? H * 0.30 : H * 0.10;
        const lh = lw / ar;

        // The artwork's own lockup leaves a wide band between the FRANKLIN row
        // and the MEDIA row. The matrix reads that band as too loose, so the
        // lower word is blitted up over half of it. The two words are one path
        // in the SVG, so the split is measured on the raster rather than in the
        // artwork.
        const s = document.createElement('canvas');
        s.width = lw; s.height = lh;
        const sc = s.getContext('2d');
        sc.drawImage(logoImg, 0, 0, lw, lh);
        const sd = sc.getImageData(0, 0, lw, lh).data;
        const rowInk = y => {
          for (let x = 0; x < lw; x++) if (sd[(y*lw+x)*4+3] > 128) return true;
          return false;
        };
        // Largest empty band that has ink above and below it: the word gap.
        let gapStart = -1, gapEnd = -1, widest = 0, runStart = -1;
        for (let y = 0; y < lh; y++){
          if (!rowInk(y)){
            if (runStart < 0) runStart = y;
          } else if (runStart >= 0){
            if (runStart > 0 && y - runStart > widest){
              widest = y - runStart; gapStart = runStart; gapEnd = y - 1;
            }
            runStart = -1;
          }
        }
        if (widest > 0){
          const shift = Math.floor(widest / 2);
          c.drawImage(s, 0, 0, lw, gapStart, lx, ly, lw, gapStart);
          c.drawImage(s, 0, gapEnd + 1, lw, lh - gapEnd - 1,
                      lx, ly + gapEnd + 1 - shift, lw, lh - gapEnd - 1);
        } else {
          c.drawImage(s, lx, ly);
        }
        return true;
      }
      // Fallback: the name set as type, as before the logo moved into the matrix.
      c.fillStyle = '#fff'; c.textBaseline = 'alphabetic';
      const lines = ['DANIEL','FRANKLIN'];
      let fs = mob ? W*0.40 : H*0.44;
      c.font = '900 '+fs+'px '+FONT;
      const maxw = Math.max(...lines.map(l => c.measureText(l).width));
      fs *= (mob ? W-40 : W*0.62) / maxw;
      c.font = '900 '+fs+'px '+FONT;
      const lh = fs*0.86, top = mob ? H*0.34 : H*0.10;
      lines.forEach((l,i) => c.fillText(l, mob ? 20 : 48, top + lh*i + fs*0.82));
      return false;
    }

    function build(settled){
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W*dpr; cv.height = H*dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const mob = W < 760, gap = mob ? 5 : 8;
      const o = document.createElement('canvas'); o.width = W; o.height = H;
      const c = o.getContext('2d');
      paintWordmark(c, W, H, mob);
      const d = c.getImageData(0,0,W,H).data;
      pts = [];
      let inkTop = Infinity;
      for (let y=0; y<H; y+=gap) for (let x=0; x<W; x+=gap) {
        if (d[(y*W+x)*4+3] > 128) {
          const st = REDUCE || settled;
          pts.push({ hx:x, hy:y, x: st ? x : x+(Math.random()-.5)*W*.6, y: st ? y : H+Math.random()*H*.5,
                     vx:0, vy:0, dl: x/W*0.9 + Math.random()*0.25, r: mob ? 1.5 : 2.2 });
          if (y < inkTop) inkTop = y;
        }
      }
      // Publish where the matrix starts so the nav can drop its difference blend
      // before those dots scroll up behind it.
      matrixInkTop = inkTop;
      const logo = nav.querySelector('.me img');
      const logoBottom = logo ? logo.getBoundingClientRect().bottom : nav.offsetHeight;
      navSolidAt = Math.max(0, Math.min(40, inkTop - logoBottom - 8));
      window.dispatchEvent(new Event('matrix:built'));
      lastW = W;
      t0 = settled ? performance.now() - 10000 : performance.now();
    }

    function draw(now){
      ctx.clearRect(0,0,W,H);
      const el = (performance.now() - t0)/1000;
      for (const p of pts){
        if (!REDUCE){
          const k = el > p.dl + 1.2 ? 1 : 0;
          let ax = (p.hx-p.x)*(el > p.dl+.4 ? .06 : 0), ay = (p.hy-p.y)*(el > p.dl+.4 ? .06 : 0);
          const dx = p.x-mx, dy = p.y-my, dd = dx*dx+dy*dy, R = W < 760 ? 60 : 130;
          if (dd < R*R){
            const f = (1 - Math.sqrt(dd)/R)*7, a = Math.atan2(dy,dx);
            ax += Math.cos(a)*f; ay += Math.sin(a)*f;
          }
          p.vx = (p.vx+ax)*.82; p.vy = (p.vy+ay)*.82;
          p.x += p.vx; p.y += p.vy;
        }
        const off = Math.hypot(p.x-p.hx, p.y-p.hy);
        ctx.fillStyle = off > 6 ? '#D4FF3F' : '#ECEAE4';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      raf = (!REDUCE && visible) ? requestAnimationFrame(draw) : 0;
    }

    const go = () => { build(); draw(performance.now()); };
    new IntersectionObserver(es => {
      visible = es[0].isIntersecting;
      if (visible && !raf && !REDUCE && pts.length) raf = requestAnimationFrame(draw);
    }).observe(cv);
    const fontsReady = (document.fonts && document.fonts.load)
      ? document.fonts.load('900 100px "Big Shoulders Display"')
      : Promise.resolve();
    Promise.all([fontsReady, logoReady]).then(go, go);

    let rt;
    addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        if (cv.clientWidth === lastW) return;
        build(cv.clientWidth === lastW);
        draw(performance.now());
      }, 200);
    });
    cv.parentElement.addEventListener('pointermove', e => {
      const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
    });
    cv.parentElement.addEventListener('pointerleave', () => { mx = my = -9999; });
  })();

  /* ---------- reveal + scroll effects ---------- */
  if (window.gsap && window.ScrollTrigger && !REDUCE){
    gsap.registerPlugin(ScrollTrigger);

    // Lenis owns the scroll position so native smooth scrolling and ScrollTrigger's
    // scrub never animate the same value; ScrollTrigger reads Lenis instead.
    const lenis = new Lenis({ lerp: .09 });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    const navH = () => document.querySelector('.nav').offsetHeight + 14;
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.classList.contains('skip') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
      const hash = a.getAttribute('href');
      if (hash === '#' || hash === '#top') return;
      const el = document.querySelector(hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -navH(), duration: 1.2 });
      history.replaceState(null, '', hash);
    });
    gsap.to('.hero .rv', { opacity:1, y:0, duration:1.2, stagger:.08, ease:'expo.out', delay:.3 });
    ScrollTrigger.batch('.rv:not(.hero .rv)', { start:'top 90%', once:true, onEnter:b => gsap.to(b,{opacity:1,y:0,duration:1,stagger:.08,ease:'expo.out'}) });
    // Backstop: a .rv already scrolled past can never re-cross its trigger, so it must
    // never stay invisible. Covers restored scroll positions and hash landings.
    // Read phase collects targets, write phase mutates them: no interleaved reflow.
    let revealQueued = false;
    const revealPassed = () => {
      revealQueued = false;
      const targets = [];
      document.querySelectorAll('.rv:not(.hero .rv)').forEach(e => {
        if (getComputedStyle(e).opacity === '0' && e.getBoundingClientRect().bottom < 0) targets.push(e);
      });
      if (targets.length) gsap.set(targets, { opacity:1, y:0 });
    };
    const queueReveal = () => {
      if (revealQueued) return;
      revealQueued = true;
      requestAnimationFrame(revealPassed);
    };
    addEventListener('scroll', queueReveal, { passive:true });
    addEventListener('load', queueReveal);
    queueReveal();
    const ws = gsap.utils.toArray('#say .w');
    ScrollTrigger.create({ trigger:'#say', start:'top 80%', end:'bottom 40%', scrub:true,
      onUpdate:s => { const n = Math.round(s.progress*ws.length); ws.forEach((w,i) => w.classList.toggle('on', i<n)); } });
    document.querySelectorAll('[data-n]').forEach(el => {
      const n = +el.dataset.n, c = {v:0};
      ScrollTrigger.create({ trigger:el, start:'top 92%', once:true,
        onEnter:() => gsap.to(c,{v:n,duration:1.6,ease:'power3.out',onUpdate:() => el.textContent = Math.round(c.v)}) });
    });
    const mm = gsap.matchMedia();
    mm.add('(min-width:761px)', () => {
      const tr = $('track'), pi = $('pi');
      const cards = tr.querySelectorAll('.card').length;
      const dist = () => tr.scrollWidth - innerWidth;
      gsap.to(tr, { x: () => -dist(), ease:'none', scrollTrigger:{ trigger:'#pin', start:'top top', end: () => '+='+dist(), pin:true, scrub:1, invalidateOnRefresh:true,
        onUpdate: s => pi.textContent = String(Math.min(cards, 1 + Math.floor(s.progress*cards))).padStart(2,'0') } });
    });
    gsap.from('.contact .ln', { yPercent:110, opacity:0, duration:1.2, ease:'expo.out', stagger:.1, scrollTrigger:{ trigger:'.contact h2', start:'top 88%' } });
  } else {
    // No GSAP, no ScrollTrigger, or reduced motion: the pinned horizontal track
    // never registers, so the track must stack vertically or the cards past the
    // first three are clipped and unreachable.
    document.documentElement.classList.add('no-pin');
    document.querySelectorAll('.rv').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; });
    document.querySelectorAll('#say .w').forEach(w => w.classList.add('on'));
  }

  /* ---------- custom cursor ---------- */
  if (!REDUCE && matchMedia('(hover:hover)').matches){
    const cur = $('cur');
    let cx = 0, cy = 0, tx = 0, ty = 0;
    addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      cur.classList.add('on');
    });
    (function loop(){
      cx += (tx-cx)*.18; cy += (ty-cy)*.18;
      cur.style.transform = 'translate('+(cx-6)+'px,'+(cy-6)+'px)';
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('.card').forEach(c => {
      c.addEventListener('mouseenter', () => { cur.classList.add('big'); cur.textContent = cur.dataset.label; });
      c.addEventListener('mouseleave', () => { cur.classList.remove('big'); cur.textContent = ''; });
    });
  }

  /* ---------- video players ----------
     One component, three modes. Video.js draws the player when the library
     loaded; without it the same behaviour is applied to the plain video
     element, so the page still plays the video when the library fails.
     Reduced motion suppresses the modes that move on their own: autoplay and
     play on hover fall back to click to play. */
  document.querySelectorAll('[data-video]').forEach(el => {
    const requested = el.dataset.videoMode || 'click';
    const mode = (REDUCE && requested !== 'click') ? 'click' : requested;
    const video = el.querySelector('video');
    if (!video) return;
    const muted = el.dataset.videoMuted === 'true';
    const loop = el.dataset.videoLoop === 'true';
    const aspect = el.dataset.videoAspect || '16:9';
    const ratio = el.dataset.videoRatio || '1.7778';
    let player = null;
    const play = () => {
      const p = player ? player.play() : video.play();
      if (p && p.catch) p.catch(() => {});
    };
    const pause = () => { player ? player.pause() : video.pause(); };

    if (window.videojs){
      player = window.videojs(video, {
        fluid: true,
        aspectRatio: aspect,
        controls: true,
        autoplay: false,
        muted: muted,
        loop: loop,
        preload: 'metadata'
      });
      // Video.js draws its own control bar; the native one would show through.
      video.removeAttribute('controls');
    } else {
      // No Video.js: the plain element takes the same frame, so the card keeps
      // the shape the ratio asked for.
      video.style.aspectRatio = ratio;
    }

    if (mode === 'autoplay'){
      if (player) player.muted(true); else video.muted = true;
      play();
    }

    if (mode === 'hover'){
      el.addEventListener('mouseenter', play);
      el.addEventListener('mouseleave', pause);
      el.addEventListener('focusin', play);
      el.addEventListener('focusout', pause);
    }
  });

  renderFilters();
  renderSkills();
})();
