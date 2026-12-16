// Plays each silent clip while it's on screen. With reduced motion on, clips wait for the play button.
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const watch = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) isIntersecting ? target.play().catch(() => {}) : target.pause();
  }, { threshold: .5 });
  document.querySelectorAll('video').forEach(v => watch.observe(v));
}
