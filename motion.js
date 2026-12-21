/* Small, optional motion layer. Reduced motion and all underlying controls work without it. */
(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const toggle = document.querySelector('[data-motion-toggle]');
  const art = document.querySelector('[data-parallax]');
  const live = new Set();
  const panels = new WeakMap();
  const disclosures = new WeakMap();
  let requested = true,
    pointerFrame = 0;
  try {
    requested = localStorage.getItem('zeus-motion') !== 'off';
  } catch {
    /* Storage is optional. */
  }
  const enabled = () => requested && !reduced.matches && !document.hidden;
  const ease = 'cubic-bezier(.22,1,.36,1)';

  function tween(element, frames, options, cleanup) {
    if (!element || !enabled() || typeof element.animate !== 'function') {
      cleanup?.();
      return null;
    }
    let animation;
    try {
      animation = element.animate(frames, { duration: 420, easing: ease, ...options });
    } catch {
      cleanup?.();
      return null;
    }
    let settled = false;
    const record = {
      cancel() {
        animation.cancel();
        finish();
      },
      pause() {
        animation.pause();
      },
      play() {
        animation.play();
      },
    };
    function finish() {
      if (settled) return;
      settled = true;
      live.delete(record);
      cleanup?.();
    }
    live.add(record);
    animation.finished.then(finish, finish);
    return record;
  }
  function resetPointer() {
    if (pointerFrame) cancelAnimationFrame(pointerFrame);
    pointerFrame = 0;
    art?.style.setProperty('--pointer-x', '0px');
    art?.style.setProperty('--pointer-y', '0px');
  }
  function updatePreference() {
    const off = !requested || reduced.matches;
    root.dataset.motion = off ? 'off' : document.hidden ? 'paused' : 'on';
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(off));
      toggle.setAttribute('aria-disabled', String(reduced.matches));
      const label = reduced.matches ? '系统已开启减少动态效果' : off ? '开启动效' : '暂停动效';
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
      toggle.querySelector('use')?.setAttribute('href', off ? '#play' : '#pause');
    }
    if (off) {
      [...live].forEach((record) => record.cancel());
      resetPointer();
    } else live.forEach((record) => (document.hidden ? record.pause() : record.play()));
  }
  toggle?.addEventListener('click', () => {
    if (reduced.matches) return;
    requested = !requested;
    try {
      localStorage.setItem('zeus-motion', requested ? 'on' : 'off');
    } catch {
      /* Optional persistence. */
    }
    updatePreference();
  });
  reduced.addEventListener('change', updatePreference);
  document.addEventListener('visibilitychange', updatePreference);
  window.addEventListener('blur', resetPointer);
  updatePreference();

  art?.addEventListener('pointermove', (event) => {
    if (!enabled() || !finePointer.matches || event.pointerType === 'touch') return;
    const x = event.clientX,
      y = event.clientY;
    if (pointerFrame) cancelAnimationFrame(pointerFrame);
    pointerFrame = requestAnimationFrame(() => {
      pointerFrame = 0;
      if (!enabled()) return;
      const box = art.getBoundingClientRect();
      art.style.setProperty('--pointer-x', `${((x - box.left) / box.width - 0.5) * 14}px`);
      art.style.setProperty('--pointer-y', `${((y - box.top) / box.height - 0.5) * 10}px`);
    });
  });
  art?.addEventListener('pointerleave', resetPointer);
  finePointer.addEventListener('change', resetPointer);

  const reveals = [...document.querySelectorAll('[data-reveal]')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target;
          element.classList.add('is-visible');
          observer.unobserve(element);
          tween(
            element,
            [
              { opacity: 0, transform: 'translateY(22px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            { duration: 700 },
          );
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -28px 0px' },
    );
    reveals.forEach((element) => observer.observe(element));
  } else reveals.forEach((element) => element.classList.add('is-visible'));

  function panel(container, content, fromHeight) {
    if (!container || !content) return;
    const previous = panels.get(container),
      state = {};
    panels.set(container, state);
    previous?.cancel?.();
    const height = container.getBoundingClientRect().height;
    if (enabled() && fromHeight > 0 && Math.abs(height - fromHeight) > 1) {
      container.style.overflow = 'hidden';
      state.cancel = tween(container, [{ height: `${fromHeight}px` }, { height: `${height}px` }], { duration: 400 }, () => {
        if (panels.get(container) === state) container.style.removeProperty('overflow');
      })?.cancel;
    } else container.style.removeProperty('overflow');
    tween(
      content,
      [
        { opacity: 0.3, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 400 },
    );
  }
  function feedback(element) {
    tween(
      element,
      [
        { opacity: 0.55, transform: 'translateY(4px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 360 },
    );
  }
  function dialog(element) {
    tween(
      element,
      [
        { opacity: 0.2, transform: 'translateY(14px) scale(.985)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' },
      ],
      { duration: 280 },
    );
  }
  window.zeusMotion = { panel, feedback, dialog };

  function disclose(detail, open) {
    const summary = detail.querySelector('summary');
    if (!summary) return;
    const start = detail.getBoundingClientRect().height;
    const previous = disclosures.get(detail),
      state = { open };
    disclosures.set(detail, state);
    previous?.animation?.cancel();
    if (!enabled() || typeof detail.animate !== 'function') {
      detail.open = open;
      detail.style.removeProperty('overflow');
      disclosures.delete(detail);
      return;
    }
    // Measure both native states so padding and borders remain correct at every width.
    detail.open = false;
    const closedHeight = detail.getBoundingClientRect().height;
    detail.open = true;
    const fullHeight = detail.getBoundingClientRect().height;
    detail.style.overflow = 'hidden';
    state.animation = tween(detail, [{ height: `${start}px` }, { height: `${open ? fullHeight : closedHeight}px` }], { duration: 380 }, () => {
      if (disclosures.get(detail) !== state) return;
      detail.open = open;
      detail.style.removeProperty('overflow');
      disclosures.delete(detail);
    });
  }
  const details = [...document.querySelectorAll('.collaboration-rows details, .faq-rows details')];
  details.forEach((detail) =>
    detail.querySelector('summary')?.addEventListener('click', (event) => {
      // Summary dispatches click for keyboard activation as well as pointer interaction.
      event.preventDefault();
      const next = !(disclosures.get(detail)?.open ?? detail.open);
      if (next && detail.dataset.disclosureGroup)
        details.forEach((other) => {
          if (other !== detail && other.dataset.disclosureGroup === detail.dataset.disclosureGroup && (disclosures.get(other)?.open ?? other.open)) disclose(other, false);
        });
      disclose(detail, next);
    }),
  );
})();
