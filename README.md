# Código Rojo · Brigada de Enfermería

Juego educativo interactivo (15 a 21 años) sobre **riesgo eléctrico, incendios y evacuación hospitalaria**.
HTML + CSS + JavaScript puro, sin dependencias ni build.

## Contenido
6 misiones (44 desafíos): Chispa (riesgo eléctrico e incendio), Alerta (tipos de evacuación), Columna (conducta),
Pacientes (movilización), Ruta (mapa interactivo) y Mando (roles, rastreo y comunicación). Vidas, cronómetro, puntos,
rangos, estrellas, varios jugadores con ranking Top 10, progreso guardado en el navegador y certificado imprimible.

Fuentes: Ley 19.587/72 y Dto. 351/79 Anexo III; "Evacuación de Hospitales. Principios Básicos" (Dr. F. Vítolo, NOBLE, 2019);
Plan de Emergencia y Evacuación del Hospital Italiano (Norma 34/07).

## Publicar en GitHub Pages
1. Crear un repositorio nuevo y subir todos los archivos (index.html en la raíz).
2. Settings → Pages → Source: "Deploy from a branch" → rama `main`, carpeta `/ (root)` → Save.
3. En 1–2 minutos queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Ranking en línea
`ranking-api/` es una función de Vercel con Vercel Blob, publicada en https://codigo-rojo-ranking.vercel.app/api/scores (constante `API_BASE`
al principio de `game.js` y el Top 10 pasa a ser global. Si `API_BASE` queda vacío, el ranking es por dispositivo.

## App instalable
Incluye `manifest.json` y `sw.js`: desde el celular se puede "Agregar a pantalla de inicio" y funciona sin conexión.

## Editar preguntas
Todo el contenido está en `game.js`, en la constante `MISSIONS`. Cada desafío es `quiz`, `order` o `route`.

## Información legal
- [Aviso legal](legal/AVISO-LEGAL.md) · [Privacidad](legal/PRIVACIDAD.md) · [Términos](legal/TERMINOS.md) · [Créditos y fuentes](legal/CREDITOS.md) · [Licencias](legal/LICENCIAS.md) · [Guía docente](legal/GUIA-DOCENTES.md) · [Versión](legal/REVISION.md)
- Código: MIT ([LICENSE](LICENSE)). Contenido: CC BY-NC-SA 4.0. © 2026 Facundo Alvarez.
- Dentro del juego: `legal.html`.
