/**
 * 단체 담당자 화면에서 수강생 1명씩 이수증 출력
 *  - 신청확인 탭과 수료증 탭에서 함께 사용
 *  - 단체 명단: groupCertPrint(groupNo) / 같은 기관 이수자: groupCertPrint(extra)
 *  - 같은 목록은 한 번만 불러와 두고 버튼마다 다시 쓰기 (서버 조회 횟수 제한 때문)
 *
 * 사용: GCERT.bind(상자, function () { return { orgCode, managerName, auth }; })
 *  버튼: <button class="oneprint" data-no="발급번호" data-src="g:단체번호 | x">
 *  버튼 바로 뒤의 <div class="cbox1"> 안에 이수증 화면이 열림
 */
(function () {
  var cache = {};   // 'g:단체번호' 또는 'x' -> Promise({certs, seal, org})

  function load(src, who) {
    var key = who.orgCode + '|' + who.managerName + '|' + src;
    if (!cache[key]) {
      var req = { action: 'groupCertPrint', orgCode: who.orgCode, managerName: who.managerName, auth: who.auth };
      if (src === 'x') req.extra = true; else req.groupNo = src.slice(2);
      cache[key] = BOSU.submit(req).then(function (x) {
        if (!x.ok) throw new Error(x.message || '불러오지 못했습니다.');
        return x;
      });
      cache[key].catch(function () { delete cache[key]; });   // 실패하면 다음에 다시 시도
    }
    return cache[key];
  }

  function bind(box, getWho) {
    box.querySelectorAll('button.oneprint').forEach(function (b) {
      b.addEventListener('click', function () {
        var cb = b.nextElementSibling;
        if (cb && cb.innerHTML) { cb.innerHTML = ''; b.textContent = '이수증 출력'; return; }   // 다시 누르면 닫기
        b.disabled = true; b.textContent = '불러오는 중...';
        var no = b.getAttribute('data-no');
        load(b.getAttribute('data-src'), getWho()).then(function (x) {
          var c = (x.certs || []).filter(function (p) { return p.certNo === no; })[0];
          if (!c) throw new Error('이 이수증을 불러오지 못했습니다. 교육원으로 문의해 주세요.');
          // 한 장만 복사해서 넘김 (소속을 바꿔도 다른 화면에 영향 없게)
          CERT.panel(cb, [Object.assign({}, c)], { seal: x.seal, org: x.org });
          b.textContent = '닫기';
        }).catch(function (e) {
          BOSU.modal('알림', '<p>' + BOSU.esc(e.message) + '</p>', [{ label: '확인', value: true }]);
          b.textContent = '이수증 출력';
        }).then(function () { b.disabled = false; });
      });
    });
  }

  /** 버튼 HTML */
  function button(certNo, src) {
    return '<button type="button" class="btn line oneprint" style="height:34px;padding:0 12px;margin-top:6px" data-no="' +
      BOSU.esc(certNo) + '" data-src="' + BOSU.esc(src) + '">이수증 출력</button><div class="cbox1"></div>';
  }

  window.GCERT = { bind: bind, button: button };
})();
