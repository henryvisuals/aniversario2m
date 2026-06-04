// =============================================
//   ANIVERSARIO - JavaScript Principal
//   Fecha de inicio: 04 de Abril de 2026
// =============================================

// ===== CONFIGURACIÓN =====
// Cambia esta fecha para actualizar el contador
const FECHA_INICIO = new Date('2026-04-04T00:00:00');

// =============================================
// 1. PARTÍCULAS BRILLANTES (CANVAS)
// =============================================
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.3,
      dy: -Math.random() * 0.5 - 0.1,
      alpha: Math.random() * 0.6 + 0.2,
      color: Math.random() > 0.5
        ? `hsla(350, 70%, 65%, `
        : `hsla(38, 65%, 60%, `
    };
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < 80; i++) {
      particles.push(createParticle());
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;
      p.alpha -= 0.002;

      if (p.y < -10 || p.alpha <= 0) {
        Object.assign(p, createParticle());
        p.y = H + 10;
      }
    }
    requestAnimationFrame(draw);
  }

  resize();
  initParticles();
  draw();
  window.addEventListener('resize', () => { resize(); initParticles(); });
})();

// =============================================
// 2. CORAZONES FLOTANTES
// =============================================
(function initFloatingHearts() {
  const container = document.getElementById('floating-hearts');
  if (!container) return;

  const symbols = ['❤', '♥', '💕', '💖', '💗', '💓'];

  function createHeart() {
    const heart = document.createElement('span');
    heart.classList.add('floating-heart');
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size = Math.random() * 20 + 14;
    heart.style.fontSize = size + 'px';
    heart.style.left = Math.random() * 100 + 'vw';
    const duration = Math.random() * 12 + 8;
    heart.style.animationDuration = duration + 's';
    heart.style.animationDelay = Math.random() * 5 + 's';

    // Variación de color
    const colors = [
      'rgba(192,51,77,0.7)',
      'rgba(242,184,198,0.6)',
      'rgba(165,40,64,0.8)',
      'rgba(212,175,106,0.5)'
    ];
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];

    container.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, (duration + 5) * 1000);
  }

  // Crear corazones periódicamente
  for (let i = 0; i < 12; i++) {
    setTimeout(createHeart, i * 800);
  }
  setInterval(createHeart, 1500);
})();

// =============================================
// 3. GALERÍA / CARRUSEL
// =============================================
(function initGallery() {
  const track = document.getElementById('gallery-track');
  const dotsContainer = document.getElementById('gallery-dots');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');
  const counterEl = document.getElementById('gallery-counter');

  if (!track) return;

  const slides = track.querySelectorAll('.gallery-slide');
  let current = 0;
  let autoInterval;

  function updateGallery(idx) {
    slides[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    track.style.transform = `translateX(-${current * 100}%)`;

    // Dots
    dotsContainer.querySelectorAll('.gallery-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });

    // Contador
    if (counterEl) counterEl.textContent = `${current + 1} / ${slides.length}`;
  }

  // Crear dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('gallery-dot');
    dot.setAttribute('aria-label', `Foto ${i + 1}`);
    dot.addEventListener('click', () => {
      updateGallery(i);
      resetAuto();
    });
    dotsContainer.appendChild(dot);
  });

  // Inicializar
  slides[0].classList.add('active');
  dotsContainer.querySelectorAll('.gallery-dot')[0]?.classList.add('active');
  if (counterEl) counterEl.textContent = `1 / ${slides.length}`;

  // Controles
  prevBtn?.addEventListener('click', () => { updateGallery(current - 1); resetAuto(); });
  nextBtn?.addEventListener('click', () => { updateGallery(current + 1); resetAuto(); });

  // Auto avance
  function startAuto() {
    autoInterval = setInterval(() => updateGallery(current + 1), 4000);
  }

  function resetAuto() {
    clearInterval(autoInterval);
    startAuto();
  }

  startAuto();

  // Swipe táctil
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      updateGallery(diff > 0 ? current + 1 : current - 1);
      resetAuto();
    }
  });
})();

// =============================================
// 4. SCROLL REVEAL (OBSERVER)
// =============================================
(function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Retraso en cascada para tarjetas
        if (entry.target.classList.contains('reason-card')) {
          const cards = document.querySelectorAll('.reason-card');
          cards.forEach((card, i) => {
            setTimeout(() => card.classList.add('visible'), i * 100);
          });
        }
      }
    });
  }, { threshold: 0.15 });

  // Elementos a observar
  document.querySelectorAll(
    '.reveal, .timeline-item, .love-letter, .reason-card, .counter-block'
  ).forEach(el => observer.observe(el));
})();

// =============================================
// 5. CONTADOR DE TIEMPO
// =============================================
(function initCounter() {
  function calcularTiempo() {
    const ahora = new Date();
    const diff = ahora - FECHA_INICIO;

    if (diff < 0) return;

    const totalSeg = Math.floor(diff / 1000);
    const segundos = totalSeg % 60;
    const totalMin = Math.floor(totalSeg / 60);
    const minutos = totalMin % 60;
    const totalHoras = Math.floor(totalMin / 60);
    const horas = totalHoras % 24;
    const totalDias = Math.floor(totalHoras / 24);
    const meses = Math.floor(totalDias / 30.436875);
    const dias = totalDias % Math.round(30.436875);

    setCounter('cnt-meses', meses);
    setCounter('cnt-dias', dias);
    setCounter('cnt-horas', horas);
    setCounter('cnt-minutos', minutos);
    setCounter('cnt-segundos', segundos);
  }

  function setCounter(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val).padStart(2, '0');
  }

  calcularTiempo();
  setInterval(calcularTiempo, 1000);
})();

// =============================================
// 6. BOTÓN "ABRIR NUESTRA HISTORIA"
// =============================================
(function initHeroBtn() {
  const btn = document.getElementById('btn-abrir');
  if (!btn) return;
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' });
  });
})();

// =============================================
// 7. LLUVIA DE CORAZONES (SECCIÓN FINAL)
// =============================================
let heartRainActive = false;

function startHeartRain() {
  if (heartRainActive) return;
  heartRainActive = true;

  const container = document.getElementById('heart-rain');
  if (!container) return;
  container.style.display = 'block';

  const symbols = ['❤️', '💕', '💖', '💗', '💝', '💓', '🌹'];

  function dropHeart() {
    const heart = document.createElement('span');
    heart.classList.add('rain-heart');
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 24 + 14) + 'px';
    const duration = Math.random() * 4 + 3;
    heart.style.animationDuration = duration + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';

    container.appendChild(heart);
    setTimeout(() => heart.remove(), (duration + 2) * 1000);
  }

  // Lluvias en ráfagas
  let count = 0;
  const burst = setInterval(() => {
    for (let i = 0; i < 5; i++) {
      setTimeout(dropHeart, i * 120);
    }
    count++;
    if (count > 30) clearInterval(burst); // ~10 segundos de lluvia
  }, 350);
}

// Activar lluvia al llegar a sección final
(function initFinalObserver() {
  const finalSection = document.getElementById('final');
  if (!finalSection) return;

  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      setTimeout(startHeartRain, 600);
    }
  }, { threshold: 0.3 });

  obs.observe(finalSection);
})();

// =============================================
// 8. NAVEGACIÓN PUNTOS LATERALES
// =============================================
(function initNavDots() {
  const sections = ['hero', 'galeria', 'historia', 'carta', 'razones', 'contador', 'final'];
  const container = document.getElementById('nav-dots');
  if (!container) return;

  const dots = sections.map(id => {
    const dot = document.createElement('button');
    dot.classList.add('nav-dot');
    dot.setAttribute('aria-label', `Ir a sección ${id}`);
    dot.addEventListener('click', () => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
    container.appendChild(dot);
    return { dot, id };
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = sections.indexOf(entry.target.id);
        dots.forEach((d, i) => d.dot.classList.toggle('active', i === idx));
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) obs.observe(el);
  });
})();

// =============================================
// 9. EFECTO HOVER CARTA (SOBRE)
// =============================================
(function initEnvelopeHover() {
  const envelope = document.querySelector('.envelope');
  if (!envelope) return;

  envelope.addEventListener('click', () => {
    const letter = document.querySelector('.love-letter');
    if (letter) {
      letter.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
})();
