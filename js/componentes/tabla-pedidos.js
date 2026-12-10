// COMPONENTE: tablaPedidos
// Tabla de administración con las solicitudes del Backend, paginación,
// cambio rápido de estado (PATCH) y botones Ver, Editar y Eliminar.
document.addEventListener("alpine:init", () => {
    Alpine.data("tablaPedidos", () => ({
        formatearFecha: formatearFecha,
        formatearFechaHora: formatearFechaHora,
        cambiandoId: null,
        estadosElegidos: {}, // estado elegido en cada fila antes de presionar "Aplicar"

        init() {
            this.$store.pedidos.cargarPedidos(1);
            // Al cargar otra página o aplicar un filtro se descartan los estados sin aplicar
            this.$watch("$store.pedidos.lista", () => {
                this.estadosElegidos = {};
            });
        },

        // Elegir un estado no lo guarda todavía: así las flechas del teclado
        // no envían cambios sin querer (ver sección de accesibilidad del README)
        elegirEstado(pedido, valor) {
            this.estadosElegidos[pedido.id] = valor;
        },

        hayCambio(pedido) {
            const elegido = this.estadosElegidos[pedido.id];
            return elegido !== undefined && elegido !== pedido.estado;
        },

        // PATCH: cambia solo el estado de la fila
        async cambiarEstado(pedido) {
            const nuevoEstado = this.estadosElegidos[pedido.id];
            const anterior = pedido.estado;
            this.cambiandoId = pedido.id;
            try {
                const respuesta = await api.cambiarEstado(pedido.id, nuevoEstado);
                delete this.estadosElegidos[pedido.id];
                this.$store.pedidos.reemplazarPedido(respuesta.pedido);
                this.$store.pedidos.mostrarMensaje(
                    "Pedido N° " + pedido.id + ": estado cambiado de " +
                    this.$store.pedidos.nombreEstado(anterior) + " a " +
                    this.$store.pedidos.nombreEstado(nuevoEstado) + "."
                );
                // Si hay un filtro por estado, el pedido puede dejar de pertenecer a la lista
                if (this.$store.pedidos.filtroEstado) {
                    this.$store.pedidos.cargarPedidos();
                }
            } catch (error) {
                this.$store.pedidos.mostrarMensaje(error.message, "error");
            } finally {
                this.cambiandoId = null;
            }
        },

        verDetalle(pedido) {
            this.$store.pedidos.idSeleccionado = pedido.id;
            this.$store.pedidos.abrir("detalle");
        },

        editar(pedido) {
            this.$store.pedidos.pedidoEnEdicion = pedido;
            this.$store.pedidos.abrir("editar");
        },

        eliminar(pedido) {
            this.$store.pedidos.pedidoAEliminar = pedido;
            this.$store.pedidos.abrir("eliminar");
        },

        irAPagina(numero) {
            this.$store.pedidos.cargarPedidos(numero);
        },

        get textoPaginacion() {
            const s = this.$store.pedidos;
            return "Página " + s.pagina + " de " + s.ultimaPagina + " · " + s.total + " pedidos en total";
        }
    }));
});
