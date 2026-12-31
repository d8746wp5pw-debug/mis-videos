# Escena animada con Canva

Úsalo para duelos e historias. Los retos se hacen en Remotion, sin gastar generaciones.

1. Lee primero la guía de producción que ofrece el conector de Canva: sus reglas cambian y mandan sobre estas notas.
2. Escribe el guion completo. `assets/guion-canva-ejemplo.json` es el que produjo el episodio 1 con buen resultado al primer intento. Copia su estructura y cambia rivales, acciones y remate.
3. Envía **un solo** trabajo. Cada envío gasta el límite de IA de la persona, así que no repitas sin preguntarle.
4. Consulta el estado con el identificador y el código de continuación más reciente, respetando la espera que indica. Tarda varios minutos. Adelanta la edición mientras tanto.
5. Baja el archivo por `download_url` a `public/duelo/`. El enlace caduca pronto.
6. Si el plan no permite un modelo, ofrece el que sí esté disponible. No pagues ni cambies el plan.

## Lo que dio buen resultado
- Vertical 9:16, 15 segundos, cinco planos de unos 3 segundos con corte directo: mirada, golpe de A, golpe de B, choque, remate.
- Una ficha por personaje con rasgos fijos (pelo, cara, ropa, color) y el mismo lado de la pantalla siempre: rojo a la izquierda, azul a la derecha.
- Un lugar cerrado y reconocible, con caras grandes.
- Sin diálogo, sin letras, sin logotipos y sin sangre ni armas.
- Describir a figuras históricas como caricaturas originales, no como retratos realistas. No uses personas vivas ni personajes con dueño.
- Remate que presenta al siguiente rival en silueta.

## Preparar el clip
Encuentra los cortes reales, porque se mueven un poco respecto al guion:

    node_modules/ffmpeg-static/ffmpeg -hide_banner -i clip.mp4 -vf "select='gt(scene,0.2)',showinfo" -f null - 2>&1 | grep -o "pts_time:[0-9.]*"

Recomprime si pesa mucho (`-c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac`) y mira una hoja de cuadros antes de editar: manos, caras y continuidad.
