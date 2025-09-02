// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Download resume as text file
document.getElementById('downloadResume').addEventListener('click', function(){
  const resumeText = `JANAVANTH R
Email: janavanthrt12@gmail.com
Phone: +91 90426 43396

Profile:
Student and aspiring web developer with a focus on HTML, CSS and JavaScript.

Skills:
- HTML
- CSS
- JavaScript
- Responsive Design
`;
  const blob = new Blob([resumeText], {type: 'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'Janavanth_Resume.txt';
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
});

// Contact form submit → opens mail client
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const subject = encodeURIComponent('Portfolio contact from ' + name);
  const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
  window.location.href = `mailto:janavanthrt12@gmail.com?subject=${subject}&body=${body}`;
});

// Clear form
document.getElementById('clearForm').addEventListener('click', function(){
  document.getElementById('name').value='';
  document.getElementById('email').value='';
  document.getElementById('message').value='';
});
