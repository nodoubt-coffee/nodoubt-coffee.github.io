'use strict';
/* 새해 운세 한 입의 게임 여섯: 노다웃 타이쿤 · 나만의 드립백 · 필터 브루잉 · 라떼아트 · 노다웃 1945 · 탄 원두 피하기 (game.html이 불러요)
   좌표는 가로 390 기준(VW), 세로는 폰마다 다른 VH */
let G = null, made = {}, redo = null;
const rnd = (a, b) => a + Math.random() * (b - a);
function finish(m) { made = m; state = 'home'; $('madeTitle').textContent = m.title; $('madeSub').textContent = m.sub || ''; const p = $('madePic'); p.className = m.cup ? 'panel' : ''; p.innerHTML = m.cup ? '' : scene(Object.assign({}, look, { face: 0 })); if (m.cup) { const i = new Image(); i.alt = ''; i.src = m.cup; p.append(i); } show('made'); }
function cafe(g, title) { G = g; state = 'cafe'; $('cTitle').textContent = title; sub(''); $('cCtl').innerHTML = ''; show(''); if (g.start) g.start(); }
const sub = t => { if ($('cSub').textContent !== t) $('cSub').textContent = t; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const xy = e => [(e.clientX - OX) / S, e.clientY / S];
let finger = null;
cv.addEventListener('pointerdown', e => { if (state !== 'cafe' || finger !== null) return; finger = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch (x) {} if (G.down) G.down(...xy(e)); });
cv.addEventListener('pointermove', e => { if (state === 'cafe' && e.pointerId === finger && G.move) G.move(...xy(e)); });
['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, e => { if (e.pointerId !== finger) return; finger = null; if (state === 'cafe' && G.up) G.up(...xy(e)); }));
const sheepImg = k => img(sheepSvg(k).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="276" height="390" '));
const put = (im, x, y, w, h) => { if (im.complete && im.naturalWidth) ctx.drawImage(im, x, y, w, h); };
const FONT = '"Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
function text(t, x, y, size, color, align) { ctx.font = '700 ' + size + 'px ' + FONT; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = color || '#201C1A'; ctx.fillText(t, x, y); }
function box(x, y, w, h, r, fill, line) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (line) { ctx.lineWidth = line; ctx.strokeStyle = INK; ctx.stroke(); } }
function disc(x, y, r, fill, line) { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, 6.284); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (line) { ctx.lineWidth = line; ctx.strokeStyle = INK; ctx.stroke(); } }
function table(y) { ctx.fillStyle = '#DDBB92'; ctx.fillRect(-OX / S, y, W / S, VH - y); ctx.fillStyle = '#C9A271'; ctx.fillRect(-OX / S, y, W / S, 7); }
function bubble(t, x, y, w) { box(x, y, w, 34, 14, '#fff', 2); ctx.beginPath(); ctx.moveTo(x + 24, y + 33); ctx.lineTo(x + 28, y + 43); ctx.lineTo(x + 38, y + 33); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); ctx.fillRect(x + 25, y + 29, 12, 4); text(t, x + w / 2, y + 17.5, 15); }

/* ───────── 1. 필터 브루잉 ───────── */
const COFFEE = [   // 매장 필터 메뉴 순서 그대로
  ['파나마 엘리다 로마', '게이샤 내추럴', ['플로럴', '라즈베리', '핑크구아바', '화이트와인']],
  ['콜롬비아 세로아줄', '게이샤 내추럴', ['히비스커스', '석류', '크랜베리', '열대과일']],
  ['과테말라 플로르 델 카페', '게이샤 워시드', ['재스민', '유자', '오렌지', '바닐라']],
  ['에티오피아 트와콕 셀렉션', '토착종 내추럴', ['라즈베리', '복숭아', '체리캔디', '솜사탕']],
  ['에티오피아 단체', '74110, 74112 워시드', ['재스민', '베르가못', '레몬', '백도']],
  ['코스타리카 비스타 알 바예', 'SI48 허니', ['사과', '레드커런트', '메이플시럽', '밀크초콜릿']],
  ['브라질 산타루시아', '옐로버번 내추럴', ['구운 아몬드', '호두', '땅콩버터', '다크초콜릿']]
];
const DL = 'stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const DRIPPER = [   // [이름, 색, 옆모습]
  ['V60', '#FFF8EC', '<path d="M5 5H40L28 31H17z" fill="#FFF8EC" ' + DL + '/><path d="M39 9q8-2 7 5t-11 6" fill="none" ' + DL + '/><path d="M14 9q0 12 7 20M23 9q-1 11 1 20" fill="none" stroke="#D9C7AE" stroke-width="1.700"/><path d="M9 34H36" ' + DL + ' stroke-width="4"/>'],
  ['NEO', '#E3EDF2', '<path d="M5 5H40L28 31H17z" fill="#E3EDF2" ' + DL + '/><path d="M39 9q8-2 7 5t-11 6" fill="none" ' + DL + '/><path d="M9 7L18 29M13 7L19.500 29M17 7L21 29M21 7L22 29M25 7L23.200 29M29 7L24.500 29M33 7L26 29M36.500 7L27.200 29" fill="none" stroke="#8FA9B5" stroke-width="1.300"/><path d="M9 34H36" ' + DL + ' stroke-width="4"/>'],
  ['오리가미', '#E9A0A0', '<path d="M4 6L8 3 12 6 16 3 20 6 24 3 28 6 32 3 36 6 40 3 44 6L30 32H18z" fill="#E9A0A0" ' + DL + '/><path d="M12 6L20 32M20 6L22.500 32M28 6L25.500 32M36 6L28 32" stroke="#fff" stroke-width="1.500"/><path d="M12 36H36" ' + DL + ' stroke-width="4"/>']
];
let drip = 0, bean = 0, bagging = false;
function brewPick() {
  $('brewTitle').textContent = bagging ? '나만의 드립백' : '필터 브루잉'; $('dripBox').hidden = bagging; $('brewGo').textContent = bagging ? '담으러 가기' : '내리기';
  $('drips').innerHTML = DRIPPER.map((d, i) => '<button data-i="' + i + '"' + (i === drip ? ' class="on"' : '') + '><svg viewBox="0 0 48 44">' + d[2] + '</svg>' + d[0] + '</button>').join('');
  $('coffees').innerHTML = COFFEE.map((c, i) => '<button data-i="' + i + '"' + (i === bean ? ' class="on"' : '') + '><i></i><span><b>' + c[0] + '</b><small>' + c[2].join(' · ') + '</small></span></button>').join('');
}
$('drips').onclick = e => { const b = e.target.closest('button'); if (b) { drip = +b.dataset.i; brewPick(); } };
$('coffees').onclick = e => { const b = e.target.closest('button'); if (b) { bean = +b.dataset.i; brewPick(); } };
function Brew() {
  const POUR = [['뜸', 40, 13], ['1차', 110, 22], ['2차', 180, 22], ['3차', 240, 22]], N = POUR.length, R = 96, me1 = sheepImg(look);
  const bed = document.createElement('canvas'); bed.width = bed.height = 400; const bc = bed.getContext('2d');
  bc.fillStyle = '#A0714A'; bc.beginPath(); bc.arc(200, 200, 200, 0, 7); bc.fill(); bc.clip();
  for (let i = 0; i < 700; i++) { bc.fillStyle = pick(['#8E6240', '#B28258', '#7F5536']); bc.fillRect(Math.random() * 400, Math.random() * 400, 4, 4); }
  let n = 0, g = 0, on = false, px = 195, py = 0, wait = 0, cells = new Array(9).fill(0), wall = 0, t = 0, foam = [], acc = [], tell = '원을 그리며 부어요', held = false;
  const C = () => ({ x: 195, y: Math.max(226, VH * .37) });
  function cv9() { const m = cells.reduce((a, b) => a + b) / 9; return m ? Math.sqrt(cells.reduce((a, b) => a + (b - m) * (b - m), 0) / 9) / m : 1; }
  function next() {
    on = false; acc.push(Math.abs(g - POUR[n][1])); const off = g - POUR[n][1];
    tell = Math.abs(off) <= 4 ? '딱 좋아요!' : off > 0 ? '조금 많아요' : '조금 적어요';
    n++; wait = n === 1 ? 3.2 : 1.4;
  }
  return {
    dbg: () => g,
    down(x, y) { px = x; py = y; if (n < N) { if (wait <= 0) on = true; else held = true; } },
    move(x, y) { px = x; py = y; },
    up() { on = held = false; if (n < N && wait <= 0 && g >= POUR[n][1] - 8) next(); },
    step(dt) {
      t += dt; const c = C();
      if (wait > 0) {
        wait -= dt; sub(n === 1 ? '뜸 들이는 중 ' + Math.ceil(wait) : n === N ? '다 내려가길 기다려요' : '물이 내려가요');
        if (n === 1 && Math.random() < .5) { const a = rnd(0, 6.28), q = Math.sqrt(Math.random()) * R * .9; foam.push({ x: Math.cos(a) * q, y: Math.sin(a) * q, r: 0, m: rnd(4, 13), t: 0 }); }
        if (wait <= 0) {
          if (n === N) {
            const w = acc.reduce((a, b) => a + clamp(100 - Math.max(0, b - 2) * 5, 0, 100), 0) / N, ev = clamp(112 - cv9() * 110, 0, 100), sc = Math.round(clamp(50 + w * .27 + ev * .23 - Math.min(8, wall * 3), 50, 100)), d = DRIPPER[drip][0], k = COFFEE[bean];
            finish({ title: sc + '점짜리 커피', sub: sc >= 93 ? '바로 메뉴에 올려도 되겠어요' : sc >= 82 ? '손님께 내도 되겠어요' : '새해니까 봐줄게요', line: d + '로 내린 ' + k[0] + ' · ' + sc + '점', notes: k[2].slice().sort(() => Math.random() - .5).slice(0, 3) });
          } else { tell = '원을 그리며 부어요'; on = held; held = false; }
        }
        return;
      }
      sub(POUR[n][0] + ' ' + POUR[n][1] + 'g까지');
      if (!on) return;
      const dx = px - c.x, dy = py - c.y, d = Math.hypot(dx, dy);
      if (d > R + 34) { tell = '드리퍼 안에 부어요'; return; }
      g += POUR[n][2] * dt;
      if (d > R * .93) { wall += dt; tell = '벽 말고 커피에!'; } else if (POUR[n][1] - g < 14) tell = '이제 살살!'; else tell = '좋아요, 천천히';
      const s = Math.floor((Math.atan2(dy, dx) / 6.2832 + 1) * 8) % 8;
      if (d < R * .33) cells[8] += dt * 1.6; else { cells[s] += dt; cells[(s + 1) % 8] += dt * .3; cells[(s + 7) % 8] += dt * .3; }
      const q = 200 / R, gr = bc.createRadialGradient(200 + dx * q, 200 + dy * q, 4, 200 + dx * q, 200 + dy * q, 62);
      gr.addColorStop(0, 'rgba(66,34,18,.22)'); gr.addColorStop(1, 'rgba(66,34,18,0)'); bc.fillStyle = gr; bc.fillRect(0, 0, 400, 400);
      if (g >= POUR[n][1] + 18) next();
    },
    draw(dt) {
      const c = C(), o = DRIPPER[drip], K = 1.3, ty = c.y + 30; table(ty);
      // 드리퍼를 위에서 본 모습
      ctx.save(); ctx.translate(c.x, c.y);
      ctx.fillStyle = 'rgba(58,35,32,.16)'; ctx.beginPath(); ctx.ellipse(4, 10, R * K + 6, R * K + 4, 0, 0, 7); ctx.fill();
      if (drip < 2) { ctx.beginPath(); ctx.ellipse(R * K + 14, 0, 26, 20, 0, 0, 7); ctx.lineWidth = 13; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 8.5; ctx.strokeStyle = o[1]; ctx.stroke(); }
      const wave = (r, a, k) => { ctx.beginPath(); for (let i = 0; i <= 160; i++) { const th = i / 160 * 6.2832, q = r + Math.cos(th * k) * a; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(th) * q, Math.sin(th) * q); } ctx.closePath(); };
      wave(R * K, drip === 2 ? 5 : 0, 20); ctx.fillStyle = o[1]; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
      wave(R * K - 11, drip === 2 ? 4.5 : 0, 20); ctx.fillStyle = '#FFFDF8'; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = '#CDBFAE'; ctx.stroke();
      ctx.lineWidth = 1.4; const ribs = drip === 1 ? 48 : 20; for (let i = 0; i < ribs; i++) { const a = i / ribs * 6.2832, tw = drip === 0 ? .22 : 0; ctx.beginPath(); ctx.moveTo(Math.cos(a) * R, Math.sin(a) * R); ctx.lineTo(Math.cos(a + tw) * (R * K - 16), Math.sin(a + tw) * (R * K - 16)); ctx.stroke(); }
      ctx.drawImage(bed, -R, -R, R * 2, R * 2); disc(0, 0, R, null, 0); ctx.strokeStyle = '#5A3A26'; ctx.lineWidth = 2; ctx.stroke();
      foam.forEach(f => { f.t += dt; f.r = f.m * Math.min(1, f.t * 3) * clamp(3.4 - f.t, 0, 1); ctx.globalAlpha = .8; disc(f.x, f.y, f.r, '#CFA077'); ctx.globalAlpha = 1; }); foam = foam.filter(f => f.t < 3.4);
      if (wait <= 0 && n < N && !on && g < 1) { const a = t * 2.2; ctx.setLineDash([3, 10]); disc(0, 0, R * .58, null, 0); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]); disc(Math.cos(a) * R * .58, Math.sin(a) * R * .58, 9, '#fff', 2); }
      ctx.restore();
      // 주전자
      if (wait <= 0 && n < N && on) {
        const x = px, y = py; for (let i = 0; i < 2; i++) { const q = (t * 1.6 + i * .5) % 1; ctx.globalAlpha = 1 - q; disc(x, y, 5 + q * 17, null, 0); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1; }
        const spout = () => { ctx.beginPath(); ctx.moveTo(x, y - 46); ctx.quadraticCurveTo(x + 14, y - 62, x + 28, y - 48); ctx.quadraticCurveTo(x + 42, y - 28, x + 72, y - 30); };
        ctx.strokeStyle = '#BFDDF0'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y - 45); ctx.lineTo(x, y); ctx.stroke();
        spout(); ctx.strokeStyle = INK; ctx.lineWidth = 11; ctx.stroke(); spout(); ctx.strokeStyle = '#6A6563'; ctx.lineWidth = 6.5; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + 68, y - 70); ctx.lineTo(x + 118, y - 70); ctx.lineTo(x + 130, y - 8); ctx.lineTo(x + 58, y - 8); ctx.closePath(); ctx.fillStyle = '#4A4543'; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 120, y - 62); ctx.quadraticCurveTo(x + 158, y - 50, x + 130, y - 18); ctx.lineWidth = 8; ctx.strokeStyle = '#A5754F'; ctx.stroke();
      }
      // 저울
      const goal = POUR[Math.min(n, N - 1)][1], y = Math.min(VH - 128, c.y + R * K + 44);
      box(150, y, 216, 92, 18, '#2B2624', 2.6); text(Math.round(g) + ' g', 258, y + 36, 38, '#fff'); box(170, y + 66, 176, 10, 5, '#5A5350'); const w = 176 * clamp(g / 250, 0, 1); if (w > 10) box(170, y + 66, w, 10, 5, g > goal + 4 ? '#E9707A' : '#F2C14E'); ctx.fillStyle = '#fff'; ctx.fillRect(170 + 176 * goal / 250 - 1.5, y + 61, 3, 20);
      put(me1, 30, y - 22, 88, 124); bubble(tell, 24, y - 70, 20 + tell.length * 14.5);
    }
  };
}

/* ───────── 2. 에스프레소: 프리브루 → 추출 → 멈춤 ───────── */
const YIELD = 32;
let shot = null;
function Espresso() {
  let pos = 0, wet = 0, g = 0, t = 0, run = 0, first = 0, sw = null, off = 0, early = 0, bar = 0, tail = 0, drops = 0; const me1 = sheepImg(look), COL = [285, 195, 105];   // 매장 머신: 오른쪽 닫힘, 왼쪽 추출

  const set = x => { const p = COL.reduce((b, c, i) => Math.abs(c - x) < Math.abs(COL[b] - x) ? i : b, 0); if (p === pos || off) return; if (pos === 0 && p && !run) run = 1e-4; if (p === 2 && sw === null) { sw = run; early = 1 - Math.min(1, wet); } if (p === 0 && g > 3) { off = 1e-4; tail = pos === 2 ? 1.6 : .5; } pos = p; };
  return {
    down: set, move: set,
    step(dt) {
      t += dt; if (run && !off) run += dt;
      bar += ((pos === 2 ? 9 : pos === 1 ? 2.5 : 0) - bar) * 5 * dt;
      if (pos) wet = Math.min(1, wet + dt / (pos === 1 ? 5 : 2.2));
      if (wet >= 1 && !first) first = run;
      let f = 0; if (wet >= 1 && !off) f = pos === 2 ? 2.6 + Math.min(1.6, g * .045) : pos === 1 ? .9 : 0; if (off) { off += dt; f = tail * Math.exp(-off * 2.2) * 1.6; } g += f * dt; drops = f;
      if (g > 62 && !off) set(COL[0]);
      sub(!run ? '레버를 가운데로 밀어요' : off ? '마지막 방울까지' : wet < 1 ? (pos === 1 ? '적시는 중, 첫 방울을 기다려요' : '아직 덜 젖었어요!') : pos === 1 ? '첫 방울! 끝까지 밀어요' : pos === 2 ? YIELD + 'g에 맞춰 닫아요' : '다시 밀어요');
      if (off > 1.6) {
        const a = clamp(100 - (sw === null ? 45 : early * 70 + Math.max(0, sw - (first || sw) - .6) * 14), 20, 100), b = clamp(100 - Math.max(0, Math.abs(g - YIELD) - .5) * 7, 20, 100);
        shot = { g: g.toFixed(1), score: Math.round(a * .45 + b * .55) }; state = 'home'; show('latteHow');
      }
    },
    draw(dt) {
      const top = Math.max(120, VH * .2), ty = top + 296; table(ty);
      box(40, top, 310, 86, 20, '#4A4543', 3); box(52, top + 62, 286, 12, 6, '#A5754F'); box(40, top + 60, 34, ty - top - 60, 8, '#4A4543', 3); box(316, top + 60, 34, ty - top - 60, 8, '#4A4543', 3); box(30, ty - 16, 330, 22, 9, '#5C5552', 3);
      // 압력 게이지
      disc(300, top + 32, 24, '#FFF8EC', 2.6); const a = 2.4 + bar / 12 * 4.5; ctx.beginPath(); ctx.moveTo(300, top + 32); ctx.lineTo(300 + Math.cos(a) * 17, top + 32 + Math.sin(a) * 17); ctx.strokeStyle = '#893224'; ctx.lineWidth = 3; ctx.stroke(); disc(300, top + 32, 3, INK);
      text(run ? Math.floor(run) + '초' : '', 82, top + 34, 20, '#FFF8EC');
      // 그룹헤드와 나무 레버
      box(142, top + 52, 106, 62, 14, '#D5D9DE', 3); const lx = this.lx = (this.lx === undefined ? COL[pos] : this.lx + (COL[pos] - this.lx) * Math.min(1, dt * 16)), hx = 195 + (lx - 195) * .72;
      ctx.beginPath(); ctx.moveTo(195, top + 58); ctx.lineTo(hx, top - 14); ctx.strokeStyle = INK; ctx.lineWidth = 13; ctx.stroke(); ctx.strokeStyle = '#D5D9DE'; ctx.lineWidth = 8; ctx.stroke();
      ctx.save(); ctx.translate(hx, top - 22); ctx.rotate((hx - 195) / 160); box(-17, -24, 34, 46, 14, '#A5754F', 3); ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(-6, 10); ctx.moveTo(4, -14); ctx.lineTo(4, 12); ctx.strokeStyle = '#8A5C3A'; ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore();
      // 바텀리스 포터필터: 바스켓 바닥이 보이고, 가운데로 모여 한 줄기로 떨어져요
      const cy = ty - 74, by = top + 146; box(134, top + 110, 122, 28, 8, '#C9CED6', 3); box(180, top + 114, 30, 20, 8, '#A5754F', 2.6);
      ctx.beginPath(); ctx.moveTo(150, top + 137); ctx.lineTo(240, top + 137); ctx.lineTo(234, by); ctx.quadraticCurveTo(195, by + 7, 156, by); ctx.closePath(); ctx.fillStyle = '#AEB4BD'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
      ctx.fillStyle = '#5A3A26'; for (let i = 0; i < 9; i++) ctx.fillRect(165 + i * 7, top + 142, 3, 3);
      if (drops > .05) {
        const col = g > 25 ? '#C98B4E' : '#7A3D1E'; ctx.fillStyle = col;
        if (drops > 1.6) { const k = 2.4 + drops * .7 + Math.sin(t * 18) * .4, sp = Math.min(32, 14 + g * 2.5), e = cy + 32; ctx.beginPath(); ctx.moveTo(195 - sp, by + 2); ctx.quadraticCurveTo(195 - k - 1, by + 7, 195 - k, by + 30); ctx.lineTo(195 - k * .75, e); ctx.lineTo(195 + k * .75, e); ctx.lineTo(195 + k, by + 30); ctx.quadraticCurveTo(195 + k + 1, by + 7, 195 + sp, by + 2); ctx.quadraticCurveTo(195, by + 7, 195 - sp, by + 2); ctx.fill(); }
        else { const q = (t * 1.5) % 1; ctx.beginPath(); ctx.ellipse(195, by + 5, 13, 4.5, 0, 0, 7); ctx.fill(); disc(195, by + 8 + q * q * (cy - by + 22), 4, col); }
      }
      // 잔과 저울
      box(150, cy, 90, 58, 14, 'rgba(255,255,255,.85)', 2.8); const h = clamp(g / 50, 0, 1) * 46; if (h > 2) { ctx.save(); box(153, cy + 3, 84, 52, 11); ctx.clip(); ctx.fillStyle = '#5A2D17'; ctx.fillRect(150, cy + 55 - h, 90, h); ctx.fillStyle = '#C98B4E'; ctx.fillRect(150, cy + 55 - h, 90, Math.min(h, 7)); ctx.restore(); }
      box(118, ty - 18, 154, 30, 8, '#2B2624', 2.6); text(g.toFixed(1) + ' g', 195, ty - 2, 20, '#F2C14E');
      // 레버 자리 이름
      const ly = ty + 46; box(30, ly - 22, 330, 48, 24, '#F3F2F0'); box(lx - 43, ly - 18, 86, 40, 20, '#893224'); ['닫힘', '프리브루', '추출'].forEach((n, i) => text(n, COL[i], ly + 2.5, 16, i === pos ? '#fff' : '#6B6560'));
      if (VH - ly > 130) put(me1, 162, ly + 34, 66, 93);
    }
  };
}

/* ───────── 3. 라떼아트: 피쳐를 끌고 다니며 붓기만 해요
   천천히 있으면 우유가 뜨고, 흔들면 옆으로 넓은 결이 생기고, 위로 빠르게 지나가면 가운데가 갈라져요 (마블링 계산) ───────── */
function Latte() {
  const R = 128, me1 = sheepImg(look), NP = 120, LAST = .12;
  let shapes, milk, held, tip, tilt, x, y, ox, oy, sx, sy, vy, vx, amp, blob, bt, pull, t = 0;
  const C = () => ({ x: 195, y: Math.max(240, VH * .4) });
  const HOME = () => { const c = C(); return { x: 60, y: Math.min(VH - 172, c.y + R + 74) - c.y }; };   // 쉬는 자리(주둥이 위치, 잔 가운데 기준)
  function reset() { shapes = []; milk = 1; held = tip = pull = false; tilt = vx = vy = amp = bt = 0; blob = null; const h = HOME(); x = h.x; y = h.y; sx = x; sy = y; }
  const push = (cx, cy, r2, a) => shapes.forEach(s => s.p.forEach(p => { const dx = (p[0] - cx) / a, dy = p[1] - cy, d = dx * dx + dy * dy || .01, k = Math.sqrt(1 + r2 / d); p[0] = cx + dx * k * a; p[1] = cy + dy * k; }));
  const drop = (cx, cy, r, a, c) => { push(cx, cy, r * r, a); shapes.push({ c: c, p: Array.from({ length: NP }, (_, i) => [cx + Math.cos(i / NP * 6.2832) * r * a, cy + Math.sin(i / NP * 6.2832) * r]) }); };
  function axis() { let m = 0, n = 0; shapes.forEach(s => { if (s.w) s.p.forEach(p => { m += p[0]; n++; }); }); return n ? m / n : 0; }
  function paint(c2, r) { c2.save(); c2.beginPath(); c2.arc(0, 0, r, 0, 7); c2.clip(); const g = c2.createRadialGradient(0, 0, 10, 0, 0, r); g.addColorStop(0, '#B06C38'); g.addColorStop(1, '#8A4B22'); c2.fillStyle = g; c2.fillRect(-r, -r, r * 2, r * 2); c2.scale(r / R, r / R); shapes.forEach(s => { c2.beginPath(); s.p.forEach((p, i) => c2[i ? 'lineTo' : 'moveTo'](p[0], p[1])); c2.closePath(); c2.fillStyle = s.c; c2.fill(); }); c2.restore(); }
  function mirror() {   // 좌우 대칭 정도: 흰 우유가 가운데 선을 기준으로 얼마나 겹치나
    const c = document.createElement('canvas'); c.width = c.height = 80; const q = c.getContext('2d', { willReadFrequently: true }); q.translate(40, 40); paint(q, 40); const d = q.getImageData(0, 0, 80, 80).data, w = (a, b) => d[(b * 80 + a) * 4 + 2] > 150 && Math.hypot(a - 39.5, b - 39.5) < 39; let best = 0, area = 0;
    for (let ax = 30; ax <= 50; ax++) { let u = 0, k = 0; for (let b = 0; b < 80; b++) for (let a = 0; a < 80; a++) if (w(a, b)) { u++; const m = 2 * ax - a; if (m >= 0 && m < 80 && (w(m, b) || w(m - 1, b) || w(m + 1, b))) k++; } area = u; if (u) best = Math.max(best, k / u); }
    return area < 250 ? 0 : best;
  }
  function done() {
    const m = mirror(), sc = Math.round(m * 100), c = document.createElement('canvas'); c.width = 320; c.height = 280; const q = c.getContext('2d'); q.translate(140, 140); cup(q, 118); q.rotate(Math.PI); paint(q, 100);   // 손님 쪽에서 본 모습
    const all = Math.round(shot.score * .5 + sc * .5);
    finish({ title: sc ? '대칭 ' + sc + '%' : '하얀 도화지 라떼', sub: '에스프레소 ' + shot.g + 'g · 추출 ' + shot.score + '점', line: '내가 내린 라떼 · ' + all + '점', cup: c.toDataURL() });
  }
  function cup(c2, r) { c2.lineJoin = 'round'; c2.beginPath(); c2.ellipse(r + 14, 0, 26, 19, 0, 0, 7); c2.lineWidth = r * .13; c2.strokeStyle = INK; c2.stroke(); c2.lineWidth = r * .08; c2.strokeStyle = '#fff'; c2.stroke(); c2.beginPath(); c2.arc(0, 0, r, 0, 7); c2.fillStyle = '#fff'; c2.fill(); c2.lineWidth = 3; c2.strokeStyle = INK; c2.stroke(); }
  reset();
  return {
    dbg: () => ({ x: x, y: y, milk: milk, n: shapes.length }),
    start() { $('cCtl').innerHTML = '<button data-k="again">다시 붓기</button><button data-k="done" class="main">완성</button>'; },
    ctl(k) { if (k === 'done') done(); else reset(); },
    down(a, b) { const c = C(); ox = x - (a - c.x); oy = y - (b - c.y); held = true; sx = x; sy = y; vx = vy = 0; },
    move(a, b) { if (!held) return; const c = C(); x = clamp(a - c.x + ox, -190, 190); y = clamp(b - c.y + oy, -c.y + 90, VH - c.y - 100); },
    up() { held = tip = pull = false; blob = null; },
    step(dt) {
      t += dt; if (dt <= 0) return;
      if (!held) { const h = HOME(), k = Math.min(1, dt * 7); x += (h.x - x) * k; y += (h.y - y) * k; }
      const q = 1 - Math.exp(-dt / .13), px = sx, py = sy; sx += (x - sx) * q; sy += (y - sy) * q;
      vx = (sx - px) / dt; vy = (sy - py) / dt; amp += (Math.abs(x - sx) - amp) * (1 - Math.exp(-dt / .25));
      const inside = Math.hypot(sx, sy) < R - 6;
      if (held && inside && !tip && Math.hypot(vx, vy) < 130 && milk > 0) tip = true;      // 잔 위에서 멈칫하면 기울여요
      if (tip && !inside) { tip = pull = false; blob = null; }
      tilt += ((tip ? 1 : 0) - tilt) * Math.min(1, dt * 9);
      if (tip) pull = vy < (pull ? -70 : -150) || milk <= LAST;
      if (tip && tilt > .6) {
        if (pull) {          // 가늘게 들어 올려 지나가기: 가운데 가까이면 무늬 한가운데로 붙여 줘요
          const first = !!blob, ax = axis(), gx = Math.abs(sx - ax) < 40 ? ax : sx, dy = sy - py, n = Math.max(1, Math.ceil(Math.abs(dy) / 4)); blob = null;
          const smear = (qy, my, w) => shapes.forEach(s => s.p.forEach(p => { p[1] += my * w * Math.exp(-((p[0] - gx) * (p[0] - gx) + (p[1] - qy) * (p[1] - qy)) / 380); }));
          if (first) { let b = -R; shapes.forEach(s => { if (s.w) s.p.forEach(p => { if (Math.abs(p[0] - gx) < 12) b = Math.max(b, p[1]); }); }); for (let qy = b + 8; qy > sy; qy -= 4) smear(qy, -4, .8); }   // 아래 끝이 옴폭 들어가게
          for (let i = 0; i < n; i++) { smear(py + dy * i / n, dy / n, .78); }
          milk = Math.max(0, milk - dt / 30);
        } else {
          const a = 1 + clamp((amp - 6) / 18, 0, .9), gap = a > 1.3 ? .34 : .7; bt += dt;
          if (!blob || ((bt > gap || Math.hypot(sx - blob[0], sy - blob[1]) > 22) && shapes.length < 90)) { drop(sx, sy, 9, a, '#9A5A2C'); drop(sx, sy, 6.500, a, '#FFF6E8'); shapes[shapes.length - 1].w = 1; blob = [sx, sy, a]; bt = 0; }
          push(blob[0], blob[1], 1150 / blob[2] * dt * (1 + blob[2] * .25), blob[2]); milk = Math.max(LAST, milk - dt / 8);
        }
      }
      sub(milk <= 0 ? '다 부었어요' : milk <= LAST ? '3. 위로 쓱 지나가며 마무리!' : !shapes.length ? (held ? '1. 잔 가운데에서 잠깐 멈춰요' : '1. 피쳐를 잡고 잔 가운데로') : pull ? '쓱!' : milk < .45 ? '3. 이제 위로 쓱!' : '2. 살살 흔들며 아래로');
    },
    draw() {
      const c = C(); table(c.y + 20); ctx.save(); ctx.translate(c.x, c.y); ctx.fillStyle = 'rgba(58,35,32,.16)'; ctx.beginPath(); ctx.ellipse(4, 14, R + 24, R + 20, 0, 0, 7); ctx.fill(); cup(ctx, R + 14); paint(ctx, R);
      const y0 = HOME().y; put(me1, -165, y0 - 40, 66, 93); text('우유', -78, y0 + 96, 15, INK, 'left'); box(-40, y0 + 89, 200, 14, 7, '#F3F2F0'); if (milk > .06) box(-40, y0 + 89, 200 * milk, 14, 7, '#893224');
      // 피쳐: 주둥이 끝이 (x, y - 들린 높이)
      const lift = tip ? (pull ? 40 : 14) : 0, py = y - lift;
      if (tip && tilt > .6 && milk > 0) { ctx.beginPath(); ctx.moveTo(x, py); ctx.quadraticCurveTo(x - 1, (py + y) / 2, sx, y); ctx.strokeStyle = '#FFF6E8'; ctx.lineWidth = pull ? 3.5 : 9; ctx.stroke(); }
      ctx.translate(x, py); ctx.rotate(-.62 * tilt); ctx.globalAlpha = tip ? .93 : 1;
      ctx.beginPath(); ctx.moveTo(60, 14); ctx.bezierCurveTo(100, 8, 102, 66, 64, 62); ctx.strokeStyle = INK; ctx.lineWidth = 15; ctx.stroke(); ctx.strokeStyle = '#A5754F'; ctx.lineWidth = 9.5; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(62, 2); ctx.quadraticCurveTo(60, 24, 68, 48); ctx.quadraticCurveTo(74, 76, 58, 78); ctx.lineTo(16, 78); ctx.quadraticCurveTo(2, 76, 8, 48); ctx.quadraticCurveTo(14, 24, 0, 0); ctx.closePath(); ctx.fillStyle = '#C9CED6'; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(20, 20); ctx.quadraticCurveTo(22, 40, 17, 62); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
      ctx.restore();
    }
  };
}

/* ───────── 4. 노다웃 타이쿤: 30초 동안 주문 받기 ───────── */
const MENU = [['에스프레소', '', '샷'], ['아메리카노', 'HOT', '물샷'], ['아메리카노', 'ICE', '물샷얼'], ['라떼', 'HOT', '샷유'], ['라떼', 'ICE', '샷얼유'], ['아몬드 라떼', 'HOT', '아샷유'], ['아몬드 라떼', 'ICE', '아샷얼유']].map(m => ({ n: m[0], hi: m[1], k: m[2].split('').sort().join('') }));
const ING = [['샷', '#5A2D17'], ['물', '#A9CDF0'], ['유', '#FFF6E8'], ['얼', '#DDF0FA'], ['아', '#D9A066']], INAME = { 샷: '샷', 물: '물', 유: '우유', 얼: '얼음', 아: '아몬드' };
function Tycoon() {
  let left = 30, cup = [], n = 0, combo = 0, best = 0, miss = 0, t = 0, pop = [], shakeCup = 0, order = STAFF.filter(x => x !== mem.who).sort(() => Math.random() - .5), came = 0; const seats = [null, null, null], me1 = sheepImg(look), X = [70, 195, 320];
  const ri = a => Math.floor(Math.random() * a.length), cust = () => { const who = came % 2 === 0 && order.length ? order.shift() : '손님'; came++; const lv = came < 4 ? 4 : MENU.length, s = { wool: ri(WOOL), face: 3, deco: ri(DECO), hat: ri(HATS), wear: 1 + ri(CLOTHES.slice(1)) }; const w = Math.max(9, 17 - n * .45); return { who: who, m: MENU[Math.floor(Math.random() * lv)], im: sheepImg(s), wait: w, all: w, t: 0 }; };
  const gap = [.2, .8, 1.8];
  const CY = () => Math.max(300, VH * .5);
  return {
    seats: seats,
    start() { $('cCtl').innerHTML = ING.map(i => '<button data-k="' + i[0] + '">' + INAME[i[0]] + '</button>').join('') + '<button data-k="x" class="on">비우기</button>'; },
    ctl(k) { if (k === 'x') { cup = []; return; } if (cup.indexOf(k) >= 0) { shakeCup = .3; return; } cup.push(k); },
    down(x, y) {
      if (y > CY() + 10) return; const i = X.reduce((b, c, j) => Math.abs(c - x) < Math.abs(X[b] - x) ? j : b, 0), s = seats[i]; if (!s || s.bye || !cup.length) return;
      if (cup.slice().sort().join('') === s.m.k) { n++; combo++; best = Math.max(best, combo); s.bye = .7; s.ok = true; pop.push({ x: X[i], y: CY() - 150, t: 0, s: combo > 2 ? combo + '콤보!' : '감사합니다!' }); cup = []; }
      else { combo = 0; s.wait -= 3; s.no = .5; shakeCup = .4; pop.push({ x: X[i], y: CY() - 150, t: 0, s: '이거 아닌데요?' }); }
    },
    step(dt) {
      t += dt; left -= dt; if (shakeCup > 0) shakeCup -= dt;
      seats.forEach((s, i) => {
        if (!s) { gap[i] -= dt; if (gap[i] <= 0 && left > 3) seats[i] = cust(); return; }
        s.t += dt; if (s.no > 0) s.no -= dt;
        if (s.bye) { s.bye -= dt; if (s.bye <= 0) { seats[i] = null; gap[i] = rnd(.3, 1.1); } return; }
        s.wait -= dt; if (s.wait <= 0) { s.bye = .7; miss++; combo = 0; pop.push({ x: X[i], y: CY() - 150, t: 0, s: '다음에 올게요' }); }
      });
      sub(Math.max(0, Math.ceil(left)) + '초 · ' + n + '잔');
      if (left <= 0) finish({ title: n ? n + '잔 완판' : '0잔', sub: (n >= 8 ? '점심 피크도 혼자 되겠어요' : n >= 5 ? '오늘 매장 맡겨도 되겠어요' : '몸 풀기 끝, 한 판 더?') + (best > 2 ? ' · 최고 ' + best + '콤보' : ''), line: '30초에 ' + n + '잔 만든 바리스타' });
    },
    draw(dt) {
      const y = CY();
      seats.forEach((s, i) => {
        if (!s) return; const inn = Math.min(1, s.t * 4), up = s.bye ? (s.ok ? -Math.abs(Math.sin(s.bye * 14)) * 12 : (.7 - s.bye) * 160) : (1 - inn) * 120, dx = s.no > 0 ? Math.sin(s.no * 50) * 5 : 0;
        put(s.im, X[i] - 46 + dx, y - 118 + up, 92, 130);
        if (!s.bye && inn === 1) {
          const by = y - 202; box(X[i] - 57, by, 114, 64, 14, '#fff', 2); text(s.m.n, X[i], by + (s.m.hi ? 17 : 26), 15.500);
          if (s.m.hi) text(s.m.hi, X[i], by + 36, 15, s.m.hi === 'HOT' ? '#C2352B' : '#2F5D9B'); box(X[i] - 45, by + 50, 90, 7, 3.5, '#EEECE9'); const q = clamp(s.wait / s.all, 0, 1); if (q > .08) box(X[i] - 45, by + 50, 90 * q, 7, 3.5, q < .3 ? '#C2352B' : '#2C6E50');
        }
      });
      table(y); ctx.fillStyle = '#893224'; ctx.fillRect(-OX / S, y, W / S, 9);
      seats.forEach((s, i) => { if (s && !s.bye) { box(X[i] - 26, y + 16, 52, 24, 12, '#fff'); text(s.who, X[i], y + 28.5, 14); } });
      // 만드는 잔
      const cx = 195 + (shakeCup > 0 ? Math.sin(shakeCup * 60) * 6 : 0), top = y + 62, h = 92; ctx.save(); const path = () => { ctx.beginPath(); ctx.moveTo(cx - 38, top); ctx.lineTo(cx + 38, top); ctx.lineTo(cx + 29, top + h); ctx.lineTo(cx - 29, top + h); ctx.closePath(); }; path(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); ctx.clip(); let fy = top + h; ['아', '물', '유', '샷'].forEach(k => { if (cup.indexOf(k) < 0) return; const q = k === '아' ? 10 : k === '샷' ? 20 : 40; fy -= q; ctx.fillStyle = ING.find(i => i[0] === k)[1]; ctx.fillRect(cx - 40, fy, 80, q + 1); }); if (cup.indexOf('얼') >= 0) [[-18, 24], [8, 18], [-4, 42]].forEach(p => { ctx.save(); ctx.translate(cx + p[0], top + p[1]); ctx.rotate(p[0] / 40); box(-9, -9, 19, 19, 4, 'rgba(221,240,250,.9)', 1.6); ctx.restore(); }); ctx.restore(); path(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
      put(me1, 34, top - 8, 76, 107); text(cup.length ? '손님을 톡!' : '재료를 눌러요', 316, top + 48, 15, INK);
      pop.forEach(p => { p.t += dt; ctx.globalAlpha = clamp(1.3 - p.t * 1.3, 0, 1); const w = p.s.length * 14 + 18; box(clamp(p.x, w / 2 + 6, 384 - w / 2) - w / 2, p.y - p.t * 26, w, 30, 15, '#201C1A'); text(p.s, clamp(p.x, w / 2 + 6, 384 - w / 2), p.y - p.t * 26 + 15.500, 14, '#fff'); ctx.globalAlpha = 1; }); pop = pop.filter(p => p.t < 1);
    }
  };
}

/* ───────── 5. 나만의 드립백: 기계에서 15g씩 떨어질 때 필터를 대고 받아요 ───────── */
const BAGS = 5, DOSE = 15;
function Bagging() {
  const SX = 284, BW = 84, BH = 108, me1 = sheepImg(look);
  let n = 0, w = 0, T = 4.4, pour = 0, t = 0, end = 0, bag = null, held = false, ox = 0, oy = 0, done = [], spill = [], lost = 0, good = 0, dust = [], note = '';
  const top = () => Math.max(146, VH * .2), lip = () => top() + 214, home = () => ({ x: 304, y: VH - 86 });
  const fresh = () => { const h = home(); bag = { x: h.x, y: h.y, g: 0, away: false }; };
  const under = () => bag && !bag.away && Math.abs(bag.x - SX) < 40 && bag.y - BH / 2 > lip() - 26 && bag.y - BH / 2 < lip() + 74;
  const send = () => { if (bag && bag.g > 0 && !bag.away) { bag.away = true; held = false; } };
  function filter(x, y, g, k) {   // 매장 필터지: OPEN 띠와 종이 귀
    ctx.save(); ctx.translate(x, y); ctx.scale(k || 1, k || 1); ctx.beginPath(); ctx.moveTo(-BW / 2, -BH / 2); if (g > 0) ctx.quadraticCurveTo(0, -BH / 2 - 9, BW / 2, -BH / 2); else ctx.lineTo(BW / 2, -BH / 2); ctx.lineTo(BW / 2, BH / 2); ctx.lineTo(-BW / 2, BH / 2); ctx.closePath(); ctx.fillStyle = '#FDFDFB'; ctx.fill();
    if (g > 0) { ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(74,42,26,.3)'; ctx.fillRect(-BW / 2, BH / 2 - 46 * g / DOSE, BW, 60); ctx.restore(); }
    ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke(); text('OPEN ▸▸ OPEN', 0, -BH / 2 + 15, 9.500, '#6B6560');
    ctx.fillStyle = '#EFE8D8'; ctx.strokeStyle = '#B9AE98'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.rect(-26, -26, 52, 58); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-14, -16); ctx.lineTo(14, -16); ctx.lineTo(12, -4); ctx.quadraticCurveTo(22, 22, 12, 25); ctx.lineTo(-12, 25); ctx.quadraticCurveTo(-22, 22, -12, -4); ctx.closePath(); ctx.moveTo(-6, 17); ctx.lineTo(-6, -2); ctx.lineTo(-12, -4); ctx.moveTo(6, 17); ctx.lineTo(6, -2); ctx.lineTo(12, -4); ctx.stroke(); ctx.restore();
  }
  fresh();
  return {
    dbg: () => ({ w: w, bag: bag, sx: SX, lip: lip(), lost: lost }),
    down(x, y) { if (!bag || bag.away || Math.abs(x - bag.x) > 75 || Math.abs(y - bag.y) > 85) return; held = true; ox = bag.x - x; oy = bag.y - y; },
    move(x, y) { if (!held || bag.away) return; bag.x = clamp(x + ox, 30, 360); bag.y = clamp(y + oy, lip() + BH / 2 - 14, VH - 50); if (bag.g > 0 && pour <= 0 && bag.x < SX - 75) send(); },
    up() { held = false; if (bag && bag.g > 0 && pour <= 0 && !under()) send(); },
    step(dt) {
      t += dt;
      if (bag && bag.away) { const tx = 70 + done.length % 5 * 15, ty = VH - 92 - Math.floor(done.length / 5) * 14, k = Math.min(1, dt * 13); bag.x += (tx - bag.x) * k; bag.y += (ty - bag.y) * k; if (Math.hypot(tx - bag.x, ty - bag.y) < 5) { done.push({ x: tx, y: ty, g: bag.g }); if (bag.g > DOSE - 2) good++; bag = null; if (n < BAGS) fresh(); } }
      if (pour > 0) {
        pour -= dt; const g = Math.min(DOSE, DOSE * dt / .45), ok = under() && bag.g < DOSE + .5 ? clamp(1.6 - Math.abs(bag.x - SX) / 25, 0, 1) : 0;
        if (ok) bag.g = Math.min(DOSE, bag.g + g * ok); const out = g * (1 - ok); lost += out;
        if (out > .02) for (let i = 0; i < 5; i++) spill.push([SX + (Math.random() + Math.random() - 1) * 62, lip() + 88 + (Math.random() + Math.random() - 1) * 26, rnd(.8, 2.3)]);
        if (pour <= 0) { note = !under() || bag.g < 1 ? '앗, 다 쏟았어요' : bag.g > DOSE - 2 ? '딱 15g! 쟁반으로' : '조금 샜어요'; if (n >= BAGS) end = 1.6; }
      } else if (n < BAGS) { w = Math.min(DOSE, w + DOSE * dt / T); if (w >= DOSE) { w = 0; n++; pour = .45; T = Math.max(1.5, 2.9 - n * .3); } }
      if (end > 0) { end -= dt; if (end < .9) send(); if (end <= 0) { packing({ good: good, lost: Math.round(lost) }); return; } }
      sub(!n && !pour ? '필터를 기계 밑에 대요' : note && (pour > 0 || w < 7) ? note : '중량이 15.0이 되면 떨어져요');
    },
    draw() {
      const y = top(), L1 = lip(); table(y + 226);
      spill.forEach(p => { ctx.fillStyle = '#4A2A1A'; ctx.fillRect(p[0], p[1], p[2], p[2]); });
      // 기계: 통, 몸통, 계기판, 깔때기
      ctx.beginPath(); ctx.moveTo(62, y - 46); ctx.lineTo(190, y - 46); ctx.quadraticCurveTo(188, y + 4, 156, y + 6); ctx.lineTo(96, y + 6); ctx.quadraticCurveTo(64, y + 4, 62, y - 46); ctx.fillStyle = '#C9CED6'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.ellipse(126, y - 46, 64, 7, 0, 0, 7); ctx.fillStyle = '#5A3A26'; ctx.fill(); ctx.stroke();
      box(34, y, 322, 232, 8, '#D5D9DE', 3); ctx.fillStyle = '#2F7F86'; ctx.fillRect(42, y + 12, 306, 20); text('intelligent separation machine', 195, y + 22.5, 13, '#fff');
      box(56, y + 48, 132, 160, 12, '#F6F5F2', 2.4); box(64, y + 56, 116, 144, 8, '#2F7F86');
      [['설정', DOSE.toFixed(1), '#FF5A5A'], ['중량', (pour > 0 ? DOSE : w).toFixed(1), '#5CF2B8'], ['횟수', String(n), '#FFD84A']].forEach((r, i) => { const yy = y + 78 + i * 35; text(r[0], 86, yy, 13, '#fff'); box(106, yy - 14, 66, 28, 4, '#17201F'); ctx.font = '700 21px ui-monospace,Menlo,monospace'; ctx.textAlign = 'right'; ctx.fillStyle = r[2]; ctx.fillText(r[1], 167, yy + 1); });
      disc(88, y + 184, 8, '#3FBF7F', 1.6); disc(122, y + 184, 8, '#F08A3C', 1.6); disc(156, y + 184, 8, '#D8443A', 1.6);
      if (pour > 0) { ctx.fillStyle = '#4A2A1A'; const to = under() ? bag.y - BH / 2 + 6 : L1 + 88; for (let i = 0; i < 34; i++) ctx.fillRect(SX + rnd(-11, 11), rnd(L1 - 8, to), 3, 3); }
      ctx.beginPath(); ctx.moveTo(SX - 40, y + 142); ctx.lineTo(SX + 40, y + 142); ctx.lineTo(SX + 18, L1); ctx.lineTo(SX - 18, L1); ctx.closePath(); ctx.fillStyle = '#AEB4BD'; ctx.fill(); ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = '#E7EAEE'; ctx.fillRect(SX - 40, y + 134, 80, 14); ctx.strokeStyle = INK; ctx.strokeRect(SX - 40, y + 134, 80, 14);
      // 쟁반과 필터 더미
      box(18, VH - 58, 172, 26, 8, '#B9A58C', 2.6); if (n < BAGS) for (let i = 2; i > 0; i--) { const h = home(); filter(h.x + i * 5, h.y + i * 5, 0); }
      done.forEach(d => filter(d.x, d.y, d.g, .82)); if (done.length) { box(76, VH - 54, 56, 22, 11, '#201C1A'); text(done.length + '개', 104, VH - 42.5, 13, '#fff'); }
      if (!done.length) put(me1, 70, VH - 146, 66, 93);
      if (bag) filter(bag.x, bag.y, bag.g);
    }
  };
}

/* 겉포장 꾸미기: 바탕 · 내 양 · 그리기 · 멘트 */
const PAPER = ['#FFFFFF', '#893224', '#2B2624', '#E9A0A0', '#F2C14E', '#7FA88F', '#7FA6D6'], PEN = ['#201C1A', '#FFFFFF', '#893224', '#E9707A', '#F2C14E', '#2C6E50', '#23408E'];
let P = null, packTab = 0;
const safe = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function packing(r) { P = { r: r, bg: 0, on: true, x: 100, y: 118, k: 1, ink: [], pen: 2, w: 4, say: '', sx: 100, sy: 52, sc: 0 }; packTab = 0; state = 'home'; packDraw(); packUI(); show('pack'); }
function pouch() {
  const k = COFFEE[bean], dark = ['#893224', '#2B2624'].indexOf(PAPER[P.bg]) >= 0, w = 92 * P.k, h = 130 * P.k, fs = Math.min(22, 168 / Math.max(1, P.say.length) * 1.08);
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 270" width="400" height="540"><defs><clipPath id="pc"><path d="M8 6H192V264H8z"/></clipPath></defs><path d="M8 6H192V264H8z" fill="' + PAPER[P.bg] + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><g clip-path="url(#pc)">' +
    (P.on ? sheepSvg(look).replace('<svg ', '<svg x="' + (P.x - w / 2) + '" y="' + (P.y - h / 2) + '" width="' + w + '" height="' + h + '" ') : '') +
    P.ink.map(l => '<path d="M' + l.p.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L') + (l.p.length < 2 ? 'l.1 0' : '') + '" fill="none" stroke="' + l.c + '" stroke-width="' + l.w + '" stroke-linecap="round" stroke-linejoin="round"/>').join('') +
    (P.say ? '<text x="' + P.sx + '" y="' + P.sy + '" text-anchor="middle" font-family="Pretendard Variable,Pretendard,-apple-system,Apple SD Gothic Neo,Noto Sans KR,sans-serif" font-weight="700" font-size="' + fs + '" fill="' + PEN[P.sc] + '">' + safe(P.say) + '</text>' : '') + '</g>' +
    '<path d="M9.500 24H190.500" stroke="' + (dark ? '#fff' : INK) + '" stroke-opacity=".35" stroke-width="1.200" stroke-dasharray="4 3"/><path d="M8 20l6 4-6 4z" fill="' + INK + '"/>' +
    '<path d="M9.500 206H190.500V262.500H9.500z" fill="#fff"/><path d="M9.500 206H190.500" stroke="' + INK + '" stroke-width="1.500"/><g font-family="Pretendard Variable,Pretendard,-apple-system,Apple SD Gothic Neo,Noto Sans KR,sans-serif" fill="#201C1A"><text x="18" y="224" font-size="12.500" font-weight="700">' + k[0] + '</text><text x="18" y="239" font-size="9.500" fill="#6B6560">' + k[2].slice(0, 3).join(', ') + '</text><text x="18" y="254" font-size="9.500" font-weight="700" fill="#893224">No Doubt</text><text x="182" y="254" font-size="9.500" text-anchor="end" fill="#6B6560">' + mem.who + ', 15g</text></g></svg>';
}
function packDraw() { $('pouch').innerHTML = pouch(); }
const dots = (list, on, key) => '<div class="line">' + list.map((c, i) => '<button class="dot' + (i === on ? ' on' : '') + '" data-' + key + '="' + i + '" style="background:' + c + '" aria-label="색 ' + (i + 1) + '"></button>').join('') + '</div>';
function packUI() {
  $('packTabs').innerHTML = ['바탕', '내 양', '그리기', '멘트'].map((n, i) => '<button data-i="' + i + '"' + (i === packTab ? ' class="on"' : '') + '>' + n + '</button>').join('');
  $('packOpts').innerHTML = [
    () => dots(PAPER, P.bg, 'bg'),
    () => '<div class="line"><button class="btn" data-act="on">' + (P.on ? '양 빼기' : '양 넣기') + '</button><button class="btn" data-act="less">작게</button><button class="btn" data-act="more">크게</button></div>',
    () => dots(PEN, P.pen, 'pen') + '<div class="line"><button class="btn' + (P.w === 4 ? ' on' : '') + '" data-act="thin">얇게</button><button class="btn' + (P.w === 9 ? ' on' : '') + '" data-act="thick">굵게</button><button class="btn" data-act="undo">되돌리기</button></div>',
    () => '<input id="say" maxlength="16" placeholder="멘트 적기" autocomplete="off" enterkeyhint="done" value="' + safe(P.say) + '">' + dots(PEN, P.sc, 'sc')
  ][packTab]();
}
$('packTabs').onclick = e => { const b = e.target.closest('button'); if (b) { packTab = +b.dataset.i; packUI(); } };
$('packOpts').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  ['bg', 'pen', 'sc'].forEach(k => { if (d[k] !== undefined) P[k] = +d[k]; });
  if (d.act === 'on') P.on = !P.on; if (d.act === 'less') P.k = Math.max(.5, P.k - .15); if (d.act === 'more') P.k = Math.min(1.7, P.k + .15);
  if (d.act === 'thin') P.w = 4; if (d.act === 'thick') P.w = 9; if (d.act === 'undo') P.ink.pop();
  packDraw(); packUI();
};
$('packOpts').addEventListener('input', e => { P.say = e.target.value; packDraw(); });
$('packOpts').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) e.target.blur(); });
let grab = null;
const onPouch = e => { const b = $('pouch').firstElementChild.getBoundingClientRect(); const k = Math.min(b.width / 200, b.height / 270); return [(e.clientX - b.left - b.width / 2) / k + 100, (e.clientY - b.top - b.height / 2) / k + 135]; };
$('pouch').addEventListener('pointerdown', e => {
  if (grab) return; e.preventDefault(); if (document.activeElement && document.activeElement.id === 'say') document.activeElement.blur(); const q = onPouch(e); grab = { id: e.pointerId, q: q }; try { $('pouch').setPointerCapture(e.pointerId); } catch (x) {}
  if (packTab === 2) { P.ink.push({ c: PEN[P.pen], w: P.w, p: [q] }); packDraw(); }
});
$('pouch').addEventListener('pointermove', e => {
  if (!grab || e.pointerId !== grab.id) return; const q = onPouch(e), dx = q[0] - grab.q[0], dy = q[1] - grab.q[1];
  if (packTab === 2) { if (Math.hypot(dx, dy) < 1.5) return; P.ink[P.ink.length - 1].p.push(q); }
  else if (packTab === 3) { P.sx = clamp(P.sx + dx, 20, 180); P.sy = clamp(P.sy + dy, 44, 200); }
  else { P.x = clamp(P.x + dx, 20, 180); P.y = clamp(P.y + dy, 40, 200); }
  grab.q = q; packDraw();
});
['pointerup', 'pointercancel'].forEach(t => $('pouch').addEventListener(t, e => { if (grab && e.pointerId === grab.id) grab = null; }));
$('packGo').onclick = () => finish({ title: '드립백 ' + P.r.good + '개 완성', sub: P.r.lost < 2 ? '한 톨도 안 흘렸어요' : '흘린 원두 ' + P.r.lost + 'g', line: mem.who + ' 님이 담은 ' + COFFEE[bean][0] + ' 드립백', notes: COFFEE[bean][2].slice(0, 3), cup: 'data:image/svg+xml,' + encodeURIComponent(pouch()) });

/* ───────── 고르기 ───────── */
$('cCtl').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b && b.dataset.k !== 'done' && state === 'cafe' && G.ctl) { e.preventDefault(); G.ctl(b.dataset.k); } });
$('cCtl').addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.dataset.k === 'done' && state === 'cafe') G.ctl('done'); });   // 화면이 바뀌는 버튼은 손을 뗄 때
/* ───────── 5. 노다웃 1945: 탄 원두 대왕까지 한 스테이지 (40초쯤) ─────────
   줄마다 [나오는 때(초), 종류, 가로 자리 0~1]. a 곧장 · b 흔들흔들 · c 멈춰서 쏨 · d 돌진 · e 상자(깨면 복주머니) */
const WAVES = [
  [.8, 'a', .3], [1.1, 'a', .5], [1.4, 'a', .7], [2.8, 'a', .75], [3.1, 'a', .5], [3.4, 'a', .25], [4.2, 'e', .5],
  [5.8, 'b', .25], [6.2, 'b', .25], [6.6, 'b', .25], [7.2, 'b', .75], [7.6, 'b', .75], [8, 'b', .75],
  [9.2, 'c', .3], [9.6, 'c', .7], [11, 'd', .2], [11.4, 'd', .5], [11.8, 'd', .8], [12.4, 'e', .35],
  [13.4, 'a', .1], [13.4, 'a', .3], [13.4, 'a', .5], [13.4, 'a', .7], [13.4, 'a', .9], [15, 'b', .2], [15.4, 'b', .8], [15.8, 'd', .5]
];
const KIND = { a: [2, 15], b: [3, 15], c: [9, 20], d: [4, 16], e: [12, 23] }, BOSS_AT = 19, BOSS_HP = 190;   // [체력, 크기]
const BAG = '<path d="M-7 -7Q-17 4-14 12Q-11 18 0 18T14 12Q17 4 7 -7z" fill="#C8483B" ' + L + '/><path d="M-9 -15Q0 -9 9 -15L7 -6Q0 -3-7 -6z" fill="#C8483B" ' + L + '/><path d="M-8 -6.500Q0 -3 8 -6.500" stroke="#F2C14E" stroke-width="3.200" fill="none" stroke-linecap="round"/><circle cx="0" cy="7" r="5.500" fill="#F2C14E"/><path d="M0 4V10M-3 7H3" stroke="#893224" stroke-width="1.800" stroke-linecap="round"/>';
const GIFT = img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -19 40 39" width="120" height="117">' + BAG + '</svg>');
function planeImg() {   // 내가 꾸민 양이 타요
  const w = WOOL[look.wool], h = HATS[look.hat], own = h && h[0] === '#';
  const head = SEASON.one(0, FACE[look.face], h && !own ? h : '', 'raw', DECO[look.deco || 0] + (own ? HAT[h.slice(1)] : '')).split('#C24531').join(w[0]).split('#D86A54').join(w[1]);
  return img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -66 120 120" width="360" height="360"><path d="M-9 32L-26 42Q-28 49-22 49H22Q28 49 26 42L9 32z" fill="#FFF8EC" ' + L + '/><path d="M-12 -6L-52 8Q-58 11-57 18T-50 24L-12 22zM12 -6L52 8Q58 11 57 18T50 24L12 22z" fill="#FFF8EC" ' + L + '/>' +
    '<path d="M-38 3.500L-31 1V23.500L-38 24zM38 3.500L31 1V23.500L38 24z" fill="#893224"/><path d="M0 -52Q17 -48 17 -16Q17 24 7 48Q0 52-7 48Q-17 24-17 -16Q-17 -48 0 -52z" fill="#893224" ' + L + '/><circle cx="0" cy="-52" r="4.500" fill="#F2C14E" ' + L + '/><g transform="translate(0 8)">' + head + '</g></svg>');
}
function bad(x, y, r, o, turn) {   // 탄 원두: 심술난 얼굴
  const k = r / 15; ctx.save(); ctx.translate(x, y); ctx.rotate(turn || 0); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, 0, 15, 14.5, 0, 0, 7); ctx.fillStyle = o ? '#9A7466' : '#4A3A34'; ctx.fill(); ctx.lineWidth = Math.max(1, 2.2 / k); ctx.strokeStyle = '#1F1513'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-1, -14); ctx.bezierCurveTo(-5, -10, 4, -9, 0, -5); ctx.lineWidth = 2 / Math.sqrt(k); ctx.stroke();
  [-5.5, 5.5].forEach(q => disc(q, 0, 3.8, '#fff')); [-4.8, 4.8].forEach(q => disc(q, .8, 1.7, '#1F1513'));
  ctx.lineWidth = 2.4; ctx.strokeStyle = '#1F1513'; ctx.beginPath(); ctx.moveTo(-10, -5.5); ctx.lineTo(-2, -2.5); ctx.moveTo(10, -5.5); ctx.lineTo(2, -2.5); ctx.stroke();
  ctx.lineWidth = 1.8; ctx.strokeStyle = '#F3E0C4'; ctx.beginPath(); ctx.moveTo(-3.5, 8.5); ctx.quadraticCurveTo(0, 5.5, 3.5, 8.5); ctx.stroke(); ctx.restore();
}
function crown(x, y) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(-32, 0); ctx.lineTo(-38, -34); ctx.lineTo(-17, -18); ctx.lineTo(0, -44); ctx.lineTo(17, -18); ctx.lineTo(38, -34); ctx.lineTo(32, 0); ctx.quadraticCurveTo(0, 9, -32, 0); ctx.fillStyle = '#F2C14E'; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke(); disc(0, -11, 5, '#C8483B'); ctx.restore(); }
function crate(f) { ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(Math.sin(f.t * 2) * .08); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.fillStyle = f.hit > 0 ? '#EBC99B' : '#D9A566'; ctx.fillRect(-22, -19, 44, 38); ctx.fillStyle = '#C48E4E'; ctx.fillRect(-22, -19, 44, 11); ctx.fillStyle = '#F3E0C4'; ctx.fillRect(-5, -19, 10, 38); ctx.strokeRect(-22, -19, 44, 38); put(GIFT, -10, -7, 20, 20); ctx.restore(); }
function Plane() {
  const pic = planeImg(), floor = () => VH - 120;
  let me = { x: 195, y: VH - 180, fire: 0, lv: 2, safe: 1.5 }, shots = [], foes = [], balls = [], gifts = [], puffs = [], boss = null, clock = 0, wave = 0, bombs = 2, lives = 3, over = 0, won = false, flash = 0, shake = 0, fx = null, fy = 0, moved = false, t = 0, word = '', wordT = 0;
  const say = (s, n) => { word = s; wordT = n; }, aim = o => Math.atan2(me.y - o.y, me.x - o.x), ball = (x, y, a, v) => balls.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v });
  const poof = (x, y, c, n, big) => { for (let i = 0; i < n; i++) { const a = rnd(0, 6.283), v = rnd(40, big ? 260 : 130); puffs.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rnd(3, big ? 12 : 7), c: c }); } };
  const hud = () => { sub('♥\uFE0E'.repeat(Math.max(0, lives)) || '앗!'); $('cCtl').innerHTML = '<button data-k="b" class="on"' + (bombs ? '' : ' style="opacity:.4"') + '>복주머니 터뜨리기 ' + bombs + '</button>'; };
  const kill = f => { f.dead = true; poof(f.x, f.y, f.k === 'e' ? '#D9A566' : '#4A3A34', 9); if (f.k === 'e') gifts.push({ x: f.x, y: f.y }); };
  const hurt = () => {
    if (me.safe > 0 || over) return; lives--; me.safe = 2; me.lv = Math.max(2, me.lv - 1); shake = .35; balls = []; poof(me.x, me.y, '#C24531', 12); hud();
    if (lives <= 0) { over = 1.3; poof(me.x, me.y, '#C24531', 20, true); say('아깝다!', 2); }
  };
  return {
    dbg: () => ({ me: me, foes: foes, balls: balls, boss: boss, clock: clock, lives: lives, gifts: gifts }),
    start() { hud(); say('밀어서 피해요', 2.2); },
    ctl() { if (!bombs || over) return; bombs--; flash = 1; shake = .4; balls = []; me.safe = Math.max(me.safe, 1); foes.forEach(f => { f.hp -= 25; if (f.hp <= 0 && !f.dead) kill(f); }); if (boss && boss.in) boss.hp -= 22; hud(); },
    down(x, y) { fx = x; fy = y; }, up() { fx = null; },
    move(x, y) { if (fx === null) return; me.x = clamp(me.x + (x - fx) * 1.25, 24, 366); me.y = clamp(me.y + (y - fy) * 1.25, 150, floor()); fx = x; fy = y; moved = true; },
    step(dt) {
      t += dt; if (wordT > 0) wordT -= dt;
      if (over > 0) {
        over -= dt; if (won && Math.random() < .25) poof(195 + rnd(-90, 90), VH * .27 + rnd(-50, 50), pick(['#4A3A34', '#F2C14E', '#C8483B']), 6, true);
        if (over <= 0) {
          const left = boss ? Math.max(1, Math.round(boss.hp / BOSS_HP * 100)) : 100;
          finish(won ? { title: '대왕을 물리쳤어요!', sub: '하트 ' + lives + '개 남기고 승리', line: '탄 원두 대왕을 물리친 조종사' } : { title: '아깝다!', sub: clock < BOSS_AT ? '대왕은 만나지도 못했어요' : '대왕 체력이 ' + left + '% 남았어요', line: '탄 원두 대왕과 싸우고 온 조종사' });
        }
        return;
      }
      clock += dt; if (me.safe > 0) me.safe -= dt; me.y = Math.min(me.y, floor()); me.fire -= dt;
      if (me.fire <= 0) { me.fire = .15; [[0], [-8, 8], [-14, 0, 14], [-20, -7, 7, 20]][me.lv - 1].forEach(x => shots.push({ x: me.x + x, y: me.y - 46, vx: x * (me.lv > 2 ? 2.2 : 0) })); }
      shots.forEach(b => { b.y -= 620 * dt; b.x += b.vx * dt; });
      while (wave < WAVES.length && WAVES[wave][0] <= clock) { const w = WAVES[wave++], k = KIND[w[1]], x = 30 + w[2] * 330; foes.push({ k: w[1], x: x, y: -30, hp: k[0], r: k[1], t: 0, x0: x, gun: .9 }); }
      if (clock >= BOSS_AT - 1.8 && !me.told) { me.told = true; say('대왕 등장!', 1.7); }
      if (clock >= BOSS_AT && !boss) boss = { x: 195, y: -90, r: 60, hp: BOSS_HP, t: 0, gun: 0, turn: 0, hit: 0 };
      foes.forEach(f => {
        f.t += dt; if (f.hit > 0) f.hit -= dt;
        if (f.k === 'a') f.y += 150 * dt;
        else if (f.k === 'b') { f.y += 115 * dt; f.x = f.x0 + Math.sin(f.t * 3) * 55; }
        else if (f.k === 'c') { if (f.t < 5) f.y += (VH * .24 - f.y) * 2 * dt; else f.y += 160 * dt; f.gun -= dt; if (f.gun <= 0 && f.t < 5) { f.gun = 1.35; const a = aim(f); ball(f.x, f.y + 12, a - .2, 185); ball(f.x, f.y + 12, a + .2, 185); } }
        else if (f.k === 'd') { if (f.t < 1.1) f.y += (VH * .2 - f.y) * 3 * dt; else { if (!f.vx && !f.vy) { const a = aim(f); f.vx = Math.cos(a) * 340; f.vy = Math.sin(a) * 340; } f.x += f.vx * dt; f.y += f.vy * dt; } }
        else f.y += 80 * dt;
        if (f.y > VH + 40 || f.x < -60 || f.x > 450) f.dead = true; else if (Math.hypot(f.x - me.x, f.y - me.y) < f.r + 9) hurt();
      });
      if (boss) {
        const b = boss, mad = b.hp < BOSS_HP * .45; b.t += dt; if (b.hit > 0) b.hit -= dt; b.y += (Math.max(200, VH * .28) - b.y) * 1.8 * dt; b.in = b.t > 1.4;
        if (b.in) {
          b.x = 195 + Math.sin((b.t - 1.4) * (mad ? 1.3 : .9)) * 95; b.gun -= dt; const p = Math.floor((b.t - 1.4) / 3) % 3;   // 3초마다 공격이 바뀌어요
          if (b.gun <= 0) {
            if (p === 0) { b.gun = mad ? .75 : 1; const a = aim(b); for (let i = -2; i <= 2; i++) ball(b.x, b.y + 30, a + i * .24, 195); }
            else if (p === 1) { b.gun = mad ? .8 : 1.1; b.turn += .22; for (let i = 0; i < 14; i++) ball(b.x, b.y, b.turn + i / 14 * 6.283, 150); }
            else { b.gun = mad ? .55 : .8; ball(b.x + rnd(-40, 40), b.y + 30, aim(b), 215); if (foes.length < 2) foes.push({ k: 'd', x: rnd(40, 350), y: -30, hp: 4, r: 16, t: 0 }); }
          }
          if (Math.hypot(b.x - me.x, b.y - me.y) < b.r + 8) hurt();
        }
      }
      shots.forEach(s => {
        for (const f of foes) if (!f.dead && Math.hypot(f.x - s.x, f.y - s.y) < f.r + 6) { s.dead = true; f.hp--; f.hit = .07; if (f.hp <= 0) kill(f); return; }
        if (boss && boss.in && Math.hypot(boss.x - s.x, boss.y - s.y) < boss.r + 4) { s.dead = true; boss.hp--; boss.hit = .06; }
      });
      balls.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; if (!over && Math.hypot(b.x - me.x, b.y - me.y) < 13) { b.dead = true; hurt(); } });
      gifts.forEach(g => { g.y += 95 * dt; g.x += (me.x - g.x) * .5 * dt; if (Math.hypot(g.x - me.x, g.y - me.y) < 42) { g.dead = true; if (me.lv < 4) me.lv++; else { bombs++; hud(); } poof(g.x, g.y, '#F2C14E', 10); } });
      if (boss && boss.hp <= 0 && !over) { won = true; over = 1.8; balls = []; foes.forEach(kill); gifts = []; shake = .8; flash = 1; poof(boss.x, boss.y, '#F2C14E', 40, true); boss = null; say('해냈다!', 2); }
      const live = o => !o.dead && o.y > -120 && o.y < VH + 60 && o.x > -60 && o.x < 450;
      shots = shots.filter(s => live(s) && s.y > -20); foes = foes.filter(f => !f.dead); balls = balls.filter(live); gifts = gifts.filter(live);
    },
    draw(dt) {
      ctx.save(); if (shake > 0) { shake -= dt; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) ctx.translate(rnd(-5, 5) * shake * 2, rnd(-5, 5) * shake * 2); }
      shots.forEach(s => { ctx.beginPath(); ctx.ellipse(s.x, s.y, 4.4, 6.6, 0, 0, 7); ctx.fillStyle = '#8E5A36'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke(); ctx.strokeStyle = '#F3E0C4'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(s.x, s.y - 4.5); ctx.lineTo(s.x, s.y + 4.5); ctx.stroke(); });
      gifts.forEach(g => put(GIFT, g.x - 20, g.y - 20, 40, 39));
      foes.forEach(f => { if (f.k === 'e') crate(f); else bad(f.x, f.y, f.r, f.hit > 0, f.k === 'd' && f.t < 1.1 ? Math.sin(f.t * 40) * .12 : 0); });
      if (boss) { bad(boss.x, boss.y, boss.r, boss.hit > 0, Math.sin(boss.t * 2) * .06); crown(boss.x, boss.y - boss.r + 7); box(75, 92, 240, 14, 7, '#fff', 2); const w = 236 * clamp(boss.hp / BOSS_HP, 0, 1); if (w > 10) box(77, 94, w, 10, 5, '#C2352B'); }
      if (lives > 0 && !(me.safe > 0 && Math.floor(me.safe * 12) % 2)) { put(pic, me.x - 51, me.y - 56, 102, 102); const p = Math.abs(Math.sin(t * 40)) * 17; ctx.strokeStyle = 'rgba(58,35,32,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(me.x - p, me.y - 45); ctx.lineTo(me.x + p, me.y - 45); ctx.stroke(); }
      balls.forEach(b => { disc(b.x, b.y, 6.5, '#C2352B'); ctx.lineWidth = 2.4; ctx.strokeStyle = '#fff'; ctx.stroke(); });
      puffs.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .94; p.vy *= .94; p.r *= Math.exp(-2.6 * dt); disc(p.x, p.y, p.r, p.c); }); puffs = puffs.filter(p => p.r > .9);
      if (!moved && clock < 3) { const x = me.x + Math.sin(t * 4) * 40; disc(x, me.y + 66, 11, '#fff', 2.4); }
      if (wordT > 0) { const w = word.length * 22 + 36; box(195 - w / 2, VH * .46, w, 50, 6, '#FFFCF4', 2.6); text(word, 195, VH * .46 + 26, 22, '#893224'); }
      ctx.restore(); if (flash > 0) { flash -= dt * 2.5; ctx.fillStyle = 'rgba(255,248,238,' + Math.max(0, flash) * .8 + ')'; ctx.fillRect(-OX / S, 0, W / S, VH); }
    }
  };
}

/* ───────── 6. 탄 원두 피하기: 닷지처럼 한 대 맞으면 끝, 버틴 시간이 기록 ───────── */
function faceImg(f) {   // 내가 꾸민 양의 얼굴만
  const w = WOOL[look.wool], h = HATS[look.hat], own = h && h[0] === '#';
  return img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -70 80 96" width="240" height="288">' + SEASON.one(0, FACE[f], h && !own ? h : '', 'raw', DECO[look.deco || 0] + (own ? HAT[h.slice(1)] : '')).split('#C24531').join(w[0]).split('#D86A54').join(w[1]) + '</svg>');
}
function Dodge() {
  const pic = faceImg(look.face), ouch = faceImg(4), TOP = 100, low = () => VH - 40;
  let me = { x: 195, y: VH * .55 }, beans = [], t = 0, over = 0, fx = null, fy = 0, moved = false, bits = [];
  const add = () => {   // 화면 밖 아무 데서나 나와 내 쪽으로
    const s = Math.floor(Math.random() * 4), x = s === 0 ? -14 : s === 1 ? 404 : rnd(0, 390), y = s === 2 ? TOP - 24 : s === 3 ? VH + 14 : rnd(TOP, VH), a = Math.atan2(me.y - y, me.x - x) + rnd(-.45, .45), v = rnd(.75, 1.25) * Math.min(200, 105 + t * 2.6);
    beans.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rnd(7, 10), a: rnd(0, 6), w: rnd(-3, 3) });
  };
  return {
    dbg: () => ({ me: me, beans: beans, t: t }),
    down(x, y) { fx = x; fy = y; }, up() { fx = null; },
    move(x, y) { if (fx === null || over) return; me.x = clamp(me.x + (x - fx) * 1.2, 20, 370); me.y = clamp(me.y + (y - fy) * 1.2, TOP + 20, low()); fx = x; fy = y; moved = true; },
    step(dt) {
      if (over > 0) { over -= dt; if (over <= 0) { const s = t.toFixed(1); finish({ title: s + '초 버텼어요', sub: t >= 25 ? '옛날에 좀 하셨죠?' : t >= 10 ? '몸놀림이 가벼워요' : '몸 풀기 끝, 한 판 더?', line: '탄 원두를 ' + s + '초 피한 양' }); } return; }
      t += dt; me.y = Math.min(me.y, low()); sub(t.toFixed(1) + '초');
      const want = t < 1 ? 0 : Math.min(60, 12 + (t - 1) * 1.1); if (beans.length < want && Math.random() < dt * 22) add();
      beans.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt; if (Math.hypot(b.x - me.x, b.y - me.y) < b.r + 9 && !over) { over = 1.1; for (let i = 0; i < 16; i++) { const a = rnd(0, 6.283), v = rnd(50, 200); bits.push({ x: me.x, y: me.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rnd(3, 7) }); } } });
      beans = beans.filter(b => b.x > -20 && b.x < 410 && b.y > TOP - 30 && b.y < VH + 20);
    },
    draw(dt) {
      beans.forEach(b => { ctx.globalAlpha = clamp((b.y - TOP + 24) / 24, 0, 1); bad(b.x, b.y, b.r, false, b.a); ctx.globalAlpha = 1; });
      const j = over > 0 ? Math.sin(over * 50) * 4 : 0; put(over > 0 ? ouch : pic, me.x - 24 + j, me.y - 40, 48, 57.6);
      bits.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.r *= Math.exp(-2.4 * dt); disc(p.x, p.y, p.r, '#C24531'); }); bits = bits.filter(p => p.r > .9);
      if (!moved && t < 4) disc(me.x + Math.sin(t * 4) * 40, me.y + 52, 11, '#fff', 2.4);
      const word = over > 0 ? '으악!' : t < 1.8 ? '밀어서 피해요' : ''; if (word) { const w = word.length * 22 + 36; box(195 - w / 2, VH * .34, w, 50, 6, '#FFFCF4', 2.6); text(word, 195, VH * .34 + 26, 22, '#893224'); }
    }
  };
}

const GAMES = [
  ['노다웃 타이쿤', '30초 동안 주문 받기', () => cafe(Tycoon(), '노다웃 타이쿤')],
  ['나만의 드립백', '기계로 담고 겉포장까지', () => { bagging = true; brewPick(); show('brewPick'); }],
  ['필터 브루잉', '드리퍼와 원두 골라 내리기', () => { bagging = false; brewPick(); show('brewPick'); }],
  ['라떼아트', '슬레이어로 추출하고 붓기', () => cafe(Espresso(), '에스프레소')],
  ['노다웃 1945', '비행기 타고 탄 원두 대왕 물리치기', () => cafe(Plane(), '노다웃 1945')],
  ['탄 원두 피하기', '한 대 맞으면 끝, 몇 초나 버틸까', () => cafe(Dodge(), '탄 원두 피하기')]
];
$('games').innerHTML = GAMES.map((g, i) => '<button data-i="' + i + '"><span><b>' + g[0] + '</b><small>' + g[1] + '</small></span><svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>').join('');
$('games').onclick = e => { const b = e.target.closest('button'); if (b) { redo = GAMES[+b.dataset.i][2]; redo(); } };
$('brewGo').onclick = () => bagging ? cafe(Bagging(), '드립백 담기') : cafe(Brew(), '필터 브루잉');
$('latteGo').onclick = () => cafe(Latte(), '라떼아트');
$('redo').onclick = () => redo();
requestAnimationFrame(frame);

/* ───────── 운세 카드를 사진 한 장으로 (폰 안에서만 만들어요, 서버로 안 보내요) ───────── */
let card = null;   // { url, file }
const loadPic = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
async function drawCard(rows) {
  const word = $('word').textContent, line = $('madeLine').textContent, name = $('luckName').textContent, cup = made.cup;
  const pics = await Promise.all([loadPic('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sheepSvg(look).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="552" height="780" '))), cup ? loadPic(cup) : null, document.fonts.load('700 20px Batang2', '노다웃').catch(() => 0)]);
  const W0 = 420, K = 3, c = document.createElement('canvas'), x = c.getContext('2d'), F = n => { x.font = '700 ' + n + 'px Batang2,"Apple SD Gothic Neo",serif'; };
  const fit = (t, n, w) => { F(n); return Math.min(n, n * w / x.measureText(t).width); };   // 늘 한 줄로, 길면 글자를 살짝 줄여요
  const M = W0 / 2, y0 = 212, yl = y0 + 34, yr = yl + 38, end = yr + rows.length * 42, H0 = end + 96;
  c.width = W0 * K; c.height = H0 * K; x.scale(K, K);
  x.fillStyle = '#F5F0E4'; x.fillRect(0, 0, W0, H0); x.fillStyle = '#FFFCF4'; x.fillRect(16, 16, W0 - 32, H0 - 32);
  x.lineWidth = 1.5; x.strokeStyle = INK; x.strokeRect(16, 16, W0 - 32, H0 - 32); x.lineWidth = 1; x.strokeStyle = '#C9A46A'; x.strokeRect(21, 21, W0 - 42, H0 - 42);
  const sh = 142, sw = sh * pics[0].width / pics[0].height, ch = cup ? Math.min(108, 108 * pics[1].height / pics[1].width) : 0, cw = cup ? ch * pics[1].width / pics[1].height : 0, left = (W0 - sw - (cup ? cw + 10 : 0)) / 2;
  x.drawImage(pics[0], left, 34, sw, sh); if (cup) x.drawImage(pics[1], left + sw + 10, 34 + sh - ch - 4, cw, ch);
  const say = (t, px, py, n, col, al) => { F(n); x.textAlign = al || 'center'; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(t, px, py); };
  say(name, M, 192, 14.5, '#6B6560'); say(word, M, y0 + 17, fit(word, 24, W0 - 76), '#201C1A'); say(line, M, yl + 15, fit(line, 14.5, W0 - 76), '#6B6560');
  rows.forEach((r, i) => { const y = yr + i * 42; x.fillStyle = '#E2D6BD'; x.fillRect(40, y, W0 - 80, 1); say(r[0], 40, y + 21, 17, '#893224', 'left'); say(r[1], 108, y + 21, fit(r[1], 15.5, W0 - 148), '#201C1A', 'left'); });
  x.fillStyle = '#E2D6BD'; x.fillRect(40, end, W0 - 80, 1);
  F(20); const tw = x.measureText(CHEER).width, fx = (W0 - tw - 38) / 2, fy = end + 40; say(CHEER, fx, fy, 20, '#893224', 'left');
  x.fillStyle = '#893224'; x.fillRect(fx + tw + 12, fy - 26, 26, 52); x.strokeStyle = 'rgba(255,248,236,.7)'; x.strokeRect(fx + tw + 14, fy - 24, 22, 48); ['노', '다', '웃'].forEach((t, i) => say(t, fx + tw + 25, fy - 14 + i * 14.5, 13, '#FFF8EC'));
  const url = c.toDataURL('image/png'), b = atob(url.split(',')[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return { url, file: new File([u], '2027_노다웃_운세.png', { type: 'image/png' }) };
}
const showPhoto = () => { $('photoPic').src = card.url; $('photo').hidden = false; };
$('photoX').onclick = () => { $('photo').hidden = true; };
$('save').onclick = async () => {
  if (!card) return;
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (ios && navigator.canShare && navigator.canShare({ files: [card.file] })) { try { await navigator.share({ files: [card.file] }); } catch (e) { if (e.name !== 'AbortError') showPhoto(); } return; }
  showPhoto();   // 공유 창이 없는 폰: 사진을 띄우고 꾹 눌러 저장
};
