document.addEventListener("DOMContentLoaded", () => {
    const notificationForm = document.getElementById('notificationForm');
    
    notificationForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const messageText = document.getElementById('messageText').value;
        const beneficiaryId = document.getElementById('beneficiaryId').value.trim();

        // إنشاء كائن الإشعار الجديد
        const newNotification = {
            id: Date.now(),
            message: messageText,
            beneficiaryId: beneficiaryId === '' ? 'all' : beneficiaryId,
            timestamp: new Date().toISOString(),
            isRead: false
        };

        // جلب الإشعارات الموجودة من localStorage
        let notifications = JSON.parse(localStorage.getItem('notifications')) || [];
        
        // إضافة الإشعار الجديد
        notifications.push(newNotification);

        // حفظ القائمة المحدثة مرة أخرى في localStorage
        localStorage.setItem('notifications', JSON.stringify(notifications));

        alert('تم إرسال الإشعار بنجاح!');
        notificationForm.reset(); // إعادة تعيين النموذج
    });
});

