/* 계절 장식: 모든 화면이 같이 써요 (허브·재고·픽업·마감보고·배합수·커핑 노트).
   1. 눈: 12~2월엔 기본으로 내려요. 한 화면에서 끄면 그 폰에서는 모든 화면이 같이 꺼져요.
   2. 눈 켜기·끄기: <button data-snow></button> 자리에 붉은 양 얼굴 스위치를 그려요.
   3. 캐릭터: 화면마다 정해둔 물건을 쓴 동물이 첫 판 오른쪽 위에 턱을 걸치고 있어요. 판에 data-sheep="화면이름"을 적거나
      SEASON.sheep('화면이름')을 판 안에 넣어요. 자리가 모자란 판에는 class="ny-room". LAST가 지나면 저절로 사라져요. */
(function () {
  'use strict';
  var LAST = '2027-02-09';          // 붉은 양이 나오는 마지막 날 (허브 양 인트로와 같은 날)
  var SNOW_MONTHS = [12, 1, 2];     // 눈이 기본으로 켜지는 달
  var KEY = 'nd_winter', root = document.documentElement;

  /* ───────── 화면마다 정해둔 캐릭터 ─────────
     물건과 표정은 화면의 것이라 그대로 두고, 시즌이 바뀌면 아래 BODY(동물)만 새로 그리면 돼요. */
  var SCREEN = {
    hub: ['dripper'],                 // 허브
    stock: ['box', 'cup', 'bean'],    // 재고 관리
    cupping: ['bowl', 'spoon', 'bean'],   // 커핑 노트
    pickup: ['bag'],                  // 매장 픽업
    closing: ['nightcap'],            // 마감보고
    water: ['drop']                   // 배합수
  };
  // 캐릭터: [표정, 머리에 얹은 물건]. 좌표는 얼굴 가운데가 0, 판의 윗선이 y=0
  var CHAR = {
    dripper: ['laugh', '<g transform="translate(0 -33) rotate(-7)"><path d="M12 -8q9-2 8 4t-9 4" fill="none" stroke="#3A2320" stroke-width="5.6"/><path d="M12 -8q9-2 8 4t-9 4" fill="none" stroke="#FFF8EC" stroke-width="2"/><path d="M-6 -19H6L15 0Q0 5-15 0z" fill="#FFF8EC" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-3 -14L-7 -2M0 -14V-1M3 -14L7 -2" stroke="#E3CDB4" stroke-width="1.6" stroke-linecap="round"/><path d="M-9 -20.500H9" stroke="#3A2320" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/></g>'],   // 드리퍼 모자, 활짝 웃음
    cup: ['cool', '<g transform="translate(1 -32) rotate(5)"><path d="M-9.5 -22H9.500L7.5 1.500Q0 3.5-7.5 1.500z" fill="#FFF8EC" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-9 -15H9L8 -5H-8z" fill="#893224"/><ellipse cx="0" cy="-10" rx="3" ry="2.2" fill="#F3E0C4"/><path d="M-11.5 -22.500H11.500L10 -27H-10z" fill="#FFF8EC" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g>'],   // 테이크아웃 컵, 선글라스
    bean: ['gasp', '<g transform="translate(0 -40)"><g class="nb"><g transform="rotate(-18)"><ellipse rx="10" ry="7" fill="#6B3E26" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-8 1.500C-4 -3.5 3 4 8 -1.5" fill="none" stroke="#F3E0C4" stroke-width="1.8" stroke-linecap="round"/></g></g></g><path d="M-17 -43l-4-4M17 -43l4-4" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>'],   // 톡 떨어진 원두, 깜짝
    box: ['focus', '<g transform="translate(0 -32) rotate(-4)"><path d="M-17 -22H17V1H-17z" fill="#D9A566" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-17 -22H17V-14H-17z" fill="#C48E4E" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-4 -22H4V-9H-4z" fill="#F3E0C4"/><g transform="translate(9 -6) rotate(-20)"><ellipse rx="4.5" ry="3.2" fill="#6B3E26"/><path d="M-3.5 .6C-1.5 -1.5 1.5 1.6 3.5 -.6" stroke="#F3E0C4" stroke-width="1" fill="none"/></g></g>'],   // 택배 박스, 집중
    bowl: ['sniff', '<g transform="translate(0 -32) rotate(5)"><path d="M-18 -15H18Q16 2 6 2H-6Q-16 2-18 -15z" fill="#FFF8EC" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-16 -8Q0 -5 16 -8" stroke="#893224" stroke-width="2.6" fill="none"/><ellipse cx="0" cy="-15" rx="18" ry="4" fill="#6B3E26" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-9 -15.500q4 -1.5 8 0" stroke="#B98A63" stroke-width="1.6" fill="none" stroke-linecap="round"/><path class="st" d="M-6 -22q-3 -3 0 -6t0 -5M5 -22q-3 -3 0 -6t0 -5" fill="none" stroke="#B8AEA6" stroke-width="2.2" stroke-linecap="round"/></g>'],   // 커핑볼, 향 맡는 중
    spoon: ['slurp', ''],   // 커핑스푼, 후룩
    bag: ['wink', '<g transform="translate(0 -31) rotate(5)"><path d="M-6 -22q0-8 6-8t6 8" fill="none" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-13.5 -22H13.500L15 1Q0 3.5-15 1z" fill="#E3BC86" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M7 -22H13.500L15 1.200L8 2z" fill="#CFA268"/><path d="M-13.5 -22H13.500L15 1Q0 3.5-15 1z" fill="none" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-3" cy="-10" r="5" fill="#893224"/><path d="M-5.2 -10l1.7 1.900l3 -3.5" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></g>'],   // 픽업 봉투, 윙크
    nightcap: ['sleepy', '<path d="M-20 -28Q-14 -52 8 -52Q28 -51 31 -34Q22 -42 17 -38Q21 -34 20 -28Q0 -36-20 -28z" fill="#2F4470" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-21 -27Q0 -36 21 -27" fill="none" stroke="#3A2320" stroke-width="9" stroke-linecap="round"/><path d="M-21 -27Q0 -36 21 -27" fill="none" stroke="#FFF8EC" stroke-width="4.8" stroke-linecap="round"/><circle cx="31" cy="-31" r="4.5" fill="#FFF8EC" stroke="#3A2320" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M3 -48a5.5 5.5 0 1 0 5 8a4.8 4.8 0 0 1-5-8z" fill="#F2C14E"/><path class="st" d="M-31 -44h6l-6 7h6M-23 -57h4.500l-4.5 5.500h4.5" fill="none" stroke="#8C97B3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'],   // 잠옷 모자, 하품
    drop: ['brr', '<g transform="translate(0 -34)"><g class="nb"><path d="M0 -27Q14 -11 11 -3.500Q8 4 0 4T-11 -3.500Q-14 -11 0 -27z" fill="#7FB2E5" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-5.5 -7Q-6 -1.5-1.5 -.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g></g><path d="M-23 -47q4 5 2.5 7.500t-5 0T-23 -47zM23 -44q4 5 2.5 7.500t-5 0T23 -44z" fill="#A9CDF0" stroke="#3A2320" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>'],   // 물방울, 말똥
  };
  var MOOD = {
    laugh: '<path d="M-13 -7q4-5.5 8 0M5 -7q4-5.5 8 0" fill="none" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-6 -1.500H6Q5.5 6.5 0 6.500T-6 -1.500z" fill="#7A241B" stroke="#3A2320" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M-3 4.600Q0 2 3 4.600Q1.6 5.8 0 5.800T-3 4.600z" fill="#F08C7A"/>',
    cool: '<path d="M-19 -11.500Q0 -9 19 -11.5" fill="none" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-16.5 -11Q-9 -10-2.5 -10.300Q-2 -1.5-9 -1.500T-16.5 -11z" fill="#3A2320" stroke="#3A2320" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M16.5 -11Q9 -10 2.5 -10.300Q2 -1.5 9 -1.500T16.5 -11z" fill="#3A2320" stroke="#3A2320" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-13.5 -8.500l3 4.500M5 -8.300l3 4.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".85"/><path d="M-3.5 3Q2 6 6 1.5" fill="none" stroke="#3A2320" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>',
    gasp: '<circle cx="-8.5" cy="-7" r="4.8" fill="#fff" stroke="#3A2320" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="8.5" cy="-7" r="4.8" fill="#fff" stroke="#3A2320" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-8" cy="-7.5" r="2" fill="#3A2320"/><circle cx="8" cy="-7.5" r="2" fill="#3A2320"/><ellipse cx="0" cy="3" rx="2.2" ry="2.6" fill="#7A241B" stroke="#3A2320" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>',
    focus: '<path d="M-13 -11.5q4 -2.5 7.5 -1M13 -11.5q-4 -2.5-7.5 -1" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-8.5" cy="-6" r="2.5" fill="#3A2320"/><circle cx="8.5" cy="-6" r="2.5" fill="#3A2320"/><path d="M-5 1q2.5 3 5 0q2.5 3 5 0" fill="none" stroke="#3A2320" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>',
    sniff: '<path d="M-13 -7q4 3.5 8 0M5 -7q4 3.5 8 0M-4 2q2 3 4 0q2 3 4 0" fill="none" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>',
    slurp: '<path d="M-13 -8l7 3l-7 3M13 -8l-7 3l7 3" fill="none" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M6 4.500L27 12" stroke="#3A2320" stroke-width="5.4" stroke-linecap="round"/><path d="M6 4.500L27 12" stroke="#C9CED6" stroke-width="2" stroke-linecap="round"/><ellipse cx="1" cy="3" rx="7.5" ry="4.6" transform="rotate(14 1 3)" fill="#C9CED6" stroke="#3A2320" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-3 1.500q3 -1.5 6 0" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    wink: '<circle cx="-8.5" cy="-6" r="2.6" fill="#3A2320"/><path d="M5 -6q4-5 8 0" fill="none" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-5 0Q0 6.5 5 0" fill="none" stroke="#3A2320" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>',
    sleepy: '<path d="M-13 -6q4 3.5 8 0M5 -6q4 3.5 8 0" fill="none" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="0" cy="3" rx="3.6" ry="4.2" fill="#7A241B" stroke="#3A2320" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>',
    brr: '<circle cx="-8.5" cy="-6" r="2.5" fill="#3A2320"/><circle cx="8.5" cy="-6" r="2.5" fill="#3A2320"/><circle cx="-7.7" cy="-7" r=".9" fill="#fff"/><circle cx="9.3" cy="-7" r=".9" fill="#fff"/><path d="M-4 1.500Q0 6 4 1.5" fill="none" stroke="#3A2320" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>'
  };
  var BLUSH = {laugh: [3.4, 2.2, .8], cool: [3, 2, .6], gasp: [4.6, 3, 1], focus: [3, 2, .7], sniff: [3.8, 2.6, .9], slurp: [3, 2, .7], wink: [3.4, 2.2, .8], sleepy: [3.2, 2.2, .7], brr: [3, 2, .7]};   // 볼터치 [가로, 세로, 진하기]

  /* 이번 시즌 동물: 2027 붉은 양. 머리·얼굴 바탕만 그려요 */
  // 노다웃 버건디 쪽으로 맞춘 붉은색. 경고 숫자(--now)의 빨강과 헷갈리지 않게 했어요
  var COLORS = [['#C24531', '#D86A54'], ['#A93827', '#C4523F'], ['#D2604B', '#E4826D']];
  function BODY(c, clip) {
    return '<g clip-path="url(#' + clip + ')"><path d="M31.1 -9.1A7.7 7.7 0 0 1 24.0 1.5A8.6 8.6 0 0 1 11.4 8.4A9.2 9.2 0 0 1 -3.8 9.8A9.0 9.0 0 0 1 -18.1 5.6A8.1 8.1 0 0 1 -28.3 -3.3A7.3 7.3 0 0 1 -32.0 -15.0A7.3 7.3 0 0 1 -28.4 -26.6A8.1 8.1 0 0 1 -18.2 -35.6A9.0 9.0 0 0 1 -3.9 -39.8A9.2 9.2 0 0 1 11.3 -38.4A8.6 8.6 0 0 1 23.9 -31.6A7.7 7.7 0 0 1 31.1 -21.0A7.2 7.2 0 0 1 31.1 -9.1z" fill="' + c[0] + '" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></g>' +
      '<path d="M-21 -8Q-21 -25 0 -25T21 -8Q23 9 0 10T-21 -8z" fill="#FBE6D3" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="M17.6 -24.5A5.4 5.4 0 0 1 9.9 -19.7A8.1 8.1 0 0 1 -3.6 -18.6A7.1 7.1 0 0 1 -15.0 -21.9A3.7 3.7 0 0 1 -17.6 -27.5A5.4 5.4 0 0 1 -9.9 -32.3A8.1 8.1 0 0 1 3.6 -33.4A7.1 7.1 0 0 1 15.0 -30.1A3.7 3.7 0 0 1 17.6 -24.5z" fill="' + c[1] + '" stroke="#3A2320" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path transform="scale(-1 1)" d="M22 -24a5 5 0 1 1-1 7.5a2.6 2.6 0 1 1 3.6-1.5" fill="none" stroke="#E3B04F" stroke-width="3.2" stroke-linecap="round"/><path transform="scale(1 1)" d="M22 -24a5 5 0 1 1-1 7.5a2.6 2.6 0 1 1 3.6-1.5" fill="none" stroke="#E3B04F" stroke-width="3.2" stroke-linecap="round"/>';
  }
  var made = 0;
  function cheeks(b) { return [-14, 14].map(function (x) { return '<ellipse cx="' + x + '" cy="1" rx="' + b[0] + '" ry="' + b[1] + '" fill="#EE7F6A" opacity="' + b[2] + '"/>'; }).join(''); }
  // 큰 그림이 필요한 곳(허브 인트로)에서 한 마리만. face·prop은 없으면 비워둬요
  // part: 'back'은 털 뭉치만, 'front'는 얼굴·뿔·물건만 (언덕이나 숫자를 사이에 끼워 턱을 걸칠 때), 없으면 전부, 'raw'는 svg 껍데기 없이 전부
  function one(i, face, prop, part, extra) {
    var body = BODY(COLORS[i % COLORS.length], ''), cut = body.indexOf('</g>') + 4;
    var back = body.slice(0, cut).replace(/ clip-path="[^"]*"/, ''), front = body.slice(cut) + cheeks(BLUSH[face] || [3, 2, .7]) + (MOOD[face] || '') + (prop ? CHAR[prop][1] : '') + (extra || '');
    if (part === 'raw') return back + front;
    return '<svg viewBox="-43 -64 86 78" width="100%" height="100%" overflow="visible">' + (part === 'front' ? '' : back) + (part === 'back' ? '' : front) + '</svg>';
  }
  function draw(kinds) {
    var n = kinds.length, w = 75 * (n - 1) + 86, id = 'nyc' + (++made), s = '';
    kinds.forEach(function (k, i) { s += '<ellipse cx="' + i * 75 + '" cy="9.5" rx="17" ry="3.5" fill="#201C1A" opacity=".1"/>'; });
    kinds.forEach(function (k, i) {
      var c = CHAR[k], b = BLUSH[c[0]];
      s += '<g transform="translate(' + i * 75 + ' 0)"><g class="nh h' + (i + 1) + '">' + BODY(COLORS[i], id) +
        cheeks(b) + MOOD[c[0]] + c[1] + '</g></g>';
    });
    return '<svg viewBox="-43 -64 ' + w + ' 78" width="' + (w * .678).toFixed(1) + '" height="52.9"><defs><clipPath id="' + id + '"><path d="M-60 -80H60V0H-60z"/></clipPath></defs>' + s + '</svg>';
  }
  // 스위치에 쓰는 작은 얼굴
  var FACE = '<svg viewBox="-26 -27 52 48"><path class="kw" d="M19.3 1.6A6.3 6.3 0 0 1 13.5 10.3A6.6 6.6 0 0 1 3.4 14.7A6.8 6.8 0 0 1 -7.8 13.6A6.5 6.5 0 0 1 -16.5 7.1A6.2 6.2 0 0 1 -20.0 -2.5A6.1 6.1 0 0 1 -17.1 -12.3A6.5 6.5 0 0 1 -8.8 -19.2A6.7 6.7 0 0 1 2.3 -20.9A6.7 6.7 0 0 1 12.7 -16.9A6.3 6.3 0 0 1 19.0 -8.5A6.1 6.1 0 0 1 19.3 1.6z" fill="#C24531" stroke="#3A2320" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><ellipse cy="1" rx="14.5" ry="12.5" fill="#FBE6D3"/><path class="kl" d="M9.8 -10.1A3.7 3.7 0 0 1 4.6 -7.0A5.2 5.2 0 0 1 -4.1 -6.9A3.8 3.8 0 0 1 -9.7 -9.9A2.5 2.5 0 0 1 -8.0 -13.7A4.8 4.8 0 0 1 -0.2 -15.5A4.8 4.8 0 0 1 7.7 -13.9A2.6 2.6 0 0 1 9.8 -10.1z" fill="#D86A54"/><g class="kon"><path d="M-9 0q3-4.5 6 0M3 0q3-4.5 6 0M-3.5 5q3.5 4 7 0" fill="none" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></g><g class="koff"><path d="M-9 0q3 3 6 0M3 0q3 3 6 0M-2 6.500h4" fill="none" stroke="#3A2320" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></g><ellipse cx="-10" cy="5" rx="2.6" ry="1.8" fill="#EE7F6A" opacity=".8"/><ellipse cx="10" cy="5" rx="2.6" ry="1.8" fill="#EE7F6A" opacity=".8"/></svg>';

  var d = new Date(), ymd = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  var newYear = ymd <= LAST;

  var st = document.createElement('style');
  st.textContent =
    // 눈은 판 뒤, 바탕 앞. html 바탕을 비우면 body 색이 화면 전체에 깔리고 그 위로 눈이 내려요
    '.winter{background:none!important}' +
    '#snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1;display:none}.winter #snow{display:block}' +
    // 양 얼굴 스위치
    '[data-snow]{position:relative;flex:none;width:50px;height:44px;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '[data-snow] .tr{position:absolute;left:1px;right:1px;top:9px;height:26px;border-radius:13px;background:#D9D5D0;transition:background-color .25s}' +
    '[data-snow][aria-checked=true] .tr{background:#9CB6D8}' +
    '[data-snow] .tr::before{content:"";position:absolute;left:8px;top:7px;width:4px;height:4px;border-radius:50%;background:#fff;box-shadow:7px 7px 0 -.5px #fff,-1px 9px 0 -1px #fff,9px -1px 0 -1px #fff;opacity:0;transition:opacity .25s}' +
    '[data-snow][aria-checked=true] .tr::before{opacity:1}' +
    '[data-snow] .kn{position:absolute;left:-1px;top:6px;width:33px;height:31px;transition:transform .35s cubic-bezier(.34,1.56,.64,1)}' +
    '[data-snow][aria-checked=true] .kn{transform:translateX(19px)}' +
    '[data-snow] svg{display:block;width:100%;height:100%}' +
    '[data-snow] .kon{display:none}[data-snow][aria-checked=true] .kon{display:inline}[data-snow][aria-checked=true] .koff{display:none}' +
    '[data-snow][aria-checked=false] .kw{fill:#B7A9A1}[data-snow][aria-checked=false] .kl{fill:#CABEB7}' +
    // 캐릭터: 얼굴 아래 10px쯤이 판 위로 걸쳐요
    (newYear ? ':root{--ny-top:52px}' : '') +
    '[data-sheep]{position:relative}'+(newYear ? '.ny-room{margin-top:52px!important}' : '') +
    '.ny-sheep{position:absolute;right:16px;top:-43.4px;pointer-events:none;z-index:3}.ny-sheep svg{display:block;overflow:visible}' +
    '.ny-sheep .nh{transform-origin:0 8px;animation:ny-tilt 4.2s ease-in-out infinite}.ny-sheep .h2{animation-delay:-1.4s}.ny-sheep .h3{animation-delay:-2.8s}' +
    '.ny-sheep .st{animation:ny-puff 3.4s ease-in-out infinite}@keyframes ny-puff{0%,100%{opacity:.35;transform:translateY(1.5px)}50%{opacity:1;transform:translateY(-1.5px)}}' +
    '.ny-sheep .nb{animation:ny-hop 2.8s ease-in-out infinite}' +
    '@keyframes ny-tilt{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}' +
    '@keyframes ny-hop{0%,70%,100%{transform:none}80%{transform:translateY(-6px)}90%{transform:none}95%{transform:translateY(-2px)}}' +
    '@media (prefers-reduced-motion:reduce){.ny-sheep *{animation:none!important}[data-snow] *{transition:none!important}}';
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
    if (newYear) document.querySelectorAll('[data-sheep]').forEach(function (el) { el.append(window.SEASON.sheep(el.dataset.sheep)); });
    apply();
  }
  window.addEventListener('pageshow', function (e) { if (e.persisted) apply(); });   // 뒤로 가기로 돌아왔을 때도 맞춰요

  window.SEASON = {
    newYear: newYear,
    one: one,
    wool: function (i) { return COLORS[i % COLORS.length]; },
    sheep: function (screen) {
      var el = document.createElement('i');   // 판 안의 div·span 꾸밈과 섞이지 않게
      el.className = 'ny-sheep'; el.setAttribute('aria-hidden', 'true');
      el.innerHTML = draw(SCREEN[screen]);
      return el;
    }
  };
  start();   // 이 파일은 <body> 끝쪽, 화면 스크립트 바로 앞에서 불러요
})();
