/* 계절 장식: 모든 화면이 같이 써요 (허브·재고·픽업·마감보고·배합수·커핑 노트).
   1. 눈: 12~2월엔 기본으로 내려요. 한 화면에서 끄면 그 폰에서는 모든 화면이 같이 꺼져요.
   2. 눈 켜기·끄기: <button data-snow></button> 자리에 붉은 양 얼굴 스위치를 그려요.
   3. 신년맞이 붉은 양 세 마리: SEASON.sheep()을 판 안에 넣으면 오른쪽 위에 턱을 걸치고 있어요. LAST가 지나면 저절로 사라져요. */
(function () {
  'use strict';
  var LAST = '2027-02-09';          // 양 세 마리가 나오는 마지막 날 (허브 양 인트로와 같은 날)
  var SNOW_MONTHS = [12, 1, 2];     // 눈이 기본으로 켜지는 달
  var KEY = 'nd_winter', root = document.documentElement;

  var TRIO = '<svg viewBox="-43 -64 236 78" width="160" height="52.9"><defs><clipPath id="nyc"><path d="M-60 -80H60V0H-60z"/></clipPath></defs><ellipse cx="0" cy="9.5" rx="17" ry="3.5" fill="#201C1A" opacity=".1"/><ellipse cx="75" cy="9.5" rx="17" ry="3.5" fill="#201C1A" opacity=".1"/><ellipse cx="150" cy="9.5" rx="17" ry="3.5" fill="#201C1A" opacity=".1"/><g transform="translate(0 0)"><g class="nh h1"><g clip-path="url(#nyc)"><path d="M31.1 -9.1A7.7 7.7 0 0 1 24.0 1.5A8.6 8.6 0 0 1 11.4 8.4A9.2 9.2 0 0 1 -3.8 9.8A9.0 9.0 0 0 1 -18.1 5.6A8.1 8.1 0 0 1 -28.3 -3.3A7.3 7.3 0 0 1 -32.0 -15.0A7.3 7.3 0 0 1 -28.4 -26.6A8.1 8.1 0 0 1 -18.2 -35.6A9.0 9.0 0 0 1 -3.9 -39.8A9.2 9.2 0 0 1 11.3 -38.4A8.6 8.6 0 0 1 23.9 -31.6A7.7 7.7 0 0 1 31.1 -21.0A7.2 7.2 0 0 1 31.1 -9.1z" fill="#CF4A38" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></g><path transform="scale(-1 1)" d="M25 -12Q34 -16 40 -6Q41 2 35 3Q28 2 24 -5z" fill="#FBE6D3" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path transform="scale(1 1)" d="M25 -12Q34 -16 40 -6Q41 2 35 3Q28 2 24 -5z" fill="#FBE6D3" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-21 -8Q-21 -25 0 -25T21 -8Q23 9 0 10T-21 -8z" fill="#FBE6D3" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M17.6 -24.5A5.4 5.4 0 0 1 9.9 -19.7A8.1 8.1 0 0 1 -3.6 -18.6A7.1 7.1 0 0 1 -15.0 -21.9A3.7 3.7 0 0 1 -17.6 -27.5A5.4 5.4 0 0 1 -9.9 -32.3A8.1 8.1 0 0 1 3.6 -33.4A7.1 7.1 0 0 1 15.0 -30.1A3.7 3.7 0 0 1 17.6 -24.5z" fill="#DE6A55" stroke="#3A2320" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path transform="scale(-1 1)" d="M22 -24a5 5 0 1 1-1 7.5a2.6 2.6 0 1 1 3.6-1.5" fill="none" stroke="#E3B04F" stroke-width="3.2" stroke-linecap="round"/><path transform="scale(1 1)" d="M22 -24a5 5 0 1 1-1 7.5a2.6 2.6 0 1 1 3.6-1.5" fill="none" stroke="#E3B04F" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="-14" cy="1" rx="3.4" ry="2.2" fill="#EE7F6A" opacity="0.8"/><ellipse cx="14" cy="1" rx="3.4" ry="2.2" fill="#EE7F6A" opacity="0.8"/><path d="M-13 -7q4-5.5 8 0M5 -7q4-5.5 8 0" fill="none" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-6 -1.500H6Q5.5 6.5 0 6.500T-6 -1.500z" fill="#7A241B" stroke="#3A2320" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M-3 4.600Q0 2 3 4.600Q1.6 5.8 0 5.800T-3 4.600z" fill="#F08C7A"/><g transform="translate(0 -33) rotate(-7)"><path d="M12 -8q9-2 8 4t-9 4" fill="none" stroke="#3A2320" stroke-width="5.6"/><path d="M12 -8q9-2 8 4t-9 4" fill="none" stroke="#FFF8EC" stroke-width="2"/><path d="M-6 -19H6L15 0Q0 5-15 0z" fill="#FFF8EC" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-3 -14L-7 -2M0 -14V-1M3 -14L7 -2" stroke="#E3CDB4" stroke-width="1.6" stroke-linecap="round"/><path d="M-9 -20.500H9" stroke="#3A2320" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/></g></g></g><g transform="translate(150 0)"><g class="nh h3"><g clip-path="url(#nyc)"><path d="M31.1 -9.1A7.7 7.7 0 0 1 24.0 1.5A8.6 8.6 0 0 1 11.4 8.4A9.2 9.2 0 0 1 -3.8 9.8A9.0 9.0 0 0 1 -18.1 5.6A8.1 8.1 0 0 1 -28.3 -3.3A7.3 7.3 0 0 1 -32.0 -15.0A7.3 7.3 0 0 1 -28.4 -26.6A8.1 8.1 0 0 1 -18.2 -35.6A9.0 9.0 0 0 1 -3.9 -39.8A9.2 9.2 0 0 1 11.3 -38.4A8.6 8.6 0 0 1 23.9 -31.6A7.7 7.7 0 0 1 31.1 -21.0A7.2 7.2 0 0 1 31.1 -9.1z" fill="#DE6550" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></g><path transform="scale(-1 1)" d="M25 -12Q34 -16 40 -6Q41 2 35 3Q28 2 24 -5z" fill="#FBE6D3" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path transform="scale(1 1)" d="M25 -12Q34 -16 40 -6Q41 2 35 3Q28 2 24 -5z" fill="#FBE6D3" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-21 -8Q-21 -25 0 -25T21 -8Q23 9 0 10T-21 -8z" fill="#FBE6D3" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M17.6 -24.5A5.4 5.4 0 0 1 9.9 -19.7A8.1 8.1 0 0 1 -3.6 -18.6A7.1 7.1 0 0 1 -15.0 -21.9A3.7 3.7 0 0 1 -17.6 -27.5A5.4 5.4 0 0 1 -9.9 -32.3A8.1 8.1 0 0 1 3.6 -33.4A7.1 7.1 0 0 1 15.0 -30.1A3.7 3.7 0 0 1 17.6 -24.5z" fill="#EB8570" stroke="#3A2320" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path transform="scale(-1 1)" d="M22 -24a5 5 0 1 1-1 7.5a2.6 2.6 0 1 1 3.6-1.5" fill="none" stroke="#E3B04F" stroke-width="3.2" stroke-linecap="round"/><path transform="scale(1 1)" d="M22 -24a5 5 0 1 1-1 7.5a2.6 2.6 0 1 1 3.6-1.5" fill="none" stroke="#E3B04F" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="-14" cy="1" rx="4.6" ry="3" fill="#EE7F6A" opacity="1"/><ellipse cx="14" cy="1" rx="4.6" ry="3" fill="#EE7F6A" opacity="1"/><circle cx="-8.5" cy="-7" r="4.8" fill="#fff" stroke="#3A2320" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="8.5" cy="-7" r="4.8" fill="#fff" stroke="#3A2320" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-8" cy="-7.5" r="2" fill="#3A2320"/><circle cx="8" cy="-7.5" r="2" fill="#3A2320"/><ellipse cx="0" cy="3" rx="2.2" ry="2.6" fill="#7A241B" stroke="#3A2320" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(0 -40)"><g class="nb"><g transform="rotate(-18)"><ellipse rx="10" ry="7" fill="#6B3E26" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-8 1.500C-4 -3.5 3 4 8 -1.5" fill="none" stroke="#F3E0C4" stroke-width="1.8" stroke-linecap="round"/></g></g></g><path d="M-17 -43l-4-4M17 -43l4-4" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g></g><g transform="translate(75 0)"><g class="nh h2"><g clip-path="url(#nyc)"><path d="M31.1 -9.1A7.7 7.7 0 0 1 24.0 1.5A8.6 8.6 0 0 1 11.4 8.4A9.2 9.2 0 0 1 -3.8 9.8A9.0 9.0 0 0 1 -18.1 5.6A8.1 8.1 0 0 1 -28.3 -3.3A7.3 7.3 0 0 1 -32.0 -15.0A7.3 7.3 0 0 1 -28.4 -26.6A8.1 8.1 0 0 1 -18.2 -35.6A9.0 9.0 0 0 1 -3.9 -39.8A9.2 9.2 0 0 1 11.3 -38.4A8.6 8.6 0 0 1 23.9 -31.6A7.7 7.7 0 0 1 31.1 -21.0A7.2 7.2 0 0 1 31.1 -9.1z" fill="#B93C2C" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></g><path transform="scale(-1 1)" d="M25 -12Q34 -16 40 -6Q41 2 35 3Q28 2 24 -5z" fill="#FBE6D3" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path transform="scale(1 1)" d="M25 -12Q34 -16 40 -6Q41 2 35 3Q28 2 24 -5z" fill="#FBE6D3" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-21 -8Q-21 -25 0 -25T21 -8Q23 9 0 10T-21 -8z" fill="#FBE6D3" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M17.6 -24.5A5.4 5.4 0 0 1 9.9 -19.7A8.1 8.1 0 0 1 -3.6 -18.6A7.1 7.1 0 0 1 -15.0 -21.9A3.7 3.7 0 0 1 -17.6 -27.5A5.4 5.4 0 0 1 -9.9 -32.3A8.1 8.1 0 0 1 3.6 -33.4A7.1 7.1 0 0 1 15.0 -30.1A3.7 3.7 0 0 1 17.6 -24.5z" fill="#CF5743" stroke="#3A2320" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path transform="scale(-1 1)" d="M22 -24a5 5 0 1 1-1 7.5a2.6 2.6 0 1 1 3.6-1.5" fill="none" stroke="#E3B04F" stroke-width="3.2" stroke-linecap="round"/><path transform="scale(1 1)" d="M22 -24a5 5 0 1 1-1 7.5a2.6 2.6 0 1 1 3.6-1.5" fill="none" stroke="#E3B04F" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="-14" cy="1" rx="3" ry="2" fill="#EE7F6A" opacity="0.6"/><ellipse cx="14" cy="1" rx="3" ry="2" fill="#EE7F6A" opacity="0.6"/><path d="M-19 -11.500Q0 -9 19 -11.5" fill="none" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-16.5 -11Q-9 -10-2.5 -10.300Q-2 -1.5-9 -1.500T-16.5 -11z" fill="#3A2320" stroke="#3A2320" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M16.5 -11Q9 -10 2.5 -10.300Q2 -1.5 9 -1.500T16.5 -11z" fill="#3A2320" stroke="#3A2320" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-13.5 -8.500l3 4.500M5 -8.300l3 4.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".85"/><path d="M-3.5 3Q2 6 6 1.5" fill="none" stroke="#3A2320" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(1 -32) rotate(5)"><path d="M-9.5 -22H9.500L7.5 1.500Q0 3.5-7.5 1.500z" fill="#FFF8EC" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-9 -15H9L8 -5H-8z" fill="#893224"/><ellipse cx="0" cy="-10" rx="3" ry="2.2" fill="#F3E0C4"/><path d="M-11.5 -22.500H11.500L10 -27H-10z" fill="#FFF8EC" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g></g></g></svg>';
  var FACE = '<svg viewBox="-26 -27 52 48"><path class="kw" d="M19.3 1.6A6.3 6.3 0 0 1 13.5 10.3A6.6 6.6 0 0 1 3.4 14.7A6.8 6.8 0 0 1 -7.8 13.6A6.5 6.5 0 0 1 -16.5 7.1A6.2 6.2 0 0 1 -20.0 -2.5A6.1 6.1 0 0 1 -17.1 -12.3A6.5 6.5 0 0 1 -8.8 -19.2A6.7 6.7 0 0 1 2.3 -20.9A6.7 6.7 0 0 1 12.7 -16.9A6.3 6.3 0 0 1 19.0 -8.5A6.1 6.1 0 0 1 19.3 1.6z" fill="#CF4A38" stroke="#3A2320" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path transform="scale(-1 1)" d="M13 -6Q20 -11 24 -3Q24 3 13 1z" fill="#FBE6D3" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path transform="scale(1 1)" d="M13 -6Q20 -11 24 -3Q24 3 13 1z" fill="#FBE6D3" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><ellipse cy="1" rx="14.5" ry="12.5" fill="#FBE6D3"/><path class="kl" d="M9.8 -10.1A3.7 3.7 0 0 1 4.6 -7.0A5.2 5.2 0 0 1 -4.1 -6.9A3.8 3.8 0 0 1 -9.7 -9.9A2.5 2.5 0 0 1 -8.0 -13.7A4.8 4.8 0 0 1 -0.2 -15.5A4.8 4.8 0 0 1 7.7 -13.9A2.6 2.6 0 0 1 9.8 -10.1z" fill="#DE6A55"/><g class="kon"><path d="M-9 0q3-4.5 6 0M3 0q3-4.5 6 0M-3.5 5q3.5 4 7 0" fill="none" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></g><g class="koff"><path d="M-9 0q3 3 6 0M3 0q3 3 6 0M-2 6.500h4" fill="none" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></g><ellipse cx="-10" cy="5" rx="2.6" ry="1.8" fill="#EE7F6A" opacity=".8"/><ellipse cx="10" cy="5" rx="2.6" ry="1.8" fill="#EE7F6A" opacity=".8"/></svg>';

  var d = new Date(), ymd = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  var newYear = ymd <= LAST, made = 0;

  var st = document.createElement('style');
  st.textContent =
    // 눈은 판 뒤, 바탕 앞. html 바탕을 비우면 body 색이 화면 전체에 깔리고 그 위로 눈이 내려요
    '.winter{background:none!important}' +
    '#snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1;display:none}.winter #snow{display:block}' +
    // 양 얼굴 스위치
    '[data-snow]{position:relative;flex:none;width:50px;height:44px;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '[data-snow] .tr{position:absolute;left:1px;right:1px;top:9px;height:26px;border-radius:13px;background:#D9D5D0;transition:background-color .25s}' +
    '[data-snow][aria-checked=true] .tr{background:#8FB0DC}' +
    '[data-snow] .tr::before{content:"";position:absolute;left:8px;top:7px;width:4px;height:4px;border-radius:50%;background:#fff;box-shadow:7px 7px 0 -.5px #fff,-1px 9px 0 -1px #fff,9px -1px 0 -1px #fff;opacity:0;transition:opacity .25s}' +
    '[data-snow][aria-checked=true] .tr::before{opacity:1}' +
    '[data-snow] .kn{position:absolute;left:-1px;top:6px;width:33px;height:31px;transition:transform .35s cubic-bezier(.34,1.56,.64,1)}' +
    '[data-snow][aria-checked=true] .kn{transform:translateX(19px)}' +
    '[data-snow] svg{display:block;width:100%;height:100%}' +
    '[data-snow] .kon{display:none}[data-snow][aria-checked=true] .kon{display:inline}[data-snow][aria-checked=true] .koff{display:none}' +
    '[data-snow][aria-checked=false] .kw{fill:#B7A9A1}[data-snow][aria-checked=false] .kl{fill:#CABEB7}' +
    // 양 세 마리: 얼굴 아래 10px쯤이 판 위로 걸쳐요
    (newYear ? ':root{--ny-top:52px}' : '') +
    '.ny-sheep{position:absolute;right:16px;top:-43.4px;pointer-events:none;z-index:3}.ny-sheep svg{display:block;overflow:visible}' +
    '.ny-sheep .nh{transform-origin:0 8px;animation:ny-tilt 4.2s ease-in-out infinite}.ny-sheep .h2{animation-delay:-1.4s}.ny-sheep .h3{animation-delay:-2.8s}' +
    '.ny-sheep .nb{animation:ny-hop 2.8s ease-in-out infinite}' +
    '@keyframes ny-tilt{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}' +
    '@keyframes ny-hop{0%,70%,100%{transform:none}80%{transform:translateY(-6px)}90%{transform:none}95%{transform:translateY(-2px)}}' +
    '@media (prefers-reduced-motion:reduce){.ny-sheep g{animation:none!important}[data-snow] *{transition:none!important}}';
  document.head.append(st);

  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function isOn() {
    var v = read(KEY); if (v === null) v = read('ndhub_winter');   // 예전에 허브에서 따로 꺼둔 값
    return v === null ? SNOW_MONTHS.indexOf(d.getMonth() + 1) >= 0 : v === '1';
  }

  var cv = document.createElement('canvas'), run = 0;
  cv.id = 'snow'; cv.setAttribute('aria-hidden', 'true');

  function snow(my) {
    var ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var W = 0, H = 0, flakes = [], t = 0, last = 0;
    function size() { W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; if (flakes.length) draw(); }
    size(); window.addEventListener('resize', size);
    for (var i = 0, n = W > 700 ? 70 : 50; i < n; i++) {
      var z = Math.random();
      flakes.push({ x: Math.random(), y: Math.random(), z: z, r: 1.3 + z * 3.2, v: 0.25 + z * 0.75, p: Math.random() * 6.283 });
    }
    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      flakes.forEach(function (f) {
        ctx.globalAlpha = 0.55 + f.z * 0.4;
        ctx.beginPath(); ctx.arc(f.x * W, f.y * H, f.r, 0, 6.283);
        ctx.fillStyle = '#fff'; ctx.fill();
        ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(110,140,185,0.55)'; ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }
    function step(now) {
      if (my !== run) { window.removeEventListener('resize', size); return; }
      if (document.visibilityState === 'visible' && now - last > 30) {
        var dt = last ? Math.min(3, (now - last) / 16.7) : 1;
        last = now; t += 0.016 * dt;
        flakes.forEach(function (f) {
          f.y += f.v / H * 1.6 * dt;
          f.x += Math.sin(t * 0.9 + f.p) * 0.0006 * (0.5 + f.z) * dt;
          if (f.y > 1.03) { f.y = -0.03; f.x = Math.random(); }
        });
        draw();
      }
      requestAnimationFrame(step);
    }
    if (still) draw(); else requestAnimationFrame(step);
  }

  function apply() {
    var on = isOn();
    root.classList.toggle('winter', on);
    document.querySelectorAll('[data-snow]').forEach(function (b) { b.setAttribute('aria-checked', on); });
    run++;
    if (on) snow(run);
  }
  function start() {
    document.body.prepend(cv);
    document.querySelectorAll('[data-snow]').forEach(function (b) {
      b.type = 'button'; b.setAttribute('role', 'switch'); b.setAttribute('aria-label', '눈 내리기');
      b.innerHTML = '<span class="tr"></span><span class="kn">' + FACE + '</span>';
      b.addEventListener('click', function () { try { localStorage.setItem(KEY, isOn() ? '0' : '1'); } catch (e) {} apply(); });
    });
    apply();
  }
  window.addEventListener('pageshow', function (e) { if (e.persisted) apply(); });   // 뒤로 가기로 돌아왔을 때도 맞춰요

  window.SEASON = {
    newYear: newYear,
    sheep: function () {
      var el = document.createElement('i');   // 판 안의 div·span 꾸밈과 섞이지 않게
      el.className = 'ny-sheep'; el.setAttribute('aria-hidden', 'true');
      el.innerHTML = TRIO.replace(/nyc/g, 'nyc' + (++made));   // 자르기 틀 이름이 겹치지 않게
      return el;
    }
  };
  start();   // 이 파일은 <body> 끝쪽, 화면 스크립트 바로 앞에서 불러요
})();
