// ============================================================
// FILE: Navbar-Gallery.js
// DESKRIPSI: Navbar untuk Gallery Venue (Galleri venue.html)
// VERSI: 1.0.0
// ============================================================

// ============================================================
// 1. FUNGSI SHRINK NAVBAR - GALLERY VENUE
// ============================================================
function shrinkNavbarOnScroll() {
    var navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    // Gallery Venue: Navbar mengecil saat melewati .gallery-filter-bar
    var filterBar = document.querySelector('.gallery-filter-bar');
    var scrollThreshold = 450; // Default jika elemen tidak ditemukan
    
    if (filterBar) {
        var rect = filterBar.getBoundingClientRect();
        var offsetTop = rect.top + window.pageYOffset;
        var navbarHeight = document.querySelector('.navbar').offsetHeight || 80;
        scrollThreshold = offsetTop - navbarHeight + 20;
        console.log('🎯 Gallery Filter Bar detected at:', scrollThreshold);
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
    console.log('🚀 Navbar Gallery - Initializing...');
    console.log('📄 Page: Gallery Venue');
    console.log('⚙️  Scroll Threshold: Auto (gallery-filter-bar)');
    
    // Panggil fungsi saat halaman dimuat
    setTimeout(function() { shrinkNavbarOnScroll(); }, 500);
    setTimeout(function() { setActiveNavLink(['gallery']); }, 100);
    setTimeout(checkHashOnLoad, 300);
    
    // Event listener scroll
    window.addEventListener('scroll', function() {
        shrinkNavbarOnScroll();
        setActiveNavLink(['gallery']);
    });
    
    // Update threshold saat resize
    window.addEventListener('resize', function() {
        setTimeout(function() { shrinkNavbarOnScroll(); }, 300);
    });
    
    console.log('✅ Navbar Gallery - Loaded Successfully');
});

// ============================================================
// 3. EXPOSE FUNGSI KE GLOBAL
// ============================================================
window.shrinkNavbarOnScroll = shrinkNavbarOnScroll;