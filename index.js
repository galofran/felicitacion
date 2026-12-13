// =========================================================================
// 1. DATOS DEL EMBARAZO (Edita aquí cada semana y haz commit en GitHub)
// =========================================================================
// Consejo para fotos: crea una carpeta llamada "fotos" en tu repo de GitHub
// y pon rutas como "fotos/semana12-eco.jpg".
// Consejo para vídeos: sube el vídeo a YouTube en modo "Oculto" y pega la URL
// en formato embed: "https://www.youtube.com/embed/ID_DEL_VIDEO"

const datosSemanas = [
    {
        semana: 8,
        titulo: "¡La gran noticia!",
        fecha: "Octubre 2026",
        tamano: "🫐 Como un arándano",
        descripcion: "Aquí empezó esta aventura. Fuimos a la primera revisión y escuchamos su corazón latir por primera vez. ¡No podíamos creerlo!",
        fotos: [
            {
                url: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80",
                pie: "Soñando con el futuro"
            }
        ],
        videoUrl: "" // Déjalo vacío si esa semana no hay vídeo
    },
    {
        semana: 12,
        titulo: "Primera ecografía importante",
        fecha: "Noviembre 2026",
        tamano: "🍋 Como una lima",
        descripcion: "Ya se mueve muchísimo aunque todavía no lo notemos. Todo va de maravilla y mamá se encuentra cada día con más energía.",
        fotos: [
            {
                url: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=600&q=80",
                pie: "Creciendo poco a poco"
            }
        ],
        videoUrl: ""
    },
    {
        semana: 16,
        titulo: "Ya se empieza a notar la barriguita",
        fecha: "Diciembre 2026",
        tamano: "🥑 Como un aguacate",
        descripcion: "Esta semana compartimos la noticia con toda la familia. ¡Qué ilusión leer vuestros mensajes desde tan lejos!",
        fotos: [
            {
                url: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=600&q=80",
                pie: "Semana 16 en familia"
            }
        ],
        videoUrl: ""
    }
];

// Sugerencias iniciales de ejemplo (las nuevas se suman desde el formulario)
const sugerenciasIniciales = [
    { autor: "Papá y Mamá", nombre: "Sofía / Mateo", motivo: "¡Queremos escuchar vuestras ideas!" }
];

// =========================================================================
// 2. LÓGICA DE LA APLICACIÓN
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // --- A. Pantalla sorpresa inicial ---
    const pantallaSorpresa = document.getElementById("pantalla-sorpresa");
    const contenidoPrincipal = document.getElementById("contenido-principal");
    const btnAbrir = document.getElementById("btn-abrir-sorpresa");

    btnAbrir.addEventListener("click", () => {
        pantallaSorpresa.classList.add("oculto");
        contenidoPrincipal.classList.remove("oculto");
    });

    // --- B. Navegación por pestañas ---
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            tabContents.forEach(c => c.classList.add("oculto"));

            btn.classList.add("active");
            const destino = document.getElementById(btn.dataset.tab);
            destino.classList.remove("oculto");
        });
    });

    // --- C. Selector y renderizado de semanas ---
    const selectSemana = document.getElementById("select-semana");
    const contenedorPills = document.getElementById("botones-semanas");

    function cargarControlesSemanas() {
        datosSemanas.forEach((item, index) => {
            // Opción en el desplegable
            const option = document.createElement("option");
            option.value = index;
            option.textContent = `Semana ${item.semana} - ${item.titulo}`;
            selectSemana.appendChild(option);

            // Botón píldora
            const pill = document.createElement("button");
            pill.className = "pill-btn";
            pill.textContent = `Sem. ${item.semana}`;
            pill.dataset.index = index;
            pill.addEventListener("click", () => mostrarSemana(index));
            contenedorPills.appendChild(pill);
        });

        // Mostrar por defecto la última semana registrada
        const ultimaSemanaIndex = datosSemanas.length - 1;
        mostrarSemana(ultimaSemanaIndex);
    }

    function mostrarSemana(index) {
        const data = datosSemanas[index];
        if (!data) return;

        // Actualizar selector y botones activos
        selectSemana.value = index;
        document.querySelectorAll(".pill-btn").forEach((btn, i) => {
            btn.classList.toggle("active", i === Number(index));
        });

        // Rellenar textos
        document.getElementById("semana-numero").textContent = `Semana ${data.semana}`;
        document.getElementById("semana-titulo").textContent = data.titulo;
        document.getElementById("semana-fecha").textContent = data.fecha;
        document.getElementById("semana-tamano").textContent = data.tamano;
        document.getElementById("semana-descripcion").textContent = data.descripcion;

        // Rellenar galería de fotos
        const galeria = document.getElementById("galeria-fotos");
        galeria.innerHTML = "";
        data.fotos.forEach(foto => {
            const figure = document.createElement("figure");
            figure.className = "foto-item";
            figure.innerHTML = `
                <img src="${foto.url}" alt="${foto.pie}" loading="lazy">
                <figcaption>${foto.pie}</figcaption>
            `;
            galeria.appendChild(figure);
        });

        // Mostrar u ocultar vídeo
        const contenedorVideo = document.getElementById("contenedor-video");
        const iframeVideo = document.getElementById("iframe-video");
        if (data.videoUrl && data.videoUrl.trim() !== "") {
            iframeVideo.src = data.videoUrl;
            contenedorVideo.classList.remove("oculto");
        } else {
            iframeVideo.src = "";
            contenedorVideo.classList.add("oculto");
        }
    }

    selectSemana.addEventListener("change", (e) => {
        mostrarSemana(e.target.value);
    });

    cargarControlesSemanas();

    // --- D. Sugerencias de nombres ---
    // NOTA: Actualmente guarda en localStorage del navegador.
    // Para que todos los familiares vean las sugerencias de los demás en tiempo real,
    // aquí es donde conectarías Firebase Firestore o Supabase.
    const formNombres = document.getElementById("form-nombres");
    const listaNombresEl = document.getElementById("lista-nombres");
    const contadorNombresEl = document.getElementById("contador-nombres");
    const avisoGuardado = document.getElementById("aviso-guardado");

    let sugerencias = JSON.parse(localStorage.getItem("sugerencias_bebe")) || sugerenciasIniciales;

    function renderizarSugerencias() {
        listaNombresEl.innerHTML = "";
        contadorNombresEl.textContent = `${sugerencias.length} ${sugerencias.length === 1 ? "idea" : "ideas"}`;

        sugerencias.slice().reverse().forEach(item => {
            const div = document.createElement("div");
            div.className = "sugerencia-item";
            div.innerHTML = `
                <div class="sugerencia-top">
                    <span class="sugerencia-nombre">${escaparHTML(item.nombre)}</span>
                    <span class="sugerencia-autor">Por: ${escaparHTML(item.autor)}</span>
                </div>
                ${item.motivo ? `<p class="sugerencia-motivo">${escaparHTML(item.motivo)}</p>` : ""}
            `;
            listaNombresEl.appendChild(div);
        });
    }

    formNombres.addEventListener("submit", (e) => {
        e.preventDefault();

        const autor = document.getElementById("familiar-nombre").value.trim();
        const nombre = document.getElementById("bebe-nombre").value.trim();
        const motivo = document.getElementById("bebe-motivo").value.trim();

        if (!autor || !nombre) return;

        sugerencias.push({ autor, nombre, motivo });
        localStorage.setItem("sugerencias_bebe", JSON.stringify(sugerencias));

        renderizarSugerencias();
        formNombres.reset();

        avisoGuardado.classList.remove("oculto");
        setTimeout(() => avisoGuardado.classList.add("oculto"), 3500);
    });

    // Función básica de seguridad para evitar inyección de HTML en los comentarios
    function escaparHTML(texto) {
        const div = document.createElement("div");
        div.textContent = texto;
        return div.innerHTML;
    }

    renderizarSugerencias();
});