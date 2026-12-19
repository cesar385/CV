/* =====================================================================
   DATOS DEL CV  —  Se edita desde el panel: cesar385.github.io/CV/admin.html
   (también se puede editar a mano).

   Las barras de "Habilidades" se calculan solas sumando los puntos
   que aporta cada curso, título, trabajo o proyecto (máximo 100%).
   Las tablas de Formación y Experiencia también se arman solas con
   esta misma lista.

   - suma: puntos que le da a cada habilidad (usá los "id" de HABILIDADES).
   - egreso: "año" → el título aparece en las tarjetas de "Capacidades".
   - capacidades: lista de capacidades del perfil de egresado.
   - enCurso: true → cuenta la mitad de los puntos hasta que lo termines.
   ===================================================================== */

/* ---------- Perfil profesional (un texto por párrafo) ---------- */
const PERFIL = [
    "Soy Profesor de Educación Secundaria en Matemática y Técnico en Administración. Desarrollo sistemas web a medida para escuelas, clubes y comercios de mi zona: gestión de socios y cobros, pedidos online, recursos humanos y herramientas para el aula. Creo que unir la educación, la administración y la informática abre muchísimos caminos para crear soluciones reales, y por eso me sigo capacitando en estas áreas."
];

const HABILIDADES = [
    { id: "web", nombre: "Desarrollo web (HTML5 y CSS3)", claves: ["HTML5", "CSS3", "Diseño responsive", "Git y GitHub", "GitHub Pages", "Vercel", "UX/UI"] },
    { id: "js", nombre: "JavaScript y desarrollo de software", claves: ["JavaScript (ES6+)", "Firebase", "APIs REST", "Aplicaciones web", "Sistemas a medida"] },
    { id: "datos", nombre: "Análisis de datos", claves: ["Power BI", "Python", "Excel", "Estadística", "Dashboards e informes", "Data Science", "Big Data"] },
    { id: "info", nombre: "Microsoft Office y soporte IT", claves: ["Microsoft Excel", "Microsoft Word", "PowerPoint", "Google Workspace", "Soporte técnico", "ITIL 4", "Sistemas de gestión"] },
    { id: "adm", nombre: "Gestión administrativa y contable", claves: ["Procedimientos administrativos", "Registración contable", "Compras y ventas", "Costos", "Finanzas", "Logística", "Marketing digital", "Gestión de proyectos", "Gestión pública"] },
    { id: "rrhh", nombre: "Recursos Humanos (RR.HH.)", claves: ["Gestión del talento", "Administración de personal", "Gestión del cambio", "Cambio organizacional", "Sistemas de RR.HH."] },
    { id: "doc", nombre: "Docencia y capacitación", claves: ["Planificación didáctica", "Evaluación de aprendizajes", "Recursos TIC", "Educación inclusiva", "Capacitación laboral", "Comunicación efectiva"] }
];

/* ---------- Formación (títulos, carreras y cursos) ---------- */
const FORMACION = [
    {
        anio: "2014 – 2019",
        titulo: "Profesor de Educación Secundaria en Matemática",
        egreso: "2019",
        capacidades: [
            "Planificar y dictar clases de Matemática según el diseño curricular",
            "Diseñar materiales didácticos y recursos digitales (TIC)",
            "Evaluar aprendizajes con criterios e instrumentos de evaluación",
            "Adaptar la enseñanza a la diversidad y la educación inclusiva",
            "Comunicar contenidos complejos con claridad: resolución de problemas y estadística",
            "Trabajar en equipo con docentes, directivos y familias"
        ],
        lugar: "Instituto Superior de Formación Docente \"Dr. Luis Arienti\"",
        suma: { doc: 45, datos: 15 }
    },
    {
        anio: "2026",
        titulo: "Técnico Superior en Administración",
        egreso: "2026",
        capacidades: [
            "Gestionar compras, ventas, recursos y costos",
            "Realizar registración contable y procedimientos administrativos",
            "Administrar recursos humanos (RR.HH.), finanzas y logística",
            "Planificar y controlar la gestión con Excel y sistemas informáticos",
            "Implementar estrategias de marketing tradicional y digital",
            "Formular y gestionar proyectos y emprendimientos"
        ],
        lugar: "Instituto Superior Politécnico Córdoba",
        suma: { adm: 30, info: 10, rrhh: 20 }
    },
    {
        anio: "2026",
        titulo: "Técnico Universitario en Gestión e Innovación Pública",
        egreso: "2026",
        lugar: "Facultad de Trabajo Social, UNER",
        capacidades: [
            "Liderar procesos de cambio organizacional y gestión del cambio",
            "Gestionar proyectos de innovación y transformación digital",
            "Mejorar la gestión del talento humano (RR.HH.)",
            "Diseñar, implementar y evaluar políticas y programas públicos",
            "Evaluar e incorporar nuevas tecnologías en organizaciones",
            "Articular actores públicos, privados y de la sociedad civil"
        ],
        suma: { datos: 10, adm: 15, rrhh: 15 }
    },
    {
        anio: "En curso",
        titulo: "Tec. Univ. en Organización de Empresas Agropecuarias (TUOEA)",
        lugar: "Facultad de Ciencias Agropecuarias, UNER",
        enCurso: true,
        capacidades: [
            "Relevar, sistematizar y analizar información de la empresa agropecuaria",
            "Colaborar en planes estratégicos de empresas agropecuarias",
            "Gestión sustentable de producción, comercialización y valor agregado",
            "Aplicación de normativa y control de calidad agroindustrial",
            "Responsabilidad social y desarrollo rural",
            "Gestión de recursos humanos en la empresa agropecuaria"
        ],
        suma: { datos: 10, adm: 20, rrhh: 10 }
    },
    {
        anio: "2026",
        titulo: "Auxiliar en Administración · Auxiliar en RR.HH.",
        lugar: "Secretaría de Comercio de Córdoba",
        suma: { adm: 15, rrhh: 25 }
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
    }
];

/* ---------- Experiencia laboral ---------- */
const EXPERIENCIA = [
    {
        anio: "Actualidad",
        titulo: "Desarrollador web freelance",
        suma: { web: 35, js: 30 }
    },
    {
        anio: "2015 – 2018",
        titulo: "Terminal de Ómnibus de Federal",
        suma: { adm: 5 }
    },
    {
        anio: "2015 – 2018",
        titulo: "Remises Federal",
        suma: {}
    }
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
        suma: { web: 12, js: 12, adm: 5, rrhh: 10 }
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
        url: "https://cesar385.github.io/bingo-virtual/",
        suma: { web: 10, js: 10 }
    }
];

/* ---------- Barra "Contactame o mirá mis trabajos" (ícono de Boxicons, nombre y enlace) ---------- */
const REDES = [
    { icono: "bxl-whatsapp", nombre: "Escribime por WhatsApp", url: "https://wa.me/5493454433826" },
    { icono: "bxl-facebook", nombre: "Mi Facebook", url: "https://web.facebook.com/cesar.sciancalepore" },
    { icono: "bxl-instagram", nombre: "Mi Instagram", url: "https://www.instagram.com/cesar_danderfert/" },
    { icono: "bx-envelope", nombre: "Enviame un email", url: "mailto:cesardanderfert.95@gmail.com" },
    { icono: "bxl-linkedin", nombre: "Mi perfil de LinkedIn", url: "https://www.linkedin.com/in/cesardanderfert/" },
    { icono: "bxl-github", nombre: "Mis proyectos en GitHub", url: "https://github.com/cesar385" }
];
