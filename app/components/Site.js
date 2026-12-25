'use client';

import { useEffect } from 'react';

/*
  Behaviour for the inner pages, as plain DOM code keyed on data attributes, so
  every page stays a server component. Each block runs only if its markup exists.
  No animation library is needed here: motion is CSS, driven by a few variables.
*/
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function Site() {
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
    const timers = [];

    /* ---------- Header ---------- */
    const header = $('[data-header]');
    const menuBtn = $('[data-menu]');
    const setMenu = (open) => {
      header.toggleAttribute('data-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('no-scroll', open);
    };
    on(menuBtn, 'click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
    on(document, 'keydown', (e) => e.key === 'Escape' && setMenu(false));

    /* ---------- Scroll driven variables ---------- */
    // [data-scrub] gets --p from 0 to 1 as it travels through the viewport.
    const scrubs = $$('[data-scrub]');
    const trace = $('[data-trace]');
    const traceItems = trace ? $$('[data-trace-item]', trace) : [];
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        header.classList.toggle('is-scrolled', scrollY > 8);
        header.style.setProperty('--progress', max > 0 ? (scrollY / max).toFixed(4) : '0');
        scrubs.forEach((el) => {
          if (reduce) return el.style.setProperty('--p', '1');
          const r = el.getBoundingClientRect();
          const start = innerHeight * Number(el.dataset.start || 0.85);
          const end = innerHeight * Number(el.dataset.end || 0.3);
          el.style.setProperty('--p', clamp((start - r.top) / (start - end)).toFixed(4));
        });
        if (trace) {
          const mid = innerHeight * 0.6;
          const r = trace.getBoundingClientRect();
          trace.style.setProperty('--p', reduce ? '1' : clamp((mid - r.top) / r.height).toFixed(4));
          traceItems.forEach((it) => it.classList.toggle('is-lit', reduce || it.getBoundingClientRect().top < mid));
        }
      });
    };
    on(window, 'scroll', onScroll, { passive: true });
    on(window, 'resize', onScroll);
    onScroll();

    /* ---------- Service detail: build a brief that carries into the contact form ---------- */
    const scope = $('[data-scope]');
    if (scope) {
      const boxes = $$('input[type="checkbox"]', scope);
      const link = $('[data-brief-link]');
      const count = $('[data-brief-count]');
      const update = () => {
        const picked = boxes.filter((b) => b.checked).map((b) => b.value);
        const q = new URLSearchParams({ service: scope.dataset.scope });
        if (picked.length) q.set('scope', picked.join(', '));
        link.href = `/contact?${q}`;
        count.textContent = picked.length ? `${picked.length} of ${boxes.length} on your brief` : 'Nothing on your brief yet';
      };
      boxes.forEach((b) => on(b, 'change', update));
      update();
    }

    /* ---------- Light table: drag with a mouse to pan; touch and keys scroll natively ---------- */
    const table = $('[data-table]');
    if (table) {
      const home = (behavior = 'auto') =>
        table.scrollTo({ left: (table.scrollWidth - table.clientWidth) / 2, top: (table.scrollHeight - table.clientHeight) / 2.6, behavior });
      home();
      let drag = null;
      let moved = false;
      on(table, 'pointerdown', (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        drag = { x: e.clientX, y: e.clientY, l: table.scrollLeft, t: table.scrollTop };
        moved = false;
      });
      on(window, 'pointermove', (e) => {
        if (!drag) return;
        const dx = e.clientX - drag.x;
        const dy = e.clientY - drag.y;
        if (!moved && Math.hypot(dx, dy) > 6) { moved = true; table.classList.add('is-dragging'); }
        if (moved) {
          table.scrollLeft = drag.l - dx;
          table.scrollTop = drag.t - dy;
        }
      });
      on(window, 'pointerup', () => {
        drag = null;
        table.classList.remove('is-dragging');
      });
      // A drag should not open the print it started on.
      on(table, 'click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
      on(table, 'dragstart', (e) => e.preventDefault());
      on($('[data-table-reset]'), 'click', () => home(reduce ? 'auto' : 'smooth'));
    }

    /* ---------- Project detail: switch artwork, toggle construction lines ---------- */
    const board = $('[data-artboard]');
    if (board) {
      const imgs = $$('[data-art]', board);
      const thumbs = $$('[data-art-thumb]');
      const dim = $('[data-art-dim]');
      thumbs.forEach((t) =>
        on(t, 'click', () => {
          const i = Number(t.dataset.artThumb);
          thumbs.forEach((o) => o.setAttribute('aria-pressed', String(o === t)));
          imgs.forEach((img, j) => {
            img.classList.toggle('is-on', j === i);
            img.alt = j === i ? img.dataset.alt : '';
          });
          board.style.setProperty('--ratio', t.dataset.ratio);
          board.style.setProperty('--ar', t.dataset.ar);
          if (dim) dim.textContent = t.dataset.dim;
        })
      );
      const guides = $('[data-guides]');
      on(guides, 'click', () => {
        const next = guides.getAttribute('aria-pressed') !== 'true';
        guides.setAttribute('aria-pressed', String(next));
        board.classList.toggle('show-guides', next);
      });
    }

    /* ---------- AI: retrieve versus create ---------- */
    const gen = $('[data-gen]');
    if (gen) {
      const modes = $$('[data-mode]', gen);
      const out = $('[data-gen-out]', gen);
      modes.forEach((b) =>
        on(b, 'click', () => {
          modes.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
          gen.dataset.state = b.dataset.mode;
          // Restart the word sequence each time a mode is chosen.
          out.classList.remove('is-run');
          void out.offsetWidth;
          out.classList.add('is-run');
        })
      );
    }

    /* ---------- Testimonials filter ---------- */
    const filters = $$('[data-filter]');
    if (filters.length) {
      const items = $$('[data-tags]');
      const count = $('[data-filter-count]');
      filters.forEach((b) =>
        on(b, 'click', () => {
          const id = b.dataset.filter;
          filters.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
          let n = 0;
          items.forEach((it) => {
            const show = id === 'all' || it.dataset.tags.split(' ').includes(id);
            it.hidden = !show;
            if (show) n += 1;
          });
          count.textContent = `${n} ${n === 1 ? 'review' : 'reviews'} shown`;
        })
      );
    }

    /* ---------- Video reviews: load the video only when asked ---------- */
    $$('[data-reel]').forEach((a) =>
      on(a, 'click', (e) => {
        e.preventDefault();
        $$('.reel video').forEach((v) => v.pause());
        const v = document.createElement('video');
        v.src = a.dataset.reel;
        v.controls = true;
        v.autoplay = true;
        v.playsInline = true;
        v.setAttribute('aria-label', a.getAttribute('aria-label').replace('Play ', ''));
        a.replaceWith(v);
        v.focus();
      })
    );

    /* ---------- Contact form ---------- */
    const form = $('[data-form]');
    if (form) {
      const status = $('[data-status]', form);
      const q = new URLSearchParams(location.search);
      const pick = [...form.querySelectorAll('select option[data-id]')].find((o) => o.dataset.id === q.get('service'));
      if (pick) pick.selected = true;
      if (q.get('scope') && form.elements.message) form.elements.message.value = `I am interested in: ${q.get('scope').slice(0, 300)}.\n\n`;
      if (q.get('contact') === 'sent') {
        status.dataset.tone = 'ok';
        status.textContent = 'Form received.';
      }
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
    }

    /* ---------- Contact: studio clock in Dehradun time ---------- */
    const dial = $('[data-dial]');
    if (dial) {
      const parts = (tz) => {
        const p = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: 'numeric', minute: 'numeric', weekday: 'short', hourCycle: 'h23' }).formatToParts(new Date());
        const get = (t) => p.find((x) => x.type === t)?.value;
        return { h: Number(get('hour')), m: Number(get('minute')), day: get('weekday') };
      };
      const fmt = (tz) => new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date());
      const tick = () => {
        const { h, m, day } = parts('Asia/Kolkata');
        const open = day !== 'Sun' && h >= 9 && h < 22;
        let when = 'today';
        if (day === 'Sun' || (day === 'Sat' && h >= 22)) when = 'on Monday';
        else if (h >= 22) when = 'tomorrow';
        dial.style.setProperty('--hand', `${((h + m / 60) / 24) * 360}deg`);
        dial.dataset.open = String(open);
        $('[data-dial-time]').textContent = fmt('Asia/Kolkata');
        $('[data-dial-status]').textContent = open ? 'The studio is open now.' : `The studio is closed. We open at 9am ${when}.`;
        const nz = $('[data-nz-time]');
        if (nz) nz.textContent = fmt('Pacific/Auckland');
      };
      tick();
      timers.push(setInterval(tick, 30000));
    }

    /* ---------- Policies: highlight the section being read ---------- */
    const toc = $('[data-toc]');
    if (toc && 'IntersectionObserver' in window) {
      const links = $$('a', toc);
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            links.forEach((a) => (a.hash === `#${en.target.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
          });
        },
        { rootMargin: '-20% 0px -70% 0px' }
      );
      $$('[data-section]').forEach((s) => io.observe(s));
      off.push(() => io.disconnect());
    }

    /* ---------- Footer tagline: width follows the pointer ---------- */
    const giant = $('[data-giant]');
    if (giant && !reduce && fine) {
      let graf = 0;
      on(giant.closest('footer'), 'pointermove', (e) => {
        cancelAnimationFrame(graf);
        graf = requestAnimationFrame(() => giant.style.setProperty('--w', String(64 + (e.clientX / innerWidth) * 56)));
      });
    }

    return () => {
      off.forEach((f) => f());
      timers.forEach(clearInterval);
      cancelAnimationFrame(raf);
      document.body.classList.remove('no-scroll');
    };
  }, []);

  return null;
}
