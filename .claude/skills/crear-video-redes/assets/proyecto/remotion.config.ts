import {existsSync} from 'node:fs';
import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

// En la nube ya hay un Chromium; en tu computadora Remotion baja el suyo.
const chromiumNube = '/opt/pw-browsers/chromium';
if (existsSync(chromiumNube)) {
  Config.setBrowserExecutable(chromiumNube);
  Config.setChromeMode('chrome-for-testing');
}
