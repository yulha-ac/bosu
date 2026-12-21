/**
 * 단체 담당자 화면에서 수강생 1명씩 이수증 출력
 *  - 신청확인 탭과 수료증 탭에서 함께 사용
 *  - 단체 명단: groupCertPrint(groupNo) / 같은 기관 이수자: groupCertPrint(extra) / 등록 기관: orgCertPrint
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
      if (src === 'r') req.action = 'orgCertPrint';            // 홈페이지 등록 기관
      else if (src === 'x') req.extra = true; else req.groupNo = src.slice(2);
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

  // ----- 단체 신청 이력이 없는 기관: 기관 등록 후 소속 요양보호사 내역 조회 -----
  function tagOf(st) {
    if (st === '수료') return 'done';
    if (st === '취소' || st === '환불완료') return 'cancel';
    if (st === '입금확인' || st === '확정') return 'paid';
    return '';
  }
  function orgCard(r) {
    var L = r.history || [];
    var certN = L.filter(function (m) { return m.certNo; }).length;
    return '<h2>' + BOSU.esc(r.orgName) + ' 소속 신청·이수 내역</h2>' +
      '<section class="card result"><div class="r-head"><div><b>' + BOSU.esc(r.orgName) + '</b> · 기관기호 ' + BOSU.esc(r.org) + '</div>' +
      '<div class="note">기관명·기관기호가 같은 신청과 이수 기록입니다 (2026년까지 개인 수료 내역 포함). 전체 ' + L.length + '건 · 이수증 ' + certN + '명</div></div>' +
      (L.length ? '<ul class="mlist">' + L.map(function (m) {
        var sub = [BOSU.courseText(m.courseName, m.date), m.source, m.affil, m.certNo ? '이수증 제 ' + m.certNo + ' 호' : ''].filter(Boolean).join(' · ');
        return '<li><div class="mtop"><b>' + BOSU.esc(m.name) + '</b><span class="tag ' + tagOf(m.status) + '">' + BOSU.esc(BOSU.statusLabel(m.status)) + '</span></div>' +
          '<span class="sub">' + BOSU.esc(sub) + '</span>' + (m.certNo ? button(m.certNo, 'r') : '') + '</li>';
      }).join('') + '</ul>' : '<p class="note">이 기관명으로 된 신청·이수 기록을 찾지 못했습니다. 이수증에 적힌 기관명과 똑같이 등록했는지 확인해 주세요. 기관명 수정은 교육원으로 전화해 주세요.</p>') +
      '</section>';
  }
  function show(box, r, who) {
    box.innerHTML = orgCard(r);
    bind(box, function () { return who; });
  }
  /**
   * 단체 조회 결과가 없을 때 호출: 이미 등록한 기관이면 바로 보여 주고,
   * 아니면 "이 정보로 기관 정보를 등록하고 조회하시겠습니까?" 를 물음
   */
  function orgFlow(box, who) {
    box.innerHTML = '<div class="card">기관 등록 정보를 확인하는 중...</div>';
    var req = { action: 'orgLookup', orgCode: who.orgCode, managerName: who.managerName, auth: who.auth };
    return BOSU.submit(req).then(function (r) {
      if (!r.ok) throw new Error(r.message || '조회하지 못했습니다.');
      if (!r.need) { show(box, r, who); return; }
      box.innerHTML = '<section class="card">' +
        '<p style="margin-top:0"><b>2027년 단체 신청 내역이 없는 기관입니다.</b><br>이 정보로 기관 정보를 등록하고 조회하시겠습니까?</p>' +
        '<p class="note">기관기호 ' + BOSU.esc(who.orgCode) + ' · 담당자 ' + BOSU.esc(who.managerName) + ' · ' + BOSU.esc(who.auth) + '<br>' +
        '등록하면 이 기관 소속 요양보호사의 신청·이수 내역(2026년까지 개인 수료 내역 포함)을 조회하고 이수증을 출력할 수 있습니다. 다음부터는 같은 정보로 바로 조회됩니다.</p>' +
        '<div class="field"><label>기관명 <span class="note">이수증에 적힌 소속과 똑같이 (예: 율하실버케어)</span></label><input type="text" class="orgname" maxlength="60" placeholder="기관명"></div>' +
        '<div class="err orgerr"></div>' +
        '<button type="button" class="btn big orgreg">등록하고 조회</button></section>';
      var btn = box.querySelector('.orgreg'), err = box.querySelector('.orgerr');
      btn.addEventListener('click', function () {
        var name = box.querySelector('.orgname').value.trim();
        err.classList.remove('on');
        if (!name) { err.textContent = '기관명을 입력해 주세요.'; err.classList.add('on'); return; }
        btn.disabled = true; btn.textContent = '등록 중...';
        BOSU.submit({ action: 'orgRegister', orgCode: who.orgCode, managerName: who.managerName, auth: who.auth, orgName: name }).then(function (x) {
          if (!x.ok || x.need) throw new Error(x.message || '등록하지 못했습니다.');
          show(box, x, who);
        }).catch(function (e) {
          err.textContent = e.message; err.classList.add('on');
          btn.disabled = false; btn.textContent = '등록하고 조회';
        });
      });
    }).catch(function (e) {
      box.innerHTML = '<div class="card">' + BOSU.esc(e.message) + '</div>';
    });
  }

  window.GCERT = { bind: bind, button: button, orgFlow: orgFlow };
})();
