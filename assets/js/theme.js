/* dojut — theme toggle, reading progress, code cards, and table of contents. */
(function () {
  'use strict';

  var root = document.documentElement;
  var themeBtn = document.querySelector('.theme');
  var themeColorMetas = document.querySelectorAll('meta[name="theme-color"]');
  var darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function isDark() {
    var chosen = root.getAttribute('data-theme');
    if (chosen) return chosen === 'dark';
    return !!(darkQuery && darkQuery.matches);
  }

  function syncThemeButton() {
    if (!themeBtn) return;
    var label = isDark() ? 'Switch to light theme' : 'Switch to dark theme';
    themeBtn.setAttribute('aria-label', label);
    themeBtn.title = label;
  }

  function syncThemeColor() {
    var color = window.getComputedStyle(root).getPropertyValue('--bg').trim();
    if (!color) return;
    themeColorMetas.forEach(function (meta) {
      meta.setAttribute('content', color);
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      syncThemeButton();
      syncThemeColor();
    });
  }

  if (darkQuery) {
    var onSchemeChange = function () {
      if (!root.getAttribute('data-theme')) {
        syncThemeButton();
        syncThemeColor();
      }
    };
    if (darkQuery.addEventListener) darkQuery.addEventListener('change', onSchemeChange);
    else if (darkQuery.addListener) darkQuery.addListener(onSchemeChange);
  }

  window.addEventListener('storage', function (event) {
    if (event.key !== 'theme') return;
    if (event.newValue) root.setAttribute('data-theme', event.newValue);
    else root.removeAttribute('data-theme');
    syncThemeButton();
    syncThemeColor();
  });

  syncThemeButton();
  syncThemeColor();

  var header = document.querySelector('.site-head');
  var progress = document.querySelector('.read-progress span');
  var postProse = document.querySelector('.post .prose');
  var prose = document.querySelector('.prose');
  var headings = [];
  var tocLinks = [];
  var currentHeadingId = null;

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function updateScrollUI() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 4);

    if (progress && postProse) {
      var box = postProse.getBoundingClientRect();
      var top = y + box.top;
      var start = top - 120;
      var distance = Math.max(postProse.offsetHeight - window.innerHeight * 0.55, 1);
      var value = clamp((y - start) / distance, 0, 1);
      progress.style.transform = 'scaleX(' + value.toFixed(4) + ')';
    }

    if (headings.length && tocLinks.length) {
      var activeId = headings[0].id;
      for (var i = 0; i < headings.length; i++) {
        if (headings[i].getBoundingClientRect().top <= 130) activeId = headings[i].id;
        else break;
      }
      if (activeId !== currentHeadingId) {
        currentHeadingId = activeId;
        tocLinks.forEach(function (link) {
          link.classList.toggle('is-current', link.getAttribute('href') === '#' + activeId);
        });
      }
    }
  }

  var scrollTicking = false;
  window.addEventListener('scroll', function () {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function () {
      updateScrollUI();
      scrollTicking = false;
    });
  }, { passive: true });
  window.addEventListener('resize', updateScrollUI);
  updateScrollUI();

  var COPY_ICON = '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.6"/><path d="M10.5 3.5v-.4A1.6 1.6 0 0 0 8.9 1.5H3.1A1.6 1.6 0 0 0 1.5 3.1v5.8a1.6 1.6 0 0 0 1.6 1.6h.4"/></svg>';
  var CHECK_ICON = '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>';
  var LANG_NAMES = {
    c: 'C', cpp: 'C++', diff: 'diff', sh: 'shell', bash: 'bash', shell: 'shell',
    console: 'console', plaintext: 'text', text: 'text', py: 'python', python: 'python',
    js: 'javascript', javascript: 'javascript', asm: 'assembly', nasm: 'assembly',
    rust: 'rust', rs: 'rust'
  };

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy') ? resolve() : reject();
      } catch (e) {
        reject(e);
      }
      document.body.removeChild(area);
    });
  }

  if (prose) {
    prose.querySelectorAll('pre').forEach(function (pre) {
      if (pre.closest('.code-card')) return;

      var highlighter = pre.closest('.highlighter-rouge');
      var card = highlighter;
      if (!card) {
        card = document.createElement('div');
        pre.parentNode.insertBefore(card, pre);
        card.appendChild(pre);
      }
      card.classList.add('code-card');

      var className = (card.className + ' ' + pre.className).match(/language-([\w+-]+)/);
      var lang = className ? className[1] : 'text';
      var label = LANG_NAMES[lang] || lang;
      var code = pre.querySelector('code') || pre;

      var head = document.createElement('div');
      head.className = 'code-head';
      var langNode = document.createElement('span');
      langNode.textContent = label;
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy-btn';
      button.setAttribute('aria-label', 'Copy code');
      button.innerHTML = COPY_ICON + '<span>Copy</span>';
      head.appendChild(langNode);
      head.appendChild(button);
      card.insertBefore(head, card.firstChild);

      var timer;
      button.addEventListener('click', function () {
        copyText(code.innerText.replace(/\n$/, '')).then(function () {
          button.classList.add('is-copied');
          button.innerHTML = CHECK_ICON + '<span>Copied</span>';
          clearTimeout(timer);
          timer = setTimeout(function () {
            button.classList.remove('is-copied');
            button.innerHTML = COPY_ICON + '<span>Copy</span>';
          }, 1600);
        }, function () {});
      });
    });

    var headingNodes = Array.prototype.slice.call(prose.querySelectorAll('h2[id]'))
      .filter(function (heading) { return !heading.closest('details'); });
    var anchoredNodes = Array.prototype.slice.call(prose.querySelectorAll('h2[id], h3[id]'))
      .filter(function (heading) { return !heading.closest('details'); });
    var entries = headingNodes.map(function (heading) {
      return { id: heading.id, text: heading.textContent.trim() };
    });

    anchoredNodes.forEach(function (heading) {
      var anchor = document.createElement('a');
      anchor.className = 'heading-anchor';
      anchor.href = '#' + heading.id;
      anchor.setAttribute('aria-label', 'Link to this section');
      anchor.textContent = '#';
      heading.insertBefore(anchor, heading.firstChild);
    });

    if (entries.length >= 3) {
      var layout = document.querySelector('.post-layout');
      var inlineToc = document.querySelector('.toc-inline');
      var sideToc = document.querySelector('.toc-side');

      entries.forEach(function (entry) {
        function makeItem() {
          var li = document.createElement('li');
          var link = document.createElement('a');
          link.href = '#' + entry.id;
          link.textContent = entry.text;
          li.appendChild(link);
          tocLinks.push(link);
          return li;
        }

        var inlineList = inlineToc && inlineToc.querySelector('.toc-list');
        var sideList = sideToc && sideToc.querySelector('.toc-list');
        if (inlineList) inlineList.appendChild(makeItem());
        if (sideList) sideList.appendChild(makeItem());
      });

      if (inlineToc) inlineToc.hidden = false;
      if (sideToc) sideToc.hidden = false;
      if (layout) layout.classList.add('has-toc');

      if (inlineToc) {
        inlineToc.querySelectorAll('a').forEach(function (link) {
          link.addEventListener('click', function () { inlineToc.open = false; });
        });
      }

      headings = headingNodes;
      updateScrollUI();
    }
  }
})();
