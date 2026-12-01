/* 하준호 포트폴리오 화면 만들기
   이 파일은 건드리지 않아도 돼요. 프로젝트는 projects.js에만 추가하면 첫 화면과 상세 화면이 자동으로 늘어나요.
   주소: 첫 화면 #/   상세 화면 #/프로젝트id  (각 프로젝트마다 공유할 수 있는 고유 주소가 생겨요) */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  var palette = ['#e9b8a2', '#aecbbd', '#bdb7dc', '#ead58f', '#a3c8dd', '#dcadc3', '#c7d49a', '#e4b27c'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function arr(v) { return Array.isArray(v) ? v : (v ? [v] : []); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function colorOf(p, i) { return p.color || palette[i % palette.length]; }
  function safeUrl(u) { return /^(https?:\/\/|mailto:|\.{0,2}\/)/i.test(u || '') ? u : '#'; }

  function section(title, label, body) {
    return '<section class="sec"><h2>' + esc(label) + '<b>' + esc(title) + '</b></h2>' + body + '</section>';
  }
  function paragraphs(list) { return arr(list).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join(''); }
  function olist(list) { return '<ol>' + arr(list).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>'; }
  function ulist(list) { return '<ul>' + arr(list).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; }

  function renderHome() {
    document.title = '하준호 포트폴리오';
    var html = '<div class="home"><h1>프로젝트</h1><p class="lead">관심 있는 프로젝트를 눌러 보세요. 만든 이유, 과정, 결과를 볼 수 있어요.</p>';
    if (!projects.length) {
      html += '<p class="notice">아직 등록된 프로젝트가 없어요. projects.js에 프로젝트를 추가해 보세요.</p></div>';
      app.innerHTML = html;
      return;
    }
    html += '<ul class="grid">';
    projects.forEach(function (p, i) {
      html += '<li><a class="bubble' + (p.draft ? ' draft' : '') + '" href="#/' + encodeURIComponent(p.id) + '" style="--c:' + esc(colorOf(p, i)) + '">' +
        '<span class="no">' + pad(i + 1) + '</span>' +
        '<span class="ttl">' + esc(p.short || p.title) + '</span>' +
        (p.kind ? '<span class="sub">' + esc(p.kind) + '</span>' : '') +
        '</a></li>';
    });
    html += '</ul><p class="hint">프로젝트 ' + projects.length + '개</p></div>';
    app.innerHTML = html;
  }

  function renderDetail(index) {
    var p = projects[index];
    document.title = p.title + ' · 하준호 포트폴리오';
    var c = esc(colorOf(p, index));
    var h = '<a class="back" href="#/">← 전체 프로젝트</a>';
    h += '<div class="hero" style="--c:' + c + '"><span class="dot" aria-hidden="true">' + pad(index + 1) + '</span><h1>' + esc(p.title) + '</h1></div>';
    if (p.tagline) h += '<p class="tagline">' + esc(p.tagline) + '</p>';

    var meta = '';
    if (p.kind) meta += '<li class="k">' + esc(p.kind) + '</li>';
    if (p.period) meta += '<li>' + esc(p.period) + '</li>';
    if (p.role) meta += '<li>' + esc(p.role) + '</li>';
    arr(p.stack).forEach(function (s) { meta += '<li>' + esc(s) + '</li>'; });
    if (meta) h += '<ul class="meta">' + meta + '</ul>';

    var actions = '';
    if (p.demo) {
      actions += '<a class="btn" href="' + esc(safeUrl(p.demo)) + '" target="_blank" rel="noopener noreferrer">데모 보기 ↗</a>';
    }
    if (p.github) {
      actions += '<a class="btn' + (p.demo ? ' line' : '') + '" href="' + esc(safeUrl(p.github)) + '" target="_blank" rel="noopener noreferrer">GitHub에서 코드 보기 ↗</a>';
    } else {
      actions += '<span class="btn off" aria-disabled="true">GitHub 저장소 준비 중</span>';
    }
    h += '<p class="gh">' + actions + '</p>';

    if (p.draft) h += '<p class="draftnote">이 프로젝트는 아직 정리 중이에요. 내용이 채워지면 이 안내가 사라져요.</p>';

    var shots = arr(p.images).filter(function (m) { return m && m.src; });
    if (shots.length) {
      h += '<div class="shots">' + shots.map(function (m) {
        return '<figure><img src="' + esc(safeUrl(m.src)) + '" alt="' + esc(m.alt || p.title + ' 화면') + '" loading="lazy">' +
          (m.caption ? '<figcaption>' + esc(m.caption) + '</figcaption>' : '') + '</figure>';
      }).join('') + '</div>';
    }

    h += '<div class="story">';
    if (arr(p.why).length) h += section('왜 만들게 되었나', 'Why', paragraphs(p.why));
    if (arr(p.how).length) h += section('어떤 절차로 만들었나', 'How', olist(p.how));
    if (arr(p.result).length) h += section('어떤 결과가 있었나', 'Result', ulist(p.result));
    if (arr(p.next).length) h += section('아쉬운 점과 다음 단계', 'Next', ulist(p.next));
    h += '</div>';

    var links = arr(p.links).filter(function (l) { return l && l.url; });
    if (links.length) {
      h += '<div class="links">' + links.map(function (l) {
        return '<a class="btn" href="' + esc(safeUrl(l.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label || '링크') + '</a>';
      }).join('') + '</div>';
    }

    var prev = projects[index - 1], next = projects[index + 1];
    h += '<nav class="pager" aria-label="다른 프로젝트">';
    if (prev) h += '<a class="prev" href="#/' + encodeURIComponent(prev.id) + '"><small>← 이전</small><span>' + esc(prev.short || prev.title) + '</span></a>';
    if (next) h += '<a class="next" href="#/' + encodeURIComponent(next.id) + '"><small>다음 →</small><span>' + esc(next.short || next.title) + '</span></a>';
    h += '</nav>';
    app.innerHTML = h;
  }

  function route() {
    var hash = decodeURIComponent((location.hash || '').replace(/^#\/?/, ''));
    var index = -1;
    for (var i = 0; i < projects.length; i++) { if (projects[i].id === hash) { index = i; break; } }
    if (index >= 0) renderDetail(index); else renderHome();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  route();
})();
