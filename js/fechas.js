// FUNCIONES DE FECHAS
// El Backend guarda las fechas de registro en hora UTC (Londres) y la empresa
// trabaja con la hora de Chile. Estas funciones evitan que la fecha o la hora
// se muestren corridas (ver "Problema técnico resuelto" en el README).

const ZONA_HORARIA = "America/Santiago";

// "2026-12-12" -> "12-12-2026". Se separa el texto: no se usa new Date(),
// porque el navegador lo tomaría como medianoche UTC y en Chile mostraría el día anterior.
function formatearFecha(fecha) {
    if (!fecha) {
        return "Sin fecha";
    }
    const [anio, mes, dia] = fecha.slice(0, 10).split("-");
    return dia + "-" + mes + "-" + anio;
}

// "2026-12-10T01:52:41.000000Z" (UTC) -> "09-12-2026, 22:52" (hora de Chile)
function formatearFechaHora(fechaUtc) {
    if (!fechaUtc) {
        return "Sin registro";
    }
    return new Date(fechaUtc).toLocaleString("es-CL", {
        timeZone: ZONA_HORARIA,
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

// Fecha de hoy en Chile con formato AAAA-MM-DD (para el mínimo del calendario).
// No se usa toISOString(), porque entrega la fecha UTC: después de las 21:00
// (o 20:00 en horario de invierno) ya sería "mañana".
function hoyEnChile() {
    return new Intl.DateTimeFormat("en-CA", { timeZone: ZONA_HORARIA }).format(new Date());
}
