/* ==========================================================================
   SUNITH — PERSONAL CREATIVE PORTFOLIO
   Interactive Behaviors, Theme Persistence, Transitions & Case Study Loader
   ========================================================================== */

(function () {
  'use strict';

  const htmlEl = document.documentElement;
  const curtain = document.getElementById('pageTransition');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const navbar = document.getElementById('mainNavbar');

  /* ------------------------------------------------------------------------
     1. Page Transition Curtain (Reveal on Load + Smooth Exit on Page Links)
     ------------------------------------------------------------------------ */
  function revealPage() {
    if (!curtain) return;
    requestAnimationFrame(() => {
      setTimeout(() => {
        curtain.classList.add('is-hidden');
      }, 180);
    });
  }

  window.addEventListener('pageshow', revealPage);
  document.addEventListener('DOMContentLoaded', revealPage);

  document.querySelectorAll('a.transition-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || link.target === '_blank') return;

      e.preventDefault();
      if (curtain) {
        curtain.classList.remove('is-hidden');
        curtain.classList.add('is-entering');
        setTimeout(() => {
          window.location.href = href;
        }, 420);
      } else {
        window.location.href = href;
      }
    });
  });

  /* ------------------------------------------------------------------------
     2. Dark & Light Mode Toggle (Persisted in localStorage)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    if (themeIcon) {
      themeIcon.className = theme === 'light' ? 'bi bi-moon-stars-fill' : 'bi bi-sun-fill';
    }
    try {
      localStorage.setItem('sunith_portfolio_theme', theme);
    } catch (_) {
      /* Ignore storage restriction in private browsing */
    }
  }

  let savedTheme = 'dark';
  try {
    savedTheme = localStorage.getItem('sunith_portfolio_theme') || 'dark';
  } catch (_) {
    savedTheme = 'dark';
  }
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  }

  /* ------------------------------------------------------------------------
     3. Navbar Scroll State & Active Link Highlight
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.nav-link-editorial');
  const sections = document.querySelectorAll('header[id], section[id]');

  function handleScroll() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    }

    if (sections.length && navLinks.length) {
      let currentId = 'home';
      sections.forEach((sec) => {
        const top = sec.offsetTop - 130;
        if (window.scrollY >= top) {
          currentId = sec.getAttribute('id');
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('active', href === `#${currentId}`);
      });
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Collapse mobile menu when a link is clicked
  const navbarMenu = document.getElementById('navbarMenu');
  if (navbarMenu) {
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navbarMenu.classList.contains('show') && window.bootstrap) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
          bsCollapse.hide();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal & Skill Bar Fill Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal-up');
  const skillFills = document.querySelectorAll('.skill-bar-fill');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const skillObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetWidth = entry.target.getAttribute('data-width') || '85%';
            entry.target.style.width = targetWidth;
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    skillFills.forEach((bar) => skillObserver.observe(bar));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    skillFills.forEach((bar) => {
      bar.style.width = bar.getAttribute('data-width') || '85%';
    });
  }

  /* ------------------------------------------------------------------------
     5. Interactive Project Gallery Filter
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-pill-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selected = btn.getAttribute('data-filter');
      projectItems.forEach((item) => {
        const categories = (item.getAttribute('data-category') || '').split(' ');
        const matches = selected === 'all' || categories.includes(selected);

        if (matches) {
          item.classList.remove('d-none');
          item.animate(
            [
              { opacity: 0, transform: 'translateY(14px)' },
              { opacity: 1, transform: 'translateY(0)' }
            ],
            { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
        } else {
          item.classList.add('d-none');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Experience & Achievements Tab Switcher
     ------------------------------------------------------------------------ */
  const expTabBtns = document.querySelectorAll('.exp-tab-btn');
  const expPanels = document.querySelectorAll('.exp-panel');

  expTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-exp-target');
      expTabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      expPanels.forEach((panel) => {
        if (panel.id === targetId) {
          panel.classList.remove('d-none');
          panel.querySelectorAll('.reveal-up').forEach((el) => el.classList.add('is-visible'));
        } else {
          panel.classList.add('d-none');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. Contact Form Handling
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const service = document.getElementById('contactService').value;
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !message) {
        formFeedback.style.color = 'var(--accent-danger)';
        formFeedback.textContent = 'Please complete your name, email, and project brief.';
        return;
      }

      formFeedback.style.color = 'var(--accent-primary)';
      formFeedback.textContent = `Thanks ${name}! Opening mail draft for sunithbhasi@gmail.com...`;

      const subject = encodeURIComponent(`Portfolio Inquiry (${service}) — ${name}`);
      const body = encodeURIComponent(`Hi Sunith,\n\nName: ${name}\nEmail: ${email}\nProject Type: ${service}\n\nBrief:\n${message}`);
      window.location.href = `mailto:sunithbhasi@gmail.com?subject=${subject}&body=${body}`;
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     8. Dynamic Case Study Page Hydration (case-study.html)
     ------------------------------------------------------------------------ */
  const csTitle = document.getElementById('csTitle');
  if (csTitle) {
    const caseStudies = {
      logo: {
        category: 'LOGO DESIGN / BRAND MARKS',
        title: 'WARMTH — Butterfly Emblem & Wordmark',
        subtitle: 'Custom symmetrical butterfly-W emblem and sculpted wordmark crafted for luxury fragrance branding.',
        badge: 'Featured Logo Design',
        image: 'assets/images/warmth-logo.jpg',
        brief: 'Design a distinctive, memorable fragrance emblem combining organic butterfly elegance with a subtle integrated W form that scales cleanly from glass bottles to campaign posters.',
        direction: 'Delicate fine-line upper wing contours balanced against solid warm-cream lower silhouettes and custom flared serif lettering.',
        tools: 'Adobe Illustrator, Adobe Photoshop • Primary Brand Mark, Bottle Etching Lockups, Burgundy & Emerald Colorways.'
      },
      posters: {
        category: 'ADVERTISING POSTERS / KEY VISUALS',
        title: 'WARMTH — Advertising & Campaign Visuals',
        subtitle: 'Commercial fragrance advertising key visuals pairing dramatic studio lighting with merchandise, stationery, and storefront branding.',
        badge: 'Featured Advertising Campaign',
        image: 'assets/images/warmth-bottle-blue.jpg',
        brief: 'Create high-impact advertising visuals engineered to capture immediate attention across print placements, retail displays, and digital campaigns.',
        direction: 'High-contrast spotlighting, deep midnight & crimson palettes, and centered bottle hero composition highlighting the WARMTH butterfly mark.',
        tools: 'Adobe Photoshop, Adobe Illustrator • Key Visual Compositing, Print & Digital Campaign Ratios.',
        gallery: [
          {
            src: 'assets/images/warmth-merch-grid.jpg',
            label: 'Merch & Packaging',
            caption: 'Merchandise & Packaging Suite (Cap, Bag, Shirt, Mug & Bottle)',
            contain: true,
            bg: '#161513'
          },
          {
            src: 'assets/images/warmth-card.jpg',
            label: 'Stationery',
            caption: 'Tartan Green & Cotton-Cream Business Card Mockup'
          },
          {
            src: 'assets/images/warmth-signage.jpg',
            label: 'Storefront Signage',
            caption: 'Circular Wooden Boutique Hanging Sign Mockup'
          },
          {
            src: 'assets/images/warmth-branding.jpg',
            label: 'Campaign Poster',
            caption: 'Crimson Fragrance Campaign Poster — More Than A Fragrance',
            contain: true,
            bg: '#1f0306'
          }
        ]
      },
      social: {
        category: 'SOCIAL MEDIA CREATIVES / DIGITAL',
        title: 'Digital Campaign & Carousel System',
        subtitle: 'Cohesive social media storytelling kits built for visual consistency across Instagram carousels, stories, and promotional posts.',
        badge: 'Concept / Showcase Placeholder',
        image: 'assets/images/studio-showcase.jpg',
        brief: 'Design modular social templates that maintain luxury editorial quality while allowing rapid campaign rollouts.',
        direction: 'Unified grid rhythm, expressive typography callouts, and high-contrast product framing across multi-slide narratives.',
        tools: 'Adobe Photoshop, Adobe Illustrator • Instagram Carousels, Story Motion Frames, Ad Creatives.'
      },
      video: {
        category: 'VIDEO EDITING / PRODUCTION',
        title: 'Brand Film & Commercial Reel',
        subtitle: 'Story-driven editorial cuts, rhythmic pacing, audio-synced transitions, and atmospheric colour grading.',
        badge: 'Concept / Showcase Placeholder',
        image: 'assets/images/hero-visual.jpg',
        brief: 'Transform raw footage into cohesive promotional narratives that elevate brand emotion and retain viewer attention.',
        direction: 'Precision frame pacing, J/L audio cuts, moody LUT grading, and clean title card integration.',
        tools: 'Adobe Premiere Pro, Adobe After Effects • Commercial Edits, Social Cutdowns, Colour Grading.'
      },
      motion: {
        category: 'MOTION GRAPHICS / KINETIC TYPE',
        title: 'Kinetic Title & Brand Motion',
        subtitle: 'Expressive typography in motion, animated identity reveals, and sleek editorial transitions.',
        badge: 'Concept / Showcase Placeholder',
        image: 'assets/images/hero-visual.jpg',
        brief: 'Bring static brand identities to life through custom easing curves, rhythmic motion typography, and sleek logo animations.',
        direction: 'Minimal editorial timing, smooth cubic-bezier motion curves, and clean monochrome/accent composition.',
        tools: 'Adobe After Effects, Adobe Illustrator • Kinetic Typography, Animated Logo Stings, Promo Motion.'
      }
    };

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'posters';
    const data = caseStudies[id] || caseStudies.posters;

    document.getElementById('csCategory').textContent = data.category;
    csTitle.textContent = data.title;
    document.getElementById('csSubtitle').textContent = data.subtitle;
    document.getElementById('csBadge').textContent = data.badge;
    document.getElementById('csImage').src = data.image;
    document.getElementById('csBrief').textContent = data.brief;
    document.getElementById('csDirection').textContent = data.direction;
    document.getElementById('csTools').textContent = data.tools;

    const csGallerySection = document.getElementById('csGallerySection');
    const csGalleryGrid = document.getElementById('csGalleryGrid');
    if (csGallerySection && csGalleryGrid && Array.isArray(data.gallery) && data.gallery.length) {
      csGalleryGrid.innerHTML = '';
      data.gallery.forEach((item) => {
        const col = document.createElement('div');
        col.className = 'col-md-6';

        const card = document.createElement('div');
        card.className = 'project-card';

        const thumbWrap = document.createElement('div');
        thumbWrap.className = 'project-thumb-wrap';
        thumbWrap.style.aspectRatio = '16 / 11';
        if (item.bg) {
          thumbWrap.style.backgroundColor = item.bg;
        }

        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.caption;
        if (item.contain) {
          img.className = 'object-fit-contain';
        }

        const pill = document.createElement('span');
        pill.className = 'project-category-pill';
        pill.textContent = item.label;

        thumbWrap.appendChild(img);
        thumbWrap.appendChild(pill);

        const caption = document.createElement('div');
        caption.className = 'p-3 font-mono-code small';
        caption.style.color = 'var(--text-secondary)';
        caption.textContent = item.caption;

        card.appendChild(thumbWrap);
        card.appendChild(caption);
        col.appendChild(card);
        csGalleryGrid.appendChild(col);
      });
      csGallerySection.classList.remove('d-none');
    }
  }

  /* ------------------------------------------------------------------------
     9. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
