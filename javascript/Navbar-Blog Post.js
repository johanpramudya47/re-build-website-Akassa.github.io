// ============================================================
// FILE: Navbar-Blog.js
// DESKRIPSI: Navbar untuk Blog Post (Semua halaman blog)
// VERSI: 1.0.0
// ============================================================

// ============================================================
// 1. FUNGSI SHRINK NAVBAR - BLOG POST
// ============================================================
function shrinkNavbarOnScroll() {
    var navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    // Blog Post: Navbar mengecil saat melewati gambar pertama (.post-image)
    var firstImage = document.querySelector('.post-image');
    var scrollThreshold = 150; // Default jika tidak ada gambar
    
    if (firstImage) {
        var rect = firstImage.getBoundingClientRect();
        var offsetTop = rect.top + window.pageYOffset;
        var navbarHeight = document.querySelector('.navbar').offsetHeight || 80;
        scrollThreshold = offsetTop - navbarHeight + 100;
        console.log('🎯 Post Image detected at:', scrollThreshold);
    }
    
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
    console.log('🚀 Navbar Blog - Initializing...');
    console.log('📄 Page: Blog Post');
    console.log('⚙️  Scroll Threshold: Auto (post-image)');
    
    // Panggil fungsi saat halaman dimuat
    setTimeout(function() { shrinkNavbarOnScroll(); }, 500);
    setTimeout(checkHashOnLoad, 300);
    
    // Event listener scroll
    window.addEventListener('scroll', function() {
        shrinkNavbarOnScroll();
    });
    
    // Update threshold saat resize
    window.addEventListener('resize', function() {
        setTimeout(function() { shrinkNavbarOnScroll(); }, 300);
    });
    
    console.log('✅ Navbar Blog - Loaded Successfully');
});

// ============================================================
// 3. EXPOSE FUNGSI KE GLOBAL
// ============================================================
window.shrinkNavbarOnScroll = shrinkNavbarOnScroll;