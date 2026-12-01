/* DCL shared header + footer. The menu mirrors the home page menu.
   <script src="shared/dcl-chrome.js" defer data-hide="..." data-lang="..."></script>
   data-hide: the page's own header/footer/nav elements to hide (their buttons keep working).
   data-lang: the page's language buttons, clicked in turn by the shared toggle. Omit if the page has none. */
(function () {
  var script = document.currentScript;
  var hide = ((script && script.dataset.hide) || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  var langTargets = ((script && script.dataset.lang) || '').split('|').map(function (s) { return s.trim(); }).filter(Boolean);

  if (hide.length) {
    var st = document.createElement('style');
    st.textContent = hide.join(',') + '{display:none!important}';
    document.head.appendChild(st);
  }

  // Current page file name ('/' and '/admin' map to their real files)
  var file = (location.pathname.split('/').pop() || '');
  if (file === '') file = 'index.html';
  if (file === 'admin') file = 'admin.html';
  var hash = location.hash || '';

  // Same items as the home page menu, in the same order
  var menu = [
    { href: 'index.html#home', label: 'Home', key: 'index.html#home' },
    { href: 'index.html#matches', label: 'Matches', key: 'index.html#matches' },
    { href: 'index.html#fixtures', label: 'Fixtures & Results', key: 'index.html#fixtures' },
    { href: 'index.html#teams', label: 'Teams', key: 'index.html#teams' },
    { href: 'index.html#bracket', label: 'Bracket', key: 'index.html#bracket' },
    { href: 'players.html', label: 'Players', key: 'players.html' },
    { href: 'index.html#galleryPublic', label: 'Gallery', key: 'index.html#galleryPublic' },
    { href: 'index.html#news', label: 'News', key: 'index.html#news' },
    { href: 'index.html#stats', label: 'Statistics', key: 'index.html#stats' },
    { href: 'index.html#rules', label: 'Rules', key: 'index.html#rules' },
    { href: 'index.html#contact', label: 'Contact', key: 'index.html#contact' }
  ];

  function isCurrent(item) {
    if (item.key === 'players.html') return file === 'players.html';
    if (file !== 'index.html') return false;
    if (item.key === 'index.html#home') return hash === '' || hash === '#home';
    return hash === '#' + item.key.split('#')[1];
  }

  var links = menu.map(function (m) {
    return '<a href="' + m.href + '"' + (isCurrent(m) ? ' aria-current="page"' : '') + '>' + m.label + '</a>';
  }).join('');

  var regCurrent = file === 'player-registration.html' ? ' aria-current="page"' : '';

  var head = document.createElement('header');
  head.className = 'dcl-chrome-head';
  head.innerHTML =
    '<div class="dcl-in">' +
      '<a class="dcl-brand" href="index.html#home">' +
        '<span class="dcl-mark"><img src="assets/dcl-logo.png" alt="DCL"></span>' +
        '<span><span class="dcl-name">DAULATPUR CHAMPIONS LEAGUE</span>' +
        '<span class="dcl-sub">ALL NIGHT OLYMPIC FOOTBALL</span></span>' +
      '</a>' +
      '<div class="dcl-right">' +
        '<button class="dcl-menu-btn" type="button" id="dclMenuBtn" aria-expanded="false" aria-controls="dclNav">☰ Menu</button>' +
        '<nav class="dcl-nav" id="dclNav" aria-label="Main">' + links +
          '<a class="dcl-cta" href="player-registration.html"' + regCurrent + '>Player Registration ↗</a>' +
        '</nav>' +
        '<button class="dcl-lang" type="button" id="dclLangBtn"' + (langTargets.length ? '' : ' hidden') + '>বাংলা / EN</button>' +
      '</div>' +
    '</div>';
  document.body.insertBefore(head, document.body.firstChild);

  var menuBtn = document.getElementById('dclMenuBtn');
  var nav = document.getElementById('dclNav');
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  var langBtn = document.getElementById('dclLangBtn');
  var idx = 0;
  if (langTargets.length) {
    langBtn.addEventListener('click', function () {
      var el = document.querySelector(langTargets[idx]);
      if (el) el.click();
      idx = (idx + 1) % langTargets.length;
    });
  }

  var foot = document.createElement('footer');
  foot.className = 'dcl-chrome-foot';
  foot.innerHTML =
    '<div class="dcl-in">' +
      '<div class="dcl-fbrand"><img src="assets/dcl-logo.png" alt="DCL">' +
        '<div><b>DAULATPUR CHAMPIONS LEAGUE 2026–2027</b>ALL NIGHT OLYMPIC FOOTBALL TOURNAMENT</div></div>' +
      '<div class="dcl-flinks">' +
        menu.slice(0, 6).map(function (m) { return '<a href="' + m.href + '">' + m.label + '</a>'; }).join('') +
        '<a href="player-registration.html">Player Registration</a>' +
        '<a href="admin.html">Admin</a>' +
      '</div>' +
    '</div>';
  document.body.appendChild(foot);
})();
