window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const bg = document.querySelector('.parallax-background');
    if (bg) {
      bg.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
  });
  