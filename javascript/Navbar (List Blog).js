// ============================================================
// FILE: Navbar-ListBlog.js
// DESKRIPSI: Navbar untuk List Blog (List Blog.HTML)
// VERSI: 1.0.0
// ============================================================

// ============================================================
// 1. FUNGSI SHRINK NAVBAR - LIST BLOG
// ============================================================
function shrinkNavbarOnScroll() {
    var navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    // List Blog: Navbar mengecil setelah scroll 45px
    var scrollThreshold = 45;
    
    if (window.scrollY > scrollThreshold) {
        navbar.classList.add('shrink');
    } else {
        navbar.classList.remove('shrink');
    }
}

// ============================================================
// 2. INISIALISASI
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Navbar List Blog - Initializing...');
    console.log('📄 Page: List Blog');
    console.log('⚙️  Scroll Threshold: 45px');
    
    // Panggil fungsi saat halaman dimuat
    setTimeout(function() { shrinkNavbarOnScroll(); }, 300);
    setTimeout(checkHashOnLoad, 300);
    
    // Event listener scroll
    window.addEventListener('scroll', function() {
        shrinkNavbarOnScroll();
    });
    
    console.log('✅ Navbar List Blog - Loaded Successfully');
});

// ============================================================
// 3. EXPOSE FUNGSI KE GLOBAL
// ============================================================
window.shrinkNavbarOnScroll = shrinkNavbarOnScroll;