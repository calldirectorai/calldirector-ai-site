/* E&M Solutions: chat greeting bubble + hero "quick answer" entry point (CallDirector standard build) */
(function () {
  var WID = '51067584';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = '' +
    '#em-greet{position:fixed;right:24px;bottom:96px;z-index:999998;max-width:240px;background:#fff;color:#0F172A;border:1px solid #E2E8F0;border-radius:14px;box-shadow:0 10px 30px rgba(15,23,42,.18);padding:12px 34px 12px 14px;font:500 14px/1.4 Inter,system-ui,sans-serif;cursor:pointer;opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .35s,transform .35s}' +
    '#em-greet.on{opacity:1;transform:none;pointer-events:auto}' +
    '#em-greet b{display:block;font-weight:700;margin-bottom:2px}' +
    '#em-greet button{position:absolute;top:6px;right:6px;width:24px;height:24px;border:0;background:none;color:#64748B;font-size:18px;line-height:1;cursor:pointer;border-radius:6px}' +
    '#em-greet button:hover{background:#F1F5F9}' +
    '.em-ask{display:inline-flex;align-items:center;gap:8px;margin-top:14px;background:none;border:0;padding:0;color:#fff;font:600 15px/1.4 Inter,system-ui,sans-serif;cursor:pointer;text-decoration:underline;text-underline-offset:3px;text-decoration-color:rgba(249,115,22,.8)}' +
    '.em-ask:hover{color:#F97316}' +
    '@media(max-width:760px){#em-greet{right:16px;bottom:calc(150px + env(safe-area-inset-bottom))}[id^="ultra-fast-widget-bubble"]{bottom:calc(84px + env(safe-area-inset-bottom))!important}}' +
    (reduce ? '#em-greet{transition:none;transform:none}' : '');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function openChat() {
    var b = document.getElementById('ultra-fast-widget-bubble-' + WID) || document.querySelector('[id^="ultra-fast-widget-bubble"]');
    if (b) { b.click(); return true; }
    return false;
  }

  var g = document.createElement('div');
  g.id = 'em-greet'; g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0');
  g.setAttribute('aria-label', 'Open chat with E&M Solutions');
  g.innerHTML = '<b>Need a quick answer?</b>Ask me about HVAC, electrical or plumbing, or request a site visit.<button type="button" aria-label="Dismiss">&times;</button>';
  document.body.appendChild(g);

  var seen = false; try { seen = sessionStorage.getItem('emGreet') === '1'; } catch (e) {}
  function hide() { g.classList.remove('on'); try { sessionStorage.setItem('emGreet', '1'); } catch (e) {} }
  g.querySelector('button').addEventListener('click', function (e) { e.stopPropagation(); hide(); });
  g.addEventListener('click', function () { hide(); openChat(); });
  g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hide(); openChat(); } });
  if (!seen) {
    setTimeout(function () { g.classList.add('on'); }, 2500);
    setTimeout(function () { g.classList.remove('on'); }, 17500);
  }

  // Hero entry point on the home page (full-size hero only)
  var acts = document.querySelector('.hero:not(.hero-sm) .actions');
  if (acts) {
    var a = document.createElement('button');
    a.type = 'button'; a.className = 'em-ask'; a.setAttribute('data-open-chat', '');
    a.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg>Need a quick answer? Ask our assistant';
    a.addEventListener('click', function () { if (!openChat()) { g.classList.add('on'); } });
    acts.insertAdjacentElement('afterend', a);
  }
})();
