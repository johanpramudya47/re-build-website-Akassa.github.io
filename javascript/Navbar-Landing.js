// ============================================================
// FILE: Navbar-Landing.js
// DESKRIPSI: Navbar untuk Landing Page (Akassa (Landing Page).HTML)
// VERSI: 1.0.0
// ============================================================

// ============================================================
// 1. FUNGSI SHRINK NAVBAR - LANDING PAGE
// ============================================================
function shrinkNavbarOnScroll() {
    var navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    // Landing Page: Navbar mengecil setelah scroll 610px
    var scrollThreshold = 610;
    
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
    console.log('🚀 Navbar Landing - Initializing...');
    console.log('📄 Page: Landing Page');
    console.log('⚙️  Scroll Threshold: 610px');
    
    // Panggil fungsi saat halaman dimuat
    setTimeout(function() { shrinkNavbarOnScroll(); }, 300);
    setTimeout(function() { setActiveNavLink(['home', 'services', 'about']); }, 100);
    setTimeout(checkHashOnLoad, 300);
    
    // Event listener scroll
    window.addEventListener('scroll', function() {
        shrinkNavbarOnScroll();
        setActiveNavLink(['home', 'services', 'about']);
    });
    
    console.log('✅ Navbar Landing - Loaded Successfully');
});

// ============================================================
// 3. EXPOSE FUNGSI KE GLOBAL
// ============================================================
window.shrinkNavbarOnScroll = shrinkNavbarOnScroll;