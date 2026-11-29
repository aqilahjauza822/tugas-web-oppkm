
// Menandai halaman yang sedang dibuka
const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }
});

// Animasi ketika bagian intro muncul
const intro = document.querySelector(".intro");

if (intro) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                intro.classList.add("show");
            }
        });
    }, {
        threshold: 0.2
    });

    observer.observe(intro);
}
