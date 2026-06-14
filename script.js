/* ============================================
   Music Preference Analysis — JavaScript
   ============================================ */

(function () {
  'use strict';

  // --- Constants ---
  const VALID_USERNAME = 'Franky';
  const VALID_PASSWORD = 'Franky123';

  const GENRE_COLORS = [
    '#7C3AED', '#EC4899', '#6366F1', '#8B5CF6',
    '#F472B6', '#A78BFA', '#C084FC', '#E879F9'
  ];

  const GENRE_DATA = [
    { label: 'Pop', value: 32 },
    { label: 'Rock', value: 24 },
    { label: 'Hip Hop', value: 21 },
    { label: 'EDM', value: 18 },
    { label: 'R&B', value: 15 },
    { label: 'Classical', value: 12 },
    { label: 'K-Pop', value: 14 }
  ];

  const WEEKLY_DATA = [
    { day: 'Mon', hours: 3.2 },
    { day: 'Tue', hours: 4.5 },
    { day: 'Wed', hours: 2.8 },
    { day: 'Thu', hours: 5.1 },
    { day: 'Fri', hours: 6.3 },
    { day: 'Sat', hours: 7.8 },
    { day: 'Sun', hours: 5.6 }
  ];

  const MOOD_DATA = [65, 72, 58, 80, 75, 68, 82, 78, 85, 70, 88, 76, 90, 83, 79, 86, 74, 91, 87, 80, 84, 77, 89, 82, 85, 78, 92, 88, 81, 86];

  const ARTIST_DATA = [
    { name: 'The Weeknd', plays: 1247 },
    { name: 'Taylor Swift', plays: 1089 },
    { name: 'Drake', plays: 956 },
    { name: 'BTS', plays: 834 },
    { name: 'Billie Eilish', plays: 721 }
  ];

  // --- DOM Elements ---
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const loginBtn = document.getElementById('loginBtn');
  const loginBtnMobile = document.getElementById('loginBtnMobile');
  const loginModal = document.getElementById('loginModal');
  const modalClose = document.getElementById('modalClose');
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');
  const welcomeBanner = document.getElementById('welcomeBanner');
  const welcomeText = document.getElementById('welcomeText');
  const welcomeClose = document.getElementById('welcomeClose');
  const dashboardLock = document.getElementById('dashboardLock');
  const dashboardContent = document.getElementById('dashboardContent');
  const dashboardLoginBtn = document.getElementById('dashboardLoginBtn');

  let isLoggedIn = false;
  let chartsInitialized = false;

  // --- Navigation ---
  function initNavigation() {
    window.addEventListener('scroll', handleScroll);
    navToggle.addEventListener('click', toggleMobileNav);

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
      });
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  function handleScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    var sections = document.querySelectorAll('section[id]');
    var scrollPos = window.scrollY + 100;

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  function toggleMobileNav() {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  }

  // --- Login Modal ---
  function initLogin() {
    loginBtn.addEventListener('click', openModal);
    if (loginBtnMobile) loginBtnMobile.addEventListener('click', openModal);
    dashboardLoginBtn.addEventListener('click', openModal);
    modalClose.addEventListener('click', closeModal);

    loginModal.addEventListener('click', function (e) {
      if (e.target === loginModal) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });

    loginForm.addEventListener('submit', handleLogin);
  }

  function openModal() {
    loginModal.classList.add('active');
    loginError.classList.remove('visible');
    loginError.textContent = '';
    document.getElementById('username').focus();
  }

  function closeModal() {
    loginModal.classList.remove('active');
    loginForm.reset();
    loginError.classList.remove('visible');
  }

  function handleLogin(e) {
    e.preventDefault();

    var username = document.getElementById('username').value.trim();
    var password = document.getElementById('password').value;

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      isLoggedIn = true;
      closeModal();
      unlockDashboard();
      showWelcome(username);
      scrollToDashboard();
    } else {
      loginError.textContent = 'Invalid credentials. Please check your username and password.';
      loginError.classList.add('visible');
    }
  }

  function unlockDashboard() {
    dashboardLock.classList.add('hidden');
    dashboardContent.classList.add('unlocked');

    if (!chartsInitialized) {
      initDashboardCharts();
      animateKPIs();
      renderArtistRanking();
      chartsInitialized = true;
    }
  }

  function showWelcome(name) {
    welcomeText.textContent = 'Welcome ' + name + ' — Your music analytics dashboard is now unlocked!';
    welcomeBanner.classList.add('visible');

    setTimeout(function () {
      welcomeBanner.classList.remove('visible');
    }, 5000);
  }

  welcomeClose.addEventListener('click', function () {
    welcomeBanner.classList.remove('visible');
  });

  function scrollToDashboard() {
    var dashboard = document.getElementById('dashboard');
    if (dashboard) {
      setTimeout(function () {
        dashboard.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }

  // --- KPI Counter Animation ---
  function animateKPIs() {
    var kpiValues = document.querySelectorAll('.kpi-value[data-target]');

    kpiValues.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-target'), 10);
      var duration = 2000;
      var start = 0;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    });
  }

  // --- Canvas Chart Utilities ---
  function setupCanvas(canvas) {
    var dpr = window.devicePixelRatio || 1;
    var rect = canvas.getBoundingClientRect();
    var width = rect.width || canvas.width;
    var height = rect.height || canvas.height;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    var ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx: ctx, width: width, height: height };
  }

  function drawDonutChart(canvas, data, innerRadiusRatio) {
    innerRadiusRatio = innerRadiusRatio || 0.6;
    var setup = setupCanvas(canvas);
    var ctx = setup.ctx;
    var width = setup.width;
    var height = setup.height;
    var cx = width / 2;
    var cy = height / 2;
    var radius = Math.min(width, height) / 2 - 4;
    var innerRadius = radius * innerRadiusRatio;

    var total = data.reduce(function (sum, d) { return sum + d.value; }, 0);
    var startAngle = -Math.PI / 2;

    ctx.clearRect(0, 0, width, height);

    data.forEach(function (item, i) {
      var sliceAngle = (item.value / total) * 2 * Math.PI;
      var endAngle = startAngle + sliceAngle;

      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.arc(cx, cy, innerRadius, endAngle, startAngle, true);
      ctx.closePath();
      ctx.fillStyle = GENRE_COLORS[i % GENRE_COLORS.length];
      ctx.fill();

      startAngle = endAngle;
    });
  }

  function drawBarChart(canvas, data) {
    var setup = setupCanvas(canvas);
    var ctx = setup.ctx;
    var width = setup.width;
    var height = setup.height;

    var padding = { top: 10, right: 10, bottom: 30, left: 10 };
    var chartWidth = width - padding.left - padding.right;
    var chartHeight = height - padding.top - padding.bottom;
    var maxVal = Math.max.apply(null, data.map(function (d) { return d.hours; }));
    var barWidth = chartWidth / data.length * 0.6;
    var gap = chartWidth / data.length;

    ctx.clearRect(0, 0, width, height);

    data.forEach(function (item, i) {
      var barHeight = (item.hours / maxVal) * chartHeight;
      var x = padding.left + i * gap + (gap - barWidth) / 2;
      var y = padding.top + chartHeight - barHeight;

      var gradient = ctx.createLinearGradient(x, y, x, y + barHeight);
      gradient.addColorStop(0, '#7C3AED');
      gradient.addColorStop(1, '#EC4899');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, [4, 4, 0, 0]);
      ctx.fill();

      ctx.fillStyle = '#64748B';
      ctx.font = '10px Poppins, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(item.day, x + barWidth / 2, height - 8);
    });
  }

  function drawLineChart(canvas, data) {
    var setup = setupCanvas(canvas);
    var ctx = setup.ctx;
    var width = setup.width;
    var height = setup.height;

    var padding = { top: 15, right: 15, bottom: 25, left: 15 };
    var chartWidth = width - padding.left - padding.right;
    var chartHeight = height - padding.top - padding.bottom;
    var maxVal = 100;
    var minVal = 40;

    ctx.clearRect(0, 0, width, height);

    var points = data.map(function (val, i) {
      return {
        x: padding.left + (i / (data.length - 1)) * chartWidth,
        y: padding.top + chartHeight - ((val - minVal) / (maxVal - minVal)) * chartHeight
      };
    });

    var gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
    gradient.addColorStop(0, 'rgba(124, 58, 237, 0.3)');
    gradient.addColorStop(1, 'rgba(124, 58, 237, 0)');

    ctx.beginPath();
    ctx.moveTo(points[0].x, height - padding.bottom);
    points.forEach(function (p) { ctx.lineTo(p.x, p.y); });
    ctx.lineTo(points[points.length - 1].x, height - padding.bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    points.forEach(function (p) { ctx.lineTo(p.x, p.y); });
    ctx.strokeStyle = '#7C3AED';
    ctx.lineWidth = 2;
    ctx.stroke();

    points.forEach(function (p) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#EC4899';
      ctx.fill();
    });
  }

  function drawMiniMoodChart(canvas) {
    var setup = setupCanvas(canvas);
    var ctx = setup.ctx;
    var width = setup.width;
    var height = setup.height;
    var data = [40, 55, 45, 70, 60, 80, 65, 75];

    var padding = 8;
    var chartWidth = width - padding * 2;
    var chartHeight = height - padding * 2;

    ctx.clearRect(0, 0, width, height);

    var points = data.map(function (val, i) {
      return {
        x: padding + (i / (data.length - 1)) * chartWidth,
        y: padding + chartHeight - (val / 100) * chartHeight
      };
    });

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    points.forEach(function (p) { ctx.lineTo(p.x, p.y); });
    ctx.strokeStyle = '#EC4899';
    ctx.lineWidth = 2;
    ctx.stroke();

    points.forEach(function (p) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#7C3AED';
      ctx.fill();
    });
  }

  function drawMiniActivityChart(canvas) {
    var setup = setupCanvas(canvas);
    var ctx = setup.ctx;
    var width = setup.width;
    var height = setup.height;
    var data = [30, 45, 35, 60, 50, 75, 55, 80, 65, 90, 70, 85];

    var padding = 8;
    var barWidth = (width - padding * 2) / data.length * 0.7;
    var gap = (width - padding * 2) / data.length;
    var maxVal = Math.max.apply(null, data);

    ctx.clearRect(0, 0, width, height);

    data.forEach(function (val, i) {
      var barHeight = (val / maxVal) * (height - padding * 2);
      var x = padding + i * gap + (gap - barWidth) / 2;
      var y = height - padding - barHeight;

      var gradient = ctx.createLinearGradient(x, y, x, height - padding);
      gradient.addColorStop(0, '#7C3AED');
      gradient.addColorStop(1, 'rgba(124, 58, 237, 0.3)');

      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, barWidth, barHeight);
    });
  }

  // --- Hero Charts ---
  function initHeroCharts() {
    var donutCanvas = document.getElementById('heroDonutChart');
    var moodCanvas = document.getElementById('heroMoodChart');
    var activityCanvas = document.getElementById('heroActivityChart');

    if (donutCanvas) drawDonutChart(donutCanvas, GENRE_DATA.slice(0, 4), 0.55);
    if (moodCanvas) drawMiniMoodChart(moodCanvas);
    if (activityCanvas) drawMiniActivityChart(activityCanvas);
  }

  // --- Dashboard Charts ---
  function initDashboardCharts() {
    var pieCanvas = document.getElementById('genrePieChart');
    var barCanvas = document.getElementById('weeklyBarChart');
    var lineCanvas = document.getElementById('moodLineChart');

    if (pieCanvas) {
      drawDonutChart(pieCanvas, GENRE_DATA, 0.55);
      renderPieLegend();
    }
    if (barCanvas) drawBarChart(barCanvas, WEEKLY_DATA);
    if (lineCanvas) drawLineChart(lineCanvas, MOOD_DATA);
  }

  function renderPieLegend() {
    var legend = document.getElementById('pieLegend');
    if (!legend) return;

    legend.innerHTML = '';
    GENRE_DATA.forEach(function (item, i) {
      var div = document.createElement('div');
      div.className = 'legend-item';
      div.innerHTML =
        '<span class="legend-dot" style="background:' + GENRE_COLORS[i] + '"></span>' +
        item.label + ' (' + item.value + '%)';
      legend.appendChild(div);
    });
  }

  function renderArtistRanking() {
    var container = document.getElementById('artistRanking');
    if (!container) return;

    var maxPlays = ARTIST_DATA[0].plays;
    container.innerHTML = '';

    ARTIST_DATA.forEach(function (artist, i) {
      var percent = (artist.plays / maxPlays) * 100;
      var item = document.createElement('div');
      item.className = 'artist-item';
      item.innerHTML =
        '<span class="artist-rank">' + (i + 1) + '</span>' +
        '<div class="artist-info">' +
          '<div class="artist-name">' + artist.name + '</div>' +
          '<div class="artist-bar-track">' +
            '<div class="artist-bar-fill" style="width: 0%" data-width="' + percent + '%"></div>' +
          '</div>' +
        '</div>' +
        '<span class="artist-plays">' + artist.plays.toLocaleString() + '</span>';
      container.appendChild(item);
    });

    setTimeout(function () {
      container.querySelectorAll('.artist-bar-fill').forEach(function (bar) {
        bar.style.width = bar.getAttribute('data-width');
      });
    }, 200);
  }

  // --- Scroll Reveal ---
  function initScrollReveal() {
    var revealElements = document.querySelectorAll(
      '.genre-card, .feature-card, .insight-card, .testimonial-card, .kpi-card, .chart-card, .section-header'
    );

    revealElements.forEach(function (el) {
      el.classList.add('reveal');
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // --- Genre Bar Animation ---
  function initGenreBars() {
    var bars = document.querySelectorAll('.genre-bar-fill, .match-fill');

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var bar = entry.target;
          var width = bar.style.width;
          bar.style.width = '0%';
          requestAnimationFrame(function () {
            bar.style.width = width;
          });
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.5 });

    bars.forEach(function (bar) {
      observer.observe(bar);
    });
  }

  // --- Resize Handler ---
  function initResize() {
    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        initHeroCharts();
        if (chartsInitialized) {
          initDashboardCharts();
        }
      }, 250);
    });
  }

  // --- Polyfill for roundRect ---
  if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, radii) {
      var r = typeof radii === 'number' ? [radii, radii, radii, radii] : radii;
      this.moveTo(x + r[0], y);
      this.lineTo(x + w - r[1], y);
      this.quadraticCurveTo(x + w, y, x + w, y + r[1]);
      this.lineTo(x + w, y + h - r[2]);
      this.quadraticCurveTo(x + w, y + h, x + w - r[2], y + h);
      this.lineTo(x + r[3], y + h);
      this.quadraticCurveTo(x, y + h, x, y + h - r[3]);
      this.lineTo(x, y + r[0]);
      this.quadraticCurveTo(x, y, x + r[0], y);
      this.closePath();
      return this;
    };
  }

  // --- Initialize ---
  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initLogin();
    initHeroCharts();
    initScrollReveal();
    initGenreBars();
    initResize();
    handleScroll();
  });

})();
