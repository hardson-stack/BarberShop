// Scroll reveals, with a gentle stagger for the service rows
var els = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        var i = Array.prototype.indexOf.call(els, e.target);
        e.target.style.transitionDelay = (i % 5) * 0.12 + 's';
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  els.forEach(function (el) { io.observe(el); });
} else {
  els.forEach(function (el) { el.classList.add('in'); });
}
// Use the real photo if hero.jpg exists, otherwise keep the line-art
var hero = document.getElementById('top');
var probe = new Image();
probe.onload = function () { hero.classList.add('has-photo'); };
probe.src = 'hero.jpg';
// Soft light that follows the pointer in the hero
hero.addEventListener('pointermove', function (e) {
  var r = hero.getBoundingClientRect();
  hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
  hero.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
});