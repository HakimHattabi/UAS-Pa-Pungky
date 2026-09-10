// ============================================
// AUTHENTICATION UI
// ============================================

function updateNavbar() {
    const user = getCurrentUser();
    const authNav = document.getElementById('authNav');
    const userNav = document.getElementById('userNav');
    const userName = document.getElementById('userName');
    const dashboardLink = document.getElementById('dashboardLink');
    
    if (user) {
        if (authNav) authNav.style.display = 'none';
        if (userNav) {
            userNav.style.display = 'flex';
            if (userName) userName.textContent = '👤 ' + user.name;
        }
        // Hanya admin yang bisa melihat link Dashboard
        if (dashboardLink) {
            dashboardLink.style.display = user.role === 'admin' ? 'inline-block' : 'none';
        }
    } else {
        if (authNav) authNav.style.display = 'flex';
        if (userNav) userNav.style.display = 'none';
    }
}

// ============================================
// LOGIN
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    updateNavbar();
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const errorDiv = document.getElementById('loginError');
            
            errorDiv.style.display = 'none';
            
            const user = login(email, password);
            if (user) {
                // Redirect berdasarkan role
                if (user.role === 'admin') {
                    window.location.href = 'dashboard.html';
                } else {
                    window.location.href = 'index.html';
                }
            } else {
                errorDiv.textContent = '❌ Email atau password salah!';
                errorDiv.style.display = 'block';
            }
        });
    }
    
    // ============================================
    // REGISTER
    // ============================================
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const errorDiv = document.getElementById('registerError');
            const successDiv = document.getElementById('registerSuccess');
            
            errorDiv.style.display = 'none';
            successDiv.style.display = 'none';
            
            if (!name || name.length < 2) {
                errorDiv.textContent = '❌ Nama minimal 2 karakter!';
                errorDiv.style.display = 'block';
                return;
            }
            
            if (password.length < 6) {
                errorDiv.textContent = '❌ Password minimal 6 karakter!';
                errorDiv.style.display = 'block';
                return;
            }
            
            if (password !== confirmPassword) {
                errorDiv.textContent = '❌ Password dan konfirmasi tidak cocok!';
                errorDiv.style.display = 'block';
                return;
            }
            
            if (findUserByEmail(email)) {
                errorDiv.textContent = '❌ Email sudah terdaftar!';
                errorDiv.style.display = 'block';
                return;
            }
            
            createUser({ name, email, password });
            
            successDiv.textContent = '✅ Registrasi berhasil! Silakan login.';
            successDiv.style.display = 'block';
            
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        });
    }
});

// ============================================
// LOGOUT
// ============================================
function logout() {
    if (confirm('Yakin ingin logout?')) {
        logoutUser();
        window.location.href = 'index.html';
    }
}

function logoutUser() {
    localStorage.removeItem('currentUser');
}