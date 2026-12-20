// =========================================================================
// 1. CONFIGURACIÓN DE SUPABASE
// =========================================================================
const SUPABASE_URL = "https://ceysbtllhojtcbrchchm.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_NZfnLawI1QLaYP-0eZ9xQA_t_YUgKlB"; // La clave sb_publishable_... de API Keys

const TABLA_NOMBRES = "sugerencias_nombres";
const TABLA_VOTOS = "votos_genero";

const headersSupabase = {
    "apikey": SUPABASE_ANON_KEY,
    "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json"
};

// =========================================================================
// 2. DATOS DEL EMBARAZO (Edita aquí cada semana y haz commit en GitHub)
// =========================================================================
// Consejo para fotos: crea una carpeta llamada "fotos" en tu repo de GitHub
// y pon rutas como "fotos/semana12-eco.jpg".
// Consejo para vídeos: sube el vídeo a YouTube en modo "Oculto" y pega la URL
// en formato embed: "https://www.youtube.com/embed/ID_DEL_VIDEO"

// Fecha prevista de parto confirmada, formato AAAA-MM-DD. Vacía = estimación desde el diario.
const FECHA_PREVISTA_PARTO = "";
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

// =========================================================================
// 3. LÓGICA DE LA APLICACIÓN
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {

    // Función auxiliar para evitar inyección de HTML en textos enviados por usuarios
    function escaparHTML(texto) {
        const div = document.createElement("div");
        div.textContent = texto;
        return div.innerHTML;
    }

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
            const option = document.createElement("option");
            option.value = index;
            option.textContent = `Semana ${item.semana} - ${item.titulo}`;
            selectSemana.appendChild(option);

            const pill = document.createElement("button");
            pill.className = "pill-btn";
            pill.textContent = `Sem. ${item.semana}`;
            pill.dataset.index = index;
            pill.addEventListener("click", () => mostrarSemana(index));
            contenedorPills.appendChild(pill);
        });

        const ultimaSemanaIndex = datosSemanas.length - 1;
        mostrarSemana(ultimaSemanaIndex);
    }

    function mostrarSemana(index) {
        const data = datosSemanas[index];
        if (!data) return;

        selectSemana.value = index;
        document.querySelectorAll(".pill-btn").forEach((btn, i) => {
            btn.classList.toggle("active", i === Number(index));
        });

        document.getElementById("semana-numero").textContent = `Semana ${data.semana}`;
        document.getElementById("semana-titulo").textContent = data.titulo;
        document.getElementById("semana-fecha").textContent = data.fecha;
        document.getElementById("semana-tamano").textContent = data.tamano;
        document.getElementById("semana-descripcion").textContent = data.descripcion;

        const galeria = document.getElementById("galeria-fotos");
        galeria.innerHTML = "";
        data.fotos.forEach(foto => {
            const figure = document.createElement("figure");
            figure.className = "foto-item";
            figure.innerHTML = `
                <img src="${foto.url}" alt="${escaparHTML(foto.pie)}" loading="lazy">
                <figcaption>${escaparHTML(foto.pie)}</figcaption>
            `;
            galeria.appendChild(figure);
        });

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
    const el = id => document.getElementById(id);
    const ir = tab => document.querySelector(`.tab-btn[data-tab="${tab}"]`).click();
    document.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => ir(b.dataset.ir)));
    const ultima = Math.max(0, ...datosSemanas.map(d => d.semana));
    function actualizarProgreso() {
        let semana = ultima, dias = Math.max(0, (40 - ultima) * 7), exacta = false;
        if (/^\d{4}-\d{2}-\d{2}$/.test(FECHA_PREVISTA_PARTO)) {
            const fecha = new Date(FECHA_PREVISTA_PARTO + 'T00:00:00');
            if (!isNaN(fecha) && fecha.toLocaleDateString('sv-SE') === FECHA_PREVISTA_PARTO) {
                const hoy = new Date();
                const diferencia = Date.UTC(fecha.getFullYear(),fecha.getMonth(),fecha.getDate()) - Date.UTC(hoy.getFullYear(),hoy.getMonth(),hoy.getDate());
                dias = Math.max(0, Math.round(diferencia / 86400000));
                semana = Math.max(0, Math.min(40, Math.floor((280 - diferencia / 86400000) / 7)));
                exacta = true;
                el('inicio-fecha').textContent = 'Fecha prevista: ' + fecha.toLocaleDateString('es-ES');
            }
        }
        const pct = Math.round(Math.max(0,Math.min(100, exacta ? (280-dias)/280*100 : semana/40*100)));
        el('progreso-origen').textContent = exacta ? 'Semana actual estimada' : 'Última semana registrada';
        el('inicio-semana').textContent = `Semana ${semana}`;
        el('inicio-trimestre').textContent = semana < 14 ? 'Primer trimestre' : semana < 28 ? 'Segundo trimestre' : 'Tercer trimestre';
        el('inicio-fraccion').textContent = `${semana} de 40 semanas`;
        el('inicio-porcentaje').textContent = `${pct} % completado`;
        el('progreso-relleno').style.width = pct + '%';
        el('progreso-pista').setAttribute('aria-valuenow',pct);
        el('inicio-dias').textContent = `${dias} días`;
        if (!exacta) el('inicio-fecha').textContent = 'Estimación desde la última entrada';
    }
    actualizarProgreso();
    setInterval(actualizarProgreso,60000);
    [...datosSemanas].sort((a,b)=>b.semana-a.semana).forEach(d => {
        const item = document.createElement('article'); item.className = 'timeline-item';
        item.innerHTML = `<span class="timeline-semana">Sem.<b>${d.semana}</b></span><div class="timeline-cuerpo"><h3>${escaparHTML(d.titulo)}</h3><small>${escaparHTML(d.fecha)}</small><p>${escaparHTML(d.descripcion)}</p><div class="timeline-fotos"></div><button class="enlace-btn">Ver recuerdo completo →</button></div>`;
        d.fotos.forEach(f => { const img = document.createElement('img'); img.src=f.url; img.alt=f.pie; img.loading='lazy'; item.querySelector('.timeline-fotos').append(img); });
        item.querySelector('button').addEventListener('click',()=>{ mostrarSemana(datosSemanas.indexOf(d)); ir('seccion-semanas'); });
        el('inicio-recuerdos').append(item);
    });
    let autoresNombres = null, autoresVotos = null;
    function renderFamilia() {
        const destino = el('familia-participantes'); destino.replaceChildren();
        const autores = [...new Set([...(autoresNombres || []), ...(autoresVotos || [])].map(a=>String(a||'').trim()).filter(Boolean))];
        const aviso = document.createElement('p'); aviso.className='texto-suave'; aviso.textContent = autoresNombres === null || autoresVotos === null ? 'Datos parciales o pendientes de cargar.' : `${autores.length} nombres de participantes registrados.`; destino.append(aviso);
        autores.forEach(a=>{const b=document.createElement('span'); b.className='familia-chip'; b.textContent='♡ '+a; destino.append(b);});
    }

    // --- D. Sugerencias de nombres con Supabase ---
    const formNombres = document.getElementById("form-nombres");
    const listaNombresEl = document.getElementById("lista-nombres");
    const contadorNombresEl = document.getElementById("contador-nombres");
    const avisoGuardado = document.getElementById("aviso-guardado");
    const btnEnviarNombre = formNombres.querySelector("button[type='submit']");

    async function cargarSugerencias() {
        try {
            const res = await fetch(
                `${SUPABASE_URL}/rest/v1/${TABLA_NOMBRES}?select=id,autor,nombre,motivo,created_at&order=created_at.desc`,
                { headers: headersSupabase }
            );
            if (!res.ok) throw new Error("No se pudieron cargar las sugerencias");
            const sugerencias = await res.json();
            renderizarSugerencias(sugerencias);
        } catch (err) {
            console.error(err);
            listaNombresEl.innerHTML = `<p class="texto-suave">No se han podido cargar las ideas ahora mismo.</p>`;
            el("inicio-lista-nombres").textContent = "No se pudieron cargar las ideas."; autoresNombres=null; renderFamilia();
        }
    }

    function renderizarSugerencias(sugerencias) {
        autoresNombres = sugerencias.map(x=>x.autor); renderFamilia();
        const resumen = el('inicio-lista-nombres'); resumen.replaceChildren();
        if (!sugerencias.length) resumen.textContent = 'Todavía no hay propuestas.';
        sugerencias.slice(0,5).forEach(x=>{const div=document.createElement('div'); div.className='nombre-resumen'; div.innerHTML=`<span class="estrella-nombre">☆</span><div><strong>${escaparHTML(x.nombre)}</strong><small>Por: ${escaparHTML(x.autor)}</small>${x.motivo ? `<p>${escaparHTML(x.motivo)}</p>` : ''}</div>`; resumen.append(div);});
        listaNombresEl.innerHTML = "";
        contadorNombresEl.textContent = `${sugerencias.length} ${sugerencias.length === 1 ? "idea" : "ideas"}`;

        if (sugerencias.length === 0) {
            listaNombresEl.innerHTML = `<p class="texto-suave">Aún no hay sugerencias. ¡Sé el primero en proponer un nombre!</p>`;
            return;
        }

        sugerencias.forEach(item => {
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

    formNombres.addEventListener("submit", async (e) => {
        e.preventDefault();

        const autor = document.getElementById("familiar-nombre").value.trim();
        const nombre = document.getElementById("bebe-nombre").value.trim();
        const motivo = document.getElementById("bebe-motivo").value.trim();

        if (!autor || !nombre) return;

        btnEnviarNombre.disabled = true;
        btnEnviarNombre.textContent = "Enviando...";

        try {
            const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLA_NOMBRES}`, {
                method: "POST",
                headers: {
                    ...headersSupabase,
                    "Prefer": "return=minimal"
                },
                body: JSON.stringify({ autor, nombre, motivo: motivo || null })
            });

            if (!res.ok) throw new Error("Error al guardar la sugerencia");

            formNombres.reset();
            await cargarSugerencias();

            avisoGuardado.classList.remove("oculto");
            setTimeout(() => avisoGuardado.classList.add("oculto"), 3500);
        } catch (err) {
            console.error(err);
            alert("No se pudo enviar la sugerencia. Revisa tu Publishable key y los permisos RLS en Supabase.");
        } finally {
            btnEnviarNombre.disabled = false;
            btnEnviarNombre.textContent = "Enviar sugerencia ✨";
        }
    });

    // --- E. Quiniela Niño o Niña con Supabase ---
    const formVotos = document.getElementById("form-votos");
    const listaVotosEl = document.getElementById("lista-votos");
    const contadorVotosEl = document.getElementById("contador-votos");
    const totalNinoEl = document.getElementById("total-nino");
    const totalNinaEl = document.getElementById("total-nina");
    const avisoVoto = document.getElementById("aviso-voto");
    const btnEnviarVoto = formVotos.querySelector("button[type='submit']");

    async function cargarVotos() {
        try {
            const res = await fetch(
                `${SUPABASE_URL}/rest/v1/${TABLA_VOTOS}?select=id,autor,opcion,created_at&order=created_at.desc`,
                { headers: headersSupabase }
            );
            if (!res.ok) throw new Error("No se pudieron cargar los votos");
            const votos = await res.json();
            renderizarVotos(votos);
        } catch (err) {
            console.error(err);
            listaVotosEl.innerHTML = `<p class="texto-suave">No se han podido cargar los votos ahora mismo.</p>`;
            el("inicio-votos-estado").textContent="No se pudieron cargar los votos."; ["inicio-nino","inicio-nina","inicio-pnino","inicio-pnina"].forEach(id=>el(id).textContent="—"); autoresVotos=null; renderFamilia();
        }
    }

    function renderizarVotos(votos) {
        const countNino = votos.filter(v => v.opcion === "nino").length;
        const countNina = votos.filter(v => v.opcion === "nina").length;

        autoresVotos = votos.map(x=>x.autor); renderFamilia();
        const total = countNino + countNina;
        const pn = total ? Math.round(countNino / total * 100) : 0;
        el('inicio-nino').textContent = `${countNino} votos`;
        el('inicio-nina').textContent = `${countNina} votos`;
        el('inicio-pnino').textContent = total ? `${pn}%` : '—';
        el('inicio-pnina').textContent = total ? `${100-pn}%` : '—';
        el('inicio-votos-estado').textContent = total ? `${total} votos registrados` : '¡Sé el primero en votar!';
        totalNinoEl.textContent = countNino;
        totalNinaEl.textContent = countNina;
        contadorVotosEl.textContent = `${votos.length} ${votos.length === 1 ? "voto" : "votos"}`;

        listaVotosEl.innerHTML = "";
        if (votos.length === 0) {
            listaVotosEl.innerHTML = `<p class="texto-suave">Todavía no hay votos. ¡Inaugura la quiniela!</p>`;
            return;
        }

        votos.forEach(v => {
            const esNino = v.opcion === "nino";
            const div = document.createElement("div");
            div.className = "sugerencia-item";
            div.innerHTML = `
                <div class="sugerencia-top">
                    <span class="sugerencia-autor"><strong>${escaparHTML(v.autor)}</strong></span>
                    <span class="voto-badge ${esNino ? "nino" : "nina"}">${esNino ? "👦 Niño" : "👧 Niña"}</span>
                </div>
            `;
            listaVotosEl.appendChild(div);
        });
    }

    formVotos.addEventListener("submit", async (e) => {
        e.preventDefault();

        const autor = document.getElementById("votante-nombre").value.trim();
        const seleccionada = formVotos.querySelector("input[name='opcion-voto']:checked");

        if (!autor || !seleccionada) return;

        const opcion = seleccionada.value;
        btnEnviarVoto.disabled = true;
        btnEnviarVoto.textContent = "Guardando...";

        try {
            const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLA_VOTOS}`, {
                method: "POST",
                headers: {
                    ...headersSupabase,
                    "Prefer": "return=minimal"
                },
                body: JSON.stringify({ autor, opcion })
            });

            if (!res.ok) throw new Error("Error al guardar el voto");

            formVotos.reset();
            await cargarVotos();

            avisoVoto.classList.remove("oculto");
            setTimeout(() => avisoVoto.classList.add("oculto"), 3500);
        } catch (err) {
            console.error(err);
            alert("No se pudo guardar el voto. Revisa tu Publishable key y los permisos RLS en Supabase.");
        } finally {
            btnEnviarVoto.disabled = false;
            btnEnviarVoto.textContent = "Guardar voto";
        }
    });

    // Carga inicial de datos desde Supabase
    cargarSugerencias();
    cargarVotos();
});