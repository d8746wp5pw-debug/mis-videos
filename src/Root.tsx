import {Composition} from 'remotion';
import {Duelo, DURACION_DUELO} from './duelo/Duelo';
import {MiVideo} from './MiVideo';
import {Banderas, DURACION} from './banderas/Banderas';

export const Root = () => (
  <>
    <Composition id="Video02-Duelo" component={Duelo} width={1080} height={1920} fps={30} durationInFrames={DURACION_DUELO} />
    <Composition id="Video01-Banderas" component={Banderas} width={1080} height={1920} fps={30} durationInFrames={DURACION} />
    <Composition id="Vertical" component={MiVideo} width={1080} height={1920}
      fps={30} durationInFrames={120} defaultProps={{titulo: 'Mi primer video'}} />
    <Composition id="Horizontal" component={MiVideo} width={1920} height={1080}
      fps={30} durationInFrames={120} defaultProps={{titulo: 'Mi primer video'}} />
  </>
);
