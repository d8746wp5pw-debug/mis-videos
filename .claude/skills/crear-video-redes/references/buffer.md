# Publicar con Buffer

Buffer publica en TikTok e Instagram (y en más redes). En diciembre de 2026 el plan gratis permitía 3 canales y 10 publicaciones programadas por canal; los límites reales salen al leer la cuenta.

## Conectar (lo hace la persona)
Son dos conexiones distintas y es fácil confundirlas:
1. **Buffer con Claude**: en los conectores de claude.ai.
2. **Cada red dentro de Buffer**: en publish.buffer.com.

Si la lista de canales sale vacía, falta la segunda. Pasos que funcionaron:
- **TikTok:** Buffer toma la cuenta abierta en el navegador, sin preguntar. Abrir tiktok.com, cerrar la sesión personal, entrar con la cuenta de la marca y conectar en otra pestaña. Si vuelve a salir la otra, usar una ventana de incógnito. Quitar un canal de Buffer no borra la cuenta.
- **Instagram:** debe ser cuenta de creador o empresa; una personal solo recibe recordatorios. Entrar con Instagram, no hace falta página de Facebook. Dejar todos los permisos activados.

Después de cada "ya lo conecté", vuelve a leer la lista de canales y confirma nombre y red. Puede tardar unos segundos.

## Cargar y programar
1. Lee la cuenta: organización, zona horaria y hora actual.
2. Carga cada video con `upload_asset` y `file` (nombre y tamaño exacto en bytes). Devuelve una dirección para enviar el archivo:

       curl -sS --fail-with-body -X PUT --data-binary @salida/video.mp4 "<direccion>"

   Si el envío se bloquea, pide permiso para `uploads.buffer.com` y repite el mismo envío. La dirección dura 30 minutos. El mismo video cargado sirve para todas las redes.
3. Pide la aprobación con una tabla: video, fecha, hora con su zona, redes y etiqueta de IA.
4. Crea una publicación por red, con `schedulingType: automatic`, `mode: customScheduled` y `dueAt` con la diferencia horaria de la cuenta (por ejemplo `2027-01-05T19:00:00-06:00`).
   - TikTok: `metadata.tiktok.isAiGenerated`.
   - Instagram: `metadata.instagram` con `type: reel`, `shouldShareToFeed: true` e `isAiGenerated`.
5. Lista las publicaciones programadas y comprueba cantidad, canal, fecha y que no haya errores. La hora vuelve en UTC: las 7 p. m. del centro aparecen como la 1:00 del día siguiente.

No uses `shareNow` salvo que la persona pida publicar en ese momento. Antes de crear, mira si ya existe la publicación, para no duplicarla.

## Después
La persona confirma que salió, fija el comentario preparado y responde durante la primera hora.
