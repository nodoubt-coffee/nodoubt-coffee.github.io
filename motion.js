/* 노다웃 매장 도구 · 움직임 (style.css의 '움직임'과 짝)
   - 탭·필터에서 고른 표시가 미끄러지듯 따라가요
   - <details> 접힌 칸이 그 자리에서 부드럽게 펼쳐지고 접혀요
   이 파일이 없어도 화면은 예전처럼 그대로 돌아가요. */
(function () {
  'use strict';
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 아이폰 사파리에서 :active(눌림)가 바로 보이게
  document.addEventListener('touchstart', function () {}, { passive: true });

  /* 1. 미끄러지는 표시 */
  var GROUPS = '.ptabs, .seg, #nav, .view-toggle, .admin-tab';
  var ACTIVE = ':scope > button:is(.on, .active, [aria-pressed="true"], [aria-selected="true"])';
  var last = new WeakMap();

  function place(box, animate) {
    if (!box.offsetWidth) return;
    var on = box.querySelector(ACTIVE);
    var ind = box.querySelector(':scope > .slide-ind');
    if (!on) { if (ind) ind.style.opacity = '0'; return; }
    if (!ind) {
      if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      ind = document.createElement('span');
      ind.className = 'slide-ind still';
      ind.setAttribute('aria-hidden', 'true');
      box.prepend(ind);
      box.classList.add('has-slide');
      animate = false;
    }
    var pos = [on.offsetLeft, on.offsetTop, on.offsetWidth, on.offsetHeight].join();
    if (last.get(box) === pos) return;
    last.set(box, pos);
    ind.classList.toggle('still', !animate || still);
    ind.style.opacity = '';
    ind.style.width = on.offsetWidth + 'px';
    ind.style.height = on.offsetHeight + 'px';
    ind.style.transform = 'translate(' + on.offsetLeft + 'px,' + on.offsetTop + 'px)';
    if (!animate) { ind.offsetWidth; ind.classList.remove('still'); }
  }

  var queued = false;
  function syncAll(animate) {
    document.querySelectorAll(GROUPS).forEach(function (box) { place(box, animate); });
  }
  function soon() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; syncAll(true); });
  }
  new MutationObserver(soon).observe(document.documentElement, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['class', 'aria-pressed', 'aria-selected', 'hidden']
  });
  var reflow = function () { document.querySelectorAll(GROUPS).forEach(function (b) { last.delete(b); }); syncAll(false); };
  window.addEventListener('resize', reflow);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reflow);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { syncAll(false); });
  else syncAll(false);

  /* 2. 접힌 칸 펼치기 */
  document.addEventListener('click', function (e) {
    var sum = e.target.closest && e.target.closest('summary');
    if (!sum || still || !sum.animate) return;
    var d = sum.parentElement;
    if (!d || d.tagName !== 'DETAILS' || sum !== d.querySelector(':scope > summary')) return;
    e.preventDefault();
    var from = d.offsetHeight;
    var opening = d._anim ? d._closing : !d.open;
    if (d._anim) { d._anim.onfinish = null; d._anim.cancel(); }
    d._closing = !opening;
    d.classList.add('anim');
    if (opening) d.open = true;
    var cs = getComputedStyle(d);
    var closed = sum.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) +
      parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
    var to = opening ? d.offsetHeight : closed;
    var a = d.animate({ height: [from + 'px', to + 'px'] },
      { duration: opening ? 320 : 240, easing: 'cubic-bezier(.22,1,.36,1)' });
    d._anim = a;
    // 안쪽 내용은 살짝 내려오며 나타남
    if (opening) [].forEach.call(d.children, function (c) {
      if (c !== sum) c.animate({ opacity: [0, 1], transform: ['translateY(-6px)', 'none'] },
        { duration: 260, delay: 40, easing: 'ease-out', fill: 'backwards' });
    });
    a.onfinish = function () {
      if (!opening) d.open = false;
      d.classList.remove('anim');
      d._anim = null;
    };
    a.oncancel = function () { d.classList.remove('anim'); };
  });
})();
