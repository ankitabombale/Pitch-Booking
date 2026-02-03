function openLogoutModal() {
    $('#logoutModal').modal({
        backdrop: 'static',
        keyboard: false
    });
}

function confirmLogout() {
    localStorage.clear();
    window.location.href = "login.html";
}