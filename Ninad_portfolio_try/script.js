// Set current year in footer automatically
document.getElementById('year').textContent = new Date().getFullYear();

// Handle contact form submission (basic, no backend)
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();

  if (name) {
    status.textContent = `Thanks, ${name}! Your message has been noted (demo only).`;
  } else {
    status.textContent = 'Please fill out the form correctly.';
  }

  form.reset();

  // Clear the message after a few seconds
  setTimeout(() => {
    status.textContent = '';
  }, 4000);
});

// Simple scroll effect: shrink header on scroll
window.addEventListener('scroll', function () {
  const header = document.querySelector('.header');
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
  } else {
    header.style.boxShadow = 'none';
  }
});
