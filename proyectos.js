/*
 * ===== LABORATORIO: tus proyectos =====
 * Para sumar un proyecto, copiá un bloque { ... } y completalo.
 *
 *  titulo       → nombre del proyecto
 *  descripcion  → 1 a 3 oraciones
 *  tecnologias  → etiquetas que se muestran como "pills"
 *  web          → link al sitio funcionando ("" si no tiene: se oculta el botón)
 *  repo         → link al repositorio ("" si es privado: se oculta el botón)
 *  imagen       → captura de pantalla (ideal 1200×750, formato .webp)
 *                 Si la dejás vacía o no existe, se muestra una portada generada.
 *  estado       → opcional: "En desarrollo", "Terminado", etc.
 */
const PROYECTOS = [
    {
        titulo: "Cartas Arg",
        descripcion: "Juego online para jugar con amigos desde el navegador, inspirado en Cartas contra la Humanidad en versión argentina. Salas por invitación sin registro, mazos propios, cartas doradas, robo de cartas y modos como Sin juez y Versus.",
        tecnologias: ["Python", "Django", "Supabase", "Render"],
        web: "",   // ← pegá acá el link de Render
        repo: "https://github.com/AgusCharras/cartas",
        imagen: "img/proyectos/cartas-arg.webp",
        estado: "En desarrollo",
    },
    {
        titulo: "Laboratorio ACO",
        descripcion: "Simuladores interactivos para preparar el final de Arquitectura de Computadoras (UTN FRC): 32 temas de las 6 unidades, de sistemas de numeración y circuitos lógicos a Assembler y memorias. Incluye apunte teórico con autoevaluación y un simulador de finales con corrección automática.",
        tecnologias: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
        web: "https://aguscharras.github.io/AcoLab/",
        repo: "https://github.com/AgusCharras/AcoLab",
        imagen: "img/proyectos/laboratorio-aco.webp",
        estado: "En desarrollo",
    },
    {
        titulo: "CV web",
        descripcion: "Este sitio: CV personal con diseño propio, foto con filtro de color, fondo de degradés animados y aparición de secciones al hacer scroll. Optimizado para celular.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        web: "",
        repo: "https://github.com/AgusCharras/agustin_charras_cv",
        imagen: "img/proyectos/cv-web.webp",
        estado: "Terminado",
    },
];
