// ============================================================
// 1. FUNGSI SMOOTH SCROLL NAVBAR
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
// 2. FUNGSI NAVIGASI KE HALAMAN LAIN DENGAN SCROLL
// ============================================================
function navigateAndScrollTo(pageUrl, sectionId) {
    var currentPage = window.location.pathname.split('/').pop();
    var targetPage = pageUrl.split('/').pop();
    
    if (currentPage === targetPage) {
        smoothScrollTo(sectionId);
    } else {
        window.location.href = pageUrl + '#' + sectionId;
    }
}

// ============================================================
// 3. FUNGSI CEK ANCHOR SAAT HALAMAN DIMUAT
// ============================================================
function checkHashOnLoad() {
    var hash = window.location.hash;
    if (hash) {
        var sectionId = hash.substring(1);
        setTimeout(function() {
            smoothScrollTo(sectionId);
        }, 500);
    }
}

// ============================================================
// 4. FUNGSI SET ACTIVE NAV LINK
// ============================================================
function setActiveNavLink() {
    var sections = ['home', 'services', 'about'];
    var navLinks = document.querySelectorAll('.navbar a');
    
    navLinks.forEach(function(link) {
        link.classList.remove('active');
    });
    
    var scrollPosition = window.pageYOffset + 120;
    var found = false;
    
    sections.forEach(function(id) {
        var section = document.getElementById(id);
        if (section && !found) {
            var offsetTop = section.offsetTop - 100;
            var offsetBottom = offsetTop + section.offsetHeight;
            if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
                navLinks.forEach(function(link) {
                    var href = link.getAttribute('href');
                    if (href && href.includes(id)) {
                        link.classList.add('active');
                        found = true;
                    }
                });
            }
        }
    });
    
    if (!found && navLinks.length > 0) {
        navLinks[0].classList.add('active');
    }
}

// ============================================================
// 5. FUNGSI SHRINK NAVBAR SAAT DISCROLL ⭐ BARU
// ============================================================
function shrinkNavbarOnScroll() {
    var navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    var scrollThreshold = 0.1; // Scroll <sesuai angka (satuan pixel(px) yang sudah ditetapkan> baru mengecil
    
    if (window.scrollY > scrollThreshold) {
        navbar.classList.add('shrink');
    } else {
        navbar.classList.remove('shrink');
    }
}

// ============================================================
// 6. INISIALISASI NAVBAR (GABUNGAN SEMUA FUNGSI) ⭐ FINAL
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Navbar JS - Initializing...');
    
    // 🔥 Panggil semua fungsi saat halaman dimuat
    shrinkNavbarOnScroll();
    setTimeout(setActiveNavLink, 100);
    setTimeout(checkHashOnLoad, 300);
    
    // 🔥 Gabungkan semua fungsi dalam 1 event listener (lebih efisien)
    window.addEventListener('scroll', function() {
        shrinkNavbarOnScroll();
        setActiveNavLink();
    });
    
    console.log('✅ Navbar JS - Loaded Successfully');
});