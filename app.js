// ============ 0. Lo que ocultaste desde el panel no se muestra ni suma puntos ============
[typeof FORMACION !== "undefined" && FORMACION, typeof EXPERIENCIA !== "undefined" && EXPERIENCIA,
 typeof PROYECTOS !== "undefined" && PROYECTOS, typeof HABILIDADES !== "undefined" && HABILIDADES,
 typeof REDES !== "undefined" && REDES].forEach(lista => {
    if (!Array.isArray(lista)) return;
    for (let i = lista.length - 1; i >= 0; i--) if (lista[i] && lista[i].oculto) lista.splice(i, 1);
});

/* =====================================================================
   Los datos están en datos.js — acá no hace falta tocar nada.
   ===================================================================== */

// ============ 1. Calcular el nivel de cada habilidad ============
const FUENTES = [
    ...FORMACION.map(f => ({ ...f, tipo: "Formación" })),
    ...EXPERIENCIA.map(e => ({ ...e, tipo: "Experiencia" })),
    ...PROYECTOS.map(p => ({ ...p, tipo: "Proyecto" }))
];

function calcular(idHabilidad) {
    let total = 0;
    const aportes = [];
    FUENTES.forEach(f => {
        const puntos = (f.suma && f.suma[idHabilidad]) || 0;
        if (puntos > 0) {
            const valor = f.enCurso ? puntos / 2 : puntos; // en curso cuenta la mitad
            total += valor;
            aportes.push({ titulo: f.titulo, tipo: f.tipo, valor, enCurso: !!f.enCurso });
        }
    });
    aportes.sort((a, b) => b.valor - a.valor);
    return { nivel: Math.min(100, Math.round(total)), aportes };
}

function etiqueta(nivel) {
    if (nivel >= 90) return "Experto";
    if (nivel >= 70) return "Avanzado";
    if (nivel >= 40) return "Intermedio";
    return "Básico";
}

// Escapa texto para insertarlo seguro en el HTML
function txt(s) {
    return String(s ?? "").replace(/[&<>"']/g, c =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ============ 2. Dibujar las barras ============
const contSkills = document.getElementById("skills");

const habilidades = HABILIDADES
    .map(h => ({ ...h, ...calcular(h.id) }))
    .sort((a, b) => b.nivel - a.nivel); // la más alta primero

contSkills.innerHTML = habilidades.map(h => `
    <button class="skill" type="button" style="--nivel:${h.nivel}%" aria-expanded="false">
        <div class="skill__txt">
            <h5>${txt(h.nombre)}</h5>
            <span class="skill__pct" data-nivel="${h.nivel}">0%</span>
        </div>
        <div class="skill__loader--ex">
            <div class="skill__loader--int"></div>
        </div>
        ${h.claves && h.claves.length ? `<p class="skill__claves">${h.claves.map(c => `<span>${txt(c)}</span>`).join("")}</p>` : ""}
        <div class="skill__meta">
            <small class="skill__nivel">${etiqueta(h.nivel)}</small>
            <small>${h.aportes.length} ${h.aportes.length === 1 ? "fuente" : "fuentes"} <i class="bx bx-chevron-down"></i></small>
        </div>
        <ul class="skill__fuentes">
            ${h.aportes.map(a => `
                <li><span>${txt(a.titulo)}${a.enCurso ? " <em>(en curso)</em>" : ""}</span><b>+${a.valor}</b></li>
            `).join("")}
        </ul>
    </button>
`).join("");

// Al tocar una habilidad se despliegan los cursos/proyectos que la respaldan
contSkills.addEventListener("click", e => {
    const card = e.target.closest(".skill");
    if (!card) return;
    const abierta = card.classList.toggle("abierta");
    card.setAttribute("aria-expanded", abierta);
});

// Animación: las barras se llenan y el porcentaje cuenta de 0 al nivel
function animarSkills() {
    contSkills.classList.remove("cargadas");
    void contSkills.offsetWidth; // reinicia la animación
    contSkills.classList.add("cargadas");
    contSkills.querySelectorAll(".skill__pct").forEach(el => {
        const fin = +el.dataset.nivel;
        const inicio = performance.now();
        const dur = 1200;
        (function paso(t) {
            const p = Math.min(1, (t - inicio) / dur);
            el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3))) + "%";
            if (p < 1) requestAnimationFrame(paso);
        })(inicio);
    });
}

// ============ 3. Tablas de Formación y Experiencia ============
function filas(lista) {
    return lista.map(i => `
        <tr>
            <td class="studies__year">${txt(i.anio)}</td>
            <td>${txt(i.titulo)}${i.lugar ? ` – <span class="studies__lugar">${txt(i.lugar)}</span>` : ""}</td>
        </tr>
    `).join("");
}
document.getElementById("tablaFormacion").innerHTML = filas(FORMACION);
document.getElementById("tablaExperiencia").innerHTML = filas(EXPERIENCIA);

// ============ Capacidades: tarjetas desplegables como las de Habilidades ============
const contCaps = document.getElementById("gridCapacidades");
if (contCaps) {
    contCaps.innerHTML = FORMACION.filter(f => f.egreso && f.capacidades && f.capacidades.length)
        .sort((a, b) => a.egreso.localeCompare(b.egreso))
        .map(f => `
        <button class="skill" type="button" aria-expanded="false">
            <div class="skill__txt">
                <h5>${txt(f.titulo)}</h5>
            </div>
            ${f.lugar ? `<p class="cap__lugar">${txt(f.lugar)}</p>` : ""}
            <div class="skill__meta">
                <small class="skill__nivel">Egresado · ${txt(f.egreso)}</small>
                <small>${f.capacidades.length} capacidades <i class="bx bx-chevron-down"></i></small>
            </div>
            <ul class="skill__fuentes">
                ${f.capacidades.map(c => `<li><span>${txt(c)}</span><b><i class="bx bx-check"></i></b></li>`).join("")}
            </ul>
        </button>
    `).join("");

    contCaps.addEventListener("click", e => {
        const card = e.target.closest(".skill");
        if (!card) return;
        const abierta = card.classList.toggle("abierta");
        card.setAttribute("aria-expanded", abierta);
    });
}

// ============ 4. Tarjetas de Proyectos ============
const gridProy = document.getElementById("gridProyectos");
if (gridProy) gridProy.innerHTML = PROYECTOS.map(p => `
    <a class="project" href="${txt(p.url)}" target="_blank" rel="noopener">
        <h4>${txt(p.titulo)}</h4>
        <p>${txt(p.descripcion)}</p>
        <span>Ver sitio <i class="bx bx-link-external"></i></span>
    </a>
`).join("");

// Contador del resumen bajo el título "Habilidades"
document.getElementById("resumenSkills").textContent =
    `Calculadas a partir de ${FORMACION.length} formaciones, ${EXPERIENCIA.length} experiencias y ${PROYECTOS.length} proyectos`;

// ============ 5. Navegación entre Página 1 y Página 2 ============
const page2 = document.getElementById("page2");

function abrir(destino) {
    page2.classList.add("entrar");
    page2.setAttribute("aria-hidden", "false");
    if (destino) {
        const el = document.getElementById(destino);
        if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 450);
    } else {
        page2.scrollTop = 0;
    }
}

function cerrar() {
    const estabaAbierta = page2.classList.contains("entrar");
    page2.classList.remove("entrar");
    page2.setAttribute("aria-hidden", "true");
    if (estabaAbierta) setTimeout(animarSkills, 300); // al volver, se recargan las barras
}

// El "#" de la dirección hace que funcione el botón Atrás del celular
function segunHash() {
    const hash = location.hash.replace("#", "");
    if (hash === "sobre-mi") abrir();
    else if (hash === "proyectos") abrir("proyectos");
    else cerrar();
}

window.addEventListener("hashchange", segunHash);
segunHash();
animarSkills();

document.addEventListener("keydown", e => {
    if (e.key === "Escape" && page2.classList.contains("entrar")) location.hash = "inicio";
});

document.getElementById("anio").textContent = new Date().getFullYear();

// ============ Barra "Contactame": se puede comprimir y desplegar ============
// ============ Íconos de "Contactame o mirá mis trabajos" (se editan desde el panel) ============
if (typeof REDES !== "undefined" && Array.isArray(REDES) && REDES.length) {
    const caja = document.querySelector(".rrss__icons");
    const seguro = u => /^(https?:|mailto:|tel:)/i.test(String(u || "")) ? u : "#";
    if (caja) caja.innerHTML = REDES.map(r => {
        const url = seguro(r.url), afuera = /^https?:/i.test(url);
        return `<a href="${txt(url)}"${afuera ? ' target="_blank" rel="noopener"' : ""} aria-label="${txt(r.nombre)}" title="${txt(r.nombre)}"><i class="bx ${txt(r.icono)}"></i></a>`;
    }).join("");
}

const rrss = document.querySelector(".rrss");
const rrssTxt = document.querySelector(".rrss__txt");
if (rrss && rrssTxt) {
    rrssTxt.setAttribute("role", "button");
    rrssTxt.setAttribute("tabindex", "0");
    rrssTxt.title = "Mostrar u ocultar los contactos";
    rrssTxt.insertAdjacentHTML("beforeend", '<i class="bx bx-chevron-right rrss__flecha" aria-hidden="true"></i>');

    const aplicar = cerrada => {
        rrss.classList.toggle("rrss--cerrada", cerrada);
        rrssTxt.setAttribute("aria-expanded", String(!cerrada));
    };

    let guardado = false;
    try { guardado = localStorage.getItem("rrssCerrada") === "1"; } catch (e) {}
    aplicar(guardado);

    const alternar = () => {
        const cerrada = !rrss.classList.contains("rrss--cerrada");
        aplicar(cerrada);
        try { localStorage.setItem("rrssCerrada", cerrada ? "1" : "0"); } catch (e) {}
    };

    rrssTxt.addEventListener("click", alternar);
    rrssTxt.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); alternar(); }
    });
}

// ============ Demo Reel: se reproduce en una ventana sobre la página ============
const btnReel = document.getElementById("verProyectos");
if (btnReel) {
    btnReel.addEventListener("click", e => {
        e.preventDefault();
        const modal = document.createElement("div");
        modal.className = "reel";
        modal.innerHTML = `
            <div class="reel__caja" role="dialog" aria-label="Demo Reel">
                <button class="reel__cerrar" type="button" aria-label="Cerrar video"><i class="bx bx-x"></i></button>
                <video src="demo-reel.mp4" poster="demo-reel.jpg" controls autoplay playsinline></video>
            </div>`;
        document.body.appendChild(modal);
        requestAnimationFrame(() => modal.classList.add("reel--visible"));
        const cerrar = () => {
            const v = modal.querySelector("video"); if (v) v.pause();
            modal.classList.remove("reel--visible");
            setTimeout(() => modal.remove(), 300);
            document.removeEventListener("keydown", porTecla);
        };
        const porTecla = ev => { if (ev.key === "Escape") cerrar(); };
        modal.addEventListener("click", ev => { if (ev.target === modal || ev.target.closest(".reel__cerrar")) cerrar(); });
        document.addEventListener("keydown", porTecla);
    });
}


// ============ Datos estructurados (schema.org) para buscadores y lectores de CV (ATS) ============
(function () {
    try {
        const titulos = FORMACION.filter(f => f.egreso);
        const claves = HABILIDADES.flatMap(h => [h.nombre, ...(h.claves || [])]);
        const ld = {
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Julio Cesar Danderfert",
            jobTitle: ["Técnico Superior en Administración", "Profesor de Educación Secundaria en Matemática", "Técnico Universitario en Gestión e Innovación Pública", "Desarrollador web"],
            address: { "@type": "PostalAddress", addressLocality: "Federal", addressRegion: "Entre Ríos", addressCountry: "AR" },
            email: "mailto:cesardanderfert.95@gmail.com",
            url: location.origin + location.pathname,
            sameAs: ["https://www.linkedin.com/in/cesardanderfert/", "https://github.com/cesar385"],
            knowsAbout: [...new Set(claves)],
            hasCredential: titulos.map(f => ({
                "@type": "EducationalOccupationalCredential",
                name: f.titulo,
                credentialCategory: "Título",
                dateCreated: f.egreso,
                recognizedBy: f.lugar ? { "@type": "Organization", name: f.lugar } : undefined
            }))
        };
        const tag = document.createElement("script");
        tag.type = "application/ld+json";
        tag.textContent = JSON.stringify(ld);
        document.head.appendChild(tag);
        const meta = document.createElement("meta");
        meta.name = "keywords";
        meta.content = [...new Set(claves)].join(", ");
        document.head.appendChild(meta);
    } catch (e) { /* no frena el CV */ }
})();


// ============ El ícono del logo toma los colores elegidos en el panel ============
(function () {
    const imgs = document.querySelectorAll("img.logo__icono");
    if (!imgs.length || !window.fetch) return;
    fetch("cv-icono.svg").then(r => r.text()).then(svg => {
        imgs.forEach((img, n) => {
            const id = "gLogo" + n;
            const html = svg
                .replace(/id="g"/, `id="${id}"`)
                .replace(/url\(#g\)/g, `url(#${id})`)
                .replace(/<stop offset="0" stop-color="[^"]*"\s*\/>/, '<stop offset="0" style="stop-color:hsl(var(--tono),100%,40%)"/>')
                .replace(/<stop offset="1" stop-color="[^"]*"\s*\/>/, '<stop offset="1" style="stop-color:hsl(var(--complementario),100%,48%)"/>');
            const caja = document.createElement("span");
            caja.innerHTML = html;
            const el = caja.querySelector("svg");
            if (!el) return;
            el.setAttribute("class", "logo__icono");
            el.setAttribute("aria-hidden", "true");
            img.replaceWith(el);
        });
    }).catch(() => {});
})();


// ============ Perfil profesional (se edita desde el panel) ============
(function () {
    if (typeof PERFIL === "undefined") return;
    const ps = (Array.isArray(PERFIL) ? PERFIL : [PERFIL]).filter(Boolean);
    const caja = document.querySelector(".profile__txt");
    if (!ps.length || !caja) return;
    caja.innerHTML = ps.map(p => `<p>${txt(p)}</p>`).join("");
})();
