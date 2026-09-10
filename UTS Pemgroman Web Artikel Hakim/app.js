// ============================================
// MAIN APPLICATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    
    // Halaman yang bisa diakses semua (user & admin)
    if (path.includes('index.html') || path === '/' || path === '/index.html') {
        loadLatestArticles();
    }
    if (path.includes('articles.html')) {
        loadArticles('article');
    }
    if (path.includes('tutorial.html')) {
        loadArticles('tutorial');
    }
    if (path.includes('detail.html')) {
        loadDetail();
    }
    
    // Halaman ADMIN ONLY
    if (path.includes('dashboard.html') || 
        path.includes('create.html') || 
        path.includes('edit.html')) {
        checkAdminAccess();
    }
    
    if (path.includes('dashboard.html')) {
        loadDashboard();
    }
    if (path.includes('create.html')) {
        setupCreateForm();
    }
    if (path.includes('edit.html')) {
        loadEditForm();
        setupEditForm();
    }
    
    updateNavbar();
});

// ============================================
// CHECK ADMIN ACCESS (Redirect jika bukan admin)
// ============================================
function checkAdminAccess() {
    const user = getCurrentUser();
    if (!user || user.role !== 'admin') {
        alert('⛔ Akses ditolak! Halaman ini hanya untuk ADMIN.');
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

// ============================================
// LOAD LATEST ARTICLES
// ============================================
function loadLatestArticles() {
    const container = document.getElementById('latestArticles');
    if (!container) return;
    
    const articles = getArticles();
    const latest = articles.slice(0, 3);
    
    if (latest.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <p>Belum ada artikel</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = latest.map(article => `
        <div class="article-card">
            ${article.image ? 
                `<img src="${article.image}" alt="${article.title}">` :
                `<div class="no-image"><i class="fas fa-image"></i></div>`
            }
            <div class="article-body">
                <h3>${article.title}</h3>
                <p>${article.content.substring(0, 120)}...</p>
                <div class="article-meta">
                    <span><i class="fas fa-calendar"></i> ${new Date(article.createdAt).toLocaleDateString('id-ID')}</span>
                    <span><i class="fas fa-eye"></i> ${article.views || 0}</span>
                </div>
                <a href="detail.html?id=${article.id}" class="btn btn-primary btn-sm">
                    <i class="fas fa-book-open"></i> Baca
                </a>
            </div>
        </div>
    `).join('');
}

// ============================================
// LOAD ARTICLES / TUTORIALS (USER BIASA)
// ============================================
function loadArticles(type) {
    const container = document.getElementById('articlesList') || document.getElementById('tutorialsList');
    if (!container) return;
    
    const articles = getArticlesByType(type);
    const label = type === 'article' ? 'Artikel' : 'Tutorial';
    const icon = type === 'article' ? 'fa-newspaper' : 'fa-video';
    
    if (articles.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas ${icon}"></i>
                <p>Belum ada ${label.toLowerCase()}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = articles.map(article => `
        <div class="article-card">
            ${article.image ? 
                `<img src="${article.image}" alt="${article.title}">` :
                `<div class="no-image"><i class="fas ${icon}"></i></div>`
            }
            <div class="article-body">
                ${type === 'tutorial' ? `
                    <span class="badge badge-info"><i class="fas fa-graduation-cap"></i> Tutorial</span>
                ` : ''}
                <h3>${article.title}</h3>
                <p>${article.content.substring(0, 120)}...</p>
                ${article.category ? `<span class="badge badge-primary">${article.category}</span>` : ''}
                <div class="article-meta">
                    <span><i class="fas fa-user"></i> ${getAuthorName(article.userId)}</span>
                    <span><i class="fas fa-eye"></i> ${article.views || 0}</span>
                </div>
                <a href="detail.html?id=${article.id}" class="btn ${type === 'tutorial' ? 'btn-info' : 'btn-primary'} btn-sm">
                    ${type === 'tutorial' ? '<i class="fas fa-play"></i> Mulai' : '<i class="fas fa-book-open"></i> Baca'}
                </a>
            </div>
        </div>
    `).join('');
}

// ============================================
// LOAD DETAIL (Semua Bisa Lihat)
// ============================================
function loadDetail() {
    const container = document.getElementById('articleDetail');
    if (!container) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    
    if (!id) {
        container.innerHTML = `<div class="alert alert-danger">❌ Artikel tidak ditemukan</div>`;
        return;
    }
    
    const article = getArticleById(id);
    if (!article) {
        container.innerHTML = `<div class="alert alert-danger">❌ Artikel tidak ditemukan</div>`;
        return;
    }
    
    // Tambah views (semua yang lihat)
    incrementViews(id);
    const updatedArticle = getArticleById(id);
    const author = findUserById(article.userId);
    
    // Cek apakah user yang login adalah admin
    const currentUser = getCurrentUser();
    const isAdminUser = currentUser && currentUser.role === 'admin';
    
    container.innerHTML = `
        <div class="detail-card">
            ${updatedArticle.image ? `<img src="${updatedArticle.image}" alt="${updatedArticle.title}">` : ''}
            <div>
                <span class="badge ${updatedArticle.type === 'tutorial' ? 'badge-info' : 'badge-primary'}">
                    ${updatedArticle.type === 'tutorial' ? '🎓 Tutorial' : '📝 Artikel'}
                </span>
                <h1>${updatedArticle.title}</h1>
            </div>
            <div class="detail-meta">
                <span><i class="fas fa-user"></i> ${author ? author.name : 'Unknown'}</span>
                <span><i class="fas fa-calendar"></i> ${new Date(updatedArticle.createdAt).toLocaleDateString('id-ID')}</span>
                <span><i class="fas fa-eye"></i> ${updatedArticle.views || 0} dilihat</span>
                ${updatedArticle.category ? `<span><i class="fas fa-tag"></i> ${updatedArticle.category}</span>` : ''}
            </div>
            <div class="detail-content">
                ${updatedArticle.content.replace(/\n/g, '<br>')}
            </div>
            <div class="detail-actions">
                <a href="${updatedArticle.type === 'tutorial' ? 'tutorial.html' : 'articles.html'}" class="btn btn-secondary">
                    <i class="fas fa-arrow-left"></i> Kembali
                </a>
                ${isAdminUser ? `
                    <a href="edit.html?id=${updatedArticle.id}" class="btn btn-warning">
                        <i class="fas fa-edit"></i> Edit
                    </a>
                    <button onclick="deleteArticleFromDetail(${updatedArticle.id})" class="btn btn-danger">
                        <i class="fas fa-trash"></i> Hapus
                    </button>
                ` : ''}
            </div>
        </div>
    `;
}

// ============================================
// DASHBOARD (HANYA ADMIN - CRUD)
// ============================================
function loadDashboard() {
    if (!checkAdminAccess()) return;
    
    const statsContainer = document.getElementById('statsGrid');
    const articlesContainer = document.getElementById('dashboardArticles');
    
    if (!statsContainer || !articlesContainer) return;
    
    // Stats
    const stats = getStats();
    statsContainer.innerHTML = `
        <div class="stat-card">
            <i class="fas fa-newspaper"></i>
            <div><h3>${stats.totalArticles}</h3><p>Total Artikel</p></div>
        </div>
        <div class="stat-card">
            <i class="fas fa-video"></i>
            <div><h3>${stats.totalTutorials}</h3><p>Total Tutorial</p></div>
        </div>
        <div class="stat-card">
            <i class="fas fa-users"></i>
            <div><h3>${stats.totalUsers}</h3><p>Total User</p></div>
        </div>
        <div class="stat-card">
            <i class="fas fa-eye"></i>
            <div><h3>${stats.totalViews}</h3><p>Total Views</p></div>
        </div>
    `;
    
    // Articles table dengan CRUD buttons
    const articles = getArticles();
    if (articles.length === 0) {
        articlesContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <p>Belum ada artikel</p>
                <a href="create.html" class="btn btn-success">Tambah Artikel</a>
            </div>
        `;
        return;
    }
    
    articlesContainer.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Judul</th>
                    <th>Tipe</th>
                    <th>Kategori</th>
                    <th>Views</th>
                    <th>Dibuat</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
                ${articles.map((article, index) => `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${article.title.substring(0, 30)}${article.title.length > 30 ? '...' : ''}</td>
                        <td>
                            <span class="badge ${article.type === 'tutorial' ? 'badge-info' : 'badge-primary'}">
                                ${article.type === 'tutorial' ? 'Tutorial' : 'Artikel'}
                            </span>
                        </td>
                        <td>${article.category || '-'}</td>
                        <td>${article.views || 0}</td>
                        <td>${new Date(article.createdAt).toLocaleDateString('id-ID')}</td>
                        <td>
                            <div class="btn-group">
                                <a href="detail.html?id=${article.id}" class="btn btn-primary btn-sm" title="Lihat">
                                    <i class="fas fa-eye"></i>
                                </a>
                                <a href="edit.html?id=${article.id}" class="btn btn-warning btn-sm" title="Edit">
                                    <i class="fas fa-edit"></i>
                                </a>
                                <button onclick="deleteArticleDashboard(${article.id})" class="btn btn-danger btn-sm" title="Hapus">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// ============================================
// DELETE FUNCTIONS (HANYA ADMIN)
// ============================================
function deleteArticleDashboard(id) {
    if (!checkAdminAccess()) return;
    if (!confirm('⚠️ Yakin ingin menghapus artikel ini?')) return;
    deleteArticle(id);
    alert('✅ Artikel berhasil dihapus!');
    loadDashboard();
}

function deleteArticleFromDetail(id) {
    if (!checkAdminAccess()) return;
    if (!confirm('⚠️ Yakin ingin menghapus artikel ini?')) return;
    deleteArticle(id);
    alert('✅ Artikel berhasil dihapus!');
    window.location.href = 'dashboard.html';
}

// ============================================
// CREATE FORM (HANYA ADMIN)
// ============================================
function setupCreateForm() {
    if (!checkAdminAccess()) return;
    
    const form = document.getElementById('createForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('title').value.trim();
        const content = document.getElementById('content').value.trim();
        const type = document.getElementById('type').value;
        const category = document.getElementById('category').value.trim();
        const image = document.getElementById('image').value.trim();
        
        const errorDiv = document.getElementById('formError');
        const successDiv = document.getElementById('formSuccess');
        
        errorDiv.style.display = 'none';
        successDiv.style.display = 'none';
        
        if (!title || !content) {
            errorDiv.textContent = '❌ Judul dan konten harus diisi!';
            errorDiv.style.display = 'block';
            return;
        }
        
        const user = getCurrentUser();
        if (!user) {
            errorDiv.textContent = '❌ Anda harus login!';
            errorDiv.style.display = 'block';
            return;
        }
        
        const newArticle = {
            title,
            content,
            type,
            category: category || null,
            image: image || null,
            userId: user.id
        };
        
        createArticle(newArticle);
        
        successDiv.textContent = '✅ Artikel berhasil ditambahkan!';
        successDiv.style.display = 'block';
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    });
}

// ============================================
// EDIT FORM (HANYA ADMIN)
// ============================================
function loadEditForm() {
    if (!checkAdminAccess()) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    
    if (!id) {
        alert('❌ ID artikel tidak ditemukan!');
        window.location.href = 'dashboard.html';
        return;
    }
    
    const article = getArticleById(id);
    if (!article) {
        alert('❌ Artikel tidak ditemukan!');
        window.location.href = 'dashboard.html';
        return;
    }
    
    document.getElementById('title').value = article.title;
    document.getElementById('content').value = article.content;
    document.getElementById('type').value = article.type;
    document.getElementById('category').value = article.category || '';
    document.getElementById('image').value = article.image || '';
    
    if (article.image) {
        document.getElementById('currentImage').innerHTML = `
            <img src="${article.image}" alt="Current Image" style="max-height:150px; border-radius:8px; margin-top:10px;">
            <p><small>📷 Gambar saat ini</small></p>
        `;
    }
}

function setupEditForm() {
    if (!checkAdminAccess()) return;
    
    const form = document.getElementById('editForm');
    if (!form) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('title').value.trim();
        const content = document.getElementById('content').value.trim();
        const type = document.getElementById('type').value;
        const category = document.getElementById('category').value.trim();
        const image = document.getElementById('image').value.trim();
        
        const errorDiv = document.getElementById('formError');
        const successDiv = document.getElementById('formSuccess');
        
        errorDiv.style.display = 'none';
        successDiv.style.display = 'none';
        
        if (!title || !content) {
            errorDiv.textContent = '❌ Judul dan konten harus diisi!';
            errorDiv.style.display = 'block';
            return;
        }
        
        const updatedArticle = {
            title,
            content,
            type,
            category: category || null,
            image: image || null
        };
        
        updateArticle(id, updatedArticle);
        
        successDiv.textContent = '✅ Artikel berhasil diupdate!';
        successDiv.style.display = 'block';
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    });
}

// ============================================
// SEARCH (Semua Bisa Pakai)
// ============================================
function searchArticles() {
    const input = document.getElementById('searchInput');
    if (!input) return;
    
    const keyword = input.value.toLowerCase().trim();
    const cards = document.querySelectorAll('.article-card');
    
    cards.forEach(card => {
        const title = card.querySelector('h3')?.textContent?.toLowerCase() || '';
        const content = card.querySelector('p')?.textContent?.toLowerCase() || '';
        
        if (!keyword || title.includes(keyword) || content.includes(keyword)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ============================================
// UTILITY
// ============================================
function getAuthorName(userId) {
    const user = findUserById(userId);
    return user ? user.name : 'Unknown';
}