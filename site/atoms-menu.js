(function () {
  var items = [
    { file: 'index.html', en: 'Series', ja: 'シリーズ' },
    { file: 'hydrogen.html', z: 'H', en: 'Hydrogen', ja: '水素' },
    { file: 'helium.html', z: 'He', en: 'Helium', ja: 'ヘリウム' },
    { file: 'lithium.html', z: 'Li', en: 'Lithium', ja: 'リチウム' },
    { file: 'beryllium.html', z: 'Be', en: 'Beryllium', ja: 'ベリリウム' },
    { file: 'boron.html', z: 'B', en: 'Boron', ja: 'ホウ素' },
    { file: 'carbon.html', z: 'C', en: 'Carbon', ja: '炭素' },
    { file: 'nitrogen.html', z: 'N', en: 'Nitrogen', ja: '窒素' },
    { file: 'oxygen.html', z: 'O', en: 'Oxygen', ja: '酸素' }
  ];

  var menu = document.querySelector('.atom-menu');
  if (!menu) return;

  function inAtomsDir() {
    return /\/atoms(\/|$)/.test(location.pathname);
  }

  function currentFile() {
    var parts = location.pathname.split('/').filter(Boolean);
    var last = parts[parts.length - 1] || 'index.html';
    if (last === 'atoms' || !/\.html$/.test(last)) return 'index.html';
    return last;
  }

  var inside = inAtomsDir();
  var prefix = inside ? '' : 'atoms/';
  var here = currentFile();
  var pinned = false;
  var hoverTimer = 0;
  var hoverable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'atom-toggle';
  btn.id = 'atom-toggle';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-haspopup', 'true');
  btn.setAttribute('aria-controls', 'atom-panel');
  btn.innerHTML = '<span class="en">Atoms</span><span class="ja">原子</span>';
  if (inside) btn.setAttribute('aria-current', 'page');

  var panel = document.createElement('div');
  panel.className = 'atom-panel';
  panel.id = 'atom-panel';
  panel.setAttribute('aria-labelledby', 'atom-toggle');

  items.forEach(function (item) {
    var a = document.createElement('a');
    a.href = prefix + item.file;
    if (item.z) {
      var z = document.createElement('span');
      z.className = 'z';
      z.textContent = item.z;
      a.appendChild(z);
    }
    var en = document.createElement('span');
    en.className = 'en';
    en.textContent = item.en;
    var ja = document.createElement('span');
    ja.className = 'ja';
    ja.textContent = item.ja;
    a.appendChild(en);
    a.appendChild(ja);
    if (inside && here === item.file) a.setAttribute('aria-current', 'page');
    panel.appendChild(a);
  });

  menu.appendChild(btn);
  document.body.appendChild(panel);

  function links() {
    return Array.prototype.slice.call(panel.querySelectorAll('a'));
  }

  function place() {
    var r = btn.getBoundingClientRect();
    var width = panel.offsetWidth;
    var left = r.left;
    if (left + width > window.innerWidth - 8) left = window.innerWidth - 8 - width;
    if (left < 8) left = 8;
    panel.style.top = (r.bottom + 8) + 'px';
    panel.style.left = left + 'px';
  }

  function open(focusFirst) {
    menu.classList.add('is-open');
    panel.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    place();
    if (focusFirst) {
      var first = links()[0];
      if (first) first.focus();
    }
  }

  function close() {
    menu.classList.remove('is-open');
    panel.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (panel.classList.contains('is-open') && pinned) {
      pinned = false;
      close();
      return;
    }
    pinned = true;
    open(false);
  });

  btn.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      pinned = true;
      open(true);
    }
  });

  panel.addEventListener('keydown', function (e) {
    var list = links();
    var i = list.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      list[(i + 1) % list.length].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (i <= 0) btn.focus();
      else list[i - 1].focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      list[0].focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      list[list.length - 1].focus();
    }
  });

  document.addEventListener('click', function (e) {
    if (menu.contains(e.target) || panel.contains(e.target)) return;
    pinned = false;
    close();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!panel.classList.contains('is-open')) return;
    pinned = false;
    close();
    btn.focus();
  });

  if (hoverable) {
    menu.addEventListener('mouseenter', function () {
      clearTimeout(hoverTimer);
      open(false);
    });
    menu.addEventListener('mouseleave', function () {
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(function () {
        if (!pinned) close();
      }, 220);
    });
    panel.addEventListener('mouseenter', function () {
      clearTimeout(hoverTimer);
      open(false);
    });
    panel.addEventListener('mouseleave', function () {
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(function () {
        if (!pinned) close();
      }, 220);
    });
  }

  window.addEventListener('resize', function () {
    if (panel.classList.contains('is-open')) place();
  });
  window.addEventListener('scroll', function () {
    if (panel.classList.contains('is-open')) place();
  }, true);
})();
