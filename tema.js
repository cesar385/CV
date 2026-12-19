/* Colores y fotos del CV. Se edita desde el panel: ⚙ Editar CV > Apariencia. */
var TEMA = {"tono":324,"complementario":54,"fotos":"0"};

(function (t) {
    var r = document.documentElement.style;
    r.setProperty("--tono", t.tono);
    r.setProperty("--complementario", t.complementario);
    // Si se cambiaron las fotos, se piden con su versión para no ver la vieja guardada
    if (t.fotos && t.fotos !== "0") {
        document.write('<style>html .banner{background-image:linear-gradient(90deg,hsla(var(--tono),100%,40%,.75),hsla(var(--complementario),100%,48%,.7)),url(IMG-56401.png?v=' + t.fotos + ')}</style>');
        document.addEventListener("DOMContentLoaded", function () {
            document.querySelectorAll('img[src="cesar.jpeg"]').forEach(function (i) { i.src = "cesar.jpeg?v=" + t.fotos; });
        });
    }
})(TEMA);
