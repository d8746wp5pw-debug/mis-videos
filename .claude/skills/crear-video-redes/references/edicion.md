# Edición, sonido y revisión

## Duelo
Los datos del episodio están en `src/Root.tsx`; la plantilla es `src/duelo/Duelo.tsx`. En un proyecto antiguo que solo tenga la versión fija del episodio 1, copia la plantilla de `assets/proyecto/src/duelo/Duelo.tsx` con otro nombre: no cambies los videos ya publicados.

- Pasa los cortes del clip a cuadros: segundo x 30.
- El primer letrero sale cuando ocurre la acción (la manzana flota), no al empezar el plano.
- "¡EMPATE!" sale cuando el marcador termina de subir, no antes. `golpes.desde` = `cuentas.hasta`.
- Los letreros duran 58 cuadros. Deja al menos esa distancia entre uno y otro.
- El marcador va en una franja propia arriba. Si lo pones encima de la escena, tapa las caras.
- Sonido: `.venv/bin/python scripts/sonido_duelo.py node_modules/ffmpeg-static/ffmpeg <fin> <golpes>`. `fin` es el segundo del remate: el silencio repentino es parte del chiste.

## Adivina
`src/adivina/Banderas.tsx` es el ejemplo, con mascota propia (`Globo.tsx`) y todo ajustado a 120 pulsos por minuto (15 cuadros por tiempo). Para otro tema cambia `RONDAS` y lo que se dibuja en el centro. Comprueba cada respuesta: un error hunde el reto. Las banderas salen del paquete `flag-icons`.

## Exportar y revisar

    npx tsc --noEmit
    npm run exportar -- Duelo 05-duelo-cleopatra
    npm run revisar -- salida/05-duelo-cleopatra.mp4

`exportar` corrige color y volumen y saca la portada. `revisar` mide y deja una hoja de cuadros: **ábrela y mírala**. Busca texto cortado, palabras mal escritas, caras tapadas, fuentes sin cargar y letreros encimados. Saca antes un par de cuadros con `npx remotion still` si cambiaste el diseño: es mucho más rápido que exportar todo.

Zonas seguras: nada importante en los 110 px de arriba, los 350 px de abajo ni los 120 px de la derecha entre la mitad y el fondo, donde las redes ponen sus botones.
