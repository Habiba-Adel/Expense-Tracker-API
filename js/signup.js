// js/signup.js
document.getElementById('signup-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
      const response = await fetch('http://localhost:8080/api/users/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: username, email, password })
      });
      const data = await response.json();
      if (response.ok) {
          localStorage.setItem('token', data.token);
          window.location.href = 'expenses.html';
      } else {
          alert(data.message || 'Signup failed');
      }
  } catch (error) {
      alert('Error: ' + error.message);
  }
});