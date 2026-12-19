// The nav marks the section being read; code blocks get a Copy button. Nothing else runs on this page.
(() => {
  const nav = document.querySelector('.nav');
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  const sections = links.map((a) => document.getElementById(a.getAttribute('href').slice(1)));
  let marked = null, queued = false;
  const mark = () => {
    queued = false;
    // the section being read: the last one whose top has passed a third of the window
    const line = window.innerHeight / 3;
    let i = -1;
    sections.forEach((s, k) => { if (s && s.getBoundingClientRect().top <= line) i = k; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) i = sections.length - 1;
    const a = i >= 0 ? links[i] : null;
    if (a === marked) return;
    if (marked) marked.removeAttribute('aria-current');
    marked = a;
    if (!a) return;
    a.setAttribute('aria-current', 'true');
    // keep it visible in the nav's own row on narrow screens, without moving the page
    const n = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
    if (r.left < n.left) nav.scrollLeft -= n.left - r.left + 12;
    else if (r.right > n.right) nav.scrollLeft += r.right - n.right + 12;
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(mark); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  mark();

  document.querySelectorAll('.code .copy').forEach((btn) => {
    btn.setAttribute('aria-label', 'Copy the command');
    btn.addEventListener('click', async () => {
      const code = btn.closest('.code').querySelector('code');
      const text = code.innerText;
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = false;
      }
      if (!ok) {
        // no clipboard access (an old browser or a denied permission): select the text for a manual copy
        const sel = getSelection(), range = document.createRange();
        range.selectNodeContents(code);
        sel.removeAllRanges();
        sel.addRange(range);
      }
      btn.textContent = ok ? 'Copied' : 'Selected: press Ctrl+C';
      setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
    });
  });
})();
