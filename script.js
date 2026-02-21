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
document.getElementById('contact-form').addEventListener('submit', async (e) => {
  // e.preventDefault();  ← commente ou supprime ça

  const form = e.target;
  const formData = new FormData(form);

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      alert("Message envoyé avec succès ! Merci 😊");
      form.reset();
    } else {
      alert("Erreur lors de l'envoi. Vérifie ta connexion ou réessaie.");
    }
  } catch (error) {
    alert("Problème technique : " + error.message);
  }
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
