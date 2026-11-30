(() => {
  'use strict';

  const config = window.storyConfig || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined';
  const scenes = $$('.scene');
  const loading = $('#loadingScreen');
  let locked = false;
  let storyIndex = 0;
  let resizeFrame = 0;

  // Populate all user-editable copy from story-config.js.
  $('#siteTitle').textContent = config.title || 'The Story of the Christmas Tree in My Life';
  $('#openingSubtitle').textContent = config.intro || 'Some stories begin with a tiny star.';
  $('#finalQuestion').textContent = config.finalQuestion || 'Would you like to continue this journey with me?';
  $('#acceptedMessage').textContent = config.ending?.acceptedMessage || '';
  $('#waitingMessage').textContent = config.ending?.waitingMessage || '';

  // Star field: low-cost canvas animation, with a reduced-motion fallback.
  const canvas = $('#starCanvas');
  const ctx = canvas.getContext('2d', { alpha: true });
  let stars = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let frame = 0;
  let meteor = null;
  let lastMeteor = 0;

  function createStars() {
    const mobile = window.innerWidth < 700;
    const count = reducedMotion ? 62 : (mobile ? 86 : 150);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.35 + 0.35,
      alpha: Math.random() * 0.55 + 0.22,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.8 + 0.25,
      warm: Math.random() > 0.82
    }));
  }

  function resizeCanvas() {
    const rect = document.documentElement.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, window.innerHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 1.8);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createStars();
    if (reducedMotion) drawStars(performance.now());
  }

  function drawStars(time) {
    ctx.clearRect(0, 0, width, height);
    for (const star of stars) {
      const pulse = reducedMotion ? 0 : (Math.sin(time * 0.001 * star.speed + star.phase) + 1) * 0.17;
      const opacity = Math.min(1, star.alpha + pulse);
      ctx.beginPath();
      ctx.fillStyle = star.warm ? `rgba(255,222,169,${opacity})` : `rgba(224,226,255,${opacity})`;
      ctx.arc(star.x, star.y, star.r + pulse * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
    if (meteor) {
      const progress = Math.min(1, (time - meteor.start) / meteor.duration);
      const x = meteor.x - progress * 230;
      const y = meteor.y + progress * 160;
      const gradient = ctx.createLinearGradient(x + 90, y - 60, x, y);
      gradient.addColorStop(0, 'rgba(255,226,180,0)');
      gradient.addColorStop(1, 'rgba(255,235,203,.9)');
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 90, y - 60);
      ctx.lineTo(x, y);
      ctx.stroke();
      if (progress >= 1) meteor = null;
    }
    if (!reducedMotion && time - lastMeteor > 9800 && Math.random() > 0.985) {
      meteor = { x: Math.random() * width * 0.9 + width * 0.1, y: Math.random() * height * 0.32, start: time, duration: 1050 };
      lastMeteor = time;
    }
    if (!reducedMotion) frame = requestAnimationFrame(drawStars);
  }

  // Scene switching is serialized so repeated taps cannot stack transitions.
  function activateScene(id) {
    scenes.forEach(scene => {
      const active = scene.id === id;
      scene.classList.toggle('is-active', active);
      scene.setAttribute('aria-hidden', active ? 'false' : 'true');
      scene.inert = !active;
    });
  }

  function transitionTo(id, onEnter) {
    if (locked) return;
    locked = true;
    const current = $('.scene.is-active');
    const target = document.getElementById(id);
    if (!target) { locked = false; return; }
    const finish = () => {
      activateScene(id);
      if (typeof onEnter === 'function') onEnter();
      if (hasGSAP && !reducedMotion) {
        gsap.fromTo(target, { autoAlpha: 0, y: 16, scale: 0.995 }, {
          autoAlpha: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out',
          onComplete: () => { locked = false; }
        });
      } else {
        target.style.opacity = '1';
        target.style.visibility = 'visible';
        locked = false;
      }
    };
    if (hasGSAP && current && !reducedMotion) {
      gsap.to(current, { autoAlpha: 0, y: -12, duration: 0.42, ease: 'power2.in', onComplete: finish });
    } else {
      if (current) current.style.opacity = '0';
      finish();
    }
  }

  function animateDogEntrance() {
    if (!hasGSAP || reducedMotion) return;
    gsap.fromTo('.dog', { y: 52, opacity: 0, scale: 0.94 }, {
      y: 0, opacity: 1, scale: 1, duration: 1, stagger: 0.13, ease: 'back.out(1.35)', clearProps: 'transform'
    });
    gsap.fromTo('.friends-heading > *', { y: 18, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power2.out'
    });
    gsap.fromTo('.tree-topper', { scale: 0.2, opacity: 0, rotation: -35 }, {
      scale: 1, opacity: 1, rotation: 0, duration: 1.1, ease: 'elastic.out(1, .55)'
    });
  }

  function updateProgress() {
    $$('#storyProgress i').forEach((dot, i) => dot.classList.toggle('active', i <= storyIndex));
    $('#chapterCount').textContent = `CHAPTER 0${storyIndex + 1} / 05`;
    $('#nextLabel').textContent = storyIndex === 3 ? 'THE FINAL STAR' : 'NEXT';
  }

  const worldIds = ['worldMemory', 'worldStars', 'worldNewYear', 'worldRoad'];
  function renderStory(index, animate = true) {
    if (locked && animate) return;
    storyIndex = Math.max(0, Math.min(index, 3));
    const story = config.stories?.[storyIndex] || {};
    const world = document.getElementById(worldIds[storyIndex]);
    const activeWorld = $('.story-world.is-world-active');
    const shouldAnimate = animate && hasGSAP && !reducedMotion;
    const fill = () => {
      $$('.story-world').forEach(el => el.classList.toggle('is-world-active', el === world));
      $('#storyEyebrow').textContent = story.subtitle || `STORY ${storyIndex + 1}`;
      $('#storyHeading').textContent = story.title || '';
      $('#storyMessage').textContent = story.message || '';
      updateProgress();
      if (shouldAnimate) {
        if (world) gsap.fromTo(world, { autoAlpha: 0, scale: 1.045 }, { autoAlpha: 1, scale: 1, duration: 0.95, ease: 'power2.out' });
        gsap.fromTo('#storyCard', { autoAlpha: 0, y: 22, rotateX: 3 }, {
          autoAlpha: 1, y: 0, rotateX: 0, duration: 0.72, ease: 'power3.out',
          onComplete: () => { locked = false; }
        });
      } else {
        $('#storyCard').style.opacity = '1';
        $('#storyCard').style.visibility = 'visible';
      }
    };
    if (shouldAnimate) locked = true;
    if (shouldAnimate && activeWorld && activeWorld !== world) {
      gsap.to(activeWorld, { autoAlpha: 0, duration: 0.42, ease: 'power1.out', onComplete: fill });
    } else fill();
  }

  function enterStory(index) {
    transitionTo('storyScene', () => renderStory(index, false));
  }

  function showFinal() {
    const last = config.stories?.[4] || {};
    $('#finalHeading').textContent = last.title || 'The Final Star';
    $('#finalMessage').textContent = last.message || '';
    transitionTo('finalScene', () => {
      if (hasGSAP && !reducedMotion) {
        gsap.fromTo('.heart-constellation', { scale: 0.7, opacity: 0, y: 25 }, { scale: 1, opacity: 1, y: 0, duration: 1.25, ease: 'power3.out' });
        gsap.fromTo('#finalCard', { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 0.3, ease: 'power3.out' });
      }
    });
  }

  // Opening -> dog/tree scene -> first story.
  $('#startButton').addEventListener('click', () => {
    transitionTo('friends', animateDogEntrance);
  });
  $('#beginButton').addEventListener('click', () => {
    if (hasGSAP && !reducedMotion) {
      gsap.to('#christmasTree', { rotationY: 360, duration: 1.9, transformOrigin: '50% 75%', ease: 'power2.inOut' });
    }
    enterStory(0);
  });

  $('#backButton').addEventListener('click', () => {
    if (locked) return;
    if (storyIndex === 0) transitionTo('friends');
    else renderStory(storyIndex - 1);
  });
  $('#nextButton').addEventListener('click', () => {
    if (locked) return;
    if (storyIndex < 3) renderStory(storyIndex + 1);
    else showFinal();
  });
  $('#finalBackButton').addEventListener('click', () => {
    transitionTo('storyScene', () => renderStory(3, false));
  });

  // Two endings are gentle and independent. Neither ending forces a second choice.
  $('#continueButton').addEventListener('click', () => {
    transitionTo('continueEnding', () => {
      if (hasGSAP && !reducedMotion) {
        gsap.fromTo('.bear-mascot', { y: 70, scale: 0.82, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 1.2, ease: 'back.out(1.4)' });
        gsap.fromTo('#acceptedMessage', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.5 });
      }
    });
  });
  $('#pauseButton').addEventListener('click', () => {
    transitionTo('pauseEnding', () => {
      if (hasGSAP && !reducedMotion) gsap.fromTo('.pause-message-wrap', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power2.out' });
    });
  });
  $$('.restart-button').forEach(button => button.addEventListener('click', () => {
    storyIndex = 0;
    if (hasGSAP) gsap.set(['#christmasTree', '.story-card', '#finalCard'], { clearProps: 'all' });
    transitionTo('opening');
  }));

  // Calm ambient movement on decorative elements.
  if (hasGSAP && !reducedMotion) {
    gsap.to('.tree-topper', { rotate: 10, duration: 2.7, yoyo: true, repeat: -1, ease: 'sine.inOut', transformOrigin: '50% 75%' });
    gsap.to('.opening-tree-light span', { scale: 1.18, opacity: 0.55, duration: 2.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.year-number', { y: -13, duration: 3.3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.cloud-a', { x: 45, duration: 22, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.cloud-b', { x: -38, duration: 28, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  }

  // Load the four original character files before revealing the opening scene.
  async function preloadDogs() {
    const paths = [1, 2, 3, 4].map(n => `assets/dogs/dog-${n}.png`);
    await Promise.all(paths.map(path => new Promise(resolve => {
      const image = new Image();
      image.onload = resolve;
      image.onerror = resolve; // Keep the story usable even if one image needs replacing.
      image.src = path;
    })));
  }

  function hideLoader() {
    if (hasGSAP && !reducedMotion) {
      gsap.to(loading, { autoAlpha: 0, duration: 0.7, ease: 'power2.out', onComplete: () => loading.remove() });
      gsap.fromTo('.opening-content > *', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, delay: 0.25, ease: 'power3.out' });
    } else {
      loading.remove();
    }
  }

  resizeCanvas();
  if (!reducedMotion) frame = requestAnimationFrame(drawStars);
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(resizeCanvas);
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(frame);
    else if (!reducedMotion) frame = requestAnimationFrame(drawStars);
  });
  preloadDogs().finally(hideLoader);
})();
