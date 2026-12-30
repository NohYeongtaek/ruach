// node docs/tag.test.mjs — tag.js가 스토어 링크에 꼬리표를 붙이는지(가짜 DOM)
import { readFileSync } from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert';
const run = (search, pathname, links) => {
  const els = links.map((l) => ({ dataset: { ...l.data }, _h: l.href, getAttribute() { return this._h; }, set href(v) { this._h = v; }, get href() { return this._h; } }));
  const store = {};
  vm.runInNewContext(readFileSync(new URL('../tag.js', import.meta.url), 'utf8'), { URLSearchParams, encodeURIComponent,
    location: { search, pathname }, sessionStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } }, document: { querySelectorAll: () => els } });
  return els;
};
const A = 'https://apps.apple.com/kr/app/id1', P = 'https://play.google.com/store/apps/details?id=a.b';
let [a, p] = run('?s=th-ko', '/ruach-popupbook/', [{ href: A, data: { ios: A, android: P } }, { href: P }]);
assert.equal(a.href, `${A}?pt=129398359&ct=th-ko_ruach-popupbook&mt=8`);
assert.equal(a.dataset.android, `${P}&referrer=utm_source%3Dth-ko%26utm_medium%3Dweb%26utm_campaign%3Druach-popupbook`);
assert.equal(p.href, a.dataset.android);
[a] = run('', '/', [{ href: A }]); assert.equal(a.href, `${A}?pt=129398359&ct=site_home&mt=8`);                 // 출처 없으면 site, 홈은 home
[a] = run('?s=<x>"&y', '/', [{ href: `${A}?pt=9&ct=z` }]); assert.equal(a.href, `${A}?pt=9&ct=z`);              // 이미 붙은 것은 그대로
[a] = run('?s=a%22%3Cb', '/', [{ href: A }]); assert.ok(!/["<]/.test(a.href));                                   // 이상한 글자는 지운다
console.log('tag.js 통과');
