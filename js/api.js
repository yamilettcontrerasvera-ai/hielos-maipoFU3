// SERVICIO DE API
// Todas las peticiones al Backend están aquí. Los componentes no usan fetch
// directamente: llaman a estas funciones. Así, si cambia la API, se cambia un solo archivo.

const api = {
    async solicitar(url, opciones = {}) {
        let respuesta;
        try {
            respuesta = await fetch(url, {
                ...opciones,
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                }
            });
        } catch (error) {
            if (window.location.protocol === "file:") {
                throw new Error("La página se abrió con doble clic. Ábrela desde http://localhost:5500 (ver README).");
            }
            throw new Error("No se pudo conectar con el servidor. Revisa que la API esté encendida.");
        }

        const datos = await respuesta.json().catch(() => null);

        if (!respuesta.ok) {
            const error = new Error(mensajeSegunEstado(respuesta.status));
            error.estado = respuesta.status;
            // Laravel envía los errores por campo en "errors"; solo se usa el nombre del campo
            error.campos = Object.keys((datos && datos.errors) || {});
            throw error;
        }
        return datos;
    },

    // Estados posibles de un pedido (archivo JSON del Frontend)
    listarEstados() {
        return this.solicitar(CONFIG.urlEstados);
    },

    // Catálogo ilustrativo de formatos de hielo (archivo JSON del Frontend)
    listarProductos() {
        return this.solicitar(CONFIG.urlProductos);
    },

    // GET /solicitudes-pedido?estado=&page=  (el Backend entrega 5 por página)
    listarPedidos(estado = "", pagina = 1) {
        const parametros = new URLSearchParams({ page: pagina });
        if (estado) {
            parametros.set("estado", estado);
        }
        return this.solicitar(CONFIG.urlApi + "/solicitudes-pedido?" + parametros);
    },

    obtenerPedido(id) {
        return this.solicitar(CONFIG.urlApi + "/solicitudes-pedido/" + encodeURIComponent(id));
    },

    crearPedido(pedido) {
        return this.solicitar(CONFIG.urlApi + "/solicitudes-pedido", {
            method: "POST",
            body: JSON.stringify(pedido)
        });
    },

    actualizarPedido(id, pedido) {
        return this.solicitar(CONFIG.urlApi + "/solicitudes-pedido/" + encodeURIComponent(id), {
            method: "PUT",
            body: JSON.stringify(pedido)
        });
    },

    // PATCH: cambio parcial, solo el estado
    cambiarEstado(id, estado) {
        return this.solicitar(CONFIG.urlApi + "/solicitudes-pedido/" + encodeURIComponent(id), {
            method: "PATCH",
            body: JSON.stringify({ estado: estado })
        });
    },

    eliminarPedido(id) {
        return this.solicitar(CONFIG.urlApi + "/solicitudes-pedido/" + encodeURIComponent(id), {
            method: "DELETE"
        });
    },

    // Programación de entregas asociada a un pedido (servicio U3 del Backend)
    listarProgramaciones(idPedido) {
        const parametros = new URLSearchParams({ solicitud_pedido_id: idPedido });
        return this.solicitar(CONFIG.urlApi + "/programaciones-entrega?" + parametros);
    }
};

// Mensajes claros y en español. No se muestran los textos técnicos del servidor.
function mensajeSegunEstado(estado) {
    if (estado === 422) {
        return "Revisa los datos ingresados.";
    }
    if (estado === 404) {
        return "El pedido no existe o ya fue eliminado.";
    }
    if (estado === 409) {
        return "La acción no se puede realizar por el estado actual del pedido.";
    }
    if (estado >= 500) {
        return "El servidor tuvo un problema. Inténtalo nuevamente en unos minutos.";
    }
    return "No se pudo completar la acción. Inténtalo nuevamente.";
}
