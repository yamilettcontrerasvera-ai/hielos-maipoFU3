// CONFIGURACIÓN DE LA APLICACIÓN
// Aquí se cambia la dirección de la API sin tocar el resto del código.
// No guardar contraseñas, tokens ni datos sensibles en este archivo.
const CONFIG = {
    // Opción 1 (recomendada): API Laravel del ramo Desarrollo Backend
    urlApi: "http://localhost:8000/api",

    // Opción 2: API simulada incluida en este proyecto (no necesita Laravel ni MySQL).
    // Para usarla, comentar la línea de arriba y quitar las barras de la siguiente:
    // urlApi: "/api",

    // Archivo con los estados de un pedido (el Backend no tiene un endpoint para esto)
    urlEstados: "datos/estados.json",
    urlProductos: "datos/productos.json",

    duracionMensaje: 5000 // milisegundos que se muestra un mensaje de éxito
};
