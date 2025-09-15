document.addEventListener("DOMContentLoaded", () => {
    const editForm = document.getElementById('editForm');
    const fullNameInput = document.getElementById('fullName');
    const idNumberInput = document.getElementById('idNumber');
    const maritalStatusInput = document.getElementById('maritalStatus');
    const familyMembersInput = document.getElementById('familyMembers');

    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));

    if (loggedInUser) {
        fullNameInput.value = loggedInUser.fullName;
        idNumberInput.value = loggedInUser.idNumber;
        maritalStatusInput.value = loggedInUser.maritalStatus || 'أعزب';
        familyMembersInput.value = loggedInUser.familyMembers || '0';
    } else {
        window.location.href = 'login.html';
    }

    editForm.addEventListener('submit', (event) => {
        event.preventDefault();

        loggedInUser.fullName = fullNameInput.value;
        loggedInUser.maritalStatus = maritalStatusInput.value;
        loggedInUser.familyMembers = familyMembersInput.value;

        let users = JSON.parse(localStorage.getItem('beneficiaries')) || [];

        const userIndex = users.findIndex(user => user.idNumber === loggedInUser.idNumber);
        if (userIndex !== -1) {
            users[userIndex] = loggedInUser;
            localStorage.setItem('beneficiaries', JSON.stringify(users));
            sessionStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
            
            alert('تم حفظ التعديلات بنجاح!');
            window.location.href = 'user-del.html';
        } else {
            alert('حدث خطأ في تحديث البيانات.');
        }
    });
});