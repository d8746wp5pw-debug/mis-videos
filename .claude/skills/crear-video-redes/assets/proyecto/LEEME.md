# Mis videos

| Para qué | Herramienta | Comando |
|---|---|---|
| Animar (vista previa) | Remotion | `npm run studio` |
| Exportar la animación | Remotion | `npm run render -- Vertical salida/video.mp4` |
| Exportar listo para redes | Remotion y FFmpeg | `npm run exportar -- Adivina 01-banderas` |
| Revisar antes de publicar | FFmpeg | `npm run revisar -- salida/01-banderas.mp4` |
| Cortar y guardar | FFmpeg | `npm run cortar -- material/clip.mp4 0:05 0:20 intro` |
| Bajar y ver una referencia | yt-dlp | `npm run referencia -- "ENLACE"` |

`Vertical` es 1080x1920 (TikTok, Reels, Shorts).

## Carpetas

- `src/`: las animaciones. Empieza por `src/MiVideo.tsx`.
- `material/`: tus clips para cortar.
- `public/`: imágenes, clips y música que usa la animación.
- `referencias/`: videos de referencia y su hoja de cuadros.
- `salida/`: videos terminados.
- `publicaciones/`: títulos, textos y etiquetas de cada video.

## Instalar en otra computadora

Necesitas Node 22 o más nuevo y Python 3.10 o más nuevo.

    npm install
    python3 -m venv .venv
    .venv/bin/python -m pip install -r requirements.txt

En Windows usa `python` y `.venv\Scripts\python.exe`.

## Ten en cuenta

- Remotion es gratis para personas y empresas de hasta 3 empleados; las más grandes necesitan licencia.
- Usa las referencias para estudiar ritmo y estilo, no para volver a publicar material ajeno.
