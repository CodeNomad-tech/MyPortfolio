// ==========================================================================
// Jimmy Sakala — Portfolio Dynamic Interactions
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  // 1. Terminal Typing Effect (Landing Page)
  (function initTerminal() {
    const body = document.getElementById('terminal-body');
    if (!body) return;

    const script = [
      { prompt: 'jimmy@laptop:~$', text: 'whoami', typed: true },
      { out: 'Jimmy Sakala (Software Engineering @ UNZA)' },
      { prompt: 'jimmy@laptop:~$', text: 'cat current_focus.json', typed: true },
      { out: '{ "specialization": "Backend & Database Engineering", "stack": ["Python", "Flask", "SQL", "Java", "JS"] }' },
      { prompt: 'jimmy@laptop:~$', text: './launch_showcase.sh --interactive', typed: true, cursorAfter: true },
    ];

    let lineIndex = 0;

    function renderStep(item, callback) {
      const lineDiv = document.createElement('div');
      lineDiv.className = 'line';
      body.appendChild(lineDiv);

      if (item.out) {
        lineDiv.innerHTML = `<span class="out">${item.out}</span>`;
        setTimeout(callback, 200);
        return;
      }

      const promptSpan = document.createElement('span');
      promptSpan.className = 'prompt';
      promptSpan.textContent = item.prompt + ' ';
      lineDiv.appendChild(promptSpan);

      const textSpan = document.createElement('span');
      textSpan.className = 'out';
      lineDiv.appendChild(textSpan);

      let charIdx = 0;
      const text = item.text;
      const interval = setInterval(() => {
        textSpan.textContent += text[charIdx];
        charIdx++;
        if (charIdx >= text.length) {
          clearInterval(interval);
          if (item.cursorAfter) {
            const cursor = document.createElement('span');
            cursor.className = 'cursor';
            lineDiv.appendChild(cursor);
          }
          setTimeout(callback, 300);
        }
      }, 30);
    }

    function runNext() {
      if (lineIndex >= script.length) return;
      renderStep(script[lineIndex], () => {
        lineIndex++;
        runNext();
      });
    }

    runNext();
  })();

  // 2. Interactive Lightbox Viewer for Photos & Certificates
  (function initLightbox() {
    const modal = document.getElementById('lightboxModal');
    const modalImg = document.getElementById('lightboxImg');
    const modalCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const backdrop = document.getElementById('lightboxBackdrop');

    if (!modal || !modalImg) return;

    const zoomables = document.querySelectorAll('.zoomable');

    zoomables.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (!img) return;

        const src = img.getAttribute('src');
        const caption = item.getAttribute('data-caption') || img.getAttribute('alt') || '';

        modalImg.src = src;
        modalCaption.textContent = caption;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeModal() {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (!modal.classList.contains('active')) {
          modalImg.src = '';
        }
      }, 300);
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  })();

  // 3. Mobile Sidebar Navigation
  (function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const sidebar = document.getElementById('sidebar');
    if (!toggle || !sidebar) return;

    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });

    sidebar.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => sidebar.classList.remove('open'));
    });
  })();

  // 4. Active Nav Highlighting on Scroll
  (function initScrollSpy() {
    const links = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.panel');
    if (!links.length || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            links.forEach((link) => {
              const href = link.getAttribute('href');
              link.classList.toggle('active', href === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  })();

  // 5. Contact Form Submission
  (function initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.textContent = 'Sending your message...';
      status.className = 'form-status';

      const payload = {
        name: form.name.value,
        email: form.email.value,
        message: form.message.value,
      };

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();

        if (res.ok) {
          status.textContent = '✓ Message received! Thank you, I will get back to you soon.';
          status.className = 'form-status success';
          form.reset();
        } else {
          status.textContent = '⚠ ' + (data.error || 'Something went wrong. Please try again.');
          status.className = 'form-status error';
        }
      } catch (err) {
        status.textContent = '⚠ Network error. Feel free to email directly at jamessakala494@gmail.com.';
        status.className = 'form-status error';
      }
    });
  })();

  // 6. Light / Dark Theme Toggle
  (function initThemeToggle() {
    const toggles = document.querySelectorAll('[data-theme-toggle]');
    if (!toggles.length) return;

    const getTheme = () =>
      document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

    const syncButtons = (theme) => {
      const nextLabel = theme === 'light' ? 'Dark' : 'Light';
      toggles.forEach((btn) => {
        const label = btn.querySelector('.theme-label');
        if (label) label.textContent = nextLabel;
        btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
        btn.setAttribute('title', `Switch to ${nextLabel.toLowerCase()} mode`);
      });
    };

    syncButtons(getTheme());

    toggles.forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = getTheme() === 'light' ? 'dark' : 'light';
        if (next === 'light') {
          document.documentElement.setAttribute('data-theme', 'light');
        } else {
          document.documentElement.removeAttribute('data-theme');
        }
        try {
          localStorage.setItem('portfolio-theme', next);
        } catch (e) {}
        syncButtons(next);
      });
    });
  })();

});
