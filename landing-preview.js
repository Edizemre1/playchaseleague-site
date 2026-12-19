const preview = document.querySelector('#opening-preview');
const toggle = document.querySelector('.preview-toggle');
const fullVideo = document.querySelector('#gameplay video');

if (preview && toggle && fullVideo) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let autoAttempted = false;

  function updateToggle() {
    toggle.textContent = preview.paused || preview.ended ? 'Play preview' : 'Pause preview';
  }

  function playPreview() {
    preview.play().catch(updateToggle);
  }

  function handleVisibility() {
    if (!visible || document.hidden) {
      preview.pause();
    } else if (!autoAttempted && !motion.matches) {
      autoAttempted = true;
      playPreview();
    }
  }

  for (const event of ['play', 'pause', 'ended', 'error']) {
    preview.addEventListener(event, updateToggle);
  }

  toggle.addEventListener('click', () => {
    autoAttempted = true;
    if (preview.paused || preview.ended) {
      playPreview();
    } else {
      preview.pause();
    }
  });

  motion.addEventListener('change', () => {
    if (motion.matches) {
      preview.pause();
    } else {
      handleVisibility();
    }
  });
  document.addEventListener('visibilitychange', handleVisibility);
  fullVideo.addEventListener('play', () => {
    autoAttempted = true;
    preview.pause();
  });

  toggle.hidden = false;
  preview.controls = false;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.6;
      handleVisibility();
    }, { threshold: 0.6 });
    observer.observe(preview);
  }
}