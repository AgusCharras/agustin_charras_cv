// ===== Laboratorio: arma las tarjetas a partir de proyectos.js =====
function crearTarjeta(p) {
    const art = document.createElement("article");
    art.className = "proyecto revelar";

    // Vista previa (captura o portada generada si no hay imagen)
    const media = document.createElement(p.web ? "a" : "div");
    media.className = "proyecto-media";
    if (p.web) {
        media.href = p.web;
        media.target = "_blank";
        media.rel = "noopener";
        media.setAttribute("aria-label", `Abrir ${p.titulo}`);
    }
    const portada = document.createElement("div");
    portada.className = "proyecto-portada";
    portada.innerHTML = `<span class="brush"></span>`;
    portada.querySelector("span").textContent = p.titulo;
    media.appendChild(portada);

    if (p.imagen) {
        const img = new Image();
        img.src = p.imagen;
        img.alt = `Vista previa de ${p.titulo}`;
        img.loading = "lazy";
        img.width = 1200;
        img.height = 750;
        img.onerror = () => img.remove(); // si la imagen no existe, queda la portada
        media.appendChild(img);
    }
    if (p.estado) {
        const estado = document.createElement("span");
        estado.className = "proyecto-estado";
        estado.textContent = p.estado;
        media.appendChild(estado);
    }

    // Texto
    const cuerpo = document.createElement("div");
    cuerpo.className = "proyecto-cuerpo";

    const h3 = document.createElement("h3");
    h3.textContent = p.titulo;
    const desc = document.createElement("p");
    desc.textContent = p.descripcion;

    const tags = document.createElement("ul");
    tags.className = "proyecto-tags";
    (p.tecnologias || []).forEach((t) => {
        const li = document.createElement("li");
        li.textContent = t;
        tags.appendChild(li);
    });

    const links = document.createElement("div");
    links.className = "proyecto-links";
    if (p.web) links.insertAdjacentHTML("beforeend", `<a class="btn btn-primario btn-chico" target="_blank" rel="noopener">Ver web ↗</a>`);
    if (p.repo) links.insertAdjacentHTML("beforeend", `<a class="btn btn-secundario btn-chico" target="_blank" rel="noopener"><i class="devicon-github-original"></i> Repositorio</a>`);
    const [a1, a2] = links.querySelectorAll("a");
    if (p.web) a1.href = p.web;
    if (p.repo) (p.web ? a2 : a1).href = p.repo;

    cuerpo.append(h3, desc, tags, links);
    art.append(media, cuerpo);
    return art;
}

const lista = document.getElementById("lista-proyectos");
if (lista && typeof PROYECTOS !== "undefined") {
    PROYECTOS.forEach((p) => lista.appendChild(crearTarjeta(p)));
}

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
    document.querySelectorAll(".bloque, .estudio, .proyecto").forEach((el) => {
        el.addEventListener("mousemove", (e) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty("--x", `${e.clientX - r.left}px`);
            el.style.setProperty("--y", `${e.clientY - r.top}px`);
        });
    });
}
