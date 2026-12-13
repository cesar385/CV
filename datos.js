/* =====================================================================
   DATOS DEL CV  —  Este es el ÚNICO archivo que hay que editar.

   Las barras de "Habilidades" se calculan solas sumando los puntos
   que aporta cada curso, título, trabajo o proyecto (máximo 100%).
   Las tablas de Formación, Experiencia y Proyectos también se arman
   solas con esta misma lista.

   Para agregar un curso nuevo: copiá un bloque { ... }, pegalo en la
   lista que corresponda y cambiá los datos. En "suma" poné cuántos
   puntos le da a cada habilidad (usá los "id" de HABILIDADES).
   Las tarjetas de "Capacidades" muestran solo los títulos con
   egreso: "año" (los ya obtenidos).
   En "capacidades" van las capacidades del perfil de egresado de
   cada título (se muestran debajo del título en "Formación").
   Si ponés  enCurso: true  cuenta la mitad de los puntos hasta que
   lo termines (después borrás esa línea).
   ===================================================================== */

const HABILIDADES = [
    { id: "web",   nombre: "HTML y CSS" },
    { id: "js",    nombre: "JavaScript" },
    { id: "datos", nombre: "Análisis de datos" },
    { id: "info",  nombre: "Informática y ofimática" },
    { id: "adm",   nombre: "Administración" },
    { id: "doc",   nombre: "Docencia" }
];

/* ---------- Formación (títulos, carreras y cursos) ---------- */
const FORMACION = [
    {
        anio: "En curso",
        titulo: "Tec. Univ. en Organización de Empresas Agropecuarias (TUOEA)",
        capacidades: [
            "Relevar, sistematizar y analizar información de la empresa agropecuaria",
            "Colaborar en planes estratégicos de empresas agropecuarias",
            "Gestión sustentable de producción, comercialización y valor agregado",
            "Aplicación de normativa y control de calidad agroindustrial",
            "Responsabilidad social y desarrollo rural",
            "Gestión de recursos humanos en la empresa agropecuaria"
        ],
        lugar: "Fac. de Ciencias Agropecuarias, UNER",
        enCurso: true,
        suma: { adm: 20, datos: 10 }
    },
    {
        anio: "2026",
        titulo: "Técnico Superior en Administración",
        egreso: "2026",
        capacidades: [
            "Gestión de compras, ventas, recursos y costos",
            "Registración contable y procedimientos administrativos",
            "Administración de RR.HH., finanzas y logística",
            "Marketing tradicional y digital",
            "Planificación y control con herramientas informáticas",
            "Gestión de emprendimientos propios"
        ],
        lugar: "Instituto Superior Politécnico Córdoba",
        suma: { adm: 30, info: 10 }
    },
    {
        anio: "2026",
        titulo: "Auxiliar en Administración · Auxiliar en RR.HH.",
        lugar: "Secretaría de Comercio de Córdoba",
        suma: { adm: 15 }
    },
    {
        anio: "2025",
        titulo: "Auxiliar en Informática",
        lugar: "Instituto Politécnico Córdoba",
        suma: { info: 20, web: 10 }
    },
    {
        anio: "2025",
        titulo: "Operador de Informática para Administración y Gestión",
        lugar: "Instituto Politécnico Córdoba",
        suma: { info: 25, datos: 10 }
    },
    {
        anio: "2025 – 2026",
        titulo: "Diplomaturas y especializaciones docentes",
        lugar: "U. FASTA · IU River Plate · IU YMCA",
        suma: { doc: 25 }
    },
    {
        anio: "2026",
        titulo: "Técnico Universitario en Gestión e Innovación Pública",
        egreso: "2026",
        capacidades: [
            "Liderar procesos de cambio organizacional",
            "Gestionar la innovación en el ámbito público",
            "Mejorar la gestión del talento humano",
            "Diseño, implementación y evaluación de la acción pública",
            "Evaluar la adopción de nuevas tecnologías en el Estado",
            "Articular actores públicos, privados y de la sociedad civil"
        ],
        lugar: "Fac. de Trabajo Social, UNER",
        suma: { adm: 15, datos: 10 }
    },
    {
        anio: "2020 – En curso",
        titulo: "Profesorado de Ed. Secundaria en Biología",
        capacidades: [
            "Planificar y contextualizar la enseñanza de las ciencias naturales",
            "Diseñar recursos didácticos: laboratorio y TIC",
            "Atender la diversidad y la inclusión en el aula",
            "Evaluación multidimensional de aprendizajes y enseñanza",
            "Implementar los diseños curriculares de secundaria",
            "Trabajo colaborativo en la institución educativa"
        ],
        lugar: "I.S.F.D. Dr. Luis E. Arienti",
        enCurso: true,
        suma: { doc: 30 }
    },
    {
        anio: "2019 – 2020",
        titulo: "Soporte IT · Data Analyst · Data Science · Big Data · Power BI · Python · ITIL 4",
        lugar: "Cursos de formación",
        suma: { datos: 45, info: 15, js: 10 }
    },
    {
        anio: "2014 – 2019",
        titulo: "Profesor de Educación Secundaria en Matemática",
        egreso: "2019",
        capacidades: [
            "Transformar los saberes matemáticos en contenidos enseñables",
            "Planificar y contextualizar la enseñanza",
            "Diseñar recursos didácticos y usar TIC",
            "Atender la diversidad y la inclusión en el aula",
            "Evaluación multidimensional de aprendizajes y enseñanza",
            "Implementar los diseños curriculares de secundaria"
        ],
        lugar: "",
        suma: { doc: 45, datos: 15 }
    }
];

/* ---------- Experiencia laboral ---------- */
const EXPERIENCIA = [
    {
        anio: "Actualidad",
        titulo: "Desarrollador web freelance – sistemas a medida",
        suma: { web: 35, js: 30 }
    },
    {
        anio: "Actualidad",
        titulo: "Técnico administrativo – Estudio Quintero Carballo & Danderfert",
        suma: { adm: 15, info: 15 }
    },
    { anio: "2015 – 2018", titulo: "Terminal de Ómnibus de Federal", suma: { adm: 5 } },
    { anio: "2015 – 2018", titulo: "Remises Federal", suma: {} }
];

/* ---------- Proyectos (también suman a las habilidades) ---------- */
const PROYECTOS = [
    {
        titulo: "MiClub Digital",
        descripcion: "Portal de socios y cobros online para clubes.",
        url: "https://miclub-digital.web.app",
        suma: { web: 12, js: 15, datos: 5 }
    },
    {
        titulo: "WorkNova Talent Suite",
        descripcion: "Sistema de gestión de recursos humanos.",
        url: "https://cesar385.github.io/workNova/",
        suma: { web: 12, js: 12, adm: 5 }
    },
    {
        titulo: "Doña Norma",
        descripcion: "Página de pedidos de sándwiches de miga.",
        url: "https://dona-norma-blush.vercel.app/",
        suma: { web: 15, js: 8 }
    },
    {
        titulo: "Bingo Virtual",
        descripcion: "Bolillero de 90 bolillas y registro de cartones.",
        url: "https://bingo-virtual.vercel.app/",
        suma: { web: 10, js: 10 }
    }
];
