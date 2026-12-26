(function () {
  var page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

  var utility = document.createElement('div');
  utility.className = 'utility-bar';
  utility.innerHTML =
    '<div class="utility-inner">' +
      '<div class="utility-contact"><span>Have a question?</span><a href="tel:+255754503054">0754 503054</a><a href="mailto:info@dsdd.or.tz">info@dsdd.or.tz</a></div>' +
      '<div class="utility-actions"><a href="admissions.html">Admissions</a><a class="utility-register" href="contact.html">Contact Us</a></div>' +
    '</div>';
  document.body.insertBefore(utility, document.body.firstChild);

  var header = document.querySelector('.site-header');
  var nav = document.querySelector('.nav');
  if (header && nav) {
    var toggle = document.createElement('button');
    toggle.className = 'nav-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    toggle.textContent = 'Menu';
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelector('.header-inner').appendChild(toggle);

    var links = [
      ['index.html', 'Home'],
      ['about.html', 'About Us'],
      ['academics.html', 'Academics'],
      ['admissions.html', 'Admissions'],
      ['contact.html', 'Contact']
    ];
    nav.innerHTML = links.map(function (item) {
      return '<a href="' + item[0] + '">' + item[1] + '</a>';
    }).join('');
    nav.innerHTML += '<div class="nav-more"><button type="button">More ▾</button><div class="nav-dropdown"><a href="campus-life.html">Campus Life</a><a href="results.html">Results</a><a href="gallery.html">Gallery</a></div></div>';

    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (link) {
      if (link.getAttribute('href') === page) link.classList.add('active');
    });
  }

  var footer = document.querySelector('.site-footer');
  if (footer) {
    var newsletter = document.createElement('section');
    newsletter.className = 'newsletter-strip';
    newsletter.innerHTML =
      '<div><strong>Subscribe to us!</strong><span>Receive school news and official updates.</span></div>' +
      '<form action="mailto:info@dsdd.or.tz" method="post" enctype="text/plain">' +
        '<label class="sr-only" for="newsletter-email">Email address</label>' +
        '<input id="newsletter-email" name="email" type="email" placeholder="Email address" required />' +
        '<button type="submit">Send</button>' +
      '</form>';
    footer.parentNode.insertBefore(newsletter, footer);

    footer.innerHTML =
      '<div class="footer-grid">' +
        '<div><strong>St. Joachim Boys&rsquo; Science (S5213)</strong><p>Catholic Diocese of Same science school in Kilimanjaro, Tanzania.</p><a class="footer-link" href="about.html">Learn More</a></div>' +
        '<div><strong>Our School</strong><a href="academics.html">Academics</a><a href="campus-life.html">Campus Life</a><a href="gallery.html">Gallery</a><a href="results.html">Results</a></div>' +
        '<div><strong>Quick Links</strong><a href="admissions.html">Admissions</a><a href="contact.html">Contact</a><a href="https://www.dioceseofsame.org/" target="_blank" rel="noopener">Diocese of Same</a></div>' +
        '<div><strong>Contact</strong><a href="tel:+255754503054">0754 503054</a><a href="tel:+255686169285">0686 169285</a><a href="mailto:info@dsdd.or.tz">info@dsdd.or.tz</a><p>P.O. Box 463, Same–Kilimanjaro</p></div>' +
      '</div>' +
      '<div class="footer-bottom">© ' + new Date().getFullYear() + ' St. Joachim Boys&rsquo; Science Secondary School (S5213)</div>';
  }
})();
