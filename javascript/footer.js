// ============================================================
// FILE: footer.js
// DESKRIPSI: Semua fungsi JavaScript untuk Footer
// VERSI: 1.0.0
// ============================================================

// ============================================================
// 1. FUNGSI SMOOTH SCROLL KE SECTION (untuk footer)
// ============================================================
function smoothScrollTo(sectionId) {
    var element = document.getElementById(sectionId);
    if (element) {
        var navbarHeight = document.querySelector('.navbar').offsetHeight || 80;
        var targetPosition = element.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// ============================================================
// 2. FUNGSI NAVIGASI KE HALAMAN LAIN DENGAN SCROLL (untuk footer)
// ============================================================
function navigateAndScrollTo(pageUrl, sectionId) {
    // Cek apakah kita sudah di halaman yang dituju
    var currentPage = window.location.pathname.split('/').pop();
    var targetPage = pageUrl.split('/').pop();
    
    if (currentPage === targetPage) {
        // Jika sudah di halaman yang sama, langsung scroll
        smoothScrollTo(sectionId);
    } else {
        // Jika berbeda, pindah ke halaman dengan anchor
        window.location.href = pageUrl + '#' + sectionId;
    }
}

// ============================================================
// 3. FUNGSI HOVER SOSIAL MEDIA
// ============================================================
function hoverSocial(element, hoverSrc) {
    var img = element.querySelector('img');
    if (img && hoverSrc && hoverSrc !== '-' && hoverSrc !== '') {
        img.src = hoverSrc;
    }
}

function unhoverSocial(element, originalSrc) {
    var img = element.querySelector('img');
    if (img && originalSrc && originalSrc !== '-' && originalSrc !== '') {
        img.src = originalSrc;
    }
}

// ============================================================
// 4. INISIALISASI FOOTER
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Footer JS - Initializing...');
    console.log('✅ Footer JS - Loaded Successfully');
});