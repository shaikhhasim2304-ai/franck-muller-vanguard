/**
 * FRANCK MULLER VANGUARD SMURFETTE
 * Main JavaScript — GSAP + ScrollTrigger + Lenis
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// ── Register plugins ─────────────────────────────────────
gsap.registerPlugin(ScrollTrigger);

// ══════════════════════════════════════════════════════════
// LENIS — Smooth Scroll
// ══════════════════════════════════════════════════════════
const lenis = new Lenis({
  lerp: 0.08,
  wheelMultiplier: 1.0,
  infinite: false,
  gestureOrientation: 'vertical',
  normalizeWheel: true,
  smoothWheel: true,
});

// Connect Lenis to GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// ══════════════════════════════════════════════════════════
// HERO ANIMATIONS
// ══════════════════════════════════════════════════════════
const initHeroAnimations = () => {
  const video       = document.querySelector('.bg-video');
  const fallback    = document.querySelector('.hero-video-fallback');
  const heroTextBg  = document.querySelector('.hero-text-bg');
  const heroTitle   = document.querySelector('.hero-title');
  const heroSub     = document.querySelector('.hero-subtitle');
  const heroCta     = document.querySelector('.hero-cta-group');
  const nav         = document.querySelector('.nav');

  // Handle video load failure → show fallback image
  if (video) {
    video.addEventListener('error', () => {
      if (fallback) fallback.classList.add('visible');
    });
    // If no src (video not provided)
    if (!video.querySelector('source[src]') ||
        video.querySelector('source[src]')?.getAttribute('src') === '/hero-video.mp4') {
      // Try to load — if it fails the error handler above catches it
      // Also start a delayed check
      setTimeout(() => {
        if (video.readyState === 0 && fallback) {
          fallback.classList.add('visible');
        }
      }, 2000);
    }
  }

  // ── Entrance Timeline ────────────────────────────────
  const tl = gsap.timeline({ delay: 0.2 });

  // Video / fallback entrance
  if (video) {
    gsap.set(video, { scale: 1.15, opacity: 0 });
    tl.to(video, {
      scale: 1.05,
      opacity: 1,
      duration: 2.5,
      ease: 'power2.out',
    });
  }

  // Background watermark text
  tl.to(heroTextBg, {
    opacity: 1,
    scale: 1,
    duration: 1.8,
    ease: 'power3.out',
  }, '-=1.8');

  // Hero title slides up
  tl.to(heroTitle, {
    opacity: 1,
    y: 0,
    duration: 1.1,
    ease: 'power4.out',
  }, '-=1.2');

  // Hero subtitle
  tl.to(heroSub, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: 'power3.out',
  }, '-=0.7');

  // CTA group
  tl.to(heroCta, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: 'power3.out',
  }, '-=0.6');

  // Nav slides in
  tl.to(nav, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power4.out',
  }, '-=0.7');

  // ── Scroll-Driven Parallax ───────────────────────────
  const heroSection = document.querySelector('.hero');

  // Video scale-down on scroll
  if (video) {
    gsap.to(video, {
      scale: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // Hero details parallax up
  gsap.to('.hero-details', {
    y: -150,
    ease: 'none',
    scrollTrigger: {
      trigger: heroSection,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  // Background text faster parallax
  gsap.to(heroTextBg, {
    y: -250,
    ease: 'none',
    scrollTrigger: {
      trigger: heroSection,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.2,
    },
  });
};

// ══════════════════════════════════════════════════════════
// PRODUCT REVEAL ANIMATIONS
// ══════════════════════════════════════════════════════════
const initProductRevealAnimations = () => {
  const section  = document.querySelector('.product-reveal');
  const watch    = document.querySelector('.product-reveal-watch');
  const title    = document.querySelector('.product-reveal-title');
  const subtitle = document.querySelector('.product-reveal-subtitle');
  const cta      = document.querySelector('.product-reveal-cta-group');
  const textBg   = document.querySelector('.product-reveal-text-bg');

  if (!section) return;

  // Set initial states
  gsap.set(watch,    { opacity: 0, y: 60, rotation: -5 });
  gsap.set(title,    { opacity: 0, y: 40 });
  gsap.set(subtitle, { opacity: 0, y: 30 });
  gsap.set(cta,      { opacity: 0, y: 20 });

  // Entrance when scrolled into view
  const entranceTl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 60%',
      toggleActions: 'play none none reverse',
    },
  });

  entranceTl
    .to(watch, {
      opacity: 1,
      y: 0,
      rotation: 0,
      duration: 1.2,
      ease: 'power4.out',
    })
    .to(title, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
    }, '-=0.7')
    .to(subtitle, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5')
    .to(cta, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
    }, '-=0.4');

  // Scroll-driven watch rotation & zoom
  gsap.to(watch, {
    rotation: 15,
    scale: 1.25,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    },
  });

  // Details parallax
  gsap.to('.product-reveal-details', {
    y: -150,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  // Background text parallax
  gsap.to(textBg, {
    y: -250,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.2,
    },
  });
};

// ══════════════════════════════════════════════════════════
// HERITAGE ANIMATIONS
// ══════════════════════════════════════════════════════════
const initHeritageAnimations = () => {
  const section = document.querySelector('.heritage');
  if (!section) return;

  const eyebrow = section.querySelector('.heritage-eyebrow');
  const title   = section.querySelector('.heritage-title');
  const divider = section.querySelector('.heritage-divider');
  const bodies  = section.querySelectorAll('.heritage-body');
  const link    = section.querySelector('.heritage-link');
  const stats   = section.querySelectorAll('.heritage-stat');
  const bgImg   = section.querySelector('.heritage-bg-img');

  gsap.set([eyebrow, title, divider, ...bodies, link], { opacity: 0, y: 35 });
  gsap.set(stats, { opacity: 0, y: 25 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 55%',
      toggleActions: 'play none none reverse',
    },
  });

  tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
    .to(title,   { opacity: 1, y: 0, duration: 0.9, ease: 'power4.out' }, '-=0.4')
    .to(divider, { opacity: 1, y: 0, duration: 0.5 }, '-=0.3')
    .to([...bodies, link], {
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.12,
    }, '-=0.3')
    .to(stats, {
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.15,
    }, '-=0.4');

  // Background parallax
  if (bgImg) {
    gsap.to(bgImg, {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  }
};

// ══════════════════════════════════════════════════════════
// COLLECTION / ETHOS ANIMATIONS + VARIANT SWITCHER
// ══════════════════════════════════════════════════════════
const initEthosAnimations = () => {
  const section = document.querySelector('.ethos');
  if (!section) return;

  // Parallax on background images
  gsap.utils.toArray('.ethos-bg-img').forEach((img) => {
    gsap.to(img, {
      scale: 1.1,
      yPercent: 10,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });

  // Animate initial active variant in
  const activePanelText  = document.querySelector('.ethos-main.active .ethos-text-side');
  const activePanelWatch = document.querySelector('.ethos-main.active .ethos-watch-img');

  if (activePanelText) {
    gsap.set(activePanelText, { opacity: 0, x: -40 });
    gsap.set(activePanelWatch, { opacity: 0, x: 60 });

    gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 60%',
        toggleActions: 'play none none none',
      },
    })
    .to(activePanelText, { opacity: 1, x: 0, duration: 1, ease: 'power4.out' })
    .to(activePanelWatch, { opacity: 1, x: 0, duration: 1, ease: 'power4.out' }, '-=0.6');
  }

  // ── Variant Switcher ─────────────────────────────────
  let isSwitching = false;

  const switchVariant = (nextVariant) => {
    if (isSwitching) return;
    isSwitching = true;

    const currentPanel = document.querySelector('.ethos-main.active');
    const nextPanel    = document.querySelector(`.ethos-main.variant-${nextVariant}`);
    const currentBg    = document.querySelector('.ethos-bg-img.active');
    const nextBgClass  = nextVariant === 'rs' ? '.ethos-bg-rs' : '.ethos-bg-bl';
    const nextBg       = document.querySelector(nextBgClass);

    if (!currentPanel || !nextPanel) {
      isSwitching = false;
      return;
    }

    const currentText  = currentPanel.querySelector('.ethos-text-side');
    const currentWatch = currentPanel.querySelector('.ethos-watch-img');
    const nextText     = nextPanel.querySelector('.ethos-text-side');
    const nextWatch    = nextPanel.querySelector('.ethos-watch-img');

    // Set next panel's initial state
    gsap.set(nextText,  { x: 80, opacity: 0 });
    gsap.set(nextWatch, { x: 100, opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        isSwitching = false;
      },
    });

    // Animate out current
    tl.to([currentText, currentWatch], {
      x: -80,
      opacity: 0,
      duration: 0.5,
      stagger: 0.06,
      ease: 'power3.in',
    })
    // Cross-fade background
    .call(() => {
      if (currentBg) currentBg.classList.remove('active');
      if (nextBg) nextBg.classList.add('active');
      currentPanel.classList.remove('active');
      nextPanel.classList.add('active');
    })
    // Animate in next
    .to([nextText, nextWatch], {
      x: 0,
      opacity: 1,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power4.out',
    }, '+=0.05');
  };

  // Bind switcher buttons
  document.querySelectorAll('.ethos-next-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      if (target) switchVariant(target);
    });
  });
};

// ══════════════════════════════════════════════════════════
// SHOWCASE ANIMATIONS
// ══════════════════════════════════════════════════════════
const initShowcaseAnimations = () => {
  const section = document.querySelector('.showcase');
  if (!section) return;

  const eyebrow  = section.querySelector('.showcase-eyebrow');
  const headline = section.querySelector('.showcase-headline');
  const body     = section.querySelector('.showcase-body');
  const igLink   = section.querySelector('.showcase-ig-link');
  const bgImg    = section.querySelector('.showcase-bg-img');

  gsap.set([eyebrow, headline, body, igLink], { opacity: 0, y: 35 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 55%',
      toggleActions: 'play none none reverse',
    },
  });

  tl.to(eyebrow,  { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
    .to(headline, { opacity: 1, y: 0, duration: 1,   ease: 'power4.out' }, '-=0.4')
    .to(body,     { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    .to(igLink,   { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3');

  // Parallax background
  if (bgImg) {
    gsap.to(bgImg, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  }
};

// ══════════════════════════════════════════════════════════
// CRAFTSMANSHIP / DISMANTLE — Canvas Scroll Animation
// ══════════════════════════════════════════════════════════
const initDismantleAnimations = () => {
  const section      = document.querySelector('.dismantle');
  const canvas       = document.getElementById('dismantle-canvas');
  const header       = document.querySelector('.dismantle-header');
  const fallbackEl   = document.getElementById('dismantle-fallback');
  const TOTAL_FRAMES = 152;

  if (!section || !canvas) return;

  const ctx = canvas.getContext('2d');

  // ── Header animations ────────────────────────────────
  gsap.set(header, { opacity: 0, y: 30 });

  gsap.to(header, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: section,
      start: 'top 60%',
      toggleActions: 'play none none reverse',
    },
  });

  // Header slides out as user scrolls deeper
  gsap.to(header, {
    x: -150,
    opacity: 0,
    ease: 'power2.in',
    scrollTrigger: {
      trigger: section,
      start: 'top 45%',
      end: 'top 5%',
      scrub: 1,
    },
  });

  // ── Try to load frames ───────────────────────────────
  const framePath = (n) => `/assets/photo/v3/ezgif-frame-${String(n).padStart(3, '0')}.jpg`;

  // Check if first frame exists
  const testImg = new Image();
  testImg.onload = () => {
    // Frames available — run full canvas animation
    if (fallbackEl) fallbackEl.classList.add('hidden');
    canvas.style.display = 'block';
    runCanvasAnimation();
  };
  testImg.onerror = () => {
    // No frames — keep fallback visible, hide canvas
    canvas.style.display = 'none';
    if (fallbackEl) fallbackEl.classList.remove('hidden');
    runFallbackAnimation();
  };
  testImg.src = framePath(1);

  const runCanvasAnimation = () => {
    // Set canvas resolution
    canvas.width  = 1920;
    canvas.height = 1080;

    // Preload all frames
    const images = new Array(TOTAL_FRAMES);
    let loadedCount = 0;

    const onFrameLoad = () => {
      loadedCount++;
      if (loadedCount === TOTAL_FRAMES) {
        startScrub();
      }
    };

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.onload = onFrameLoad;
      img.onerror = onFrameLoad; // Count failed loads too
      img.src = framePath(i + 1);
      images[i] = img;
    }

    const drawFrame = (index) => {
      const img = images[Math.round(index)];
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
    };

    const startScrub = () => {
      drawFrame(0);

      const frameObj = { frame: 0 };
      gsap.to(frameObj, {
        frame: TOTAL_FRAMES - 1,
        snap: 'frame',
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 40%',
          end: 'bottom bottom',
          scrub: 0.5,
        },
        onUpdate: () => drawFrame(frameObj.frame),
      });
    };
  };

  const runFallbackAnimation = () => {
    // Animate fallback particles more aggressively during scroll
    gsap.to('.dismantle-fallback-watch', {
      rotation: 15,
      scale: 1.1,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  };
};

// ══════════════════════════════════════════════════════════
// NAV SCROLL BEHAVIOR — Hide on Down, Show on Up
// ══════════════════════════════════════════════════════════
const initNavScroll = () => {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  let lastScrollY    = 0;
  let isNavVisible   = true;
  let ticking        = false;

  const updateNav = () => {
    const currentY = window.scrollY;
    const delta    = currentY - lastScrollY;

    // Add background when scrolled
    if (currentY > 80) {
      nav.style.background = 'rgba(5, 5, 5, 0.75)';
    } else {
      nav.style.background = 'rgba(0, 0, 0, 0)';
    }

    // Hide on scroll down (past first section), show on scroll up
    if (delta > 6 && currentY > 120 && isNavVisible) {
      gsap.to(nav, { y: '-100%', duration: 0.4, ease: 'power2.in' });
      isNavVisible = false;
    } else if (delta < -6 && !isNavVisible) {
      gsap.to(nav, { y: '0%', duration: 0.5, ease: 'power3.out' });
      isNavVisible = true;
    }

    lastScrollY = currentY;
    ticking     = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNav);
      ticking = true;
    }
  }, { passive: true });
};

// ══════════════════════════════════════════════════════════
// MODAL — Open / Close Logic
// ══════════════════════════════════════════════════════════
const initModal = () => {
  const modal    = document.getElementById('reserve-modal');
  const closeBtn = document.getElementById('modal-close');
  const form     = document.getElementById('reserve-form');

  if (!modal) return;

  const openModal = () => {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Focus first input
    setTimeout(() => {
      const firstInput = modal.querySelector('input:not([type="hidden"])');
      if (firstInput) firstInput.focus();
    }, 400);
  };

  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // All "open" triggers
  document.querySelectorAll('.open-reserve-modal').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  // Close button
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  // Click outside modal content
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  // Form submit
  if (form) {
    form.addEventListener('submit', (e) => {
      // Allow native Netlify submission
      const submitBtn = form.querySelector('.form-submit-btn');
      if (submitBtn) {
        submitBtn.textContent = 'Submitting…';
        submitBtn.disabled = true;
      }
    });
  }

  // ── Smooth Scroll for Anchor Links ──────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href').slice(1);
      const target   = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -80, duration: 1.6 });
      }
    });
  });
};

// ══════════════════════════════════════════════════════════
// FOOTER ANIMATIONS
// ══════════════════════════════════════════════════════════
const initFooterAnimations = () => {
  const footer = document.querySelector('.footer');
  if (!footer) return;

  const cols = footer.querySelectorAll('.footer-brand-col, .footer-col');
  gsap.set(cols, { opacity: 0, y: 30 });

  gsap.to(cols, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: footer,
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
  });
};

// ══════════════════════════════════════════════════════════
// GENERAL FADE-IN FOR ELEMENTS
// ══════════════════════════════════════════════════════════
const initGeneralFadeIns = () => {
  const fadeElements = [
    '.product-reveal-title',
    '.product-reveal-subtitle',
    '.product-reveal-cta-group',
  ];

  // The product reveal entrance is handled by initProductRevealAnimations
  // Additional general fade-ins can be added here
};

// ══════════════════════════════════════════════════════════
// INIT ALL
// ══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  initHeroAnimations();
  initProductRevealAnimations();
  initHeritageAnimations();
  initEthosAnimations();
  initDismantleAnimations();
  initShowcaseAnimations();
  initNavScroll();
  initModal();
  initFooterAnimations();
  initGeneralFadeIns();

  // Refresh ScrollTrigger after all inits
  ScrollTrigger.refresh();
});

// Handle resize
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    ScrollTrigger.refresh();
  }, 250);
});
