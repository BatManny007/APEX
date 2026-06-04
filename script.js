document.addEventListener("DOMContentLoaded", () => {

  // ─── CHARACTER ANIMATION FOR HEADLINE ─────────────────────
  const headline = document.querySelector('.headline');
  const originalHTML = headline.innerHTML;
  const lines = originalHTML.split(/<br\s*\/?>/i);
  headline.innerHTML = '';

  lines.forEach((line, lineIdx) => {
    const trimmed = line.trim();
    for (let i = 0; i < trimmed.length; i++) {
      if (trimmed[i] === ' ') {
        const spacer = document.createElement('span');
        spacer.className = 'char-space';
        headline.appendChild(spacer);
      } else {
        const charSpan = document.createElement('span');
        charSpan.className = 'char';
        charSpan.textContent = trimmed[i];
        headline.appendChild(charSpan);
      }
    }
    if (lineIdx < lines.length - 1) {
      headline.appendChild(document.createElement('br'));
    }
  });

  const chars = headline.querySelectorAll('.char');
  chars.forEach((c, i) => {
    setTimeout(() => c.classList.add('visible'), 80 + i * 30);
  });

  const peaceIcon = document.querySelector('.peace-icon');
  setTimeout(() => peaceIcon.classList.add('visible'), 600);

  const dividers = document.querySelectorAll('.divider');
  dividers.forEach((d, i) => {
    setTimeout(() => d.classList.add('visible'), 1000 + i * 300);
  });

  const brandSection = document.querySelector('.brand-section');
  if (brandSection) {
    brandSection.classList.add('animate-in');
    setTimeout(() => brandSection.classList.add('visible'), 1200);
  }

  const linkCols = document.querySelectorAll('.link-column');
  linkCols.forEach((col, i) => {
    setTimeout(() => col.classList.add('visible'), 1300 + i * 150);
  });

  // ─── PILLS DATA ───────────────────────────────────────────
  const pillsData = [
    { text: 'MARKETING', color: '#2ecc71', rotate: -15, bottom: '5%', left: '2%' },
    { text: 'STRATEGY', color: '#f1f26f', rotate: -5, bottom: '45%', left: '9.5%' },
    { text: 'BRANDING', color: '#ff6b4a', rotate: 10, bottom: '15%', left: '17%' },
    { text: 'SALES', color: '#5b9aff', rotate: 20, bottom: '55%', left: '24.5%' },
    { text: 'WEBSITE DEV', color: '#ffb8e0', rotate: -10, bottom: '25%', left: '32%' },
    { text: 'WEBFLOW', color: '#55efc4', rotate: -15, bottom: '60%', left: '39.5%' },
    { text: 'FRAMER DEV', color: '#ffeaa7', rotate: 15, bottom: '10%', left: '47%' },
    { text: 'NEWSLETTER', color: '#ff6b4a', rotate: -5, bottom: '50%', left: '54.5%' },
    { text: 'UI/UX DESIGN', color: '#74b9ff', rotate: 10, bottom: '20%', left: '62%' },
    { text: 'PORTFOLIO', color: '#f1f26f', rotate: -20, bottom: '65%', left: '69.5%' },
    { text: 'AI DESIGNS', color: '#f5f6fa', rotate: 5, bottom: '30%', left: '77%' },
    { text: 'ILLUSTRATION', color: '#ffb8e0', rotate: 15, bottom: '55%', left: '84.5%' },
    { text: 'ADVERTISEMENT', color: '#5b9aff', rotate: -10, bottom: '15%', left: '92%' },
  ];

  const container = document.getElementById('pills-container');

  function createPillSVG(text, color) {
    const span = document.createElement('span');
    span.style.fontFamily = "'Outfit', sans-serif";
    span.style.fontWeight = '800';
    span.style.fontSize = '14px';
    span.style.letterSpacing = '0.5px';
    span.style.visibility = 'hidden';
    span.style.position = 'absolute';
    span.style.textTransform = 'uppercase';
    span.innerText = text;
    document.body.appendChild(span);
    const textWidth = span.offsetWidth;
    document.body.removeChild(span);

    const bumpSize = 22;
    const minWidth = textWidth + 30;
    const numBumpsX = Math.max(3, Math.ceil(minWidth / bumpSize));
    const finalWidth = numBumpsX * bumpSize;
    const height = 44;
    const numBumpsY = 2;

    const totalWidth = finalWidth + bumpSize;
    const totalHeight = height + bumpSize;

    let svgContent = `<svg class="pill-svg" width="${totalWidth}" height="${totalHeight}" viewBox="0 0 ${totalWidth} ${totalHeight}" fill="none" xmlns="http://www.w3.org/2000/svg">`;
    svgContent += `<rect x="${bumpSize/2}" y="${bumpSize/2}" width="${finalWidth}" height="${height}" rx="12" fill="${color}"/>`;

    for (let i = 0; i < numBumpsX; i++) {
      const cx = bumpSize/2 + (i + 0.5) * bumpSize;
      svgContent += `<circle cx="${cx}" cy="${bumpSize/2}" r="${bumpSize/2}" fill="${color}"/>`;
      svgContent += `<circle cx="${cx}" cy="${bumpSize/2 + height}" r="${bumpSize/2}" fill="${color}"/>`;
    }

    for (let i = 0; i < numBumpsY; i++) {
      const cy = bumpSize/2 + (i + 0.5) * (height / numBumpsY);
      const r = height / numBumpsY / 2;
      svgContent += `<circle cx="${bumpSize/2}" cy="${cy}" r="${r}" fill="${color}"/>`;
      svgContent += `<circle cx="${bumpSize/2 + finalWidth}" cy="${cy}" r="${r}" fill="${color}"/>`;
    }

    svgContent += `</svg>`;
    return svgContent;
  }

  // ─── PHYSICS DROP ─────────────────────────────────────────
  const GRAVITY = 1400;        // px/s² — gentle gravity
  const BOUNCE_DAMPING = 0.25; // low bounce — calm landing
  const SETTLE_VEL = 2;        // velocity threshold to snap into place

  const pillElements = [];

  pillsData.forEach((p) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'pill-wrapper';
    wrapper.style.left = p.left;
    wrapper.style.bottom = p.bottom;       // already at final position
    wrapper.style.opacity = '0';           // hidden until drop starts
    wrapper.innerHTML = createPillSVG(p.text, p.color) + `<span class="pill-text">${p.text}</span>`;
    container.appendChild(wrapper);

    pillElements.push({
      el: wrapper,
      targetRotate: p.rotate,
      // Start way above the viewport
      offsetY: -window.innerHeight - Math.random() * 400,
      vy: 0,
      rotation: p.rotate + (Math.random() - 0.5) * 20, // slight wobble from target
      vr: (Math.random() - 0.5) * 30,                  // gentle spin
      settled: false,
      started: false,
    });
  });

  const DROP_START_DELAY = 1600;
  const DROP_STAGGER = 100;
  const startTimes = pillElements.map((_, i) => DROP_START_DELAY + i * DROP_STAGGER);
  const t0 = performance.now();
  let lastTime = t0;
  let physicsRunning = true;

  function physicsTick(now) {
    const globalElapsed = now - t0;
    const dt = Math.min((now - lastTime) / 1000, 0.033); // cap at ~30fps step
    lastTime = now;

    let allDone = true;

    pillElements.forEach((pill, i) => {
      if (pill.settled) return;
      allDone = false;

      // Don't start until stagger delay
      if (globalElapsed < startTimes[i]) return;

      // Make visible the moment it starts falling
      if (!pill.started) {
        pill.started = true;
        pill.el.style.opacity = '1';
      }

      // Apply gravity (positive vy = moving downward = offsetY toward 0)
      pill.vy += GRAVITY * dt;
      pill.offsetY += pill.vy * dt;

      // Gentle rotation drift
      pill.rotation += pill.vr * dt;
      pill.vr *= 0.98; // rotational friction

      // Floor is offsetY = 0
      if (pill.offsetY >= 0) {
        pill.offsetY = 0;
        pill.vy = -Math.abs(pill.vy) * BOUNCE_DAMPING;

        // Nudge rotation toward target on bounce
        pill.vr = (pill.targetRotate - pill.rotation) * 0.3;

        // Settle check
        if (Math.abs(pill.vy) < SETTLE_VEL) {
          pill.settled = true;
          pill.offsetY = 0;
          pill.rotation = pill.targetRotate;
          pill.el.style.transform = `translateY(0) rotate(${pill.targetRotate}deg)`;
          pill.el.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
          return;
        }
      }

      pill.el.style.transform = `translateY(${pill.offsetY}px) rotate(${pill.rotation}deg)`;
    });

    if (!allDone) {
      physicsRunning = true;
      requestAnimationFrame(physicsTick);
    } else {
      physicsRunning = false;
    }
  }

  requestAnimationFrame(physicsTick);

  // ─── FLICK ON CLICK/TAP ────────────────────────────────────
  function flickPill(pill) {
    if (!pill.settled) return;

    pill.settled = false;
    pill.el.style.transition = 'none';
    void pill.el.offsetHeight;
    
    pill.vy = -(400 + Math.random() * 300);
    pill.vr = (Math.random() - 0.5) * 200;
    pill.offsetY = 0;

    if (!physicsRunning) {
      lastTime = performance.now();
      physicsRunning = true;
      requestAnimationFrame(physicsTick);
    }
  }

  // Attach click directly to each pill — no event delegation
  pillElements.forEach((pill) => {
    pill.el.style.cursor = 'pointer';
    pill.el.addEventListener('click', function(e) {
      e.stopPropagation();
      flickPill(pill);
    });
  });

});
