document.addEventListener('DOMContentLoaded', function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  var pill = document.querySelector('.pill');

  /* Menu navigasi (mobile) */
  toggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  /* Muncul saat scroll */
  var observer = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }

  document.querySelectorAll('.reveal').forEach(function (el) {
    if (observer) {
      observer.observe(el);
    } else {
      el.classList.add('in-view');
    }
  });

  /* Efek ripple pada tombol */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.btn');
    if (!btn) return;

    var rect = btn.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height) * 1.2;
    var ripple = document.createElement('span');

    ripple.className = 'ripple';
    ripple.style.cssText =
      'width:' + size + 'px;' +
      'height:' + size + 'px;' +
      'left:' + (e.clientX - rect.left - size / 2) + 'px;' +
      'top:' + (e.clientY - rect.top - size / 2) + 'px';

    btn.appendChild(ripple);
    ripple.addEventListener('animationend', function () {
      ripple.remove();
    });
  });

  /* Gauge kedalaman: makin scroll makin dalam */
  var depth = document.getElementById('depth');

  function updateGauge() {
    var scrollable = document.documentElement.scrollHeight - innerHeight;
    var meters = scrollable > 0 ? (scrollY / scrollable) * 30 : 0;
    depth.textContent = Math.round(meters) + ' m';
    pill.classList.toggle('scrolled', scrollY > 12);
  }

  addEventListener('scroll', updateGauge, { passive: true });
  updateGauge();

  /* Slideshow hero */
  var slides = document.querySelectorAll('.slide');
  var current = 0;

  if (slides.length > 1) {
    setInterval(function () {
      slides[current].classList.remove('on');
      current = (current + 1) % slides.length;
      slides[current].classList.add('on');
    }, 5000);
  }

  /* Gelembung */
  var bubbles = document.querySelector('.bubbles');

  if (bubbles && !calm) {
    for (var n = 0; n < 12; n++) {
      var size = 6 + Math.random() * 16;
      var bubble = document.createElement('i');

      bubble.style.cssText =
        'left:' + Math.random() * 100 + '%;' +
        'width:' + size + 'px;' +
        'height:' + size + 'px;' +
        'animation-duration:' + (8 + Math.random() * 10) + 's;' +
        'animation-delay:-' + Math.random() * 12 + 's';

      bubbles.appendChild(bubble);
    }
  }
});