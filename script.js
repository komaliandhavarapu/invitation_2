(() => {
  const c = window.WEDDING_CONFIG || {};
  const $ = (id) => document.getElementById(id);

  const setText = (id, value) => {
    const el = $(id);
    if (el && value != null) el.textContent = value;
  };

  const setImageBackground = (el, src, overlay) => {
    if (!el || !src) return;
    const img = new Image();
    img.onload = () => {
      el.style.backgroundImage = overlay ? `${overlay}, url("${src}")` : `url("${src}")`;
      el.classList.add('has-image');
      const ph = el.querySelector('.photo-placeholder');
      if (ph) ph.style.display = 'none';
    };
    img.src = src;
  };

  // Apply theme CSS variables from config
  const root = document.documentElement;
  Object.entries(c.theme || {}).forEach(([key, value]) => {
    if (!value) return;
    const cssVar = key === 'navyDeep'
      ? '--navy2'
      : '--' + key.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
    root.style.setProperty(cssVar, value);
  });

  // -------------------------------------------------------
  // POPULATE CONTENT FROM CONFIG
  // -------------------------------------------------------
  const couple = c.couple || {};
  const shortNames = couple.shortNames || `${couple.partnerOne || '[Partner One]'} & ${couple.partnerTwo || '[Partner Two]'}`;
  const isRevealed = { value: false };

  function renderDetails(containerId, items) {
    const el = $(containerId);
    if (!el) return;
    el.innerHTML = '';
    (items || []).filter(Boolean).forEach((line) => {
      const p = document.createElement('p');
      p.textContent = line;
      el.appendChild(p);
    });
  }

  function populateTexts(lang) {
    const isUr = lang === 'ur';
    const ur = c.language?.urdu || {};

    document.body.classList.toggle('lang-ur', isUr);
    document.documentElement.lang = isUr ? 'ur' : 'en';

    const p1 = (isUr && ur.partnerOne) || couple.partnerOne || '[Partner One Name]';
    const p2 = (isUr && ur.partnerTwo) || couple.partnerTwo || '[Partner Two Name]';
    const p1Fam = (isUr && ur.partnerOneFamilyLine) || couple.partnerOneFamilyLine || '';
    const p2Fam = (isUr && ur.partnerTwoFamilyLine) || couple.partnerTwoFamilyLine || '';
    const pairText = (isUr && ur.partnerOne && ur.partnerTwo) ? `${ur.partnerOne} اور ${ur.partnerTwo}` : shortNames;

    // Envelope
    setText('sealTop', c.envelope?.sealTopText || 'Tap');
    setText('sealMid', c.envelope?.sealMiddleText || 'to');
    setText('sealBottom', c.envelope?.sealBottomText || 'open');
    setText('invitedStampText', isUr ? 'آپ کو دعوت دی جاتی ہے' : (c.envelope?.stampText || 'YOU ARE INVITED'));

    // Cover
    setText('coverWelcomeTop', isUr ? 'ہم آپ کو خوش آمدید کہتے ہیں' : (c.cover?.welcomeTop || 'We are honored to welcome you to'));
    setText('coverWelcomeSub', isUr ? 'شادی کی تقریب میں' : (c.cover?.welcomeSub || 'the Wedding ceremony of'));
    setText('coverNameOne', p1);
    setText('coverFamilyOne', p1Fam);
    renderDetails('coverDetailsOne', couple.partnerOneDetails);
    setText('coverNameTwo', p2);
    setText('coverFamilyTwo', p2Fam);
    renderDetails('coverDetailsTwo', couple.partnerTwoDetails);
    setText('coverScrollLabel', isUr ? 'نیچے دیکھیں' : (c.cover?.scrollLabel || 'SCROLL'));

    // Welcome Copy
    const welcomeCopy = $('welcomeCopy');
    if (welcomeCopy) {
      if (isUr) {
        welcomeCopy.innerHTML = '';
        welcomeCopy.append('ہم آپ کو ');
        const strong = document.createElement('strong');
        strong.textContent = pairText;
        welcomeCopy.appendChild(strong);
        welcomeCopy.append(' کی شادی کی بابرکت تقریب میں خوش آمدید کہتے ہیں۔ دعا ہے کہ ان کا نیا سفر محبت اور ایمان سے بھرپور ہو ');
        const heart = document.createElement('span');
        heart.className = 'inline-heart';
        heart.textContent = '♥';
        welcomeCopy.appendChild(heart);
      } else {
        const before = c.welcome?.messageBeforeNames || 'We are honored to welcome you to the Wedding ceremony of';
        const after = c.welcome?.messageAfterNames || 'As they begin their journey together in faith and love, we thank you for being part of this blessed occasion';
        welcomeCopy.innerHTML = '';
        welcomeCopy.append(`${before} `);
        const strong = document.createElement('strong');
        strong.id = 'welcomeNames';
        strong.textContent = shortNames;
        welcomeCopy.appendChild(strong);
        welcomeCopy.append(`. ${after} `);
        const heart = document.createElement('span');
        heart.className = 'inline-heart';
        heart.textContent = '♥';
        welcomeCopy.appendChild(heart);
      }
    }

    // Scratch / Date Section
    setText(
      'scratchHeading',
      isRevealed.value
        ? (isUr ? 'ہمارے ہمیشہ کا آغاز' : (c.event?.revealedHeading || 'Our forever begins'))
        : (isUr ? 'تاریخ جاننے کے لیے کھرچیں' : (c.event?.scratchHeading || 'Scratch to Reveal'))
    );
    setText('heartInvitedEyebrow', isUr ? 'آپ مدعو ہیں!' : (c.event?.invitedEyebrow || "You're Invited!"));
    setText('heartDate', (isUr && ur.dateDisplay) || c.event?.dateDisplay || '[Wedding Date]');
    setText('heartDay', (isUr && ur.dayDisplay) || c.event?.dayDisplay || '[Weekday]');
    setText('heartTime', (isUr && ur.timeDisplay) || c.event?.timeDisplay || '[Time]');

    // Countdown
    setText('countdownLine1', isUr ? 'حسین لمحوں کا' : (c.event?.countdownHeadingLine1 || 'Counting Down to'));
    setText('countdownLine2', isUr ? 'انتظار' : (c.event?.countdownHeadingLine2 || 'Forever'));
    setText('labelDays', isUr ? 'دن' : 'DAYS');
    setText('labelHours', isUr ? 'گھنٹے' : 'HOURS');
    setText('labelMinutes', isUr ? 'منٹ' : 'MINUTES');
    setText('labelSeconds', isUr ? 'سیکنڈ' : 'SECONDS');

    // Program Timeline
    setText('timelineHeading', isUr ? 'تقریبات کا شیڈول' : (c.programTimeline?.heading || 'Program Timeline'));

    // Venue
    setText('venueHeading', isUr ? 'مقام' : (c.venue?.heading || 'Venue'));
    setText('venueName', (isUr && ur.venueName) || c.venue?.name || '[Venue Name]');
    setText('venueAddress', (isUr && ur.venueAddress) || c.venue?.address || '[Venue Address]');
    setText('mapLink', isUr ? 'گوگل میپس پر دیکھیں' : (c.venue?.mapButtonLabel || 'View on Google Maps'));

    // Dress Code
    setText('dressHeading', isUr ? 'لباس' : (c.dressCode?.heading || 'Dress Code'));
    setText('dressWomenLabel', isUr ? 'خواتین' : (c.dressCode?.womenLabel || 'Women'));
    setText('dressWomen', c.dressCode?.women || '');
    setText('dressMenLabel', isUr ? 'مرد حضرات' : (c.dressCode?.menLabel || 'Men'));
    setText('dressMen', c.dressCode?.men || '');

    // Pre-Wedding Events
    setText('preWeddingHeading', isUr ? 'شادی سے قبل کی تقریبات' : (c.preWeddingEvents?.heading || 'Pre-Wedding Events'));

    // Transportation / Accommodation / Gifts
    setText('transportationHeading', isUr ? 'آمد و رفت' : (c.transportation?.heading || 'Transportation'));
    setText('transportationText', (isUr && ur.transportationText) || c.transportation?.text || '');
    setText('accommodationHeading', isUr ? 'رہائش' : (c.accommodation?.heading || 'Accommodation'));
    setText('accommodationText', (isUr && ur.accommodationText) || c.accommodation?.text || '');
    setText('giftsHeading', isUr ? 'تحائف' : (c.gifts?.heading || 'Gifts'));
    setText('giftsText', (isUr && ur.giftsText) || c.gifts?.text || '');

    // Send a Message
    setText('messageHeading', isUr ? 'پیغام بھیجیں' : (c.guestMessage?.heading || 'Send a Message'));
    setText('labelGuestName', isUr ? 'آپ کا نام' : (c.guestMessage?.nameLabel || 'Your Name'));
    setText('labelGuestEmail', isUr ? 'ای میل' : (c.guestMessage?.emailLabel || 'Email'));
    setText('labelWishInput', isUr ? 'آپ کا پیغام' : (c.guestMessage?.messageLabel || 'Your Message'));
    setText('sendWishBtn', isUr ? 'پیغام بھیجیں' : (c.guestMessage?.buttonLabel || 'Send Message'));

    const attendingLabel = $('labelGuestAttending');
    if (attendingLabel) {
      attendingLabel.innerHTML = '';
      const sp = document.createElement('span');
      sp.className = 'label-sparkle';
      sp.setAttribute('aria-hidden', 'true');
      sp.textContent = '✿';
      attendingLabel.appendChild(sp);
      attendingLabel.append(` ${isUr ? 'کیا آپ شرکت کریں گے؟' : (c.guestMessage?.attendingLabel || 'Will you be attending?')}`);
    }

    if ($('guestName')) $('guestName').placeholder = c.guestMessage?.namePlaceholder || 'Your full name';
    if ($('guestEmail')) $('guestEmail').placeholder = c.guestMessage?.emailPlaceholder || 'you@example.com';
    if ($('wishInput')) $('wishInput').placeholder = c.guestMessage?.messagePlaceholder || 'Write your wishes...';

    // Closing
    setText('closingLine1', isUr ? 'ہم آپ کے ساتھ خوشیاں' : (c.closing?.line1 || "We can't wait to"));
    setText('closingLine2', isUr ? 'منانے کے منتظر ہیں!' : (c.closing?.line2 || 'celebrate with you!'));
    setText('closingSignature', c.closing?.signature || pairText);
    setText('footerNames', pairText);
    setText('brandCreditLink', c.closing?.brandCredit || 'Create your own wedding invitation');

    // Language button label shows target language
    setText('languageLabel', isUr ? (c.language?.urLabel || 'English') : (c.language?.enLabel || 'Urdu'));
  }

  // Venue Map URL & Illustration visibility
  if ($('mapLink')) {
    const url = c.venue?.mapURL || '';
    $('mapLink').href = /^https?:\/\//i.test(url) ? url : '#';
  }
  if ($('venueIllustration') && c.venue?.showIllustration === false) {
    $('venueIllustration').style.display = 'none';
  }

  // Brand Credit link
  if ($('brandCreditLink')) {
    const bUrl = c.closing?.brandURL || '#';
    $('brandCreditLink').href = /^https?:\/\//i.test(bUrl) ? bUrl : '#';
    if (bUrl === '#') {
      $('brandCreditLink').removeAttribute('target');
    }
  }

  // Render Program Timeline
  const timelineList = $('programTimelineList');
  if (timelineList) {
    timelineList.innerHTML = '';
    (c.programTimeline?.events || []).forEach((ev) => {
      const article = document.createElement('article');
      article.className = 'event-item';

      const h3 = document.createElement('h3');
      h3.textContent = ev.title || '';

      const meta = document.createElement('div');
      meta.className = 'event-meta';
      meta.textContent = ev.dateTime || '';

      const p = document.createElement('p');
      p.textContent = ev.note || '';

      article.append(h3, meta, p);
      timelineList.appendChild(article);
    });
  }

  // Render Pre-Wedding Events
  const preWeddingList = $('preWeddingList');
  if (preWeddingList) {
    preWeddingList.innerHTML = '';
    (c.preWeddingEvents?.events || []).forEach((ev) => {
      const item = document.createElement('article');
      item.className = 'prewedding-item';

      const h3 = document.createElement('h3');
      h3.textContent = ev.title || '';

      const dt = document.createElement('p');
      dt.className = 'prewedding-datetime';
      dt.textContent = ev.dateTime || '';

      const loc = document.createElement('p');
      loc.className = 'prewedding-location';
      loc.textContent = ev.location || '';

      item.append(h3, dt, loc);
      preWeddingList.appendChild(item);
    });
  }

  // Populate RSVP Attending Dropdown
  const attendingSelect = $('guestAttending');
  if (attendingSelect) {
    attendingSelect.innerHTML = '';
    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = c.guestMessage?.attendingPlaceholder || 'Select...';
    attendingSelect.appendChild(defaultOpt);

    (c.guestMessage?.attendingOptions || ['Yes, joyfully attending', 'No, unable to attend']).forEach((optText) => {
      const opt = document.createElement('option');
      opt.value = optText;
      opt.textContent = optText;
      attendingSelect.appendChild(opt);
    });
  }

  // Apply custom media backgrounds if configured
  if (c.media?.envelopeTexture) {
    const texture = c.media.envelopeTexture;
    const textureImage = new Image();
    const stage = $('envelopeStage');
    const layers = [
      { element: document.querySelector('.envelope-paper-base'), top: 0 },
      { element: document.querySelector('.envelope-pocket-bottom'), top: 0.28 },
      { element: document.querySelector('.flap-front'), top: 0.28 }
    ];

    const applyEnvelopeTexture = () => {
      if (!stage || !textureImage.naturalWidth || !textureImage.naturalHeight) return;
      const { width, height } = stage.getBoundingClientRect();
      if (!width || !height) return;

      const scale = Math.max(width / textureImage.naturalWidth, height / textureImage.naturalHeight);
      const textureWidth = textureImage.naturalWidth * scale;
      const textureHeight = textureImage.naturalHeight * scale;
      const textureX = (width - textureWidth) / 2;
      const textureY = (height - textureHeight) / 2;

      layers.forEach(({ element, top }) => {
        if (!element) return;
        element.style.backgroundImage = `linear-gradient(rgba(223,192,197,0.16), rgba(223,192,197,0.16)), url("${texture}")`;
        element.style.backgroundSize = `100% 100%, ${textureWidth}px ${textureHeight}px`;
        element.style.backgroundPosition = `0 0, ${textureX}px ${textureY - height * top}px`;
        element.style.backgroundRepeat = 'no-repeat';
        element.classList.add('has-image');
      });
    };

    textureImage.onload = applyEnvelopeTexture;
    textureImage.onerror = () => console.warn('Unable to load envelope texture:', texture);
    textureImage.src = texture;
    window.addEventListener('resize', applyEnvelopeTexture);
  }
  setImageBackground($('coverArt'), c.media?.invitationCover);
  setImageBackground($('heroPhoto'), c.media?.coupleHero);
  setImageBackground($('venuePhoto'), c.media?.venuePhoto);

  // Subtle 3D pointer parallax over the animated palace background
  const coverArtWrap = $('coverArtWrap');
  if (coverArtWrap && window.matchMedia('(pointer: fine)').matches) {
    coverArtWrap.addEventListener('pointermove', (e) => {
      const rect = coverArtWrap.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      coverArtWrap.style.setProperty('--px', `${(nx * 18).toFixed(1)}px`);
      coverArtWrap.style.setProperty('--py', `${(ny * 14).toFixed(1)}px`);
    });
    coverArtWrap.addEventListener('pointerleave', () => {
      coverArtWrap.style.setProperty('--px', '0px');
      coverArtWrap.style.setProperty('--py', '0px');
    });
  }

  // Spawn animated floating golden/ivory light motes on the blue cover screen
  const coverParticles = $('coverParticles');
  if (coverParticles) {
    for (let i = 0; i < 28; i++) {
      const mote = document.createElement('span');
      mote.className = 'cover-mote';
      const size = 2.5 + Math.random() * 5.5;
      mote.style.width = `${size}px`;
      mote.style.height = `${size}px`;
      mote.style.left = `${8 + Math.random() * 84}%`;
      mote.style.top = `${12 + Math.random() * 78}%`;
      mote.style.animationDuration = `${5.5 + Math.random() * 6}s`;
      mote.style.animationDelay = `${Math.random() * 5}s`;
      coverParticles.appendChild(mote);
    }
  }

  // Language toggle setup
  let currentLang = c.language?.defaultLang === 'ur' ? 'ur' : 'en';
  populateTexts(currentLang);

  if (c.language?.showToggle !== false && $('languageToggle')) {
    $('languageToggle').hidden = false;
    $('languageToggle').addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'ur' : 'en';
      populateTexts(currentLang);
    });
  }

  // -------------------------------------------------------
  // AUDIO CONTROLS
  // -------------------------------------------------------
  const music = $('weddingMusic');
  const musicBtn = $('musicToggle');
  if (music && c.media?.music) {
    music.src = c.media.music;
  }

  async function toggleMusic(forcePlay = false) {
    if (!music || !musicBtn) return;
    if (!c.media?.music) {
      if (!forcePlay) {
        musicBtn.title = 'Add media.music path in config.js to enable background music';
      }
      return;
    }
    try {
      if (music.paused || forcePlay) {
        await music.play();
        musicBtn.classList.add('playing');
      } else {
        music.pause();
        musicBtn.classList.remove('playing');
      }
    } catch (err) {
      console.warn('Audio playback paused by browser policy:', err);
    }
  }

  musicBtn?.addEventListener('click', () => toggleMusic(false));

  // -------------------------------------------------------
  // 1. ENVELOPE OPENING ANIMATION
  // -------------------------------------------------------
  const openingEl = $('opening');
  const openBtn = $('openInvitation');
  let envelopeOpened = false;

  if (openingEl) {
    document.body.classList.add('envelope-locked');
    const openingControls = document.querySelectorAll('.music-control, .language-toggle');
    openingControls.forEach((control) => {
      control.style.display = 'none';
    });
  }

  function openEnvelope() {
    if (envelopeOpened || !openingEl) return;
    envelopeOpened = true;

    openingEl.classList.add('is-opening');

    // Attempt optional background music on first gesture
    if (c.media?.music) {
      toggleMusic(true);
    }

    // Bloom the light after the flap turns open
    setTimeout(() => {
      openingEl.classList.add('is-bursting');
    }, 1300);

    // Fade into the invitation after the burst
    setTimeout(() => {
      openingEl.classList.add('is-opened');
      document.body.classList.remove('envelope-locked');
      const openingControls = document.querySelectorAll('.music-control, .language-toggle');
      openingControls.forEach((control) => {
        control.style.removeProperty('display');
      });
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 2150);
  }

  openBtn?.addEventListener('click', openEnvelope);
  $('envelopeStage')?.addEventListener('click', (e) => {
    if (!envelopeOpened && e.target !== openBtn) {
      openEnvelope();
    }
  });

  // -------------------------------------------------------
  // 2. HEART-SHAPED GLITTER SCRATCH CANVAS & PETAL SHOWER
  // -------------------------------------------------------
  const canvas = $('scratchCanvas');
  const ctx = canvas?.getContext('2d', { willReadFrequently: true });
  const scratchStage = $('scratchStage');
  const scratchSection = $('scratchSection');
  let totalHeartPixels = 0;

  function traceHeartPath(context, w, h) {
    const sx = w / 320;
    const sy = h / 290;
    context.beginPath();
    context.moveTo(160 * sx, 264 * sy);
    context.bezierCurveTo(118 * sx, 228 * sy, 24 * sx, 156 * sy, 24 * sx, 88 * sy);
    context.bezierCurveTo(24 * sx, 38 * sy, 66 * sx, 14 * sy, 108 * sx, 14 * sy);
    context.bezierCurveTo(134 * sx, 14 * sy, 150 * sx, 28 * sy, 160 * sx, 44 * sy);
    context.bezierCurveTo(170 * sx, 28 * sy, 186 * sx, 14 * sy, 212 * sx, 14 * sy);
    context.bezierCurveTo(254 * sx, 14 * sy, 296 * sx, 38 * sy, 296 * sx, 88 * sy);
    context.bezierCurveTo(296 * sx, 156 * sy, 202 * sx, 228 * sy, 160 * sx, 264 * sy);
    context.closePath();
  }

  function initScratchHeart() {
    if (!ctx || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    traceHeartPath(ctx, w, h);
    ctx.clip();

    // Base dusty rose-gold metallic foil gradient
    const baseGrad = ctx.createRadialGradient(w * 0.42, h * 0.35, 16, w * 0.5, h * 0.5, w * 0.65);
    baseGrad.addColorStop(0, '#e3b5b9');
    baseGrad.addColorStop(0.45, '#be8187');
    baseGrad.addColorStop(1, '#985c63');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // Rose-gold glitter texture speckles
    const glitterColors = [
      'rgba(255, 244, 242, 0.75)',
      'rgba(244, 206, 208, 0.65)',
      'rgba(148, 86, 94, 0.55)',
      'rgba(255, 224, 205, 0.6)',
      'rgba(118, 63, 70, 0.4)'
    ];
    for (let i = 0; i < 2400; i++) {
      const gx = Math.random() * w;
      const gy = Math.random() * h;
      const r = 0.6 + Math.random() * 1.4;
      ctx.fillStyle = glitterColors[i % glitterColors.length];
      ctx.beginPath();
      ctx.arc(gx, gy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle specular sheen across top-left of heart
    const sheen = ctx.createLinearGradient(0, 0, w, h);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
    sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.02)');
    sheen.addColorStop(1, 'rgba(70, 30, 35, 0.14)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    // Count initial opaque pixels inside heart for accurate % calculation
    const pixels = ctx.getImageData(0, 0, w, h).data;
    let count = 0;
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] > 20) count++;
    }
    totalHeartPixels = count || 1;
  }

  function startPetals() {
    const box = $('petals');
    if (!box) return;
    box.innerHTML = '';

    for (let i = 0; i < 30; i++) {
      const el = document.createElement('i');
      const isHeart = i % 4 === 0;
      el.className = isHeart ? 'petal mini-heart' : 'petal';
      if (isHeart) el.textContent = '♥';
      el.style.left = `${5 + Math.random() * 90}%`;
      el.style.animationDuration = `${3.4 + Math.random() * 3.4}s`;
      el.style.animationDelay = `${Math.random() * 1.1}s`;
      el.style.transform = `rotate(${Math.random() * 360}deg)`;
      box.appendChild(el);
      setTimeout(() => el.remove(), 7500);
    }
  }

  function completeReveal() {
    if (isRevealed.value) return;
    isRevealed.value = true;
    scratchStage?.classList.add('is-revealed');
    scratchSection?.classList.add('is-revealed');

    setText(
      'scratchHeading',
      currentLang === 'ur' ? 'ہمارے ہمیشہ کا آغاز' : (c.event?.revealedHeading || 'Our forever begins')
    );
    startPetals();
  }

  if (ctx && canvas) {
    initScratchHeart();
    let scratching = false;

    const scratchAt = (clientX, clientY) => {
      if (isRevealed.value) return;
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) * canvas.width) / rect.width;
      const y = ((clientY - rect.top) * canvas.height) / rect.height;

      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let remaining = 0;
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] > 20) remaining++;
      }
      const clearedRatio = 1 - remaining / totalHeartPixels;
      if (clearedRatio >= 0.36) {
        completeReveal();
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      scratching = true;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (scratching) scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointerup', () => { scratching = false; });
    canvas.addEventListener('pointercancel', () => { scratching = false; });
  }

  $('scratchRevealBtn')?.addEventListener('click', completeReveal);

  // -------------------------------------------------------
  // 3. COUNTDOWN TIMER
  // -------------------------------------------------------
  const targetTimestamp = new Date(c.event?.dateISO || '2026-09-30T10:30:00').getTime();
  const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');

  function updateCountdown() {
    if (Number.isNaN(targetTimestamp)) return;
    let diff = Math.max(0, targetTimestamp - Date.now());
    const d = Math.floor(diff / 86400000);
    diff %= 86400000;
    const h = Math.floor(diff / 3600000);
    diff %= 3600000;
    const m = Math.floor(diff / 60000);
    const s = Math.floor(diff / 1000) % 60;

    setText('days', pad2(d));
    setText('hours', pad2(h));
    setText('minutes', pad2(m));
    setText('seconds', pad2(s));
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // -------------------------------------------------------
  // 4. SEND A MESSAGE (4-FIELD RSVP & WISHES FORM)
  // -------------------------------------------------------
  $('wishForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = $('guestName');
    const emailInput = $('guestEmail');
    const attendingInput = $('guestAttending');
    const msgInput = $('wishInput');
    const feedback = $('formFeedback');

    const name = nameInput?.value.trim() || '';
    const email = emailInput?.value.trim() || '';
    const attending = attendingInput?.value.trim() || '';
    const msg = msgInput?.value.trim() || '';

    if (!name) {
      nameInput?.focus();
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = currentLang === 'ur' ? 'براہ کرم اپنا نام درج کریں۔' : 'Please enter your name.';
      }
      return;
    }

    if (!msg) {
      msgInput?.focus();
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = currentLang === 'ur' ? 'براہ کرم اپنا پیغام لکھیں۔' : 'Please write your wishes or message.';
      }
      return;
    }

    const summary = [
      `Wedding Wishes & RSVP for ${shortNames}`,
      `Name: ${name}`,
      email ? `Email: ${email}` : null,
      attending ? `Attending: ${attending}` : null,
      `Message: ${msg}`
    ].filter(Boolean).join('\n');

    const phone = (c.guestMessage?.receiverWhatsApp || '').replace(/\D/g, '');
    const receiverEmail = (c.guestMessage?.receiverEmail || '').trim();

    if (phone) {
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(summary)}`, '_blank', 'noopener');
    } else if (receiverEmail) {
      window.location.href = `mailto:${receiverEmail}?subject=${encodeURIComponent(`Wedding Wishes from ${name}`)}&body=${encodeURIComponent(summary)}`;
    }

    if (feedback) {
      feedback.hidden = false;
      feedback.textContent = phone || receiverEmail
        ? (currentLang === 'ur' ? 'شکریہ! آپ کا پیغام بھیجنے کے لیے تیار ہے۔' : 'Thank you! Your wishes have been prepared to send.')
        : (currentLang === 'ur'
            ? `شکریہ ${name}! آپ کا پیغام محفوظ کر لیا گیا ہے۔ (WhatsApp/Email فعال کرنے کے لیے config.js میں رابطہ نمبر شامل کریں)`
            : `Thank you, ${name}! Your message has been recorded. (Add receiverWhatsApp or receiverEmail in config.js to receive messages directly.)`);
    }

    e.target.reset();
  });

  // -------------------------------------------------------
  // 5. SUBTLE SCROLL REVEAL
  // -------------------------------------------------------
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal-target').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal-target').forEach((el) => el.classList.add('is-visible'));
  }
})();
