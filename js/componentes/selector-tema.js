// COMPONENTE: selectorTema
// Cambia entre modo día y modo noche. La elección se guarda en el navegador
// (localStorage) para que se mantenga al volver a abrir la página.
document.addEventListener("alpine:init", () => {
    Alpine.data("selectorTema", () => ({
        tema: "claro",

        init() {
            const guardado = localStorage.getItem("tema");
            const prefiereOscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
            this.tema = guardado || (prefiereOscuro ? "oscuro" : "claro");
            this.aplicar();
        },

        cambiar() {
            this.tema = this.tema === "claro" ? "oscuro" : "claro";
            localStorage.setItem("tema", this.tema);
            this.aplicar();
        },

        aplicar() {
            document.documentElement.dataset.tema = this.tema;
        },

        get textoBoton() {
            return this.tema === "claro" ? "Modo noche" : "Modo día";
        }
    }));
});
