# Idiomas

App personal para estudiar **euskera, italiano, alemán y japonés** de A1 a B2.

🔗 https://daniel-echeveste.github.io/idiomas/

## Qué tiene

Para cada idioma y nivel (A1, A2, B1, B2):

- **Lecciones**: gramática con tablas, ejemplos y enlaces a material oficial gratuito (PDF y web).
- **Vocabulario**: más de 300 palabras por idioma y nivel, agrupadas por temas. Lista con buscador, filtro por tema y tarjetas (flashcards). Marca las palabras que ya sabes.
- **Solo japonés**: pestañas de **kana** (hiragana y katakana, con tabla y práctica) y **kanji** por nivel (N5 y N4 con la lista habitual; N3 y N2 son solo una selección).
- **Lecturas**: texto, traducción, glosario y preguntas de comprensión.
- **Tests**: preguntas de opción múltiple; guarda tu mejor resultado.

El progreso se guarda en `localStorage` (solo en ese navegador). El botón 🔊 usa la voz del navegador si tiene una instalada para ese idioma.

## Añadir contenido

Todo el contenido está en `src/data/`:

| Archivo | Idioma |
|---|---|
| `eu.js` | Euskera |
| `it.js` | Italiano |
| `de.js` | Alemán |
| `ja.js` | Japonés |

Cada nivel tiene `lessons`, `vocab`, `readings`, `test` y `resources`. Copia una entrada existente y cámbiala.
El vocabulario está en `src/data/vocab/<idioma>-<nivel>.js`, como una lista de temas `{ topic, words }`. Cada palabra es `[palabra, español]` o, en japonés, `[palabra, español, lectura]`.
Los kanji están en `src/data/ja-kanji.js` y los kana en `src/data/ja-kana.js`.
En los tests, `answer` es la posición (desde 0) de la opción correcta.

## Desarrollo

```bash
npm install
npm run dev
npm run build
```

## Publicación

Cada `push` a `main` publica la web con GitHub Actions (`.github/workflows/deploy.yml`).
En GitHub: **Settings → Pages → Source: GitHub Actions**.
