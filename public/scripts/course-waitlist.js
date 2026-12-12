(() => {
  const course = document.querySelector('.course');
  const waitlist = document.getElementById('waitlist');
  const dock = document.querySelector('.course-dock');
  if (!course || !waitlist || !dock || !('IntersectionObserver' in window)) return;

  course.classList.add('course--scroll');

  // Measure against the visible content area, which excludes the button.
  const observer = new IntersectionObserver(([entry]) => {
    if (entry?.rootBounds) {
      dock.hidden = entry.boundingClientRect.top < entry.rootBounds.bottom || entry.isIntersecting;
    }
  }, { root: course });

  observer.observe(waitlist);
})();
