'use client';

import { useEffect } from 'react';

/*
  All page behaviour lives here as plain DOM code, so the page itself stays a
  server component. GSAP, ScrollTrigger and Lenis load on demand and only when
  the visitor has not asked for reduced motion.
*/
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pad = (n) => String(Math.round(n)).padStart(4, '0');

export default function Interactions() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const off = [];
    const on = (el, ev, fn, opt) => {
      if (!el) return;
      el.addEventListener(ev, fn, opt);
      off.push(() => el.removeEventListener(ev, fn, opt));
    };
    let lenis = null;

    /* ---------- Header: menu, scrolled state, build progress ---------- */
    const header = $('[data-header]');
    const menuBtn = $('[data-menu]');
    const setMenu = (open) => {
      header.toggleAttribute('data-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('no-scroll', open);
      open ? lenis?.stop() : lenis?.start();
    };
    on(menuBtn, 'click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
    $$('.site-nav a', header).forEach((a) => on(a, 'click', () => setMenu(false)));
    on(document, 'keydown', (e) => e.key === 'Escape' && setMenu(false));
    let sraf = 0;
    const onScroll = () => {
      cancelAnimationFrame(sraf);
      sraf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        header.classList.toggle('is-scrolled', scrollY > 8);
        header.style.setProperty('--progress', max > 0 ? (scrollY / max).toFixed(4) : '0');
      });
    };
    on(window, 'scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Hero: blueprint to build ---------- */
    const stage = $('[data-stage]');
    const range = $('[data-reveal]');
    const tag = $('[data-tag]');
    const xhair = $('[data-xhair]');
    const xread = $('[data-xread]');
    let cross = null;
    const readCross = () => {
      if (!cross) return;
      xread.textContent = `x ${pad(cross.x)}  y ${pad(cross.y)}  ${cross.at < hero.shown ? 'built' : 'plan'}`;
    };
    const hero = { user: 0.58, scroll: 0, shown: 0.58 };
    let moveTimer = 0;
    const paint = () => {
      const v = clamp(hero.user + (1 - hero.user) * hero.scroll);
      if (Math.abs(v - hero.shown) > 0.0005) { // the divider lights up only while it moves
        stage.classList.add('is-moving');
        clearTimeout(moveTimer);
        moveTimer = setTimeout(() => stage.classList.remove('is-moving'), 220);
      }
      hero.shown = v;
      stage.style.setProperty('--reveal', v.toFixed(4));
      range.value = String(Math.round(hero.user * 100));
      const built = v > 0.995;
      stage.classList.toggle('is-built', built);
      readCross(); // the divider can pass a still pointer
      tag.textContent = built ? 'Built' : `${Math.round(v * 100)}% built`;
    };
    off.push(() => clearTimeout(moveTimer));
    let dragging = false;
    let touchX = null; // a touch only takes the handle once it moves sideways, so scrolling is left alone
    let intro = null;
    const fromPointer = (e) => {
      const r = stage.getBoundingClientRect();
      hero.user = clamp((e.clientX - r.left) / r.width);
      paint();
    };
    const startDrag = (e) => {
      dragging = true;
      intro?.kill();
      stage.classList.add('is-dragging');
      stage.setPointerCapture(e.pointerId);
      fromPointer(e);
    };
    on(stage, 'pointerdown', (e) => {
      if (e.target === range || e.button !== 0 || e.target.closest('a')) return;
      if (e.pointerType === 'touch') touchX = e.clientX;
      else startDrag(e);
    });
    on(stage, 'pointermove', (e) => {
      if (dragging) fromPointer(e);
      else if (touchX !== null && Math.abs(e.clientX - touchX) > 8) startDrag(e);
      if (!fine) return;
      const r = stage.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      xhair.style.setProperty('--x', `${x}px`);
      xhair.style.setProperty('--y', `${y}px`);
      cross = { x, y, at: x / r.width };
      readCross();
    });
    on(stage, 'pointerenter', () => fine && stage.classList.add('is-hover'));
    on(stage, 'pointerleave', () => stage.classList.remove('is-hover'));
    const endDrag = () => {
      dragging = false;
      touchX = null;
      stage.classList.remove('is-dragging');
    };
    on(stage, 'pointerup', endDrag);
    on(stage, 'pointercancel', endDrag);
    on(range, 'input', () => {
      intro?.kill();
      hero.user = range.value / 100;
      paint();
    });
    paint();

    /* Reduced motion: scrolling still completes the build, with no movement */
    if (reduce) {
      on(window, 'scroll', () => {
        hero.scroll = clamp(scrollY / ($('[data-hero]').offsetHeight * 0.15));
        paint();
      }, { passive: true });
    }

    /* ---------- Services: drawing follows the hovered or open service ---------- */
    const sketches = $$('[data-sketch]');
    const cap = $('[data-sketch-cap]');
    const items = $$('[data-svc]');
    const showSketch = (d) => {
      sketches.forEach((s) => s.classList.toggle('is-on', s.dataset.sketch === d.dataset.svc));
      cap.textContent = `fig. ${d.dataset.fig} ${d.querySelector('.svc-name').textContent.toLowerCase()}`;
    };
    items.forEach((d) => {
      on(d, 'toggle', () => {
        if (!d.open) return;
        items.forEach((o) => o !== d && (o.open = false));
        showSketch(d);
      });
      const s = d.querySelector('summary');
      on(s, 'pointerenter', () => showSketch(d));
      on(s, 'focus', () => showSketch(d));
    });
    on($('.svc-list'), 'pointerleave', () => {
      const open = items.find((d) => d.open);
      if (open) showSketch(open);
    });

    /* ---------- Work: counter ---------- */
    const prints = $$('[data-print]');
    const counter = $('[data-work-index]');
    const setIndex = (i) => (counter.textContent = String(clamp(i, 0, prints.length - 1) + 1));
    const workViewport = $('[data-work-viewport]');
    on(workViewport, 'scroll', () => {
      if (workViewport.scrollWidth <= workViewport.clientWidth) return;
      const vr = workViewport.getBoundingClientRect();
      let best = 0;
      let dist = Infinity;
      prints.forEach((p, i) => {
        const r = p.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - (vr.left + vr.width / 2));
        if (d < dist) { dist = d; best = i; }
      });
      setIndex(best);
    }, { passive: true });

    /* ---------- AI network ---------- */
    const aiBtns = $$('[data-ai-btn]');
    const aiNodes = $$('[data-ai-node]');
    const aiDetail = $('[data-ai-detail]');
    let aiIndex = 0;
    let aiTouched = false;
    const details = JSON.parse(document.getElementById('ai-data')?.textContent || '[]');
    const setAi = (i) => {
      aiIndex = i;
      aiBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
      aiNodes.forEach((n, j) => n.classList.toggle('is-on', i === j));
      if (details[i]) aiDetail.textContent = details[i];
    };
    aiBtns.forEach((b, i) => on(b, 'click', () => { aiTouched = true; setAi(i); }));
    aiNodes.forEach((n, i) => {
      on(n, 'click', () => { aiTouched = true; setAi(i); });
      if (fine) on(n, 'pointerenter', () => { aiTouched = true; setAi(i); });
    });
    let aiTimer = 0;
    if (!reduce && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(([en]) => {
        clearInterval(aiTimer);
        if (en.isIntersecting && !aiTouched) {
          aiTimer = setInterval(() => (aiTouched ? clearInterval(aiTimer) : setAi((aiIndex + 1) % aiBtns.length)), 4200);
        }
      }, { threshold: 0.4 });
      io.observe($('[data-ai]'));
      off.push(() => io.disconnect());
    }
    off.push(() => clearInterval(aiTimer));

    /* ---------- Reviews: reviewer picker ---------- */
    const rBtns = $$('[data-review]');
    const quotes = $$('[data-quote]');
    rBtns.forEach((b) =>
      on(b, 'click', () => {
        rBtns.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
        quotes.forEach((q) => (q.hidden = q.dataset.quote !== b.dataset.review));
      })
    );

    /* ---------- Contact form ---------- */
    const form = $('[data-form]');
    const status = $('[data-status]');
    on(form, 'submit', async (e) => {
      e.preventDefault();
      $$('[aria-invalid]', form).forEach((f) => f.removeAttribute('aria-invalid'));
      const bad = $$('input[required], textarea[required]', form).filter((f) => !f.checkValidity());
      if (bad.length) {
        bad.forEach((f) => f.setAttribute('aria-invalid', 'true'));
        status.dataset.tone = 'error';
        status.textContent = 'Add your name, a valid email and a few words about the project.';
        bad[0].focus();
        return;
      }
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      status.dataset.tone = '';
      status.textContent = 'Sending…';
      try {
        const res = await fetch('/api/contact', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        const data = await res.json();
        status.dataset.tone = res.ok ? 'ok' : 'error';
        status.textContent = data.message;
        if (res.ok) form.reset();
      } catch {
        status.dataset.tone = 'error';
        status.textContent = 'The message could not be sent. Check your connection, or email info@amirait.com.';
      } finally {
        btn.disabled = false;
      }
    });
    if (new URLSearchParams(location.search).get('contact') === 'sent') {
      status.dataset.tone = 'ok';
      status.textContent = 'Form received.';
    }

    /* ---------- Footer tagline: width follows the pointer ---------- */
    const giant = $('[data-giant]');
    if (!reduce && fine) {
      let raf = 0;
      on(giant.closest('footer'), 'pointermove', (e) => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => giant.style.setProperty('--w', String(64 + (e.clientX / innerWidth) * 56)));
      });
    }

    /* ---------- Motion: Lenis + GSAP ScrollTrigger ---------- */
    let ctx;
    let alive = true;
    (async () => {
      if (reduce) return;
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('lenis'),
      ]);
      if (!alive) return;
      gsap.registerPlugin(ScrollTrigger);
      lenis = new Lenis({ autoRaf: false, anchors: { offset: -84 }, lerp: 0.12 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      off.push(() => { gsap.ticker.remove(tick); lenis.destroy(); });

      await document.fonts?.ready;
      if (!alive) return;

      ctx = gsap.context(() => {
        /* Hero intro sweep, then scrolling away finishes the build */
        if (!dragging) {
          hero.user = 0;
          paint();
          intro = gsap.to(hero, { user: 0.58, duration: 1.8, delay: 0.2, ease: 'power3.inOut', onUpdate: paint });
        }
        const mm = gsap.matchMedia();

        /* Hero: a brief pin while scrolling finishes the build, then a hold on the finished canvas
           before About. If the hero is taller than the screen, it first scrolls up as far as the headline allows. */
        const pinStart = () => {
          const el = $('[data-hero]');
          const overflow = el.offsetTop + el.offsetHeight - innerHeight;
          const room = parseFloat(getComputedStyle($('.layer-build .wrap')).paddingTop) - 8;
          return clamp(overflow, 0, room);
        };
        const heroSequence = (isPhone) => {
          gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: '[data-hero]',
              start: pinStart,
              end: () => `+=${Math.round(innerHeight * (isPhone ? 0.5 : 0.75))}`,
              pin: true,
              scrub: isPhone ? 0.5 : 0.8,
              invalidateOnRefresh: true,
            },
          })
            .to(hero, { scroll: 1, duration: 3, onUpdate: paint })
            .to({}, { duration: 1.4 });

        };
        mm.add('(min-width: 601px)', () => heroSequence(false));
        mm.add('(max-width: 600px)', () => heroSequence(true));

        /* Work: pinned horizontal drafting board */
        mm.add('(min-width: 901px)', () => {
          const track = $('[data-track]');
          if (!track) return; // no published projects
          const vp = $('[data-work-viewport]');
          const distance = () => Math.max(0, track.scrollWidth - vp.clientWidth);
          const slide = gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-work]',
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: '[data-work-pin]',
              scrub: 0.7,
              invalidateOnRefresh: true,
              onUpdate: (st) => setIndex(Math.round(st.progress * (prints.length - 0.6))),
            },
          });
          prints.forEach((p) => {
            const art = p.querySelector('.print-art');
            gsap.fromTo(
              art,
              { rotate: () => parseFloat(getComputedStyle(p).getPropertyValue('--tilt')) * 1.5, yPercent: 6 },
              {
                rotate: 0,
                yPercent: 0,
                ease: 'none',
                scrollTrigger: { trigger: p, containerAnimation: slide, start: 'left 95%', end: 'center 55%', scrub: true },
              }
            );
          });
        });

        /* Process: pinned climb with a marker */
        mm.add('(min-width: 1081px)', () => {
          const box = $('[data-stairs]');
          const marker = $('[data-marker]');
          const stairs = $$('.stair', box);
          let segs = [];
          let total = 0;
          const measure = () => {
            const b = box.getBoundingClientRect();
            segs = [];
            total = 0;
            stairs.forEach((s) => {
              const r = s.getBoundingClientRect();
              const x = r.left - b.left;
              const y = r.top - b.top;
              const riser = s.querySelector('.riser');
              if (riser) {
                const len = riser.offsetHeight;
                segs.push({ el: riser, axis: 'Y', x0: x, y0: y + len, x1: x, y1: y, len, start: total, stair: s });
                total += len;
              }
              const tread = s.querySelector('.tread');
              segs.push({ el: tread, axis: 'X', x0: x, y0: y, x1: x + r.width, y1: y, len: r.width, start: total, stair: s });
              total += r.width;
            });
          };
          const draw = (p) => {
            const d = p * total;
            let mx = 0;
            let my = 0;
            let active = stairs[0];
            segs.forEach((s) => {
              const f = clamp((d - s.start) / s.len);
              s.el.style.transform = s.axis === 'X' ? `scaleX(${f})` : `scaleY(${f})`;
              if (d >= s.start) {
                mx = s.x0 + (s.x1 - s.x0) * f;
                my = s.y0 + (s.y1 - s.y0) * f;
                active = s.stair;
              }
            });
            stairs.forEach((s) => s.classList.toggle('is-active', s === active));
            stairs.forEach((s, i) => s.classList.toggle('is-done', i < stairs.indexOf(active)));
            marker.style.transform = `translate(${mx}px, ${my}px)`;
          };
          box.classList.add('is-climb');
          measure();
          ScrollTrigger.create({
            trigger: '[data-process]',
            start: 'top top',
            end: '+=140%',
            pin: true,
            scrub: true,
            onRefresh: (self) => { measure(); draw(self.progress); },
            onUpdate: (s) => draw(s.progress),
          });
          draw(0);
          return () => {
            box.classList.remove('is-climb');
            segs.forEach((s) => (s.el.style.transform = ''));
            stairs.forEach((s) => s.classList.remove('is-active', 'is-done'));
          };
        });
      });
      ScrollTrigger.refresh();
    })();

    return () => {
      alive = false;
      off.forEach((f) => f());
      ctx?.revert();
      document.body.classList.remove('no-scroll');
    };
  }, []);

  return null;
}
