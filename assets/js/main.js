// Small frontend behavior: feedback form validation and message
document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('feedbackForm');
  if (!form) return;
  const result = document.getElementById('formResult');

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name')?.toString().trim();
    const email = data.get('email')?.toString().trim();
    const rating = data.get('rating')?.toString().trim();
    const message = data.get('message')?.toString().trim();

    if (!name || !email || !rating || !message) {
      result.textContent = 'Please fill in all fields.';
      result.style.color = '#e11d48';
      return;
    }

    // Simulate successful submission (no backend)
    result.textContent = 'Thanks for your feedback, ' + name + '! (This is a demo submission.)';
    result.style.color = 'var(--accent-2)';
    form.reset();
  });
});