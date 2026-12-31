// Corta un tramo y lo exporta a MP4 en salida/
import {existsSync, mkdirSync} from 'node:fs';
import path from 'node:path';
import {ejecutar, ffmpeg, salir} from './comun.mjs';

const [entrada, inicio, fin, nombre] = process.argv.slice(2);
if (!entrada || !inicio || !fin) {
  salir('Uso: npm run cortar -- <video> <inicio> <fin> [nombre]\nEjemplo: npm run cortar -- material/clip.mp4 0:05 0:20 intro');
}
if (!existsSync(entrada)) salir(`No existe el archivo: ${entrada}`);

const segundos = (t) => t.split(':').reduce((total, parte) => total * 60 + Number(parte), 0);
const desde = segundos(inicio);
const duracion = segundos(fin) - desde;
if (!(desde >= 0 && duracion > 0)) salir('El fin debe ser mayor que el inicio (ejemplo: 0:05 0:20).');

mkdirSync('salida', {recursive: true});
const destino = path.join('salida', `${path.parse(nombre ?? `${path.parse(entrada).name}-corte`).name}.mp4`);
if (existsSync(destino)) salir(`Ya existe ${destino}. Usa otro nombre.`);

ejecutar(ffmpeg, ['-hide_banner', '-loglevel', 'warning', '-ss', String(desde), '-i', entrada,
  '-t', String(duracion), '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', destino]);
console.log(`Guardado: ${destino}`);
