<?php
// Enrutador para el servidor de desarrollo de PHP.
// Se inicia con: php -S localhost:5500 servidor.php

$ruta = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Las peticiones a /api/... las responde la API simulada
if (str_starts_with($ruta, '/api/') || $ruta === '/api') {
    require __DIR__ . '/api-simulada/api.php';
    return true;
}

// Los archivos internos de la API no se pueden abrir desde el navegador
if (str_starts_with($ruta, '/api-simulada') || $ruta === '/servidor.php') {
    http_response_code(403);
    echo 'Acceso no permitido.';
    return true;
}

// El resto (index.html, css, js) se entrega como archivo normal
return false;
