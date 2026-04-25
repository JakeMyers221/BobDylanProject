const toggle = document.getElementById('toggle');
const oldBoxes = document.querySelectorAll('.old');
const newBoxes = document.querySelectorAll('.new');

// Toggle functionality
toggle.addEventListener('change', () => {
  if (toggle.checked) {
    oldBoxes.forEach(el => el.classList.add('hidden'));
    newBoxes.forEach(el => el.classList.remove('hidden'));
  } else {
    oldBoxes.forEach(el => el.classList.remove('hidden'));
    newBoxes.forEach(el => el.classList.add('hidden'));
  }
});

// Scroll animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

document.querySelectorAll('.box').forEach(box => {
  observer.observe(box);
});