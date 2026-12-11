// Año automático en el footer
document.getElementById("anio").textContent = new Date().getFullYear();

const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const conMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Aparición de elementos al hacer scroll
const revelables = document.querySelectorAll(".revelar");
if ("IntersectionObserver" in window && !sinMovimiento) {
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.15 });
    revelables.forEach((el, i) => {
        el.style.transitionDelay = `${(i % 4) * 80}ms`;
        observador.observe(el);
    });
} else {
    revelables.forEach((el) => el.classList.add("visible"));
}

if (conMouse && !sinMovimiento) {
    // Resplandor del hero que sigue al mouse
    const hero = document.querySelector(".hero");
    hero.addEventListener("mousemove", (e) => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
        hero.style.setProperty("--my", `${e.clientY - r.top}px`);
    });

    // Inclinación 3D de la card de la foto
    const card = document.querySelector("[data-tilt]");
    card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });

    // Brillo que sigue al mouse dentro de las tarjetas
    document.querySelectorAll(".bloque, .estudio").forEach((el) => {
        el.addEventListener("mousemove", (e) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty("--x", `${e.clientX - r.left}px`);
            el.style.setProperty("--y", `${e.clientY - r.top}px`);
        });
    });
}
