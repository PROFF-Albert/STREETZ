

(function () {
  const LOGO_URL = "https://res.cloudinary.com/ddvgdqtb0/image/upload/v1784721268/IMG_4842_lf10gw.jpg";
  const TRANSITION_MS = 1000;

  function buildOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'pt-overlay';
    overlay.innerHTML = `
      <div class="pt-panel"></div>
      <div class="pt-mark">
        <img src="${LOGO_URL}" alt="">
      </div>
    `;
    document.body.appendChild(overlay);
    return overlay;
  }

  const overlay = buildOverlay();

  // Reveal on load (runs the wipe backwards to expose the page)
  requestAnimationFrame(() => {
    overlay.classList.add('pt-revealing');
    setTimeout(() => overlay.classList.add('pt-hidden'), TRANSITION_MS);
  });

  function isInternalLink(a) {
    if (!a || !a.href) return false;
    if (a.target && a.target !== '' && a.target !== '_self') return false;
    if (a.hasAttribute('download')) return false;
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin) return false;
    if (url.hash && url.pathname === window.location.pathname) return false; // in-page anchor
    return true;
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!isInternalLink(a)) return;

    e.preventDefault();
    const dest = a.href;

    overlay.classList.remove('pt-hidden', 'pt-revealing');
    overlay.classList.add('pt-covering');

    setTimeout(() => {
      window.location.href = dest;
    }, TRANSITION_MS);
  });
})();