document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (!email || !password) {
        alert('الرجاء إدخال البريد الإلكتروني وكلمة المرور');
        return;
    }
    
    // محاكاة عملية تسجيل الدخول بنجاح
    console.log('Login attempted with:', email);
    alert('تم تسجيل الدخول بنجاح!');
});