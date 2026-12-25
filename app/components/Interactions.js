'use client';

import { useEffect } from 'react';

/*
  All page behaviour lives here as plain DOM code, so the page itself stays a
  server component. GSAP is loaded on demand for the two scroll/intro moments.
*/
export default function Interactions() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const off = [];
    const on = (el, ev, fn, opt) => {
      el.addEventListener(ev, fn, opt);
      off.push(() => el.removeEventListener(ev, fn, opt));
    };

    /* Header: mobile menu and scrolled state */
    const header = document.querySelector('[data-header]');
    const menuBtn = document.querySelector('[data-menu]');
    const setMenu = (open) => {
      header.toggleAttribute('data-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('no-scroll', open);
    };
    on(menuBtn, 'click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
    header.querySelectorAll('.site-nav a').forEach((a) => on(a, 'click', () => setMenu(false)));
    on(document, 'keydown', (e) => e.key === 'Escape' && setMenu(false));
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    on(window, 'scroll', onScroll, { passive: true });
    onScroll();

    /* Hero: blueprint to build */
    const stage = document.querySelector('[data-stage]');
    const range = document.querySelector('[data-reveal]');
    const state = { v: 0.58 };
    const paint = (v) => {
      state.v = Math.min(1, Math.max(0, v));
      stage.style.setProperty('--reveal', state.v.toFixed(4));
      range.value = String(Math.round(state.v * 100));
    };
    let dragging = false;
    let tween = null;
    const fromPointer = (e) => {
      const r = stage.getBoundingClientRect();
      paint((e.clientX - r.left) / r.width);
    };
    on(stage, 'pointerdown', (e) => {
      if (e.target === range) return;
      dragging = true;
      tween?.kill();
      stage.classList.add('is-dragging');
      stage.setPointerCapture(e.pointerId);
      fromPointer(e);
    });
    on(stage, 'pointermove', (e) => dragging && fromPointer(e));
    const end = () => {
      dragging = false;
      stage.classList.remove('is-dragging');
    };
    on(stage, 'pointerup', end);
    on(stage, 'pointercancel', end);
    on(range, 'input', () => {
      tween?.kill();
      paint(range.value / 100);
    });

    /* Services: sync the sketch with the hovered or open service */
    const sketches = document.querySelectorAll('[data-sketch]');
    const cap = document.querySelector('[data-sketch-cap]');
    const showSketch = (id, name) => {
      sketches.forEach((s) => s.classList.toggle('is-on', s.dataset.sketch === id));
      if (name) cap.textContent = `fig. ${name.toLowerCase()}`;
    };
    const items = document.querySelectorAll('[data-svc]');
    items.forEach((d) => {
      const name = d.querySelector('.svc-name').textContent;
      on(d, 'toggle', () => {
        if (d.open) {
          items.forEach((o) => o !== d && (o.open = false));
          showSketch(d.dataset.svc, name);
        }
      });
      on(d.querySelector('summary'), 'pointerenter', () => showSketch(d.dataset.svc, name));
      on(d.querySelector('summary'), 'focus', () => showSketch(d.dataset.svc, name));
    });
    const list = document.querySelector('.svc-list');
    on(list, 'pointerleave', () => {
      const open = [...items].find((d) => d.open);
      if (open) showSketch(open.dataset.svc, open.querySelector('.svc-name').textContent);
    });

    /* Reviews: pick a reviewer */
    const btns = document.querySelectorAll('[data-review]');
    const quotes = document.querySelectorAll('[data-quote]');
    btns.forEach((b) =>
      on(b, 'click', () => {
        btns.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
        quotes.forEach((q) => (q.hidden = q.dataset.quote !== b.dataset.review));
      })
    );

    /* Contact form: send with fetch, show inline status */
    const form = document.querySelector('[data-form]');
    const status = document.querySelector('[data-status]');
    on(form, 'submit', async (e) => {
      e.preventDefault();
      form.querySelectorAll('[aria-invalid]').forEach((f) => f.removeAttribute('aria-invalid'));
      const bad = [...form.querySelectorAll('input[required], textarea[required]')].filter((f) => !f.checkValidity());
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
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form),
        });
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

    /* Footer wordmark: width follows the pointer */
    const giant = document.querySelector('[data-giant]');
    if (!reduce && window.matchMedia('(hover: hover)').matches) {
      let raf = 0;
      on(giant.parentElement, 'pointermove', (e) => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const r = giant.getBoundingClientRect();
          const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          giant.style.setProperty('--w', String(60 + x * 90));
        });
      });
    }

    /* GSAP moments: hero intro sweep and the rising stair line */
    let ctx;
    let alive = true;
    (async () => {
      if (reduce) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (!alive) return;
      gsap.registerPlugin(ScrollTrigger);
      await document.fonts?.ready;
      if (!alive) return;
      ctx = gsap.context(() => {
        if (!dragging) {
          paint(0);
          tween = gsap.to(state, {
            v: 0.58,
            duration: 1.8,
            delay: 0.25,
            ease: 'power3.inOut',
            onUpdate: () => paint(state.v),
          });
        }
        // One scrubbed timeline climbs the stairs: riser up, tread across, text lights.
        const mm = gsap.matchMedia();
        mm.add('(min-width: 900px)', () => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: '[data-stairs]', start: 'top 78%', end: 'bottom 55%', scrub: 0.6 },
          });
          gsap.utils.toArray('.stair').forEach((el) => {
            const riser = el.querySelector('.riser');
            const body = el.querySelectorAll('.stair-num, h3, p');
            if (riser) tl.fromTo(riser, { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: 0.4 });
            tl.fromTo(el.querySelector('.tread'), { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 1 });
            tl.fromTo(body, { opacity: 0.2 }, { opacity: 1, ease: 'none', duration: 0.5 }, '<0.2');
          });
        });
      });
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
