# Biblioteca de repaso

Web familiar con actividades interactivas de repaso, ordenadas por curso y asignatura.

## Estructura

```
index.html          Portada (no hace falta tocarla)
manifest.webmanifest  Datos para instalarla en la pantalla de inicio
icons/              Logo de bloques (pantalla de inicio y pestaña)
catalogo.js         Lista de actividades: es lo único que se edita
6-primaria/
  matematicas/      angulos.html
  lengua/           tema-3.html
  conocimiento-del-medio/
                    cambios-siglos-xix-xx.html
                    espana-reciente.html
2-eso/
  tecnologia/       tema-3-materiales.html
  historia/         tema-3-al-andalus.html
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
<a href="../../index.html" style="position:fixed;left:12px;bottom:12px;z-index:9999;background:#000;color:#fff;font:800 15px Figtree,Helvetica Neue,Arial,sans-serif;padding:12px 18px;border-radius:4px;text-decoration:none;box-shadow:0 4px 12px rgba(0,0,0,.25)">← Biblioteca</a>
```

## Copia fija en la portada

`index.html` lleva escrita una copia de la lista de 6.º de Primaria, para que la portada nunca salga vacía aunque falle el código del navegador. Al añadir actividades nuevas conviene regenerarla (Claude lo hace al actualizar la biblioteca). Si algo falla, aparece un aviso rojo arriba con el error.

## Icono en la pantalla de inicio

- iPhone o iPad (Safari): botón Compartir → **Añadir a pantalla de inicio**.
- Android (Chrome): menú ⋮ → **Añadir a pantalla de inicio** o **Instalar aplicación**.

Aparece con el logo de los bloques y el nombre «Repaso».

## Progreso

Cada actividad guarda los puntos y lo completado en el navegador del dispositivo en que se usa. Si los dos hermanos usan el mismo dispositivo y la misma actividad, comparten ese progreso.
