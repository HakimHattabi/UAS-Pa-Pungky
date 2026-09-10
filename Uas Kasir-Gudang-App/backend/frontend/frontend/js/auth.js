// Check authentication
function checkAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/';
        return false;
    }
    return true;
}

// Get token
function getToken() {
    return localStorage.getItem('token');
}

// Get user
function getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
}

// Logout
function logout() {
    if (confirm('Apakah Anda yakin ingin logout?')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/';
    }
}

// Update user info in sidebar
function updateUserInfo() {
    const user = getUser();
    if (user) {
        document.getElementById('user-name').textContent = user.name;
        document.getElementById('user-role').textContent = user.role === 'admin' ? '👑 Admin' : '👤 Kasir';
        document.getElementById('user-name-top').textContent = user.name;
    }
}

// Check auth on page load
document.addEventListener('DOMContentLoaded', function() {
    if (!checkAuth()) return;
    updateUserInfo();
});