document.addEventListener('DOMContentLoaded', () => {
  const likeButtons = document.querySelectorAll('.btn-like');
  const passButtons = document.querySelectorAll('.btn-pass');

  likeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.add('pulse-like');
      setTimeout(() => btn.classList.remove('pulse-like'), 250);
    });
  });

  passButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.add('shake-pass');
      setTimeout(() => btn.classList.remove('shake-pass'), 250);
    });
  });
});
