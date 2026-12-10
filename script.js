/**
 * Tim KKN-PPM Periode II Saparado 2027
 * Interactive Pulau Sumbawa -> Kecamatan Parado Zoom Map, Scroll Effects & UI
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initHeroParticles();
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
      nav.classList.remove('nav-transparent', 'py-4');
      nav.classList.add('nav-solid', 'py-3');
    } else {
      nav.classList.remove('nav-solid', 'py-3');
      nav.classList.add('nav-transparent', 'py-4');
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
   3. Subtle Golden & Sky-Blue Ambient Particles on Hero Section
   ========================================================================== */
function initHeroParticles() {
  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let particles = [];
  const colors = [
    'rgba(253, 198, 52, 0.5)',
    'rgba(253, 241, 158, 0.42)',
    'rgba(70, 175, 230, 0.38)',
    'rgba(133, 181, 67, 0.35)',
  ];

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    const count = Math.min(34, Math.max(16, Math.floor(width / 42)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.34 + 0.1),
      color: colors[Math.floor(Math.random() * colors.length)],
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx + Math.sin(p.phase) * 0.14;
      p.y += p.vy;
      p.phase += 0.014;

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(animate);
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
    tagline: 'Kawasan Utara & Lanskap Perbukitan Bendungan Pelaparado',
    description:
      'Desa Kanca berada di sisi utara Kecamatan Parado dengan bentang perbukitan hijau serta kedekatan dengan kawasan sumber daya air Bendungan Pelaparado. Wilayah ini memiliki potensi besar dalam konservasi lingkungan, pertanian berkelanjutan, dan ekowisata alam.',
    highlights: ['Konservasi Lingkungan', 'Pertanian Lahan Kering', 'Potensi Ekowisata'],
  },
  lere: {
    name: 'Desa Lere',
    color: '#85b543',
    badgeBg: 'rgba(133, 181, 67, 0.16)',
    badgeText: '#4d721c',
    tagline: 'Hamparan Agraris & Permukiman Asri',
    description:
      'Desa Lere dikenal dengan bentang agraris yang subur dan kehidupan sosial warga yang erat. Pengembangan di wilayah ini diarahkan pada penguatan produktivitas pertanian, pengelolaan hasil panen, serta peningkatan literasi dan kesehatan masyarakat.',
    highlights: ['Penguatan Pertanian', 'Kualitas Hidup Warga', 'Kolaborasi Pemuda'],
  },
  paradorato: {
    name: 'Desa Paradorato',
    color: '#026cb8',
    badgeBg: 'rgba(2, 108, 184, 0.12)',
    badgeText: '#026cb8',
    tagline: 'Pusat Aktivitas & Simpul Layanan Kecamatan Parado',
    description:
      'Desa Paradorato menjadi salah satu simpul utama aktivitas sosial, pemerintahan, dan pergerakan ekonomi masyarakat Kecamatan Parado. Fokus kolaborasi mencakup pemberdayaan UMKM lokal, digitalisasi informasi desa, serta penguatan pendidikan.',
    highlights: ['Pemberdayaan UMKM', 'Pendidikan & Literasi', 'Tata Kelola Informasi'],
  },
  paradowane: {
    name: 'Desa Paradowane',
    color: '#f79710',
    badgeBg: 'rgba(247, 151, 16, 0.15)',
    badgeText: '#b86a00',
    tagline: 'Harmoni Tradisi Mbojo & Potensi Ekonomi Lokal',
    description:
      'Desa Paradowane menyimpan kekayaan nilai sosial-budaya masyarakat Bima (Mbojo) yang terjaga berdampingan dengan aktivitas pertanian dan kerajinan warga. Sinergi lintas sektor difokuskan pada pelestarian budaya dan nilai tambah produk lokal.',
    highlights: ['Sosial-Budaya Mbojo', 'Kreativitas Produk Lokal', 'Pemberdayaan Masyarakat'],
  },
  wanca: {
    name: 'Desa Wanca',
    color: '#fdc634',
    badgeBg: 'rgba(253, 198, 52, 0.28)',
    badgeText: '#7a5200',
    tagline: 'Wilayah Selatan yang Asri & Berdaya',
    description:
      'Desa Wanca terletak di bagian selatan Kecamatan Parado dengan lanskap alam terbuka yang sejuk dan potensi komoditas lokal yang menjanjikan. Program persiapan diarahkan pada penguatan ketahanan lingkungan, sanitasi, dan kemandirian ekonomi desa.',
    highlights: ['Ketahanan Lingkungan', 'Ekonomi Desa Mandiri', 'Kesehatan & Sanitasi'],
  },
};

function initInteractiveMap() {
  const viewport = document.getElementById('map-viewport');
  const sumbawaHotspot = document.getElementById('sumbawa-parado-hotspot');
  const bimaRegion = document.getElementById('sumbawa-bima-region');
  const btnModeSumbawa = document.getElementById('btn-mode-sumbawa');
  const btnModeParado = document.getElementById('btn-mode-parado');
  const btnZoomIn = document.getElementById('btn-zoom-in-parado');
  const btnZoomOut = document.getElementById('btn-zoom-out-sumbawa');
  const mapBreadcrumb = document.getElementById('map-breadcrumb');
  const mapTitle = document.getElementById('map-title');
  const mapHintPill = document.getElementById('map-hint-pill');

  const shapes = document.querySelectorAll('.village-shape');
  const legendItems = document.querySelectorAll('.legend-item');
  const infoBody = document.getElementById('village-info-body');
  const resetBtn = document.getElementById('reset-map-btn');
  const tooltip = document.getElementById('map-tooltip');
  const mapStage = document.getElementById('parado-map-stage');

  if (!viewport || !infoBody) return;

  let isZoomedToParado = false;
  let activeVillageId = null;

  function renderSumbawaInfo() {
    infoBody.innerHTML = `
      <div class="info-animate space-y-4">
        <div class="flex items-start gap-3 rounded-2xl bg-[#f0f7fc] border border-[#026cb8]/15 p-4">
          <span class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#026cb8]/15 text-[#026cb8]">
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
            </svg>
          </span>
          <div class="space-y-1">
            <p class="text-xs font-bold uppercase tracking-wider text-[#026cb8]">Pulau Sumbawa, NTB</p>
            <p class="text-sm leading-relaxed text-slate-600">
              Kecamatan Parado berada di bagian timur Pulau Sumbawa, Kabupaten Bima. Klik titik <strong class="font-semibold text-[#167c56]">Kec. Parado</strong> pada peta atau tombol di bawah untuk <em>zoom in</em>.
            </p>
          </div>
        </div>
        <button
          id="panel-zoom-in-btn"
          type="button"
          class="flex w-full items-center justify-center gap-2 rounded-xl bg-[#026cb8] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors duration-200 hover:bg-[#167c56]"
        >
          <svg class="h-4 w-4 text-[#fdc634]" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
          </svg>
          <span>Zoom In ke Kecamatan Parado</span>
        </button>
        <div class="grid grid-cols-2 gap-3 pt-0.5">
          <div class="rounded-xl bg-[#f4faf7] px-3.5 py-2.5 border border-[#167c56]/15">
            <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Wilayah</p>
            <p class="mt-0.5 text-sm font-bold text-[#167c56]">5 Desa</p>
          </div>
          <div class="rounded-xl bg-[#f0f7fc] px-3.5 py-2.5 border border-[#026cb8]/15">
            <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Periode</p>
            <p class="mt-0.5 text-sm font-bold text-[#026cb8]">II &bull; 2027</p>
          </div>
        </div>
      </div>
    `;
    const panelZoomBtn = document.getElementById('panel-zoom-in-btn');
    if (panelZoomBtn) {
      panelZoomBtn.addEventListener('click', () => setMapZoom(true));
    }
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
        <div class="grid grid-cols-2 gap-3 pt-1">
          <div class="rounded-xl bg-[#f4faf7] px-3.5 py-2.5 border border-[#167c56]/15">
            <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Wilayah</p>
            <p class="mt-0.5 text-sm font-bold text-[#167c56]">5 Desa</p>
          </div>
          <div class="rounded-xl bg-[#f0f7fc] px-3.5 py-2.5 border border-[#026cb8]/15">
            <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Kabupaten</p>
            <p class="mt-0.5 text-sm font-bold text-[#026cb8]">Bima, NTB</p>
          </div>
        </div>
      </div>
    `;
    if (resetBtn) resetBtn.classList.add('hidden');
  }

  function setMapZoom(zoomIn, pendingVillageId = null) {
    isZoomedToParado = zoomIn;
    viewport.classList.toggle('is-zoomed', zoomIn);

    if (btnModeSumbawa) btnModeSumbawa.classList.toggle('is-active', !zoomIn);
    if (btnModeParado) btnModeParado.classList.toggle('is-active', zoomIn);

    if (btnZoomIn) btnZoomIn.classList.toggle('hidden', zoomIn);
    if (btnZoomOut) btnZoomOut.classList.toggle('hidden', !zoomIn);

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
    if (mapHintPill) {
      mapHintPill.innerHTML = zoomIn
        ? '<span class="h-2 w-2 rounded-full bg-[#167c56]"></span><span>Klik wilayah desa untuk melihat detail</span>'
        : '<span class="h-2 w-2 rounded-full bg-[#fdc634]"></span><span>Klik titik Parado untuk zoom in</span>';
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
  if (btnZoomIn) btnZoomIn.addEventListener('click', () => setMapZoom(true));
  if (btnZoomOut) btnZoomOut.addEventListener('click', () => setMapZoom(false));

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
