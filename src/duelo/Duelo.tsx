import '@fontsource/lilita-one/latin-400.css';
import {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Freeze, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame} from 'remotion';

// Serie "Duelo de aura": escena generada + marcador, golpes y votación.
const FPS = 30, ESCENA = 450, VOTO = 120;
export const DURACION_DUELO = ESCENA + VOTO;
const TINTA = '#14110a', SOL = '#ffd91a', ROJO = '#d3202b', AZUL = '#1f5fe0';
const borde = (n: number): React.CSSProperties => ({WebkitTextStroke: `${n}px ${TINTA}`, paintOrder: 'stroke fill'});
const pop = (f: number, damping = 11) => (f < 0 ? 0 : spring({frame: f, fps: FPS, config: {damping, stiffness: 170, mass: 0.7}}));
const miles = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
const sube = (f: number, puntos: number[], valores: number[]) => interpolate(f, puntos, valores, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});

const Placa = ({nombre, color, aura, lado, frame}: {nombre: string; color: string; aura: number; lado: 'left' | 'right'; frame: number}) => (
  <div style={{position: 'absolute', top: 118, [lado]: 50, width: 470, border: `7px solid ${TINTA}`, borderRadius: 24, overflow: 'hidden', textAlign: 'center', backgroundColor: color, color: '#fff',
    transform: `translateY(${(1 - pop(frame + 12, 14)) * -300}px)`}}>
    <div style={{fontSize: 54, lineHeight: 1.25}}>{nombre}</div>
    <div style={{backgroundColor: TINTA, color: SOL, fontSize: 62, lineHeight: 1.35, fontVariantNumeric: 'tabular-nums'}}>{miles(aura)} aura</div>
  </div>
);

const Golpe = ({desde, puntos, dato, color}: {desde: number; puntos: string; dato: string; color: string}) => {
  const frame = useCurrentFrame() - desde;
  if (frame < 0 || frame > 58) return null;
  const sale = interpolate(frame, [50, 58], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top: 1262, width: '100%', textAlign: 'center', opacity: sale, transform: `scale(${pop(frame, 9)}) rotate(-3deg)`}}>
      <div style={{fontSize: 150, lineHeight: 1, color: SOL, ...borde(24)}}>{puntos}</div>
      <div style={{display: 'inline-block', marginTop: 14, padding: '8px 30px', fontSize: 58, lineHeight: 1.2, color: '#fff', backgroundColor: color, border: `7px solid ${TINTA}`, borderRadius: 18}}>{dato}</div>
    </div>
  );
};

// La escena baja 170 px para dejar una franja libre: el marcador nunca tapa las caras.
const Escena = ({muda}: {muda?: boolean}) => (
  <AbsoluteFill style={{backgroundColor: TINTA}}>
    <OffthreadVideo muted={muda} src={staticFile('duelo/newton-davinci.mp4')} volume={0.75} style={{position: 'absolute', top: 170, left: 0, width: 1080, height: 1890, objectFit: 'cover'}} />
    <div style={{position: 'absolute', top: 0, width: '100%', height: 292, backgroundColor: '#1d1f22', borderBottom: `8px solid ${TINTA}`}} />
  </AbsoluteFill>
);

const Marcador = () => {
  const f = useCurrentFrame();
  const n = f < 270 ? sube(f, [110, 145], [0, 10000]) : sube(f, [272, 318], [10000, 99999]);
  const d = f < 270 ? sube(f, [205, 245], [0, 10000]) : sube(f, [272, 318], [10000, 99999]);
  const titulo = interpolate(f, [72, 82], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Placa nombre="NEWTON" color={ROJO} aura={n} lado="left" frame={f} />
      <Placa nombre="DA VINCI" color={AZUL} aura={d} lado="right" frame={f} />
      <div style={{position: 'absolute', top: 1200, width: '100%', textAlign: 'center', fontSize: 134, lineHeight: 1.02, color: '#fff', opacity: titulo, ...borde(24), transform: `scale(${1 + 0.05 * Math.exp(-f / 6)})`}}>
        ¿QUIÉN TIENE<br /><span style={{color: SOL}}>MÁS AURA?</span>
      </div>
      <Golpe desde={108} puntos="+10.000" dato="Gravitación universal" color={ROJO} />
      <Golpe desde={203} puntos="+10.000" dato="Máquina voladora" color={AZUL} />
      <Golpe desde={318} puntos="¡EMPATE!" dato="Aura al máximo" color={TINTA} />
      <Golpe desde={398} puntos="AURA: ∞" dato="¿Quién es ella?" color={TINTA} />
    </AbsoluteFill>
  );
};

const Voto = () => {
  const f = useCurrentFrame();
  const tarjeta = (nombre: string, color: string, letra: string, k: number) => (
    <div style={{width: 430, border: `9px solid ${TINTA}`, borderRadius: 30, overflow: 'hidden', backgroundColor: color, color: '#fff', textAlign: 'center', transform: `scale(${pop(f - 6 - k * 6)}) rotate(${k ? 3 : -3}deg)`}}>
      <div style={{fontSize: 72, lineHeight: 1.4}}>{nombre}</div>
      <div style={{backgroundColor: '#fff', color: TINTA, fontSize: 48, lineHeight: 1, padding: '22px 0 26px'}}>Comenta<div style={{fontSize: 190, lineHeight: 1}}>{letra}</div></div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Freeze frame={ESCENA - 4}><Escena muda /></Freeze>
      <AbsoluteFill style={{backgroundColor: TINTA, opacity: 0.55}} />
      <div style={{position: 'absolute', top: 330, width: '100%', textAlign: 'center', fontSize: 170, lineHeight: 1, color: SOL, ...borde(26), transform: `scale(${0.6 + 0.4 * pop(f)})`}}>¿QUIÉN<br />GANÓ?</div>
      <div style={{position: 'absolute', top: 760, width: '100%', display: 'flex', justifyContent: 'center', gap: 36}}>{tarjeta('NEWTON', ROJO, 'N', 0)}{tarjeta('DA VINCI', AZUL, 'D', 1)}</div>
      <div style={{position: 'absolute', top: 1270, width: '100%', textAlign: 'center', fontSize: 70, lineHeight: 1.1, color: '#fff', ...borde(16), opacity: Math.min(1, pop(f - 26))}}>El ganador vuelve<br />en el próximo piso</div>
      <Audio src={staticFile('banderas/final.mp3')} volume={0.7} />
    </AbsoluteFill>
  );
};

export const Duelo = () => {
  const [espera] = useState(() => delayRender('letra'));
  useEffect(() => { document.fonts.load('100px "Lilita One"', '¿ÁÉ').then(() => continueRender(espera)); }, [espera]);
  return (
    <AbsoluteFill style={{fontFamily: '"Lilita One"', backgroundColor: TINTA}}>
      <Sequence durationInFrames={ESCENA}><Escena /><Marcador /></Sequence>
      <Sequence from={ESCENA}><Voto /></Sequence>
      <Audio src={staticFile('duelo/pulso.mp3')} volume={0.55} />
      {[108, 203].map((x) => <Sequence key={x} from={x} layout="none"><Audio src={staticFile('banderas/acierto.mp3')} volume={0.5} /></Sequence>)}
    </AbsoluteFill>
  );
};
