// cramnerd.com: small touches only. The site works fully without this file.
document.documentElement.classList.add('js')
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
}), { rootMargin: '0px 0px -8% 0px' }) : null
document.querySelectorAll('.rise').forEach(el => io ? io.observe(el) : el.classList.add('in'))
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear() })
// Close the phone menu after choosing a link.
document.querySelectorAll('.menu .sheet a').forEach(a => a.addEventListener('click', () => a.closest('details').removeAttribute('open')))
