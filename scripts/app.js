/* ===========================================================================
   app.js - Slide deck runtime (dynamic slides + nav + speaker notes + scaling)
   =========================================================================== */

(() => {
  const deck = document.querySelector('.deck');
  const wrapper = document.querySelector('.slide-wrapper');
  const total = document.getElementById('slide-total');
  const current = document.getElementById('slide-current');
  const progress = document.getElementById('progress-fill');
  const segmentsList = document.getElementById('segments-list');
  const speakerNote = document.getElementById('speaker-note');
  const speakerBody = document.getElementById('speaker-body');
  const speakerTitle = document.getElementById('speaker-title');
  const hud = document.getElementById('hud');
  const helpOverlay = document.getElementById('help-overlay');

  const segmentNames = {
    G0: '2026 Reality',
    G1: 'System Design',
    G2: '0->1 Hypothesis',
    G3: '1->100 Harness',
    G4: '100->1000 Verify',
    G5: 'Three Myths',
    G6: 'Do-Not Auto',
    G7: 'Action + Close',
  };

  let slides = [];
  let totalSlides = 0;
  let segmentMap = [];
  let notesData = {};
  let idx = 0;

  // --- Scaling: fit 1920x1080 into the viewport ---
  function fit() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / 1920, vh / 1080);
    if (wrapper) wrapper.style.transform = `scale(${scale})`;
  }
  window.addEventListener('resize', fit);
  fit();

  // --- Dynamic slide loading ---
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Unable to load ${src}`));
      document.head.appendChild(script);
    });
  }

  async function loadSlides() {
    const manifest = Array.isArray(window.slideDeckManifest) ? window.slideDeckManifest : [];

    if (!manifest.length) {
      slides = Array.from(document.querySelectorAll('.slide'));
      totalSlides = slides.length;
      return;
    }

    window.slideDeckSlides = [];
    window.registerSlide = slide => {
      window.slideDeckSlides.push(slide);
    };

    for (const src of manifest) {
      await loadScript(src);
    }

    renderSlides(window.slideDeckSlides);
  }

  function renderSlides(slideData) {
    notesData = {};
    if (!wrapper) return;

    wrapper.innerHTML = slideData.map((slide, i) => {
      const slideNo = i + 1;
      const tone = slide.tone ? ` data-tone="${escapeAttr(slide.tone)}"` : '';
      notesData[String(slideNo)] = slide.notes || '';
      return `<section class="slide" data-slide="${slideNo}" data-title="${escapeAttr(slide.title || '')}" data-segment="${escapeAttr(slide.segment || '')}"${tone}${i === 0 ? ' data-active="true"' : ''}>${slide.html || ''}</section>`;
    }).join('\n\n');

    slides = Array.from(document.querySelectorAll('.slide'));
    totalSlides = slides.length;
    buildSegmentMap();
    if (total) total.textContent = String(totalSlides).padStart(2, '0');
  }

  function escapeAttr(value) {
    return String(value).replace(/[&"]/g, c => ({ '&': '&amp;', '"': '&quot;' }[c]));
  }

  // --- Navigation state ---
  function getInitialIndex() {
    const m = location.hash.match(/^#slide-(\d+)/);
    if (m) {
      const n = parseInt(m[1], 10) - 1;
      if (n >= 0 && n < totalSlides) return n;
    }
    return 0;
  }

  function show(n, push = true) {
    if (!totalSlides) return;
    if (n < 0) n = 0;
    if (n >= totalSlides) n = totalSlides - 1;
    idx = n;
    slides.forEach((s, i) => {
      s.dataset.active = i === idx ? 'true' : 'false';
    });
    if (current) current.textContent = String(idx + 1).padStart(2, '0');
    if (progress) progress.style.width = `${((idx + 1) / totalSlides) * 100}%`;
    updateSegments();
    updateSpeakerNote();
    if (push) history.replaceState(null, '', `#slide-${idx + 1}`);
  }

  function next() { show(idx + 1); }
  function prev() { show(idx - 1); }

  // --- Segments (derived from consecutive slide data-segment values) ---
  function buildSegmentMap() {
    segmentMap = [];
    slides.forEach((slide, i) => {
      const id = slide.dataset.segment || 'G?';
      const last = segmentMap[segmentMap.length - 1];
      if (last && last.id === id) {
        last.range[1] = i + 1;
      } else {
        segmentMap.push({ id, name: segmentNames[id] || id, range: [i + 1, i + 1] });
      }
    });
  }

  function renderSegments() {
    if (!segmentsList) return;
    segmentsList.innerHTML = segmentMap.map(s =>
      `<li data-seg="${escapeAttr(s.id)}" title="${escapeAttr(s.name)}">${escapeHtml(s.id)}</li>`
    ).join('');
  }

  function updateSegments() {
    if (!segmentsList) return;
    const active = segmentMap.find(s => idx + 1 >= s.range[0] && idx + 1 <= s.range[1]);
    Array.from(segmentsList.children).forEach(li => {
      li.dataset.active = active && li.dataset.seg === active.id ? 'true' : 'false';
    });
  }

  // --- Speaker notes ---
  function loadInlineNotes() {
    const inline = document.getElementById('speaker-notes-data');
    if (!inline) return;
    try {
      notesData = { ...notesData, ...JSON.parse(inline.textContent) };
    } catch (e) {
      notesData = { ...notesData };
    }
  }

  function updateSpeakerNote() {
    if (!speakerBody || !totalSlides) return;
    const slide = slides[idx];
    const slideNum = slide?.dataset.slide || String(idx + 1);
    const slideTitle = slide?.dataset.title || `Slide ${slideNum}`;
    const note = notesData[slideNum] || slide?.dataset.notes || '';
    if (speakerTitle) speakerTitle.textContent = `Slide ${slideNum} · ${slideTitle}`;
    speakerBody.innerHTML = formatNote(note);
  }

  function formatNote(raw) {
    if (!raw) return '<p class="ink-muted">(尚未撰寫 speaker note)</p>';
    return raw.split(/\n\s*\n/).map(p =>
      '<p>' + escapeHtml(p)
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/`([^`]+)`/g, '<em>$1</em>')
      + '</p>'
    ).join('');
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  }

  function toggleSpeakerNote() {
    if (!speakerNote) return;
    const v = speakerNote.dataset.visible === 'true';
    speakerNote.dataset.visible = v ? 'false' : 'true';
  }

  function togglePresenterMode() {
    const cur = document.body.dataset.mode === 'speaker';
    document.body.dataset.mode = cur ? 'present' : 'speaker';
    if (speakerNote) speakerNote.dataset.visible = cur ? 'false' : 'true';
    showHud(cur ? 'Presenter mode OFF' : 'Presenter mode ON', 1200);
  }

  // --- HUD ---
  let hudTimer = null;
  function showHud(text, ms = 800) {
    if (!hud) return;
    hud.innerHTML = text;
    hud.dataset.visible = 'true';
    if (hudTimer) clearTimeout(hudTimer);
    hudTimer = setTimeout(() => {
      hud.dataset.visible = 'false';
    }, ms);
  }

  // --- Demo cue toggle ---
  function toggleDemoCue() {
    const slide = slides[idx];
    if (!slide) return;
    const cues = slide.querySelectorAll('.demo-cue');
    cues.forEach(c => {
      const s = c.dataset.state || 'ready';
      c.dataset.state = s === 'live' ? 'ready' : 'live';
    });
    showHud(cues.length ? 'Demo cue: live' : 'No demo cue on this slide', 900);
  }

  function toggleFallback() {
    const slide = slides[idx];
    if (!slide) return;
    const cues = slide.querySelectorAll('.demo-cue');
    cues.forEach(c => {
      c.dataset.state = c.dataset.state === 'fallback' ? 'ready' : 'fallback';
    });
    showHud(cues.length ? 'Demo: fallback (screenshot)' : 'No demo cue', 900);
  }

  // --- Version switch (Interaction 30s/90s/3min) ---
  function switchVersion(version) {
    const slide = slides[idx];
    if (!slide) return;
    const prompts = slide.querySelectorAll('[data-version]');
    if (!prompts.length) {
      showHud('No interaction on this slide', 800);
      return;
    }
    prompts.forEach(p => p.dataset.version = version);
    showHud(`Interaction -> <kbd>${version}</kbd>`, 1100);
  }

  // --- Jump-to mode ---
  let jumpBuf = '';
  let jumpTimer = null;
  function startJump() {
    jumpBuf = '';
    showHud('Jump -> type number, Enter', 4000);
  }
  function appendJump(d) {
    jumpBuf += d;
    showHud(`Jump -> ${jumpBuf}`, 2000);
    if (jumpTimer) clearTimeout(jumpTimer);
    jumpTimer = setTimeout(commitJump, 1500);
  }
  function commitJump() {
    if (!jumpBuf) return;
    const n = parseInt(jumpBuf, 10);
    if (n >= 1 && n <= totalSlides) show(n - 1);
    jumpBuf = '';
  }

  // --- Help overlay ---
  function toggleHelp() {
    if (!helpOverlay) return;
    const v = helpOverlay.dataset.visible === 'true';
    helpOverlay.dataset.visible = v ? 'false' : 'true';
  }

  // --- Keyboard handling ---
  let inJumpMode = false;
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    const k = e.key;

    if (helpOverlay?.dataset.visible === 'true' && k !== '?' && k !== 'Escape' && k !== 'h') {
      toggleHelp();
    }

    if (inJumpMode) {
      if (/^\d$/.test(k)) { appendJump(k); return; }
      if (k === 'Enter') { commitJump(); inJumpMode = false; return; }
      if (k === 'Escape') { jumpBuf = ''; inJumpMode = false; showHud('Jump cancelled', 600); return; }
    }

    switch (k) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        e.preventDefault(); next(); break;
      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault(); prev(); break;
      case 'Home':
        e.preventDefault(); show(0); break;
      case 'End':
        e.preventDefault(); show(totalSlides - 1); break;
      case 's':
      case 'S':
        e.preventDefault(); toggleSpeakerNote(); break;
      case 'p':
      case 'P':
        e.preventDefault(); togglePresenterMode(); break;
      case 'g':
      case 'G':
        e.preventDefault(); inJumpMode = true; startJump(); break;
      case 'd':
      case 'D':
        e.preventDefault(); toggleDemoCue(); break;
      case 'f':
      case 'F':
        e.preventDefault(); toggleFallback(); break;
      case '1':
        e.preventDefault(); switchVersion('30s'); break;
      case '2':
        e.preventDefault(); switchVersion('90s'); break;
      case '3':
        e.preventDefault(); switchVersion('3min'); break;
      case '?':
      case 'h':
      case 'H':
        e.preventDefault(); toggleHelp(); break;
      case 'Escape':
        if (helpOverlay?.dataset.visible === 'true') toggleHelp();
        else if (speakerNote?.dataset.visible === 'true') toggleSpeakerNote();
        break;
    }
  });

  // --- Hash change (manual URL update) ---
  window.addEventListener('hashchange', () => {
    const n = getInitialIndex();
    if (n !== idx) show(n);
  });

  // --- Click navigation (right half = next, left half = prev) ---
  if (deck) {
    deck.addEventListener('click', e => {
      if (e.target.closest('.speaker-note, .help-overlay, .hud, a, button')) return;
      const x = e.clientX;
      const w = window.innerWidth;
      if (x > w * 0.6) next();
      else if (x < w * 0.4) prev();
    });
  }

  function applyModeFromUrl() {
    const params = new URLSearchParams(location.search);
    if (params.get('mode') === 'speaker') {
      document.body.dataset.mode = 'speaker';
      if (speakerNote) speakerNote.dataset.visible = 'true';
    } else {
      document.body.dataset.mode = 'present';
    }
  }

  async function init() {
    applyModeFromUrl();
    try {
      await loadSlides();
      loadInlineNotes();
      buildSegmentMap();
      renderSegments();
      show(getInitialIndex(), false);
    } catch (error) {
      if (wrapper) {
        wrapper.innerHTML = `<section class="slide" data-active="true"><div class="slide-padded slide-stack-center"><h1 class="text-h1">簡報載入失敗</h1><p class="text-lead ink-secondary">${escapeHtml(error.message)}</p></div></section>`;
      }
      showHud('Slides failed to load', 3000);
      console.error(error);
    }
  }

  init();
})();
