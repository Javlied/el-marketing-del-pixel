# El Marketing del Píxel — versión 2.0

Aplicación web estática, adaptable a móvil y ordenador, preparada para GitHub Pages.

## Publicar la actualización en el repositorio de Javlied
1. Descomprime `el_marketing_del_pixel_v2.zip`.
2. Entra en https://github.com/Javlied/el-marketing-del-pixel
3. Pulsa **Add file → Upload files**.
4. Sube y reemplaza `index.html`, `styles.css`, `app.js`, `episodes.json` y `cover-podcast.jpg` en la raíz del repositorio.
5. Confirma con **Commit changes**. GitHub Pages actualizará la web automáticamente.

## Contenido y enlaces
El catálogo contiene 52 publicaciones identificadas en las capturas: 35 episodios numerados 15–49 de la primera temporada y 17 de la segunda temporada. Los episodios 1–14 de la primera temporada todavía no están documentados.

Solo el episodio 40 tiene un enlace individual confirmado. Los demás botones llevan al archivo público de Substack para no inventar direcciones individuales. Cuando se recuperen sus enlaces, se pueden sustituir en `episodes.json`, campo `url`.

## Añadir un episodio
Edita `episodes.json` y añade un objeto con estos campos:
```json
{
  "season": 2,
  "number": 18,
  "title": "Título confirmado",
  "date": "2027-01-05",
  "duration": "12:30",
  "description": "Descripción del episodio",
  "url": "https://enlace-real-del-episodio"
}
```
`season` debe ser 1 o 2. `date` usa formato AAAA-MM-DD. La aplicación actualiza automáticamente el buscador, los filtros y el calendario.

## Próximos estrenos
La sección de próximos estrenos es informativa y no muestra fechas inventadas. Cuando Javier anuncie un programa, se añade al catálogo con su fecha confirmada.

## Nota
La portada se ha recortado de una captura de Substack facilitada en esta conversación. Las duraciones y descripciones se han transcrito de las capturas; las frases que aparecían cortadas se han marcado con puntos suspensivos.
