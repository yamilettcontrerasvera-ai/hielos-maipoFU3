// COMPONENTE: filtrosPedidos
// Filtro por estado (lo resuelve el Backend con ?estado=) y búsqueda por cliente
// (se resuelve en el navegador sobre la página cargada).
document.addEventListener("alpine:init", () => {
    Alpine.data("filtrosPedidos", () => ({
        cambiarEstado() {
            this.$store.pedidos.cargarPedidos(1); // al filtrar se vuelve a la página 1
        },

        get hayFiltros() {
            return this.$store.pedidos.filtroEstado !== "" || this.$store.pedidos.busqueda !== "";
        },

        limpiar() {
            this.$store.pedidos.busqueda = "";
            if (this.$store.pedidos.filtroEstado !== "") {
                this.$store.pedidos.filtroEstado = "";
                this.$store.pedidos.cargarPedidos(1);
            }
        }
    }));
});
