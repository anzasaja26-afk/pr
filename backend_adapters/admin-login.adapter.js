/*
Replace your frontend's admin-login.js with this file (or include it after existing script).
This adapter sends the login to /api/auth/login and stores the returned user in sessionStorage.
*/
document.addEventListener("DOMContentLoaded", () => {
    const adminLoginForm = document.getElementById("adminLoginForm");
    if (!adminLoginForm) return;
    adminLoginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const adminId = document.getElementById("adminId").value;
        const adminPassword = document.getElementById("adminPassword").value;
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {'Content-Type':'application/json'},
                body: JSON.stringify({identity: adminId, password: adminPassword})
            });
            const data = await res.json();
            if(!res.ok){ alert(data.error || 'Login failed'); return; }
            sessionStorage.setItem('loggedInAdmin', JSON.stringify(data));
            alert('تم تسجيل الدخول بنجاح!');
            window.location.href = 'admin-panel.html';
        } catch (err){ alert('حدث خطأ'); console.error(err); }
    });
});
