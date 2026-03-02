/* ============================================================
   YAJNAS AI — MAIN JAVASCRIPT
   ============================================================ */

// ---------- Navbar Scroll Behavior ----------
(function () {
  const navbar = document.getElementById('navbar');

  function updateNav() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();
}());

// ---------- Mobile Nav Toggle ----------
(function () {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  function close() {
    links.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', function () {
    const isOpen = links.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', close);
  });

  document.addEventListener('click', function (e) {
    if (!toggle.contains(e.target) && !links.contains(e.target)) {
      close();
    }
  });
}());

// ---------- Scroll Reveal ----------
(function () {
  const elements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    elements.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(function (el) { observer.observe(el); });
}());

// ---------- Flip Cards (touch support) ----------
(function () {
  document.querySelectorAll('.flip-card').forEach(function (card) {
    card.addEventListener('click', function () {
      this.classList.toggle('flipped');
    });
  });
}());

// ---------- Hero Canvas: Signal Interference Wave Field ----------
// Horizontal sine wave lines that warp away from the cursor,
// like electromagnetic signal waves disturbed by an object.
(function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  const section = document.getElementById('hero');
  const mouse = { x: -9999, y: -9999 };
  let time = 0;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const numLines = 34;
    const spacing = canvas.height / numLines;
    const W = canvas.width;

    for (let i = 0; i < numLines; i++) {
      const baseY = (i + 0.5) * spacing;
      ctx.beginPath();

      for (let x = 0; x <= W; x += 3) {
        // Two layered waves for organic complexity
        const w1 = Math.sin(x * 0.007 + time * 0.52 + i * 0.33) * 15;
        const w2 = Math.sin(x * 0.015 - time * 0.36 + i * 0.54) * 7;

        // Mouse repulsion — lines push away from cursor
        const dx = x - mouse.x;
        const dy = baseY - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const radius = 200;
        let push = 0;
        if (dist < radius) {
          const norm = 1 - dist / radius;
          push = norm * norm * 75 * (dy < 0 ? -1 : 1);
        }

        const y = baseY + w1 + w2 + push;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }

      // Opacity peaks at vertical center of section
      const t = i / (numLines - 1);
      const alpha = 0.06 + Math.sin(t * Math.PI) * 0.18;
      ctx.strokeStyle = 'rgba(0, 230, 118, ' + alpha.toFixed(3) + ')';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    time += 0.011;
    requestAnimationFrame(draw);
  }

  section.addEventListener('mousemove', function (e) {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  section.addEventListener('mouseleave', function () {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener('resize', resize);

  resize();
  draw();
}());

// ---------- CTA Canvas: Deforming Tactical Grid Mesh ----------
// A structured grid of points connected by lines that breathes
// with gentle oscillation and ripples away from the cursor,
// like a coordinate system responding to a signal source.
(function () {
  const canvas = document.getElementById('cta-canvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  const section = document.getElementById('cta');
  const mouse = { x: -9999, y: -9999 };
  let time = 0;
  const COLS = 24;
  const ROWS = 10;
  let pts = [];

  function buildGrid() {
    pts = [];
    for (let r = 0; r <= ROWS; r++) {
      for (let c = 0; c <= COLS; c++) {
        pts.push({
          bx: (c / COLS) * canvas.width,
          by: (r / ROWS) * canvas.height,
          x: 0,
          y: 0,
          phase: (c * 0.7 + r * 1.1)
        });
      }
    }
  }

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    buildGrid();
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update point positions: gentle oscillation + mouse repulsion
    pts.forEach(function (p) {
      const ox = Math.sin(time * 0.38 + p.phase) * 4.5;
      const oy = Math.cos(time * 0.28 + p.phase * 1.3) * 4.5;

      const dx = p.bx - mouse.x;
      const dy = p.by - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const repulseR = 140;
      let fx = 0, fy = 0;
      if (dist < repulseR && dist > 0) {
        const n = 1 - dist / repulseR;
        fx = (dx / dist) * n * n * 42;
        fy = (dy / dist) * n * n * 42;
      }

      p.x = p.bx + ox + fx;
      p.y = p.by + oy + fy;
    });

    const stride = COLS + 1;

    // Horizontal lines
    for (let r = 0; r <= ROWS; r++) {
      ctx.beginPath();
      for (let c = 0; c <= COLS; c++) {
        const p = pts[r * stride + c];
        c === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = 'rgba(0, 230, 118, 0.09)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Vertical lines
    for (let c = 0; c <= COLS; c++) {
      ctx.beginPath();
      for (let r = 0; r <= ROWS; r++) {
        const p = pts[r * stride + c];
        r === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = 'rgba(0, 230, 118, 0.09)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Highlight intersection nodes near cursor
    pts.forEach(function (p) {
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 170) {
        const a = (1 - dist / 170) * 0.55;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 230, 118, ' + a.toFixed(3) + ')';
        ctx.fill();
      }
    });

    time += 0.011;
    requestAnimationFrame(draw);
  }

  section.addEventListener('mousemove', function (e) {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  section.addEventListener('mouseleave', function () {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener('resize', resize);

  resize();
  draw();
}());

// ---------- Card Spotlight (Laser Cursor Trail) ----------
// Tracks the cursor within each card and positions a tight
// radial gradient — like a laser or UV light scanning the surface.
(function () {
  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
    card.addEventListener('mouseleave', function () {
      card.style.setProperty('--mx', '-600px');
      card.style.setProperty('--my', '-600px');
    });
  });
}());
