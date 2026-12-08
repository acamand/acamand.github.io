/*
  CATÁLOGO DE LA BIBLIOTECA DE REPASO
  -----------------------------------
  Para añadir una actividad nueva:
  1. Guarda su archivo .html en la carpeta del curso y la asignatura
     (por ejemplo: 6-primaria/lengua/tema-4.html).
  2. Copia un bloque { ... } de "actividades" dentro de su asignatura y cambia los datos.
  3. Si la asignatura no existe todavía, copia un bloque de asignatura entero.
  Cuida las comas entre bloques y las comillas: si falta una, la portada mostrará un aviso.
*/
window.CATALOGO = {
  cursos: [
    {
      id: "6-primaria",
      nombre: "6.º de Primaria",
      asignaturas: [
        {
          nombre: "Matemáticas",
          color: "#006cb7",
          actividades: [
            {
              titulo: "Taller de ángulos",
              tema: "Tema 4 · Ángulos",
              descripcion: "Unidades sexagesimales, tipos de ángulos, suma y resta, problemas y reto final.",
              archivo: "6-primaria/matematicas/angulos.html",
              fecha: "2026-11-25"
            }
          ]
        },
        {
          nombre: "Lengua",
          color: "#e3000b",
          actividades: [
            {
              titulo: "Lengua · Tema 3",
              tema: "Tema 3",
              descripcion: "Sufijos, monosílabos, numerales e indefinidos, análisis morfológico y literatura. Plan de 5 días y simulacro.",
              archivo: "6-primaria/lengua/tema-3.html",
              fecha: "2026-12-04"
            }
          ]
        },
        {
          nombre: "Conocimiento del Medio",
          color: "#00852b",
          actividades: [
            {
              titulo: "Los cambios de los siglos XIX y XX",
              tema: "Edad Contemporánea",
              descripcion: "Revolución Industrial, clases sociales y fechas clave, con juegos de arrastrar y test.",
              archivo: "6-primaria/conocimiento-del-medio/cambios-siglos-xix-xx.html",
              fecha: "2026-11-30"
            },
            {
              titulo: "Conoce la España reciente",
              tema: "De 1808 a hoy",
              descripcion: "Línea del tiempo, trucos para recordar, tarjetas, tests y preguntas de desarrollo.",
              archivo: "6-primaria/conocimiento-del-medio/espana-reciente.html",
              fecha: "2026-11-30"
            }
          ]
        }
      ]
    },
    {
      id: "2-eso",
      nombre: "2.º de ESO",
      asignaturas: [
        {
          nombre: "Tecnología",
          color: "#0b7d72",
          actividades: [
            {
              titulo: "Taller de materiales",
              tema: "Tema 3 · Metales, plásticos y construcción",
              descripcion: "Teoría en píldoras, test, ¿qué material usarías?, tablas de arrastrar y preguntas de desarrollo. Plan de 5 días.",
              archivo: "2-eso/tecnologia/tema-3-materiales.html",
              fecha: "2026-12-04"
            }
          ]
        },
        {
          nombre: "Historia",
          color: "#a8321f",
          actividades: [
            {
              titulo: "Al-Ándalus y los reinos cristianos",
              tema: "Tema 3 · Al-Ándalus y los reinos cristianos peninsulares",
              descripcion: "Teoría en píldoras, V/F con corrección, fechas, esquemas, definiciones, desarrollo, alemán, simulacro de examen y repaso de 5 minutos.",
              archivo: "2-eso/historia/tema-3-al-andalus.html",
              fecha: "2026-12-08"
            }
          ]
        }
      ]
    }
  ]
};
