var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function(e) {
    // only use click-toggle on small screens (hover works on desktop)
    if (!window.matchMedia('(max-width: 992px)').matches) return;

    e.preventDefault?.();

    this.classList.toggle("active");

    var panel = this.nextElementSibling;
    if (!panel || !panel.classList.contains('panel')) return;

    panel.classList.toggle('open');
  }); 
}

// close any open panel when clicking outside (mobile)
document.addEventListener('click', (e) => {
  if (!window.matchMedia('(max-width: 992px)').matches) return;
  var open = document.querySelector('.panel.open');
  if (!open) return;
  var accBtn = open.previousElementSibling;
  if (!open.contains(e.target) && !accBtn.contains(e.target)) {
    open.classList.remove('open');
    if (accBtn) accBtn.classList.remove('active');
  }
});

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active"); 
  });
}