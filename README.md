# Hielos del Maipo · Frontend U3

**Desarrollo Frontend · Evaluación Sumativa Unidad 3 · IPSS**

| Dato | Detalle |
| --- | --- |
| Equipo | CONTRERAS_VERA (trabajo individual) |
| Integrante | Yamilett Contreras Vera |
| Repositorio (público) | https://github.com/yamilettcontrerasvera-ai/hielos-maipoFU3 |
| Framework | Alpine.js 3.17.5 (archivo local, el mismo de la U2) |
| Backend que consume | API Laravel de Hielos del Maipo (ramo Desarrollo Backend) |

> Proyecto académico. Todos los datos son **ficticios**. No se realizan ventas, pagos ni repartos reales.

---

## Contenido

1. [Problema y solución](#1-problema-y-solución)
2. [Tecnologías y versiones](#2-tecnologías-y-versiones)
3. [Estructura del proyecto](#3-estructura-del-proyecto)
4. [Componentes](#4-componentes)
5. [Instalación, configuración y ejecución](#5-instalación-configuración-y-ejecución)
6. [Despliegue en entorno de prueba e integración](#6-despliegue-en-entorno-de-prueba-e-integración)
7. [Endpoints consumidos](#7-endpoints-consumidos)
8. [Buenas prácticas aplicadas al proyecto](#8-buenas-prácticas-aplicadas-al-proyecto)
9. [Seguridad](#9-seguridad)
10. [Optimizaciones](#10-optimizaciones)
11. [Accesibilidad y usabilidad](#11-accesibilidad-y-usabilidad)
12. [Problema técnico resuelto](#12-problema-técnico-resuelto)
13. [Control de versiones](#13-control-de-versiones)
14. [Retrospectiva y mejora continua](#14-retrospectiva-y-mejora-continua)
15. [Demostración](#15-demostración)
16. [Evidencias](#16-evidencias)
17. [Uso de inteligencia artificial](#17-uso-de-inteligencia-artificial)

---

## 1. Problema y solución

**Problema.** Hielos del Maipo registra sus pedidos en planillas Excel y cuadernos. Las solicitudes llegan con horarios cambiantes, lo que dificulta planificar las entregas y aumenta los tiempos y costos de reparto.

**Progresión del proyecto:**

| Unidad | Qué se hizo |
| --- | --- |
| U1 | Prototipo del sitio con HTML y CSS: secciones, catálogo y formulario de solicitud. |
| U2 | Validaciones, contenido dinámico y Alpine.js como framework local. |
| **U3** | El formulario **registra la solicitud en el Backend** y se agregó la sección **"Consulta de pedidos"** para la empresa: listar, ver el detalle con su programación de entrega, editar, cambiar el estado, eliminar, buscar y filtrar por estado. También se agregaron **modo día/noche**, menú hamburguesa que se cierra solo y mejoras de accesibilidad. |

**Cómo funciona:**

1. El cliente completa el formulario y presiona "Enviar". La solicitud se guarda en el Backend con estado **Pendiente**.
2. En "Consulta de pedidos", la persona encargada de logística ve todas las solicitudes, las filtra por estado y revisa su programación de entrega.
3. Al hablar con el cliente, cambia la fecha o el estado (**Confirmado** o **Cancelado**) o elimina la solicitud.

---

## 2. Tecnologías y versiones

| Tecnología | Versión | Uso | Dónde se ejecuta |
| --- | --- | --- | --- |
| HTML5 y CSS3 | — | Estructura, diseño, modo noche y adaptación a pantallas | Navegador |
| JavaScript | ES2020 | Lógica y consumo de la API con `fetch` | Navegador |
| **Alpine.js** | **3.17.5** (local) | Componentes (`Alpine.data`), estado compartido (`Alpine.store`) y directivas (`x-data`, `x-for`, `x-model`, `x-show`, `x-on`, `x-bind`, `x-text`) | Navegador |
| PHP | 8.3 o superior | Servidor de prueba del Frontend (`php -S`) y API simulada | Computador (servidor) |
| Backend Laravel | Laravel 13, PHP 8.4, MySQL | API real de solicitudes de pedido | Computador (servidor) |
| Navegador probado | Google Chrome | Pruebas | — |

No se necesita Node.js, npm ni Internet: Alpine.js está guardado en `js/vendor/`.

---

## 3. Estructura del proyecto

```
hielos-maipo-u3/
├── index.html                    Página (U1 y U2) + sección "Consulta de pedidos" (U3)
├── css/estilos.css               Estilos, modo día/noche y diseño adaptable
├── img/                          Fotografías reales de hielo (Pexels), reducidas para la web
├── datos/
│   ├── estados.json              Estados de un pedido (pendiente, confirmado, cancelado)
│   └── productos.json            Formatos de hielo del catálogo
├── js/
│   ├── config.js                 Configuración: dirección de la API
│   ├── api.js                    Todas las peticiones (fetch) en un solo lugar
│   ├── estado.js                 Estado compartido (Alpine.store "pedidos")
│   ├── validaciones.js           Validaciones reutilizables (correo, teléfono, cantidad, fecha…)
│   ├── fechas.js                 Formato de fechas y hora de Chile
│   ├── componentes/              Un archivo por componente
│   └── vendor/alpine.min.js      Alpine.js local
├── api-simulada/                 API de prueba con el MISMO contrato que la API Laravel
│   ├── api.php
│   └── datos/*-iniciales.json    Datos ficticios iniciales
├── servidor.php                  Enrutador del servidor de prueba de PHP
├── evidencias/                   Capturas y registro de pruebas
└── README.md
```

---

## 4. Componentes

Cada componente está en su propio archivo en `js/componentes/` y se registra con `Alpine.data()`. En `index.html` se usa con `x-data="nombreDelComponente"`. Los datos que usan varios componentes están en el **estado compartido** `Alpine.store("pedidos")` (`js/estado.js`), y todas las peticiones pasan por `js/api.js`.

```
              datos/*.json        API Laravel (o API simulada)
                    ▲                       ▲
                    └──────── js/api.js ────┘
                                  ▲
                      Alpine.store("pedidos")   ◄── js/validaciones.js, js/fechas.js
     ┌──────────────┬─────────────┼──────────────┬─────────────────┐
barraNavegacion  catalogoProductos  formularioSolicitud  filtrosPedidos  tablaPedidos  mensajesEstado
selectorTema         │ "Consultar formato"                          │ Ver / Editar / Eliminar
                     ▼                                              ▼
           ventanaModal('producto')        ventanaModal('detalle')  → detallePedido
                                           ventanaModal('editar')   → edicionPedido
                                           ventanaModal('eliminar') → confirmarEliminacion
```

| Componente | Ubicación (lógica · uso en HTML) | Responsabilidad | Información que recibe | Relación con otros |
| --- | --- | --- | --- | --- |
| `barraNavegacion` | `js/componentes/barra-navegacion.js` (líneas 1-17) · `index.html` 13-36 | Menú principal. En celular abre el menú hamburguesa y lo **cierra solo** al elegir una opción o con Escape. | — | Contiene a `selectorTema` y el enlace a "Consulta de pedidos". |
| `selectorTema` | `selector-tema.js` (1-29) · `index.html` 30-34 | Cambia entre modo día y noche y lo guarda en el navegador. | Preferencia del sistema operativo (`prefers-color-scheme`). | Cambia las variables de color de todo el sitio. |
| `catalogoProductos` | `catalogo-productos.js` (1-26) · `index.html` 55-86 | Dibuja las tarjetas de los formatos a partir de `datos/productos.json`. | Lista de productos. | Comparte la lista con `formularioSolicitud` y abre `ventanaModal('producto')`. |
| `formularioSolicitud` | `formulario-solicitud.js` (1-87) · `index.html` 88-174 | Formulario del cliente: valida, muestra el resumen dinámico y registra la solicitud (**POST**). | Productos y datos que escribe el cliente. | Usa `validaciones` y `fechas`; al registrar, actualiza `tablaPedidos`. |
| `filtrosPedidos` | `filtros-pedidos.js` (1-22) · `index.html` 197-216 | Filtro por estado (lo resuelve el Backend) y búsqueda por cliente. | Estados de `datos/estados.json`. | Cambia el estado compartido; `tablaPedidos` se actualiza. |
| `tablaPedidos` | `tabla-pedidos.js` (1-79) · `index.html` 218-300 | Tabla con N°, cliente, cantidad, fecha requerida, estado y acciones. Paginación, estados de carga, error y sin resultados. Cambio de estado (**PATCH**) con botón "Aplicar". | Página de pedidos del Backend. | Abre `detallePedido`, `edicionPedido` y `confirmarEliminacion`. |
| `detallePedido` | `detalle-pedido.js` (1-63) · `index.html` 314-357 | Muestra un pedido (**GET /{id}**) y su **programación de entrega** (**GET programaciones-entrega**). | Id del pedido seleccionado. | Dentro de `ventanaModal('detalle')`; su botón "Editar" abre `edicionPedido`. |
| `edicionPedido` | `edicion-pedido.js` (1-66) · `index.html` 359-401 | Edita cliente, cantidad, fecha requerida y estado (**PUT**). | Pedido a editar y estados. | Usa las mismas `validaciones` que el formulario del cliente. |
| `confirmarEliminacion` | `confirmar-eliminacion.js` (1-25) · `index.html` 403-418 | Pide confirmación y elimina (**DELETE**). | Pedido a eliminar. | Dentro de `ventanaModal('eliminar')`; recarga la página de la tabla. |
| `mensajesEstado` | `mensajes-estado.js` (1-21) · `index.html` 188-195 | Avisos de éxito y error. Los de éxito se ocultan solos a los 5 segundos. | Mensaje del estado compartido. | Lo usan la tabla, la edición y la eliminación. |
| `ventanaModal(nombre)` | `ventana-modal.js` (1-32) · `index.html` 305, 315, 360 y 404 | **Componente reutilizable** para cualquier ventana `<dialog>`: abre, cierra con Escape y devuelve el foco al botón que la abrió. | El nombre de la ventana (parámetro). | Se usa **4 veces**: producto, detalle, editar y eliminar. |

**Módulos reutilizables** (no son componentes visuales, pero los usan varios componentes):

| Módulo | Ubicación | Se reutiliza en |
| --- | --- | --- |
| `validaciones` | `js/validaciones.js` | `formularioSolicitud` y `edicionPedido` (por ejemplo, `validaciones.cantidad()` se usa en ambos). |
| Fechas | `js/fechas.js` | Formulario, tabla, detalle y resumen. |
| `api` | `js/api.js` | Todos los componentes que consultan datos. |

**Por qué es modular y cómo puede crecer:** cada componente tiene un archivo y una sola responsabilidad. Si se agrega, por ejemplo, la creación de programaciones de entrega, se crea un componente nuevo que use `api.js` y `ventanaModal('programar')`, sin modificar los demás.

---

## 5. Instalación, configuración y ejecución

### Requisitos

- PHP 8.3 o superior (en el computador de desarrollo está en `C:\php84`).
- Google Chrome, Edge o Firefox actualizados.
- Para usar el Backend real: el proyecto Laravel `hielos-maipo` del ramo Desarrollo Backend, con MySQL (AppServ) encendido.

### Opción A: con el Backend Laravel (integración real)

**Terminal 1: Backend** (dentro de la carpeta del proyecto Laravel `hielos-maipo`):

```powershell
cd C:\Universidad\Desarrollo_backend\entregas\hielos-maipo
php artisan serve
```

Debe aparecer `Server running on [http://127.0.0.1:8000]`.

**Terminal 2: Frontend** (dentro de la carpeta `hielos-maipo-u3`):

```powershell
php -S localhost:5500 servidor.php
```

Abrir en el navegador: **http://localhost:5500**

### Opción B: sin Laravel (API simulada)

1. En `js/config.js`, poner `//` delante de `urlApi: "http://localhost:8000/api",` y quitar las `//` de `urlApi: "/api",`.
2. Ejecutar solo la terminal 2 y abrir **http://localhost:5500**.

La API simulada (`api-simulada/api.php`) responde con las **mismas rutas, campos, paginación y códigos HTTP** que la API Laravel. Sirve para probar el Frontend en un computador que no tenga MySQL.

> **Importante:** no abrir `index.html` con doble clic. El navegador bloquea las peticiones a la API (ver sección 12).

### Variables de configuración (`js/config.js`)

| Variable | Valor | Para qué sirve |
| --- | --- | --- |
| `urlApi` | `http://localhost:8000/api` | Dirección de la API Laravel. Con la API simulada es `/api`. |
| `urlEstados` | `datos/estados.json` | Estados de un pedido (el Backend no tiene un endpoint para esto). |
| `urlProductos` | `datos/productos.json` | Formatos de hielo del catálogo. |
| `duracionMensaje` | `5000` | Milisegundos que se muestra un mensaje de éxito. |

Para volver a los datos iniciales de la API simulada, borrar `api-simulada/datos/solicitudes.json` y `programaciones.json` (se vuelven a crear solos).

---

## 6. Despliegue en entorno de prueba e integración

El despliegue se realizó en un **entorno de prueba local** (`localhost`), porque la empresa no cuenta con un servidor y el Backend usa PHP y MySQL.

| Paso | Acción | Resultado esperado |
| --- | --- | --- |
| 1 | Encender MySQL (AppServ) y ejecutar `php artisan serve` en el Backend | `Server running on [http://127.0.0.1:8000]` |
| 2 | Ejecutar `php -S localhost:5500 servidor.php` en el Frontend | `Development Server (http://localhost:5500) started` |
| 3 | Abrir `http://localhost:5500` y bajar a "Consulta de pedidos" | La tabla muestra 5 pedidos y "Página 1 de N" |
| 4 | Enviar una solicitud desde el formulario | Aparece "Solicitud N° X registrada…" y el total de pedidos aumenta en 1 |
| 5 | Cambiar un estado, editar, ver el detalle y eliminar | Aparece el mensaje verde de cada acción |
| 6 | Revisar F12 → pestaña **Red (Network)** | Se ven las peticiones GET, POST, PUT, PATCH y DELETE con código 200 o 201 |

**Verificación realizada con la API simulada** (mismo contrato): se ejecutó una prueba completa en Chrome. Las peticiones registradas y el resultado están en `evidencias/U3_13_PRUEBAS_REGISTRO.txt`. La consola del navegador terminó **sin errores**.

**Verificación con el Backend Laravel (10-12-2026):** con `php artisan serve` y el Frontend encendidos, la sección "Consulta de pedidos" mostró los datos reales de la base de datos: página 1 de 204, 1019 pedidos en total (`evidencias/U3_14_LARAVEL_LISTADO_REAL.png`). En la pestaña Red se ve la petición `GET http://localhost:8000/api/solicitudes-pedido?page=1` con respuesta **200 OK**, `Content-Type: application/json` y el encabezado CORS `Access-Control-Allow-Origin: *` enviado por Laravel (`evidencias/U3_15_RED_GET_LARAVEL_200.png`).

**Posibles fallas y solución:**

| Falla | Causa probable | Solución |
| --- | --- | --- |
| "No se pudo conectar con el servidor" | El Backend (`php artisan serve`) o MySQL están apagados. | Encender AppServ y ejecutar `php artisan serve`. |
| Error de **CORS** en la consola | El Backend no permite peticiones desde `localhost:5500`. | En el Backend ejecutar `php artisan config:publish cors` y revisar que `paths` incluya `api/*` y `allowed_origins` incluya `http://localhost:5500`. |
| "La página se abrió con doble clic" | Se abrió `index.html` como archivo. | Abrir `http://localhost:5500`. |
| `Address already in use` | El puerto está ocupado. | Usar otro puerto, por ejemplo `php -S localhost:5501 servidor.php`. |
| `php` no se reconoce | PHP no está en el PATH de Windows. | Usar la ruta completa: `C:\php84\php.exe -S localhost:5500 servidor.php`. |

---

## 7. Endpoints consumidos

Todas las peticiones están en `js/api.js` y usan `Accept: application/json` y `Content-Type: application/json`. Las rutas son las de la API Laravel (`routes/api.php` del Backend).

| Método | URL | Propósito | Parámetros o cuerpo | Información enviada | Información recibida |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/solicitudes-pedido` | Listar pedidos (5 por página) | `page` y `estado` opcionales en la URL | — | `200` + `{ current_page, data: [...], last_page, total, ... }` |
| GET | `/api/solicitudes-pedido/{id}` | Ver el detalle de un pedido | `id` en la URL | — | `200` + pedido · `404` |
| POST | `/api/solicitudes-pedido` | Registrar la solicitud del formulario | Cuerpo JSON | `{ cliente, cantidad, fecha_requerida, estado: "pendiente" }` | `201` + `{ mensaje, pedido }` · `422` |
| PUT | `/api/solicitudes-pedido/{id}` | Editar un pedido | `id` + cuerpo JSON | `{ cliente, cantidad, fecha_requerida, estado }` | `200` + `{ mensaje, pedido }` · `404` · `422` |
| PATCH | `/api/solicitudes-pedido/{id}` | Cambiar **solo** el estado | `id` + cuerpo JSON | `{ estado }` | `200` + `{ mensaje, pedido, cambio_estado: { anterior, actual } }` |
| DELETE | `/api/solicitudes-pedido/{id}` | Eliminar un pedido | `id` en la URL | — | `200` + `{ mensaje }` · `404` |
| GET | `/api/programaciones-entrega` | Ver la programación de entrega de un pedido | `solicitud_pedido_id` en la URL | — | `200` + `{ data: [{ fecha_entrega, franja_horaria, direccion_entrega, observaciones, estado }] }` |
| GET | `datos/estados.json` | Estados para filtros y selectores | — | — | `[{ valor, nombre }]` |
| GET | `datos/productos.json` | Catálogo y lista del formulario | — | — | `[{ id, nombre, descripcion }]` |

**Ejemplo POST:**

```json
{ "cliente": "Cliente de Prueba", "cantidad": 8, "fecha_requerida": "2026-12-20", "estado": "pendiente" }
```

**Manejo de respuestas en la interfaz:**

| Situación | Qué ve el usuario |
| --- | --- |
| Cargando | "Cargando pedidos…", "Cargando pedido…" y botones "Enviando…", "Guardando…" y "Eliminando…" desactivados |
| Sin resultados | "No hay pedidos que coincidan con los filtros." |
| Éxito | Mensaje verde, por ejemplo "Pedido N° 1: estado cambiado de Pendiente a Confirmado." |
| 422 (datos inválidos) | "Revisa los datos ingresados." y el campo marcado en rojo |
| 404 | "El pedido no existe o ya fue eliminado." |
| 500 o servidor apagado | Mensaje general y botón **Reintentar** |
| La programación falla, pero el pedido no | Se muestra el pedido y el aviso "No se pudo consultar la programación de entrega." |

**Alcance de la integración:** el Frontend consume las 6 operaciones de `solicitudes-pedido` y la consulta de `programaciones-entrega`. Crear, reprogramar o cambiar el estado de una programación existe en el Backend, pero no se incluyó en esta interfaz (queda para una siguiente iteración, sección 14).

---

## 8. Buenas prácticas aplicadas al proyecto

| # | Práctica | Propósito | Forma de aplicación | Evidencia (ubicación) | Justificación técnica |
| --- | --- | --- | --- | --- | --- |
| 1 | **Componentes con una sola responsabilidad** | Que cada parte se entienda y se cambie sin afectar a las demás. | Un archivo por componente, registrado con `Alpine.data()`. | `js/componentes/` (11 archivos) | Es la forma propia de Alpine.js de crear componentes reutilizables. |
| 2 | **Reutilización de componentes** | Escribir menos código y corregir en un solo lugar. | `ventanaModal(nombre)` recibe un parámetro. | `ventana-modal.js`, usado 4 veces en `index.html` | Una corrección (por ejemplo, devolver el foco) se aplica a las 4 ventanas. |
| 3 | **Estado centralizado** | Que todos los componentes muestren los mismos datos. | `Alpine.store("pedidos")` guarda la lista, filtros, página, ventana abierta y mensajes. | `js/estado.js` | Evita copias de datos que se desincronizan. |
| 4 | **Consumo de API centralizado** | Cambiar la API modificando un solo archivo. | Ningún componente usa `fetch`; todos llaman a `api.*`. | `js/api.js` | Si cambia una ruta del Backend, se edita una línea. |
| 5 | **Configuración separada del código** | Pasar del Backend real a la API simulada sin tocar componentes. | Dirección de la API en un archivo. | `js/config.js` | Permite que otra persona ejecute el proyecto en otro entorno. |
| 6 | **Validaciones reutilizables** | Mismas reglas en todos los formularios. | Funciones que devuelven el texto del error. | `js/validaciones.js`, usado en `formulario-solicitud.js` y `edicion-pedido.js` | La regla de cantidad (entero ≥ 1) es la misma del Backend (`min:1`). |
| 7 | **Tratamiento de errores** | Que el usuario siempre sepa qué pasó. | `try/catch` en cada petición y mensajes según el código HTTP. | `mensajeSegunEstado()` en `js/api.js` | No se muestran textos técnicos ni en inglés del servidor. |
| 8 | **Accesibilidad desde el diseño** | Que todas las personas puedan usar el sitio. | Etiquetas, `aria-live`, foco visible, teclado y contraste. | Sección 11 | Criterios WCAG 2.1 nivel AA. |
| 9 | **Seguridad en el Frontend** | Reducir riesgos al mostrar y enviar datos. | `x-text`, validación, campos permitidos. | Sección 9 | Previene XSS y envío de datos no esperados. |
| 10 | **Optimización de peticiones** | Menos carga para el servidor y el navegador. | Datos que se piden una vez, búsqueda local y actualización de una sola fila. | Sección 10 | Medido en las pruebas (peticiones registradas). |
| 11 | **Nomenclatura clara y comentarios útiles** | Que otra persona continúe el proyecto. | Nombres en español que dicen lo que hacen (`cargarPedidos`, `hayCambio`) y un comentario al inicio de cada archivo. | Todos los archivos de `js/` | Facilita la continuidad del proyecto por terceros. |
| 12 | **Datos fuera del HTML** | Evitar contenido repetido. | El catálogo y la lista del formulario se generan con `x-for` desde un JSON. | `datos/productos.json`, `index.html` 74-85 y 123-125 | En U2 los 6 formatos estaban escritos 2 veces en el HTML. |

---

## 9. Seguridad

| Medida | Dónde | Riesgo que reduce |
| --- | --- | --- |
| Los datos de la API se muestran con `x-text` (nunca `x-html` ni `innerHTML`). | `index.html` | **XSS**: si un cliente escribe `<script>` en su nombre, se muestra como texto y no se ejecuta. |
| Validación en el navegador y, además, en el Backend (Laravel `validate`). | `js/validaciones.js` y `SolicitudPedidoController` | Registrar datos incompletos o inválidos. |
| Solo se envían los campos que acepta el Backend; el estado inicial lo fija el código (`pendiente`). | `formulario-solicitud.js` | Que alguien envíe un estado "confirmado" desde el formulario del cliente. |
| `encodeURIComponent()` en los `id` y `URLSearchParams` en los filtros. | `js/api.js` | Que un valor extraño cambie la ruta de la petición. |
| Mensajes de error generales; no se muestran los textos técnicos del servidor. | `mensajeSegunEstado()` | Exponer información interna del Backend. |
| No hay contraseñas, tokens ni archivo `.env` en el Frontend. `.gitignore` excluye `.env`. | `js/config.js`, `.gitignore` | Publicar credenciales en GitHub. |
| Los archivos internos de la API simulada responden 403. | `servidor.php` | Descargar los datos o el código directamente. |
| Alpine.js local (sin CDN). | `js/vendor/` | Que un cambio en un servidor externo altere la aplicación. |
| Confirmación antes de eliminar y botón "Aplicar" para cambiar el estado. | `confirmarEliminacion`, `tablaPedidos` | Borrar o modificar un pedido por error. |

**Sobre archivos:** el sistema no permite subir archivos, por lo que no aplica la validación de archivos.

**Pendiente:** la sección "Consulta de pedidos" no tiene inicio de sesión porque el Backend todavía no tiene autenticación. Antes de usarla con datos reales debe protegerse con login (sección 14).

---

## 10. Optimizaciones

| # | Situación inicial | Optimización aplicada | Beneficio obtenido o esperado |
| --- | --- | --- | --- |
| 1 | En U2 los 6 formatos estaban escritos **dos veces** en el HTML (tarjetas y opciones del `<select>`). | Un solo archivo `datos/productos.json`, que se pide **una vez** y se dibuja con `x-for` en el catálogo y en el formulario. | Menos HTML repetido; agregar un formato es editar una línea. |
| 2 | Los estados se usan en 3 lugares (filtro, tabla y edición). | `datos/estados.json` se pide una sola vez al abrir la página y se guarda en el estado compartido. | 1 petición en vez de 3. |
| 3 | Buscar en la API en cada letra generaría muchas peticiones. | La búsqueda por cliente se hace en el navegador con `x-model.debounce.300ms`. | **Medido:** buscar "munoz" no generó ninguna petición nueva. |
| 4 | Después de editar o cambiar un estado se podría volver a pedir toda la lista. | Se reemplaza solo la fila con la respuesta del Backend (`reemplazarPedido`). | 1 petición en vez de 2 por cada edición o cambio de estado. |
| 5 | El detalle necesita el pedido y su programación. | Ambas peticiones se hacen **al mismo tiempo** (`Promise.allSettled`). | El detalle carga en el tiempo de la petición más lenta, no en la suma de ambas. |
| 6 | Mostrar todos los pedidos de una vez sería lento cuando haya cientos. | Se usa la **paginación del Backend** (5 por página). | Cada respuesta es pequeña, aunque crezca la base de datos. |
| 7 | Las fotos de hielo descargadas pesaban entre 1,0 y 1,5 MB cada una (más de 3500 px de ancho). | Se redujeron a 600 × 800 px (entre 45 y 80 KB) y se cargan con `loading="lazy"`, con `width` y `height` para que la página no "salte" al cargarlas (`index.html` 61-70). | Cerca de 4 MB menos por visita. |

**Auditoría de rendimiento (Lighthouse):** realizada el 10-12-2026 en Chrome (F12 → Lighthouse, modo Navigation, Desktop) sobre `http://localhost:5500/#pedidos` con el Backend Laravel encendido. Resultado: **Performance 100, Accessibility 100, Best Practices 100, SEO 82**. First Contentful Paint 0,4 s y Largest Contentful Paint 0,6 s. Captura: `evidencias/U3_16_LIGHTHOUSE.png`. El puntaje de SEO (posicionamiento en buscadores) no se trabajó porque la evaluación no lo pide.

---

## 11. Accesibilidad y usabilidad

### Criterios WCAG 2.1 aplicados

| Criterio | Aplicación |
| --- | --- |
| 1.1.1 Contenido no textual | Cada fotografía de hielo tiene un texto alternativo (`alt`) que describe lo que muestra. |
| 1.3.1 Información y relaciones | Tabla con `<th scope="col">` y `<caption>`; cada campo tiene `<label for>`. |
| 1.4.3 Contraste mínimo | Colores revisados en modo día y en modo noche (0 errores de contraste en la prueba automática). |
| 1.4.10 Adaptación | En celular la tabla se convierte en tarjetas y el menú pasa a ser hamburguesa. |
| 2.1.1 Teclado | Todo se usa con Tab, Enter, flechas y Escape. Las acciones son botones reales. |
| 2.4.1 Saltar bloques | Enlace "Saltar al contenido principal". |
| 2.4.3 Orden del foco | Al abrir "Editar", el foco va al primer campo; al cerrar una ventana vuelve al botón que la abrió. |
| 2.4.7 Foco visible | Contorno de 3 px en el elemento enfocado (naranjo en modo día y amarillo en modo noche). |
| 3.2.2 Al recibir entradas | Cambiar el estado en la tabla **no** guarda nada hasta presionar "Aplicar". |
| 3.3.1 y 3.3.3 Errores | El campo se marca en rojo (`aria-invalid`), con un texto que explica cómo corregirlo, y el foco va al primer error. |
| 4.1.3 Mensajes de estado | Avisos con `role="status"` y `aria-live`. |
| Usabilidad | Modo día/noche guardado; el menú hamburguesa se cierra solo al elegir una opción. |

### Pruebas realizadas

| Prueba | Criterio | Problema identificado | Mejora implementada | Resultado después |
| --- | --- | --- | --- | --- |
| Revisión automática con **axe-core** (reglas WCAG 2.0/2.1 A y AA) en modo día, modo noche, formulario con errores y ventana de detalle. | Contraste, etiquetas, roles, nombres | **0 incumplimientos** (27 reglas aprobadas en la página). | — | Se mantuvo en 0 después de los cambios. |
| Recorrido **solo con teclado** por la tabla de pedidos. | **3.2.2 Al recibir entradas** | Al enfocar el selector de estado y presionar una flecha, Chrome cambia la opción y el pedido **se guardaba inmediatamente** (PATCH), sin que la persona lo quisiera. | El selector solo elige; el cambio se guarda al presionar el nuevo botón **"Aplicar"**. | Con flecha abajo no se envía ninguna petición; aparece "Aplicar". |
| Abrir "Editar" con el teclado. | **2.4.3 Orden del foco** | El foco quedaba en el botón "×" (cerrar). | Se agregó `autofocus` al primer campo. | El foco queda en "Cliente". |

### Revisión con usuario de prueba externo

Se pidió a una persona que no participó en el desarrollo que hiciera estas tareas sin ayuda, con el Frontend y el Backend Laravel encendidos.

| Dato | Registro |
| --- | --- |
| Usuario de prueba | Camilo Contreras (hermano de la estudiante, no participó en el desarrollo) |
| Fecha | 10-12-2026 |
| Tareas | 1) Enviar una solicitud. 2) Encontrarla en "Consulta de pedidos". 3) Cambiarla a Confirmado. 4) Ver su detalle. 5) Activar el modo noche. |
| Resultado | Realizó las tareas sin ayuda. Dijo que el sitio era muy fácil de usar, que se veía bien y que todo cargaba rápido. |
| Comentario o dificultad | Encontró el diseño "un poco sencillo" y sugirió que se viera más interactivo. |
| Mejora implementada | Las tarjetas de productos ahora se elevan con una sombra al pasar el mouse o al llegar con el teclado (`:focus-within`), y las fotos se agrandan levemente. Si el sistema pide reducir el movimiento (`prefers-reduced-motion`), no se anima. Archivo: `css/estilos.css` líneas 264-293. |
| Evidencia | Antes: `evidencias/U3_18_FOTOS_REALES_HIELO.png` (tarjetas sin efecto). Después: `evidencias/U3_19_MEJORA_TARJETAS_HOVER.png` (tarjeta "Bolsa de 3 kg" elevada). |

---

## 12. Problema técnico resuelto

### Problema principal: fechas y horas corridas entre Frontend y Backend

**Problema.** Al integrar el Frontend con el Backend aparecieron tres errores relacionados con las fechas:

1. La **hora de registro** de un pedido no coincidía con la hora de Chile.
2. La **fecha requerida** `2026-12-12` se mostraba como **11-12-2026** si se usaba `new Date()`.
3. Después de las 21:00, el calendario del formulario no permitía elegir el **día de hoy**.

**Causa detectada.** El Backend Laravel guarda `created_at` en **UTC** (`config/app.php` → `'timezone' => 'UTC'`), mientras que la empresa trabaja con la hora de Chile (UTC-3 en verano). Además:

- `new Date("2026-12-12")` se interpreta como medianoche **UTC**, que en Chile corresponde a las 21:00 del día anterior.
- `new Date().toISOString()` entrega la fecha UTC: a las 22:30 de Chile ya es el día siguiente en UTC.

**Prueba realizada** (Chrome con zona `America/Santiago` y reloj fijado en 09-12-2026 22:30, archivo `evidencias/U3_13_PRUEBAS_REGISTRO.txt`):

| Cálculo | Resultado | ¿Correcto? |
| --- | --- | --- |
| `new Date().toISOString()` | `2026-12-10` | No (en Chile todavía es 09-12) |
| `hoyEnChile()` | `2026-12-09` | Sí |
| `new Date("2026-12-12").toLocaleDateString()` | `11-12-2026` | No |
| `formatearFecha("2026-12-12")` | `12-12-2026` | Sí |
| `formatearFechaHora("2026-12-10T01:30:00Z")` | `09-12-2026, 10:30 p. m.` | Sí (hora de Chile) |

**Alternativas consideradas y criterios de comparación:**

| Alternativa | Ventaja | Desventaja | Decisión |
| --- | --- | --- | --- |
| Cambiar el Backend a `America/Santiago` | Las horas quedarían en hora local. | Modifica otro proyecto; si el servidor se instala en otro país o cambia el horario de verano, vuelve el problema. | Descartada |
| Instalar una librería de fechas (por ejemplo, Day.js) | Funciones listas. | Agrega una dependencia para solo 3 funciones. | Descartada |
| **Guardar en UTC (Backend) y convertir al mostrar (Frontend)** con `Intl` y `toLocaleString` del navegador, indicando `America/Santiago`. | Sin dependencias; el Backend no cambia; funciona aunque el servidor esté en otro país. | Hay que usar siempre las funciones de `js/fechas.js`. | **Elegida** |

**Solución implementada.** Archivo `js/fechas.js`:

- `formatearFecha()` separa el texto `AAAA-MM-DD` sin usar `new Date()`.
- `formatearFechaHora()` convierte la hora UTC del Backend a la hora de Chile.
- `hoyEnChile()` calcula el mínimo del calendario y la validación de "fecha no anterior a hoy".

**Resultado.** Las fechas y horas coinciden con la hora de Chile en la tabla, el detalle y el formulario.

**Aprendizaje y riesgo futuro.** Cuando Frontend y Backend están en servidores distintos, por ejemplo con el Backend en un servidor de Estados Unidos, conviene **guardar en UTC y convertir solo al mostrar**. Si en el futuro se necesitan reportes por hora, el Backend también deberá convertir a la zona de Chile.

### Otros problemas de integración resueltos

| Problema | Causa | Solución |
| --- | --- | --- |
| La lista no cargaba al abrir `index.html` con doble clic. | El navegador bloquea `fetch` desde `file://` (error CORS en la consola). | Servidor `php -S localhost:5500 servidor.php` y un mensaje claro en la página (`evidencias/U3_12_ERROR_DOBLE_CLIC.png`). |
| `GET /solicitudes-pedido` no devuelve una lista, sino un objeto paginado. | El Backend usa `paginate(5)`. | Se lee `respuesta.data` y se agregaron los botones Anterior y Siguiente con `current_page` y `last_page`. |
| El formulario de U2 pide correo, teléfono, formato y sector, pero el Backend solo guarda `cliente`, `cantidad`, `fecha_requerida` y `estado`. | El modelo `SolicitudPedido` del Backend no tiene esos campos. | Se envían solo los campos aceptados y se agregó el campo "fecha requerida". Los demás datos se validan, pero no se guardan; se propuso ampliar el Backend (sección 14). |

---

## 13. Control de versiones

Repositorio público: https://github.com/yamilettcontrerasvera-ai/hielos-maipoFU3

| Rama | Contenido |
| --- | --- |
| `main` | Versión entregada. |
| `feature/consulta-pedidos` | Componentes de "Consulta de pedidos" (tabla, filtros, detalle, edición, eliminación) y API simulada. Se unió a `main` con `git merge --no-ff`. |
| `feature/fotos-hielo` | Fotografías reales de hielo optimizadas. Se unió a `main` con `git merge --no-ff`. |

Historial de commits (`git log --oneline --graph`; la captura `evidencias/U3_17_GIT_LOG.png` muestra los primeros 5 y el historial completo está en GitHub):

```
*   Une la rama feature/fotos-hielo a main
|\
| * Agrega fotografias reales de hielo optimizadas y actualiza el README
|/
* Agrega enlace del repositorio e historial de commits al README
* README con los 13 puntos de la rubrica y evidencias de pruebas
*   Une la rama feature/consulta-pedidos a main
|\
| * API simulada en PHP con el mismo contrato que la API Laravel
| * Componentes de Consulta de pedidos: tabla, filtros, detalle, edicion y eliminacion
|/
* Conexion con la API Laravel, validaciones y manejo de fechas en hora de Chile
* Estructura base del sitio Hielos del Maipo con Alpine.js local
```

Cada commit agrupa una parte del proyecto, y la rama `feature/consulta-pedidos` permitió desarrollar la sección nueva sin modificar `main` hasta que estuvo lista.

---

## 14. Retrospectiva y mejora continua

| # | Situación o problema | Mejora propuesta | Prioridad | Responsable propuesto | Acción |
| --- | --- | --- | --- | --- | --- |
| 1 | En U2 el catálogo y la lista del formulario estaban escritos dos veces; cambiar un formato obligaba a editar dos lugares. | Generar ambos desde `datos/productos.json`. | Media | Yamilett Contreras (Frontend) | **Implementada en esta entrega.** |
| 2 | El Backend no guarda correo, teléfono, formato ni sector; la empresa no puede llamar al cliente ni armar la ruta por sector. | Agregar esos campos a `SolicitudPedido` y mostrarlos en la tabla. | Alta | Equipo Backend y Frontend | Nueva migración en Laravel y una columna en `tablaPedidos`. |
| 3 | La búsqueda por cliente solo revisa la página cargada (5 pedidos). | Agregar el filtro `?cliente=` en el Backend. | Media | Equipo Backend | Agregar `when($request->filled('cliente'))` en `index()`. |
| 4 | "Consulta de pedidos" no tiene inicio de sesión. | Login para el personal de la empresa. | Alta | Equipo Backend y Frontend | Autenticación en Laravel y pantalla de ingreso. |
| 5 | La programación de entregas solo se puede ver. | Crear y reprogramar entregas desde la interfaz, ordenadas por fecha y sector. | Media | Equipo Frontend | Nuevo componente que use `POST` y `PATCH /programaciones-entrega`. |

**Cómo se tomó la decisión.** La mejora 1 se eligió porque se podía implementar dentro del plazo, sin cambiar el Backend, y reduce errores de mantenimiento. Las mejoras 2 a 4 son más importantes, pero requieren modificar el Backend.

**Participación del equipo.** El proyecto fue desarrollado de forma individual por Yamilett Contreras Vera, a cargo de todas las etapas.

**Aprendizajes para continuar el proyecto:** guardar las fechas en UTC y convertirlas al mostrarlas; acordar el contrato de la API antes de diseñar los formularios; y probar con el teclado desde la primera versión.

---

## 15. Demostración

Se realizará en vivo ante el docente. Guion:

1. Problema de Hielos del Maipo y progresión U1 → U2 → U3.
2. Enviar una solicitud desde el formulario.
3. En "Consulta de pedidos": filtrar, buscar, cambiar de página, ver el detalle con la programación, cambiar el estado, editar y eliminar.
4. Mostrar la pestaña **Red** (F12) con las peticiones al Backend.
5. Modo noche, menú hamburguesa en celular y uso con teclado.
6. Componentes principales y problema de las fechas.

---

## 16. Evidencias

| Archivo | Qué muestra |
| --- | --- |
| `U3_01_INICIO_MENU_CONSULTA_PEDIDOS.png` | Menú con la nueva opción "Consulta de pedidos" y modo noche. |
| `U3_02_VALIDACION_FORMULARIO.png` | Validación de campos vacíos. |
| `U3_03_POST_SOLICITUD_REGISTRADA.png` | Solicitud registrada (POST) con su número. |
| `U3_04_GET_LISTADO_PAGINACION.png` | Listado (GET) en la página 3. |
| `U3_05_PATCH_BOTON_APLICAR.png` | Cambio de estado con el botón "Aplicar". |
| `U3_06_GET_DETALLE_PROGRAMACION.png` | Detalle del pedido y su programación de entrega. |
| `U3_07_DELETE_CONFIRMACION.png` | Confirmación antes de eliminar. |
| `U3_08_MODO_NOCHE.png` | Tabla en modo noche. |
| `U3_09_MOVIL_MENU_HAMBURGUESA.png` / `U3_10_...` | Menú abierto y cerrado automáticamente en celular. |
| `U3_11_TABLETA.png` | Vista en tableta. |
| `U3_12_ERROR_DOBLE_CLIC.png` | Mensaje al abrir con doble clic. |
| `U3_13_PRUEBAS_REGISTRO.txt` | Prueba de zona horaria y lista de peticiones realizadas. |
| `U3_14_LARAVEL_LISTADO_REAL.png` | Tabla de pedidos con los datos reales del Backend Laravel (1019 pedidos). |
| `U3_15_RED_GET_LARAVEL_200.png` | Pestaña Red: GET a la API Laravel con respuesta 200 OK. |
| `U3_16_LIGHTHOUSE.png` | Auditoría Lighthouse: 100 / 100 / 100 / 82. |
| `U3_17_GIT_LOG.png` | Historial de commits y unión de la rama. |
| `U3_18_FOTOS_REALES_HIELO.png` | Sección de productos con las fotografías reales de hielo. |
| `U3_19_MEJORA_TARJETAS_HOVER.png` | Mejora tras la prueba con usuario externo: tarjeta elevada al pasar el mouse. |

Las capturas 01 a 12 se tomaron con la API simulada, que usa el mismo contrato que la API Laravel. Las capturas 14 y 15 se tomaron con el Backend Laravel real.

---

## 17. Uso de inteligencia artificial

Durante el desarrollo utilicé Claude como apoyo para planificar los componentes, revisar la integración con el Backend, ejecutar pruebas y redactar la documentación. Revisé el código y las pruebas para comprender su funcionamiento.
