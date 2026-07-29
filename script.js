const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const pageReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const aboutHeroVideo = document.querySelector('.about-hero-video');

if (aboutHeroVideo) {
  function syncAboutHeroVideo() {
    if (pageReducedMotion.matches || document.hidden) {
      aboutHeroVideo.pause();
    } else {
      aboutHeroVideo.play().catch(() => {});
    }
  }

  pageReducedMotion.addEventListener('change', syncAboutHeroVideo);
  document.addEventListener('visibilitychange', syncAboutHeroVideo);
  syncAboutHeroVideo();
}

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
