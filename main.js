const bars = document.getElementById("bars");
const menu = document.getElementById("navbarPrincipal");
const salirNavbar = document.getElementById("xbars");
const fondo = document.getElementById("negro")

bars.addEventListener("click", () => {
    menu.classList.remove("desaparecer_navbar");
    menu.classList.add("aparecer_navbar")
    fondo.classList.remove("hidden")
    fondo.classList.add("fondo_ad")
    fondo.classList.remove("fondo_des")
})

salirNavbar.addEventListener("click", () => {
    menu.classList.remove("aparecer_navbar")
    menu.classList.add("desaparecer_navbar")
    fondo.classList.add("hidden")
    fondo.classList.remove("fondo_ad")
    fondo.classList.add("fondo_des")
})

function reveal() {
    const reveals = document.querySelectorAll('.animacion');

    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 5; // Ajusta este valor para controlar cuándo se revela

        if (revealTop < windowHeight - revealPoint) {
            reveal.classList.add('active');
        } else {
            reveal.classList.remove('active');
        }
    });
}
window.addEventListener('scroll', reveal);