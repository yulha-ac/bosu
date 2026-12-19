/*
 * 율하요양보호사교육원 공통 메뉴와 아래쪽 정보
 * - 메뉴를 바꾸려면 아래 MENU 만 고치면 모든 페이지(보수교육 포함)에 반영됩니다.
 * - 교육원 정보(주소, 전화 등)는 bosu/assets/config.js 한 곳에서 관리합니다.
 * 사용법: <div id="gnb"></div> ... <div id="gfoot"></div>
 *         <script src="(경로)/assets/site.js" data-base="(최상위까지 경로)"></script>
 */
(function () {
  var me = document.currentScript;
  var base = (me && me.getAttribute('data-base')) || '';

  // [메뉴 이름, 주소(최상위 기준), 강조 여부]
  var MENU = [
    ['교육원 소개', 'about.html'],
    ['요양보호사 자격과정', 'course.html'],
    ['보수교육', 'bosu/index.html', true],
    ['공지사항', 'notice.html'],
    ['구인공고', 'jobs.html'],
    ['오시는 길', 'location.html'],
    ['상담 문의', 'contact.html']
  ];

  var S = window.SITE || {};
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // 지금 보고 있는 메뉴 찾기
  var path = location.pathname.toLowerCase();
  function isOn(href) {
    if (href.indexOf('bosu/') === 0) return path.indexOf('/bosu/') >= 0;
    var file = href.split('/').pop();
    return path.indexOf('/bosu/') < 0 && path.split('/').pop() === file;
  }

  var gnb = document.getElementById('gnb');
  if (gnb) {
    gnb.className = 'gnb' + (path.indexOf('/bosu/') >= 0 ? ' still' : '');
    gnb.innerHTML = '<div class="in">' +
      '<a class="logo" href="' + base + 'index.html"><img class="mk" src="' + base + 'apple-touch-icon.png" alt=""><b>' + esc(S.name || '율하요양보호사교육원') + '</b></a>' +
      '<button type="button" class="menu" aria-expanded="false" aria-controls="gnbNav">메뉴</button>' +
      '<nav id="gnbNav" aria-label="교육원 메뉴">' + MENU.map(function (m) {
        var cls = [isOn(m[1]) ? 'on' : '', m[2] ? 'hl' : ''].filter(Boolean).join(' ');
        return '<a href="' + base + m[1] + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + m[0] + '</a>';
      }).join('') + '</nav></div>';
    var btn = gnb.querySelector('.menu'), nav = gnb.querySelector('nav');
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? '닫기' : '메뉴';
    });
  }

  var foot = document.getElementById('gfoot');
  if (foot) {
    var tel = String(S.phone || '').replace(/[^\d]/g, '');
    foot.className = 'gfoot';
    foot.innerHTML = '<div class="in">' +
      '<b>' + esc(S.name || '율하요양보호사교육원') + '</b>' +
      '<div class="row"><span>주소: ' + esc(S.address || '') + '</span>' +
      '<span>전화: ' + (tel ? '<a href="tel:' + tel + '">' + esc(S.phone) + '</a>' : esc(S.phone || '')) + '</span>' +
      '<span>상담 시간: ' + esc(S.hours || '') + '</span></div>' +
      '<div class="row"><span>대표: ' + esc(S.ceo || '') + '</span><span>사업자등록번호: ' + esc(S.bizNo || '') + '</span></div>' +
      '<div class="row"><a href="' + base + 'bosu/privacy.html">개인정보 처리 안내</a></div>' +
      '<div class="copy">© ' + new Date().getFullYear() + ' ' + esc(S.name || '율하요양보호사교육원') + '</div></div>';
  }

  // 본문의 [data-site="키"] 칸 채우기 (메인 홈페이지용)
  document.querySelectorAll('body.site [data-site]').forEach(function (el) {
    var v = S[el.getAttribute('data-site')];
    if (v != null && v !== '') el.textContent = v;
  });
  document.querySelectorAll('body.site a[data-tel]').forEach(function (a) {
    var t = String(S.phone || '').replace(/[^\d]/g, '');
    if (t) a.href = 'tel:' + t;
  });
})();
