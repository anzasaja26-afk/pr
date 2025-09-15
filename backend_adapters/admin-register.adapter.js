/*
Adapter for admin-register: posts to /api/auth/register
*/
document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('adminRegisterForm');
  if(!form) return;
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const identity = document.getElementById('identity').value;
    const password = document.getElementById('password').value;
    const name = document.getElementById('name') ? document.getElementById('name').value : null;
    try{
      const res = await fetch('/api/auth/register', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({identity,password,name})});
      const data = await res.json();
      if(!res.ok){ alert(data.error || 'Registration failed'); return; }
      alert('تم التسجيل بنجاح! يمكنك الآن تسجيل الدخول.');
      window.location.href = 'admin-login.html';
    }catch(err){ alert('حدث خطأ'); console.error(err); }
  });
});
