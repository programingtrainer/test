document.addEventListener('DOMContentLoaded', () => {
    const loginSection = document.getElementById('loginSection');
    const registerSection = document.getElementById('registerSection');
    const dashboardSection = document.getElementById('dashboardSection');
    
    const showRegisterLink = document.getElementById('showRegister');
    const showLoginLink = document.getElementById('showLogin');
    
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');
    const userNameDisplay = document.getElementById('userNameDisplay');

    // التحقق من وجود مستخدم مسجل مسبقاً في الـ LocalStorage
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        showDashboard(currentUser);
    }

    // التنقل بين النماذج
    showRegisterLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginSection.classList.add('hidden');
        registerSection.classList.remove('hidden');
    });

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        registerSection.classList.add('hidden');
        loginSection.classList.remove('hidden');
    });

    // إنشاء حساب جديد
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value.trim();

        if (!name || !email || !password) {
            alert('الرجاء ملء جميع الحقول!');
            return;
        }

        // حفظ بيانات المستخدم
        const userData = { name, email, password };
        localStorage.setItem(email, JSON.stringify(userData));
        localStorage.setItem('currentUser', name);

        alert('تم إنشاء الحساب بنجاح!');
        registerForm.reset();
        showDashboard(name);
    });

    // تسجيل الدخول
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value.trim();

        const savedUserJSON = localStorage.getItem(email);
        if (!savedUserJSON) {
            alert('البريد الإلكتروني غير مسجل!');
            return;
        }

        const savedUser = JSON.parse(savedUserJSON);
        if (savedUser.password !== password) {
            alert('كلمة المرور غير صحيحة!');
            return;
        }

        localStorage.setItem('currentUser', savedUser.name);
        alert('تم تسجيل الدخول بنجاح!');
        loginForm.reset();
        showDashboard(savedUser.name);
    });

    // تسجيل الخروج
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        dashboardSection.classList.add('hidden');
        loginSection.classList.remove('hidden');
    });

    function showDashboard(name) {
        loginSection.classList.add('hidden');
        registerSection.classList.add('hidden');
        dashboardSection.classList.remove('hidden');
        userNameDisplay.textContent = name;
    }
});
