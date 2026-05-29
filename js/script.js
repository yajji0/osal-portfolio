// CONTACT FORM

document.getElementById('contactForm')
.addEventListener('submit', async function(e) {

  e.preventDefault();

  const btn = document.getElementById('submitBtn');
  const status = document.getElementById('form-status');

  btn.disabled = true;
  btn.textContent = 'Sending...';
  status.textContent = '';
  status.className = '';

  const formData = new FormData(this);

  try {

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
      })
    });

    const data = await res.json();

    if (res.ok && data.success) {
      status.textContent = 'Message sent successfully!';
      status.className = 'success';
      this.reset();
    } else {
      // Show the actual error from the server
      status.textContent = data.error || 'Could not send message.';
      status.className = 'error';
    }

  } catch (err) {
    console.error('Fetch error:', err);
    status.textContent = 'Could not reach the server. Is it running?';
    status.className = 'error';
  }

  btn.disabled = false;
  btn.textContent = 'Send Message';

});


// ACTIVE NAV

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {

  let current = '';

  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.id;
    }
  });

  navLinks.forEach(a => {
    a.style.color =
      a.getAttribute('href') === '#' + current
        ? 'var(--text)'
        : '';
  });

});