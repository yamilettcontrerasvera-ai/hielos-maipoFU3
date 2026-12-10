// COMPONENTE: edicionPedido
// Permite a la empresa modificar un pedido (PUT): cliente, cantidad,
// fecha requerida y estado. Usa las mismas validaciones que el formulario del cliente.
document.addEventListener("alpine:init", () => {
    Alpine.data("edicionPedido", () => ({
        datos: { cliente: "", cantidad: "", fecha_requerida: "", estado: "" },
        errores: {},
        guardando: false,

        init() {
            this.$watch("$store.pedidos.modal", (valor) => {
                if (valor === "editar") {
                    this.preparar();
                }
            });
        },

        preparar() {
            const pedido = this.$store.pedidos.pedidoEnEdicion;
            this.errores = {};
            // Se copia el pedido para no cambiar la tabla antes de guardar
            this.datos = {
                cliente: pedido.cliente,
                cantidad: String(pedido.cantidad),
                fecha_requerida: pedido.fecha_requerida.slice(0, 10),
                estado: pedido.estado
            };
        },

        async guardar() {
            const d = this.datos;
            this.errores = validaciones.revisar({
                cliente: validaciones.textoObligatorio(d.cliente, "el nombre del cliente"),
                cantidad: validaciones.cantidad(d.cantidad),
                // La empresa puede corregir pedidos antiguos, por eso se permite una fecha pasada
                fecha_requerida: validaciones.fechaRequerida(d.fecha_requerida, true),
                estado: validaciones.opcion(d.estado, "un estado")
            });
            if (Object.keys(this.errores).length > 0) {
                this.$nextTick(() => this.$refs.formEdicion.querySelector('[aria-invalid="true"]')?.focus());
                return;
            }

            this.guardando = true;
            try {
                const respuesta = await api.actualizarPedido(this.$store.pedidos.pedidoEnEdicion.id, {
                    cliente: d.cliente.trim(),
                    cantidad: Number(d.cantidad),
                    fecha_requerida: d.fecha_requerida,
                    estado: d.estado
                });
                this.$store.pedidos.reemplazarPedido(respuesta.pedido);
                this.$store.pedidos.mostrarMensaje("Pedido N° " + respuesta.pedido.id + " actualizado correctamente.");
                this.$store.pedidos.cerrarModal();
            } catch (error) {
                // Si el Backend rechaza un campo (422), se marca ese campo
                error.campos.forEach((campo) => {
                    this.errores[campo] = "Dato no aceptado por el servidor.";
                });
                this.$store.pedidos.mostrarMensaje(error.message, "error");
            } finally {
                this.guardando = false;
            }
        }
    }));
});
