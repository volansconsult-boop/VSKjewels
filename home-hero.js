(() => {
  const hero = document.querySelector(".showcase");
  if (!hero) return;

  const slides = [...hero.querySelectorAll(".showcase__slide")];
  const controls = hero.querySelector(".showcase__controls");
  const toggle = hero.querySelector("[data-hero-toggle]");
  const position = hero.querySelector("[data-hero-position]");
  const announcement = hero.querySelector("[data-hero-announcement]");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const mouseHover = matchMedia("(hover: hover)");
  let current = 0;
  let playing = !reducedMotion.matches;
  let timer;

  function show(index, announce = false) {
    const next = (index + slides.length) % slides.length;
    const incoming = slides[next];
    slides[current].inert = true;
    slides[current].setAttribute("aria-hidden", "true");
    slides[current].classList.remove("is-active");
    incoming.inert = false;
    incoming.removeAttribute("aria-hidden");
    incoming.classList.add("is-active");
    current = next;
    position.textContent = `${current + 1} / ${slides.length}`;
    if (announce) {
      announcement.textContent = `${incoming.querySelector("h2").textContent}. Design ${position.textContent}.`;
    }
  }

  function schedule() {
    clearTimeout(timer);
    toggle.textContent = playing ? "Pause" : "Play";
    toggle.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
    const running = playing && !document.hidden && !(mouseHover.matches && hero.matches(":hover"));
    hero.classList.toggle("is-paused", !running);
    if (running) {
      timer = setTimeout(() => {
        show(current + 1);
        schedule();
      }, 6500);
    }
  }

  function step(offset) {
    playing = false;
    show(current + offset, true);
    schedule();
  }

  hero.querySelector("[data-hero-prev]").addEventListener("click", () => step(-1));
  hero.querySelector("[data-hero-next]").addEventListener("click", () => step(1));
  toggle.addEventListener("click", () => {
    playing = !playing;
    schedule();
  });
  hero.addEventListener("focusin", (event) => {
    if (event.target.closest(".showcase__slide")) {
      playing = false;
      schedule();
    }
  });
  hero.addEventListener("mouseenter", schedule);
  hero.addEventListener("mouseleave", schedule);
  document.addEventListener("visibilitychange", schedule);
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) playing = false;
    schedule();
  });

  controls.hidden = false;
  schedule();
})();
