/* CramNerd admissions on a school's own website.
   Paste where the form should appear (the school code is in Admissions › Setup & form › Your website):
     <div data-cramnerd-school="your-code"></div>
     <script src="https://cramnerd.com/embed.js" async></script>
   It adds CramNerd's application form in a frame that grows with the form. The form shows itself only on the
   websites the school listed; anywhere else it offers a link to open it on CramNerd. No cookies, no tracking. */
(function () {
  var me = document.currentScript, origin;
  try { origin = new URL(me && me.src ? me.src : 'https://cramnerd.com/embed.js').origin; } catch (e) { origin = 'https://cramnerd.com'; }
  function mount(box) {
    if (box.getAttribute('data-cramnerd-ready')) return;
    var slug = (box.getAttribute('data-cramnerd-school') || '').toLowerCase();
    if (!/^[a-z0-9-]{2,40}$/.test(slug)) return;
    var f = document.createElement('iframe');
    f.src = origin + '/apply?school=' + encodeURIComponent(slug) + '&embed=1';
    f.title = 'Apply for admission';
    f.loading = 'lazy';
    f.setAttribute('referrerpolicy', 'origin');
    f.style.cssText = 'display:block;width:100%;min-height:640px;border:0;background:transparent';
    box.setAttribute('data-cramnerd-ready', '1');
    box.appendChild(f);
  }
  function all() { var b = document.querySelectorAll('[data-cramnerd-school]'); for (var i = 0; i < b.length; i++) mount(b[i]); }
  window.addEventListener('message', function (e) {
    if (e.origin !== origin || !e.data || e.data.cramnerd !== 'apply-height') return;
    var frames = document.querySelectorAll('[data-cramnerd-school] iframe');
    for (var i = 0; i < frames.length; i++) if (frames[i].contentWindow === e.source) frames[i].style.height = Math.min(8000, Math.max(300, e.data.h | 0)) + 'px';
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
})();
