---
name: crear-video-redes
description: Dirige de principio a fin videos cortos verticales originales (TikTok, Instagram Reels, Facebook, YouTube Shorts) para cuentas de entretenimiento juvenil. Cubre la idea, el guion, la animación con Canva y Remotion, el sonido, la exportación, los textos por red, la programación en Buffer y la revisión de resultados. Úsala siempre que pidan "hacer un video", "produce el siguiente video", "el video 3", un duelo de aura, un reto de adivinar, una mini historia animada, "súbelo", "prográmalo", "publica en TikTok o Instagram", conectar Buffer, estudiar un video de referencia o "revisa los números", aunque no nombren la habilidad ni las herramientas.
---

# Crear videos para redes

Este es el proceso que ya funcionó con los dos primeros videos. La persona no es técnica: dirige tú, decide los detalles y pídele solo lo que únicamente ella puede hacer (iniciar sesión, dar permisos, escuchar el audio, aprobar la publicación). Háblale en español sencillo y dale los pasos numerados.

## Lo primero: ubícate

1. **Proyecto.** Busca una carpeta o un repositorio llamado `mis-videos`. Si existe, trabaja ahí: tiene los videos anteriores. Si no, créalo con `scripts/preparar.sh <carpeta>`, que copia las plantillas de `assets/proyecto/` e instala todo.
2. **Plan y control.** Busca entre sus artefactos "Centro de mando de videos". Su colección `videos` dice qué toca, en qué fecha y qué funcionó. Léela antes de proponer un tema.
3. **Marca y cuentas.** Mira en Buffer qué canales hay conectados. Ahí está el nombre real de las cuentas.

## El proceso

| Paso | Qué hacer | Detalle |
|---|---|---|
| 1. Idea | Un formato de la serie, un gancho y un final que invite a comentar | `references/estrategia.md` |
| 2. Escena | Animación con IA en Canva, o todo en Remotion si es un reto | `references/canva.md` |
| 3. Edición | Marcador, textos, sonido y votación con las plantillas | `references/edicion.md` |
| 4. Revisión | `npm run exportar`, `npm run revisar` y mirar los cuadros | `references/edicion.md` |
| 5. Entrega | Enviar el MP4 y la portada, y escribir `publicaciones/NN-nombre.md` | `assets/publicacion.md` |
| 6. Publicación | Subir a Buffer y programar, con aprobación | `references/buffer.md` |
| 7. Control | Actualizar el centro de mando y medir a los 7 días | `references/estrategia.md` |

Lee cada referencia al llegar a su paso, no todas al principio.

## Reglas que evitan problemas

- **Nada se publica sin un sí claro.** Una publicación no se puede deshacer. Antes de programar, muestra qué video, en qué cuentas, qué día y a qué hora, y espera la respuesta. Un sí vale para esa lista, no para videos futuros.
- **Comprueba la cuenta antes de programar.** Buffer conecta la sesión que esté abierta en el navegador, y así ya se coló una vez una cuenta personal. Si el nombre del canal no es el de la marca, no programes nada y explica cómo cambiarla.
- **Todo original.** Personajes, música y efectos propios. Nada de clips de anime, manga, películas o canciones ajenas: las redes borran esos videos y pueden cerrar la cuenta. Las referencias sirven para estudiar ritmo y estilo.
- **Etiqueta de IA.** Actívala cuando la escena se generó con IA. Un reto programado en Remotion no la lleva.
- **Los textos van en la edición, nunca en la IA.** Los generadores escriben mal las letras. Pide la escena sin letreros y ponlos después.
- **Nada de contraseñas en el chat** ni datos personales en el repositorio, que puede ser público.
- **Sé honesto con lo que no comprobaste.** Tú no puedes oír: mide el volumen y pide a la persona que escuche el video antes de la fecha.
- **Público de 13 a 24 años**, con contenido apto para toda la familia. El contenido para niños menores va en un canal aparte.

## Cuando algo se bloquea

En la nube, algunos sitios están cerrados. Pide permiso para el sitio exacto con la herramienta del entorno y explica en una frase para qué:

- `media.canva.com`: bajar la escena de Canva.
- `uploads.buffer.com`: cargar los videos en Buffer.
- `www.tiktok.com`: ver datos públicos de una cuenta o referencia.

Bajar videos de YouTube, Instagram o Facebook desde la nube suele fallar porque piden iniciar sesión. No insistas: pide capturas de pantalla, que bastan para analizar el estilo.

## Al terminar

Actualiza la nota del video en el centro de mando, guarda el proyecto en GitHub si hay repositorio (rama nueva y propuesta en borrador) y termina con una lista corta de lo que le toca a la persona, con fechas.
