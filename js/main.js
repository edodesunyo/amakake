(function () {
  'use strict';

  // ナビゲーションボタンと表示ビューの対応表
  const NAV_TO_TAB = {
    'home': 'home',
    'story': 'story',
    'characters': 'characters',
    'char-megumi': 'characters',
    'char-sachiko': 'characters',
    'char-mai': 'characters',
    'gallery': 'gallery',
    'world': 'world',
    'special': 'special',
    'product': 'product'
  };

  function setPageNumber(pageNo) {
    if (!pageNo) return;
    const pageNoEl = document.getElementById('page-number');
    if (pageNoEl) pageNoEl.textContent = pageNo;
  }

  function navigateTo(viewName, pageNo) {
    if (!viewName) return;

    // 1. 全ビューを非表示にし、対象ビューだけ表示
    const views = document.querySelectorAll('.page-view');
    views.forEach((el) => {
      el.classList.remove('is-active');
    });
    const targetView = document.getElementById('view-' + viewName);
    if (targetView) {
      targetView.classList.add('is-active');
    }

    // 2. ナビボタンのアクティブ状態をリセットしてから該当タブのみ付与
    const activeTab = NAV_TO_TAB[viewName] || 'home';
    const navButtons = document.querySelectorAll('nav .nav-btn');
    navButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-nav') === activeTab;
      btn.classList.toggle('is-active', isMatch);
      if (isMatch) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    // 3. ページ番号更新
    setPageNumber(pageNo);

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // クリック委譲
  document.addEventListener('click', function (event) {
    const trigger = event.target.closest('[data-nav]');
    if (!trigger) return;
    const viewName = trigger.getAttribute('data-nav');
    const pageNo = trigger.getAttribute('data-no');
    navigateTo(viewName, pageNo);
  });

  // 表ページデザインの検索結果（サイト内で表示する1語検索）
  const SURFACE_SEARCH = {
    '天翔村': {
      pageNo: '11/40',
      title: '天翔村（あまかけむら）',
      html: '<p>天翔村とは、主人公が夏休みのボランティアとして訪れた離島です。自然豊かな土地であり、人口はわずか4000人ほど。名物である天翔祭を売りにし、復興を目指しているようですが……あまりうまくいっていないようです。</p>'
    },
    '天翔祭': {
      pageNo: '12/40',
      title: '天翔祭（あまかけまつり）',
      html:
        '<p>天翔村に古くから伝わる伝統的なお祭りです。島の外から観光客を呼ぶ前祭（屋台・催事）とは別に、本殿にて執り行われる本祭が存在すると言われています。</p>' +
        '<span class="hidden-line">悪しき慣習</span>' +
        '<p>ボランティアの主人公は、ヒロインたちと共に前祭の準備を手伝います。さて、主人公は天翔祭を成功させることができるのでしょうか？</p>'
    }
  };

  // 別タブで開く個別HTMLアーカイブ定義（13ページ目以降をここへ追加していく）
  // url は index.html からの相対パス（例: './archive/ferry_20000707.html'）
  const ARCHIVE_PAGES = [
    {
      keys: ['定期船', 'ダイヤ'],
      pageNo: '13/40',
      url: './archive/ferry_20000707.html',
      label: '【外部記録】海翔港 定期船運行時刻表（2000年7月7日）を開く'
    },
    {
      keys: ['矢谷仁志'],
      pageNo: '14/40',
      url: './archive/producer_profile.html',
      label: 'ゲームプロデューサー・矢谷仁志プロフィールを開く'
    },
    {
      keys: ['海翔村', '取材'],
      pageNo: '15/40',
      url: './archive/syuzai.html',
      label: '海翔村取材電話文字起こし資料を開く'
    },
    {
      keys: ['悪しき慣習'],
      pageNo: '16/40',
      url: './images/IMG_16.png',
      label: '開発日記①を開く'
    },
    {
      keys: ['2000年7月7日'],
      pageNo: '17/40',
      url: './archive/shinbun.html',
      label: '2000年7月7日の新聞記事を開く'
    },
     {
      keys: ['海翔祭前祭'],
      pageNo: '18/40',
      url: './archive/mikake_zensai.html',
      label: '海翔祭前祭資料を開く'
    },
    {
      keys: ['海翔祭本祭'],
      pageNo: '19/40',
      url: './images/IMG_19.png',
      label: '海翔祭本祭資料を開く'
    },
     {
      keys: ['うみはねさま'],
      pageNo: '20/40',
      url: './archive/umihanesama.html',
      label: 'Q&Aアーカイブを開く'
    },
     {
      keys: ['海之瀬家', '祠'],
      pageNo: '21/40',
      url: './images/IMG_21.png',
      label: '舞の日記①を開く'
    },
     {
      keys: ['海翔祭', 'ボランティア'],
      pageNo: '22/40',
      url: './images/IMG_22.jpg',
      label: '海翔祭ボランティア広告を開く'
    },
     {
      keys: ['生贄台帳'],
      pageNo: '23/40',
      url: './images/IMG_23.png',
      label: '第58回海翔祭本祭用台帳を開く'
    },
     {
      keys: ['贄の手引き'],
      pageNo: '24/40',
      url: './images/IMG_24.jpg',
      label: '家庭配布資料を開く'
    },
     {
      keys: ['腕贄'],
      pageNo: '25/40',
      url: './images/IMG_25.png',
      label: '恵の日記①を開く'
    },
     {
      keys: ['脚贄'],
      pageNo: '26/40',
      url: './images/IMG_26.png',
      label: '舞の日記③を開く'
    },
    {
      keys: ['交換日記'],
      pageNo: '27/40',
      url: './images/IMG_27.png',
      label: '交換日記を開く'
    },
    {
      keys: ['開発ブログ'],
      pageNo: '28/40',
      url: './archive/archive_blog.html',
      label: '開発ブログアーカイブを開く'
    },
    {
      keys: ['高橋紗智子', 'カルテ'],
      pageNo: '29/40',
      url: './images/IMG_29.png',
      label: '海之瀬医院カルテNo.MK_086_0722を開く'
    },
    {
      keys: ['脚贄用記録帳'],
      pageNo: '30/40',
      url: './images/IMG_30.png',
      label: '第五十八回海翔祭本祭 脚贄・高橋紗智子に関する記録を開く'
    },
    {
      keys: ['神の食事'],
      pageNo: '31/40',
      url: './images/IMG_31.jpg',
      label: '家庭配布用資料p.2を開く'
    },
     {
      keys: ['小林一子'],
      pageNo: '32/40',
      url: './images/IMG_32.png',
      label: '開発日記②を開く'
    },
     {
      keys: ['海街すろーらいふ'],
      pageNo: '33/40',
      url: './images/IMG_33.png',
      label: 'ゲーム初稿を開く'
    },
     {
      keys: ['さちこにっき'],
      pageNo: '34/40',
      url: './images/IMG_34.png',
      label: 'さちこにっきを開く'
    },
     {
      keys: ['公民館', '資料室'],
      pageNo: '35/40',
      url: './images/IMG_35.png',
      label: '開発日記③を開く'
    },
     {
      keys: ['秘密の計画'],
      pageNo: '36/40',
      url: './images/IMG_36.png',
      label: '舞の日記③を開く'
    },
     {
      keys: ['海之瀬舞', '放火'],
      pageNo: '37/40',
      url: './archive/shinbun2.html',
      label: '2000年7月15日の新聞記事を開く'
    },
     {
      keys: ['第五十八回海翔祭本祭記録'],
      pageNo: '38/40',
      url: './archive/page38.html',
      label: '第五十八回海翔祭本祭記録を開く'
    },
     {
      keys: ['506347'],
      pageNo: '39/40',
      url: './archive/last.html',
      label: 'あなたへ'
    }
  ];

  function openArchiveHtml(url) {
    if (!url) return;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function matchesArchiveKeys(entryKeys, tokens) {
    if (entryKeys.length === 1) {
      return tokens.length === 1 && tokens[0] === entryKeys[0];
    }
    return (
      tokens.length >= 2 &&
      entryKeys.includes(tokens[0]) &&
      entryKeys.includes(tokens[1]) &&
      tokens[0] !== tokens[1]
    );
  }

  function runSearch() {
    const input = document.getElementById('search-input');
    const result = document.getElementById('search-result');
    if (!input || !result) return;

    const raw = input.value.trim();
    if (!raw) {
      result.innerHTML = '<div class="result-notfound">お探しのページは見つかりませんでした</div>';
      return;
    }

    const tokens = raw.split(/[\s\u3000]+/).filter(Boolean).slice(0, 2);

    // 1. 1語一致の表ページ検索
    if (tokens.length === 1 && Object.prototype.hasOwnProperty.call(SURFACE_SEARCH, tokens[0])) {
      const hit = SURFACE_SEARCH[tokens[0]];
      setPageNumber(hit.pageNo);
      result.innerHTML = `<div class="result-card"><h3>${hit.title}</h3>${hit.html}</div>`;
      return;
    }

    // 2. アーカイブHTML検索（1語指定のもの・2語順不同のもの両方に対応）
    const hitArchive = ARCHIVE_PAGES.find((entry) => matchesArchiveKeys(entry.keys, tokens));
    if (hitArchive) {
      setPageNumber(hitArchive.pageNo);
      result.innerHTML = `
        <div class="archive-link-box">
          <div style="font-size:0.85rem;color:#98a6b3;margin-bottom:8px;">関連する外部資料が見つかりました（別タブで開きます）：</div>
          <button type="button" id="archive-open-btn">${hitArchive.label}</button>
        </div>`;

      const openBtn = document.getElementById('archive-open-btn');
      if (openBtn) {
        openBtn.addEventListener('click', function () {
          openArchiveHtml(hitArchive.url);
        });
      }
      return;
    }

    // 3. 2語アーカイブの片方だけヒットした場合のヒント表示
    const hasPartialTwoWordHint = ARCHIVE_PAGES.some(
      (entry) =>
        entry.keys.length >= 2 &&
        tokens.some((token) => entry.keys.includes(token))
    );

    if (hasPartialTwoWordHint) {
      result.innerHTML =
        '<div class="result-notfound">お探しのページは見つかりませんでした。検索ワードを変えてお試しください</div>';
      return;
    }

    // 4. 完全に無関係なワード
    result.innerHTML = '<div class="result-notfound">お探しのページは見つかりませんでした</div>';
  }

  const searchForm = document.getElementById('search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      runSearch();
    });
  }
})();


  // ライトボックス（拡大表示）
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg || !src) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || '';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightbox.hidden = false;
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
  }

  document.addEventListener('click', function (event) {
    const trigger = event.target.closest('[data-lightbox]');
    if (trigger) {
      openLightbox(
        trigger.getAttribute('data-lightbox'),
        trigger.getAttribute('data-caption') || ''
      );
      return;
    }

    if (event.target.closest('[data-lightbox-close]')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

   // 0/40 入口ゲート
  (function initEntryGate() {
    const STORAGE_KEY = 'amakake_gate_passed_v1';
    const ENTRY_PASS = '0977'; // 必要に応じて変更
    const gate = document.getElementById('entry-gate');
    const form = document.getElementById('entry-gate-form');
    const input = document.getElementById('entry-gate-input');
    const errorEl = document.getElementById('entry-gate-error');

    if (!gate || !form || !input) return;

    if (sessionStorage.getItem(STORAGE_KEY) === '1') {
      gate.hidden = true;
      return;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const value = input.value.trim();

      if (value === ENTRY_PASS) {
        sessionStorage.setItem(STORAGE_KEY, '1');
        gate.hidden = true;
        if (errorEl) errorEl.textContent = '';
      } else {
        if (errorEl) errorEl.textContent = 'パスワードが違います。';
        input.select();
      }
    });
  })();
