// cramnerd.com/join: sends a school's application to CramNerd's server (public function apply_to_join; the publishable key
// only lets it call that). The server checks every field, refuses repeats from the same phone or e-mail within a day and
// limits applications per hour. Nothing is kept in the browser.
(function () {
  var URL_ = 'https://xswsjedyarmpkfnbztnk.supabase.co'
  var KEY = 'sb_publishable_5SVeZ8wySWpLIxYd1hvNYA_vFZHBB99'
  var form = document.getElementById('join'), msg = document.getElementById('msg'), send = document.getElementById('send')
  if (!form) return
  function v(id) { return (document.getElementById(id).value || '').trim() }
  function say(text, ok) { msg.textContent = text; msg.className = 'msg ' + (ok ? 'ok' : 'err') }
  form.addEventListener('submit', function (e) {
    e.preventDefault()
    if (v('website')) { say('Thank you. We will call you soon.', true); return }   // a bot filled the hidden field
    var need = [['school_name', 'the school name'], ['town', 'the town'], ['region', 'the region'], ['level', 'the level'],
                ['contact_name', 'your name'], ['contact_role', 'your role'], ['phone', 'a phone number']]
    for (var i = 0; i < need.length; i++) if (!v(need[i][0])) { say('Please add ' + need[i][1] + '.'); document.getElementById(need[i][0]).focus(); return }
    var digits = v('phone').replace(/\D/g, '')
    if (!/^(0\d{9}|233\d{9}|\d{9})$/.test(digits)) { say('Please check the phone number (10 digits, e.g. 024 000 0000).'); return }
    var learners = v('learners').replace(/\D/g, '')
    send.disabled = true; say('Sending…', true)
    fetch(URL_ + '/rest/v1/rpc/apply_to_join', {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p: { school_name: v('school_name'), town: v('town'), region: v('region'), level: v('level'),
        learners: learners, contact_name: v('contact_name'), contact_role: v('contact_role'), phone: v('phone'),
        email: v('email'), message: v('message') } })
    }).then(function (r) { return r.json() }).then(function (res) {
      if (res && res.ok) {
        form.reset()
        say(res.already ? "We already have your application. We'll call you soon." : "Thank you! We'll call you within two working days.", true)
      } else if (res && res.error === 'phone') { say('Please check the phone number (10 digits, e.g. 024 000 0000).') }
      else if (res && res.error === 'busy') { say('Lots of schools are applying right now. Please try again in an hour, or e-mail cramnerd@devofori.com.') }
      else { say('Some details look wrong. Please check the form, or e-mail cramnerd@devofori.com.') }
      send.disabled = false
    }).catch(function () { say("Couldn't send. Check your connection and try again, or e-mail cramnerd@devofori.com."); send.disabled = false })
  })
})()
