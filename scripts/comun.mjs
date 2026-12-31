import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';

export {ffmpeg};

export function ejecutar(programa, args) {
  const r = spawnSync(programa, args, {stdio: 'inherit'});
  if (r.error) salir(r.error.message);
  if (r.status !== 0) process.exit(r.status ?? 1);
}

export function salir(mensaje) {
  console.error(mensaje);
  process.exit(1);
}
