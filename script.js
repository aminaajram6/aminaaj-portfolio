const STORAGE_KEYS = {
  lang: "amina_lang",
  theme: "amina_theme",
  palette: "amina_palette"
};

const BOOTSTRAP_CSS = {
  ltr: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
  rtl: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css"
};

const i18n = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.story": "Story",
    "nav.highlights": "Highlights",
    "nav.playground": "Playground",
    "nav.quotes": "Quotes",
    "nav.contact": "Contact",
    "nav.theme": "Theme",
    "nav.connect": "Connect",

    "hero.eyebrow": "Master student · Lebanon · Mother of 9",
    "hero.title1": "Amina Ajram",
    "hero.title2": "soft power, loud soul",
    "hero.subtitle": "A long-scroll personal space shaped around ambition, care, curiosity, and beauty. Built with motion, glow, glass, and character.",
    "hero.cta1": "Start Scrolling",
    "hero.cta2": "Open Playground",
    "hero.stat1": "Children",
    "hero.stat2": "Master Journey",
    "hero.stat3": "Grace Under Pressure",
    "hero.panelTitle": "Presence Panel",
    "hero.kpi1.title": "Academic Drive",
    "hero.kpi1.sub": "Master student at the Lebanese University",
    "hero.kpi2.title": "Family Strength",
    "hero.kpi2.sub": "A mother of 9 with extraordinary energy",
    "hero.kpi3.title": "Rooted in Lebanon",
    "hero.kpi3.sub": "Grounded, warm, and full of vision",
    "hero.badgeTitle": "This site is meant to feel alive",
    "hero.badgeSub": "Scroll for glow, play, mood, and motion.",
    "hero.badgeCta": "Explore",
    "hero.scroll": "Scroll",

    "about.kicker": "About",
    "about.title": "A beautiful contradiction",
    "about.body": "Scholar and caregiver. Quiet and powerful. Tender and unbreakable. Amina’s story carries discipline, patience, intelligence, and a deeply human kind of leadership.",
    "about.f1.title": "Lifelong learner",
    "about.f1.body": "Always growing, always absorbing, always moving forward.",
    "about.f2.title": "Magnetic presence",
    "about.f2.body": "Warmth, depth, and resilience wrapped in elegance.",
    "about.p1": "Curious mind",
    "about.p2": "Strong heart",
    "about.p3": "Elegant chaos",
    "about.badge.title": "Soft glow. Sharp will.",
    "about.badge.sub": "A page with personality, not just sections.",

    "vm.visionTitle": "Vision",
    "vm.visionBody": "To keep becoming more expansive without losing softness, to learn deeply, and to leave a warm mark wherever she stands.",
    "vm.missionTitle": "Energy",
    "vm.missionBody": "To combine education, motherhood, faith in growth, and beauty into one unmistakable presence.",

    "story.kicker": "Storyline",
    "story.title": "A scroll through presence",
    "story.subtitle": "Not a resume. Not a template. A cinematic timeline with atmosphere.",
    "story.s1.title": "Rooted",
    "story.s1.body": "Life began with devotion, family, and a strong sense of values that never left.",
    "story.s2.title": "Growing",
    "story.s2.body": "Curiosity kept widening the horizon, shaping a voice that thinks deeply and moves intentionally.",
    "story.s3.title": "Balancing worlds",
    "story.s3.body": "Motherhood and ambition met, not as opposites, but as a powerful form of harmony.",
    "story.s4.title": "Master path",
    "story.s4.body": "Lebanese University became another chapter in a longer journey of depth, discipline, and becoming.",
    "story.s5.title": "Still unfolding",
    "story.s5.body": "The story is not complete. That is what makes it beautiful.",

    "highlights.kicker": "Highlights",
    "highlights.title": "Things that make this page pulse",
    "highlights.subtitle": "A curated set of playful, elegant, eye-catching blocks.",
    "highlights.h1.title": "Blur and glow",
    "highlights.h1.body": "Soft neon clouds and glass layers build a moody premium atmosphere.",
    "highlights.h2.title": "Mini interactions",
    "highlights.h2.body": "Tiny playful details make the page feel less static and more alive.",
    "highlights.h3.title": "Words with mood",
    "highlights.h3.body": "Lines and phrases chosen to feel cinematic instead of generic.",
    "highlights.sideQuote": "“Some people are not loud, but their presence changes the whole room.”",
    "highlights.sideTag": "Presence, patience, possibility",

    "play.kicker": "Playground",
    "play.title": "A tiny playful corner",
    "play.subtitle": "Mood switchers, tiny game energy, and little interactions for delight.",
    "play.gameTitle": "Catch the light",
    "play.gameBody": "Tap the glowing orb as many times as you can. It keeps escaping.",
    "play.score": "Score",
    "play.paletteTitle": "Mood palette",
    "play.paletteBody": "Switch the accent atmosphere without breaking the design.",
    "play.wordTitle": "Word spark",
    "play.wordBtn": "Shuffle word",
    "play.vibeTitle": "Vibe meter",
    "play.vibe62": "steady glow",

    "quotes.kicker": "Quotes",
    "quotes.title": "Lines for the scroll",
    "quotes.subtitle": "Fragments of feeling placed between the sections like light.",
    "quotes.q1": "“Gentle does not mean weak.”",
    "quotes.q2": "“Some strength arrives quietly.”",
    "quotes.q3": "“Beauty becomes louder when it is honest.”",
    "quotes.q4": "“A full life can still carry elegance.”",
    "quotes.q5": "“Resilience can be radiant.”",
    "quotes.q6": "“Not every masterpiece is noisy.”",

    "contact.kicker": "Contact",
    "contact.title": "Let the page end softly",
    "contact.subtitle": "Reach out, say hello, or simply leave a kind message.",
    "contact.form.name": "Name",
    "contact.form.email": "Email",
    "contact.form.message": "Message",
    "contact.form.send": "Send Message",
    "contact.form.privacy": "Your message stays here on the page.",
    "contact.info.emailTitle": "Email",
    "contact.info.addressTitle": "Location",
    "contact.info.addressBody": "Lebanon",
    "contact.final.title": "Last line",
    "contact.final.body": "Some websites inform. Some websites perform. This one tries to feel.",

    "footer.blurb": "A long-scroll portfolio with glow, softness, motion, and personality.",
    "toast.sent": "Message sent."
  },

  ar: {
    "nav.home": "الرئيسية",
    "nav.about": "عن أمينة",
    "nav.story": "الحكاية",
    "nav.highlights": "اللمسات",
    "nav.playground": "المساحة التفاعلية",
    "nav.quotes": "الاقتباسات",
    "nav.contact": "تواصل",
    "nav.theme": "المظهر",
    "nav.connect": "تواصل",

    "hero.eyebrow": "طالبة ماجستير · لبنان · أم لـ 9",
    "hero.title1": "أمينة عجرم",
    "hero.title2": "قوة هادئة وروح لا تُنسى",
    "hero.subtitle": "مساحة شخصية طويلة التمرير، فيها طموح ودفء وفضول وجمال، مع حركة ولمعان وطبقات وإحساس حي.",
    "hero.cta1": "ابدأ التمرير",
    "hero.cta2": "افتح المساحة التفاعلية",
    "hero.stat1": "أطفال",
    "hero.stat2": "رحلة ماجستير",
    "hero.stat3": "ثبات وأناقة",
    "hero.panelTitle": "لوحة الحضور",
    "hero.kpi1.title": "شغف أكاديمي",
    "hero.kpi1.sub": "طالبة ماجستير في الجامعة اللبنانية",
    "hero.kpi2.title": "قوة عائلية",
    "hero.kpi2.sub": "أم لـ 9 بطاقة استثنائية",
    "hero.kpi3.title": "جذورها في لبنان",
    "hero.kpi3.sub": "ثابتة ودافئة ومليئة بالرؤية",
    "hero.badgeTitle": "هذا الموقع صُمم ليشعر بالحياة",
    "hero.badgeSub": "مرّر لتكتشف الوهج واللعب والمزاج والحركة.",
    "hero.badgeCta": "اكتشف",
    "hero.scroll": "مرّر",

    "about.kicker": "عن أمينة",
    "about.title": "تناقض جميل",
    "about.body": "طالبة ومربية. هادئة وقوية. رقيقة ولا تُكسر. حكاية أمينة تحمل الانضباط والصبر والذكاء ونوعًا إنسانيًا عميقًا من الحضور.",
    "about.f1.title": "تعلّم مستمر",
    "about.f1.body": "تنمو دائمًا، وتتعلم دائمًا، وتتقدم بخطى ثابتة.",
    "about.f2.title": "حضور آسر",
    "about.f2.body": "دفء وعمق وصلابة ملفوفة بالأناقة.",
    "about.p1": "عقل فضولي",
    "about.p2": "قلب قوي",
    "about.p3": "فوضى أنيقة",
    "about.badge.title": "وهج ناعم. إرادة حادة.",
    "about.badge.sub": "صفحة لها شخصية، لا مجرد أقسام.",

    "vm.visionTitle": "الرؤية",
    "vm.visionBody": "أن تتسع أكثر دون أن تفقد نعومتها، وأن تتعلم بعمق، وأن تترك أثرًا دافئًا أينما كانت.",
    "vm.missionTitle": "الطاقة",
    "vm.missionBody": "أن تجمع التعليم والأمومة والإيمان بالنمو والجمال في حضور واحد لا يُشبه أحدًا.",

    "story.kicker": "الحكاية",
    "story.title": "تمرير داخل الحضور",
    "story.subtitle": "ليست سيرة ذاتية، وليست قالبًا عاديًا، بل مسارًا بصريًا له جوّ وإحساس.",
    "story.s1.title": "الجذور",
    "story.s1.body": "بدأت الحياة مع العائلة والقيم والصدق الداخلي الذي لم يغادرها.",
    "story.s2.title": "النمو",
    "story.s2.body": "الفضول وسّع الأفق، وشكّل صوتًا يفكر بعمق ويتحرك بقصد.",
    "story.s3.title": "موازنة العوالم",
    "story.s3.body": "التقت الأمومة بالطموح، لا كتناقض، بل كصيغة قوية من الانسجام.",
    "story.s4.title": "طريق الماجستير",
    "story.s4.body": "أصبحت الجامعة اللبنانية فصلًا جديدًا في رحلة أعمق من الانضباط والتشكل.",
    "story.s5.title": "وما زالت تتفتح",
    "story.s5.body": "الحكاية لم تكتمل بعد، وهذا ما يجعلها أجمل.",

    "highlights.kicker": "اللمسات",
    "highlights.title": "أشياء تجعل الصفحة تنبض",
    "highlights.subtitle": "مجموعة مختارة من التفاصيل التفاعلية والأنيقة والملفتة.",
    "highlights.h1.title": "ضباب ووهج",
    "highlights.h1.body": "سحب ناعمة ولمعان زجاجي يمنحان الصفحة جوًا فاخرًا.",
    "highlights.h2.title": "تفاعلات صغيرة",
    "highlights.h2.body": "تفاصيل خفيفة تجعل الصفحة حيّة وليست جامدة.",
    "highlights.h3.title": "كلمات لها مزاج",
    "highlights.h3.body": "سطور مختارة لتشعر بالسينما لا بالعمومية.",
    "highlights.sideQuote": "«بعض الناس ليسوا صاخبين، لكن حضورهم يغيّر المكان كله.»",
    "highlights.sideTag": "حضور، صبر، إمكانية",

    "play.kicker": "المساحة التفاعلية",
    "play.title": "زاوية صغيرة للدهشة",
    "play.subtitle": "تبديل أجواء، لعب خفيف، ولمسات ممتعة.",
    "play.gameTitle": "التقط الضوء",
    "play.gameBody": "اضغط على الكرة المتوهجة قدر ما تستطيع، فهي لا تتوقف عن الهروب.",
    "play.score": "النتيجة",
    "play.paletteTitle": "لوحة الأجواء",
    "play.paletteBody": "بدّل ألوان الجو العام دون أن يختل التصميم.",
    "play.wordTitle": "شرارة كلمة",
    "play.wordBtn": "بدّل الكلمة",
    "play.vibeTitle": "مؤشر المزاج",
    "play.vibe62": "وهج ثابت",

    "quotes.kicker": "الاقتباسات",
    "quotes.title": "سطور في الطريق",
    "quotes.subtitle": "شذرات إحساس موزعة بين الأقسام مثل الضوء.",
    "quotes.q1": "«اللطف لا يعني الضعف.»",
    "quotes.q2": "«بعض القوة تصل بهدوء.»",
    "quotes.q3": "«الجمال يصير أصدق حين يكون حقيقيًا.»",
    "quotes.q4": "«الحياة الممتلئة يمكن أن تبقى أنيقة.»",
    "quotes.q5": "«الصمود قد يكون مشعًا.»",
    "quotes.q6": "«ليست كل الروائع صاخبة.»",

    "contact.kicker": "تواصل",
    "contact.title": "دع النهاية تكون ناعمة",
    "contact.subtitle": "أرسل رسالة، أو قل مرحبًا، أو اترك كلمة لطيفة.",
    "contact.form.name": "الاسم",
    "contact.form.email": "البريد الإلكتروني",
    "contact.form.message": "الرسالة",
    "contact.form.send": "إرسال الرسالة",
    "contact.form.privacy": "رسالتك تبقى هنا داخل الصفحة.",
    "contact.info.emailTitle": "البريد",
    "contact.info.addressTitle": "الموقع",
    "contact.info.addressBody": "لبنان",
    "contact.final.title": "السطر الأخير",
    "contact.final.body": "بعض المواقع تعطي معلومات، وبعضها يستعرض، أما هذه الصفحة فتحاول أن تشعر.",

    "footer.blurb": "بورتفوليو طويل التمرير، فيه وهج ونعومة وحركة وشخصية.",
    "toast.sent": "تم إرسال الرسالة."
  }
};

function getStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function setStored(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

function setBootstrapDirection(dir) {
  const link = document.getElementById("bootstrapCss");
  if (!link) return;
  link.href = dir === "rtl" ? BOOTSTRAP_CSS.rtl : BOOTSTRAP_CSS.ltr;
}

function applyLanguage(lang) {
  const isArabic = lang === "ar";
  const dict = i18n[lang] || i18n.en;
  const dir = isArabic ? "rtl" : "ltr";

  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  setBootstrapDirection(dir);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  const langBtnText = document.getElementById("langBtnText");
  if (langBtnText) langBtnText.textContent = isArabic ? "EN" : "AR";

  document.title = isArabic ? "أمينة عجرم | بورتفوليو" : "Amina Ajram | Portfolio";
  setStored(STORAGE_KEYS.lang, lang);
}

function applyTheme(theme) {
  const actual = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", actual);
  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.className = actual === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
  }
  setStored(STORAGE_KEYS.theme, actual);
}

function applyPalette(palette) {
  const actual = palette || "default";
  if (actual === "default") {
    document.documentElement.removeAttribute("data-palette");
  } else {
    document.documentElement.setAttribute("data-palette", actual);
  }

  document.querySelectorAll(".palette-dot").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.palette === actual);
  });

  setStored(STORAGE_KEYS.palette, actual);
}

function setupRevealAnimations() {
  const els = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach((el) => io.observe(el));
}

function setupActiveNav() {
  const links = Array.from(document.querySelectorAll(".nav-link[href^='#']"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    let current = sections[0];
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 120) current = section;
    });

    links.forEach((link) => {
      const active = link.getAttribute("href") === `#${current.id}`;
      link.classList.toggle("active", active);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupTilt() {
  const cards = document.querySelectorAll("[data-tilt]");
  cards.forEach((card) => {
    const strength = Number(card.getAttribute("data-tilt")) || 10;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * strength;
      const ry = (px - 0.5) * strength;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function setupGame() {
  const gameArea = document.getElementById("gameArea");
  const orb = document.getElementById("orb");
  const scoreValue = document.getElementById("scoreValue");
  if (!gameArea || !orb || !scoreValue) return;

  let score = 0;

  function moveOrb() {
    const areaRect = gameArea.getBoundingClientRect();
    const orbSize = 58;
    const maxX = Math.max(0, areaRect.width - orbSize);
    const maxY = Math.max(0, areaRect.height - orbSize);
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    orb.style.left = `${x}px`;
    orb.style.top = `${y}px`;
    orb.style.transform = "none";
  }

  orb.addEventListener("click", () => {
    score += 1;
    scoreValue.textContent = String(score);
    moveOrb();
  });

  window.addEventListener("resize", moveOrb);
  setTimeout(moveOrb, 300);
}

function setupSparkWords() {
  const words = [
    "grace",
    "light",
    "depth",
    "bloom",
    "sabr",
    "glow",
    "rahma",
    "calm",
    "vision",
    "warmth"
  ];

  const sparkBox = document.getElementById("sparkBox");
  const sparkBtn = document.getElementById("sparkBtn");
  if (!sparkBox || !sparkBtn) return;

  sparkBtn.addEventListener("click", () => {
    const next = words[Math.floor(Math.random() * words.length)];
    sparkBox.textContent = next;
  });
}

function setupVibeMeter() {
  const vibeRange = document.getElementById("vibeRange");
  const vibeResult = document.getElementById("vibeResult");
  if (!vibeRange || !vibeResult) return;

  function updateVibe() {
    const value = Number(vibeRange.value);
    let text = "";

    if (value <= 20) text = "soft hush";
    else if (value <= 40) text = "quiet shimmer";
    else if (value <= 60) text = "steady glow";
    else if (value <= 80) text = "bright pulse";
    else text = "full radiance";

    vibeResult.textContent = text;
  }

  vibeRange.addEventListener("input", updateVibe);
  updateVibe();
}

function setupPaletteButtons() {
  document.querySelectorAll(".palette-dot").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyPalette(btn.dataset.palette);
    });
  });
}

function showToast(message) {
  const toast = document.getElementById("customToast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const lang = document.documentElement.lang === "ar" ? "ar" : "en";
    const msg = lang === "ar" ? "تم إرسال الرسالة." : "Message sent.";
    showToast(msg);
    form.reset();
  });
}

function setupControls() {
  const langBtn = document.getElementById("langBtn");
  const themeBtn = document.getElementById("themeBtn");

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const current = document.documentElement.lang === "ar" ? "ar" : "en";
      applyLanguage(current === "en" ? "ar" : "en");
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(getStored(STORAGE_KEYS.lang, "en"));
  applyTheme(getStored(STORAGE_KEYS.theme, "light"));
  applyPalette(getStored(STORAGE_KEYS.palette, "default"));

  setupControls();
  setupRevealAnimations();
  setupActiveNav();
  setupTilt();
  setupGame();
  setupSparkWords();
  setupVibeMeter();
  setupPaletteButtons();
  setupContactForm();
});