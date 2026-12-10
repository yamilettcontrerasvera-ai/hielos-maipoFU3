// COMPONENTE: confirmarEliminacion
// Pide confirmación antes de eliminar un pedido (DELETE /solicitudes-pedido/{id}).
document.addEventListener("alpine:init", () => {
    Alpine.data("confirmarEliminacion", () => ({
        eliminando: false,

        async confirmar() {
            const pedido = this.$store.pedidos.pedidoAEliminar;
            this.eliminando = true;
            try {
                await api.eliminarPedido(pedido.id);
                this.$store.pedidos.mostrarMensaje("Pedido N° " + pedido.id + " de " + pedido.cliente + " eliminado.");
                // Se recarga la página actual para completar las 5 filas
                const s = this.$store.pedidos;
                const pagina = s.lista.length === 1 && s.pagina > 1 ? s.pagina - 1 : s.pagina;
                s.cargarPedidos(pagina);
            } catch (error) {
                this.$store.pedidos.mostrarMensaje(error.message, "error");
            } finally {
                this.eliminando = false;
                this.$store.pedidos.cerrarModal();
            }
        }
    }));
});
