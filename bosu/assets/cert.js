/*
 * 요양보호사 보수교육 이수증 A4 양식 (교육원 한글 양식 '이수증_2327.hwpx'를 mm 단위로 옮김)
 *  - 2023년: 시범운영 지침 문구 + 5. 이수일자 줄
 *  - 2024년: 시행규칙 문구 (줄바꿈이 2023년과 같은 형태)
 *  - 2025년 이후: 시행규칙 문구 (가운데 정렬 3줄)
 *  사용: CERT.html({ certNo, name, birth, affil, license, date }, { bg, seal, org })
 */
(function () {
  // 이 파일이 있는 폴더 주소 (테두리 그림, PDF 도구 위치)
  var BASE = (function () {
    var cs = document.currentScript;
    return cs && cs.src ? cs.src.replace(/[^\/]*(\?.*)?$/, '') : 'assets/';
  })();
  var CSS =
    '.cpage{position:relative;width:210mm;height:297mm;overflow:hidden;background:#fff;color:#000;' +
    'font-family:"Noto Serif KR","Noto Serif CJK KR","Batang",serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    '.cpage *{box-sizing:border-box}' +
    '.cpage .t span{display:inline;color:inherit;font-size:inherit;font-weight:inherit;margin:0;padding:0}' +
    '.cpage .bg{position:absolute;left:0;top:0;width:210mm;height:297mm}' +
    '.cpage .t{position:absolute;white-space:nowrap;line-height:1}' +
    '.cpage .no{left:32.6mm;top:36.4mm;font-size:15pt}' +
    '.cpage .title{left:0;width:210mm;top:64.3mm;text-align:center;font-family:"Noto Sans KR","Noto Sans CJK KR",sans-serif;font-weight:900;font-size:20pt;letter-spacing:.72mm;text-indent:.72mm}' +
    '.cpage .items{left:27.2mm;top:96.2mm;font-size:15pt;font-weight:700}' +
    '.cpage .row{display:flex;height:9.525mm;align-items:flex-start}' +
    '.cpage .row .n{width:7.2mm}' +
    '.cpage .row .k{display:flex;justify-content:space-between;width:28.6mm}' +
    '.cpage .row .c{width:4.6mm;padding-left:.4mm}' +
    '.cpage .body{left:27.3mm;width:155.7mm;top:162.6mm;font-size:15pt;letter-spacing:.3mm}' +
    '.cpage .body .ln{height:9.525mm}' +
    '.cpage .body .ct{text-align:center}' +
    '.cpage .body .jf{text-align:justify;text-align-last:justify;letter-spacing:0}' +
    '.cpage .date{left:0;width:210mm;top:218.6mm;text-align:center;font-family:"Noto Sans KR","Noto Sans CJK KR",sans-serif;font-weight:700;font-size:15pt;word-spacing:.15em}' +
    '.cpage .org{z-index:2;left:66mm;top:235.1mm;font-family:"Noto Sans KR","Noto Sans CJK KR",sans-serif;font-weight:700;font-size:15pt;letter-spacing:.62mm}' +
    '.cpage .org .ji{font-weight:400;margin-left:3.2mm}' +
    '.cpage .seal{position:absolute;left:124.6mm;top:227.6mm;width:30.4mm;height:30.2mm}' +
    '.cpage .paper{right:27mm;top:260mm;font-family:"Noto Sans KR","Noto Sans CJK KR",sans-serif;font-size:8pt}';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // 생년월일 YYMMDD -> 1964. 05. 12.
  function birthText(b) {
    b = String(b || '').replace(/\D/g, '');
    if (b.length !== 6) return b;
    var yy = +b.slice(0, 2), y = 2000 + yy;
    if (y > new Date().getFullYear() - 15) y = 1900 + yy; // 요양보호사는 성인이므로
    return y + '. ' + b.slice(2, 4) + '. ' + b.slice(4, 6) + '.';
  }
  // 2027-03-20 -> 2027. 03. 20.
  function dotDate(d) {
    var p = String(d || '').split('-');
    return p.length === 3 ? p[0] + '. ' + p[1] + '. ' + p[2] + '.' : String(d || '');
  }
  // 2027-03-20 -> 2027 년  3 월  20 일
  function korDate(d) {
    var p = String(d || '').split('-');
    if (p.length !== 3) return '년     월     일';
    return p[0] + ' 년  ' + Number(p[1]) + ' 월  ' + Number(p[2]) + ' 일';
  }
  function row(n, k, v) {
    return '<div class="row"><span class="n">' + n + '.</span><span class="k">' +
      k.split('').map(function (ch) { return '<span>' + ch + '</span>'; }).join('') +
      '</span><span class="c">:</span><span>' + esc(v) + '</span></div>';
  }
  // 연도별 본문 (한글 양식의 줄바꿈 그대로)
  function bodyLines(year) {
    if (year <= 2023) return [
      ['ct', '위 사람은 상기 요양보호사 보수교육 과정을 이수하였기에'],
      ['jf', '「' + year + '년 요양보호사 보수교육 시범운영 지침」에 따라 이수증을'],
      ['', '수여합니다.']];
    if (year === 2024) return [
      ['ct', '위 사람은 2024년도 요양보호사 보수교육 과정을 이수하였기에'],
      ['jf', '「노인장기요양보험법 시행규칙」제11조의4제2항에 따라 이수증을'],
      ['', '수여합니다.']];
    return [
      ['ct', '위 사람은 ' + year + '년도 요양보호사 보수교육 과정을 이수하였기에'],
      ['ct', '「노인장기요양보험법 시행규칙」'],
      ['ct', '제11조의4 제2항에 따라 이수증을 수여합니다.']];
  }

  function html(p, img) {
    img = img || {};
    var year = Number(String(p.date || '').slice(0, 4)) || new Date().getFullYear();
    var rows = row(1, '성명', p.name) + row(2, '생년월일', birthText(p.birth)) +
      row(3, '소속', p.affil) + row(4, '자격번호', p.license);
    if (year <= 2023) rows += row(5, '이수일자', dotDate(p.date));
    return '<div class="cpage">' +
      (img.bg ? '<img class="bg" src="' + img.bg + '" alt="">' : '') +
      '<div class="t no">제 ' + esc(p.certNo) + ' 호</div>' +
      '<div class="t title">요양보호사 보수교육 이수증</div>' +
      '<div class="t items">' + rows + '</div>' +
      '<div class="t body">' + bodyLines(year).map(function (l) {
        return '<div class="ln ' + l[0] + '">' + esc(l[1]) + '</div>';
      }).join('') + '</div>' +
      '<div class="t date">' + esc(korDate(p.date)) + '</div>' +
      '<div class="t org">' + esc(img.org || '율하요양보호사교육원장') + '<span class="ji">직인</span></div>' +
      (img.seal ? '<img class="seal" src="' + img.seal + '" alt="">' : '') +
      '<div class="t paper">210㎜ × 297㎜[보존용지(1종)120g/㎡]</div>' +
      '</div>';
  }

  // ===== 화면용: 소속 수정 + 미리보기 + A4 인쇄 / PDF 저장 =====
  var UI_CSS =
    '.cpanel .tip b,.cpanel label b{display:inline}.cpanel{margin-top:12px;border-top:1px dashed #d8d3c8;padding-top:12px}' +
    '.cpanel .clist{width:100%;border-collapse:collapse;margin-bottom:10px}' +
    '.cpanel .clist td,.cpanel .clist th{padding:6px 4px;border-bottom:1px solid #eee;text-align:left;font-size:.95rem}' +
    '.cpanel .clist input{width:100%;min-width:120px;height:38px;padding:0 8px;border:1px solid #cfcac0;border-radius:6px;font:inherit}' +
    '.cpanel .clist input.chg{border-color:#b4561f;background:#fff8f2}' +
    '.cpanel .clist a{cursor:pointer;text-decoration:underline}' +
    '.cpanel .clist tr.sel td{background:#f1f7f5}' +
    '.cpanel .pv{width:100%;max-width:420px;margin:10px auto;overflow:hidden;box-shadow:0 1px 6px rgba(0,0,0,.2);background:#fff}' +
    '.cpanel .pv .cpage{transform-origin:0 0}' +
    '.cpanel .cbtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}' +
    '.cpanel .tip{font-size:.88rem;color:#5b6664;margin-top:8px;line-height:1.5}' +
    '#certPrint{display:none}' +
    '@page{size:A4;margin:0}' +
    '@media print{html,body{margin:0!important;padding:0!important;background:#fff!important}' +
    'body>*:not(#certPrint){display:none!important}#certPrint{display:block!important}' +
    '#certPrint .cpage{break-after:page;page-break-after:always}#certPrint .cpage:last-child{break-after:auto;page-break-after:auto}}';

  /**
   * box 안에 이수증 편집 화면을 그림
   * certs: [{certNo,name,birth,affil,license,date}], img: {seal, org}
   * 소속은 인쇄에만 반영되고 교육원 기록은 바뀌지 않음
   */
  function panel(box, certs, img) {
    img = { bg: BG, seal: img.seal, org: img.org };
    var cur = 0;
    var one = certs.length === 1;
    var mobile = isMobile();
    box.innerHTML = '<div class="cpanel">' +
      (one
        ? '<label style="font-weight:700;display:block;margin-bottom:6px">이수증에 인쇄할 소속</label>' +
          '<table class="clist"><tr><td><input data-i="0" value="' + esc(certs[0].affil) + '" data-org="' + esc(certs[0].affil) + '" maxlength="60" placeholder="예: 율하실버케어"></td></tr></table>'
        : '<div style="display:flex;gap:6px;margin-bottom:8px"><input class="allaffil" placeholder="모두 같은 소속으로 바꾸기" maxlength="60" style="flex:1;height:38px;padding:0 8px;border:1px solid #cfcac0;border-radius:6px;font:inherit">' +
          '<button type="button" class="btn line allbtn">모두 적용</button></div>' +
          '<table class="clist"><tr><th>이름</th><th>발급번호</th><th>인쇄할 소속</th></tr>' +
          certs.map(function (c, i) {
            return '<tr data-r="' + i + '"><td><a data-p="' + i + '">' + esc(c.name) + '</a></td><td>' + esc(c.certNo) + '</td>' +
              '<td><input data-i="' + i + '" value="' + esc(c.affil) + '" data-org="' + esc(c.affil) + '" maxlength="60"></td></tr>';
          }).join('') + '</table>') +
      '<div class="pv"></div>' +
      '<div class="cbtns"><button type="button" class="btn big pr">' +
        (mobile ? (one ? '이수증 PDF 저장' : '이수증 ' + certs.length + '장 PDF 저장')
                : (one ? '이수증 인쇄 / PDF 저장' : '이수증 ' + certs.length + '장 인쇄 / PDF 저장')) + '</button></div>' +
      (mobile
        ? '<p class="tip">A4 크기 PDF 파일로 휴대폰에 저장됩니다. 아이폰은 공유 화면에서 <b>파일에 저장</b>을 고르세요. 소속을 바꿔도 교육원 이수 기록은 바뀌지 않습니다.</p></div>'
        : '<p class="tip">A4 용지 크기로 출력됩니다. 인쇄 창에서 대상(프린터)을 <b>PDF로 저장</b>으로 고르면 PDF 파일로 저장됩니다. ' +
          '여백은 <b>없음</b>, 배율은 <b>100%(실제 크기)</b>로 두세요. 소속을 바꿔도 교육원 이수 기록은 바뀌지 않습니다.</p></div>');

    var pv = box.querySelector('.pv');
    function draw() {
      pv.innerHTML = html(certs[cur], img);
      var pg = pv.querySelector('.cpage');
      var k = pv.clientWidth / pg.offsetWidth;
      pg.style.transform = 'scale(' + k + ')';
      pv.style.height = (pg.offsetHeight * k) + 'px';
      box.querySelectorAll('tr[data-r]').forEach(function (tr) { tr.classList.toggle('sel', +tr.getAttribute('data-r') === cur); });
    }
    box.querySelectorAll('input[data-i]').forEach(function (el) {
      el.addEventListener('input', function () {
        var i = +el.getAttribute('data-i');
        certs[i].affil = el.value.trim();
        el.classList.toggle('chg', el.value !== el.getAttribute('data-org'));
        cur = i; draw();
      });
    });
    box.querySelectorAll('a[data-p]').forEach(function (a) {
      a.addEventListener('click', function () { cur = +a.getAttribute('data-p'); draw(); });
    });
    var ab = box.querySelector('.allbtn');
    if (ab) ab.addEventListener('click', function () {
      var v = box.querySelector('.allaffil').value.trim();
      if (!v) return;
      box.querySelectorAll('input[data-i]').forEach(function (el) {
        el.value = v; certs[+el.getAttribute('data-i')].affil = v;
        el.classList.toggle('chg', v !== el.getAttribute('data-org'));
      });
      draw();
    });
    var pr = box.querySelector('.pr');
    pr.addEventListener('click', function () {
      logIssue(certs, mobile ? 'PDF 저장(휴대폰)' : '인쇄·PDF(PC)');   // 누를 때마다 발급 1건으로 기록
      if (!mobile) { print(certs, img); return; }
      // 휴대폰: PDF 파일을 만들어 바로 저장
      var label = pr.textContent;
      pr.disabled = true; pr.textContent = 'PDF 만드는 중...';
      savePdf(certs, img).catch(function (e) {
        alert('PDF를 만들지 못했습니다. 잠시 후 다시 시도해 주세요.\n(' + (e && e.message ? e.message : e) + ')');
      }).then(function () { pr.disabled = false; pr.textContent = label; });
    });
    window.addEventListener('resize', draw);
    draw();
  }

  /**
   * 발급 이력 기록: 홈페이지(BOSU)에서만 서버로 보냄 (관리자 화면에서는 보내지 않음)
   * 어느 화면에서 눌렀는지는 각 화면이 window.CERT_CTX 에 적어 둠
   */
  function logIssue(certs, method) {
    try {
      if (!window.BOSU || !BOSU.submit) return;
      var ctx = window.CERT_CTX || {};
      BOSU.submit({
        action: 'certLog', method: method, via: ctx.via || '', orgCode: ctx.orgCode || '', managerName: ctx.managerName || '',
        items: certs.map(function (c) { return { certNo: c.certNo, name: c.name, birth: c.birth, affil: c.affil }; })
      }).catch(function () {});
    } catch (e) { /* 기록 실패해도 인쇄는 그대로 */ }
  }

  // 인쇄용 영역에 모든 장을 넣고, 이미지가 다 불러와진 뒤 인쇄 창을 엶
  function print(certs, img) {
    var area = document.getElementById('certPrint');
    if (!area) { area = document.createElement('div'); area.id = 'certPrint'; document.body.appendChild(area); }
    area.innerHTML = certs.map(function (c) { return html(c, img); }).join('');
    var imgs = [].slice.call(area.querySelectorAll('img'));
    var wait = imgs.map(function (im) {
      return im.complete ? Promise.resolve() : new Promise(function (ok) { im.onload = im.onerror = ok; });
    });
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.all(wait.concat([fonts])).then(function () { setTimeout(function () { window.print(); }, 200); });
  }

  // 휴대폰·태블릿 판별 (아이패드는 맥처럼 보여서 터치 여부로 함께 봄)
  function isMobile() {
    var ua = navigator.userAgent || '';
    return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  }
  function isIOS() {
    var ua = navigator.userAgent || '';
    return /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  }

  // PDF 만들기용 도구(교육원 홈페이지에 함께 올려 둔 파일)를 필요할 때만 불러옴
  var VENDOR = window.CERT_VENDOR || (BASE + 'vendor/');   // 관리자 화면처럼 다른 곳에서 쓸 때는 CERT_VENDOR 로 주소 지정
  var loading = {};
  function loadScript(src) {
    if (!loading[src]) loading[src] = new Promise(function (ok, fail) {
      var el = document.createElement('script');
      el.src = src; el.onload = ok; el.onerror = function () { fail(new Error('PDF 도구를 불러오지 못했습니다')); };
      document.head.appendChild(el);
    });
    return loading[src];
  }

  // 이수증들을 A4 PDF 한 파일로 만들어 저장 (안드로이드: 다운로드, 아이폰: 공유 화면)
  function savePdf(certs, img) {
    return makePdf(certs, img).then(function (r) { return deliver(r.blob, r.name); });
  }

  // 이수증들을 A4 PDF 한 파일로 만듦 -> { blob, name } (관리자 화면의 메일 첨부에도 씀)
  function makePdf(certs, img) {
    return Promise.all([loadScript(VENDOR + 'html2canvas.min.js'), loadScript(VENDOR + 'jspdf.umd.min.js')]).then(function () {
      // 화면 밖에 실제 크기(A4) 이수증을 그려 두고 그림으로 찍음
      var area = document.createElement('div');
      area.style.cssText = 'position:fixed;left:-12000px;top:0;width:210mm;background:#fff;z-index:-1';
      area.innerHTML = certs.map(function (c) { return html(c, img); }).join('');
      document.body.appendChild(area);
      var imgs = [].slice.call(area.querySelectorAll('img'));
      var wait = imgs.map(function (im) { return im.complete ? Promise.resolve() : new Promise(function (ok) { im.onload = im.onerror = ok; }); });
      var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      return Promise.all(wait.concat([fonts])).then(function () {
        var pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
        var pages = [].slice.call(area.querySelectorAll('.cpage'));
        var i = 0;
        function next() {
          if (i >= pages.length) return Promise.resolve();
          return window.html2canvas(pages[i], { scale: 2.2, useCORS: true, backgroundColor: '#ffffff', logging: false }).then(function (cv) {
            if (i > 0) pdf.addPage('a4', 'portrait');
            pdf.addImage(cv.toDataURL('image/jpeg', 0.88), 'JPEG', 0, 0, 210, 297);
            i++;
            return next();
          });
        }
        return next().then(function () {
          var first = certs[0] || {};
          var name = '이수증_' + (certs.length > 1 ? certs.length + '장_' : '') + (first.certNo || '') + '_' + (first.name || '') + '.pdf';
          name = name.replace(/[\\/:*?"<>|\s]+/g, '_');
          return { blob: pdf.output('blob'), name: name };
        });
      }).then(function (r) { document.body.removeChild(area); return r; }, function (e) { document.body.removeChild(area); throw e; });
    });
  }

  // 만든 PDF를 휴대폰에 저장
  function deliver(blob, name) {
    var file = null;
    try { file = new File([blob], name, { type: 'application/pdf' }); } catch (e) { file = null; }
    // 아이폰: 바로 다운로드가 안 되므로 공유 화면(파일에 저장)으로
    if (isIOS() && file && navigator.canShare && navigator.canShare({ files: [file] })) {
      return navigator.share({ files: [file], title: name }).catch(function () {});
    }
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    // 다운로드를 지원하지 않는 브라우저는 새 창으로 PDF를 엶
    if (isIOS()) setTimeout(function () { window.open(url, '_blank'); }, 300);
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    return Promise.resolve();
  }

  // 배경(테두리) 그림: 이 파일과 같은 폴더의 cert-bg.jpg
  var BG = BASE + 'cert-bg.jpg';

  // 스타일은 한 번만 넣음
  if (typeof document !== 'undefined' && !document.getElementById('cert-css')) {
    var st = document.createElement('style');
    st.id = 'cert-css';
    st.textContent = CSS + UI_CSS;
    document.head.appendChild(st);
  }
  window.CERT = { html: html, css: CSS, birthText: birthText, panel: panel, print: print, savePdf: savePdf, makePdf: makePdf };
})();
