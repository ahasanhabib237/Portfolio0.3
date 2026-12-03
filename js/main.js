/* =====================================================================
   Sk. Ahasan Habib — Portfolio
   Vanilla JavaScript · no dependencies
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- Helpers ---------- */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------
     1. THEME TOGGLE (persisted in localStorage)
  --------------------------------------------------------------- */
  const root = document.documentElement;
  const themeToggle = $('#themeToggle');
  const THEME_KEY = 'sah-theme';

  function getStoredTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }
  function storeTheme(value) {
    try { localStorage.setItem(THEME_KEY, value); } catch (e) { /* ignore */ }
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f5f7fa' : '#0a0e14');
  }

  // Determine initial theme: stored choice, otherwise the signature dark theme
  const initialTheme = getStoredTheme() || 'dark';
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      storeTheme(next);
    });
  }

  /* ---------------------------------------------------------------
     2. TYPING EFFECT (cycles through roles)
  --------------------------------------------------------------- */
  const typedEl = $('#typedText');
  if (typedEl) {
    const roles = [
      'Software Engineering Student',
      'Aspiring Software Engineer',
      'Problem Solver',
      'Programming Enthusiast',
      'Web Development Learner'
    ];
    let roleIndex = 0, charIndex = 0, deleting = false;

    function typeLoop() {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          return setTimeout(typeLoop, 1600); // pause at full word
        }
        setTimeout(typeLoop, 85);
      } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          return setTimeout(typeLoop, 300);
        }
        setTimeout(typeLoop, 42);
      }
    }

    if (prefersReducedMotion) {
      typedEl.textContent = roles[0]; // static fallback
    } else {
      setTimeout(typeLoop, 600);
    }
  }

  /* ---------------------------------------------------------------
     3. MOBILE MENU (hamburger)
  --------------------------------------------------------------- */
  const menuToggle = $('#menuToggle');
  const navLinks = $('#navLinks');

  function closeMenu() {
    if (!navLinks) return;
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  }
  function openMenu() {
    navLinks.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      navLinks.classList.contains('open') ? closeMenu() : openMenu();
    });
    // Close on link click (mobile)
    $$('.nav__link', navLinks).forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    // Close when clicking outside
    document.addEventListener('click', function (e) {
      if (navLinks.classList.contains('open') &&
          !navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        closeMenu();
      }
    });
  }

  /* ---------------------------------------------------------------
     4. HEADER STATE + SCROLL PROGRESS + BACK TO TOP
  --------------------------------------------------------------- */
  const header = $('#siteHeader');
  const progress = $('#scrollProgress');
  const backToTop = $('#backToTop');

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progress) progress.style.width = pct + '%';
    if (header) header.classList.toggle('scrolled', scrollTop > 8);
    if (backToTop) backToTop.classList.toggle('show', scrollTop > 500);
  }

  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () { onScroll(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------------------------------------------------------------
     5. SCROLL REVEAL (IntersectionObserver)
  --------------------------------------------------------------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------------------------------------------------------------
     6. ANIMATED COUNTERS
  --------------------------------------------------------------- */
  const counters = $$('.stat__num[data-count]');
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    if (prefersReducedMotion) { el.textContent = target + suffix; return; }
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = Math.round(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCounter(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------------------------------------------------------------
     7. SKILL BARS (fill on reveal)
  --------------------------------------------------------------- */
  const skills = $$('.skill');
  function fillSkill(el) {
    const level = Math.max(0, Math.min(100, parseInt(el.getAttribute('data-level'), 10) || 0));
    const bar = $('.skill__bar i', el);
    if (bar) requestAnimationFrame(function () { bar.style.width = level + '%'; });
  }
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const skillObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { fillSkill(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    skills.forEach(function (el) { skillObserver.observe(el); });
  } else {
    skills.forEach(fillSkill);
  }

  /* ---------------------------------------------------------------
     8. PROJECT FILTERS
  --------------------------------------------------------------- */
  const filters = $$('.filter');
  const projects = $$('.project');
  const emptyMsg = $('#projectsEmpty');

  function applyFilter(category) {
    let visibleCount = 0;
    projects.forEach(function (card) {
      const cats = (card.getAttribute('data-category') || '').split(/\s+/);
      const show = category === 'all' || cats.indexOf(category) !== -1;
      card.classList.toggle('is-hidden', !show);
      if (show) {
        visibleCount++;
        if (!prefersReducedMotion) {
          card.classList.remove('is-filtering');
          // force reflow so animation re-triggers
          void card.offsetWidth;
          card.classList.add('is-filtering');
        }
      }
    });
    if (emptyMsg) emptyMsg.hidden = visibleCount !== 0;
  }

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  /* ---------------------------------------------------------------
     9. ACTIVE NAV LINK ON SCROLL
  --------------------------------------------------------------- */
  const sections = $$('main section[id]');
  const navLinkEls = $$('.nav__link');
  function setActiveLink(id) {
    navLinkEls.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + id);
    });
  }
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { navObserver.observe(s); });
  }

  /* ---------------------------------------------------------------
     10. TOAST
  --------------------------------------------------------------- */
  const toastEl = $('#toast');
  let toastTimer = null;
  function showToast(message, type) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.className = 'toast show' + (type ? ' toast--' + type : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3800);
  }

  /* ---------------------------------------------------------------
     11. PLACEHOLDER LINKS (give feedback instead of jumping)
  --------------------------------------------------------------- */
  $$('[data-placeholder="true"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      showToast('Link coming soon — update the URL in index.html.', 'info');
    });
  });

  /* ---------------------------------------------------------------
     12. CONTACT FORM VALIDATION (front-end only)
  --------------------------------------------------------------- */
  const form = $('#contactForm');
  if (form) {
    const fields = {
      name: $('#name', form),
      email: $('#email', form),
      message: $('#message', form)
    };
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setError(input, msg) {
      const field = input.closest('.field');
      const errEl = $('[data-error-for="' + input.id + '"]', field);
      if (msg) {
        field.classList.add('has-error');
        if (errEl) errEl.textContent = msg;
        input.setAttribute('aria-invalid', 'true');
      } else {
        field.classList.remove('has-error');
        if (errEl) errEl.textContent = '';
        input.removeAttribute('aria-invalid');
      }
    }

    function validateField(key) {
      const input = fields[key];
      const value = input.value.trim();
      if (key === 'name') {
        if (!value) return setError(input, 'Please enter your name.'), false;
        if (value.length < 2) return setError(input, 'Name is too short.'), false;
      }
      if (key === 'email') {
        if (!value) return setError(input, 'Please enter your email.'), false;
        if (!emailRe.test(value)) return setError(input, 'Please enter a valid email address.'), false;
      }
      if (key === 'message') {
        if (!value) return setError(input, 'Please enter a message.'), false;
        if (value.length < 10) return setError(input, 'Message should be at least 10 characters.'), false;
      }
      setError(input, '');
      return true;
    }

    // Live validation after first blur
    Object.keys(fields).forEach(function (key) {
      fields[key].addEventListener('blur', function () { validateField(key); });
      fields[key].addEventListener('input', function () {
        if (fields[key].closest('.field').classList.contains('has-error')) validateField(key);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const results = Object.keys(fields).map(validateField);
      const valid = results.every(Boolean);

      if (!valid) {
        showToast('Please fix the highlighted fields.', 'error');
        const firstInvalid = Object.keys(fields).find(function (k) {
          return fields[k].closest('.field').classList.contains('has-error');
        });
        if (firstInvalid) fields[firstInvalid].focus();
        return;
      }

      showToast('Thanks, ' + fields.name.value.trim() + '! Your message looks great. ✅');
      form.reset();
      Object.keys(fields).forEach(function (k) { setError(fields[k], ''); });
    });
  }

  /* ---------------------------------------------------------------
     13. FOOTER YEAR
  --------------------------------------------------------------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------------
     14. PORTFOLIO CHATBOT — local keyword/intent engine (no API key)
  --------------------------------------------------------------- */
  (function initChatbot() {
    const widget  = $('#chatbot');
    const fab     = $('#chatbotFab');
    const panel   = $('#chatbotPanel');
    const closeBtn= $('#chatbotClose');
    const bodyEl  = $('#chatbotBody');
    const form    = $('#chatbotForm');
    const inputEl = $('#chatbotInput');
    const chips   = $$('.chatbot__chip');
    if (!widget || !fab || !panel || !bodyEl || !form || !inputEl) return;

    const EMAIL    = 'skahasan1436@gmail.com';
    const LINKEDIN = 'https://www.linkedin.com/in/ahasan-habib-183166376';
    const GITHUB   = 'https://github.com/ahasanhabib237';

    // --- Local knowledge base (intents) ---
    const intents = [
      { tag: 'greeting',
        keywords: ['hi', 'hello', 'hey', 'salam', 'assalam', 'yo', 'greetings', 'good morning', 'good evening', 'good afternoon'],
        answer: "Hi there! 👋 I'm Habib's portfolio assistant. Ask me about his <strong>education</strong>, <strong>skills</strong>, <strong>projects</strong>, <strong>certifications</strong>, or <strong>how to get in touch</strong>." },
      { tag: 'about',
        keywords: ['about', 'who', 'yourself', 'bio', 'passion', 'goal', 'goals', 'aim', 'objective', 'introduce', 'summary'],
        answer: "Ahasan is a passionate <strong>Software Engineering student at Daffodil International University</strong> who loves technology, programming and problem-solving. His goal is to become a skilled software engineer and build meaningful, user-friendly solutions through technology." },
      { tag: 'education',
        keywords: ['education', 'study', 'studies', 'studying', 'university', 'college', 'diu', 'daffodil', 'degree', 'major', 'department', 'semester', 'year', 'batch', 'student id', 'academic', 'graduate', 'enrolled'],
        answer: "🎓 <strong>B.Sc. in Software Engineering</strong> — <strong>Daffodil International University (DIU)</strong><br>• Duration: <strong>2025 – 2029</strong><br>• Status: Undergraduate · <strong>2nd Year, 6th Semester</strong><br>• Student ID: <code>251-35-237</code> · Batch <code>44-F</code>" },
      { tag: 'skills',
        keywords: ['skill', 'skills', 'tech', 'technology', 'technologies', 'language', 'languages', 'programming', 'stack', 'framework', 'know', 'expertise', 'python', 'java', 'html', 'css', 'javascript', 'web', 'frontend', 'coding', 'code'],
        answer: "🛠️ <strong>Technical skills</strong><br>• <strong>Programming:</strong> C, Python, Java<br>• <strong>Web:</strong> HTML, CSS, JavaScript<br>• <strong>Database:</strong> MySQL, SQL Queries, Database Management<br>• <strong>Tools:</strong> VS Code, Android Studio, Git &amp; GitHub, XAMPP, MS Office" },
      { tag: 'database',
        keywords: ['database', 'mysql', 'sql', 'query', 'queries', 'xampp', 'data', 'db'],
        answer: "🗄️ On the data side, Ahasan works with <strong>MySQL</strong>, writes <strong>SQL queries</strong>, and handles <strong>database management</strong> (often using XAMPP for local development)." },
      { tag: 'projects',
        keywords: ['project', 'projects', 'work', 'works', 'portfolio', 'game', 'games', 'memory', 'snake', 'repo', 'repository', 'repositories', 'build', 'built', 'made', 'app', 'github'],
        answer: "💻 A few projects Ahasan has built:<br>• <strong>Memory Game</strong> — card-matching game (JavaScript)<br>• <strong>Classic Snake Game</strong> — arcade game (JavaScript)<br>• <strong>Protikar</strong> — civic complaint platform<br>Explore more on <a href=\"" + GITHUB + "\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub ↗</a>." },
      { tag: 'certifications',
        keywords: ['certificate', 'certificates', 'certification', 'certifications', 'cert', 'saylor', 'intellipaat', 'cs301', 'computer architecture', 'course', 'courses', 'credential', 'achievement'],
        answer: "📜 <strong>Certifications</strong><br>• <strong>Saylor University — CS301: Computer Architecture</strong> · Grade <strong>85.42%</strong><br>• <strong>Intellipaat — SQL Certification</strong><br>Both are viewable as PDFs in the Certifications section of this site." },
      { tag: 'contact',
        keywords: ['contact', 'email', 'mail', 'hire', 'reach', 'connect', 'linkedin', 'available', 'hiring', 'recruit', 'message', 'touch', 'social', 'cv', 'resume'],
        answer: "📬 <strong>Get in touch</strong><br>• Email: <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a><br>• LinkedIn: <a href=\"" + LINKEDIN + "\" target=\"_blank\" rel=\"noopener noreferrer\">Ahasan Habib ↗</a><br>• GitHub: <a href=\"" + GITHUB + "\" target=\"_blank\" rel=\"noopener noreferrer\">@ahasanhabib237 ↗</a>" },
      { tag: 'experience',
        keywords: ['experience', 'role', 'roles', 'responsibility', 'responsibilities', 'lead', 'open source', 'opensource', 'contributor', 'job', 'intern', 'internship'],
        answer: "🧩 Ahasan has led academic projects as a <strong>Project Lead</strong> and actively builds and maintains <strong>open-source projects</strong> on GitHub, focusing on clean, readable code." },
      { tag: 'thanks',
        keywords: ['thank', 'thanks', 'thx', 'appreciate', 'awesome', 'great', 'cool', 'nice', 'helpful'],
        answer: "You're welcome! 😊 Anything else you'd like to know — education, skills, projects, or contact?" }
    ];

    const fallback = "I'm not totally sure about that 🤔 — but I can tell you about Ahasan's <strong>education</strong>, <strong>skills</strong>, <strong>projects</strong>, <strong>certifications</strong>, or <strong>contact info</strong>. Try one of the chips below!";

    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }
    function normalize(s) {
      return ' ' + String(s).toLowerCase().replace(/[^a-z0-9+#\s]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
    }
    function findIntent(raw) {
      const text = normalize(raw);
      const tokens = text.trim().split(' ');
      let best = null, bestScore = 0;
      intents.forEach(function (intent) {
        let score = 0;
        intent.keywords.forEach(function (kw) {
          const k = kw.toLowerCase().trim();
          if (!k) return;
          if (k.indexOf(' ') !== -1) {            // multi-word phrase
            if (text.indexOf(k) !== -1) score += 3;
          } else if (k.length <= 2) {             // short token: exact word match
            if (tokens.indexOf(k) !== -1) score += 2;
          } else {                                 // normal substring match
            if (text.indexOf(k) !== -1) score += 2;
          }
        });
        if (score > bestScore) { bestScore = score; best = intent; }
      });
      return bestScore > 0 ? best : null;
    }

    function scrollDown() { bodyEl.scrollTop = bodyEl.scrollHeight; }
    function addBubble(html, who) {
      const el = document.createElement('div');
      el.className = 'chat-msg chat-msg--' + who;
      el.innerHTML = html;
      bodyEl.appendChild(el);
      scrollDown();
      return el;
    }
    function addUser(text) { addBubble(escapeHtml(text), 'user'); }

    let typingEl = null;
    function showTyping() {
      typingEl = document.createElement('div');
      typingEl.className = 'chat-msg chat-msg--bot chat-typing';
      typingEl.innerHTML = '<span></span><span></span><span></span>';
      typingEl.setAttribute('aria-label', 'Assistant is typing');
      bodyEl.appendChild(typingEl);
      scrollDown();
    }
    function hideTyping() {
      if (typingEl && typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
      typingEl = null;
    }
    function botReply(html) {
      showTyping();
      setTimeout(function () { hideTyping(); addBubble(html, 'bot'); }, prefersReducedMotion ? 0 : 300);
    }
    function respondTo(text) {
      const intent = findIntent(text);
      botReply(intent ? intent.answer : fallback);
    }
    function respondToTag(tag) {
      const intent = intents.filter(function (i) { return i.tag === tag; })[0];
      botReply(intent ? intent.answer : fallback);
    }

    let welcomed = false;
    function welcome() {
      if (welcomed) return;
      welcomed = true;
      botReply("👋 Hi! I'm <strong>Habib's Assistant</strong>. I can answer questions about his education, skills, projects, certifications and contact details. What would you like to know?");
    }

    function openChat() {
      widget.classList.add('is-open');
      fab.setAttribute('aria-expanded', 'true');
      fab.setAttribute('aria-label', "Close Habib's assistant");
      panel.setAttribute('aria-hidden', 'false');
      welcome();
      setTimeout(function () { try { inputEl.focus(); } catch (e) {} }, 320);
    }
    function closeChat() {
      widget.classList.remove('is-open');
      fab.setAttribute('aria-expanded', 'false');
      fab.setAttribute('aria-label', "Open Habib's assistant");
      panel.setAttribute('aria-hidden', 'true');
    }

    fab.addEventListener('click', function () {
      widget.classList.contains('is-open') ? closeChat() : openChat();
    });
    if (closeBtn) closeBtn.addEventListener('click', closeChat);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && widget.classList.contains('is-open')) closeChat();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = inputEl.value.trim();
      if (!val) return;
      addUser(val);
      inputEl.value = '';
      respondTo(val);
    });

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        addUser(chip.textContent.trim());
        respondToTag(chip.getAttribute('data-q'));
      });
    });
  })();

})();
