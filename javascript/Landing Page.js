// ============================================================
// FILE: Landing Page.js
// DESKRIPSI: Semua fungsi JavaScript utama untuk website Akassa
// VERSI: 1.0.2 - Menggunakan Lightbox yang Sama dengan Gallery Page
// ============================================================

// ============================================================
// 1. FUNGSI TOGGLE DETAIL UNTUK PELAYANAN KAMI
// ============================================================
function toggleDetail(id) {
    var detail = document.getElementById(id);
    var btn = detail.parentElement.querySelector('.lihat-lebih-btn');
    
    if (detail.style.display === 'none' || detail.style.display === '') {
        detail.style.display = 'block';
        btn.textContent = 'Sembunyikan ▲';
    } else {
        detail.style.display = 'none';
        btn.textContent = 'Lihat Selengkapnya ▼';
    }
}

// ============================================================
// 2. FUNGSI TOGGLE JAWABAN A(S)KASSA (KLIK)
// ============================================================
function toggleJawaban(element) {
    var isActive = element.classList.contains('active');
    var allItems = document.querySelectorAll('.askassa-item');
    
    allItems.forEach(function(item) {
        item.classList.remove('active');
    });
    
    if (!isActive) {
        element.classList.add('active');
    }
}

// ============================================================
// 3. FUNGSI MENGATUR TINGGI CONTAINER A(S)KASSA
// ============================================================
function adjustContainerHeight() {
    var container = document.querySelector('.askassa-container');
    var content = document.querySelector('.askassa-content');
    
    if (container && content) {
        container.style.height = 'auto';
        var newHeight = content.scrollHeight + 80;
        container.style.height = newHeight + 'px';
    }
}

// ============================================================
// 4. FUNGSI PARALLAX UNTUK A(S)KASSA
// ============================================================
function initParallax() {
    var askassaSection = document.querySelector('.askassa');
    var askassaBg = document.querySelector('.askassa-bg');
    
    if (!askassaSection || !askassaBg) return;
    
    function updateParallax() {
        var rect = askassaSection.getBoundingClientRect();
        var windowHeight = window.innerHeight;
        
        var scrollPercent = 1 - (rect.top + rect.height / 2) / (windowHeight + rect.height / 2);
        var translateY = scrollPercent * 80 - 40;
        
        askassaBg.style.transform = 'translateY(' + translateY + 'px)';
    }
    
    window.addEventListener('scroll', updateParallax);
    window.addEventListener('resize', updateParallax);
    updateParallax();
}

// ============================================================
// 5. CAROUSEL / BANNER MUTER
// ============================================================
var currentSlide = 0;
var track = document.querySelector('.carousel-track');
var slides = document.querySelectorAll('.banner-muter-gambar');
var totalSlides = slides.length;

function goToSlide(index) {
    if (slides.length === 0) return;
    
    var slideWidth = slides[0].offsetWidth;
    currentSlide = index;
    track.style.transition = 'transform 0.5s ease';
    track.style.transform = 'translateX(-' + (index * slideWidth) + 'px)';
    
    var dots = document.querySelectorAll('.dot');
    dots.forEach(function(dot, i) {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function nextSlide() {
    if (slides.length === 0) return;
    var total = totalSlides / 2;
    if (currentSlide < total - 1) {
        goToSlide(currentSlide + 1);
    } else {
        goToSlide(0);
    }
}

function prevSlide() {
    if (slides.length === 0) return;
    var total = totalSlides / 2;
    if (currentSlide > 0) {
        goToSlide(currentSlide - 1);
    } else {
        goToSlide(total - 1);
    }
}

function createIndicators() {
    var container = document.querySelector('.carousel-container');
    if (!container) return;
    
    var indicatorsDiv = document.createElement('div');
    indicatorsDiv.className = 'carousel-indicators';
    var total = totalSlides / 2;
    
    for (var i = 0; i < total; i++) {
        var dot = document.createElement('span');
        dot.className = 'dot';
        if (i === 0) dot.classList.add('active');
        dot.dataset.index = i;
        dot.addEventListener('click', function() {
            var index = parseInt(this.dataset.index);
            goToSlide(index);
        });
        indicatorsDiv.appendChild(dot);
    }
    container.appendChild(indicatorsDiv);
}

function addNavigationButtons() {
    var container = document.querySelector('.carousel-container');
    if (!container) return;
    
    var prevBtn = document.createElement('button');
    prevBtn.className = 'carousel-btn prev';
    prevBtn.innerHTML = '‹';
    prevBtn.addEventListener('click', prevSlide);
    
    var nextBtn = document.createElement('button');
    nextBtn.className = 'carousel-btn next';
    nextBtn.innerHTML = '›';
    nextBtn.addEventListener('click', nextSlide);
    
    container.appendChild(prevBtn);
    container.appendChild(nextBtn);
}

function handleCarouselResize() {
    if (document.querySelector('.carousel-indicators') && slides.length > 0) {
        goToSlide(currentSlide);
    }
}

// ============================================================
// 6. CAROUSEL TESTIMONI CLIENT - CENTER FOCUS
// ============================================================
var testimoniData = {
    currentIndex: 0,
    items: [],
    totalItems: 0,
    autoPlayInterval: null,
    itemsPerView: 3
};

function initTestimoniCarousel() {
    var track = document.querySelector('.testimoni-client-carousel-track');
    if (!track) return;
    
    var items = track.querySelectorAll('.testimoni-item');
    testimoniData.items = items;
    testimoniData.totalItems = items.length;
    
    setActiveTestimoni(0);
    createTestimoniIndicators();
    startTestimoniAutoPlay();
}

function setActiveTestimoni(index) {
    var items = testimoniData.items;
    var total = items.length;
    
    items.forEach(function(item) {
        item.classList.remove('active', 
                              'prev', 
                              'next', 
                              'prev-prev', 
                              'next-next');
    });
    
    var activeIndex = index;
    var prevIndex = (index - 1 + total) % total;
    var nextIndex = (index + 1) % total;
    var prevPrevIndex = (index - 2 + total) % total;
    var nextNextIndex = (index + 2) % total;
    
    items[activeIndex].classList.add('active');
    items[prevIndex].classList.add('prev');
    items[nextIndex].classList.add('next');
    items[prevPrevIndex].classList.add('prev-prev');
    items[nextNextIndex].classList.add('next-next');
    
    updateTestimoniTrack(index);
}

function updateTestimoniTrack(index) {
    var track = document.querySelector('.testimoni-client-carousel-track');
    if (!track) return;
    
    var firstItem = track.querySelector('.testimoni-item');
    if (!firstItem) return;
    
    var itemWidth = firstItem.offsetWidth;
    var gap = 20;
    var offset = -(index * (itemWidth + gap)) + (itemWidth + gap);
    
    track.style.transform = 'translateX(' + offset + 'px)';
}

function createTestimoniIndicators() {
    var container = document.querySelector('.testimoni-indicators');
    if (!container) return;
    
    container.innerHTML = '';
    var total = testimoniData.totalItems;
    
    for (var i = 0; i < total; i++) {
        var dot = document.createElement('button');
        dot.className = 'testimoni-dot';
        if (i === 0) dot.classList.add('active');
        dot.dataset.index = i;
        
        (function(index) {
            dot.addEventListener('click', function() {
                goToTestimoniSlide(index);
            });
        })(i);
        
        container.appendChild(dot);
    }
}

function goToTestimoniSlide(index) {
    var total = testimoniData.totalItems;
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;
    
    testimoniData.currentIndex = index;
    setActiveTestimoni(index);
    
    var dots = document.querySelectorAll('.testimoni-dot');
    dots.forEach(function(dot, i) {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function nextTestimoni() {
    var total = testimoniData.totalItems;
    var nextIndex = (testimoniData.currentIndex + 1) % total;
    goToTestimoniSlide(nextIndex);
}

function prevTestimoni() {
    var total = testimoniData.totalItems;
    var prevIndex = (testimoniData.currentIndex - 1 + total) % total;
    goToTestimoniSlide(prevIndex);
}

function startTestimoniAutoPlay() {
    stopTestimoniAutoPlay();
    testimoniData.autoPlayInterval = setInterval(function() {
        nextTestimoni();
    }, 5000);
}

function stopTestimoniAutoPlay() {
    if (testimoniData.autoPlayInterval) {
        clearInterval(testimoniData.autoPlayInterval);
        testimoniData.autoPlayInterval = null;
    }
}

function resetTestimoniCarousel() {
    var currentIndex = testimoniData.currentIndex;
    setActiveTestimoni(currentIndex);
}

// ============================================================
// 7. FUNGSI SLIDESHOW PREVIEW GALERI VENUE
// ============================================================
var slideshowIntervals = {
    indoor: null,
    outdoor: null
};

var slideshowIndex = {
    indoor: 0,
    outdoor: 0
};

function getVenueImagesByType(type) {
    if (typeof venues === 'undefined') {
        console.warn('venues data not available yet');
        return [];
    }
    
    var indoorImages = [];
    var outdoorImages = [];
    
    venues.forEach(function(venue) {
        var hasVideo = venue.lightboxItems && venue.lightboxItems.some(function(item) {
            return item.type === 'video';
        });
        
        var imageUrl = venue.avatar || '';
        if (imageUrl) {
            if (hasVideo) {
                indoorImages.push(imageUrl);
            } else {
                outdoorImages.push(imageUrl);
            }
        }
    });
    
    if (indoorImages.length === 0 && outdoorImages.length > 0) {
        indoorImages = outdoorImages.slice(0, 3);
    }
    if (outdoorImages.length === 0 && indoorImages.length > 0) {
        outdoorImages = indoorImages.slice(0, 3);
    }
    
    return type === 'indoor' ? indoorImages : outdoorImages;
}

function startSlideshow(type) {
    var previewElement = document.getElementById('preview' + 
                                                 type.charAt(0).toUpperCase() + 
                                                 type.slice(1));
    if (!previewElement) {
        return;
    }
    
    var imgElement = previewElement.querySelector('.preview-bg-img');
    if (!imgElement) {
        return;
    }
    
    var images = getVenueImagesByType(type);
    if (!images || images.length === 0) {
        return;
    }
    
    if (!imgElement.src || imgElement.src === '' || imgElement.src === window.location.href) {
        imgElement.src = images[0];
    }
    slideshowIndex[type] = 0;
    
    if (slideshowIntervals[type]) {
        clearInterval(slideshowIntervals[type]);
        slideshowIntervals[type] = null;
    }
    
    slideshowIntervals[type] = setInterval(function() {
        slideshowIndex[type] = (slideshowIndex[type] + 1) % images.length;
        imgElement.src = images[slideshowIndex[type]];
    }, 3000);
}

function stopSlideshow(type) {
    if (slideshowIntervals[type]) {
        clearInterval(slideshowIntervals[type]);
        slideshowIntervals[type] = null;
    }
}

// ============================================================
// 8. FUNGSI RENDER VENUE LIST (MENGGUNAKAN DATA DARI venues)
// ============================================================
function renderVenueList() {
    var container = document.getElementById('venueList');
    if (!container) {
        console.warn('venueList container not found');
        return;
    }
    
    if (typeof venues === 'undefined') {
        console.warn('venues data not available, retrying...');
        setTimeout(renderVenueList, 500);
        return;
    }
    
    if (!venues || venues.length === 0) {
        console.warn('venues data is empty');
        container.innerHTML = '<p style="text-align:center;color:#888;">Belum ada venue tersedia</p>';
        return;
    }
    
    container.innerHTML = '';
    
    var displayVenues = venues.slice(0, 6);
    
    displayVenues.forEach(function(venue, index) {
        var card = document.createElement('div');
        card.className = 'venue-list-card';
        card.setAttribute('data-index', index);
        
        var hasVideo = venue.lightboxItems && venue.lightboxItems.some(function(item) {
            return item.type === 'video';
        });
        
        var videoBadge = hasVideo ? '<div class="video-badge">Video</div>' : '';
        var imageUrl = venue.avatar || '';
        var rating = venue.rating || '4.5';
        var venuesCount = venue.venues || 1;
        
        card.innerHTML = `
            <div class="venue-thumb">
                <img src="${imageUrl}" 
                     alt="${venue.name}" 
                     loading="lazy" 
                     onerror="this.src='assets/images/placeholder.jpg'" />
                ${videoBadge}
            </div>
            <div class="venue-info">
                <div class="venue-name">${venue.name}</div>
                <div class="venue-desc">${venue.type || 'Wedding Venue'}</div>
                <div class="venue-meta">
                    <span>${venuesCount} Venue${venuesCount > 1 ? 's' : ''}</span>
                    <span class="rating">⭐ ${rating}</span>
                </div>
            </div>
        `;
        
        // ============================================================
        // MENGGUNAKAN openVenueLightbox DARI Galeri Venue.js
        // ============================================================
        card.addEventListener('click', function() {
            if (typeof openVenueLightbox === 'function') {
                // Panggil fungsi openVenueLightbox dari Galeri Venue.js
                openVenueLightbox(venue);
            } else {
                console.warn('openVenueLightbox function not available - using fallback');
                // Fallback jika fungsi belum tersedia
                openVenueLightboxFallback(venue);
            }
        });
        
        container.appendChild(card);
    });
    
    console.log('✅ Venue list rendered with', displayVenues.length, 'venues');
}

// ============================================================
// 8a. FALLBACK LIGHTBOX (jika fungsi dari Galeri Venue.js belum siap)
// ============================================================
function openVenueLightboxFallback(venue) {
    var items = venue.lightboxItems || [
        { row: 1, type: 'image', title: venue.name, desc: venue.type, src: venue.avatar, caption: venue.name }
    ];
    
    // Gunakan fungsi yang sudah ada di Galeri Venue.js jika tersedia
    if (typeof window.openVenueLightbox === 'function') {
        window.openVenueLightbox(venue);
        return;
    }
    
    // Fallback manual
    try {
        var lightbox = document.getElementById('venueLightbox');
        if (!lightbox) return;
        
        var titleEl = document.querySelector('.lightbox-title');
        var descEl = document.querySelector('.lightbox-desc');
        if (titleEl) titleEl.textContent = venue.name;
        if (descEl) descEl.textContent = venue.type + ' - ' + venue.location;
        
        // Render slides
        var track = document.getElementById('lightboxTrack');
        if (track) {
            track.innerHTML = '';
            items.forEach(function(item) {
                var slide = document.createElement('div');
                slide.className = 'venue-lightbox-slide';
                if (item.type === 'video') {
                    slide.classList.add('venue-video-slide');
                    slide.innerHTML = `
                        <div class="venue-video-wrapper">
                            <iframe src="${item.src}" 
                                    frameborder="0" 
                                    allowfullscreen loading="lazy">
                            </iframe>
                        </div>
                        <div class="venue-lightbox-slide-caption">${item.caption || ''}</div>
                    `;
                } else {
                    slide.innerHTML = `
                        <img src="${item.src}" alt="${item.title}" loading="lazy" />
                        <div class="venue-lightbox-slide-caption">${item.caption || ''}</div>
                    `;
                }
                track.appendChild(slide);
            });
        }
        
        // Render thumbnails sederhana
        var thumbContainer = document.getElementById('lightboxThumbnails');
        if (thumbContainer) {
            thumbContainer.innerHTML = '';
            items.forEach(function(item, index) {
                var thumb = document.createElement('div');
                thumb.className = 'venue-lightbox-thumb';
                if (index === 0) thumb.classList.add('active');
                var imgSrc = item.type === 'video' ? item.poster || item.src : item.src;
                thumb.innerHTML = `
                    <img src="${imgSrc}" alt="${item.title}" loading="lazy" />
                    ${item.type === 'video' ? '<div class="thumb-video-badge">▶</div>' : ''}
                `;
                thumb.addEventListener('click', function() {
                    goToLightboxSlide(index);
                });
                thumbContainer.appendChild(thumb);
            });
        }
        
        // Render dots
        var dotsContainer = document.getElementById('lightboxDots');
        if (dotsContainer) {
            dotsContainer.innerHTML = '';
            for (var i = 0; i < items.length; i++) {
                var dot = document.createElement('span');
                dot.className = 'venue-lightbox-dot';
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', function(index) {
                    return function() { goToLightboxSlide(index); };
                }(i));
                dotsContainer.appendChild(dot);
            }
        }
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Set lightbox state
        if (typeof lightboxState !== 'undefined') {
            lightboxState.items = items;
            lightboxState.currentIndex = 0;
            lightboxState.isOpen = true;
        }
        
    } catch(e) {
        console.error('Error opening lightbox:', e);
    }
}

// ============================================================
// 9. FUNGSI TOGGLE GALERI VENUE (VERSI LAMA - UNTUK KOMPATIBILITAS)
// ============================================================
function toggleGallery(listId, cardId) {
    var allLists = document.querySelectorAll('.location-list');
    var allCards = document.querySelectorAll('.galeri-indoor, .galeri-outdoor');
    var targetList = document.getElementById(listId);
    var targetCard = document.getElementById(cardId);
    var container = document.getElementById('venueContainer');

    if (targetList.classList.contains('active')) {
        closeAllGalleries();
        return;
    }

    allLists.forEach(function(list) {
        list.classList.remove('active');
        list.style.display = 'none';
    });
    allCards.forEach(function(card) {
        card.classList.remove('expanded');
    });

    container.classList.add('shrink-mode');
    
    targetList.classList.add('active');
    targetList.style.display = 'flex';
    targetCard.classList.add('expanded');

    var type = cardId === 'indoorCard' ? 'indoor' : 'outdoor';
    stopSlideshow(type);
    
    var closeBtn = targetCard.querySelector('.close-gallery-btn');
    if (closeBtn) {
        closeBtn.style.display = 'flex';
    }
    
    var btnGallery = targetCard.querySelector('.btn-gallery');
    if (btnGallery) {
        btnGallery.style.display = 'none';
    }
}

function closeAllGalleries() {
    var allLists = document.querySelectorAll('.location-list');
    var allCards = document.querySelectorAll('.galeri-indoor, .galeri-outdoor');
    var container = document.getElementById('venueContainer');

    allLists.forEach(function(list) {
        list.classList.remove('active');
        list.style.display = 'none';
    });
    allCards.forEach(function(card) {
        card.classList.remove('expanded');
    });
    container.classList.remove('shrink-mode');

    document.querySelectorAll('.preview-thumb .btn-gallery').forEach(function(btn) {
        btn.style.display = 'flex';
    });
    document.querySelectorAll('.close-gallery-btn').forEach(function(btn) {
        btn.style.display = 'none';
    });

    startSlideshow('indoor');
    startSlideshow('outdoor');
}

function closeGallery(listId, cardId) {
    var targetList = document.getElementById(listId);
    var targetCard = document.getElementById(cardId);
    var container = document.getElementById('venueContainer');

    if (targetList) {
        targetList.classList.remove('active');
        targetList.style.display = 'none';
    }
    if (targetCard) {
        targetCard.classList.remove('expanded');
    }
    
    var closeBtn = targetCard.querySelector('.close-gallery-btn');
    if (closeBtn) {
        closeBtn.style.display = 'none';
    }
    
    var btnGallery = targetCard.querySelector('.btn-gallery');
    if (btnGallery) {
        btnGallery.style.display = 'flex';
    }
    
    var hasExpanded = document.querySelector('.galeri-indoor.expanded, .galeri-outdoor.expanded');
    if (!hasExpanded) {
        container.classList.remove('shrink-mode');
        startSlideshow('indoor');
        startSlideshow('outdoor');
    } else {
        var type = cardId === 'indoorCard' ? 'indoor' : 'outdoor';
        startSlideshow(type);
    }
}

// ============================================================
// 10. FUNGSI SHOW VENUE CONTENT (Foto / Testimoni)
// ============================================================
function showVenueContent(button, contentId) {
    var parentItem = button.closest('.location-item');
    if (!parentItem) return;
    
    var allButtons = parentItem.querySelectorAll('.option-btn');
    allButtons.forEach(function(btn) {
        btn.classList.remove('active');
    });
    button.classList.add('active');
    
    var allContents = parentItem.querySelectorAll('.venue-content');
    allContents.forEach(function(content) {
        content.classList.remove('active');
        content.style.display = 'none';
    });
    
    var targetContent = parentItem.querySelector('.' + contentId);
    if (targetContent) {
        targetContent.classList.add('active');
        targetContent.style.display = 'block';
    }
}

// ============================================================
// 11. VENUE CAROUSEL - FUNGSI NAVIGASI
// ============================================================
var venueCarousels = {};

function initVenueCarousel(trackId, dotsId) {
    var track = document.getElementById(trackId);
    var dotsContainer = document.getElementById(dotsId);
    
    if (!track || !dotsContainer) return;
    
    var slides = track.querySelectorAll('.venue-carousel-slide');
    var totalSlides = slides.length;
    var currentIndex = 0;
    
    dotsContainer.innerHTML = '';
    for (var i = 0; i < totalSlides; i++) {
        var dot = document.createElement('span');
        dot.className = 'venue-carousel-dot';
        if (i === 0) dot.classList.add('active');
        dot.dataset.index = i;
        (function(index) {
            dot.addEventListener('click', function() {
                goToVenueSlide(trackId, index);
            });
        })(i);
        dotsContainer.appendChild(dot);
    }
    
    venueCarousels[trackId] = {
        track: track,
        slides: slides,
        totalSlides: totalSlides,
        currentIndex: currentIndex,
        dots: dotsContainer.querySelectorAll('.venue-carousel-dot'),
        autoPlayInterval: null
    };
    
    startVenueAutoplay(trackId);
    
    var container = track.closest('.venue-carousel-container');
    if (container) {
        container.addEventListener('mouseenter', function() {
            stopVenueAutoplay(trackId);
            pauseAllVideos(trackId);
        });
        container.addEventListener('mouseleave', function() {
            startVenueAutoplay(trackId);
        });
    }
}

function goToVenueSlide(trackId, index) {
    var carousel = venueCarousels[trackId];
    if (!carousel) return;
    
    var total = carousel.totalSlides;
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;
    
    pauseAllVideos(trackId);
    
    carousel.currentIndex = index;
    var offset = -index * 100;
    carousel.track.style.transform = 'translateX(' + offset + '%)';
    
    carousel.dots.forEach(function(dot, i) {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function pauseAllVideos(trackId) {
    var track = document.getElementById(trackId);
    if (!track) return;
    
    var iframes = track.querySelectorAll('iframe');
    iframes.forEach(function(iframe) {
        var src = iframe.src;
        if (src.includes('youtube.com') || src.includes('youtu.be')) {
            if (src.includes('autoplay=1')) {
                iframe.src = src.replace('autoplay=1', 'autoplay=0');
            }
        }
    });
}

function moveVenueCarousel(trackId, direction) {
    var carousel = venueCarousels[trackId];
    if (!carousel) return;
    
    var newIndex = carousel.currentIndex + direction;
    goToVenueSlide(trackId, newIndex);
}

function startVenueAutoplay(trackId) {
    var carousel = venueCarousels[trackId];
    if (!carousel) return;
    
    stopVenueAutoplay(trackId);
    
    carousel.autoPlayInterval = setInterval(function() {
        var nextIndex = (carousel.currentIndex + 1) % carousel.totalSlides;
        goToVenueSlide(trackId, nextIndex);
    }, 4000);
}

function stopVenueAutoplay(trackId) {
    var carousel = venueCarousels[trackId];
    if (!carousel) return;
    
    if (carousel.autoPlayInterval) {
        clearInterval(carousel.autoPlayInterval);
        carousel.autoPlayInterval = null;
    }
}

function initAllVenueCarousels() {
    var carouselIds = [
        'venueTrack1', 'venueTrack2', 'venueTrack3',
        'venueTrack4', 'venueTrack5', 'venueTrack6'
    ];
    
    carouselIds.forEach(function(trackId) {
        var dotsId = trackId.replace('venueTrack', 'dots');
        setTimeout(function() {
            initVenueCarousel(trackId, dotsId);
        }, 300);
    });
}

// ============================================================
// 12. FUNGSI UTILITY LAINNYA
// ============================================================
function isElementInViewport(element) {
    var rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function lazyLoadImages() {
    var images = document.querySelectorAll('img[data-src]');
    images.forEach(function(img) {
        if (isElementInViewport(img)) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        }
    });
}

function formatNumber(number) {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

function debounce(func, wait) {
    var timeout;
    return function executedFunction() {
        var context = this;
        var args = arguments;
        var later = function() {
            timeout = null;
            func.apply(context, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    var inThrottle;
    return function() {
        var args = arguments;
        var context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(function() {
                inThrottle = false;
            }, limit);
        }
    };
}

function animateOnScroll() {
    var elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(function(element) {
        if (isElementInViewport(element)) {
            element.classList.add('animated');
        }
    });
}

function animateCounter(element, target, duration) {
    var start = 0;
    var startTime = null;
    function updateCounter(currentTime) {
        if (startTime === null) startTime = currentTime;
        var progress = Math.min((currentTime - startTime) / duration, 1);
        var currentValue = Math.floor(progress * target);
        element.textContent = formatNumber(currentValue);
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = formatNumber(target);
        }
    }
    requestAnimationFrame(updateCounter);
}

function openWhatsApp(phoneNumber, message) {
    var url = 'https://wa.me/' + phoneNumber;
    if (message) {
        url += '?text=' + encodeURIComponent(message);
    }
    window.open(url, '_blank');
}

// ============================================================
// 13. FUNGSI CEK ANCHOR DI LANDING PAGE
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
// 14. FUNGSI SMOOTH SCROLL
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
// 15. KONTAK WA MANAGEMENT
// ============================================================
var managementContacts = [
    {
        id: 'achmad',
        name: 'Achmad Satari',
        phone: '-',
        position: 'CEO & Founder'
    },
    {
        id: 'raisa',
        name: 'Raisa Rachmad Hadi',
        phone: '-',
        position: 'Wedding Planner'
    },
    {
        id: 'hasan',
        name: 'R. Hasan Almusthafa',
        phone: '-',
        position: 'Event Coordinator'
    },
    {
        id: 'anggieta',
        name: 'Anggieta Kusnita',
        phone: '-',
        position: 'Wedding Decorator'
    }
];

function openManagementWhatsApp(contactId) {
    var contact = managementContacts.find(function(c) { 
        return c.id === contactId; 
    });
    
    if (!contact) {
        console.error('Kontak tidak ditemukan:', contactId);
        alert('Maaf, kontak tidak ditemukan.');
        return;
    }
    
    if (!contact.phone || contact.phone === '-' || contact.phone === '') {
        alert('Nomor WhatsApp untuk ' + 
              contact.name + 
              ' tidak ada/salah. Coba hubungi lewat sosial media yang lain');
        return;
    }
    
    var phoneNumber = contact.phone;
    var message = 'Halo ' + 
                  contact.name + 
                  ', saya tertarik dengan Akassa Wedding Organizer. Mohon informasinya. Terima kasih.';
    
    var url = 'https://wa.me/' + 
              phoneNumber + 
              '?text=' + 
              encodeURIComponent(message);
    window.open(url, '_blank');
}

// ============================================================
// 16. INISIALISASI SAAT HALAMAN DIMUAT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Landing Page JS - Initializing...');
    
    setTimeout(checkHashOnLoad, 300);
    
    setTimeout(adjustContainerHeight, 100);
    window.addEventListener('resize', adjustContainerHeight);
    
    var askassaItems = document.querySelectorAll('.askassa-item');
    askassaItems.forEach(function(item) {
        item.addEventListener('click', function() {
            setTimeout(adjustContainerHeight, 600);
        });
    });
    
    setTimeout(initParallax, 300);
    setTimeout(initTestimoniCarousel, 200);
    
    var resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            resetTestimoniCarousel();
        }, 300);
    });
    
    var carousel = document.querySelector('.testimoni-client-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopTestimoniAutoPlay);
        carousel.addEventListener('mouseleave', startTestimoniAutoPlay);
    }
    
    // Render venue list menggunakan data dari Galeri Venue.js
    setTimeout(renderVenueList, 500);
    
    setTimeout(function() {
        console.log('Starting slideshows...');
        startSlideshow('indoor');
        startSlideshow('outdoor');
    }, 600);
    
    setTimeout(initAllVenueCarousels, 800);
    
    lazyLoadImages();
    
    document.querySelectorAll('.management-wa-btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            var contactId = this.dataset.contact;
            if (contactId) {
                openManagementWhatsApp(contactId);
            }
        });
    });
    
    console.log('✅ Landing Page JS - Loaded Successfully');
});

// ============================================================
// 17. EVENT LISTENER UNTUK WINDOW RESIZE (CAROUSEL BANNER)
// ============================================================
window.addEventListener('resize', function() {
    if (document.querySelector('.carousel-indicators') && slides.length > 0) {
        setTimeout(handleCarouselResize, 100);
    }
});

// ============================================================
// 18. FUNGSI UNTUK MENANGANI CLICK DI LUAR A(S)KASSA
// ============================================================
document.addEventListener('click', function(event) {
    var isClickInside = event.target.closest('.askassa-container');
    var isClickOnItem = event.target.closest('.askassa-item');
    
    if (!isClickInside && !isClickOnItem) {
        var allItems = document.querySelectorAll('.askassa-item');
        allItems.forEach(function(item) {
            item.classList.remove('active');
        });
        setTimeout(adjustContainerHeight, 300);
    }
});

console.log('✅ Landing Page JS - Fully Loaded');

// ============================================================
// 19. AKASSA VLOG - FUNGSI VIDEO PLAYER
// ============================================================

var vlogData = {
    currentVideoId: 'mw-ymcDBKMU',
    currentTitle: 'Perkenalan Akassa',
    currentDesc: 'Video perkenalan perusahaan Akassa Wedding Organizer'
};

function initAkassaVlog() {
    var thumbs = document.querySelectorAll('.akassa-vlog-thumb');
    if (!thumbs || thumbs.length === 0) return;

    // Set active pertama
    thumbs.forEach(function(thumb, index) {
        thumb.addEventListener('click', function() {
            var videoId = this.dataset.video;
            var title = this.dataset.title;
            var desc = this.dataset.desc;

            if (!videoId) return;

            // Update video utama
            var mainVideo = document.getElementById('akassaVlogMainVideo');
            if (mainVideo) {
                // Tambahkan parameter autoplay untuk memutar otomatis
                var newSrc = 'https://www.youtube.com/embed/' + 
                             videoId + 
                             '?autoplay=1&rel=0';
                mainVideo.src = newSrc;
            }

            // Update info
            var titleEl = document.getElementById('vlogMainTitle');
            var descEl = document.getElementById('vlogMainDesc');
            if (titleEl) titleEl.textContent = title || 'Video Akassa';
            if (descEl) descEl.textContent = desc || 'Dokumentasi Akassa Wedding Organizer';

            // Update active state
            thumbs.forEach(function(t) {
                t.classList.remove('active');
            });
            this.classList.add('active');

            // Scroll ke video utama di mobile
            if (window.innerWidth < 768) {
                var mainVideoWrapper = document.querySelector('.akassa-vlog-main');
                if (mainVideoWrapper) {
                    mainVideoWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // Set active pertama
    var firstThumb = document.querySelector('.akassa-vlog-thumb');
    if (firstThumb) {
        firstThumb.classList.add('active');
    }

    console.log('✅ Akassa Vlog initialized');
}

// ============================================================
// FUNGSI UNTUK MEMUTAR VIDEO DENGAN AUTOPLAY
// ============================================================
function playAkassaVideo(videoId, title, desc) {
    if (!videoId) return;

    // Update video utama dengan autoplay
    var mainVideo = document.getElementById('akassaVlogMainVideo');
    if (mainVideo) {
        // HAPUS autoplay=1 karena banyak browser memblokirnya
        var newSrc = 'https://www.youtube.com/embed/' + 
                     videoId + 
                     '?rel=0&enablejsapi=1';
        mainVideo.src = newSrc;
    }

    // Update judul dan deskripsi
    var titleEl = document.getElementById('vlogMainTitle');
    var descEl = document.getElementById('vlogMainDesc');
    if (titleEl) titleEl.textContent = title || 'Video Akassa';
    if (descEl) descEl.textContent = desc || 'Dokumentasi Akassa Wedding Organizer';

    // Update active state pada thumbnails
    var thumbs = document.querySelectorAll('.akassa-vlog-thumb');
    thumbs.forEach(function(thumb) {
        thumb.classList.remove('active');
        if (thumb.dataset.video === videoId) {
            thumb.classList.add('active');
        }
    });

    // Scroll ke video utama di mobile
    if (window.innerWidth < 768) {
        var mainVideoWrapper = document.querySelector('.akassa-vlog-main');
        if (mainVideoWrapper) {
            mainVideoWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

// ============================================================
// 21. INISIALISASI AKASSA VLOG
// ============================================================
function initAkassaVlog() {
    // Set thumbnail pertama sebagai active
    var firstThumb = document.querySelector('.akassa-vlog-thumb');
    if (firstThumb) {
        firstThumb.classList.add('active');
    }

    console.log('✅ Akassa Vlog initialized');
}