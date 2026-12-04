# Biblioteca de repaso

Web familiar con actividades interactivas de repaso, ordenadas por curso y asignatura.

## Estructura

```
index.html          Portada (no hace falta tocarla)
catalogo.js         Lista de actividades: es lo único que se edita
6-primaria/
  matematicas/      angulos.html
  lengua/           tema-3.html
  conocimiento-del-medio/
                    cambios-siglos-xix-xx.html
                    espana-reciente.html
1-eso/              (vacía de momento)
```

## Dónde está publicada

Vive en la carpeta `repaso/` del repositorio `acamand.github.io`, junto a la web de fotografía, y se publica con GitHub Pages en **https://nomadinpics.com/repaso/**. Cualquier cambio que se suba a esta carpeta en la rama `master` aparece en la web en uno o dos minutos.

La web es pública para quien tenga el enlace. No incluye nombres ni datos personales.

## Añadir una actividad nueva

1. Descarga el archivo `.html` de la actividad.
2. Súbelo a la carpeta de su curso y asignatura dentro de `repaso/` (por ejemplo `repaso/6-primaria/lengua/tema-4.html`). En GitHub: entra en la carpeta y usa **Add file → Upload files**.
3. Edita `repaso/catalogo.js` (icono del lápiz en GitHub) y añade un bloque como este dentro de `actividades`:

```js
{
  titulo: "Lengua · Tema 4",
  tema: "Tema 4",
  descripcion: "Qué se repasa en una frase.",
  archivo: "6-primaria/lengua/tema-4.html",
  fecha: "2027-01-15"
},
```

Si la asignatura no existe, copia un bloque de asignatura completo con su `nombre`, su `color` y su lista de `actividades`.

Para que una actividad tenga el botón «← Biblioteca», pega esta línea justo antes de `</body>` en su archivo:

```html
<a href="../../index.html" style="position:fixed;left:12px;bottom:12px;z-index:9999;background:#ffcd03;color:#1b1b1b;font:900 15px Nunito,system-ui,sans-serif;padding:10px 16px;border:3px solid #1b1b1b;border-radius:6px;text-decoration:none;box-shadow:0 4px 0 #1b1b1b,0 4px 12px rgba(0,0,0,.25)">← Biblioteca</a>
```

## Progreso

Cada actividad guarda los puntos y lo completado en el navegador del dispositivo en que se usa. Si los dos hermanos usan el mismo dispositivo y la misma actividad, comparten ese progreso.
