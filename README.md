# El Marketing del Píxel — primera versión

Web estática adaptable a móvil y ordenador. No necesita instalar nada ni pagar alojamiento para probarla.

## Archivos
- `index.html`: estructura de la web.
- `styles.css`: identidad visual y diseño adaptable.
- `app.js`: catálogo inicial y calendario.
- `episodes.json`: referencia del contenido inicial.

## Publicar gratis con GitHub Pages
1. Crea una cuenta gratuita en https://github.com si todavía no tienes una.
2. Crea un repositorio nuevo llamado `el-marketing-del-pixel`.
3. Sube `index.html`, `styles.css` y `app.js` (y este README).
4. En el repositorio, abre **Settings → Pages**.
5. En **Build and deployment**, elige **Deploy from a branch**, selecciona `main` y `/ (root)`, y guarda.
6. GitHub mostrará la dirección pública gratuita de la web.

## Actualizar episodios
Edita el array `episodes` al principio de `app.js`. Cada entrada utiliza:
- `number`: número de episodio.
- `title`: título.
- `date`: fecha ISO `AAAA-MM-DD`.
- `url`: enlace original.
- `platform`: plataforma donde se escucha.

Ejemplo:
```js
{
  number: 41,
  title: "Título confirmado",
  date: "2027-01-15",
  url: "https://enlace-real-del-episodio",
  platform: "Substack"
}
```

## Importante
Esta primera entrega es una web pública estática. El panel privado, inicio de sesión, almacenamiento persistente, notificaciones y sincronización automática con Substack todavía no están conectados. No introduzcas contraseñas ni datos privados en esta versión.

El catálogo solo contiene el episodio 40, cuya ficha se tomó del enlace facilitado. Los episodios anteriores se incorporarán cuando se verifique el archivo completo.
