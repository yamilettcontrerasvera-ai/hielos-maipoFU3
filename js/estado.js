// ESTADO COMPARTIDO (Alpine.store)
// Datos que usan varios componentes: pedidos de la página actual, estados,
// filtros, paginación, ventana abierta y mensajes.

document.addEventListener("alpine:init", () => {
    Alpine.store("pedidos", {
        lista: [],
        estados: [],
        cargando: false,
        errorCarga: "",

        filtroEstado: "",   // se envía al Backend (?estado=)
        busqueda: "",       // se aplica en el navegador sobre la página cargada
        pagina: 1,
        ultimaPagina: 1,
        total: 0,

        modal: null,              // "producto", "detalle", "editar", "eliminar" o null
        idSeleccionado: null,
        pedidoEnEdicion: null,
        pedidoAEliminar: null,
        productoSeleccionado: null,

        mensaje: { texto: "", tipo: "exito" },

        async init() {
            await this.cargarEstados();
        },

        // Los estados se piden una sola vez y se reutilizan en filtros, tabla y edición
        async cargarEstados() {
            try {
                this.estados = await api.listarEstados();
            } catch (error) {
                this.mostrarMensaje("No se pudieron cargar los estados de los pedidos.", "error");
            }
        },

        async cargarPedidos(pagina = this.pagina) {
            this.cargando = true;
            this.errorCarga = "";
            try {
                const respuesta = await api.listarPedidos(this.filtroEstado, pagina);
                this.lista = respuesta.data;
                this.pagina = respuesta.current_page;
                this.ultimaPagina = respuesta.last_page;
                this.total = respuesta.total;
            } catch (error) {
                this.errorCarga = error.message;
            } finally {
                this.cargando = false;
            }
        },

        // Búsqueda por cliente en la página cargada (el Backend no tiene un filtro por nombre)
        get pedidosVisibles() {
            const texto = normalizar(this.busqueda.trim());
            return this.lista.filter((pedido) => normalizar(pedido.cliente).includes(texto));
        },

        nombreEstado(valor) {
            const estado = this.estados.find((e) => e.valor === valor);
            return estado ? estado.nombre : valor;
        },

        // Después de editar o cambiar el estado se reemplaza solo esa fila
        reemplazarPedido(pedido) {
            const posicion = this.lista.findIndex((p) => p.id === pedido.id);
            if (posicion !== -1) {
                this.lista[posicion] = pedido;
            }
        },

        abrir(modal) {
            this.modal = modal;
        },

        cerrarModal() {
            this.modal = null;
        },

        mostrarMensaje(texto, tipo = "exito") {
            this.mensaje = { texto: texto, tipo: tipo };
        }
    });
});

// Quita tildes y mayúsculas para comparar textos ("Muñoz" = "munoz")
function normalizar(texto) {
    return (texto || "").toString().normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
