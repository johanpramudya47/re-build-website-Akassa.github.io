// ============================================================
// FILE: Navbar.js
// DESKRIPSI: Fungsi dasar Navbar (DIPANGGIL OLEH SEMUA HALAMAN)
// VERSI: 1.0.0
// ============================================================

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
function setActiveNavLink(sections) {
    var sectionsArray = sections || ['home', 'services', 'about'];
    var navLinks = document.querySelectorAll('.navbar a');
    
    navLinks.forEach(function(link) {
        link.classList.remove('active');
    });
    
    var scrollPosition = window.pageYOffset + 120;
    var found = false;
    
    sectionsArray.forEach(function(id) {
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
// 5. EXPOSE FUNGSI KE GLOBAL
// ============================================================
window.smoothScrollTo = smoothScrollTo;
window.navigateAndScrollTo = navigateAndScrollTo;
window.checkHashOnLoad = checkHashOnLoad;
window.setActiveNavLink = setActiveNavLink;