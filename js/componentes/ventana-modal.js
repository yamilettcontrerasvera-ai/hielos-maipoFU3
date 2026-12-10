// COMPONENTE REUTILIZABLE: ventanaModal(nombre)
// Controla cualquier ventana <dialog>. Se usa 4 veces: 'producto', 'detalle',
// 'editar' y 'eliminar'. Se cierra con Escape y devuelve el foco al botón que la abrió.
document.addEventListener("alpine:init", () => {
    Alpine.data("ventanaModal", (nombre) => ({
        elementoAnterior: null,

        init() {
            this.$watch("$store.pedidos.modal", (valor) => {
                if (valor === nombre && !this.$el.open) {
                    this.elementoAnterior = document.activeElement;
                    this.$el.showModal();
                } else if (valor !== nombre && this.$el.open) {
                    this.$el.close();
                }
            });

            this.$el.addEventListener("close", () => {
                if (this.$store.pedidos.modal === nombre) {
                    this.$store.pedidos.modal = null;
                }
                if (this.elementoAnterior && document.contains(this.elementoAnterior)) {
                    this.elementoAnterior.focus();
                }
            });
        },

        cerrarVentana() {
            this.$store.pedidos.cerrarModal();
        }
    }));
});
