// ============================================
// Brainwave Foundation — main interactions
// ============================================

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ----- Nav: scroll state + mobile burger + active link -----
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 12) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const burger = nav.querySelector('.nav-burger');
    if (burger) {
      burger.addEventListener('click', () => {
        nav.classList.toggle('is-open');
        const expanded = nav.classList.contains('is-open');
        burger.setAttribute('aria-expanded', String(expanded));
      });
      nav.querySelectorAll('.nav-link').forEach(l => {
        l.addEventListener('click', () => nav.classList.remove('is-open'));
      });
    }

    // Live URLs have no ".html" (see _redirects), so compare page names without it.
    const pageName = (path) => (path.split('/').pop() || 'index').toLowerCase().replace(/\.html$/, '');
    const here = pageName(window.location.pathname);
    nav.querySelectorAll('.nav-link').forEach(link => {
      if (pageName(link.getAttribute('href') || '') === here) {
        link.classList.add('is-active');
      }
    });
  }

  // ----- Scroll reveal via IntersectionObserver -----
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger, .reveal-slide-left, .reveal-slide-right, .reveal-scale, .h-reveal, .pyramid-svg-wrap, .map-svg');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // also unlock pyramid layer children
          entry.target.querySelectorAll('.pyramid-layer').forEach(l => l.classList.add('is-visible'));
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => {
      el.classList.add('is-visible');
      el.querySelectorAll('.pyramid-layer').forEach(l => l.classList.add('is-visible'));
    });
  }

  // ----- Counter animation -----
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const animateCount = (el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const duration = 1600;
      if (reduceMotion) {
        el.textContent = prefix + formatNumber(target, decimals) + suffix;
        return;
      }
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const v = target * eased;
        el.textContent = prefix + formatNumber(v, decimals) + suffix;
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = prefix + formatNumber(target, decimals) + suffix;
      };
      requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const cio = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(c => cio.observe(c));
    } else {
      counters.forEach(animateCount);
    }
  }

  function formatNumber(v, decimals) {
    if (v >= 100000) return Math.round(v).toLocaleString('en-IN');
    return v.toFixed(decimals);
  }

  // ----- Pyramid: hover/click sync between layer and detail card -----
  const pyramidLayers = document.querySelectorAll('[data-pyramid-layer]');
  const pyramidDetails = document.querySelectorAll('[data-pyramid-detail]');
  const setPyramidActive = (idx) => {
    pyramidDetails.forEach(d => d.classList.toggle('is-active', d.dataset.pyramidDetail === idx));
    pyramidLayers.forEach(l => {
      l.style.opacity = l.dataset.pyramidLayer === idx ? '1' : '0.55';
    });
  };
  pyramidLayers.forEach(l => {
    l.addEventListener('mouseenter', () => setPyramidActive(l.dataset.pyramidLayer));
    l.addEventListener('click', () => setPyramidActive(l.dataset.pyramidLayer));
    l.style.cursor = 'pointer';
  });
  pyramidDetails.forEach(d => {
    d.addEventListener('mouseenter', () => setPyramidActive(d.dataset.pyramidDetail));
    d.addEventListener('click', () => setPyramidActive(d.dataset.pyramidDetail));
  });

  // ----- FAQ accordion + tabs -----
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => q.parentElement.classList.toggle('is-open'));
  });

  document.querySelectorAll('[data-faq-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      const group = tab.dataset.faqTab;
      tab.parentElement.querySelectorAll('[data-faq-tab]').forEach(t => t.classList.toggle('is-active', t === tab));
      document.querySelectorAll('[data-faq-group]').forEach(g => {
        g.style.display = g.dataset.faqGroup === group ? 'block' : 'none';
      });
    });
  });

  // ----- Scholarship Calculator -----
  const calcClass = document.getElementById('calc-class');
  const calcSubjects = document.getElementById('calc-subjects');
  const calcFeeEl = document.getElementById('calc-fee');
  const calcRewardEl = document.getElementById('calc-reward');
  const calcRoiEl = document.getElementById('calc-roi');

  if (calcClass && calcFeeEl) {
    const feeForClass = (cls) => {
      if (cls <= 2) return 150;
      if (cls <= 8) return 200;
      return 250;
    };
    // Free subject offer: pay for 3, get 4. Pay for 5, get 7.
    const billableFor = (subjects) => {
      if (subjects === 4) return 3;
      if (subjects > 5) return 5;
      return subjects;
    };
    // Nursery to Class 2 have four subjects: Maths, Science, English, Drawing.
    const maxSubjectsFor = (cls) => (cls <= 2 ? 4 : 7);
    const freeBanner = document.getElementById('free-banner');
    const updateCalc = () => {
      const cls = parseInt(calcClass.value, 10);
      const max = maxSubjectsFor(cls);
      Array.from(calcSubjects.options).forEach(o => { o.disabled = Number(o.value) > max; });
      if (Number(calcSubjects.value) > max) calcSubjects.value = String(max);
      const subjects = parseInt(calcSubjects.value, 10) || 1;
      const billable = billableFor(subjects);
      const perSubject = feeForClass(cls);
      const fee = perSubject * billable;
      const savings = perSubject * (subjects - billable);
      const reward = 100000;
      calcFeeEl.textContent = '₹' + fee.toLocaleString('en-IN');
      calcRewardEl.textContent = '₹' + reward.toLocaleString('en-IN');
      if (calcRoiEl) {
        const ratio = Math.round(reward / fee);
        calcRoiEl.textContent = ratio.toLocaleString('en-IN') + '×';
      }
      if (freeBanner) {
        const extra = subjects === 3 ? '1 more subject' : (subjects === 5 && max === 7 ? '2 more subjects' : '');
        let note = '';
        if (savings > 0) note = 'Free-subject offer applied · saved ₹' + savings.toLocaleString('en-IN') + ' on your enrolment';
        else if (extra) note = 'Free-subject offer: you can add ' + extra + ' at no extra fee';
        freeBanner.textContent = note;
        freeBanner.style.display = note ? 'block' : 'none';
      }
    };
    calcClass.addEventListener('change', updateCalc);
    if (calcSubjects) calcSubjects.addEventListener('change', updateCalc);
    updateCalc();
  }

  // ----- Sample Question check -----
  document.querySelectorAll('[data-question]').forEach(qBlock => {
    const correct = qBlock.dataset.correct;
    qBlock.querySelectorAll('.q-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        qBlock.querySelectorAll('.q-opt').forEach(o => { o.classList.remove('is-correct'); o.classList.remove('is-wrong'); });
        if (opt.dataset.opt === correct) opt.classList.add('is-correct');
        else {
          opt.classList.add('is-wrong');
          qBlock.querySelectorAll('.q-opt').forEach(o => {
            if (o.dataset.opt === correct) o.classList.add('is-correct');
          });
        }
      });
    });
  });

  // ----- Subject filter on Olympiad page -----
  const subjPicker = document.getElementById('subj-picker');
  if (subjPicker) {
    subjPicker.addEventListener('change', () => {
      const which = subjPicker.value;
      document.querySelectorAll('[data-subj-card]').forEach(c => {
        c.style.display = (which === 'all' || c.dataset.subjCard === which) ? '' : 'none';
      });
    });
  }

  // ----- Contact form: open WhatsApp with the message pre-filled -----
  // The site has no backend: the visitor still has to press Send inside WhatsApp.
  document.querySelectorAll('form[data-whatsapp]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (name) => form.elements[name].value.trim();
      const text = [
        'New enquiry from brainwaveolympiads.in',
        'Name: ' + val('name'),
        'I am: ' + val('reason'),
        'Phone: ' + val('phone'),
        'Email: ' + val('email'),
        '',
        val('message')
      ].join('\n');
      const url = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(text);

      // The form is not reset, so nothing is lost if WhatsApp does not open.
      const win = window.open(url, '_blank');
      if (win) {
        win.opener = null;
        showToast('Opening WhatsApp. Press Send there to reach us.');
      } else {
        window.location.href = url;
      }
    });
  });

  function showToast(msg) {
    let t = document.querySelector('.toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'toast';
      t.setAttribute('role', 'status');
      t.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);background:#0F172A;color:#F8FAFC;padding:14px 20px;border-radius:10px;font-family:Inter,sans-serif;font-size:14px;font-weight:500;opacity:0;transition:opacity 250ms,transform 250ms;z-index:100;box-shadow:0 12px 32px rgba(2,6,23,0.25);border:1px solid #CA8A04;';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    requestAnimationFrame(() => {
      t.style.opacity = '1';
      t.style.transform = 'translateX(-50%) translateY(0)';
    });
    clearTimeout(t._hideT);
    t._hideT = setTimeout(() => {
      t.style.opacity = '0';
      t.style.transform = 'translateX(-50%) translateY(20px)';
    }, 3200);
  }

  // ----- Smooth anchor scroll offset for fixed navbar -----
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return;
      const tgt = document.getElementById(targetId);
      if (tgt) {
        e.preventDefault();
        const top = tgt.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });
  });

  // ====================================================
  // v4 CINEMATIC: cursor, magnetic, tilt, particles, draw
  // ====================================================

  const isCinematic = document.body.classList.contains('cinematic');
  const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ----- Custom cursor (desktop only, cinematic pages) — with state text -----
  if (isCinematic && isDesktop && !reduceMotion) {
    const dot = document.createElement('div');
    const ring = document.createElement('div');
    const label = document.createElement('div');
    dot.className = 'cursor-dot';
    ring.className = 'cursor-ring';
    label.className = 'cursor-label';
    document.body.appendChild(dot);
    document.body.appendChild(ring);
    document.body.appendChild(label);

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
      label.style.transform = `translate(calc(${mx}px - 50%), calc(${my}px - 50% + 38px))`;
    });

    const animateRing = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      requestAnimationFrame(animateRing);
    };
    animateRing();

    const labelFor = (el) => {
      if (el.hasAttribute('data-cursor')) return el.getAttribute('data-cursor');
      if (el.tagName === 'A' && el.getAttribute('href') && el.getAttribute('href').startsWith('#')) return 'Jump';
      if (el.tagName === 'A' && el.getAttribute('target') === '_blank') return 'Open';
      if (el.tagName === 'A') return 'View';
      if (el.tagName === 'BUTTON' && el.type === 'submit') return 'Send';
      if (el.tagName === 'BUTTON') return 'Click';
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return 'Type';
      if (el.tagName === 'SELECT') return 'Choose';
      if (el.tagName === 'LABEL') return '';
      return 'Tap';
    };

    document.querySelectorAll('a, button, .pyramid-detail, .feature-tile, .drill-pick, .faq-q, .q-opt, .wall-tile, select, input, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover');
        label.textContent = labelFor(el);
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
        label.textContent = '';
      });
    });
  }

  // ----- Luxury loader: dismiss on load -----
  const loader = document.querySelector('.lux-loader');
  if (loader) {
    const hide = () => {
      setTimeout(() => loader.classList.add('is-out'), 600);
    };
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide);
  }

  // ----- Magnetic CTAs (cinematic buttons) -----
  if (isDesktop && !reduceMotion) {
    document.querySelectorAll('.btn-cine').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = x - rect.width / 2;
        const cy = y - rect.height / 2;
        btn.style.transform = `translate(${cx * 0.18}px, ${cy * 0.22}px)`;
        btn.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
        btn.style.setProperty('--my', `${(y / rect.height) * 100}%`);
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // ----- Feature tile cursor-tracked glow -----
  document.querySelectorAll('.feature-tile').forEach(tile => {
    tile.addEventListener('mousemove', (e) => {
      const rect = tile.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      tile.style.setProperty('--mx', `${x}%`);
      tile.style.setProperty('--my', `${y}%`);
    });
  });

  // ----- Particle background (cinema hero) -----
  const heroCanvas = document.querySelector('.cinema-hero canvas.particles');
  if (heroCanvas && !reduceMotion) {
    const ctx = heroCanvas.getContext('2d');
    let w = heroCanvas.width = heroCanvas.offsetWidth;
    let h = heroCanvas.height = heroCanvas.offsetHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    heroCanvas.width = w * dpr; heroCanvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const count = Math.min(60, Math.floor((w * h) / 18000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.4 + 0.4,
      a: Math.random() * 0.5 + 0.2,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(202, 138, 4, ${p.a})`;
        ctx.fill();
      });
      requestAnimationFrame(tick);
    };
    tick();

    window.addEventListener('resize', () => {
      w = heroCanvas.offsetWidth; h = heroCanvas.offsetHeight;
      heroCanvas.width = w * dpr; heroCanvas.height = h * dpr;
      ctx.scale(dpr, dpr);
    });
  }

  // ----- Pyramid scroll-draw -----
  const pyDraw = document.querySelector('.pyramid-draw');
  if (pyDraw && 'IntersectionObserver' in window) {
    const pio = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          pio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    pio.observe(pyDraw);
  }

  // ----- Mask reveal headings -----
  const maskEls = document.querySelectorAll('.intro-mask');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const mio = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          mio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    maskEls.forEach(el => mio.observe(el));
  } else {
    maskEls.forEach(el => el.classList.add('is-visible'));
  }

})();
