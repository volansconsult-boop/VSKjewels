(() => {
  const frameHost = document.querySelector(".catalog-embed");
  if (!frameHost) return;
  const frame = frameHost.querySelector("iframe");
  const desktopWidth = 1200;

  function fitCatalog(width) {
    if (width >= desktopWidth || width <= 0) {
      frame.style.removeProperty("width");
      frame.style.removeProperty("transform");
      frameHost.style.removeProperty("height");
      return;
    }

    // Gem Star lays out the catalog at desktop width. Fit that canvas into the page.
    const scale = width / desktopWidth;
    frame.style.width = `${desktopWidth}px`;
    frame.style.transform = `scale(${scale})`;
    frameHost.style.height = `${frame.offsetHeight * scale}px`;
  }

  fitCatalog(frameHost.clientWidth);
  const observer = new ResizeObserver(([entry]) => fitCatalog(entry.contentRect.width));
  observer.observe(frameHost);
})();
