function showInfo(type) {
  const info = document.getElementById('info');
  if (type === 'tech') {
    info.innerHTML = <><h5>Tech Stack</h5><p>HTML, CSS, JavaScript, Bootstrap, Git, GitHub, Python, NumPy</p></>;
  } else if (type === 'cert') {
    info.innerHTML = <><h5>Certificates</h5><p>Responsive Web Design - FreeCodeCamp, Python for Beginners - Coursera</p></>;
  } else if (type === 'proj') {
    info.innerHTML = <><h5>Projects</h5><p>Portfolio Website, Expense Tracker, Blog Template, Weather App</p></>;
  }
}

// Simple form feedback (DOM Manipulation)
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('response').innerHTML = <div class="alert alert-success">Message sent successfully!</div>;
      form.reset();
    });
  }
});