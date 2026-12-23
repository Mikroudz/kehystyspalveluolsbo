//
//    Toggle Mobile Navigation
//
const navbarMenu = document.querySelector("#navigation #navbar-menu");
const hamburgerMenu = document.querySelector("#navigation .hamburger-menu");

if (navbarMenu && hamburgerMenu) {
    hamburgerMenu.addEventListener('click', function () {
        const isOpen = navbarMenu.classList.toggle("open");
        hamburgerMenu.classList.toggle("clicked", isOpen);
        hamburgerMenu.setAttribute("aria-expanded", String(isOpen));
    });
}

//
//    Add a border/background to the navigation after scrolling
//
let ticking = false;
function updateScrollState() {
    document.body.classList.toggle("scroll", window.scrollY > 100);
    ticking = false;
}

window.addEventListener("scroll", function () {
    if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
    }
}, { passive: true });

updateScrollState();
