// COMPONENTE: formularioSolicitud
// Formulario que completa el cliente. Valida los datos, muestra un resumen
// que cambia sin recargar la página y registra la solicitud en el Backend (POST).
document.addEventListener("alpine:init", () => {
    Alpine.data("formularioSolicitud", () => ({
        datos: {
            nombre: "", correo: "", telefono: "", producto: "",
            cantidad: "", fechaRequerida: "", sector: "", comentario: ""
        },
        errores: {},
        estado: "Preparando formulario", // ciclo de vida (igual que en U2)
        enviando: false,
        resultado: "",
        hoy: hoyEnChile(),

        init() {
            this.estado = "Formulario listo";
        },

        alCambiar() {
            this.estado = "Formulario actualizado";
            this.resultado = "";
        },

        get cantidadResumen() {
            return validaciones.cantidad(this.datos.cantidad) ? "Sin indicar" : this.datos.cantidad;
        },

        validar() {
            const d = this.datos;
            this.errores = validaciones.revisar({
                nombre: validaciones.textoObligatorio(d.nombre, "tu nombre"),
                correo: validaciones.correo(d.correo),
                telefono: validaciones.telefono(d.telefono),
                producto: validaciones.opcion(d.producto, "un formato"),
                cantidad: validaciones.cantidad(d.cantidad),
                fechaRequerida: validaciones.fechaRequerida(d.fechaRequerida),
                sector: validaciones.textoObligatorio(d.sector, "el sector de entrega")
            });
            return Object.keys(this.errores).length === 0;
        },

        enfocarPrimerError() {
            this.$nextTick(() => {
                const campo = this.$refs.formulario.querySelector('[aria-invalid="true"]');
                if (campo) {
                    campo.focus();
                }
            });
        },

        async enviar() {
            this.resultado = "";
            if (!this.validar()) {
                this.estado = "Formulario con errores";
                this.enfocarPrimerError();
                return;
            }

            // Solo se envían los campos que acepta el Backend (SolicitudPedido)
            const pedido = {
                cliente: this.datos.nombre.trim(),
                cantidad: Number(this.datos.cantidad),
                fecha_requerida: this.datos.fechaRequerida,
                estado: "pendiente"
            };

            this.enviando = true;
            try {
                const respuesta = await api.crearPedido(pedido);
                this.resultado = "Solicitud N° " + respuesta.pedido.id + " registrada con estado Pendiente. " +
                    "Hielos del Maipo se contactará para confirmar la fecha de entrega.";
                this.estado = "Solicitud enviada";
                this.$store.pedidos.cargarPedidos(); // actualiza la tabla de administración
                this.datos = {
                    nombre: "", correo: "", telefono: "", producto: "",
                    cantidad: "", fechaRequerida: "", sector: "", comentario: ""
                };
            } catch (error) {
                this.resultado = error.message;
                this.estado = "Error al enviar";
            } finally {
                this.enviando = false;
            }
        }
    }));
});
