// Mode sombre / clair
const toggle = document.getElementById('theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'light') {
  body.classList.add('light');
  toggle.innerHTML = '<i class="fas fa-sun"></i>';
}

toggle.addEventListener('click', () => {
  body.classList.toggle('light');
  if (body.classList.contains('light')) {
    localStorage.setItem('theme', 'light');
    toggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    localStorage.setItem('theme', 'dark');
    toggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
});

// Formulaire (simulation – remplace par Formspree/Netlify/etc plus tard)
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert("Merci ! Je te réponds dès que possible 🚀");
  e.target.reset();
});

// Scroll smooth
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
