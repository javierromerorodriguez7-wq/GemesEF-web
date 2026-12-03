# GemesEF · Normas de la web

Web docente compartida de **Javi y Edu Romero**, hermanos gemelos y profesores de Educación Física en Puertollano.
Se publica en **https://gemesef.es** con GitHub Pages desde la rama `main`: lo que llega a `main` se ve en la web en uno o dos minutos.

## Quién es quién

| | Javi Romero | Edu Romero |
|---|---|---|
| Centro | CIFP Virgen de Gracia | IES Fray Andrés |
| Enseña | Ciclos de grado superior de Actividades Físicas y Deportivas | Educación Física en 1º, 3º y 4º de ESO |
| Su carpeta | `javi/` | `edu/` |
| Color de su sección | rojo tartán (`.pagehead`) | verde parque (`.pagehead parque`) |

## Estructura

```
index.html          Portada común: presentación de los dos, "Quiénes somos" y "Lo que compartimos"
proyectos.html      Proyectos de los dos (compartido)
apps.html           Apps y juegos de los dos (compartido)
apps/               Una app por archivo .html
css/estilo.css      Estilos de toda la web (compartido)
img/                Imágenes
javi/               index.html (Sobre mí), modulos.html, modulo-XXXX.html, apuntes/
edu/                index.html (Sobre mí), cursos.html, curso-XXX.html, apuntes/
sobre-mi.html, modulos.html, modulo-1123.html   Solo redirigen a javi/ (direcciones antiguas). No borrar.
CNAME               Dominio gemesef.es. No tocar.
```

## Reglas para trabajar los dos sin pisarse

1. **Cada uno edita su carpeta.** Javi trabaja en `javi/` y Edu en `edu/`.
2. **Las partes compartidas** (`index.html`, `proyectos.html`, `apps.html`, `css/estilo.css`) se editan con cuidado: añadir, no reescribir. Antes de cambiarlas, lee la versión actual de `main`, porque el otro puede haberlas cambiado.
3. **En proyectos y apps cada tarjeta indica de quién es**, con una línea `<span class="nota">Javi · …</span>` o `<span class="nota">Edu · …</span>`.
4. **Ningún dato del alumnado en la web**: ni nombres, ni fotos de menores, ni notas. El repositorio es público. Las entregas se hacen en la plataforma del centro (EducamosCLM) y la web solo enlaza allí.
5. **Commits pequeños y con mensaje claro en español**, por ejemplo: "Edu: aviso de 3º ESO sobre la prueba de resistencia".

## Cómo se hacen las cosas habituales

- **Página nueva de un profesor**: copia una página de su carpeta para mantener la cabecera, el menú principal, el submenú y el pie. Las páginas dentro de `javi/` y `edu/` enlazan a lo común con `../` (`../css/estilo.css`, `../index.html`).
- **Curso o módulo nuevo**: copia `javi/modulo-1123.html` como modelo (secciones Avisos, Apuntes, Actividades y Entregas) y añade su tarjeta en `javi/modulos.html` o `edu/cursos.html`. En `edu/cursos.html` una tarjeta "Próximamente" es un `<div class="card">`; al abrir el curso pasa a `<a class="card" href="curso-1eso.html">` con la etiqueta `Abierto` (`etq verde`).
- **Aviso**: copia un bloque `<li>` de la lista `.avisos` y pégalo el primero.
- **Apuntes**: el PDF va en la carpeta `apuntes/` del profesor y se enlaza desde su página.
- **App o juego**: un único archivo `.html` en `apps/`, con su CSS y su JS dentro y un enlace "← Apps y juegos" a `../apps.html`. Después añade su tarjeta en `apps.html`.

## Estilo visual

- Fuentes: **Barlow Condensed** para títulos y **Barlow** para el texto (Google Fonts, ya enlazadas en cada página).
- Colores (variables en `css/estilo.css`): `--tartan` #c9432a (dominante), `--parque` #1f5e46 (apoyo), `--baliza` #ff7a1a (acento). Usa las variables, no colores nuevos.
- Componentes que ya existen y hay que reutilizar: `.band`, `.wrap`, `.grid` con `.card`, `.etq` (etiquetas: normal, `verde`, `gris`), `.avisos`, `.lista`, `.entrega`, `.ficha`, `.lema`, `.btn`.
- Todo tiene que verse bien en el móvil: es como entra la mayoría del alumnado.
- Textos en español, cercanos y claros, dirigidos al alumnado.
- La web es estática: HTML y CSS, sin herramientas de compilación ni bases de datos.
- **Si cambias `css/estilo.css`, sube el número de `?v=` en el enlace al CSS de todas las páginas** (por ejemplo de `estilo.css?v=2` a `estilo.css?v=3`). Así los navegadores no siguen usando el estilo antiguo guardado.
