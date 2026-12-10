# Hielos del Maipo - Frontend U3

Desarrollo Frontend - Evaluación Sumativa Unidad 3 - IPSS

| Dato | Detalle |
| --- | --- |
| Equipo | CONTRERAS_VERA (trabajo individual) |
| Integrante | Yamilett Contreras Vera |
| Repositorio | https://github.com/yamilettcontrerasvera-ai/hielos-maipoFU3 |
| Framework | Alpine.js 3.17.5 (archivo local, el mismo que usé en la U2) |
| Backend | API en Laravel que hice en el ramo Desarrollo Backend |

Es un proyecto académico. Todos los datos son ficticios y no se hacen ventas reales.

## Contenido

1. Problema y solución
2. Tecnologías
3. Estructura del proyecto
4. Componentes
5. Instalación y ejecución
6. Despliegue e integración
7. Endpoints consumidos
8. Buenas prácticas aplicadas al proyecto
9. Seguridad
10. Optimizaciones
11. Accesibilidad y usabilidad
12. Problema técnico resuelto
13. Control de versiones
14. Retrospectiva y mejora continua
15. Demostración
16. Evidencias
17. Uso de inteligencia artificial

---

## 1. Problema y solución

Hielos del Maipo anota sus pedidos en planillas Excel y cuadernos. Los clientes piden hielo con horarios que cambian, y eso hace difícil organizar las entregas.

En la U1 hice el prototipo del sitio con HTML y CSS, y en la U2 agregué validaciones y Alpine.js. En esta U3 conecté el sitio con mi Backend de Laravel:

- El formulario de solicitud ahora guarda el pedido en el Backend.
- Agregué la sección "Consulta de pedidos", donde la empresa puede ver la lista de pedidos, ver el detalle con la programación de entrega, crear, editar, cambiar el estado, eliminar, buscar y filtrar por estado.
- Agregué modo día/noche, menú hamburguesa que se cierra solo y mejoras de accesibilidad.

**Sobre el caso.** El enunciado de la plataforma habla de un Gestor Documental para la Escuela Chorombo Bajo, pero en clase el profesor indicó que la U3 continúa el proyecto de U1 y U2. Por eso apliqué las 13 instrucciones de la U3 a Hielos del Maipo. Las equivalencias son:

| Enunciado | Mi proyecto |
| --- | --- |
| Documentos (`/api/documentos`) | Solicitudes de pedido (`/api/solicitudes-pedido`) |
| Filtrar por tipo de documento | Filtrar por estado del pedido |
| Listado con título, tipo, fecha, descripción y acciones | Listado con N°, cliente, cantidad, fecha requerida, estado y acciones |
| Detalle del documento | Detalle del pedido y su programación de entrega |
| Equipo directivo | Personal de la empresa que organiza los pedidos |

---

## 2. Tecnologías

| Tecnología | Versión | Para qué la usé | Dónde se ejecuta |
| --- | --- | --- | --- |
| HTML y CSS | - | Estructura, diseño y modo noche | Navegador |
| JavaScript | - | Lógica y peticiones a la API con `fetch` | Navegador |
| Alpine.js | 3.17.5 | Componentes, datos compartidos y eventos | Navegador |
| PHP | 8.4 | Servidor de prueba (`php -S`) y API simulada | Computador |
| Laravel | 13 | Mi Backend con la API de pedidos y MySQL | Computador |

Alpine.js está guardado en `js/vendor/`, así que no se necesita Internet ni npm.

---

## 3. Estructura del proyecto

```
hielos-maipo-u3/
├── index.html          Página completa (secciones de U1 y U2 + "Consulta de pedidos")
├── css/estilos.css     Estilos, modo noche y diseño para celular
├── img/                Fotos reales de hielo
├── datos/              estados.json y productos.json
├── js/
│   ├── config.js       Dirección de la API
│   ├── api.js          Todas las peticiones a la API
│   ├── estado.js       Datos compartidos entre componentes
│   ├── validaciones.js Reglas de los formularios
│   ├── fechas.js       Fechas en hora de Chile
│   ├── componentes/    Un archivo por componente
│   └── vendor/         Alpine.js
├── api-simulada/       API de prueba con las mismas rutas que mi Backend
├── servidor.php        Servidor de prueba de PHP
└── evidencias/         Capturas de las pruebas
```

---

## 4. Componentes

Cada componente está en un archivo dentro de `js/componentes/`. Los registré con `Alpine.data()` y en el HTML los uso con `x-data`. Los datos que comparten varios componentes (lista de pedidos, filtros, página, mensajes) están en `Alpine.store("pedidos")`, en `js/estado.js`.

| Componente | Archivo y líneas en index.html | Qué hace | Qué recibe | Con qué se relaciona |
| --- | --- | --- | --- | --- |
| `barraNavegacion` | `barra-navegacion.js` / 13-36 | Menú principal. En celular es un menú hamburguesa que se cierra solo al elegir una opción. | - | Contiene el botón de modo noche. |
| `selectorTema` | `selector-tema.js` / 30-34 | Cambia entre modo día y noche y lo recuerda. | La preferencia del computador. | Cambia los colores de todo el sitio. |
| `catalogoProductos` | `catalogo-productos.js` / 55-86 | Muestra los formatos de hielo desde `datos/productos.json`. | Lista de productos. | Comparte la lista con el formulario. |
| `formularioSolicitud` | `formulario-solicitud.js` / 88-174 | Valida y envía la solicitud al Backend (POST). | Datos que escribe el cliente. | Al guardar, actualiza la tabla. |
| `filtrosPedidos` | `filtros-pedidos.js` / 197-216 | Filtro por estado y búsqueda por cliente. | Lista de estados. | Cambia lo que muestra la tabla. |
| `tablaPedidos` | `tabla-pedidos.js` / 218-300 | Lista de pedidos con páginas, cambio de estado (PATCH) y botones de acciones. | Pedidos del Backend. | Abre el detalle, la edición y la eliminación. |
| `detallePedido` | `detalle-pedido.js` / 314-357 | Muestra un pedido y su programación de entrega. | El pedido elegido. | Puede abrir la edición. |
| `edicionPedido` | `edicion-pedido.js` / 359-401 | Edita un pedido (PUT). | El pedido a editar. | Usa las mismas validaciones del formulario. |
| `confirmarEliminacion` | `confirmar-eliminacion.js` / 403-418 | Pregunta antes de eliminar (DELETE). | El pedido a eliminar. | Recarga la tabla. |
| `mensajesEstado` | `mensajes-estado.js` / 188-195 | Muestra avisos de éxito o error. | El mensaje guardado en el estado. | Lo usan la tabla, la edición y la eliminación. |
| `ventanaModal(nombre)` | `ventana-modal.js` / 305, 315, 360 y 404 | Ventana emergente reutilizable: abre, cierra con Escape y devuelve el foco. | El nombre de la ventana. | La reutilicé 4 veces. |

También hice archivos que usan varios componentes: `validaciones.js` (formulario y edición), `fechas.js` (formulario, tabla y detalle) y `api.js` (todos los que piden datos).

---

## 5. Instalación y ejecución

Se necesitan dos terminales en Visual Studio Code.

**Terminal 1, Backend:**

```
cd C:\Universidad\Desarrollo_backend\entregas\hielos-maipo
php artisan serve
```

Debe aparecer `Server running on [http://127.0.0.1:8000]`.

**Terminal 2, Frontend** (en la carpeta `hielos-maipo-u3`):

```
php -S localhost:5500 servidor.php
```

Luego se abre `http://localhost:5500` en el navegador. No se debe abrir `index.html` con doble clic, porque el navegador bloquea las peticiones a la API.

**Sin el Backend:** en `js/config.js` se cambia `urlApi` por `"/api"` y se usa la API simulada, que responde igual que mi Backend.

**Variables de configuración (`js/config.js`):**

| Variable | Valor | Para qué sirve |
| --- | --- | --- |
| `urlApi` | `http://localhost:8000/api` | Dirección de mi Backend |
| `urlEstados` | `datos/estados.json` | Estados de un pedido |
| `urlProductos` | `datos/productos.json` | Formatos de hielo |
| `duracionMensaje` | `5000` | Tiempo que se ve un mensaje de éxito (milisegundos) |

---

## 6. Despliegue e integración

Lo desplegué en un entorno de prueba local (`localhost`), porque la empresa no tiene un servidor.

Pasos para comprobarlo:

1. Encender el Backend y el Frontend como dice la sección 5.
2. Abrir "Consulta de pedidos": aparece la tabla con los pedidos.
3. Enviar una solicitud desde el formulario: aparece el mensaje "Solicitud N° X registrada".
4. Cambiar un estado, editar, ver el detalle y eliminar: cada acción muestra un mensaje.
5. Revisar con F12 la pestaña Red: se ven las peticiones a la API con código 200 o 201.

**Resultado con mi Backend (10-12-2026):** la tabla mostró los datos reales de mi base de datos, 1019 pedidos en 204 páginas (`evidencias/U3_14_LARAVEL_LISTADO_REAL.png`). En la pestaña Red se ve la petición `GET http://localhost:8000/api/solicitudes-pedido?page=1` con respuesta 200 OK (`evidencias/U3_15_RED_GET_LARAVEL_200.png`).

Antes de eso probé todo con la API simulada (`evidencias/U3_13_PRUEBAS_REGISTRO.txt`) y la consola terminó sin errores.

| Problema | Causa | Solución |
| --- | --- | --- |
| "No se pudo conectar con el servidor" | El Backend o MySQL están apagados | Encender AppServ y `php artisan serve` |
| Error de CORS en la consola | El Backend no acepta peticiones desde el puerto 5500 | Revisar `config/cors.php` en Laravel |
| No carga la lista | Se abrió `index.html` con doble clic | Abrir `http://localhost:5500` |

---

## 7. Endpoints consumidos

Todas las peticiones están en `js/api.js`.

| Método | URL | Para qué | Qué envío | Qué recibo |
| --- | --- | --- | --- | --- |
| GET | `/api/solicitudes-pedido?page=1&estado=` | Listar pedidos (5 por página) | Página y estado en la URL | 200 con la lista y el total de páginas |
| GET | `/api/solicitudes-pedido/{id}` | Ver un pedido | El id | 200 con el pedido, o 404 |
| POST | `/api/solicitudes-pedido` | Registrar una solicitud | `{ cliente, cantidad, fecha_requerida, estado }` | 201 con el pedido, o 422 si hay errores |
| PUT | `/api/solicitudes-pedido/{id}` | Editar un pedido | `{ cliente, cantidad, fecha_requerida, estado }` | 200, 404 o 422 |
| PATCH | `/api/solicitudes-pedido/{id}` | Cambiar solo el estado | `{ estado }` | 200 con el estado anterior y el nuevo |
| DELETE | `/api/solicitudes-pedido/{id}` | Eliminar un pedido | El id | 200 o 404 |
| GET | `/api/programaciones-entrega?solicitud_pedido_id={id}` | Ver la programación de entrega | El id del pedido | 200 con fecha, franja horaria y dirección |
| GET | `datos/estados.json` | Estados para el filtro | - | Lista de estados |
| GET | `datos/productos.json` | Formatos de hielo | - | Lista de productos |

**Qué ve el usuario en cada caso:**

| Situación | Mensaje |
| --- | --- |
| Cargando | "Cargando pedidos..." y botones desactivados mientras se guarda |
| Sin resultados | "No hay pedidos que coincidan con los filtros." |
| Éxito | Mensaje verde, por ejemplo "estado cambiado de Pendiente a Confirmado" |
| Datos inválidos (422) | "Revisa los datos ingresados." y el campo en rojo |
| No existe (404) | "El pedido no existe o ya fue eliminado." |
| Servidor apagado | Mensaje de error y botón "Reintentar" |

---

## 8. Buenas prácticas aplicadas al proyecto

| # | Práctica | Propósito | Cómo la apliqué | Dónde está |
| --- | --- | --- | --- | --- |
| 1 | Un componente por archivo | Que cada parte sea fácil de entender y cambiar | Cada componente tiene su archivo y una sola tarea | `js/componentes/` |
| 2 | Componentes reutilizables | No repetir código | La ventana modal recibe un nombre y la usé 4 veces | `ventana-modal.js` |
| 3 | Estado compartido | Que todos los componentes vean los mismos datos | Uso `Alpine.store("pedidos")` | `js/estado.js` |
| 4 | Peticiones en un solo archivo | Si cambia una ruta, se cambia en un solo lugar | Ningún componente usa `fetch` directo | `js/api.js` |
| 5 | Configuración separada | Cambiar de Backend sin tocar el código | La dirección de la API está en un archivo aparte | `js/config.js` |
| 6 | Validaciones reutilizables | Las mismas reglas en todos los formularios | Funciones que devuelven el mensaje de error | `js/validaciones.js` |
| 7 | Manejo de errores | Que el usuario siempre sepa qué pasó | `try/catch` y mensajes según el código HTTP | `js/api.js` |
| 8 | Nombres claros | Que otra persona entienda el código | Nombres en español como `cargarPedidos` | Todos los archivos `js/` |
| 9 | Datos fuera del HTML | No escribir lo mismo dos veces | El catálogo y el formulario se llenan desde un JSON | `datos/productos.json`, `index.html` 74-85 y 123-125 |
| 10 | Accesibilidad | Que cualquier persona pueda usar el sitio | Etiquetas, teclado, contraste y foco visible | Sección 11 |

---

## 9. Seguridad

| Medida | Dónde | Qué riesgo evita |
| --- | --- | --- |
| Muestro los datos con `x-text` y nunca con `x-html` | `index.html` | Que alguien meta código (XSS) en el nombre de un cliente |
| Valido los datos en el navegador y también en el Backend | `js/validaciones.js` y Laravel | Guardar datos incompletos o inválidos |
| El formulario siempre envía el estado "pendiente" | `formulario-solicitud.js` | Que un cliente cree un pedido ya confirmado |
| Uso `encodeURIComponent` en los id de las URL | `js/api.js` | Que un valor raro cambie la ruta |
| Muestro mensajes simples y no el error técnico | `js/api.js` | Mostrar información interna del servidor |
| No hay contraseñas ni `.env` en el Frontend, y `.gitignore` excluye `.env` | `.gitignore` | Subir datos privados a GitHub |
| Pido confirmación antes de eliminar | `confirmar-eliminacion.js` | Borrar un pedido por error |

El sitio no permite subir archivos, por eso no hay validación de archivos. La sección "Consulta de pedidos" todavía no tiene inicio de sesión, porque mi Backend no tiene autenticación (lo dejé como mejora en la sección 14).

---

## 10. Optimizaciones

| # | Antes | Qué hice | Beneficio |
| --- | --- | --- | --- |
| 1 | En la U2 los formatos de hielo estaban escritos dos veces en el HTML | Ahora salen de un solo archivo JSON | Agregar un formato es cambiar una línea |
| 2 | Los estados se usan en tres lugares | Los pido una sola vez al abrir la página | 1 petición en vez de 3 |
| 3 | Buscar en la API con cada letra haría muchas peticiones | La búsqueda por cliente se hace en el navegador | Buscar no hace peticiones nuevas |
| 4 | Después de editar se podía volver a pedir toda la lista | Solo se actualiza la fila editada | Menos peticiones |
| 5 | Mostrar todos los pedidos juntos sería lento | Uso la paginación del Backend (5 por página) | Cada respuesta es pequeña |
| 6 | Las fotos de hielo pesaban entre 1 y 1,5 MB | Las reduje a 600 x 800 px (menos de 80 KB) y cargan con `loading="lazy"` (`index.html` 61-70) | Cerca de 4 MB menos por visita |

**Lighthouse (10-12-2026):** Rendimiento 100, Accesibilidad 100, Buenas prácticas 100 y SEO 82 (`evidencias/U3_16_LIGHTHOUSE.png`).

---

## 11. Accesibilidad y usabilidad

Criterios de WCAG 2.1 que apliqué:

| Criterio | Cómo lo apliqué |
| --- | --- |
| Texto alternativo | Las fotos de hielo tienen `alt` |
| Etiquetas | Cada campo del formulario tiene su `label` |
| Contraste | Revisé los colores en modo día y modo noche |
| Diseño adaptable | En celular la tabla se ve como tarjetas y el menú es hamburguesa |
| Teclado | Todo se puede usar con Tab, Enter y Escape |
| Foco visible | El elemento seleccionado tiene un borde naranjo (amarillo en modo noche) |
| Errores claros | El campo con error se marca en rojo con un mensaje que explica qué corregir |
| Mensajes | Los avisos usan `aria-live` para que los lea un lector de pantalla |

**Pruebas que hice:**

| Prueba | Problema encontrado | Mejora |
| --- | --- | --- |
| Revisión automática con axe-core | Ningún error | - |
| Usar la tabla solo con teclado | Al mover el selector de estado con las flechas, el pedido se guardaba solo | Agregué el botón "Aplicar", y ahora se guarda solo al presionarlo |
| Abrir "Editar" con teclado | El foco quedaba en el botón de cerrar | Ahora el foco va al primer campo |

**Prueba con un usuario externo:**

| Dato | Registro |
| --- | --- |
| Persona | Camilo Contreras, mi hermano (no participó en el proyecto) |
| Fecha | 10-12-2026 |
| Tareas | Enviar una solicitud, encontrarla en "Consulta de pedidos", cambiarla a Confirmado, ver el detalle y activar el modo noche |
| Resultado | Hizo las tareas sin ayuda. Dijo que era muy fácil de usar, que se veía bien y que todo cargaba rápido |
| Comentario | Encontró el diseño un poco sencillo y sugirió que fuera más interactivo |
| Mejora | Las tarjetas de productos ahora se elevan con una sombra al pasar el mouse o al llegar con el teclado, y las fotos se agrandan un poco (`css/estilos.css` líneas 264-293) |
| Evidencia | Antes: `U3_18_FOTOS_REALES_HIELO.png`. Después: `U3_19_MEJORA_TARJETAS_HOVER.png` |

---

## 12. Problema técnico resuelto

**Problema.** Al conectar el Frontend con mi Backend, las fechas salían mal:

1. La hora de registro de un pedido no era la hora de Chile.
2. La fecha requerida 12-12-2026 aparecía como 11-12-2026.
3. Después de las 21:00 el calendario no dejaba elegir el día de hoy.

**Causa.** Laravel guarda las horas en UTC, que en verano está 3 horas adelante de Chile. Además, JavaScript lee una fecha como `"2026-12-12"` en hora UTC, y en Chile eso corresponde a las 21:00 del día anterior.

**Prueba.** Puse el reloj del navegador en 09-12-2026 a las 22:30 y comparé (`evidencias/U3_13_PRUEBAS_REGISTRO.txt`):

| Cálculo | Resultado | ¿Correcto? |
| --- | --- | --- |
| Fecha de hoy con `toISOString()` | 2026-12-10 | No |
| Fecha de hoy con `hoyEnChile()` | 2026-12-09 | Sí |
| Mostrar "2026-12-12" con `new Date()` | 11-12-2026 | No |
| Mostrar "2026-12-12" con `formatearFecha()` | 12-12-2026 | Sí |

**Alternativas.**

| Alternativa | Por qué no / por qué sí |
| --- | --- |
| Cambiar la zona horaria del Backend | No la elegí, porque si el servidor cambia de país vuelve el problema |
| Instalar una librería de fechas | No la elegí, porque era agregar una dependencia para solo 3 funciones |
| Guardar en UTC y convertir a hora de Chile al mostrar | La elegí: no cambia el Backend y no necesita librerías |

**Solución.** Hice el archivo `js/fechas.js` con tres funciones: `formatearFecha()`, `formatearFechaHora()` y `hoyEnChile()`. Todos los componentes usan estas funciones, así que si hay que corregir algo se cambia en un solo lugar.

**Resultado y aprendizaje.** Ahora las fechas coinciden con la hora de Chile en la tabla, el detalle y el formulario. Aprendí que lo mejor es guardar las horas en UTC y convertirlas solo al mostrarlas.

**Otros problemas que resolví:**

| Problema | Solución |
| --- | --- |
| La lista no cargaba al abrir `index.html` con doble clic | Uso el servidor `php -S` y agregué un mensaje que lo explica |
| El Backend devuelve los pedidos por páginas, no una lista simple | Agregué los botones Anterior y Siguiente |
| El formulario de la U2 pide correo, teléfono y sector, pero el Backend no los guarda | Se validan, pero solo se envían los campos que acepta el Backend (lo dejé como mejora) |

---

## 13. Control de versiones

Usé Git y GitHub. Repositorio: https://github.com/yamilettcontrerasvera-ai/hielos-maipoFU3

| Rama | Para qué la usé |
| --- | --- |
| `main` | Versión final |
| `feature/consulta-pedidos` | Componentes de "Consulta de pedidos" y API simulada |
| `feature/fotos-hielo` | Fotos reales de hielo |

Cada rama la uní a `main` con `git merge --no-ff`, para que quede visible en el historial. La captura `evidencias/U3_17_GIT_LOG.png` muestra los primeros commits y la unión de la primera rama. El historial completo está en GitHub.

---

## 14. Retrospectiva y mejora continua

| # | Problema | Mejora propuesta | Prioridad | Responsable | Acción |
| --- | --- | --- | --- | --- | --- |
| 1 | Los formatos de hielo estaban escritos dos veces en el HTML | Sacarlos de un archivo JSON | Media | Yamilett (Frontend) | Implementada en esta entrega |
| 2 | El Backend no guarda correo, teléfono ni sector | Agregar esos campos al Backend y mostrarlos en la tabla | Alta | Backend y Frontend | Nueva migración en Laravel |
| 3 | La búsqueda por cliente solo revisa la página que se ve | Buscar por cliente en el Backend | Media | Backend | Agregar el filtro en el controlador |
| 4 | "Consulta de pedidos" no tiene inicio de sesión | Agregar login para el personal | Alta | Backend y Frontend | Autenticación en Laravel |

Elegí implementar la mejora 1 porque podía hacerla dentro del plazo y sin cambiar el Backend. Las demás son importantes, pero necesitan cambios en el Backend. Trabajé sola, así que hice todas las etapas.

---

## 15. Demostración

La presento en vivo. Voy a mostrar:

1. El problema de Hielos del Maipo y cómo avanzó el proyecto desde la U1.
2. Enviar una solicitud desde el formulario.
3. En "Consulta de pedidos": filtrar, buscar, ver el detalle, cambiar el estado, editar y eliminar.
4. La pestaña Red (F12) con las peticiones a mi Backend.
5. El modo noche, el menú en celular y el uso con teclado.
6. Los componentes principales y el problema de las fechas.

---

## 16. Evidencias

Carpeta `evidencias/`:

| Archivo | Qué muestra |
| --- | --- |
| U3_01 | Menú con "Consulta de pedidos" |
| U3_02 | Validación del formulario |
| U3_03 | Solicitud registrada (POST) |
| U3_04 | Listado con páginas (GET) |
| U3_05 | Cambio de estado con "Aplicar" (PATCH) |
| U3_06 | Detalle con programación de entrega |
| U3_07 | Confirmación antes de eliminar (DELETE) |
| U3_08 | Modo noche |
| U3_09 y U3_10 | Menú hamburguesa abierto y cerrado en celular |
| U3_11 | Vista en tableta |
| U3_12 | Mensaje al abrir con doble clic |
| U3_13 | Registro de pruebas y prueba de fechas |
| U3_14 | Tabla con los datos reales de mi Backend |
| U3_15 | Pestaña Red con GET 200 a mi Backend |
| U3_16 | Lighthouse |
| U3_17 | Historial de commits |
| U3_18 | Fotos reales de hielo |
| U3_19 | Mejora después de la prueba con usuario |

Las capturas 01 a 12 las tomé con la API simulada, y las 14 y 15 con mi Backend.

---

## 17. Uso de inteligencia artificial

Usé Claude (inteligencia artificial) como apoyo durante el proyecto. Me ayudó a planificar los componentes, a escribir parte del código, a encontrar errores y a redactar esta documentación.

Lo que hice yo: probé el Frontend con mi Backend de Laravel y saqué las capturas de la pestaña Red, hice la auditoría de Lighthouse, hice la prueba con un usuario externo y decidí la mejora, elegí las fotos de hielo, hice los commits, las ramas y la subida a GitHub, y revisé el código para entender cómo funciona cada parte.
