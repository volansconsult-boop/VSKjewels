(() => {
  const video = document.querySelector(".showcase__film");
  if (!video) return;

  const toggle = document.querySelector(".showcase__toggle");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function play() {
    video.play().catch(() => {
      // Keep the poster and the manual play control if autoplay is blocked.
    });
  }

  function syncToggle() {
    toggle.textContent = video.paused ? "Play video" : "Pause video";
    toggle.classList.toggle("showcase__toggle--playing", !video.paused);
  }

  function respectMotionPreference() {
    if (!reducedMotion.matches) return;
    video.autoplay = false;
    video.pause();
  }

  respectMotionPreference();
  syncToggle();
  toggle.hidden = false;
  video.addEventListener("play", syncToggle);
  video.addEventListener("pause", syncToggle);
  video.addEventListener("error", () => { toggle.hidden = true; });
  toggle.addEventListener("click", () => {
    if (video.paused) play();
    else {
      video.autoplay = false;
      video.pause();
    }
  });
  reducedMotion.addEventListener("change", respectMotionPreference);
})();
