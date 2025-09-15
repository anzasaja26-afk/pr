document.addEventListener("DOMContentLoaded", () => {
    const adminLoginForm = document.getElementById("adminLoginForm");

    if (!adminLoginForm) return;
    adminLoginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const adminId = document.getElementById("adminId").value;
        const adminPassword = document.getElementById("adminPassword").value;

        // Legacy fallback: if identity "0" and password "0", accept without server
        if (adminId === "0" && adminPassword === "0") {
            const loggedInAdmin = { id: 0, identity: "0", name: "Default Admin", role: "admin" };
            sessionStorage.setItem('loggedInAdmin', JSON.stringify(loggedInAdmin));
            alert("تم تسجيل الدخول (وضع افتراضي).");
            window.location.href = "admin-panel.html";
            return;
        }

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {'Content-Type':'application/json'},
                body: JSON.stringify({identity: adminId, password: adminPassword})
            });
            const data = await res.json();
            if (!res.ok) {
                alert(data.error || 'فشل تسجيل الدخول');
                return;
            }
            sessionStorage.setItem('loggedInAdmin', JSON.stringify(data));
            alert('تم تسجيل الدخول بنجاح!');
            window.location.href = 'admin-panel.html';
        } catch (err) {
            console.error(err);
            alert('حدث خطأ في الاتصال بالخادم.');
        }
    });
});
