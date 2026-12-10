// COMPONENTE: catalogoProductos
// Muestra las tarjetas de los formatos de hielo a partir de datos/productos.json.
// "Consultar formato" abre la ventana de detalle (ventanaModal('producto')).
document.addEventListener("alpine:init", () => {
    Alpine.data("catalogoProductos", () => ({
        productos: [],
        error: "",

        async init() {
            try {
                this.productos = await api.listarProductos();
                Alpine.store("catalogo").productos = this.productos; // lo reutiliza el formulario
            } catch (error) {
                this.error = "No se pudo cargar el catálogo.";
            }
        },

        verDetalle(producto) {
            this.$store.pedidos.productoSeleccionado = producto;
            this.$store.pedidos.abrir("producto");
        }
    }));

    // Lista de productos compartida entre el catálogo y el formulario
    Alpine.store("catalogo", { productos: [] });
});
