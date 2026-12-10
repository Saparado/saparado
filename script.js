/**
 * Tim KKN-PPM Periode II Saparado 2027
 * Interactive Pulau Sumbawa -> Kecamatan Parado Zoom Map, Scroll Effects & UI
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initHeroParticles();
  initHeroMotifScroll();
  initTenunDividerScroll();
  initTenunOrnamentsScroll();
  initTemaBesarTypewriter();
  initScrollReveal();
  initInteractiveMap();
  initBackToTop();
});

/* ==========================================================================
   1. Floating Navbar (Transparent -> Solid on Scroll) & Active Section Spy
   ========================================================================== */
function initNavbar() {
  const nav = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['home', 'about', 'lokasi', 'galeri', 'kontak']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateNavState() {
    if (window.scrollY > 48) {
      nav.classList.remove('nav-transparent');
      nav.classList.add('nav-solid');
    } else {
      nav.classList.remove('nav-solid');
      nav.classList.add('nav-transparent');
    }

    const scrollPos = window.scrollY + 140;
    let currentId = 'home';
    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
      currentId = 'kontak';
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href === `#${currentId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateNavState, { passive: true });
  updateNavState();
}

/* ==========================================================================
   2. Mobile Drawer Menu
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  if (!toggleBtn || !mobileMenu) return;

  function setMenuOpen(open) {
    mobileMenu.classList.toggle('hidden', !open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    iconOpen.classList.toggle('hidden', open);
    iconClose.classList.toggle('hidden', !open);
  }

  toggleBtn.addEventListener('click', () => {
    const isCurrentlyOpen = !mobileMenu.classList.contains('hidden');
    setMenuOpen(!isCurrentlyOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
}

/* ==========================================================================
   3. Interactive Golden & Sky-Blue Ambient Particles on Hero Section
      Reacts smoothly to mouse movement (gentle repel, glow & subtle links)
   ========================================================================== */
function initHeroParticles() {
  const canvas = document.getElementById('hero-particles');
  const heroSection = document.getElementById('home');
  if (!canvas || !heroSection) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let particles = [];
  let burstParticles = [];

  const pointer = { x: -9999, y: -9999, active: false };
  const INTERACT_RADIUS = 145;
  const LINK_RADIUS = 115;

  const palette = [
    { r: 253, g: 198, b: 52, a: 0.6 },   // Golden Yellow
    { r: 253, g: 241, b: 158, a: 0.52 }, // Soft Cream
    { r: 70, g: 175, b: 230, a: 0.48 },  // Sky Blue
    { r: 133, g: 181, b: 67, a: 0.44 },  // Leaf Green
  ];

  function createParticle() {
    const c = palette[Math.floor(Math.random() * palette.length)];
    const baseVy = -(Math.random() * 0.36 + 0.12);
    const baseVx = (Math.random() - 0.5) * 0.24;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.3 + 1.0,
      baseR: Math.random() * 2.3 + 1.0,
      vx: baseVx,
      vy: baseVy,
      baseVx,
      baseVy,
      c,
      phase: Math.random() * Math.PI * 2,
    };
  }

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    const count = Math.min(54, Math.max(24, Math.floor(width / 28)));
    particles = Array.from({ length: count }, createParticle);
  }

  function updatePointer(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = clientX - rect.left;
    pointer.y = clientY - rect.top;
    pointer.active = true;
  }

  heroSection.addEventListener('mousemove', (e) => {
    updatePointer(e.clientX, e.clientY);
  });

  heroSection.addEventListener('mouseleave', () => {
    pointer.active = false;
    pointer.x = -9999;
    pointer.y = -9999;
  });

  heroSection.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  heroSection.addEventListener('touchend', () => {
    pointer.active = false;
  });

  heroSection.addEventListener('click', (e) => {
    // Skip burst when clicking buttons/links
    if (e.target.closest('a, button')) return;
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
      const speed = Math.random() * 1.4 + 0.6;
      burstParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.5,
        r: Math.random() * 2 + 1.2,
        life: 1,
      });
    }
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update & draw ambient interactive particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += 0.015;

      // Gentle return toward base ambient drift
      p.vx += (p.baseVx + Math.sin(p.phase) * 0.14 - p.vx) * 0.04;
      p.vy += (p.baseVy - p.vy) * 0.04;

      let proximity = 0;

      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);

        if (dist < INTERACT_RADIUS && dist > 0.1) {
          proximity = 1 - dist / INTERACT_RADIUS;
          // Smooth fluid push away from cursor
          const force = proximity * 0.55;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;

          // Subtle golden hairline connecting nearby particles to cursor
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(253, 241, 158, ${(proximity * 0.26).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Apply velocity with soft speed cap
      const maxSpeed = 3.2;
      const speed = Math.hypot(p.vx, p.vy);
      if (speed > maxSpeed) {
        p.vx = (p.vx / speed) * maxSpeed;
        p.vy = (p.vy / speed) * maxSpeed;
      }

      p.x += p.vx;
      p.y += p.vy;

      // Wrap around edges cleanly
      if (p.y < -12) {
        p.y = height + 12;
        p.x = Math.random() * width;
      } else if (p.y > height + 12) {
        p.y = -12;
      }
      if (p.x < -12) p.x = width + 12;
      if (p.x > width + 12) p.x = -12;

      // Subtle neighbor links only for particles near cursor
      if (proximity > 0.15) {
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const nd = Math.hypot(p.x - q.x, p.y - q.y);
          if (nd < LINK_RADIUS) {
            const linkAlpha = (1 - nd / LINK_RADIUS) * proximity * 0.28;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(253, 198, 52, ${linkAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // Draw particle with smooth glow boost near cursor
      const targetR = p.baseR + proximity * 1.8;
      p.r += (targetR - p.r) * 0.15;
      const alpha = Math.min(0.95, p.c.a + proximity * 0.35);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c.r}, ${p.c.g}, ${p.c.b}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    // Update & draw subtle click burst sparkles
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const b = burstParticles[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vx *= 0.96;
      b.vy = b.vy * 0.96 - 0.02;
      b.life -= 0.022;

      if (b.life <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(253, 198, 52, ${(b.life * 0.85).toFixed(3)})`;
      ctx.fill();
    }

    requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(animate);
}

/* ==========================================================================
   3B. Scroll-Reactive Parallax & Counter-Rotation for Hero Tembe Nggoli Motifs
   ========================================================================== */
function initHeroMotifScroll() {
  const motifTL = document.getElementById('hero-motif-tl');
  const motifBR = document.getElementById('hero-motif-br');
  const hero = document.getElementById('home');
  if (!motifTL || !motifBR || !hero) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;

  function updateMotifs() {
    const heroHeight = hero.offsetHeight || window.innerHeight;
    const progress = Math.min(1.2, Math.max(0, window.scrollY / heroHeight));

    // Top-left motif: glides downward & inward with clockwise rotation
    const tlX = progress * 44;
    const tlY = progress * 110;
    const tlRot = progress * 38;
    const tlScale = 1 + progress * 0.16;
    motifTL.style.transform = `translate3d(${tlX.toFixed(1)}px, ${tlY.toFixed(1)}px, 0) rotate(${tlRot.toFixed(1)}deg) scale(${tlScale.toFixed(3)})`;
    motifTL.style.opacity = (0.12 + Math.sin(progress * Math.PI) * 0.08).toFixed(3);

    // Bottom-right motif: glides upward & inward with counter-clockwise rotation
    const brX = -progress * 48;
    const brY = -progress * 85;
    const brRot = -progress * 42;
    const brScale = 1 + progress * 0.18;
    motifBR.style.transform = `translate3d(${brX.toFixed(1)}px, ${brY.toFixed(1)}px, 0) rotate(${brRot.toFixed(1)}deg) scale(${brScale.toFixed(3)})`;
    motifBR.style.opacity = (0.11 + Math.sin(progress * Math.PI) * 0.08).toFixed(3);

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(updateMotifs);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateMotifs();
}

/* ==========================================================================
   3C. Scroll-Driven Horizontal Motion for Page-Divider Tembe Nggoli Strips ONLY
   ========================================================================== */
function initTenunDividerScroll() {
  const dividers = document.querySelectorAll('.tembe-divider');
  if (!dividers.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;
  const speed = 0.45; // px of pattern shift per px of scroll

  function updateDividers() {
    const scrollY = window.scrollY;
    dividers.forEach((el) => {
      const dir = Number(el.dataset.direction) || 1;
      el.style.backgroundPositionX = `${(scrollY * speed * dir).toFixed(1)}px`;
    });
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(updateDividers);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateDividers();
}

/* ==========================================================================
   3C-2. Scroll-Driven Subtle Rotation/Tilt for Page Tenun Bima Ornaments
   ========================================================================== */
function initTenunOrnamentsScroll() {
  const ornaments = document.querySelectorAll('[data-tenun-scroll]');
  if (!ornaments.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;

  function updateOrnaments() {
    const scrollY = window.scrollY;
    ornaments.forEach((el) => {
      const mode = el.dataset.tenunScroll;
      if (mode === 'spin-cw') {
        const deg = (scrollY * 0.06) % 360;
        const y = Math.sin(scrollY * 0.004) * 10;
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${deg.toFixed(1)}deg)`;
      } else if (mode === 'spin-ccw') {
        const deg = -(scrollY * 0.055) % 360;
        const y = Math.cos(scrollY * 0.004) * 10;
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${deg.toFixed(1)}deg)`;
      } else if (mode === 'tilt') {
        const deg = Math.sin(scrollY * 0.006) * 8;
        el.style.transform = `rotate(${deg.toFixed(1)}deg)`;
      }
    });
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(updateOrnaments);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateOrnaments();
}

/* ==========================================================================
   3D. Tema Besar Typewriter Effect (Max 4s -> 3.4s)
       Plays ONLY: on first view, on page refresh, or when header "About" is clicked.
       Never replays on normal scrolling up/down.
   ========================================================================== */
function initTemaBesarTypewriter() {
  const textEl = document.getElementById('tema-besar-text');
  const cursorEl = document.getElementById('tema-besar-cursor');
  const aboutSection = document.getElementById('about');
  const headerAboutLinks = document.querySelectorAll('#navbar a[href="#about"]');

  if (!textEl || !cursorEl || !aboutSection) return;

  const fullText =
    '“Pengembangan potensi lokal Kecamatan Parado melalui kolaborasi lintas sektor untuk mendukung keberlanjutan lingkungan, peningkatan kualitas hidup, dan penguatan ekonomi serta sosial-budaya masyarakat.”';

  const DURATION_MS = 3400; // <= 4 seconds max
  let hasPlayedOnce = false;
  let rafId = null;

  function playTypewriter() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      textEl.textContent = fullText;
      cursorEl.classList.add('is-done');
      return;
    }

    textEl.textContent = '';
    cursorEl.classList.remove('is-done');

    const startTime = performance.now();
    const totalChars = fullText.length;

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / DURATION_MS);
      const charCount = Math.floor(progress * totalChars);

      textEl.textContent = fullText.slice(0, charCount);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        textEl.textContent = fullText;
        rafId = null;
        setTimeout(() => {
          cursorEl.classList.add('is-done');
        }, 450);
      }
    }

    rafId = requestAnimationFrame(step);
  }

  // Trigger once when #about first enters the viewport
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayedOnce) {
            hasPlayedOnce = true;
            playTypewriter();
            observer.unobserve(aboutSection);
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(aboutSection);
  } else {
    hasPlayedOnce = true;
    playTypewriter();
  }

  // Replay ONLY when "About" in the header (desktop or mobile menu) is clicked
  headerAboutLinks.forEach((link) => {
    link.addEventListener('click', () => {
      hasPlayedOnce = true;
      setTimeout(() => {
        playTypewriter();
      }, 260);
    });
  });
}

/* ==========================================================================
   4. Scroll-Triggered Reveal Animations
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   5. 2-Stage Interactive Map: Pulau Sumbawa (Default) -> Zoom In to Kecamatan Parado
   ========================================================================== */
const VILLAGES_DATA = {
  kanca: {
    name: 'Desa Kanca',
    color: '#167c56',
    badgeBg: 'rgba(22, 124, 86, 0.12)',
    badgeText: '#167c56',
    tagline: 'Kawasan Utara & Pusat Pemerintahan Kecamatan Parado',
    description:
      'Desa Kanca berada di sisi utara Kecamatan Parado dengan bentang perbukitan hijau serta kedekatan dengan kawasan sumber daya air Bendungan Pelaparado. Wilayah ini memiliki potensi besar dalam konservasi lingkungan, pertanian berkelanjutan, dan tata kelola layanan desa.',
    highlights: ['Konservasi Lingkungan', 'Pertanian Lahan Kering', 'Pusat Kecamatan'],
  },
  kuta: {
    name: 'Desa Kuta',
    color: '#85b543',
    badgeBg: 'rgba(133, 181, 67, 0.16)',
    badgeText: '#4d721c',
    tagline: 'Hamparan Agraris & Permukiman Asri di Barat-Tengah',
    description:
      'Desa Kuta terletak di bagian tengah-barat Kecamatan Parado dengan bentang agraris yang subur dan kehidupan sosial warga yang erat. Pengembangan di wilayah ini diarahkan pada penguatan produktivitas pertanian, pengelolaan hasil panen, serta peningkatan kualitas hidup masyarakat.',
    highlights: ['Penguatan Pertanian', 'Kualitas Hidup Warga', 'Kolaborasi Pemuda'],
  },
  paradorato: {
    name: 'Desa Paradorato',
    color: '#026cb8',
    badgeBg: 'rgba(2, 108, 184, 0.12)',
    badgeText: '#026cb8',
    tagline: 'Simpul Aktivitas Sosial & Ekonomi Kecamatan Parado',
    description:
      'Desa Paradorato menjadi salah satu simpul utama aktivitas sosial dan pergerakan ekonomi masyarakat Kecamatan Parado. Fokus kolaborasi mencakup pemberdayaan UMKM lokal, digitalisasi informasi desa, serta penguatan pendidikan dan literasi.',
    highlights: ['Pemberdayaan UMKM', 'Pendidikan & Literasi', 'Tata Kelola Informasi'],
  },
  paradowane: {
    name: 'Desa Paradowane',
    color: '#f79710',
    badgeBg: 'rgba(247, 151, 16, 0.15)',
    badgeText: '#b86a00',
    tagline: 'Harmoni Tradisi Mbojo & Potensi Wilayah Timur',
    description:
      'Desa Paradowane mencakup bentang timur Kecamatan Parado yang menyimpan kekayaan nilai sosial-budaya masyarakat Bima (Mbojo) berdampingan dengan aktivitas pertanian dan kerajinan warga. Sinergi lintas sektor difokuskan pada pelestarian budaya dan nilai tambah produk lokal.',
    highlights: ['Sosial-Budaya Mbojo', 'Kreativitas Produk Lokal', 'Pemberdayaan Masyarakat'],
  },
  lere: {
    name: 'Desa Lere',
    color: '#fdc634',
    badgeBg: 'rgba(253, 198, 52, 0.28)',
    badgeText: '#7a5200',
    tagline: 'Kawasan Selatan & Pesisir Samudra Hindia',
    description:
      'Desa Lere membentang di bagian selatan Kecamatan Parado hingga pesisir Samudra Hindia dengan lanskap alam terbuka yang asri dan potensi sumber daya lokal yang menjanjikan. Program diarahkan pada ketahanan lingkungan, kesehatan, dan kemandirian ekonomi desa.',
    highlights: ['Ketahanan Lingkungan', 'Ekonomi Desa Mandiri', 'Kesehatan & Sanitasi'],
  },
};

function initInteractiveMap() {
  const viewport = document.getElementById('map-viewport');
  const sumbawaHotspot = document.getElementById('sumbawa-parado-hotspot');
  const bimaRegion = document.getElementById('sumbawa-bima-region');
  const btnModeSumbawa = document.getElementById('btn-mode-sumbawa');
  const btnModeParado = document.getElementById('btn-mode-parado');
  const mapBreadcrumb = document.getElementById('map-breadcrumb');
  const mapTitle = document.getElementById('map-title');

  const shapes = document.querySelectorAll('.village-shape');
  const legendItems = document.querySelectorAll('.legend-item');
  const infoBody = document.getElementById('village-info-body');
  const resetBtn = document.getElementById('reset-map-btn');
  const tooltip = document.getElementById('map-tooltip');
  const mapStage = document.getElementById('parado-map-stage');

  if (!viewport || !infoBody) return;

  let isZoomedToParado = false;
  let activeVillageId = null;

  const PARADO_STATS_HTML = `
    <div class="grid grid-cols-2 gap-3 pt-0.5">
      <div class="rounded-xl bg-[#f4faf7] px-3.5 py-2.5 border border-[#167c56]/15">
        <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Luas Wilayah</p>
        <p class="mt-0.5 text-sm font-bold text-[#167c56]">261,29 km&sup2;</p>
      </div>
      <div class="rounded-xl bg-[#f0f7fc] px-3.5 py-2.5 border border-[#026cb8]/15">
        <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Penduduk</p>
        <p class="mt-0.5 text-sm font-bold text-[#026cb8]">11.451 Jiwa</p>
      </div>
    </div>
  `;

  function renderSumbawaInfo() {
    infoBody.innerHTML = `
      <div class="info-animate space-y-4">
        <div class="flex items-start gap-3 rounded-2xl bg-[#f0f7fc] border border-[#026cb8]/15 p-4">
          <span class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#026cb8]/15 text-[#026cb8]">
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
          </span>
          <div class="space-y-1">
            <p class="text-xs font-bold uppercase tracking-wider text-[#026cb8]">Kecamatan Parado, Kab. Bima</p>
            <p class="text-sm leading-relaxed text-slate-600">
              Terletak di bagian timur Pulau Sumbawa, NTB. Klik wilayah <strong class="font-semibold text-[#167c56]">Kec. Parado</strong> pada peta atau pilih salah satu desa di legenda untuk melihat batas wilayahnya.
            </p>
          </div>
        </div>
        ${PARADO_STATS_HTML}
      </div>
    `;
    if (resetBtn) resetBtn.classList.add('hidden');
  }

  function renderParadoDefaultInfo() {
    infoBody.innerHTML = `
      <div class="info-animate space-y-4">
        <div class="flex items-start gap-3 rounded-2xl bg-[#fdf19e]/35 border border-[#fdc634]/40 p-4">
          <span class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#167c56]/15 text-[#167c56]">
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
          </span>
          <p class="text-sm leading-relaxed text-slate-600">
            Klik salah satu dari 5 wilayah desa di peta Kecamatan Parado atau pada daftar legenda untuk melihat detail wilayahnya.
          </p>
        </div>
        ${PARADO_STATS_HTML}
      </div>
    `;
    if (resetBtn) resetBtn.classList.add('hidden');
  }

  function setMapZoom(zoomIn, pendingVillageId = null) {
    isZoomedToParado = zoomIn;
    viewport.classList.toggle('is-zoomed', zoomIn);

    if (btnModeSumbawa) btnModeSumbawa.classList.toggle('is-active', !zoomIn);
    if (btnModeParado) btnModeParado.classList.toggle('is-active', zoomIn);

    if (mapBreadcrumb) {
      mapBreadcrumb.textContent = zoomIn
        ? 'Kabupaten Bima • 5 Desa Administratif'
        : 'Provinsi Nusa Tenggara Barat';
    }
    if (mapTitle) {
      mapTitle.textContent = zoomIn
        ? 'Kecamatan Parado, Kab. Bima'
        : 'Pulau Sumbawa';
    }

    if (tooltip) {
      tooltip.classList.remove('opacity-100', 'scale-100');
      tooltip.classList.add('opacity-0', 'scale-95');
    }

    if (!zoomIn) {
      clearVillageSelection(false);
      renderSumbawaInfo();
    } else if (pendingVillageId) {
      selectVillage(pendingVillageId);
    } else if (!activeVillageId) {
      renderParadoDefaultInfo();
    }
  }

  function selectVillage(villageId) {
    const data = VILLAGES_DATA[villageId];
    if (!data) return;

    if (!isZoomedToParado) {
      setMapZoom(true, villageId);
      return;
    }

    activeVillageId = villageId;

    shapes.forEach((shape) => {
      const isMatch = shape.dataset.village === villageId;
      shape.classList.toggle('is-active', isMatch);
      shape.style.opacity = isMatch ? '1' : '0.78';
    });

    legendItems.forEach((item) => {
      const isMatch = item.dataset.village === villageId;
      item.classList.toggle('is-active', isMatch);
      item.setAttribute('aria-pressed', String(isMatch));
    });

    const tagsHtml = data.highlights
      .map(
        (tag) => `
        <span class="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold" style="background-color: ${data.badgeBg}; color: ${data.badgeText};">
          ${tag}
        </span>`
      )
      .join('');

    infoBody.innerHTML = `
      <div class="info-animate space-y-3.5">
        <div class="flex items-center justify-between gap-2">
          <span class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide" style="background-color: ${data.badgeBg}; color: ${data.badgeText};">
            <span class="h-2.5 w-2.5 rounded-full" style="background-color: ${data.color};"></span>
            Kecamatan Parado
          </span>
        </div>
        <div>
          <h4 class="font-serif-display text-2xl font-bold text-slate-900">${data.name}</h4>
          <p class="mt-1 text-xs font-semibold text-[#026cb8]">${data.tagline}</p>
        </div>
        <p class="text-sm leading-relaxed text-slate-600">
          ${data.description}
        </p>
        <div class="flex flex-wrap gap-1.5 pt-1">
          ${tagsHtml}
        </div>
      </div>
    `;

    if (resetBtn) resetBtn.classList.remove('hidden');
  }

  function clearVillageSelection(renderInfo = true) {
    activeVillageId = null;
    shapes.forEach((shape) => {
      shape.classList.remove('is-active');
      shape.style.opacity = '1';
    });
    legendItems.forEach((item) => {
      item.classList.remove('is-active');
      item.setAttribute('aria-pressed', 'false');
    });
    if (renderInfo) {
      if (isZoomedToParado) {
        renderParadoDefaultInfo();
      } else {
        renderSumbawaInfo();
      }
    }
  }

  if (sumbawaHotspot) {
    sumbawaHotspot.addEventListener('click', () => setMapZoom(true));
    sumbawaHotspot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setMapZoom(true);
      }
    });
  }

  if (bimaRegion) {
    bimaRegion.addEventListener('click', () => setMapZoom(true));
  }

  if (btnModeSumbawa) btnModeSumbawa.addEventListener('click', () => setMapZoom(false));
  if (btnModeParado) btnModeParado.addEventListener('click', () => setMapZoom(true));

  shapes.forEach((shape) => {
    const id = shape.dataset.village;
    shape.addEventListener('click', () => {
      if (activeVillageId === id) {
        clearVillageSelection(true);
      } else {
        selectVillage(id);
      }
    });

    shape.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectVillage(id);
      }
    });

    shape.addEventListener('mouseenter', () => {
      if (tooltip && VILLAGES_DATA[id] && isZoomedToParado) {
        tooltip.textContent = VILLAGES_DATA[id].name;
        tooltip.classList.remove('opacity-0', 'scale-95');
        tooltip.classList.add('opacity-100', 'scale-100');
      }
    });

    shape.addEventListener('mousemove', (e) => {
      if (tooltip && mapStage && isZoomedToParado) {
        const rect = mapStage.getBoundingClientRect();
        tooltip.style.left = `${e.clientX - rect.left + 12}px`;
        tooltip.style.top = `${e.clientY - rect.top - 34}px`;
      }
    });

    shape.addEventListener('mouseleave', () => {
      if (tooltip) {
        tooltip.classList.remove('opacity-100', 'scale-100');
        tooltip.classList.add('opacity-0', 'scale-95');
      }
    });
  });

  legendItems.forEach((item) => {
    const id = item.dataset.village;
    item.addEventListener('click', () => {
      if (isZoomedToParado && activeVillageId === id) {
        clearVillageSelection(true);
      } else {
        selectVillage(id);
      }
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => clearVillageSelection(true));
  }

  setMapZoom(false);
}

/* ==========================================================================
   6. Back to Top Floating Button
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 420) {
        btn.classList.add('show');
      } else {
        btn.classList.remove('show');
      }
    },
    { passive: true }
  );

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
