(function () {
  // Backward-compatible redirect for legacy SPA hash URLs on "/"
  if (location.pathname === '/' && location.hash) {
    const LEGACY_REDIRECTS = {
      '#trang-chu': '/',
      '#giai-phap': '/giai-phap',
      '#dong-bo': '/giai-phap#dong-bo',
      '#tinh-nang': '/tinh-nang',
      '#f-khong-gian': '/tinh-nang#f-khong-gian',
      '#f-tuong-tac': '/tinh-nang#f-tuong-tac',
      '#f-du-lieu': '/tinh-nang#f-du-lieu',
      '#web-360': '/web-360',
      '#doi-tac': '/doi-tac',
      '#hop-tac': '/doi-tac#hop-tac',
      '#ve-rexon': '/ve-rexon',
      '#doi-ngu': '/ve-rexon#doi-ngu',
      '#lien-he': '/ve-rexon#lien-he'
    };
    const rawHash = decodeURIComponent(location.hash);
    if (LEGACY_REDIRECTS[rawHash]) {
      location.replace(LEGACY_REDIRECTS[rawHash]);
      return;
    }
  }

  const ddBtn = document.getElementById('dd-btn');
  const dd = document.getElementById('dd-menu');
  const drawer = document.getElementById('drawer');
  const burger = document.getElementById('burger');
  const allVideos = [...document.querySelectorAll('video')];

  function isDataSaver() {
    const c = navigator.connection;
    return !!(c && (c.saveData || /^(slow-2g|2g)$/.test(c.effectiveType || '')));
  }

  function isVideoVisible(v) {
    return getComputedStyle(v).display !== 'none';
  }

  function hydrateVideo(v, preloadMode) {
    if (v.dataset.loaded === '1') {
      if (preloadMode === 'auto' && v.preload !== 'auto') v.preload = 'auto';
      return;
    }
    v.querySelectorAll('source[data-src]').forEach(s => {
      s.src = s.dataset.src;
      s.removeAttribute('data-src');
    });
    v.preload = preloadMode || 'auto';
    v.dataset.loaded = '1';
    v.load();
  }

  function playSafe(v) {
    const p = v.play();
    if (p && p.catch) p.catch(() => { });
  }

  function warmVisibleLazyVideos(preloadMode) {
    if (isDataSaver()) return;
    document.querySelectorAll('video[data-lazy-video]').forEach(v => {
      if (isVideoVisible(v)) hydrateVideo(v, preloadMode);
    });
  }

  const preloadIO = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const v = entry.target;
      if (!isVideoVisible(v)) return;
      hydrateVideo(v, 'auto');
      preloadIO.unobserve(v);
    });
  }, { rootMargin: '450px 0px', threshold: 0 }) : null;

  const playIO = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const v = entry.target;
      if (entry.isIntersecting && !document.hidden && isVideoVisible(v)) {
        hydrateVideo(v, 'auto');
        playSafe(v);
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.05 }) : null;

  allVideos.forEach(v => {
    if (playIO) playIO.observe(v);
    if (preloadIO && v.hasAttribute('data-lazy-video')) preloadIO.observe(v);
  });

  // Warm visible lazy video metadata gently after hero starts or window loads
  let idleWarmed = false;
  function scheduleIdleWarmup() {
    if (idleWarmed || isDataSaver()) return;
    idleWarmed = true;
    const run = () => warmVisibleLazyVideos('metadata');
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 2500 });
    else setTimeout(run, 1500);
  }
  allVideos.filter(v => v.hasAttribute('data-hero-video')).forEach(v => {
    v.addEventListener('playing', scheduleIdleWarmup, { once: true });
  });
  window.addEventListener('load', scheduleIdleWarmup, { once: true });

  function syncVideos() {
    if (document.hidden) {
      allVideos.forEach(v => v.pause());
      return;
    }
    const vh = window.innerHeight || document.documentElement.clientHeight;
    allVideos.forEach(v => {
      if (!isVideoVisible(v)) { v.pause(); return; }
      if (v.hasAttribute('data-hero-video')) {
        hydrateVideo(v, 'auto');
        playSafe(v);
        return;
      }
      const r = v.getBoundingClientRect();
      if (r.top < vh + 450 && r.bottom > -450) hydrateVideo(v, 'auto');
      if (r.top < vh && r.bottom > 0) playSafe(v);
      else v.pause();
    });
  }

  window.addEventListener('resize', syncVideos);
  document.addEventListener('visibilitychange', syncVideos);
  syncVideos();

  // Desktop dropdown & mobile drawer
  function closeMenus() {
    if (dd) dd.hidden = true;
    if (ddBtn) ddBtn.setAttribute('aria-expanded', 'false');
    if (drawer) drawer.hidden = true;
    if (burger) burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (ddBtn && dd) {
    ddBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = dd.hidden;
      dd.hidden = !open;
      ddBtn.setAttribute('aria-expanded', String(open));
    });
    dd.addEventListener('click', e => {
      if (e.target.closest('a')) closeMenus();
    });
    document.addEventListener('click', e => {
      if (!dd.hidden && !e.target.closest('#dd-menu') && e.target !== ddBtn) {
        dd.hidden = true;
        ddBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenus(); });

  const acc = document.getElementById('acc');
  if (acc) {
    const groups = [
      { label: 'Giải pháp', items: [['3D', 'REXON Experience Gallery', 'Sales Gallery 3D động tương tác.', '/giai-phap', 'Chủ lực'], ['IoT', 'IoT Interactive', 'Kết nối sa bàn, đèn, thiết bị với 3D.', '/giai-phap#dong-bo'], ['360', 'Web 360', 'Bổ trợ: tham quan 360° trên trình duyệt.', '/web-360'], ['SC', 'Smart Building · Campus · City', 'Cùng lõi Digital Twin.', '/#dinh-huong', 'Định hướng']] },
      { label: 'Tính năng', items: [['01', 'Không gian', 'Tầm nhìn, ánh sáng, nội thất, quy hoạch.', '/tinh-nang#f-khong-gian'], ['02', 'Tương tác', 'Sa bàn, LED Wall, kịch bản trình diễn.', '/tinh-nang#f-tuong-tac'], ['03', 'Dữ liệu', 'Giỏ hàng, CRM, báo cáo heatmap.', '/tinh-nang#f-du-lieu']] },
      { label: 'Đối tác', items: [['ĐT', 'Ba nhóm đối tác', 'Công nghệ, kinh doanh, sáng tạo.', '/doi-tac'], ['+', 'Trở thành đối tác', 'Đăng ký hợp tác.', '/doi-tac#hop-tac']] },
      { label: 'Về REXON', items: [['R', 'Câu chuyện & tầm nhìn', 'Vì sao REXON ra đời.', '/ve-rexon'], ['ĐN', 'Đội ngũ', 'Những người xây REXON.', '/ve-rexon#doi-ngu'], ['LH', 'Liên hệ', 'Email, hotline, địa chỉ.', '/ve-rexon#lien-he']] }
    ];
    acc.innerHTML = groups.map((g, i) => `<div class="acc"><button type="button" aria-expanded="${i === 0}" aria-controls="acc-${i}">${g.label}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="acc-body" id="acc-${i}" ${i === 0 ? '' : 'hidden'}>${g.items.map(it => `<a href="${it[3]}"><span class="dd-mark">${it[0]}</span><span><span class="dd-t">${it[1]}${it[4] ? ` <span class="tag ${it[4] === 'Chủ lực' ? 'tag-accent' : ''}">${it[4]}</span>` : ''}</span><span class="dd-d">${it[2]}</span></span></a>`).join('')}</div></div>`).join('');
    acc.addEventListener('click', e => {
      if (e.target.closest('a')) { closeMenus(); return; }
      const b = e.target.closest('.acc > button'); if (!b) return;
      const open = b.getAttribute('aria-expanded') !== 'true';
      acc.querySelectorAll('.acc > button').forEach(x => { x.setAttribute('aria-expanded', 'false'); document.getElementById(x.getAttribute('aria-controls')).hidden = true; });
      if (open) { b.setAttribute('aria-expanded', 'true'); document.getElementById(b.getAttribute('aria-controls')).hidden = false; }
    });
  }

  if (drawer && burger) {
    const drawerClose = document.getElementById('drawer-close');
    burger.addEventListener('click', () => {
      drawer.hidden = false;
      burger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (drawerClose) drawerClose.focus();
    });
    if (drawerClose) {
      drawerClose.addEventListener('click', () => { closeMenus(); burger.focus(); });
    }
    drawer.addEventListener('click', e => {
      if (e.target.closest('a')) closeMenus();
    });
  }

  // Web 360 iframe & jump cards (/web-360)
  const pano = document.getElementById('pano');
  const web360Frame = document.getElementById('web360-frame');
  const panoOpen = document.getElementById('pano-open');
  function loadWeb360(url) {
    if (!web360Frame || !url) return;
    if (web360Frame.getAttribute('src') !== url) {
      if (pano) pano.classList.remove('loaded');
      web360Frame.setAttribute('src', url);
    }
    if (panoOpen) panoOpen.href = url;
  }
  if (web360Frame) {
    web360Frame.addEventListener('load', () => {
      if (web360Frame.getAttribute('src') && pano) pano.classList.add('loaded');
    });
    if (!web360Frame.getAttribute('src')) {
      loadWeb360(web360Frame.dataset.src || 'https://rexon-web360.vercel.app/');
    }
    document.querySelectorAll('[data-web360-jump]').forEach(card => {
      const go = () => {
        loadWeb360(card.dataset.web360Jump);
        if (pano) pano.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      card.addEventListener('click', go);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
      });
    });
  }

  // Showroom hotspots calibrated to GP-01_showroom-toan-canh_16x8.jpg (/giai-phap)
  const sr = document.getElementById('showroom');
  const sp = document.getElementById('spot-panel');
  if (sr && sp) {
    const spots = [
      { x: 28, y: 38, t: 'LED Wall', d: 'Mở view thật của căn khách đang xem.' },
      { x: 46, y: 53, t: 'Sa bàn IoT', d: 'Đèn sáng đúng căn, tiện ích theo thao tác.' },
      { x: 65, y: 47, t: 'Màn hình cảm ứng', d: 'Khách tự khám phá tầm nhìn, ánh sáng, nội thất.' },
      { x: 87, y: 78, t: 'Tablet sales', d: 'Sales dẫn dắt theo kịch bản tư vấn chuẩn.' }
    ];
    spots.forEach((s, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'spot'; b.style.left = s.x + '%'; b.style.top = s.y + '%'; b.textContent = i + 1; b.setAttribute('aria-label', s.t); b.dataset.i = i; sr.appendChild(b);
      const c = document.createElement('button'); c.type = 'button'; c.dataset.i = i; c.innerHTML = `<b>${i + 1}. ${s.t}</b><span>${s.d}</span>`; sp.appendChild(c);
    });
    function pick(i) { document.querySelectorAll('.spot,#spot-panel button').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.i == String(i)))); }
    sr.addEventListener('click', e => { const b = e.target.closest('.spot'); if (b) pick(b.dataset.i); });
    sp.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b.dataset.i); });
    pick(0);
  }

  // Sync simulator (/giai-phap)
  const unitsEl = document.getElementById('units');
  const model = document.getElementById('model');
  const modelStage = document.getElementById('model-stage');
  const led = document.getElementById('led');
  const ledState = document.getElementById('led-state');
  const led3dFloor = document.getElementById('led-3d-floor');
  const led3dUnit = document.getElementById('led-3d-unit');
  const ueFloorDots = document.querySelectorAll('[data-ue-fl]');
  const ueTypePills = document.querySelectorAll('[data-ue-type]');
  const ueUnitInfo = document.getElementById('ue-unit-info');
  const ueInfoType = document.getElementById('ue-info-type');
  const ueInfoSt = document.getElementById('ue-info-st');
  const ueInfoPrice = document.getElementById('ue-info-price');
  const ueInfoFloor = document.getElementById('ue-info-floor');
  const ueInfoCode = document.getElementById('ue-info-code');
  const ueBack = document.getElementById('ue-back');
  const ueDockTabs = document.querySelectorAll('.ue-dock [data-tab]');
  const tabCFree = document.getElementById('tab-c-free');
  const tabCHold = document.getElementById('tab-c-hold');
  const tabCSold = document.getElementById('tab-c-sold');
  const tabUCode = document.getElementById('tab-u-code');
  const tabUSt = document.getElementById('tab-u-st');
  const tabUSub = document.getElementById('tab-u-sub');
  const tabSpArea = document.getElementById('tab-sp-area');
  const tabSpView = document.getElementById('tab-sp-view');
  const tabSpPrice = document.getElementById('tab-sp-price');
  const tabSyncIot = document.getElementById('tab-sync-iot');
  const tabSyncLed = document.getElementById('tab-sync-led');
  const cart = document.getElementById('cart');
  const log = document.getElementById('sim-log');
  const mLbl = document.getElementById('model-lbl');
  const simReset = document.getElementById('sim-reset');
  if (unitsEl && model && led && cart && log && mLbl) {
    const floors = [12, 11, 10, 9], cols = 6;
    const init = { '12-1': 'sold', '12-4': 'sold', '11-2': 'sold', '11-3': 'hold', '10-1': 'sold', '10-6': 'sold', '9-3': 'sold', '9-5': 'hold', '12-2': 'hold' };
    const views = ['hướng sông', 'hướng công viên', 'hướng nội khu', 'hướng thành phố'];
    const unitTypes = ['Deluxe', 'Suite', 'G.Suite', 'G.Suite', 'Suite', 'Deluxe'];
    const areas = ['Deluxe · 68 m²', 'Suite · 72 m²', 'G.Suite · 78 m²', 'G.Suite · 86 m²', 'Suite · 72 m²', 'Deluxe · 68 m²'];
    const prices = ['3,45 tỷ', '3,68 tỷ', '4,12 tỷ', '4,85 tỷ', '3,72 tỷ', '3,48 tỷ'];
    const floorBands = {
      12: { top: '57.50%', height: '1.30%' },
      11: { top: '59.05%', height: '1.30%' },
      10: { top: '60.60%', height: '1.30%' },
      9: { top: '62.15%', height: '1.30%' }
    };
    const bayCols = {
      1: { left: '26.63%', width: '2.25%' },
      2: { left: '33.44%', width: '1.88%' },
      3: { left: '35.94%', width: '1.94%' },
      4: { left: '38.50%', width: '2.06%' },
      5: { left: '44.50%', width: '1.88%' },
      6: { left: '46.56%', width: '1.94%' }
    };
    const ledFloorBands = {
      12: { top: '53.95%', height: '1.20%' },
      11: { top: '55.25%', height: '1.20%' },
      10: { top: '56.55%', height: '1.20%' },
      9: { top: '57.85%', height: '1.20%' }
    };
    const ledBayCols = {
      1: { left: '38.90%', width: '3.40%' },
      2: { left: '43.60%', width: '2.15%' },
      3: { left: '45.95%', width: '2.15%' },
      4: { left: '48.30%', width: '2.05%' },
      5: { left: '51.85%', width: '1.65%' },
      6: { left: '53.65%', width: '1.55%' }
    };
    let state = {}, sel = null;
    function code(f, c) { return `${f}A-${String(c).padStart(2, '0')}`; }
    function syncTabletApp(counts) {
      if (tabCFree) tabCFree.textContent = counts.free;
      if (tabCHold) tabCHold.textContent = counts.hold;
      if (tabCSold) tabCSold.textContent = counts.sold;
      if (!sel) {
        if (tabUCode) tabUCode.textContent = 'Chưa chọn căn';
        if (tabUSt) { tabUSt.hidden = true; tabUSt.textContent = ''; tabUSt.className = 'status'; }
        if (tabUSub) tabUSub.textContent = 'Chạm một căn viền xanh phía trên để đồng bộ Sa bàn & LED Wall.';
        if (tabSpArea) tabSpArea.textContent = '—';
        if (tabSpView) tabSpView.textContent = '—';
        if (tabSpPrice) tabSpPrice.textContent = '—';
        if (tabSyncIot) {
          tabSyncIot.classList.remove('is-on');
          const lbl = tabSyncIot.querySelector('span');
          if (lbl) lbl.textContent = 'Sa bàn IoT: Đèn tắt';
        }
        if (tabSyncLed) {
          tabSyncLed.classList.remove('is-on');
          const lbl = tabSyncLed.querySelector('span');
          if (lbl) lbl.textContent = 'LED Wall: Tổng quan';
        }
        return;
      }
      const [f, c] = sel.split('-').map(Number);
      const id = code(f, c);
      const st = state[sel] || 'free';
      const v = views[(c - 1) % 4];
      if (tabUCode) tabUCode.textContent = `Căn ${id} · Tầng ${f}`;
      if (tabUSt) {
        tabUSt.hidden = false;
        tabUSt.textContent = st === 'hold' ? 'Giữ chỗ' : 'Còn';
        tabUSt.className = 'status ' + (st === 'hold' ? 'st-hold' : 'st-free');
      }
      if (tabUSub) tabUSub.textContent = 'Đang đồng bộ thời gian thực tới Sa bàn vật lý, LED Wall & CRM';
      if (tabSpArea) tabSpArea.textContent = areas[c - 1];
      if (tabSpView) tabSpView.textContent = v.charAt(0).toUpperCase() + v.slice(1);
      if (tabSpPrice) tabSpPrice.textContent = prices[c - 1];
      if (tabSyncIot) {
        tabSyncIot.classList.add('is-on');
        const lbl = tabSyncIot.querySelector('span');
        if (lbl) lbl.textContent = `Sa bàn IoT: LED ${id} ON`;
      }
      if (tabSyncLed) {
        tabSyncLed.classList.add('is-on');
        const lbl = tabSyncLed.querySelector('span');
        if (lbl) lbl.textContent = `LED Wall: 3D ${id}`;
      }
    }
    function syncLedApp() {
      const counts = { free: 0, hold: 0, sold: 0 };
      floors.forEach(f => { for (let c = 1; c <= cols; c++) counts[state[f + '-' + c] || 'free']++; });
      syncTabletApp(counts);
      if (!sel) {
        if (led3dFloor) led3dFloor.hidden = true;
        if (led3dUnit) { led3dUnit.hidden = true; led3dUnit.classList.remove('hold'); }
        ueFloorDots.forEach(d => d.classList.remove('act'));
        ueTypePills.forEach(p => p.classList.remove('act'));
        if (ueUnitInfo) ueUnitInfo.hidden = true;
        if (ueBack) ueBack.hidden = true;
        ueDockTabs.forEach(t => t.classList.toggle('act', t.dataset.tab === 'overview'));
        return;
      }
      const [f, c] = sel.split('-').map(Number);
      const id = code(f, c);
      const st = state[sel] || 'free';
      const uType = unitTypes[c - 1];
      const fBand = ledFloorBands[f];
      const uBay = ledBayCols[c];
      if (led3dFloor && fBand) {
        led3dFloor.hidden = false;
        led3dFloor.style.top = fBand.top;
        led3dFloor.style.height = fBand.height;
      }
      if (led3dUnit && fBand && uBay) {
        led3dUnit.hidden = false;
        led3dUnit.style.left = uBay.left;
        led3dUnit.style.top = fBand.top;
        led3dUnit.style.width = uBay.width;
        led3dUnit.style.height = fBand.height;
        led3dUnit.classList.toggle('hold', st === 'hold');
      }
      ueFloorDots.forEach(d => d.classList.toggle('act', Number(d.dataset.ueFl) === f));
      ueTypePills.forEach(p => p.classList.toggle('act', p.dataset.ueType === uType));
      if (ueUnitInfo) ueUnitInfo.hidden = false;
      if (ueBack) ueBack.hidden = false;
      if (ueInfoType) ueInfoType.textContent = uType;
      if (ueInfoSt) {
        ueInfoSt.textContent = st === 'hold' ? 'Đang giữ chỗ' : 'Còn hàng';
        ueInfoSt.className = st === 'hold' ? 'ue-st-hold' : 'ue-st-free';
      }
      if (ueInfoPrice) ueInfoPrice.textContent = prices[c - 1];
      if (ueInfoFloor) ueInfoFloor.textContent = String(f);
      if (ueInfoCode) ueInfoCode.textContent = id;
      ueDockTabs.forEach(t => t.classList.toggle('act', t.dataset.tab === 'product'));
    }
    function render() {
      unitsEl.innerHTML = ''; model.innerHTML = '';
      const selFloor = sel ? Number(sel.split('-')[0]) : null;
      floors.forEach(f => {
        const fl = document.createElement('span'); fl.className = 'fl'; fl.textContent = 'T' + f; unitsEl.appendChild(fl);
        const band = floorBands[f];
        for (let c = 1; c <= cols; c++) {
          const k = f + '-' + c, st = state[k] || 'free';
          const b = document.createElement('button'); b.type = 'button'; b.className = 'u ' + (st === 'free' ? '' : st) + (sel === k ? ' sel' : '');
          b.textContent = String(c).padStart(2, '0'); b.dataset.k = k;
          b.setAttribute('aria-label', `Căn ${code(f, c)}: ${st === 'free' ? 'còn' : st === 'hold' ? 'giữ chỗ' : 'đã bán'}`);
          if (st === 'sold') b.disabled = true;
          unitsEl.appendChild(b);

          const bay = bayCols[c];
          const m = document.createElement('span');
          m.className = 'm-led' + (sel === k ? ' on' : (selFloor === f ? ' floor-lit' : ''));
          m.style.left = bay.left;
          m.style.top = band.top;
          m.style.width = bay.width;
          m.style.height = band.height;
          model.appendChild(m);
        }
      });
      syncLedApp();
    }
    function reset() {
      state = { ...init }; sel = null;
      if (modelStage) modelStage.classList.remove('active');
      led.classList.remove('on');
      if (ledState) ledState.textContent = 'Chờ đồng bộ';
      cart.innerHTML = '<span>Chưa có căn được chọn</span>';
      log.textContent = 'Chọn một căn viền xanh để bắt đầu.';
      mLbl.textContent = 'Đèn tắt';
      render();
    }
    unitsEl.addEventListener('click', e => {
      const b = e.target.closest('.u'); if (!b || b.disabled) return;
      const k = b.dataset.k, [f, c] = k.split('-').map(Number), id = code(f, c);
      if (state[k] === 'hold' && sel !== k) { log.textContent = `Căn ${id} đang được sàn khác giữ chỗ.`; return; }
      sel = k; render();
      if (modelStage) modelStage.classList.add('active');
      mLbl.textContent = `Tầng ${f} · Đèn căn ${id} sáng`;
      led.classList.add('on');
      if (ledState) ledState.textContent = `Đang chiếu 3D · ${id} · ${views[(c - 1) % 4]}`;
      cart.innerHTML = `<span><b>${id}</b> · Tòa A · Tầng ${f}</span><span class="status st-free">Còn</span>`;
      log.textContent = `Đã chọn ${id}. Sa bàn và LED Wall phản hồi; đang giữ chỗ…`;
      setTimeout(() => { if (sel !== k) return; state[k] = 'hold'; render(); cart.innerHTML = `<span><b>${id}</b> · Tòa A · Tầng ${f}</span><span class="status st-hold">Giữ chỗ</span>`; log.textContent = `Căn ${id} chuyển sang Giữ chỗ – mọi sàn cùng thấy.`; }, 900);
    });
    if (simReset) simReset.addEventListener('click', reset);
    reset();
  }

  // Forms (/ and /doi-tac)
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault(); let ok = true, first = null;
      form.querySelectorAll('.field').forEach(f => {
        const inp = f.querySelector('input,select,textarea'), err = f.querySelector('.err'); if (!inp || !err) return;
        let bad = false; const v = inp.value.trim();
        if (inp.required && !v) bad = true;
        if (!bad && inp.type === 'tel' && v && v.replace(/\D/g, '').length !== 10) bad = true;
        if (!bad && inp.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) bad = true;
        f.classList.toggle('invalid', bad); err.hidden = !bad; inp.setAttribute('aria-invalid', String(bad));
        if (bad) { ok = false; first = first || inp; }
      });
      if (!ok) { first.focus(); return; }
      const prevErr = form.querySelector('.form-submit-err');
      if (prevErr) prevErr.remove();
      const btn = form.querySelector('button[type="submit"]');
      const origLabel = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'Đang gửi...'; }
      const val = sel => {
        const el = form.querySelector(`[name="${sel}"]`);
        return el ? el.value.trim() : '';
      };
      const fullName = val('name');
      const name = (fullName.split(/\s+/).pop()) || 'bạn';
      const wrap = form.closest('[data-form-wrap]');
      const isDemo = form.dataset.form === 'demo';
      const payload = {
        formType: form.dataset.form || 'demo',
        name: fullName,
        company: val('company'),
        phone: val('phone'),
        email: val('email'),
        type: val('type'),
        solution: val('solution'),
        message: val('message'),
        pageUrl: location.href
      };
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) throw new Error(data.error || 'Request failed');
        wrap.innerHTML = `<div class="success" role="status"><span class="check"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></span><h3 class="h3">Đã ghi nhận, ${name}.</h3><p class="muted">${isDemo ? 'REXON sẽ liên hệ trong 1 ngày làm việc để chốt lịch demo.' : 'REXON sẽ liên hệ trong 2 ngày làm việc.'}</p></div>`;
      } catch {
        if (btn) { btn.disabled = false; btn.textContent = origLabel; }
        const errEl = document.createElement('p');
        errEl.className = 'err form-submit-err';
        errEl.setAttribute('role', 'alert');
        errEl.textContent = 'Chưa gửi được yêu cầu lúc này. Vui lòng thử lại hoặc gọi hotline 0934 697 600.';
        form.appendChild(errEl);
      }
    });
  });
})();

