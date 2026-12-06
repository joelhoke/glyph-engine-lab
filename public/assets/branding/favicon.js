// Safari ignores color-scheme queries inside SVG favicons (WebKit #309949).
// Select a transparent raster explicitly, including when the system appearance changes.
(() => {
  const theme = window.matchMedia('(prefers-color-scheme: dark)');
  function updateIcon() {
    const icon = document.querySelector('link[rel="icon"]');
    if (!icon) return;
    const url = new URL(icon.href);
    url.pathname = theme.matches ? '/favicon-32x32.png' : '/favicon-light-32x32.png';
    icon.href = url.href;
  }
  updateIcon();
  theme.addEventListener('change', updateIcon);
})();
