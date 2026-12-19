// The nav marks the section in view; code blocks get a Copy button. Nothing else runs on this page.
(() => {
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const sections = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const seen = new Map();
    const pick = () => {
      let best = null;
      for (const s of sections) {
        const r = seen.get(s);
        if (r && r.isIntersecting && (!best || r.boundingClientRect.top < seen.get(best).boundingClientRect.top)) best = s;
      }
      links.forEach((a) => a.removeAttribute('aria-current'));
      const a = best && byId.get(best.id);
      if (a) {
        a.setAttribute('aria-current', 'true');
        // keep the marked link visible in the nav's own row (narrow screens), without touching the page's scroll
        const nav = a.parentElement, n = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
        if (r.left < n.left) nav.scrollLeft -= n.left - r.left + 12;
        else if (r.right > n.right) nav.scrollLeft += r.right - n.right + 12;
      }
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e));
      pick();
    }, { rootMargin: '-30% 0px -55% 0px' });
    sections.forEach((s) => io.observe(s));
  }

  document.querySelectorAll('.code .copy').forEach((btn) => {
    btn.setAttribute('aria-label', 'Copy the command');
    btn.addEventListener('click', async () => {
      const text = btn.parentElement.querySelector('code').innerText;
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        const t = document.createElement('textarea');
        t.value = text;
        t.setAttribute('readonly', '');
        t.style.position = 'fixed';
        t.style.opacity = '0';
        document.body.appendChild(t);
        t.select();
        try { ok = document.execCommand('copy'); } catch { ok = false; }
        t.remove();
      }
      btn.textContent = ok ? 'Copied' : 'Select and copy';
      setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
    });
  });
})();
