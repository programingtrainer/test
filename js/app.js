document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('تم التسجيل بنجاح!');
      window.location.href = 'welcome.html';
    });
  }

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('تم تسجيل الدخول بنجاح!');
      window.location.href = 'welcome.html';
    });
  }
});