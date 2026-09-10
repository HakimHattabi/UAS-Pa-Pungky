const API_URL = '/api';
let currentPage = 'dashboard';

document.addEventListener('DOMContentLoaded', function() {
    // Check auth
    if (!checkAuth()) return;

    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 800);

    setupNavigation();
    updateDateTime();
    setInterval(updateDateTime, 1000);
    updateUserInfo();

    loadDashboard();
    loadProducts();
    loadTransactions();
    loadSales();

    const today = new Date().toISOString().split('T')[0];
    document.getElementById('report-date-daily').value = today;
    document.getElementById('top-products-end').value = today;
    
    const lastMonth = new Date();
    lastMonth.setDate(lastMonth.getDate() - 30);
    document.getElementById('top-products-start').value = lastMonth.toISOString().split('T')[0];

    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-overlay')) {
            closeModal();
        }
    });
});

// ... (rest of app.js functions same as before, with auth headers)