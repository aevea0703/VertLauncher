window.addEventListener('load', () => {
  const loaderElements = [
    document.getElementById('l-image'),
    document.getElementById('l-title'),
    document.querySelector('.loader-container')
  ];

  loaderElements.forEach(el => {
    if (!el) return;
    el.classList.add('fade-out');
    el.addEventListener('transitionend', () => el.remove(), { once: true });
  });
});

window.addEventListener('load', () => {
  const loaderElements = [
    document.getElementById('l-image'),
    document.getElementById('l-title'),
    document.querySelector('.loader-container')
  ];

  loaderElements.forEach(el => {
    if (!el) return;
    el.classList.add('fade-out');
    el.addEventListener('transitionend', () => el.remove(), { once: true });
  });
});
