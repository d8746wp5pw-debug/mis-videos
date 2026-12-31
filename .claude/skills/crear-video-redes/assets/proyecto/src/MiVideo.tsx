import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const MiVideo = ({titulo}: {titulo: string}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const salida = interpolate(frame, [durationInFrames - 15, durationInFrames - 1], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const linea = spring({frame: frame - 25, fps, config: {damping: 200}});

  return (
    <AbsoluteFill style={{backgroundColor: '#14213d', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{opacity: salida, textAlign: 'center', padding: 80}}>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 32px',
          fontFamily: 'Arial, sans-serif', fontWeight: 800, fontSize: 130, lineHeight: 1.15, color: 'white'}}>
          {titulo.split(' ').map((palabra, i) => {
            const p = spring({frame: frame - i * 6, fps, config: {damping: 14}});
            return (
              <span key={i} style={{opacity: Math.min(1, p), transform: `translateY(${(1 - p) * 80}px)`}}>
                {palabra}
              </span>
            );
          })}
        </div>
        <div style={{height: 14, width: 420 * linea, backgroundColor: '#fca311', margin: '48px auto 0'}} />
      </div>
    </AbsoluteFill>
  );
};
