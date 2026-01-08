// js/login.js
document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('username').value; 
  const password = document.getElementById('password').value;

  try {
      const response = await fetch('http://localhost:8080/api/users/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (response.ok) {
          localStorage.setItem('token', data.token);
          window.location.href = 'expenses.html';
      } else {
          alert(data.message || 'Login failed');
      }
  } catch (error) {
      alert('Error: ' + error.message);
  }
});