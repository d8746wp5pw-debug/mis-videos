// Descarga un video de referencia (o usa uno local) y crea una hoja con 12 cuadros
import {spawnSync} from 'node:child_process';
import {existsSync, mkdirSync} from 'node:fs';
import path from 'node:path';
import {ejecutar, ffmpeg, salir} from './comun.mjs';

const origen = process.argv[2];
if (!origen) salir('Uso: npm run referencia -- "<enlace o archivo>"');
mkdirSync('referencias', {recursive: true});

let video = origen;
if (/^https?:\/\//.test(origen)) {
  const python = process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python';
  if (!existsSync(python)) salir('Falta yt-dlp. Mira la sección de instalación en LEEME.md');
  const r = spawnSync(python, ['-m', 'yt_dlp', '--no-playlist', '--js-runtimes', 'node',
    '--ffmpeg-location', ffmpeg, '-S', 'res:1080,ext:mp4', '--merge-output-format', 'mp4',
    '-o', 'referencias/%(title).60B-%(id)s.%(ext)s', '--no-simulate', '--print', 'after_move:filepath', '--', origen],
    {encoding: 'utf8', stdio: ['inherit', 'pipe', 'inherit'], env: {...process.env, PYTHONIOENCODING: 'utf-8'}});
  if (r.status !== 0) salir('No se pudo descargar el video.');
  video = r.stdout.trim().split(/\r?\n/).pop();
}
if (!existsSync(video)) salir(`No existe el archivo: ${video}`);

const info = spawnSync(ffmpeg, ['-hide_banner', '-i', video], {encoding: 'utf8'}).stderr;
const m = info.match(/Duration: (\d+):(\d+):([\d.]+)/);
if (!m) salir('No se pudo leer la duración del video.');
const duracion = m[1] * 3600 + m[2] * 60 + Number(m[3]);
const hoja = path.join('referencias', `${path.parse(video).name}-cuadros.jpg`);
ejecutar(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-i', video,
  '-vf', `fps=${12 / duracion},scale=360:-2,tile=4x3:padding=8:margin=8`, '-frames:v', '1', '-update', '1', hoja]);
console.log(`Video: ${video}\nCuadros: ${hoja}`);
