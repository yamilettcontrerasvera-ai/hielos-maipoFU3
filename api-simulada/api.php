<?php
// API SIMULADA de Hielos del Maipo.
// Copia el MISMO contrato de la API Laravel del ramo Desarrollo Backend
// (rutas, campos, paginación, mensajes y códigos HTTP), para poder probar
// el Frontend en un computador que no tenga Laravel ni MySQL instalados.
// Los datos se guardan en archivos JSON. No reemplaza al Backend real.

header('Content-Type: application/json; charset=utf-8');
date_default_timezone_set('UTC'); // igual que config/app.php del Backend

const RETARDO_MS = 300;          // espera artificial para ver el estado "Cargando"
const POR_PAGINA_PEDIDOS = 5;    // igual que paginate(5) del Backend
const POR_PAGINA_PROGRAMACIONES = 10;
const ESTADOS_PEDIDO = ['pendiente', 'confirmado', 'cancelado'];
const ESTADOS_PROGRAMACION = ['programada', 'en_ruta', 'entregada', 'cancelada'];

$carpeta = __DIR__ . '/datos/';
foreach (['solicitudes', 'programaciones'] as $nombre) {
    if (!file_exists($carpeta . $nombre . '.json')) {
        copy($carpeta . $nombre . '-iniciales.json', $carpeta . $nombre . '.json');
    }
}

function leer($nombre)
{
    return json_decode(file_get_contents(__DIR__ . "/datos/$nombre.json"), true) ?? [];
}

function guardar($nombre, $datos)
{
    file_put_contents(__DIR__ . "/datos/$nombre.json", json_encode($datos, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
}

function responder($codigo, $datos)
{
    http_response_code($codigo);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit;
}

// Arma la respuesta paginada con las mismas claves que usa Laravel
function paginar($lista, $porPagina, $ruta)
{
    $total = count($lista);
    $ultima = max(1, (int) ceil($total / $porPagina));
    $pagina = max(1, (int) ($_GET['page'] ?? 1));
    $datos = array_slice($lista, ($pagina - 1) * $porPagina, $porPagina);
    $desde = $datos ? ($pagina - 1) * $porPagina + 1 : null;

    return [
        'current_page' => $pagina,
        'data' => array_values($datos),
        'from' => $desde,
        'last_page' => $ultima,
        'next_page_url' => $pagina < $ultima ? "$ruta?page=" . ($pagina + 1) : null,
        'path' => $ruta,
        'per_page' => $porPagina,
        'prev_page_url' => $pagina > 1 ? "$ruta?page=" . ($pagina - 1) : null,
        'to' => $desde ? $desde + count($datos) - 1 : null,
        'total' => $total,
    ];
}

function errorValidacion($errores)
{
    $primero = reset($errores)[0];
    $extra = count($errores) > 1 ? ' (and ' . (count($errores) - 1) . ' more errors)' : '';
    responder(422, ['message' => $primero . $extra, 'errors' => $errores]);
}

// Mismas reglas que SolicitudPedidoController (store y update)
function validarPedido($datos, $parcial)
{
    $errores = [];
    $reglas = [
        'cliente' => fn ($v) => is_string($v) && trim($v) !== '' && mb_strlen($v) <= 100,
        'cantidad' => fn ($v) => is_int($v) && $v >= 1,
        'fecha_requerida' => fn ($v) => is_string($v) && ($f = DateTime::createFromFormat('Y-m-d', $v)) && $f->format('Y-m-d') === $v,
        'estado' => fn ($v) => in_array($v, ESTADOS_PEDIDO, true),
    ];
    foreach ($reglas as $campo => $esValido) {
        if (!array_key_exists($campo, $datos)) {
            if (!$parcial) {
                $errores[$campo] = ["The $campo field is required."];
            }
            continue;
        }
        if (!$esValido($datos[$campo])) {
            $errores[$campo] = ["The selected $campo is invalid."];
        }
    }
    return $errores;
}

usleep(RETARDO_MS * 1000);

$ruta = trim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
$partes = explode('/', $ruta);             // ['api', 'solicitudes-pedido', '3']
$recurso = $partes[1] ?? '';
$id = $partes[2] ?? null;
$metodo = $_SERVER['REQUEST_METHOD'];
$urlBase = 'http://' . $_SERVER['HTTP_HOST'] . '/api/' . $recurso;

// ---------- /api/solicitudes-pedido ----------
if ($recurso === 'solicitudes-pedido') {
    $pedidos = leer('solicitudes');

    if ($id === null) {
        if ($metodo === 'GET') {
            $estado = $_GET['estado'] ?? '';
            if ($estado !== '' && !in_array($estado, ESTADOS_PEDIDO, true)) {
                errorValidacion(['estado' => ['The selected estado is invalid.']]);
            }
            $lista = array_filter($pedidos, fn ($p) => $estado === '' || $p['estado'] === $estado);
            responder(200, paginar(array_values($lista), POR_PAGINA_PEDIDOS, $urlBase));
        }
        if ($metodo === 'POST') {
            $datos = json_decode(file_get_contents('php://input'), true) ?? [];
            if ($errores = validarPedido($datos, false)) {
                errorValidacion($errores);
            }
            $ahora = gmdate('Y-m-d\TH:i:s.000000\Z');
            $ids = array_column($pedidos, 'id');
            $nuevo = [
                'cliente' => $datos['cliente'],
                'cantidad' => $datos['cantidad'],
                'fecha_requerida' => $datos['fecha_requerida'],
                'estado' => $datos['estado'],
                'updated_at' => $ahora,
                'created_at' => $ahora,
                'id' => $ids ? max($ids) + 1 : 1,
            ];
            $pedidos[] = $nuevo;
            guardar('solicitudes', $pedidos);
            responder(201, ['mensaje' => 'Pedido registrado correctamente', 'pedido' => $nuevo]);
        }
        responder(405, ['message' => 'Método no permitido.']);
    }

    $posicion = ctype_digit($id) ? array_search((int) $id, array_column($pedidos, 'id'), true) : false;
    if ($posicion === false) {
        responder(404, ['message' => 'Pedido no encontrado.']);
    }

    if ($metodo === 'GET') {
        responder(200, $pedidos[$posicion]);
    }
    if ($metodo === 'PUT' || $metodo === 'PATCH') {
        $datos = json_decode(file_get_contents('php://input'), true) ?? [];
        $datos = array_intersect_key($datos, array_flip(['cliente', 'cantidad', 'fecha_requerida', 'estado']));
        if ($errores = validarPedido($datos, true)) {
            errorValidacion($errores);
        }
        if (!$datos) {
            responder(422, ['mensaje' => 'Debes enviar al menos un dato para actualizar']);
        }
        $anterior = $pedidos[$posicion]['estado'];
        $pedidos[$posicion] = array_merge($pedidos[$posicion], $datos, ['updated_at' => gmdate('Y-m-d\TH:i:s.000000\Z')]);
        guardar('solicitudes', $pedidos);
        $respuesta = ['mensaje' => 'Pedido actualizado correctamente', 'pedido' => $pedidos[$posicion]];
        if ($metodo === 'PATCH' && isset($datos['estado'])) {
            $respuesta['cambio_estado'] = ['anterior' => $anterior, 'actual' => $datos['estado']];
        }
        responder(200, $respuesta);
    }
    if ($metodo === 'DELETE') {
        $idPedido = $pedidos[$posicion]['id'];
        array_splice($pedidos, $posicion, 1);
        guardar('solicitudes', $pedidos);
        // Igual que cascadeOnDelete: se borran sus programaciones
        guardar('programaciones', array_values(array_filter(leer('programaciones'), fn ($p) => $p['solicitud_pedido_id'] !== $idPedido)));
        responder(200, ['mensaje' => 'Pedido eliminado correctamente']);
    }
    responder(405, ['message' => 'Método no permitido.']);
}

// ---------- /api/programaciones-entrega (solo consulta, que es lo que usa el Frontend) ----------
if ($recurso === 'programaciones-entrega' && $metodo === 'GET' && $id === null) {
    $pedidos = array_column(leer('solicitudes'), null, 'id');
    $lista = leer('programaciones');
    foreach (['fecha' => 'fecha_entrega', 'estado' => 'estado', 'solicitud_pedido_id' => 'solicitud_pedido_id'] as $param => $campo) {
        if (($_GET[$param] ?? '') !== '') {
            $lista = array_filter($lista, fn ($p) => (string) $p[$campo] === $_GET[$param]);
        }
    }
    usort($lista, fn ($a, $b) => [$a['fecha_entrega'], $a['franja_horaria']] <=> [$b['fecha_entrega'], $b['franja_horaria']]);
    foreach ($lista as &$p) {
        $pedido = $pedidos[$p['solicitud_pedido_id']] ?? null;
        $p['solicitud_pedido'] = $pedido ? array_intersect_key($pedido, array_flip(['id', 'cliente', 'cantidad', 'estado'])) : null;
    }
    responder(200, paginar(array_values($lista), POR_PAGINA_PROGRAMACIONES, $urlBase));
}

responder(404, ['message' => 'Ruta no encontrada.']);
