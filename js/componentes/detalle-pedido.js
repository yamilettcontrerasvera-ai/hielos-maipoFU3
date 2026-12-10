// COMPONENTE: detallePedido
// Consulta un pedido (GET /solicitudes-pedido/{id}) y su programación de entrega
// (GET /programaciones-entrega?solicitud_pedido_id={id}) y los muestra juntos.
document.addEventListener("alpine:init", () => {
    Alpine.data("detallePedido", () => ({
        pedido: null,
        programaciones: [],
        cargando: false,
        error: "",
        avisoProgramacion: "",
        formatearFecha: formatearFecha,
        formatearFechaHora: formatearFechaHora,

        init() {
            this.$watch("$store.pedidos.modal", (valor) => {
                if (valor === "detalle") {
                    this.cargar(this.$store.pedidos.idSeleccionado);
                }
            });
        },

        async cargar(id) {
            this.pedido = null;
            this.programaciones = [];
            this.error = "";
            this.avisoProgramacion = "";
            this.cargando = true;

            // Las dos consultas se hacen al mismo tiempo
            const [pedido, programaciones] = await Promise.allSettled([
                api.obtenerPedido(id),
                api.listarProgramaciones(id)
            ]);

            if (pedido.status === "fulfilled") {
                this.pedido = pedido.value;
            } else {
                this.error = pedido.reason.message;
            }

            if (programaciones.status === "fulfilled") {
                this.programaciones = programaciones.value.data;
            } else {
                this.avisoProgramacion = "No se pudo consultar la programación de entrega.";
            }
            this.cargando = false;
        },

        textoFranja(franja) {
            return franja === "manana" ? "Mañana" : "Tarde";
        },

        textoEstadoEntrega(estado) {
            const nombres = { programada: "Programada", en_ruta: "En ruta", entregada: "Entregada", cancelada: "Cancelada" };
            return nombres[estado] || estado;
        },

        editar() {
            this.$store.pedidos.pedidoEnEdicion = this.pedido;
            this.$store.pedidos.abrir("editar");
        }
    }));
});
