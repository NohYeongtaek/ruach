// 유입 꼬리표: 주소의 ?s=<출처>(예: th-ko = 쓰레드 한국어 계정)를 스토어 링크에 넘긴다. 없으면 site.
// App Store는 캠페인 링크(pt = 제공자 토큰, ct = 출처_쪽), Play는 referrer(utm_source = 출처, utm_campaign = 쪽).
// 결과: App Store Connect 앱 분석의 캠페인, Play Console 획득 보고서(store_performance traffic_source의 UTM 열).
(() => {
  const clean = (v) => (v || '').replace(/[^a-z0-9-]/gi, '').slice(0, 20);
  let s = clean(new URLSearchParams(location.search).get('s'));
  try { if (s) sessionStorage.setItem('s', s); else s = clean(sessionStorage.getItem('s')); } catch { /* 저장소가 막힌 브라우저 */ }
  s = s || 'site';
  const page = clean(location.pathname.split('/').filter(Boolean).join('-')) || 'home';
  const tag = (u) => (!u ? u
    : /apps\.apple\.com/.test(u) && !/[?&]pt=/.test(u) ? `${u}${u.includes('?') ? '&' : '?'}pt=129398359&ct=${s}_${page}&mt=8`
    : /play\.google\.com/.test(u) && !/referrer=/.test(u) ? `${u}&referrer=${encodeURIComponent(`utm_source=${s}&utm_medium=web&utm_campaign=${page}`)}`
    : u);
  document.querySelectorAll('a[href*="apps.apple.com"],a[href*="play.google.com"]').forEach((a) => {
    a.href = tag(a.getAttribute('href'));
    for (const k of ['ios', 'android']) if (a.dataset[k]) a.dataset[k] = tag(a.dataset[k]);
  });
})();
