(function () {
  'use strict';

  var DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  var STORAGE_KEY = 'portfolio-theme';
  var state = {
    theme: getInitialTheme(),
    activeSection: 'home',
    mobileOpen: false,
    activeFilter: 'All',
    selectedProjectId: null,
    lastFocusedEl: null,
    previewState: {
      nexaVersion: 'v3.0',
      nexaMode: 'grounded',
      ottoTab: 'clauses',
      slmPrompt: 'upi',
      investifyView: 'market',
      medgemmaLang: 'en',
    },
  };

  /* ========================================================================
     Helpers & Icons
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function svgIcon(name, size) {
    var s = size || 16;
    var base =
      'width="' +
      s +
      '" height="' +
      s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

    switch (name) {
      case 'sun':
        return (
          '<svg ' + base + '>' +
          '<circle cx="12" cy="12" r="4"/>' +
          '<path d="M12 2v2"/><path d="M12 20v2"/>' +
          '<path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/>' +
          '<path d="M2 12h2"/><path d="M20 12h2"/>' +
          '<path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>' +
          '</svg>'
        );
      case 'moon':
        return '<svg ' + base + '><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
      case 'menu':
        return (
          '<svg ' + base + '>' +
          '<line x1="4" x2="20" y1="12" y2="12"/>' +
          '<line x1="4" x2="20" y1="6" y2="6"/>' +
          '<line x1="4" x2="20" y1="18" y2="18"/>' +
          '</svg>'
        );
      case 'x':
        return '<svg ' + base + '><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
      case 'arrow-right':
        return '<svg ' + base + ' class="btn-arrow"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
      case 'arrow-up-right':
        return '<svg ' + base + '><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
      case 'github':
        return (
          '<svg ' + base + '>' +
          '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>' +
          '<path d="M9 18c-4.51 2-5-2-7-2"/>' +
          '</svg>'
        );
      case 'linkedin':
        return (
          '<svg ' + base + '>' +
          '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>' +
          '<rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>' +
          '</svg>'
        );
      case 'mail':
        return (
          '<svg ' + base + '>' +
          '<rect width="20" height="16" x="2" y="4" rx="2"/>' +
          '<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>' +
          '</svg>'
        );
      case 'phone':
        return (
          '<svg ' + base + '>' +
          '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>' +
          '</svg>'
        );
      case 'copy':
        return (
          '<svg ' + base + '>' +
          '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>' +
          '<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>' +
          '</svg>'
        );
      case 'check':
        return '<svg ' + base + '><path d="M20 6 9 17l-5-5"/></svg>';
      case 'calendar':
        return (
          '<svg ' + base + '>' +
          '<path d="M8 2v4"/><path d="M16 2v4"/>' +
          '<rect width="18" height="18" x="3" y="4" rx="2"/>' +
          '<path d="M3 10h18"/>' +
          '</svg>'
        );
      case 'play':
        return '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true" style="margin-left:2px"><polygon points="6 3 20 12 6 21 6 3"/></svg>';
      case 'code':
        return '<svg ' + base + '><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>';
      case 'layers':
        return (
          '<svg ' + base + '>' +
          '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/>' +
          '<path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/>' +
          '<path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>' +
          '</svg>'
        );
      case 'brain':
        return (
          '<svg ' + base + '>' +
          '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/>' +
          '<path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>' +
          '<path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>' +
          '</svg>'
        );
      case 'database':
        return (
          '<svg ' + base + '>' +
          '<ellipse cx="12" cy="5" rx="9" ry="3"/>' +
          '<path d="M3 5V19A9 3 0 0 0 21 19V5"/>' +
          '<path d="M3 12A9 3 0 0 0 21 12"/>' +
          '</svg>'
        );
      case 'cloud':
        return '<svg ' + base + '><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>';
      case 'terminal':
        return '<svg ' + base + '><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>';
      case 'award':
        return (
          '<svg ' + base + '>' +
          '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/>' +
          '<circle cx="12" cy="8" r="6"/>' +
          '</svg>'
        );
      case 'badge-check':
        return (
          '<svg ' + base + '>' +
          '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/>' +
          '<path d="m9 12 2 2 4-4"/>' +
          '</svg>'
        );
      default:
        return '';
    }
  }

  /* ========================================================================
     Theme Management
     ======================================================================== */
  function getInitialTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (e) {
      return 'dark';
    }
  }

  function applyTheme(theme) {
    state.theme = theme;
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {}

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0A0A0A' : '#FFFFFF');
    }
    syncThemeButtons();
  }

  function syncThemeButtons() {
    var isDark = state.theme === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      var moonSlot = btn.querySelector('[data-theme-icon="moon"]');
      var sunSlot = btn.querySelector('[data-theme-icon="sun"]');
      if (moonSlot) {
        moonSlot.className = 'theme-icon-slot ' + (isDark ? 'is-visible' : 'is-hidden');
        moonSlot.setAttribute('aria-hidden', String(!isDark));
      }
      if (sunSlot) {
        sunSlot.className = 'theme-icon-slot ' + (!isDark ? 'is-visible' : 'is-hidden');
        sunSlot.setAttribute('aria-hidden', String(isDark));
      }
    });
  }

  function renderThemeToggleHtml() {
    var isDark = state.theme === 'dark';
    return (
      '<button type="button" data-theme-toggle class="icon-btn pressable" aria-label="' +
      (isDark ? 'Switch to light theme' : 'Switch to dark theme') +
      '" title="' +
      (isDark ? 'Switch to light theme' : 'Switch to dark theme') +
      '">' +
      '<span data-theme-icon="moon" class="theme-icon-slot ' +
      (isDark ? 'is-visible' : 'is-hidden') +
      '" aria-hidden="' +
      String(!isDark) +
      '">' +
      svgIcon('moon', 16) +
      '</span>' +
      '<span data-theme-icon="sun" class="theme-icon-slot ' +
      (!isDark ? 'is-visible' : 'is-hidden') +
      '" aria-hidden="' +
      String(isDark) +
      '">' +
      svgIcon('sun', 16) +
      '</span>' +
      '</button>'
    );
  }

  /* ========================================================================
     Navigation Bar & Scroll-Spy
     ======================================================================== */
  function renderNavbar() {
    var header = document.getElementById('site-header');
    if (!header) return;

    var brandBase = DATA.profile.brandName.replace(/\.$/, '');
    var desktopLinks = DATA.navItems
      .map(function (item) {
        var active = state.activeSection === item.id;
        return (
          '<a href="#' +
          item.id +
          '" data-nav-target="' +
          item.id +
          '" class="nav-link pressable' +
          (active ? ' is-active' : '') +
          '"' +
          (active ? ' aria-current="location"' : '') +
          '>' +
          '<span>' +
          escapeHtml(item.label) +
          '</span>' +
          '<span class="nav-link-bar" aria-hidden="true"></span>' +
          '</a>'
        );
      })
      .join('');

    var mobileLinks = DATA.navItems
      .map(function (item) {
        var active = state.activeSection === item.id;
        return (
          '<a href="#' +
          item.id +
          '" data-nav-target="' +
          item.id +
          '" class="mobile-nav-link pressable' +
          (active ? ' is-active' : '') +
          '"' +
          (active ? ' aria-current="location"' : '') +
          '>' +
          '<span>' +
          escapeHtml(item.label) +
          '</span>' +
          (active ? '<span class="mobile-nav-dot" aria-hidden="true"></span>' : '') +
          '</a>'
        );
      })
      .join('');

    header.innerHTML =
      '<div class="container nav-inner">' +
      '<a href="#home" data-nav-target="home" class="brand-link pressable">' +
      escapeHtml(brandBase) +
      '<span class="brand-dot">.</span></a>' +
      '<nav aria-label="Primary Navigation" class="nav-desktop">' +
      desktopLinks +
      '<div class="nav-theme-divider">' +
      renderThemeToggleHtml() +
      '</div>' +
      '</nav>' +
      '<div class="nav-mobile-controls">' +
      renderThemeToggleHtml() +
      '<button type="button" id="mobile-menu-btn" class="icon-btn pressable" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav-drawer">' +
      svgIcon('menu', 16) +
      '</button>' +
      '</div>' +
      '</div>' +
      '<nav id="mobile-nav-drawer" aria-label="Mobile Navigation" class="mobile-drawer" hidden>' +
      '<div class="container mobile-drawer-inner">' +
      mobileLinks +
      '</div>' +
      '</nav>';
  }

  function updateActiveNav(sectionId) {
    if (state.activeSection === sectionId) return;
    state.activeSection = sectionId;

    document.querySelectorAll('[data-nav-target]').forEach(function (link) {
      var target = link.getAttribute('data-nav-target');
      if (link.classList.contains('brand-link')) return;
      var isActive = target === sectionId;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }

      if (link.classList.contains('mobile-nav-link')) {
        var existingDot = link.querySelector('.mobile-nav-dot');
        if (isActive && !existingDot) {
          var dot = document.createElement('span');
          dot.className = 'mobile-nav-dot';
          dot.setAttribute('aria-hidden', 'true');
          link.appendChild(dot);
        } else if (!isActive && existingDot) {
          existingDot.remove();
        }
      }
    });
  }

  function setMobileMenu(open) {
    state.mobileOpen = open;
    var drawer = document.getElementById('mobile-nav-drawer');
    var btn = document.getElementById('mobile-menu-btn');
    if (drawer) {
      drawer.hidden = !open;
    }
    if (btn) {
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      btn.innerHTML = svgIcon(open ? 'x' : 'menu', 16);
    }
  }

  function scrollToSection(id) {
    var el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function setupScrollTracking() {
    var header = document.getElementById('site-header');
    function onScroll() {
      var y = window.scrollY;
      if (header) {
        header.classList.toggle('is-scrolled', y > 12);
      }
      if (y < 80) {
        updateActiveNav('home');
      }
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if ('IntersectionObserver' in window) {
      var targets = DATA.navItems
        .map(function (item) {
          return document.getElementById(item.id);
        })
        .filter(Boolean);

      var observer = new IntersectionObserver(
        function (entries) {
          if (window.scrollY < 80) {
            updateActiveNav('home');
            return;
          }
          var visible = entries
            .filter(function (entry) {
              return entry.isIntersecting;
            })
            .sort(function (a, b) {
              return b.intersectionRatio - a.intersectionRatio;
            });
          if (visible.length > 0 && visible[0].target.id) {
            updateActiveNav(visible[0].target.id);
          }
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: [0.1, 0.25, 0.5],
        }
      );

      targets.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  /* ========================================================================
     Hero + About Section
     ======================================================================== */
  function renderHero() {
    var sec = document.getElementById('home');
    if (!sec) return;
    var p = DATA.profile;

    var paragraphsHtml = p.about.paragraphs
      .map(function (text) {
        return '<p class="about-copy">' + escapeHtml(text) + '</p>';
      })
      .join('');

    var linkedinHtml = p.linkedinUrl
      ? '<a href="' +
        escapeHtml(p.linkedinUrl) +
        '" target="_blank" rel="noopener noreferrer" class="social-link link-underline">' +
        svgIcon('linkedin', 16) +
        '<span>LinkedIn</span></a>'
      : '<a href="#contact" data-scroll-to="contact" title="LinkedIn URL editable in js/data.js" class="social-link link-underline">' +
        svgIcon('linkedin', 16) +
        '<span>LinkedIn</span></a>';

    var portraitHtml = p.profileImageUrl
      ? '<img src="' + escapeHtml(p.profileImageUrl) + '" alt="' + escapeHtml(p.fullName) + '" class="portrait-img" />'
      : '<div role="img" aria-label="' +
        escapeHtml(p.fullName) +
        ' portrait placeholder" class="portrait-placeholder">' +
        '<div class="portrait-monogram">SS<span class="brand-dot">.</span></div>' +
        '<p class="portrait-name">' +
        escapeHtml(p.fullName) +
        '</p>' +
        '<p class="portrait-sub">XIM University · Class of 2028</p>' +
        '</div>';

    sec.innerHTML =
      '<div class="bg-subtle-grid" aria-hidden="true"></div>' +
      '<div class="container hero-container">' +
      '<div class="hero-grid">' +
      '<div class="hero-left">' +
      '<h1 class="hero-title hero-enter">' +
      escapeHtml(p.headline) +
      '</h1>' +
      '<p class="hero-role hero-enter hero-enter-d1">' +
      escapeHtml(p.professionalTitle) +
      '</p>' +
      '<div id="about" class="about-block hero-enter hero-enter-d2">' +
      '<h2 class="about-heading">' +
      escapeHtml(p.about.heading) +
      '</h2>' +
      paragraphsHtml +
      '</div>' +
      '<div class="hero-socials hero-enter hero-enter-d3">' +
      '<a href="' +
      escapeHtml(p.githubUrl) +
      '" target="_blank" rel="noopener noreferrer" class="social-link link-underline">' +
      svgIcon('github', 16) +
      '<span>GitHub</span></a>' +
      linkedinHtml +
      '<a href="mailto:' +
      escapeHtml(p.email) +
      '" class="social-link social-link-accent link-underline">' +
      svgIcon('mail', 16) +
      '<span>' +
      escapeHtml(p.email) +
      '</span></a>' +
      '</div>' +
      '<div class="hero-ctas hero-enter hero-enter-d4">' +
      '<a href="#projects" data-scroll-to="projects" class="btn-primary pressable">' +
      '<span>Explore My Work</span>' +
      svgIcon('arrow-right', 16) +
      '</a>' +
      '<a href="#contact" data-scroll-to="contact" class="btn-secondary pressable">' +
      '<span>Book a Call</span>' +
      '</a>' +
      '</div>' +
      '</div>' +
      '<div class="hero-right hero-enter hero-enter-d2">' +
      '<div class="portrait-card">' +
      portraitHtml +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  /* ========================================================================
     Experience Section
     ======================================================================== */
  function renderExperience() {
    var sec = document.getElementById('experience');
    if (!sec) return;

    var rowsHtml = DATA.experiences
      .map(function (exp) {
        var bullets = exp.responsibilities
          .map(function (r) {
            return (
              '<li class="bullet-item"><span class="bullet-dot" aria-hidden="true"></span><span>' +
              escapeHtml(r) +
              '</span></li>'
            );
          })
          .join('');

        return (
          '<article class="timeline-row">' +
          '<div class="timeline-meta">' +
          '<div class="timeline-company"><span class="dot-accent" aria-hidden="true"></span><span>' +
          escapeHtml(exp.company) +
          '</span></div>' +
          '<h3 class="timeline-role">' +
          escapeHtml(exp.position) +
          '</h3>' +
          '<div class="timeline-date tabular-nums">' +
          svgIcon('calendar', 14) +
          '<span>' +
          escapeHtml(exp.duration) +
          '</span></div>' +
          '</div>' +
          '<div class="timeline-body">' +
          '<ul class="bullet-list">' +
          bullets +
          '</ul>' +
          '<p class="mono-tags">' +
          escapeHtml(exp.tags.join(' · ')) +
          '</p>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    sec.innerHTML =
      '<div class="container">' +
      '<div class="section-header">' +
      '<h2 class="section-title">Professional Experience.</h2>' +
      '<p class="section-subtitle">Applied research, model fine-tuning, and end-to-end predictive analytics in production-oriented environments.</p>' +
      '</div>' +
      '<div class="timeline-list">' +
      rowsHtml +
      '</div>' +
      '</div>';
  }

  /* ========================================================================
     Projects Section & Minimal Cards
     ======================================================================== */
  function getFilteredProjects() {
    if (state.activeFilter === 'All') return DATA.projects;
    return DATA.projects.filter(function (p) {
      return p.filterCategories.indexOf(state.activeFilter) !== -1;
    });
  }

  function renderProjectCardHtml(project) {
    var resolvedGithub = project.githubUrl || DATA.profile.githubUrl;
    var mediaHtml = '';

    if (project.coverImage) {
      mediaHtml =
        '<div class="project-card-media">' +
        '<img src="' +
        escapeHtml(project.coverImage) +
        '" alt="' +
        escapeHtml(project.coverImageAlt || project.title) +
        '" loading="lazy" class="card-image-zoom" />' +
        '</div>';
    } else if (project.videoUrl) {
      mediaHtml =
        '<div class="project-card-media is-video">' +
        '<video src="' +
        escapeHtml(project.videoUrl) +
        '#t=0.5" muted playsinline preload="metadata" aria-label="' +
        escapeHtml(project.title) +
        ' video preview" class="card-image-zoom"></video>' +
        '<div class="video-play-overlay" aria-hidden="true">' +
        '<span class="video-play-badge">' +
        svgIcon('play', 16) +
        '</span>' +
        '</div>' +
        '</div>';
    }

    var badgesHtml =
      '<span class="project-num tabular-nums">' +
      escapeHtml(project.number) +
      '</span>' +
      (project.isFlagship
        ? '<span class="pill-flagship">' + escapeHtml(project.flagshipLabel || 'Flagship') + '</span>'
        : '') +
      (project.videoUrl ? '<span class="pill-video">Video Demo</span>' : '');

    var ghAria = project.githubIsPlaceholder
      ? project.title + ' GitHub placeholder link'
      : 'Open ' + project.title + ' on GitHub';
    var ghTitle = project.githubIsPlaceholder
      ? 'Editable placeholder — set specific repository URL in js/data.js'
      : 'Open ' + project.title + ' on GitHub';

    return (
      '<article class="project-card hover-lift pressable">' +
      mediaHtml +
      '<div class="project-card-body">' +
      '<div class="project-card-top">' +
      '<div class="project-badges">' +
      badgesHtml +
      '</div>' +
      '<a href="' +
      escapeHtml(resolvedGithub) +
      '" target="_blank" rel="noopener noreferrer" aria-label="' +
      escapeHtml(ghAria) +
      '" title="' +
      escapeHtml(ghTitle) +
      '" class="project-github-btn">' +
      svgIcon('github', 14) +
      '</a>' +
      '</div>' +
      '<button type="button" data-open-project="' +
      escapeHtml(project.id) +
      '" class="project-card-trigger">' +
      '<h3 class="project-card-title">' +
      escapeHtml(project.title) +
      '</h3>' +
      '<p class="project-card-cat">' +
      escapeHtml(project.categoryLabel) +
      '</p>' +
      '<div class="project-card-foot">' +
      '<span>Click to view details</span>' +
      '<span class="project-card-arrow">' +
      svgIcon('arrow-up-right', 14) +
      '</span>' +
      '</div>' +
      '</button>' +
      '</div>' +
      '</article>'
    );
  }

  function renderProjects() {
    var sec = document.getElementById('projects');
    if (!sec) return;

    var tabsHtml = DATA.projectFilters
      .map(function (cat) {
        var selected = state.activeFilter === cat;
        return (
          '<button type="button" role="tab" aria-selected="' +
          String(selected) +
          '" data-filter-cat="' +
          escapeHtml(cat) +
          '" class="filter-tab pressable' +
          (selected ? ' is-selected' : '') +
          '">' +
          '<span>' +
          escapeHtml(cat) +
          '</span>' +
          '<span class="filter-tab-bar" aria-hidden="true"></span>' +
          '</button>'
        );
      })
      .join('');

    var filtered = getFilteredProjects();
    var gridHtml =
      filtered.length > 0
        ? '<div role="tabpanel" aria-label="' +
          escapeHtml(state.activeFilter) +
          ' projects" class="projects-grid">' +
          filtered.map(renderProjectCardHtml).join('') +
          '</div>'
        : '<div class="projects-empty"><p>No projects match this filter yet.</p>' +
          '<button type="button" data-filter-cat="All" class="pressable cert-link" style="margin-top:0.75rem">Show all projects</button></div>';

    sec.innerHTML =
      '<div class="container">' +
      '<div class="projects-topbar">' +
      '<div class="section-header">' +
      '<h2 class="section-title">Things I\'ve Built.</h2>' +
      '<p class="section-subtitle">From intelligent AI systems to data-driven applications, here are some projects I\'ve worked on.</p>' +
      '</div>' +
      '<div role="tablist" aria-label="Filter projects by category" class="filter-tabs">' +
      tabsHtml +
      '</div>' +
      '</div>' +
      gridHtml +
      '</div>';
  }

  /* ========================================================================
     Interactive Previews inside Project Modal
     ======================================================================== */
  function renderPreviewHtml(previewId) {
    var ps = state.previewState;

    if (previewId === 'nexadesk-rag') {
      var v = ps.nexaVersion;
      var grounded = ps.nexaMode === 'grounded';
      return (
        '<div class="preview-card">' +
        '<div class="preview-topbar">' +
        '<span class="preview-title">nexadesk-rag · qwen3.5:4b</span>' +
        '<div class="preview-tabs">' +
        '<button type="button" data-preview-action="nexa-version" data-val="v2.4" class="preview-tab-btn pressable tabular-nums' +
        (v === 'v2.4' ? ' is-active' : '') +
        '">v2.4</button>' +
        '<button type="button" data-preview-action="nexa-version" data-val="v3.0" class="preview-tab-btn pressable tabular-nums' +
        (v === 'v3.0' ? ' is-active' : '') +
        '">v3.0</button>' +
        '</div>' +
        '</div>' +
        '<div class="preview-body">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem">' +
        '<p style="font-size:0.75rem;font-weight:500;color:var(--text-primary)">' +
        (grounded
          ? 'How does token rotation work in ' + v + '?'
          : 'Does it support IBM z/OS mainframe ingestion?') +
        '</p>' +
        '<button type="button" data-preview-action="nexa-toggle-mode" class="preview-tab-btn pressable is-active" style="flex-shrink:0">' +
        (grounded ? 'Test abstention' : 'Reset query') +
        '</button>' +
        '</div>' +
        '<div class="preview-surface">' +
        '<p class="preview-kicker tabular-nums">' +
        (grounded ? 'Grounded Answer · Conf 0.94' : 'Abstained · Conf 0.21') +
        '</p>' +
        '<p class="preview-text">' +
        (grounded
          ? v === 'v3.0'
            ? 'In v3.0, rotating refresh tokens are enabled via auth.rotation_ttl (15m) with zero-downtime key-ring sync across cluster nodes [1][2].'
            : 'In v2.4, enable security.rotate_keys in config.yaml with a 30m grace window before revoking older hashes [1][2].'
          : 'Confidence below retrieval threshold for ' + v + '. Abstained to avoid unsupported claims.') +
        '</p>' +
        '</div>' +
        '<div class="preview-foot"><span>[1] docs/' +
        v +
        '/auth/tokens.md</span><span>BM25 + ChromaDB · RRF</span></div>' +
        '</div>' +
        '</div>'
      );
    }

    if (previewId === 'otto') {
      var tab = ps.ottoTab;
      return (
        '<div class="preview-card">' +
        '<div class="preview-topbar">' +
        '<span class="preview-title">otto · policy inspector</span>' +
        '<div class="preview-tabs">' +
        '<button type="button" data-preview-action="otto-tab" data-val="clauses" class="preview-tab-btn pressable' +
        (tab === 'clauses' ? ' is-active' : '') +
        '">Clauses</button>' +
        '<button type="button" data-preview-action="otto-tab" data-val="summary" class="preview-tab-btn pressable' +
        (tab === 'summary' ? ' is-active' : '') +
        '">Summary</button>' +
        '</div>' +
        '</div>' +
        '<div class="preview-body">' +
        (tab === 'clauses'
          ? '<div style="display:flex;justify-content:space-between;gap:0.75rem;border-bottom:1px solid var(--border-color);padding-bottom:0.75rem">' +
            '<div><p style="font-size:0.75rem;font-weight:500;color:var(--text-primary)">Cancellation Friction (Dark Pattern)</p>' +
            '<p style="margin-top:0.25rem;font-size:11px;color:var(--text-secondary)">Online signup vs. mandatory 14-day written postal notice.</p></div>' +
            '<span style="font-family:var(--font-mono);font-size:10px;color:var(--accent);flex-shrink:0">Flagged</span></div>' +
            '<div style="display:flex;justify-content:space-between;gap:0.75rem">' +
            '<div><p style="font-size:0.75rem;font-weight:500;color:var(--text-primary)">Post-Deletion Telemetry Retention</p>' +
            '<p style="margin-top:0.25rem;font-size:11px;color:var(--text-secondary)">Partner affiliates retain behavioral identifiers after deletion.</p></div>' +
            '<span style="font-family:var(--font-mono);font-size:10px;color:var(--text-secondary);flex-shrink:0">Review</span></div>'
          : '<div class="preview-text">' +
            '<p style="font-weight:500;color:var(--text-primary);margin-bottom:0.35rem">Gemini Plain-English Assessment</p>' +
            '<p>• Auto-renewing annual billing with asymmetric cancellation friction.</p>' +
            '<p>• Behavioral data shared with third-party affiliates beyond account closure.</p>' +
            '</div>') +
        '<div class="preview-foot"><span>Gemini API · Zod Schema</span><span>Risk: Moderate-High</span></div>' +
        '</div>' +
        '</div>'
      );
    }

    if (previewId === 'neural-retail') {
      return (
        '<div class="preview-card">' +
        '<div class="preview-topbar">' +
        '<span class="preview-title">neuralretail-ai · analytics</span>' +
        '<span class="preview-title" style="color:var(--accent);font-size:10px">XGBoost · Prophet</span>' +
        '</div>' +
        '<div class="preview-body">' +
        '<svg viewBox="0 0 280 68" style="width:100%;height:4rem;display:block" aria-hidden="true">' +
        '<path d="M 8 52 L 54 46 L 100 48 L 145 34 L 190 29 L 235 20 L 272 13 L 272 27 L 235 32 L 190 38 L 145 34 Z" fill="var(--accent-soft)"/>' +
        '<polyline fill="none" stroke="var(--text-primary)" stroke-width="1.6" points="8,52 54,46 100,48 145,34"/>' +
        '<polyline fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="3 3" points="145,34 190,29 235,21 272,16"/>' +
        '</svg>' +
        '<div class="preview-grid-3" style="border-top:1px solid var(--border-color);padding-top:0.75rem;font-family:var(--font-mono);font-size:10px">' +
        '<div><p style="color:var(--text-secondary)">Forecast</p><p style="margin-top:2px;font-weight:600;color:var(--text-primary)">Prophet</p></div>' +
        '<div><p style="color:var(--text-secondary)">Churn</p><p style="margin-top:2px;font-weight:600;color:var(--text-primary)">XGBoost</p></div>' +
        '<div><p style="color:var(--text-secondary)">Cohorts</p><p style="margin-top:2px;font-weight:600;color:var(--accent)">RFM Tiers</p></div>' +
        '</div>' +
        '</div>' +
        '</div>'
      );
    }

    if (previewId === 'portfolio-optimizer') {
      return (
        '<div class="preview-card">' +
        '<div class="preview-topbar">' +
        '<span class="preview-title">ga-pso · mean-variance</span>' +
        '<span class="preview-title tabular-nums" style="color:var(--accent);font-size:10px">2021–2026 Backtest</span>' +
        '</div>' +
        '<div class="preview-body">' +
        '<div class="preview-grid-3 tabular-nums" style="font-family:var(--font-mono)">' +
        '<div><p style="font-size:10px;color:var(--text-secondary)">CAGR</p><p style="margin-top:2px;font-size:0.875rem;font-weight:600;color:var(--text-primary)">22.42%</p></div>' +
        '<div><p style="font-size:10px;color:var(--text-secondary)">Sharpe</p><p style="margin-top:2px;font-size:0.875rem;font-weight:600;color:var(--accent)">1.48</p></div>' +
        '<div><p style="font-size:10px;color:var(--text-secondary)">Tests</p><p style="margin-top:2px;font-size:0.875rem;font-weight:600;color:var(--text-primary)">199 / 199</p></div>' +
        '</div>' +
        '<svg viewBox="0 0 280 62" style="width:100%;height:3.5rem;display:block" aria-hidden="true">' +
        '<polyline fill="none" stroke="var(--text-secondary)" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="3 3" points="8,54 64,49 120,44 176,40 232,35 272,30"/>' +
        '<polyline fill="none" stroke="var(--accent)" stroke-width="1.8" points="8,54 64,45 120,37 176,27 232,19 272,10"/>' +
        '</svg>' +
        '</div>' +
        '</div>'
      );
    }

    if (previewId === 'personal-finance-slm') {
      var prompt = ps.slmPrompt;
      return (
        '<div class="preview-card">' +
        '<div class="preview-topbar">' +
        '<span class="preview-title">gemma-3-1b · offline sqlite</span>' +
        '<span class="preview-title" style="color:var(--accent);font-size:10px">llama.cpp</span>' +
        '</div>' +
        '<div class="preview-body">' +
        '<div class="preview-grid-2 tabular-nums">' +
        '<div><p style="font-family:var(--font-mono);font-size:10px;color:var(--text-secondary)">Income</p><p style="margin-top:2px;font-family:var(--font-display);font-size:1.125rem;font-weight:700;color:var(--text-primary)">₹1,18,500</p></div>' +
        '<div><p style="font-family:var(--font-mono);font-size:10px;color:var(--text-secondary)">Expenses</p><p style="margin-top:2px;font-family:var(--font-display);font-size:1.125rem;font-weight:700;color:var(--accent)">₹42,380</p></div>' +
        '</div>' +
        '<div class="tabular-nums" style="display:flex;flex-direction:column;gap:0.45rem;font-size:0.75rem">' +
        '<div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">UPI · Groceries</span><span style="font-family:var(--font-mono);font-weight:500">-₹640</span></div>' +
        '<div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">SIP · Index Fund</span><span style="font-family:var(--font-mono);font-weight:500">₹10,000</span></div>' +
        '<div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">NEFT · Monthly Rent</span><span style="font-family:var(--font-mono);font-weight:500">-₹18,000</span></div>' +
        '</div>' +
        '<div style="border-top:1px solid var(--border-color);padding-top:0.75rem">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.35rem">' +
        '<span style="font-family:var(--font-mono);font-size:10px;color:var(--text-secondary)">On-Device Assistant</span>' +
        '<div class="preview-tabs">' +
        '<button type="button" data-preview-action="slm-prompt" data-val="upi" class="preview-tab-btn pressable' +
        (prompt === 'upi' ? ' is-active' : '') +
        '">UPI</button>' +
        '<button type="button" data-preview-action="slm-prompt" data-val="sip" class="preview-tab-btn pressable' +
        (prompt === 'sip' ? ' is-active' : '') +
        '">SIP/EMI</button>' +
        '</div>' +
        '</div>' +
        '<p class="preview-text tabular-nums" style="font-size:11px">' +
        (prompt === 'upi'
          ? 'UPI spend is ₹14,210 across 19 transactions — processed locally with zero cloud calls.'
          : 'SIP (₹10,000) and EMI (₹4,250) remain within your ₹18,000 monthly allocation.') +
        '</p>' +
        '</div>' +
        '</div>' +
        '</div>'
      );
    }

    if (previewId === 'investify-ai') {
      var view = ps.investifyView;
      var candles = [
        { x: 24, y: 34, h: 16, wt: 26, wb: 56, bull: true },
        { x: 64, y: 28, h: 14, wt: 20, wb: 48, bull: true },
        { x: 104, y: 32, h: 12, wt: 25, wb: 50, bull: false },
        { x: 144, y: 22, h: 18, wt: 15, wb: 46, bull: true },
        { x: 184, y: 26, h: 10, wt: 20, wb: 42, bull: false },
        { x: 224, y: 14, h: 18, wt: 8, wb: 38, bull: true },
        { x: 260, y: 10, h: 14, wt: 5, wb: 30, bull: true },
      ];
      var svgCandles = candles
        .map(function (c) {
          var stroke = c.bull ? 'var(--accent)' : 'var(--text-secondary)';
          var fill = c.bull ? 'var(--accent)' : 'var(--text-secondary)';
          return (
            '<line x1="' + c.x + '" y1="' + c.wt + '" x2="' + c.x + '" y2="' + c.wb + '" stroke="' + stroke + '" stroke-width="1.2"/>' +
            '<rect x="' + (c.x - 5) + '" y="' + c.y + '" width="10" height="' + c.h + '" rx="1.5" fill="' + fill + '"/>'
          );
        })
        .join('');

      return (
        '<div class="preview-card">' +
        '<div class="preview-topbar">' +
        '<span class="preview-title">investify-ai · nse/bse</span>' +
        '<div class="preview-tabs">' +
        '<button type="button" data-preview-action="investify-view" data-val="market" class="preview-tab-btn pressable' +
        (view === 'market' ? ' is-active' : '') +
        '">Candles</button>' +
        '<button type="button" data-preview-action="investify-view" data-val="ai" class="preview-tab-btn pressable' +
        (view === 'ai' ? ' is-active' : '') +
        '">Llama 3</button>' +
        '</div>' +
        '</div>' +
        '<div class="preview-body">' +
        (view === 'market'
          ? '<div class="tabular-nums" style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.75rem">' +
            '<span style="font-weight:600;color:var(--text-primary)">NIFTY 50 · Paper Wallet</span>' +
            '<span style="color:var(--accent)">₹10,00,000 Virtual</span></div>' +
            '<svg viewBox="0 0 280 68" style="width:100%;height:4rem;display:block" aria-hidden="true">' +
            svgCandles +
            '</svg>'
          : '<div class="preview-surface">' +
            '<p class="preview-kicker">Groq · Llama 3 Stock Brief</p>' +
            '<p class="preview-text">RSI (58.4) and 20-EMA crossover align with positive institutional volume across NSE large-caps.</p>' +
            '</div>' +
            '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:10px;color:var(--text-secondary)">' +
            '<span>Google News RSS Scanner</span><span style="color:var(--accent)">Bullish Signal</span></div>') +
        '<div class="preview-foot"><span>WebSocket · FastAPI</span><span>Google Cloud Run</span></div>' +
        '</div>' +
        '</div>'
      );
    }

    if (previewId === 'medgemma-medical-ai') {
      var lang = ps.medgemmaLang;
      var mods = ['Chest X-Ray', 'Brain MRI', 'Dermatology', 'Ophthalmology', 'Dental YOLO', 'EHR SOAP']
        .map(function (m) {
          return '<div class="preview-chip">' + escapeHtml(m) + '</div>';
        })
        .join('');

      return (
        '<div class="preview-card">' +
        '<div class="preview-topbar">' +
        '<span class="preview-title">medgemma-4b · 6 modalities</span>' +
        '<div class="preview-tabs">' +
        '<button type="button" data-preview-action="medgemma-lang" data-val="en" class="preview-tab-btn pressable' +
        (lang === 'en' ? ' is-active' : '') +
        '">EN</button>' +
        '<button type="button" data-preview-action="medgemma-lang" data-val="hi" class="preview-tab-btn pressable' +
        (lang === 'hi' ? ' is-active' : '') +
        '">HI</button>' +
        '</div>' +
        '</div>' +
        '<div class="preview-body">' +
        '<div class="preview-grid-3">' +
        mods +
        '</div>' +
        '<div class="preview-surface">' +
        '<p class="preview-kicker">' +
        (lang === 'en' ? 'IndicTrans2 · Clinical Output' : 'IndicTrans2 · हिंदी अनुवाद') +
        '</p>' +
        '<p class="preview-text">' +
        (lang === 'en'
          ? 'Structured SOAP summary, bounding-box dental labels, ReportLab A4 PDF, and Web Speech readout ready.'
          : 'संरचित SOAP सारांश, डेंटल बाउंडिंग-बॉक्स लेबल, A4 PDF रिपोर्ट और वॉइस रीडआउट तैयार है।') +
        '</p>' +
        '</div>' +
        '<div class="preview-foot"><span>FastAPI · MongoDB Audit</span><span>ReportLab PDF · Speech API</span></div>' +
        '</div>' +
        '</div>'
      );
    }

    return '';
  }

  /* ========================================================================
     Project Detail Modal
     ======================================================================== */
  function openProjectModal(projectId, triggerEl) {
    var project = DATA.projects.find(function (p) {
      return p.id === projectId;
    });
    if (!project) return;

    state.selectedProjectId = projectId;
    state.lastFocusedEl = triggerEl || document.activeElement;
    document.body.style.overflow = 'hidden';

    renderModal(project);

    var shell = document.getElementById('project-modal-shell');
    if (shell) {
      requestAnimationFrame(function () {
        shell.classList.add('is-open');
      });
    }

    var closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) {
      window.setTimeout(function () {
        closeBtn.focus();
      }, 20);
    }
  }

  function closeProjectModal() {
    var root = document.getElementById('project-modal-root');
    if (!state.selectedProjectId) return;

    var shell = document.getElementById('project-modal-shell');
    if (shell) {
      var video = shell.querySelector('video');
      if (video) {
        video.pause();
      }
      shell.classList.remove('is-open');
    }

    state.selectedProjectId = null;
    document.body.style.overflow = '';

    var returnFocusTo = state.lastFocusedEl;
    state.lastFocusedEl = null;

    window.setTimeout(function () {
      if (root && !state.selectedProjectId) {
        root.innerHTML = '';
      }
      if (returnFocusTo && typeof returnFocusTo.focus === 'function') {
        returnFocusTo.focus();
      }
    }, 180);
  }

  function renderModal(project) {
    var root = document.getElementById('project-modal-root');
    if (!root) return;

    var resolvedGithub = project.githubUrl || DATA.profile.githubUrl;
    var ghTitle = project.githubIsPlaceholder
      ? 'Editable placeholder — set specific repository URL in js/data.js'
      : 'Open ' + project.title + ' on GitHub';

    var featuresHtml = project.features
      .map(function (f) {
        return (
          '<li class="modal-feature-item"><span class="bullet-dot" aria-hidden="true"></span><span>' +
          escapeHtml(f) +
          '</span></li>'
        );
      })
      .join('');

    var stackHtml = project.groupedTechStack
      ? project.groupedTechStack
          .map(function (g) {
            return (
              '<p class="modal-stack-group"><strong>' +
              escapeHtml(g.group) +
              ':</strong> ' +
              escapeHtml(g.items.join(' · ')) +
              '</p>'
            );
          })
          .join('')
      : '<p class="modal-stack-group">' + escapeHtml(project.techStack.join(' · ')) + '</p>';

    var videoHtml = project.videoUrl
      ? '<div class="modal-media-box is-video">' +
        '<video src="' +
        escapeHtml(project.videoUrl) +
        '" controls autoplay playsinline preload="metadata">' +
        'Your browser does not support embedded demo video playback.</video></div>'
      : '';

    var coverHtml = project.coverImage
      ? '<div class="modal-media-box"><img src="' +
        escapeHtml(project.coverImage) +
        '" alt="' +
        escapeHtml(project.coverImageAlt || project.title) +
        '"/></div>'
      : '';

    var liveDemoHtml = '';
    if (project.liveDemoEnabled) {
      if (project.liveDemoUrl) {
        liveDemoHtml =
          '<a href="' +
          escapeHtml(project.liveDemoUrl) +
          '" target="_blank" rel="noopener noreferrer" class="btn-modal-secondary pressable">' +
          '<span>Live Demo</span>' +
          svgIcon('arrow-up-right', 14) +
          '</a>';
      } else {
        liveDemoHtml =
          '<button type="button" id="modal-demo-hint-btn" aria-expanded="false" class="btn-modal-secondary pressable btn-muted">' +
          '<span>Live Demo</span>' +
          svgIcon('arrow-up-right', 14) +
          '</button>';
      }
    }

    root.innerHTML =
      '<div id="project-modal-shell" role="dialog" aria-modal="true" aria-labelledby="project-modal-title-' +
      escapeHtml(project.id) +
      '" class="modal-shell">' +
      '<div class="modal-backdrop" data-modal-close aria-hidden="true"></div>' +
      '<div class="modal-panel">' +
      '<div class="modal-header">' +
      '<div>' +
      '<div class="modal-meta">' +
      '<span class="project-num tabular-nums">' +
      escapeHtml(project.number) +
      '</span>' +
      '<span class="modal-divider-v" aria-hidden="true"></span>' +
      '<span class="modal-cat">' +
      escapeHtml(project.categoryLabel) +
      '</span>' +
      (project.isFlagship
        ? '<span class="pill-flagship">' + escapeHtml(project.flagshipLabel || 'Flagship Project') + '</span>'
        : '') +
      '</div>' +
      '<h3 id="project-modal-title-' +
      escapeHtml(project.id) +
      '" class="modal-title">' +
      escapeHtml(project.title) +
      '</h3>' +
      '</div>' +
      '<button type="button" id="modal-close-btn" data-modal-close aria-label="Close project details" class="icon-btn pressable">' +
      svgIcon('x', 16) +
      '</button>' +
      '</div>' +
      '<div class="modal-grid">' +
      '<div class="modal-col modal-left">' +
      '<p class="modal-desc">' +
      escapeHtml(project.description) +
      '</p>' +
      (project.metricsDisclaimer
        ? '<p class="modal-disclaimer">* ' + escapeHtml(project.metricsDisclaimer) + '</p>'
        : '') +
      '<div class="modal-subblock">' +
      '<p class="modal-label">Key Features</p>' +
      '<ul style="display:flex;flex-direction:column;gap:0.5rem">' +
      featuresHtml +
      '</ul>' +
      '</div>' +
      '<div class="modal-subblock">' +
      '<p class="modal-label">Technology Stack</p>' +
      '<div style="display:flex;flex-direction:column;gap:0.35rem">' +
      stackHtml +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="modal-col modal-right">' +
      videoHtml +
      coverHtml +
      '<div id="modal-preview-slot">' +
      renderPreviewHtml(project.previewId) +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="modal-footer">' +
      '<div class="modal-actions-row">' +
      '<div class="modal-actions-left">' +
      '<a href="' +
      escapeHtml(resolvedGithub) +
      '" target="_blank" rel="noopener noreferrer" title="' +
      escapeHtml(ghTitle) +
      '" class="btn-modal-primary pressable">' +
      svgIcon('github', 14) +
      '<span>' +
      (project.githubIsPlaceholder ? 'GitHub (Placeholder)' : 'View on GitHub') +
      '</span>' +
      svgIcon('arrow-up-right', 14) +
      '</a>' +
      liveDemoHtml +
      '</div>' +
      '<button type="button" data-modal-close class="modal-close-text pressable">Close (Esc)</button>' +
      '</div>' +
      '<p id="modal-demo-hint-text" class="hint-note" hidden>Set <code>liveDemoUrl</code> in <code>js/data.js</code> when deployed.</p>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  function refreshModalPreview() {
    if (!state.selectedProjectId) return;
    var project = DATA.projects.find(function (p) {
      return p.id === state.selectedProjectId;
    });
    var slot = document.getElementById('modal-preview-slot');
    if (project && slot) {
      slot.innerHTML = renderPreviewHtml(project.previewId);
    }
  }

  /* ========================================================================
     Skills, Achievements, Certifications, Contact, Footer
     ======================================================================== */
  function renderSkills() {
    var sec = document.getElementById('skills');
    if (!sec) return;

    var cells = DATA.skillCategories
      .map(function (cat) {
        var tags = cat.skills
          .map(function (skill) {
            return '<span class="skill-tag">' + escapeHtml(skill) + '</span>';
          })
          .join('');
        return (
          '<div class="skill-cell">' +
          '<div class="skill-head"><span class="skill-icon">' +
          svgIcon(cat.iconName, 16) +
          '</span><h3 class="skill-title">' +
          escapeHtml(cat.title) +
          '</h3></div>' +
          '<div class="skill-tags">' +
          tags +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    sec.innerHTML =
      '<div class="container">' +
      '<div class="section-header">' +
      '<h2 class="section-title">My Technical Toolkit.</h2>' +
      '<p class="section-subtitle">Core languages, machine learning frameworks, vector stores, and deployment tools I use to take AI systems from research to production.</p>' +
      '</div>' +
      '<div class="skills-matrix">' +
      cells +
      '</div>' +
      '</div>';
  }

  function renderAchievements() {
    var sec = document.getElementById('achievements');
    if (!sec) return;

    var cards = DATA.achievements
      .map(function (item) {
        return (
          '<div class="achievement-card">' +
          '<div class="achievement-inner">' +
          '<div class="achievement-left">' +
          '<span class="text-accent" style="margin-top:0.2rem;flex-shrink:0">' +
          svgIcon('award', 18) +
          '</span>' +
          '<div>' +
          '<span class="achievement-event tabular-nums">' +
          escapeHtml(item.event) +
          ' · ' +
          escapeHtml(item.year) +
          '</span>' +
          '<h3 class="achievement-title">' +
          escapeHtml(item.title) +
          '</h3>' +
          '<p class="achievement-desc">' +
          escapeHtml(item.description) +
          '</p>' +
          '</div>' +
          '</div>' +
          '<span class="badge-pill">Finalist</span>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    sec.innerHTML =
      '<div class="container">' +
      '<div class="section-header"><h2 class="section-title">Achievements.</h2></div>' +
      '<div style="display:grid;gap:1rem">' +
      cards +
      '</div>' +
      '</div>';
  }

  function renderCertifications() {
    var sec = document.getElementById('certifications');
    if (!sec) return;

    var cards = DATA.certifications
      .map(function (cert) {
        var linkBlock = cert.certificateUrl
          ? '<div class="cert-link-wrap"><a href="' +
            escapeHtml(cert.certificateUrl) +
            '" target="_blank" rel="noopener noreferrer" class="cert-link link-underline pressable">' +
            '<span>View Credential</span>' +
            svgIcon('arrow-up-right', 14) +
            '</a></div>'
          : '';

        return (
          '<div class="cert-card hover-lift">' +
          '<div>' +
          '<div class="cert-top"><span class="text-accent">' +
          svgIcon('badge-check', 18) +
          '</span>' +
          (cert.year ? '<span class="cert-year tabular-nums">' + escapeHtml(cert.year) + '</span>' : '') +
          '</div>' +
          '<h3 class="cert-title">' +
          escapeHtml(cert.title) +
          '</h3>' +
          '<p class="cert-issuer">' +
          escapeHtml(cert.issuer) +
          '</p>' +
          '</div>' +
          linkBlock +
          '</div>'
        );
      })
      .join('');

    sec.innerHTML =
      '<div class="container">' +
      '<div class="section-header"><h2 class="section-title">Certifications &amp; Continuous Learning.</h2></div>' +
      '<div class="certs-grid">' +
      cards +
      '</div>' +
      '</div>';
  }

  function renderContact() {
    var sec = document.getElementById('contact');
    if (!sec) return;
    var p = DATA.profile;

    var linkedinAction = p.linkedinUrl
      ? '<a href="' +
        escapeHtml(p.linkedinUrl) +
        '" target="_blank" rel="noopener noreferrer" class="btn-secondary pressable">' +
        svgIcon('linkedin', 16) +
        '<span>LinkedIn</span>' +
        svgIcon('arrow-up-right', 14) +
        '</a>'
      : '<button type="button" id="contact-linkedin-btn" aria-expanded="false" class="btn-secondary btn-muted pressable">' +
        svgIcon('linkedin', 16) +
        '<span>LinkedIn (Editable URL)</span>' +
        '</button>';

    sec.innerHTML =
      '<div class="container">' +
      '<div class="section-header">' +
      '<h2 class="section-title">' +
      escapeHtml(p.contact.heading) +
      '</h2>' +
      '<p class="section-subtitle">' +
      escapeHtml(p.contact.description) +
      '</p>' +
      '</div>' +
      '<div class="contact-grid">' +
      '<div class="contact-left contact-rows">' +
      '<div class="contact-row">' +
      '<p class="contact-label">Email</p>' +
      '<div class="contact-email-line">' +
      '<a href="mailto:' +
      escapeHtml(p.email) +
      '" class="contact-value-link link-underline">' +
      '<span class="text-accent" style="display:inline-flex">' +
      svgIcon('mail', 16) +
      '</span><span>' +
      escapeHtml(p.email) +
      '</span></a>' +
      '<button type="button" id="copy-email-btn" aria-live="polite" class="copy-btn pressable">' +
      svgIcon('copy', 12) +
      '<span>Copy Email</span></button>' +
      '</div>' +
      '</div>' +
      '<div class="contact-row">' +
      '<p class="contact-label">Phone</p>' +
      '<a href="tel:' +
      escapeHtml(p.phone.replace(/\s+/g, '')) +
      '" class="contact-value-link link-underline tabular-nums" style="margin-top:0.375rem">' +
      '<span class="text-accent" style="display:inline-flex">' +
      svgIcon('phone', 16) +
      '</span><span>' +
      escapeHtml(p.phone) +
      '</span></a>' +
      '</div>' +
      '</div>' +
      '<div class="contact-right">' +
      '<div>' +
      '<h3 class="contact-right-title">Connect Directly</h3>' +
      '<p class="contact-right-desc">Open to AI/ML engineering roles, research collaborations, and full-stack intelligent systems projects.</p>' +
      '</div>' +
      '<div>' +
      '<div class="contact-actions">' +
      '<a href="mailto:' +
      escapeHtml(p.email) +
      '" class="btn-primary pressable">' +
      svgIcon('mail', 16) +
      '<span>Email Me</span></a>' +
      '<a href="' +
      escapeHtml(p.githubUrl) +
      '" target="_blank" rel="noopener noreferrer" class="btn-secondary pressable">' +
      svgIcon('github', 16) +
      '<span>GitHub</span>' +
      svgIcon('arrow-up-right', 14) +
      '</a>' +
      linkedinAction +
      '</div>' +
      '<p id="contact-linkedin-hint" class="hint-note" hidden>Set <code>linkedinUrl</code> in <code>js/data.js</code> to enable your LinkedIn profile link.</p>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  function renderFooter() {
    var footer = document.getElementById('site-footer');
    if (!footer) return;
    var p = DATA.profile;
    var year = new Date().getFullYear();

    var linkedinLink = p.linkedinUrl
      ? '<a href="' +
        escapeHtml(p.linkedinUrl) +
        '" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="footer-link link-underline">' +
        svgIcon('linkedin', 14) +
        '<span>LinkedIn</span></a>'
      : '<a href="#contact" data-scroll-to="contact" aria-label="LinkedIn" title="Configure LinkedIn URL in js/data.js" class="footer-link link-underline">' +
        svgIcon('linkedin', 14) +
        '<span>LinkedIn</span></a>';

    footer.innerHTML =
      '<div class="container footer-inner">' +
      '<div class="footer-left">' +
      '<p class="footer-credit">Designed &amp; Built by ' +
      escapeHtml(p.fullName) +
      '.</p>' +
      '<span class="footer-sep" aria-hidden="true">·</span>' +
      '<p class="footer-year tabular-nums">© ' +
      year +
      ' ' +
      escapeHtml(p.fullName) +
      '</p>' +
      '</div>' +
      '<div class="footer-links">' +
      '<a href="' +
      escapeHtml(p.githubUrl) +
      '" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="footer-link link-underline">' +
      svgIcon('github', 14) +
      '<span>GitHub</span></a>' +
      linkedinLink +
      '<a href="mailto:' +
      escapeHtml(p.email) +
      '" aria-label="Email" class="footer-link footer-link-accent link-underline">' +
      svgIcon('mail', 14) +
      '<span>Email</span></a>' +
      '</div>' +
      '</div>';
  }

  /* ========================================================================
     Event Delegation
     ======================================================================== */
  var copyTimer = null;

  function copyEmailToClipboard(btn) {
    var email = DATA.profile.email;

    function showCopied() {
      if (copyTimer) window.clearTimeout(copyTimer);
      btn.innerHTML = '<span class="text-accent" style="display:inline-flex">' + svgIcon('check', 12) + '</span><span>Copied</span>';
      copyTimer = window.setTimeout(function () {
        btn.innerHTML = svgIcon('copy', 12) + '<span>Copy Email</span>';
      }, 2200);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(showCopied)
        .catch(function () {
          fallbackCopy(email);
          showCopied();
        });
    } else {
      fallbackCopy(email);
      showCopied();
    }
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(textarea);
  }

  function bindGlobalEvents() {
    document.addEventListener('click', function (e) {
      var target = e.target;
      if (!(target instanceof Element)) return;

      // Theme toggle
      if (target.closest('[data-theme-toggle]')) {
        applyTheme(state.theme === 'dark' ? 'light' : 'dark');
        return;
      }

      // Mobile menu button
      if (target.closest('#mobile-menu-btn')) {
        setMobileMenu(!state.mobileOpen);
        return;
      }

      // Navbar anchor links
      var navLink = target.closest('[data-nav-target]');
      if (navLink) {
        e.preventDefault();
        var navId = navLink.getAttribute('data-nav-target');
        setMobileMenu(false);
        updateActiveNav(navId);
        scrollToSection(navId);
        return;
      }

      // Generic smooth-scroll links
      var scrollLink = target.closest('[data-scroll-to]');
      if (scrollLink) {
        e.preventDefault();
        scrollToSection(scrollLink.getAttribute('data-scroll-to'));
        return;
      }

      // Project category filters
      var filterBtn = target.closest('[data-filter-cat]');
      if (filterBtn) {
        state.activeFilter = filterBtn.getAttribute('data-filter-cat') || 'All';
        renderProjects();
        return;
      }

      // Open project modal
      var openBtn = target.closest('[data-open-project]');
      if (openBtn) {
        openProjectModal(openBtn.getAttribute('data-open-project'), openBtn);
        return;
      }

      // Close project modal
      if (target.closest('[data-modal-close]')) {
        closeProjectModal();
        return;
      }

      // Modal live demo editable hint
      var demoHintBtn = target.closest('#modal-demo-hint-btn');
      if (demoHintBtn) {
        var hint = document.getElementById('modal-demo-hint-text');
        if (hint) {
          var nextHidden = !hint.hidden;
          hint.hidden = nextHidden;
          demoHintBtn.setAttribute('aria-expanded', String(!nextHidden));
        }
        return;
      }

      // Interactive preview controls inside modal
      var previewBtn = target.closest('[data-preview-action]');
      if (previewBtn) {
        var action = previewBtn.getAttribute('data-preview-action');
        var val = previewBtn.getAttribute('data-val');
        if (action === 'nexa-version' && val) state.previewState.nexaVersion = val;
        if (action === 'nexa-toggle-mode') {
          state.previewState.nexaMode = state.previewState.nexaMode === 'grounded' ? 'abstain' : 'grounded';
        }
        if (action === 'otto-tab' && val) state.previewState.ottoTab = val;
        if (action === 'slm-prompt' && val) state.previewState.slmPrompt = val;
        if (action === 'investify-view' && val) state.previewState.investifyView = val;
        if (action === 'medgemma-lang' && val) state.previewState.medgemmaLang = val;
        refreshModalPreview();
        return;
      }

      // Copy email
      var copyBtn = target.closest('#copy-email-btn');
      if (copyBtn) {
        copyEmailToClipboard(copyBtn);
        return;
      }

      // Contact LinkedIn editable hint
      var liBtn = target.closest('#contact-linkedin-btn');
      if (liBtn) {
        var liHint = document.getElementById('contact-linkedin-hint');
        if (liHint) {
          var hide = !liHint.hidden;
          liHint.hidden = hide;
          liBtn.setAttribute('aria-expanded', String(!hide));
        }
      }
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.selectedProjectId) {
          closeProjectModal();
        } else if (state.mobileOpen) {
          setMobileMenu(false);
        }
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768 && state.mobileOpen) {
        setMobileMenu(false);
      }
    });
  }

  /* ========================================================================
     Boot
     ======================================================================== */
  function init() {
    renderNavbar();
    renderHero();
    renderExperience();
    renderProjects();
    renderSkills();
    renderAchievements();
    renderCertifications();
    renderContact();
    renderFooter();
    applyTheme(state.theme);
    setupScrollTracking();
    bindGlobalEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
