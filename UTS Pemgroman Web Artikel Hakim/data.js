// ============================================
// DATABASE LENGKAP - SIAP PAKAI
// ============================================

// ---------- DATA USER ----------
const DEFAULT_USERS = [
    {
        id: 1,
        name: 'Admin Hakim',
        email: 'admin@hakim.com',
        password: 'password123',
        role: 'admin',
        createdAt: '2026-08-20T10:00:00.000Z'
    },
    {
        id: 2,
        name: 'User Biasa',
        email: 'user@hakim.com',
        password: 'password123',
        role: 'user',
        createdAt: '2026-08-20T10:30:00.000Z'
    },
    {
        id: 3,
        name: 'Rina Fitriani',
        email: 'rina@mail.com',
        password: 'password123',
        role: 'user',
        createdAt: '2026-08-20T11:00:00.000Z'
    },
    {
        id: 4,
        name: 'Budi Santoso',
        email: 'budi@mail.com',
        password: 'password123',
        role: 'user',
        createdAt: '2026-08-20T11:30:00.000Z'
    }
];

// ---------- DATA ARTIKEL ----------
const DEFAULT_ARTICLES = [
    {
        id: 1,
        title: 'Belajar JavaScript Modern untuk Pemula',
        content: `JavaScript adalah bahasa pemrograman yang sangat populer dan menjadi tulang punggung pengembangan web modern. Dalam artikel ini, kita akan belajar tentang konsep dasar JavaScript, fitur-fitur ES6+, dan bagaimana menggunakannya dalam pengembangan web sehari-hari.

📌 Apa itu JavaScript?
JavaScript adalah bahasa pemrograman tingkat tinggi yang digunakan untuk membuat halaman web menjadi interaktif. Bersama dengan HTML dan CSS, JavaScript membentuk tiga pilar utama pengembangan web.

📌 Fitur ES6+ yang Wajib Diketahui:
1. Arrow Functions - Cara ringkas menulis fungsi
2. Template Literals - String dengan embedded expressions
3. Destructuring - Ekstrak data dari array/object
4. Spread Operator - Menyebarkan elemen array
5. Promise & Async/Await - Menangani operasi asynchronous

📌 Tips Belajar JavaScript:
- Mulai dari dasar: variabel, tipe data, fungsi
- Praktek langsung dengan membuat project kecil
- Ikuti tutorial dan dokumentasi resmi
- Bergabung dengan komunitas developer

Dengan konsistensi dan latihan, Anda akan menguasai JavaScript dalam waktu singkat! 🚀`,
        category: 'Pemrograman',
        type: 'article',
        image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800',
        userId: 1,
        views: 156,
        createdAt: '2026-08-20T11:00:00.000Z'
    },
    {
        id: 2,
        title: 'Panduan Lengkap CSS Grid Layout',
        content: `CSS Grid adalah sistem layout modern yang sangat powerful untuk membuat desain web responsif. Tutorial ini akan membahas secara mendalam tentang konsep dasar hingga implementasi lanjutan CSS Grid.

🎯 Konsep Dasar CSS Grid:
1. Grid Container - Elemen yang menerapkan display: grid
2. Grid Items - Elemen anak dari grid container
3. Grid Lines - Garis pembatas antar kolom/baris
4. Grid Tracks - Ruang antara dua grid lines
5. Grid Areas - Area rectangular yang terdiri dari beberapa cell

🛠 Properti Grid yang Sering Digunakan:
- grid-template-columns: mengatur jumlah dan ukuran kolom
- grid-template-rows: mengatur jumlah dan ukuran baris
- gap: jarak antar grid items
- justify-items: mengatur posisi horizontal items
- align-items: mengatur posisi vertikal items

💡 Tips Praktis CSS Grid:
- Gunakan fr unit untuk layout responsif
- Kombinasikan dengan media queries
- Manfaatkan grid-area untuk layout kompleks
- Gunakan auto-fit dan auto-fill untuk responsif

Dengan CSS Grid, Anda bisa membuat layout website modern dengan lebih mudah dan efisien! 🎨`,
        category: 'Web Design',
        type: 'article',
        image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800',
        userId: 1,
        views: 89,
        createdAt: '2026-08-20T11:30:00.000Z'
    },
    {
        id: 3,
        title: 'Tips Jitu Belajar Programming untuk Pemula',
        content: `Memulai karir sebagai programmer memang terasa menantang, tapi dengan strategi yang tepat, Anda bisa belajar dengan efektif dan cepat. Berikut adalah tips-tips jitu dari para developer sukses!

🎯 10 Tips Belajar Programming:
1. Pilih Satu Bahasa Pemrograman - Fokus pada satu bahasa dulu
2. Kuasai Konsep Dasar - Pahami fundamental sebelum lanjut
3. Buat Project Kecil - Praktek langsung lebih efektif
4. Baca Dokumentasi - Biasakan membaca dokumentasi resmi
5. Debugging - Belajar mencari dan memperbaiki error
6. Code Review - Pelajari kode dari developer lain
7. Ikuti Komunitas - Bergabung dengan forum developer
8. Konsisten - Belajar setiap hari meski hanya 30 menit
9. Build Portfolio - Kumpulkan project yang sudah dibuat
10. Jangan Takut Gagal - Kegagalan adalah bagian dari belajar

🔥 Sumber Belajar Gratis yang Direkomendasikan:
- freeCodeCamp: Tutorial interaktif gratis
- Codecademy: Belajar dengan coding langsung
- YouTube: Channel tutorial programming
- W3Schools: Dokumentasi lengkap

Ingat, menjadi programmer handal membutuhkan waktu dan kesabaran. Yang terpenting adalah konsisten dan terus belajar! 💪`,
        category: 'Motivasi',
        type: 'tutorial',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
        userId: 2,
        views: 67,
        createdAt: '2026-08-20T12:00:00.000Z'
    },
    {
        id: 4,
        title: 'Membuat REST API dengan Node.js & Express',
        content: `Tutorial lengkap membuat REST API menggunakan Node.js dan Express framework. Cocok untuk pemula yang ingin memulai karir sebagai backend developer.

📌 Persiapan Awal:
1. Install Node.js dan npm
2. Buat folder project
3. Inisialisasi dengan npm init -y
4. Install express, nodemon, dan dependencies lain

📌 Struktur Project:
project/
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── index.js
├── package.json
└── .env

📌 Endpoint API yang Dibuat:
- GET /api/users - Mendapatkan semua user
- GET /api/users/:id - Mendapatkan user by id
- POST /api/users - Membuat user baru
- PUT /api/users/:id - Update user
- DELETE /api/users/:id - Hapus user

📌 Teknologi yang Digunakan:
- Express.js - Framework web
- MongoDB / MySQL - Database
- JWT - Authentication
- Dotenv - Environment variables

🎯 Hasil Akhir:
Anda akan memiliki REST API yang siap digunakan untuk aplikasi frontend!`,
        category: 'Backend',
        type: 'tutorial',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
        userId: 1,
        views: 210,
        createdAt: '2026-08-20T12:30:00.000Z'
    },
    {
        id: 5,
        title: 'Desain UI/UX untuk Aplikasi Web Modern',
        content: `Desain UI/UX yang baik adalah kunci kesuksesan sebuah aplikasi web. Artikel ini akan membahas prinsip-prinsip desain, proses design thinking, dan tools yang bisa digunakan.

🎨 Prinsip Desain UI/UX:
1. Consistency - Konsistensi dalam desain
2. Feedback - Berikan feedback pada user
3. Simplicity - Desain yang sederhana dan jelas
4. Accessibility - Dapat diakses semua pengguna
5. User-Centered - Fokus pada kebutuhan user

🛠 Tools Desain yang Populer:
- Figma - Desain kolaboratif
- Adobe XD - Prototyping
- Sketch - UI Design
- InVision - Prototyping interaktif

📋 Proses Design Thinking:
1. Empathize - Pahami user
2. Define - Definisikan masalah
3. Ideate - Cari solusi
4. Prototype - Buat prototipe
5. Test - Uji coba dengan user

💡 Tips Desain yang Baik:
- Gunakan whitespace dengan tepat
- Pilih warna yang konsisten
- Gunakan tipografi yang readable
- Buat navigasi yang intuitif

Dengan memahami prinsip-prinsip ini, Anda bisa membuat aplikasi yang tidak hanya indah tapi juga fungsional! ✨`,
        category: 'Desain',
        type: 'article',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
        userId: 2,
        views: 78,
        createdAt: '2026-08-20T13:00:00.000Z'
    },
    {
        id: 6,
        title: 'Cara Cepat Belajar Framework Laravel',
        content: `Laravel adalah framework PHP yang paling populer saat ini. Tutorial ini akan memandu Anda belajar Laravel dari nol hingga mahir dengan cepat.

🚀 Persiapan Awal:
1. Install PHP dan Composer
2. Install Laravel via Composer
3. Setup database (MySQL/PostgreSQL)

📌 Konsep Dasar Laravel:
- Routing - Mengatur URL aplikasi
- Controller - Logika bisnis
- Model - Interaksi dengan database
- View - Tampilan frontend
- Migration - Struktur database

🛠 Fitur Wajib Laravel:
- Eloquent ORM - Query builder yang elegan
- Blade Templating - Template engine
- Authentication - Sistem login/register
- Artisan CLI - Command line tools
- Eloquent Relationships - Relasi antar tabel

📋 Project yang Akan Dibuat:
1. Sistem Blog sederhana
2. CRUD (Create, Read, Update, Delete)
3. Authentication
4. Dashboard admin

Dengan mengikuti tutorial ini, Anda akan siap membuat aplikasi web dengan Laravel! 🎯`,
        category: 'Framework',
        type: 'tutorial',
        image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800',
        userId: 1,
        views: 95,
        createdAt: '2026-08-20T14:00:00.000Z'
    },
    {
        id: 7,
        title: 'Database Management untuk Developer Pemula',
        content: `Database adalah komponen penting dalam pengembangan aplikasi. Artikel ini akan membahas dasar-dasar database, SQL, dan best practices untuk mengelola data.

📊 Jenis-jenis Database:
1. Relational (SQL) - MySQL, PostgreSQL, SQLite
2. NoSQL - MongoDB, Firebase, Redis
3. Cloud Database - AWS RDS, Google Cloud SQL

📝 Dasar SQL yang Wajib Diketahui:
SELECT data: SELECT * FROM users WHERE id = 1;
INSERT data: INSERT INTO users (name, email) VALUES ('John', 'john@mail.com');
UPDATE data: UPDATE users SET name = 'John Doe' WHERE id = 1;
DELETE data: DELETE FROM users WHERE id = 1;

🔑 Best Practices:
- Gunakan index untuk performa
- Normalisasi database
- Backup data secara rutin
- Gunakan prepared statement (security)
- Implementasikan transaction

💡 Tips Memilih Database:
- Aplikasi kecil: SQLite
- Aplikasi enterprise: PostgreSQL
- Aplikasi real-time: MongoDB
- Aplikasi dengan data besar: MySQL

Dengan pemahaman yang baik tentang database, Anda bisa membangun aplikasi yang scalable dan reliable! 🗄️`,
        category: 'Database',
        type: 'article',
        image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800',
        userId: 2,
        views: 43,
        createdAt: '2026-08-20T14:30:00.000Z'
    },
    {
        id: 8,
        title: 'Belajar Git dan GitHub untuk Pemula',
        content: `Git adalah version control system yang wajib dikuasai oleh setiap developer. Tutorial ini akan mengajarkan Anda menggunakan Git dan GitHub dari dasar.

📌 Konsep Dasar Git:
1. Repository - Tempat menyimpan project
2. Commit - Snapshot perubahan
3. Branch - Cabang pengembangan
4. Merge - Menggabungkan branch
5. Push - Upload ke remote
6. Pull - Download dari remote

🛠 Perintah Git yang Sering Digunakan:
git init - Inisialisasi repository
git status - Cek status
git add . - Tambah file ke staging
git commit -m "Pesan commit" - Commit perubahan
git push origin main - Push ke remote
git pull origin main - Pull dari remote

🎯 Workflow dengan GitHub:
1. Fork repository
2. Clone ke lokal
3. Buat branch baru
4. Lakukan perubahan
5. Commit dan push
6. Buat Pull Request

💡 Tips Menggunakan Git:
- Commit dengan pesan yang jelas
- Buat branch untuk setiap fitur
- Pull sebelum push untuk menghindari conflict
- Gunakan .gitignore untuk file yang tidak perlu

Dengan menguasai Git, kolaborasi tim akan menjadi lebih mudah! 🌟`,
        category: 'Version Control',
        type: 'tutorial',
        image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800',
        userId: 1,
        views: 134,
        createdAt: '2026-08-20T15:00:00.000Z'
    }
];

// ============================================
// INISIALISASI DATABASE
// ============================================

function initDatabase() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify(DEFAULT_USERS));
        console.log('✅ Users database initialized');
    }
    if (!localStorage.getItem('articles')) {
        localStorage.setItem('articles', JSON.stringify(DEFAULT_ARTICLES));
        console.log('✅ Articles database initialized');
    }
    console.log('📦 Database ready!');
}

// ============================================
// FUNGSI USERS
// ============================================

function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function findUserByEmail(email) {
    const users = getUsers();
    return users.find(u => u.email === email);
}

function findUserById(id) {
    const users = getUsers();
    return users.find(u => u.id === id);
}

function createUser(userData) {
    const users = getUsers();
    const newUser = {
        id: Date.now(),
        ...userData,
        role: 'user',
        createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveUsers(users);
    return newUser;
}

// ============================================
// FUNGSI ARTICLES
// ============================================

function getArticles() {
    return JSON.parse(localStorage.getItem('articles')) || [];
}

function saveArticles(articles) {
    localStorage.setItem('articles', JSON.stringify(articles));
}

function getArticleById(id) {
    const articles = getArticles();
    return articles.find(a => a.id === parseInt(id));
}

function getArticlesByType(type) {
    const articles = getArticles();
    return articles.filter(a => a.type === type);
}

// ============================================
// CRUD - ADMIN ONLY!
// ============================================

function createArticle(articleData) {
    const articles = getArticles();
    const newArticle = {
        id: Date.now(),
        ...articleData,
        views: 0,
        createdAt: new Date().toISOString()
    };
    articles.unshift(newArticle);
    saveArticles(articles);
    return newArticle;
}

function updateArticle(id, articleData) {
    const articles = getArticles();
    const index = articles.findIndex(a => a.id === parseInt(id));
    if (index !== -1) {
        articles[index] = {
            ...articles[index],
            ...articleData,
            updatedAt: new Date().toISOString()
        };
        saveArticles(articles);
        return articles[index];
    }
    return null;
}

function deleteArticle(id) {
    let articles = getArticles();
    articles = articles.filter(a => a.id !== parseInt(id));
    saveArticles(articles);
    return true;
}

function incrementViews(id) {
    const articles = getArticles();
    const index = articles.findIndex(a => a.id === parseInt(id));
    if (index !== -1) {
        articles[index].views = (articles[index].views || 0) + 1;
        saveArticles(articles);
        return articles[index];
    }
    return null;
}

function getStats() {
    const articles = getArticles();
    const users = getUsers();
    return {
        totalArticles: articles.length,
        totalTutorials: articles.filter(a => a.type === 'tutorial').length,
        totalUsers: users.length,
        totalViews: articles.reduce((sum, a) => sum + (a.views || 0), 0)
    };
}

// ============================================
// AUTHENTIKASI
// ============================================

function login(email, password) {
    const user = findUserByEmail(email);
    if (user && user.password === password) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        return user;
    }
    return null;
}

function logout() {
    localStorage.removeItem('currentUser');
}

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function isAdmin() {
    const user = getCurrentUser();
    return user && user.role === 'admin';
}

function isLoggedIn() {
    return getCurrentUser() !== null;
}

// ============================================
// INIT
// ============================================
initDatabase();

console.log('🎯 Tugas UTS - Hakim Hattabi (2322105056)');
console.log('📚 Database siap digunakan!');
console.log('👤 Admin: admin@hakim.com / password123');
console.log('👤 User: user@hakim.com / password123');