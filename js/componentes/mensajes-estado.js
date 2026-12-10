// COMPONENTE: mensajesEstado
// Aviso de éxito o error de las acciones de administración.
// Los de éxito se ocultan solos; los de error quedan hasta cerrarlos.
document.addEventListener("alpine:init", () => {
    Alpine.data("mensajesEstado", () => ({
        temporizador: null,

        init() {
            this.$watch("$store.pedidos.mensaje", (mensaje) => {
                clearTimeout(this.temporizador);
                if (mensaje.texto && mensaje.tipo === "exito") {
                    this.temporizador = setTimeout(() => this.cerrar(), CONFIG.duracionMensaje);
                }
            });
        },

        cerrar() {
            this.$store.pedidos.mensaje = { texto: "", tipo: "exito" };
        }
    }));
});
