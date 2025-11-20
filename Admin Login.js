function loginUser(e) {
  e.preventDefault();

  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value.trim();
  const message = document.getElementById('login-message');

  // Simulated admin credentials (for demo only)
  const allowedUsers = [
    { email: 'kumarps444@gmail.com', username: 'kumar ps 444' }
  ];

  const isValid = allowedUsers.some(user =>
    email === user.email || email === user.username.toLowerCase()
  );

  if (isValid) {
    message.textContent = 'Login successful! Redirecting to Order History...';
    message.style.color = '#007bff';
    setTimeout(() => {
      window.location.href = 'order-history.html?user=kumarps444';
    }, 1200);
  } else {
    message.textContent = 'Invalid credentials! (Try: kumarps444@gmail.com)';
    message.style.color = 'red';
  }
}