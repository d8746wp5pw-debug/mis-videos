import {Composition} from 'remotion';
import {MiVideo} from './MiVideo';

export const Root = () => (
  <>
    <Composition id="Vertical" component={MiVideo} width={1080} height={1920}
      fps={30} durationInFrames={120} defaultProps={{titulo: 'Mi primer video'}} />
    <Composition id="Horizontal" component={MiVideo} width={1920} height={1080}
      fps={30} durationInFrames={120} defaultProps={{titulo: 'Mi primer video'}} />
  </>
);
