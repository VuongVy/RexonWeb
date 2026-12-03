const fs = require('fs');
const path = require('path');

const SITE_URL = (process.env.SITE_URL || 'https://rexon-tech.com').replace(/\/+$/, '');
const VIEWS_DIR = path.join(__dirname, 'views');
const viewCache = new Map();

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const PAGES = {
  'trang-chu': {
    slug: 'trang-chu',
    path: '/',
    viewFile: 'trang-chu.html',
    navKey: 'trang-chu',
    title: 'REXON – Digital Twin & Sales Gallery 3D cho Bất động sản',
    description: 'Nền tảng Digital Twin 3D kết nối màn hình cảm ứng, LED Wall, sa bàn IoT và giỏ hàng thời gian thực giúp Sales Gallery bất động sản chốt căn nhanh hơn.',
    ogImage: '/media/trang-chu/TC-01_hero-bay-qua-du-an_16x9.jpg',
    ogImageWidth: 1920,
    ogImageHeight: 1080,
    ogImageAlt: 'Toàn cảnh dự án bất động sản trên nền tảng Digital Twin 3D REXON',
    breadcrumbName: 'Trang chủ',
    pageType: 'WebPage',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    sitemapPriority: '1.0',
    sitemapChangefreq: 'weekly',
    softwareApp: {
      name: 'REXON Experience Gallery',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Windows, Web, iOS, Android',
      description: 'Nền tảng Digital Twin 3D kết nối màn hình cảm ứng, LED Wall, sa bàn IoT và giỏ hàng thời gian thực cho Sales Gallery bất động sản.'
    },
    preloads: [
      {
        href: '/media/trang-chu/TC-01_hero-bay-qua-du-an_16x9.jpg',
        media: '(min-width: 641px)'
      },
      {
        href: '/media/trang-chu/TC-02_hero-mobile_9x16.jpg',
        media: '(max-width: 640px)'
      }
    ]
  },
  'giai-phap': {
    slug: 'giai-phap',
    path: '/giai-phap',
    viewFile: 'giai-phap.html',
    navKey: 'giai-phap',
    title: 'REXON Experience Gallery – Sales Gallery 3D & Sa bàn IoT',
    description: 'Giải pháp Digital Twin cho Sales Gallery vận hành đồng bộ giữa tablet sales, sa bàn IoT, LED Wall và CRM trên lõi Unreal Engine 5 thời gian thực.',
    ogImage: '/media/giai-phap/GP-01_showroom-toan-canh_16x8.jpg',
    ogImageWidth: 2400,
    ogImageHeight: 1200,
    ogImageAlt: 'Toàn cảnh Sales Gallery REXON kết nối LED Wall, sa bàn IoT và màn hình cảm ứng',
    breadcrumbName: 'Giải pháp',
    pageType: 'WebPage',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    sitemapPriority: '0.9',
    sitemapChangefreq: 'weekly',
    softwareApp: {
      name: 'REXON Experience Gallery',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Windows, iOS, Android',
      description: 'Hệ thống Sales Gallery 3D tương tác thời gian thực tích hợp sa bàn IoT, LED Wall và đồng bộ giỏ hàng CRM.'
    },
    preloads: [
      {
        href: '/media/giai-phap/GP-01_showroom-toan-canh_16x8.jpg',
        media: '(min-width: 641px)'
      },
      {
        href: '/media/giai-phap/GP-01_showroom-toan-canh_4x3.jpg',
        media: '(max-width: 640px)'
      }
    ]
  },
  'tinh-nang': {
    slug: 'tinh-nang',
    path: '/tinh-nang',
    viewFile: 'tinh-nang.html',
    navKey: 'tinh-nang',
    title: 'Tính năng REXON – Không gian 3D, Sa bàn IoT & Dữ liệu CRM',
    description: 'Khám phá 3 lớp tính năng REXON: tham quan căn hộ 3D, ánh sáng theo giờ, sa bàn IoT đồng bộ giỏ hàng thời gian thực và báo cáo heatmap khách hàng.',
    ogImage: '/media/trang-chu/TC-04_tuong-tac-cham_4x3.jpg',
    ogImageWidth: 2400,
    ogImageHeight: 1800,
    ogImageAlt: 'Tính năng tương tác 3D và sa bàn IoT trong hệ thống REXON',
    breadcrumbName: 'Tính năng',
    pageType: 'CollectionPage',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    sitemapPriority: '0.9',
    sitemapChangefreq: 'weekly',
    preloads: []
  },
  'web-360': {
    slug: 'web-360',
    path: '/web-360',
    viewFile: 'web-360.html',
    navKey: 'web-360',
    title: 'REXON Web 360 – Tham quan Dự án Bất động sản 360° Online',
    description: 'Trải nghiệm tham quan dự án bất động sản 360° trực tiếp trên trình duyệt: liên kết vùng, nhà mẫu 360, hotspot tương tác, chia sẻ nhanh qua đường link.',
    ogImage: '/media/web-360/W3-02_lien-ket-vung_4x3.jpg',
    ogImageWidth: 3360,
    ogImageHeight: 1980,
    ogImageAlt: 'Trải nghiệm REXON Web 360 với bản đồ liên kết vùng và nhà mẫu 360 trực tuyến',
    breadcrumbName: 'Web 360',
    pageType: 'WebPage',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    sitemapPriority: '0.8',
    sitemapChangefreq: 'weekly',
    softwareApp: {
      name: 'REXON Web 360',
      applicationCategory: 'WebApplication',
      operatingSystem: 'Web Browser',
      description: 'Ứng dụng tham quan dự án bất động sản 360 độ trực tiếp trên trình duyệt với hotspot tương tác, minimap và nhà mẫu 360.'
    },
    preloads: []
  },
  'doi-tac': {
    slug: 'doi-tac',
    path: '/doi-tac',
    viewFile: 'doi-tac.html',
    navKey: 'doi-tac',
    title: 'Hợp tác cùng REXON – Hệ sinh thái Công nghệ & Kinh doanh',
    description: 'Kết nối cùng REXON trong 3 nhóm đối tác: công nghệ IoT/LED, sàn phân phối BĐS và studio diễn họa 3D, xưởng sa bàn để cùng triển khai Sales Gallery.',
    ogImage: '/media/doi-tac/DT-01_lap-dat-doi-tac_4x3.jpg',
    ogImageWidth: 2400,
    ogImageHeight: 1800,
    ogImageAlt: 'Đội ngũ kỹ thuật REXON cùng đối tác lắp đặt sa bàn IoT tại Sales Gallery',
    breadcrumbName: 'Đối tác',
    pageType: 'WebPage',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
    preloads: [
      {
        href: '/media/doi-tac/DT-01_lap-dat-doi-tac_4x3.jpg'
      }
    ]
  },
  've-rexon': {
    slug: 've-rexon',
    path: '/ve-rexon',
    viewFile: 've-rexon.html',
    navKey: 've-rexon',
    title: 'Về REXON – Nền tảng Digital Twin Bất động sản Việt Nam',
    description: 'Tìm hiểu câu chuyện, tầm nhìn và đội ngũ phát triển Công ty TNHH Công nghệ Rexon – nền tảng Digital Twin “Made in Vietnam” cho bất động sản và hạ tầng.',
    ogImage: '/media/trang-chu/TC-01_hero-bay-qua-du-an_16x9.jpg',
    ogImageWidth: 1920,
    ogImageHeight: 1080,
    ogImageAlt: 'Công ty TNHH Công nghệ Rexon – Nền tảng Digital Twin cho bất động sản',
    breadcrumbName: 'Về REXON',
    pageType: 'AboutPage',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    sitemapPriority: '0.7',
    sitemapChangefreq: 'monthly',
    preloads: [
      {
        href: '/media/trang-chu/TC-01_hero-bay-qua-du-an_16x9.jpg'
      }
    ]
  },
  '404': {
    slug: '404',
    path: '/404',
    viewFile: '404.html',
    navKey: '',
    title: 'Không tìm thấy trang (404) – REXON',
    description: 'Trang bạn tìm kiếm không tồn tại trên hệ thống REXON. Vui lòng quay lại trang chủ hoặc chọn giải pháp phù hợp.',
    ogImage: '/media/trang-chu/TC-01_hero-bay-qua-du-an_16x9.jpg',
    ogImageWidth: 1920,
    ogImageHeight: 1080,
    ogImageAlt: 'REXON – Digital Twin cho Sales Gallery Bất động sản',
    breadcrumbName: 'Không tìm thấy trang',
    pageType: 'WebPage',
    robots: 'noindex, follow',
    sitemapPriority: null,
    preloads: []
  }
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getView(viewFile) {
  if (process.env.NODE_ENV === 'production' && viewCache.has(viewFile)) {
    return viewCache.get(viewFile);
  }
  const content = fs.readFileSync(path.join(VIEWS_DIR, viewFile), 'utf8');
  if (process.env.NODE_ENV === 'production') {
    viewCache.set(viewFile, content);
  }
  return content;
}

function buildJsonLd(page) {
  const canonicalUrl = `${SITE_URL}${page.path === '/' ? '' : page.path}` || SITE_URL;
  const pageUrl = page.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${page.path}`;
  const ogImageUrl = `${SITE_URL}${page.ogImage}`;

  const graph = [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Công ty TNHH Công nghệ Rexon',
      alternateName: 'REXON',
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/img/rexon-white.png`,
        width: 1208,
        height: 200
      },
      email: 'rexondigitaltwin.tech@gmail.com',
      telephone: '+84934697600',
      foundingDate: '2025-09',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'TP. Hồ Chí Minh',
        addressCountry: 'VN'
      },
      founder: [
        { '@type': 'Person', name: 'Nguyễn Kim Xuân Mi', jobTitle: 'Founder & CEO' },
        { '@type': 'Person', name: 'Vương Quốc Vỹ', jobTitle: 'Co-founder & CTO' }
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+84934697600',
        email: 'rexondigitaltwin.tech@gmail.com',
        availableLanguage: ['Vietnamese', 'English']
      },
      sameAs: [
        'https://www.facebook.com/rexontechnology',
        'https://www.tiktok.com/@rexon.technology'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: 'REXON',
      inLanguage: 'vi-VN',
      publisher: { '@id': ORG_ID }
    },
    {
      '@type': page.pageType || 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.title,
      description: page.description,
      inLanguage: 'vi-VN',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: ogImageUrl,
        width: page.ogImageWidth,
        height: page.ogImageHeight
      }
    }
  ];

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Trang chủ',
      item: `${SITE_URL}/`
    }
  ];
  if (page.path !== '/') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: page.breadcrumbName,
      item: pageUrl
    });
  }
  graph.push({
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumbItems
  });

  if (page.softwareApp) {
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${canonicalUrl}#software`,
      name: page.softwareApp.name,
      applicationCategory: page.softwareApp.applicationCategory,
      operatingSystem: page.softwareApp.operatingSystem,
      description: page.softwareApp.description,
      url: pageUrl,
      inLanguage: 'vi-VN',
      publisher: { '@id': ORG_ID }
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function renderHeader(navKey) {
  const isSolutions = navKey === 'giai-phap' || navKey === 'web-360';
  const cur = (k) => (navKey === k ? ' aria-current="page"' : '');
  const curSolutions = isSolutions ? ' aria-current="page"' : '';

  return `  <a class="skip-link" href="#main">Bỏ qua đến nội dung chính</a>

  <header class="site-header">
    <div class="wrap nav">
      <a class="logo" href="/" aria-label="REXON – Trang chủ"${cur('trang-chu')}><img src="/img/rexon-white.png" alt="REXON" width="1208" height="200" decoding="async"></a>
      <ul class="nav-links">
        <li>
          <button type="button" id="dd-btn" aria-expanded="false" aria-controls="dd-menu"
            data-nav="giai-phap web-360"${curSolutions}>Giải pháp
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6"></path>
            </svg></button>
          <div class="dropdown" id="dd-menu" hidden="">
            <a class="dd-item" href="/giai-phap"${cur('giai-phap')}><span class="dd-mark">3D</span><span><span class="dd-t">REXON
                  Experience Gallery <span class="tag tag-accent">Chủ lực</span></span><span class="dd-d">Sales Gallery
                  3D động tương tác cho dự án.</span></span></a>
            <a class="dd-item" href="/giai-phap#dong-bo"><span class="dd-mark">IoT</span><span><span class="dd-t">IoT
                  Interactive</span><span class="dd-d">Kết nối sa bàn, đèn, thiết bị với 3D.</span></span></a>
            <a class="dd-item" href="/web-360"${cur('web-360')}><span class="dd-mark">360</span><span><span class="dd-t">Web
                  360</span><span class="dd-d">Bổ trợ: tham quan dự án 360° trên trình duyệt.</span></span></a>
            <div class="dd-sep"></div>
            <a class="dd-item" href="/#dinh-huong"><span class="dd-mark">SC</span><span><span class="dd-t">Smart Building
                  · Campus · City <span class="tag">Định hướng</span></span><span class="dd-d">Cùng lõi Digital Twin cho
                  hạ tầng thông minh.</span></span></a>
          </div>
        </li>
        <li><a href="/tinh-nang" data-nav="tinh-nang"${cur('tinh-nang')}>Tính năng</a></li>
        <li><a href="/doi-tac" data-nav="doi-tac"${cur('doi-tac')}>Đối tác</a></li>
        <li><a href="/ve-rexon" data-nav="ve-rexon"${cur('ve-rexon')}>Về REXON</a></li>
      </ul>
      <a class="btn btn-primary btn-sm nav-cta" href="/#demo">Đặt lịch demo</a>
      <button class="burger" type="button" id="burger" aria-label="Mở menu" aria-expanded="false"
        aria-controls="drawer">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16"></path>
        </svg>
      </button>
    </div>
  </header>

  <div class="drawer" id="drawer" hidden="" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="wrap drawer-top">
      <a class="logo" href="/"><img src="/img/rexon-white.png" alt="REXON" width="1208" height="200" decoding="async"></a>
      <button class="burger" type="button" id="drawer-close" aria-label="Đóng menu" style="display:inline-flex">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18"></path>
        </svg>
      </button>
    </div>
    <nav class="wrap" aria-label="Menu chính" id="acc"></nav>
    <div class="wrap drawer-foot">
      <a class="btn btn-primary" href="/#demo">Đặt lịch demo</a>
    </div>
  </div>`;
}

function renderFooter() {
  return `  <footer class="site-footer">
    <div class="wrap">
      <div class="foot">
        <div style="display:flex;flex-direction:column;gap:12px"><img src="/img/rexon-white.png" alt="REXON"
            width="1208" height="200" loading="lazy" decoding="async"
            style="height:20px;width:auto;align-self:flex-start"><span class="muted" style="font-size:15px">Nhìn thấy
            trước khi xây – Bán hàng bằng dữ liệu.</span>
          <div class="foot-social" aria-label="Kênh chính thức">
            <a href="https://www.facebook.com/rexontechnology" target="_blank" rel="noopener noreferrer" aria-label="Facebook Fanpage Rexon Technology">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.91v2.19H7.9v2.96h2.56V21h3.04Z"/></svg>
              <span>Facebook</span>
            </a>
            <a href="https://www.tiktok.com/@rexon.technology" target="_blank" rel="noopener noreferrer" aria-label="TikTok Rexon Technology">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2 6.34 6.34 0 0 0 9.49 21.54a6.34 6.34 0 0 0 6.34-6.34V8.81a8.18 8.18 0 0 0 4.76 1.52V6.88a4.85 4.85 0 0 1-1-.19Z"/></svg>
              <span>TikTok</span>
            </a>
          </div>
        </div>
        <div class="foot-cols">
          <div><span class="foot-label">GIẢI PHÁP</span><a href="/giai-phap">Experience Gallery</a><a
              href="/giai-phap#dong-bo">IoT Interactive</a><a href="/web-360">Web 360</a></div>
          <div><span class="foot-label">CÔNG TY</span><a href="/tinh-nang">Tính năng</a><a href="/doi-tac">Đối tác</a><a
              href="/ve-rexon">Về REXON</a></div>
          <div><span class="foot-label">LIÊN HỆ</span><a class="contact-link"
              href="mailto:rexondigitaltwin.tech@gmail.com">rexondigitaltwin.tech@gmail.com</a><a class="contact-link"
              href="tel:+84934697600">0934 697 600</a><span style="color:var(--soft)">TP. Hồ Chí Minh</span></div>
        </div>
      </div>
      <p class="copy">© 2026 Công ty TNHH Công nghệ Rexon</p>
    </div>
  </footer>`;
}

function renderPage(slug) {
  const page = PAGES[slug] || PAGES['404'];
  const is404 = page.slug === '404';
  const pageUrl = page.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${page.path}`;
  const ogImageUrl = `${SITE_URL}${page.ogImage}`;
  const bodyHtml = getView(page.viewFile);

  const preloadLinks = (page.preloads || []).map(p => {
    const mediaAttr = p.media ? ` media="${escapeHtml(p.media)}"` : '';
    return `  <link rel="preload" as="image" href="${escapeHtml(p.href)}"${mediaAttr} fetchpriority="high">`;
  }).join('\n');

  const canonicalAndAlternates = is404
    ? ''
    : `  <link rel="canonical" href="${escapeHtml(pageUrl)}">
  <link rel="alternate" hreflang="vi" href="${escapeHtml(pageUrl)}">
  <link rel="alternate" hreflang="x-default" href="${escapeHtml(pageUrl)}">`;

  const jsonLdScript = is404
    ? ''
    : `  <script type="application/ld+json">${buildJsonLd(page)}</script>`;

  return `<!doctype html>
<html lang="vi">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.description)}">
  <meta name="robots" content="${escapeHtml(page.robots)}">
  <meta name="author" content="Công ty TNHH Công nghệ Rexon">
  <meta name="theme-color" content="#0A0E14">
${canonicalAndAlternates}
  <meta property="og:locale" content="vi_VN">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="REXON">
  <meta property="og:title" content="${escapeHtml(page.title)}">
  <meta property="og:description" content="${escapeHtml(page.description)}">
  <meta property="og:url" content="${escapeHtml(pageUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImageUrl)}">
  <meta property="og:image:width" content="${page.ogImageWidth}">
  <meta property="og:image:height" content="${page.ogImageHeight}">
  <meta property="og:image:alt" content="${escapeHtml(page.ogImageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(page.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.description)}">
  <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}">
  <meta name="twitter:image:alt" content="${escapeHtml(page.ogImageAlt)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="apple-touch-icon" href="/img/rexon-white.png">
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap">
${preloadLinks ? preloadLinks + '\n' : ''}  <link rel="stylesheet" href="/assets/style.css">
${jsonLdScript}
</head>

<body>
${renderHeader(page.navKey)}

  <main id="main">
    <div class="page">
${bodyHtml.trimEnd()}
    </div>
  </main>

${renderFooter()}

  <script src="/assets/app.js" defer></script>
</body>

</html>
`;
}

function renderRobotsTxt() {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /login',
    'Disallow: /expenses',
    'Disallow: /api/',
    'Disallow: /uploads/',
    'Disallow: /anatomy.html',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    ''
  ].join('\n');
}

function renderSitemapXml() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const indexablePages = Object.values(PAGES).filter(p => p.sitemapPriority !== null);
  const urls = indexablePages.map(p => {
    const loc = p.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${p.path}`;
    return [
      '  <url>',
      `    <loc>${escapeHtml(loc)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${p.sitemapChangefreq}</changefreq>`,
      `    <priority>${p.sitemapPriority}</priority>`,
      '  </url>'
    ].join('\n');
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

module.exports = {
  SITE_URL,
  PAGES,
  buildJsonLd,
  renderPage,
  renderRobotsTxt,
  renderSitemapXml
};

