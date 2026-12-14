/* ==========================================================================
   髙田屋珈琲 共通スクリプト
   - スクロール表示アニメーション (Slideflow互換)
   - SPハンバーガーメニュー開閉
   - 固定座標セクションのレスポンシブスケーリング (320px〜1920px横スクロール防止)
   ========================================================================== */
(function () {
  'use strict';

  // 1. Responsive scaling for fixed-coordinate Slideflow sections
  //    - PC view (design width 1280.126px): scales smoothly when viewport is 769px..1280px
  //    - SP view (design width 428px): scales smoothly when viewport is < 428px, centers at 428px..768px
  function applyResponsiveScale() {
    var vw = document.documentElement.clientWidth;

    // PC fixed sections
    var pcSections = document.querySelectorAll('.pc-view .sf-fixed-section');
    var pcScale = vw < 1280.126 && vw > 768 ? vw / 1280.126 : 1;
    pcSections.forEach(function (sec) {
      var origH = parseFloat(sec.getAttribute('data-orig-height'));
      var wrapper = sec.querySelector('.contentWrapper');
      if (!wrapper) return;

      if (pcScale < 1) {
        if (origH) {
          sec.style.height = (origH * pcScale) + 'px';
        }
        wrapper.style.transform = 'scale(' + pcScale + ')';
        wrapper.style.transformOrigin = 'top left';
        wrapper.style.marginLeft = '0';
        wrapper.style.marginRight = '0';
        if (origH) {
          wrapper.style.height = origH + 'px';
        }
      } else {
        if (origH) {
          sec.style.height = origH + 'px';
        }
        wrapper.style.transform = '';
        wrapper.style.transformOrigin = '';
        wrapper.style.marginLeft = 'auto';
        wrapper.style.marginRight = 'auto';
        wrapper.style.height = '';
      }
    });

    // PC hero overlay wrapper
    var pcHeroOverlay = document.querySelector('.pc-view .sf-hero-overlay');
    if (pcHeroOverlay) {
      if (pcScale < 1) {
        pcHeroOverlay.style.transform = 'translate(-50%, -50%) scale(' + pcScale + ')';
        pcHeroOverlay.style.top = (100 * pcScale) + 'px';
      } else {
        pcHeroOverlay.style.transform = 'translate(-50%, -50%)';
        pcHeroOverlay.style.top = '100px';
      }
    }

    // SP fixed sections
    var spSections = document.querySelectorAll('.sp-view .sf-fixed-section');
    var spScale = vw < 428 ? vw / 428 : 1;
    spSections.forEach(function (sec) {
      var origH = parseFloat(sec.getAttribute('data-orig-height'));
      var wrapper = sec.querySelector('.contentWrapper');
      if (!wrapper) return;

      if (spScale < 1) {
        if (origH) {
          sec.style.height = (origH * spScale) + 'px';
        }
        wrapper.style.transform = 'scale(' + spScale + ')';
        wrapper.style.transformOrigin = 'top left';
        wrapper.style.marginLeft = '0';
        wrapper.style.marginRight = '0';
        if (origH) {
          wrapper.style.height = origH + 'px';
        }
      } else {
        if (origH) {
          sec.style.height = origH + 'px';
        }
        wrapper.style.transform = '';
        wrapper.style.transformOrigin = '';
        wrapper.style.marginLeft = 'auto';
        wrapper.style.marginRight = 'auto';
        wrapper.style.height = '';
      }
    });

    // SP hero overlay wrapper
    var spHeroOverlay = document.querySelector('.sp-view .sf-hero-overlay');
    if (spHeroOverlay) {
      if (spScale < 1) {
        spHeroOverlay.style.transform = 'translate(-50%, -50%) scale(' + spScale + ')';
        spHeroOverlay.style.top = (100 * spScale) + 'px';
      } else {
        spHeroOverlay.style.transform = 'translate(-50%, -50%)';
        spHeroOverlay.style.top = '100px';
      }
    }
  }

  // 2. Scroll reveal matching Slideflow behavior
  function revealVisibleSections() {
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    var winH = window.innerHeight;
    var sections = document.querySelectorAll('section.hide');
    sections.forEach(function (sec) {
      var rect = sec.getBoundingClientRect();
      // Skip hidden view (display:none)
      if (rect.width === 0 && rect.height === 0) return;
      var top = rect.top + scrollTop;
      var offset = sec.offsetHeight > 100 ? 100 : 0;
      if (scrollTop > top - winH + offset) {
        sec.classList.remove('hide');
        sec.classList.add('show');
      }
    });
  }

  // 3. Mobile Hamburger Menu
  function initMobileMenu() {
    var toggleBtn = document.querySelector('.js-menu-show');
    var menuContent = document.querySelector('.js-menu-content');
    var menuIcon = document.querySelector('.js-menu-icon');
    if (!toggleBtn || !menuContent || !menuIcon) return;

    var isOpen = false;
    function setMenuState(open) {
      isOpen = open;
      toggleBtn.setAttribute('aria-expanded', String(open));
      if (open) {
        document.body.style.overflow = 'hidden';
        menuContent.classList.add('is-open');
        menuIcon.classList.add('menu-icon-state-hide');
      } else {
        document.body.style.overflow = '';
        menuContent.classList.remove('is-open');
        menuIcon.classList.remove('menu-icon-state-hide');
      }
    }

    toggleBtn.addEventListener('click', function () {
      setMenuState(!isOpen);
    });

    menuContent.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuState(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) {
        setMenuState(false);
      }
    });
  }

  // 4. Smooth anchor scroll for in-page links
  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyResponsiveScale();
    revealVisibleSections();
    initMobileMenu();
    initSmoothScroll();
  });

  window.addEventListener('load', function () {
    applyResponsiveScale();
    revealVisibleSections();
  });

  window.addEventListener('resize', function () {
    applyResponsiveScale();
    revealVisibleSections();
  });

  window.addEventListener('scroll', revealVisibleSections, { passive: true });
})();
