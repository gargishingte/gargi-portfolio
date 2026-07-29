const pageReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const heroVideo = document.querySelector('.work-hero-video');

if (heroVideo) {
  function syncHeroVideo() {
    if (pageReducedMotion.matches || document.hidden) {
      heroVideo.pause();
    } else {
      heroVideo.play().catch(() => {});
    }
  }

  pageReducedMotion.addEventListener('change', syncHeroVideo);
  document.addEventListener('visibilitychange', syncHeroVideo);
  syncHeroVideo();
}

const feature = document.querySelector('.work-feature');

if (feature) {
  const slides = Array.from(feature.querySelectorAll('.work-feature-slide'));
  const controls = Array.from(feature.querySelectorAll('.work-feature-controls button'));
  const reducedMotion = pageReducedMotion;
  let activeIndex = 0;
  let rotation;

  function showSlide(nextIndex) {
    activeIndex = nextIndex;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      slide.classList.toggle('active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.tabIndex = active ? 0 : -1;
    });
    controls.forEach((control, controlIndex) => {
      const active = controlIndex === activeIndex;
      control.classList.toggle('active', active);
      control.setAttribute('aria-pressed', String(active));
    });
  }

  function stopRotation() {
    window.clearInterval(rotation);
  }

  function startRotation() {
    stopRotation();
    if (!reducedMotion.matches && !document.hidden) {
      rotation = window.setInterval(() => showSlide((activeIndex + 1) % slides.length), 1500);
    }
  }

  controls.forEach((control, controlIndex) => {
    control.addEventListener('click', () => {
      showSlide(controlIndex);
      startRotation();
    });
  });

  feature.addEventListener('mouseenter', stopRotation);
  feature.addEventListener('mouseleave', startRotation);
  feature.addEventListener('focusin', stopRotation);
  feature.addEventListener('focusout', (event) => {
    if (!feature.contains(event.relatedTarget)) startRotation();
  });
  reducedMotion.addEventListener('change', startRotation);
  document.addEventListener('visibilitychange', startRotation);

  showSlide(0);
  startRotation();
}
