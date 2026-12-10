// COMPONENTE: barraNavegacion
// Menú principal. En celular se abre con el botón "Menú" (hamburguesa)
// y se cierra solo al elegir una opción o al presionar Escape.
document.addEventListener("alpine:init", () => {
    Alpine.data("barraNavegacion", () => ({
        menuAbierto: false,

        alternar() {
            this.menuAbierto = !this.menuAbierto;
        },

        // Se llama al hacer clic en cualquier enlace del menú
        cerrar() {
            this.menuAbierto = false;
        }
    }));
});
