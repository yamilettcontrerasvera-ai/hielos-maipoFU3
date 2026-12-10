// VALIDACIONES REUTILIZABLES
// Las usan el formulario de solicitud (clientes) y la edición de pedidos (administración).
// Cada función devuelve un texto con el error, o "" si el dato es correcto.

const validaciones = {
    textoObligatorio(valor, nombreCampo, maximo = 100) {
        const texto = (valor || "").trim();
        if (texto === "") {
            return "Ingresa " + nombreCampo + ".";
        }
        if (texto.length > maximo) {
            return "Máximo " + maximo + " caracteres.";
        }
        return "";
    },

    correo(valor) {
        const texto = (valor || "").trim();
        if (texto === "") {
            return "Ingresa tu correo electrónico.";
        }
        // texto @ texto . texto
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto)) {
            return "Ingresa un correo válido, por ejemplo nombre@correo.cl.";
        }
        return "";
    },

    telefono(valor) {
        const texto = valor || "";
        const digitos = texto.replace(/\D/g, "");
        if (/\p{L}/u.test(texto) || digitos.length < 8) {
            return "Ingresa un teléfono válido (al menos 8 números, sin letras).";
        }
        return "";
    },

    cantidad(valor) {
        const numero = Number(valor);
        if (valor === "" || !Number.isInteger(numero) || numero < 1) {
            return "La cantidad debe ser un número entero mayor o igual a 1.";
        }
        return "";
    },

    fechaRequerida(valor, permitirPasada = false) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(valor || "")) {
            return "Selecciona la fecha en que necesitas el pedido.";
        }
        if (!permitirPasada && valor < hoyEnChile()) {
            return "La fecha no puede ser anterior a hoy.";
        }
        return "";
    },

    opcion(valor, nombreCampo) {
        return valor ? "" : "Selecciona " + nombreCampo + ".";
    },

    // Revisa varias reglas y devuelve solo los campos con error
    revisar(reglas) {
        const errores = {};
        for (const campo in reglas) {
            if (reglas[campo]) {
                errores[campo] = reglas[campo];
            }
        }
        return errores;
    }
};
