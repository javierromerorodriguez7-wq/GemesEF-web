# Web docente de Javier Romero

Web estática (HTML + CSS) pensada para publicarse gratis con GitHub Pages.

## Estructura

| Archivo | Qué es |
|---|---|
| `index.html` | Portada |
| `sobre-mi.html` | Presentación y forma de enseñar |
| `modulos.html` | Listado de ciclos y módulos |
| `modulo-1123.html` | Página modelo de un módulo: avisos, apuntes, actividades y entregas |
| `proyectos.html` | Proyectos con el alumnado |
| `apps.html` | Listado de apps y juegos |
| `apps/` | Una app por archivo `.html` (ej.: `cronometro.html`) |
| `apuntes/` | Aquí van los PDF de los apuntes |
| `css/estilo.css` | Colores y estilos de toda la web |

## Tareas habituales

- **Publicar un aviso**: abre la página del módulo, copia un bloque `<li> ... </li>` de la sección AVISOS y pégalo el primero.
- **Subir apuntes**: sube el PDF a `apuntes/` y en la página del módulo cambia `href="#"` por `href="apuntes/nombre.pdf"`.
- **Nuevo módulo**: duplica `modulo-1123.html` con otro nombre y añade su tarjeta en `modulos.html`.
- **Nueva app**: guarda el `.html` en `apps/` y añade su tarjeta en `apps.html`.

Los comentarios `<!-- ... -->` dentro de cada página indican dónde tocar.

## Entregas del alumnado

Las entregas enlazan a la plataforma del centro (EducamosCLM). La web no guarda archivos ni datos del alumnado.
