/**
 * AULIA'S BLOSSOM NAILS - JAVASCRIPT
 * Interactive controls: Scrollspy, Smooth Scrolling, Lightbox,
 * Filter, Mobile Menu, WhatsApp Dynamic Booking
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- 1. CONFIGURATION ---
  const WHATSAPP_NUMBER = '6281973181388'; // Official WhatsApp Business Aulia's Blossom Nails
  const STUDIO_NAME = "Aulia's Blossom Nails";

  // --- 2. MOBILE NAVBAR TOGGLE ---
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const navbar = document.getElementById('navbar');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    function openMobileMenu() {
      navToggle.classList.add('open');
      navMenu.classList.add('open');
      navToggle.setAttribute('aria-expanded', 'true');
    }

    function closeMobileMenu() {
      navToggle.classList.remove('open');
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }

    // Auto-close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && navMenu.classList.contains('open')) {
        closeMobileMenu();
      }
    });
  }

  // --- 3. SCROLLSPY & NAVBAR SCROLLED STATE ---
  const sections = document.querySelectorAll('section[id]');

  function handleScrollSpy() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    // Add shadow/scrolled class to navbar
    if (scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button visibility
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // Active Section Detection
    let currentSectionId = '';
    const scrollPosition = scrollY + 120; // offset for sticky navbar

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    // Edge case: bottom of the page highlights the last section (Location)
    if ((window.innerHeight + scrollY) >= document.body.offsetHeight - 50) {
      const lastSection = sections[sections.length - 1];
      if (lastSection) {
        currentSectionId = lastSection.getAttribute('id');
      }
    }

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScrollSpy, { passive: true });
  handleScrollSpy(); // Initial call

  // --- 4. BACK TO TOP CLICK ---
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- 5. GALLERY FILTERING ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.92)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // --- 6. GALLERY LIGHTBOX MODAL ---
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
  const lightboxNextBtn = document.getElementById('lightboxNextBtn');
  const lightboxBookBtn = document.getElementById('lightboxBookBtn');

  let currentGalleryIndex = 0;
  let visibleCards = [];

  function updateVisibleCards() {
    visibleCards = Array.from(document.querySelectorAll('.gallery-card')).filter(
      card => card.style.display !== 'none'
    );
  }

  function openLightbox(index) {
    updateVisibleCards();
    if (visibleCards.length === 0) return;

    currentGalleryIndex = (index >= 0 && index < visibleCards.length) ? index : 0;
    const card = visibleCards[currentGalleryIndex];
    const imgEl = card.querySelector('img');
    const titleEl = card.querySelector('.gallery-item-title');
    const descEl = card.querySelector('.gallery-item-desc');
    const designName = card.getAttribute('data-design-title') || (titleEl ? titleEl.textContent.trim() : (imgEl ? imgEl.alt : 'Nail Art Design'));
    const designDesc = card.getAttribute('data-design-desc') || (descEl ? descEl.textContent.trim() : 'Karya seni kuku aesthetic eksklusif dari Aulia\'s Blossom Nails.');

    lightboxImg.src = imgEl.src;
    lightboxImg.alt = imgEl.alt || designName;
    lightboxTitle.textContent = designName;
    lightboxDesc.textContent = designDesc;

    // Setup direct WhatsApp booking for this design
    const waText = encodeURIComponent(
      `Halo Aulia's Blossom Nails! ♡ Saya tertarik ingin booking nail art dengan desain: "${designName}". Bisakah cek jadwal appointment yang tersedia? Terima kasih! ✨`
    );
    lightboxBookBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // prevent background scrolling
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showNextImage() {
    updateVisibleCards();
    currentGalleryIndex = (currentGalleryIndex + 1) % visibleCards.length;
    openLightbox(currentGalleryIndex);
  }

  function showPrevImage() {
    updateVisibleCards();
    currentGalleryIndex = (currentGalleryIndex - 1 + visibleCards.length) % visibleCards.length;
    openLightbox(currentGalleryIndex);
  }

  // Attach click listener to gallery cards
  galleryCards.forEach((card, index) => {
    card.addEventListener('click', () => {
      updateVisibleCards();
      const currentIdx = visibleCards.indexOf(card);
      openLightbox(currentIdx !== -1 ? currentIdx : 0);
    });
  });

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', showNextImage);
  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', showPrevImage);

  // Close on backdrop click
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });
  }

  // Keyboard navigation for Lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
  });

  // Touch Swipe for Mobile Lightbox
  let touchStartX = 0;
  let touchEndX = 0;

  if (lightboxModal) {
    lightboxModal.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightboxModal.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });
  }

  function handleSwipe() {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) {
      showNextImage(); // Swiped left -> next
    }
    if (touchEndX > touchStartX + swipeThreshold) {
      showPrevImage(); // Swiped right -> prev
    }
  }

  // --- 7. NAIL BUFFET & DYNAMIC CONTROLS ---
  // Print Menu
  const btnPrintPricelist = document.getElementById('btnPrintPricelist');
  if (btnPrintPricelist) {
    btnPrintPricelist.addEventListener('click', () => {
      window.print();
    });
  }

  // Toggle Detailed Photo Cards
  const btnToggleDetails = document.getElementById('btnToggleDetails');
  const refPhotoCardsWrapper = document.getElementById('refPhotoCardsWrapper');
  const toggleDetailsLabel = document.getElementById('toggleDetailsLabel');
  if (btnToggleDetails && refPhotoCardsWrapper) {
    btnToggleDetails.addEventListener('click', () => {
      const isHidden = refPhotoCardsWrapper.style.display === 'none';
      if (isHidden) {
        refPhotoCardsWrapper.style.display = 'block';
        if (toggleDetailsLabel) toggleDetailsLabel.textContent = 'Sembunyikan Foto Detail';
        refPhotoCardsWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        refPhotoCardsWrapper.style.display = 'none';
        if (toggleDetailsLabel) toggleDetailsLabel.textContent = 'Lihat Foto Paket Detail';
      }
    });
  }

  // Dynamic Event Delegation for WhatsApp Booking on any service item click
  document.addEventListener('click', (e) => {
    const itemRow = e.target.closest('[data-service-name]');
    if (itemRow) {
      const serviceName = itemRow.getAttribute('data-service-name');
      const priceEl = itemRow.querySelector('.buffet-item-price') || itemRow.querySelector('.ref-item-price');
      const servicePrice = itemRow.getAttribute('data-service-price') || (priceEl ? priceEl.textContent.trim() : '');

      let message = `Halo Aulia's Blossom Nails! ♡\n\nSaya ingin reservasi jadwal untuk layanan: *${serviceName}*`;
      if (servicePrice) {
        message += ` (${servicePrice})`;
      }
      message += `.\n\nKira-kira slot hari dan jam berapa yang masih tersedia? Terima kasih banyak! ✨🌷`;

      const targetUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(targetUrl, '_blank');
    }
  });

  // Generic Book Now in Hero Banner
  const heroBookBtn = document.getElementById('heroBookBtn');
  if (heroBookBtn) {
    heroBookBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const message = `Halo Aulia's Blossom Nails! ♡\n\nSaya ingin berkonsultasi & booking jadwal nail art di studio Anda. Mohon info pricelist dan slot kosong terdekat ya. Terima kasih! ✨🌸`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
    });
  }

  // --- 8. SCROLL REVEAL OBSERVER ---
  const revealElements = document.querySelectorAll('.reveal-fade-up');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(el => el.classList.add('visible'));
  }

  // --- 9. HERO IMAGE LIGHTBOX INTERACTION (SINGLE PHOTO) ---
  const heroNailsImg = document.getElementById('heroNailsImg');
  if (heroNailsImg) {
    heroNailsImg.addEventListener('click', () => {
      if (typeof openLightbox === 'function') {
        openLightbox(0); // Opens high-res photo in modal lightbox
      }
    });
  }

  // --- 10. PRESS-ON FINISHED VARIANTS PREVIEW INTERACTION ---
  const pressonPreviewItems = document.querySelectorAll('.presson-preview-item');
  pressonPreviewItems.forEach(item => {
    item.addEventListener('click', () => {
      const cardIndex = parseInt(item.getAttribute('data-presson-index') || '15', 10);
      const allCards = Array.from(document.querySelectorAll('.gallery-card'));
      if (allCards[cardIndex]) {
        updateVisibleCards();
        openLightbox(cardIndex);
      }
    });
  });

  const linkViewAllPresson = document.getElementById('linkViewAllPresson');
  if (linkViewAllPresson) {
    linkViewAllPresson.addEventListener('click', (e) => {
      e.preventDefault();
      const pressonFilterBtn = document.querySelector('.filter-btn[data-filter="presson"]');
      if (pressonFilterBtn) {
        pressonFilterBtn.click();
      }
      const gallerySection = document.getElementById('gallery');
      if (gallerySection) {
        gallerySection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  console.log("Aulia's Blossom Nails website initialized successfully ♡");
});

