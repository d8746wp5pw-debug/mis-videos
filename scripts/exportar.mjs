// Exporta una animación lista para redes: color bt709, volumen alto y portada
import {mkdirSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {ejecutar, ffmpeg, salir} from './comun.mjs';

const [id, nombre] = process.argv.slice(2);
if (!id || !nombre) salir('Uso: npm run exportar -- <animación> <nombre>\nEjemplo: npm run exportar -- Video01-Banderas 01-banderas');
mkdirSync('salida', {recursive: true});
const tmp = mkdtempSync(path.join(tmpdir(), 'video-'));
const crudo = path.join(tmp, 'crudo.mp4');
const final = path.join('salida', `${path.parse(nombre).name}.mp4`);
ejecutar(process.execPath, ['node_modules/@remotion/cli/remotion-cli.js', 'render', 'src/index.ts', id, crudo, '--crf=14', '--log=warn']);
ejecutar(ffmpeg, ['-y', '-loglevel', 'error', '-i', crudo,
  '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
  '-c:v', 'libx264', '-crf', '18', '-preset', 'fast',
  '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
  '-af', 'volume=10dB,alimiter=limit=0.8:level=0:attack=2:release=60', '-ar', '48000',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', final]);
ejecutar(ffmpeg, ['-y', '-loglevel', 'error', '-i', final, '-frames:v', '1', '-update', '1', '-q:v', '2', final.replace('.mp4', '-portada.jpg')]);
rmSync(tmp, {recursive: true});
console.log(`Guardado: ${final}`);
