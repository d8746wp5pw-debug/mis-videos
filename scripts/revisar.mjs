// Revisa un video terminado: tamaño, duración, volumen y una hoja con 12 cuadros
import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {ejecutar, ffmpeg, salir} from './comun.mjs';

const video = process.argv[2];
if (!video || !existsSync(video)) salir('Uso: npm run revisar -- salida/video.mp4');
const info = spawnSync(ffmpeg, ['-hide_banner', '-i', video, '-af', 'ebur128=peak=true', '-f', 'null', '-'], {encoding: 'utf8', maxBuffer: 1e8}).stderr;
const num = (re) => Number([...info.matchAll(re)].at(-1)?.[1] ?? NaN);
const [, h, m, s] = info.match(/Duration: (\d+):(\d+):([\d.]+)/) ?? [];
const seg = h * 3600 + m * 60 + Number(s);
const [, ancho, alto] = info.match(/Video:.*?(\d{3,5})x(\d{3,5})/) ?? [];
const volumen = num(/I:\s+(-?[\d.]+) LUFS/g), pico = num(/Peak:\s+(-?[\d.]+) dBFS/g);
const lineas = [
  [ancho == 1080 && alto == 1920, `Tamaño ${ancho}x${alto} (esperado 1080x1920)`],
  [seg >= 10 && seg <= 60, `Duración ${seg.toFixed(1)} s (esperado de 10 a 60)`],
  [volumen >= -18 && volumen <= -10, `Volumen ${volumen} LUFS (esperado de -18 a -10)`],
  [pico <= -0.5, `Pico ${pico} dBFS (esperado -0,5 o menos)`],
];
for (const [bien, texto] of lineas) console.log(`${bien ? 'BIEN   ' : 'REVISAR'} ${texto}`);
const hoja = video.replace(/\.\w+$/, '-cuadros.jpg');
ejecutar(ffmpeg, ['-y', '-loglevel', 'error', '-i', video, '-vf', `fps=${12 / seg},scale=300:-2,tile=6x2`, '-frames:v', '1', '-update', '1', hoja]);
console.log(`Mira los cuadros: ${hoja}`);
process.exit(lineas.every(([bien]) => bien) ? 0 : 1);
