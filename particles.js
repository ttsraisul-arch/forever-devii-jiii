/* ==========================================================================
   Dreamy Floating Rose Petals & Hearts Canvas System
   ========================================================================== */

(function () {
  const canvas = document.getElementById("petalCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const PETAL_COLORS = [
    "rgba(247, 178, 202, 0.72)",
    "rgba(255, 211, 226, 0.78)",
    "rgba(232, 126, 163, 0.62)",
    "rgba(255, 240, 245, 0.85)"
  ];

  const HEART_COLORS = [
    "rgba(224, 109, 148, 0.48)",
    "rgba(184, 59, 102, 0.38)",
    "rgba(246, 174, 198, 0.56)"
  ];

  const petals = [];
  const hearts = [];
  const bursts = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createPetal(startRandomY = true) {
    return {
      x: Math.random() * width,
      y: startRandomY ? Math.random() * height : -24,
      size: 7 + Math.random() * 9,
      speedY: 0.45 + Math.random() * 0.75,
      speedX: -0.25 + Math.random() * 0.5,
      swayAmp: 0.35 + Math.random() * 0.65,
      swayFreq: 0.01 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)]
    };
  }

  function createHeart(startRandomY = true) {
    return {
      x: Math.random() * width,
      y: startRandomY ? Math.random() * height : height + 24,
      size: 6 + Math.random() * 7,
      speedY: -(0.32 + Math.random() * 0.48),
      sway: Math.random() * Math.PI * 2,
      color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)]
    };
  }

  function drawPetalShape(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.5, p.size * 0.85, p.size * 0.75, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.75, -p.size * 0.9, -p.size * 0.5, 0, -p.size);
    ctx.fill();
    ctx.restore();
  }

  function drawHeartShape(x, y, size, color, alpha = 1, angle = 0) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    const s = size;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(0, -s * 0.2, -s, -s * 0.2, -s, s * 0.35);
    ctx.bezierCurveTo(-s, s * 0.85, 0, s * 1.15, 0, s * 1.35);
    ctx.bezierCurveTo(0, s * 1.15, s, s * 0.85, s, s * 0.35);
    ctx.bezierCurveTo(s, -s * 0.2, 0, -s * 0.2, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function seedParticles() {
    petals.length = 0;
    hearts.length = 0;

    const isMobile = width < 700;
    const petalCount = prefersReducedMotion ? 6 : isMobile ? 16 : 28;
    const heartCount = prefersReducedMotion ? 4 : isMobile ? 8 : 14;

    for (let i = 0; i < petalCount; i += 1) petals.push(createPetal(true));
    for (let i = 0; i < heartCount; i += 1) hearts.push(createHeart(true));
  }

  function triggerBurst(originX = width / 2, originY = height / 2, count = 34) {
    if (prefersReducedMotion) return;
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = 2.2 + Math.random() * 4.8;
      bursts.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.4,
        gravity: 0.055,
        size: 6 + Math.random() * 7,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.008,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.08,
        isHeart: i % 2 === 0,
        color: i % 2 === 0
          ? (i % 4 === 0 ? "#d95f87" : "#f48fb1")
          : "#f9c5d7"
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < petals.length; i += 1) {
      const p = petals[i];
      if (!prefersReducedMotion) {
        p.phase += p.swayFreq;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.phase) * p.swayAmp;
        p.angle += p.spin;
        if (p.y > height + 30 || p.x < -40 || p.x > width + 40) {
          petals[i] = createPetal(false);
        }
      }
      drawPetalShape(p);
    }

    for (let i = 0; i < hearts.length; i += 1) {
      const h = hearts[i];
      if (!prefersReducedMotion) {
        h.sway += 0.015;
        h.y += h.speedY;
        h.x += Math.sin(h.sway) * 0.35;
        if (h.y < -30) {
          hearts[i] = createHeart(false);
        }
      }
      drawHeartShape(h.x, h.y, h.size, h.color);
    }

    for (let i = bursts.length - 1; i >= 0; i -= 1) {
      const b = bursts[i];
      b.vy += b.gravity;
      b.x += b.vx;
      b.y += b.vy;
      b.angle += b.spin;
      b.alpha -= b.decay;

      if (b.alpha <= 0) {
        bursts.splice(i, 1);
        continue;
      }

      if (b.isHeart) {
        drawHeartShape(b.x, b.y, b.size, b.color, b.alpha, b.angle * 0.25);
      } else {
        ctx.save();
        ctx.globalAlpha = b.alpha;
        drawPetalShape(b);
        ctx.restore();
      }
    }

    requestAnimationFrame(animate);
  }

  resize();
  seedParticles();
  animate();

  window.addEventListener("resize", () => {
    resize();
    seedParticles();
  });

  window.petalSystem = {
    burst: triggerBurst
  };
})();
