import '@fontsource/lilita-one/latin-400.css';
import {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Freeze, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame} from 'remotion';

// Plantilla "Duelo de aura": escena generada + marcador, golpes y votación.
// Para un episodio nuevo solo cambian los datos (ver Root.tsx). Tiempos en cuadros, a 30 por segundo.
export type DatosDuelo = {
  clip: string;                       // dentro de public/
  pulso?: string;                     // música original, dentro de public/
  escena: number;                     // duración de la escena
  rivales: [Rival, Rival];
  gancho: [string, string];           // dos líneas, visibles desde el primer cuadro
  ganchoArriba?: boolean;             // súbelo si la acción del primer plano queda abajo
  finGancho: number;                  // cuándo desaparece: justo antes del primer golpe
  cuentas: Cuenta[];                  // subidas del marcador, en orden
  golpes: Golpe[];                    // letreros; que no se pisen entre sí (duran 58 cuadros)
  cierre: [string, string];
};
type Rival = {nombre: string; color: string; letra: string};
type Cuenta = {desde: number; hasta: number; total: [number, number]};
type Golpe = {desde: number; texto: string; dato: string; color?: string; sonido?: boolean; arriba?: boolean};

const FPS = 30, VOTO = 120;
export const duracionDuelo = (d: DatosDuelo) => d.escena + VOTO;
const TINTA = '#14110a', SOL = '#ffd91a';
const borde = (n: number): React.CSSProperties => ({WebkitTextStroke: `${n}px ${TINTA}`, paintOrder: 'stroke fill'});
const pop = (f: number, damping = 11) => (f < 0 ? 0 : spring({frame: f, fps: FPS, config: {damping, stiffness: 170, mass: 0.7}}));
const miles = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
const aura = (f: number, cuentas: Cuenta[], lado: 0 | 1) => cuentas.reduce((previo, c) =>
  interpolate(f, [c.desde, c.hasta], [previo, c.total[lado]], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)}), 0);

const Placa = ({rival, valor, lado, frame}: {rival: Rival; valor: number; lado: 'left' | 'right'; frame: number}) => (
  <div style={{position: 'absolute', top: 118, [lado]: 50, width: 470, border: `7px solid ${TINTA}`, borderRadius: 24, overflow: 'hidden', textAlign: 'center', backgroundColor: rival.color, color: '#fff',
    transform: `translateY(${(1 - pop(frame + 12, 14)) * -300}px)`}}>
    <div style={{fontSize: Math.min(54, 720 / rival.nombre.length), lineHeight: '67.5px', whiteSpace: 'nowrap'}}>{rival.nombre}</div>
    <div style={{backgroundColor: TINTA, color: SOL, fontSize: 62, lineHeight: 1.35, fontVariantNumeric: 'tabular-nums'}}>{miles(valor)} aura</div>
  </div>
);

const Letrero = ({golpe}: {golpe: Golpe}) => {
  const frame = useCurrentFrame() - golpe.desde;
  if (frame < 0 || frame > 58) return null;
  const sale = interpolate(frame, [50, 58], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top: golpe.arriba ? 316 : 1262, width: '100%', textAlign: 'center', opacity: sale, transform: `scale(${pop(frame, 9)}) rotate(-3deg)`}}>
      <div style={{fontSize: 150, lineHeight: 1, color: SOL, ...borde(24)}}>{golpe.texto}</div>
      <div style={{display: 'inline-block', marginTop: 14, padding: '8px 30px', fontSize: 58, lineHeight: 1.2, color: '#fff', backgroundColor: golpe.color ?? TINTA, border: `7px solid ${TINTA}`, borderRadius: 18}}>{golpe.dato}</div>
    </div>
  );
};

// La escena baja 170 px para dejar una franja libre: el marcador nunca tapa las caras.
const Escena = ({clip, muda}: {clip: string; muda?: boolean}) => (
  <AbsoluteFill style={{backgroundColor: TINTA}}>
    <OffthreadVideo muted={muda} src={staticFile(clip)} volume={0.75} style={{position: 'absolute', top: 170, left: 0, width: 1080, height: 1890, objectFit: 'cover'}} />
    <div style={{position: 'absolute', top: 0, width: '100%', height: 292, backgroundColor: '#1d1f22', borderBottom: `8px solid ${TINTA}`}} />
  </AbsoluteFill>
);

const Marcador = ({d}: {d: DatosDuelo}) => {
  const f = useCurrentFrame();
  const titulo = interpolate(f, [d.finGancho - 10, d.finGancho], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Placa rival={d.rivales[0]} valor={aura(f, d.cuentas, 0)} lado="left" frame={f} />
      <Placa rival={d.rivales[1]} valor={aura(f, d.cuentas, 1)} lado="right" frame={f} />
      <div style={{position: 'absolute', top: d.ganchoArriba ? 312 : 1200, width: '100%', textAlign: 'center', fontSize: d.ganchoArriba ? 116 : 134, lineHeight: 1.02, color: '#fff', opacity: titulo, ...borde(24), transform: `scale(${1 + 0.05 * Math.exp(-f / 6)})`}}>
        {d.gancho[0]}<br /><span style={{color: SOL}}>{d.gancho[1]}</span>
      </div>
      {d.golpes.map((g) => <Letrero key={g.desde} golpe={g} />)}
    </AbsoluteFill>
  );
};

const Voto = ({d}: {d: DatosDuelo}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Freeze frame={d.escena - 4}><Escena clip={d.clip} muda /></Freeze>
      <AbsoluteFill style={{backgroundColor: TINTA, opacity: 0.55}} />
      <div style={{position: 'absolute', top: 330, width: '100%', textAlign: 'center', fontSize: 170, lineHeight: 1, color: SOL, ...borde(26), transform: `scale(${0.6 + 0.4 * pop(f)})`}}>¿QUIÉN<br />GANÓ?</div>
      <div style={{position: 'absolute', top: 760, width: '100%', display: 'flex', justifyContent: 'center', gap: 36}}>
        {d.rivales.map((r, k) => (
          <div key={r.nombre} style={{width: 430, border: `9px solid ${TINTA}`, borderRadius: 30, overflow: 'hidden', backgroundColor: r.color, color: '#fff', textAlign: 'center', transform: `scale(${pop(f - 6 - k * 6)}) rotate(${k ? 3 : -3}deg)`}}>
            <div style={{fontSize: Math.min(72, 640 / r.nombre.length), lineHeight: '100.8px', whiteSpace: 'nowrap'}}>{r.nombre}</div>
            <div style={{backgroundColor: '#fff', color: TINTA, fontSize: 48, lineHeight: 1, padding: '22px 0 26px'}}>Comenta<div style={{fontSize: 190, lineHeight: 1}}>{r.letra}</div></div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', top: 1270, width: '100%', textAlign: 'center', fontSize: 70, lineHeight: 1.1, color: '#fff', ...borde(16), opacity: Math.min(1, pop(f - 26))}}>{d.cierre[0]}<br />{d.cierre[1]}</div>
      <Audio src={staticFile('banderas/final.mp3')} volume={0.7} />
    </AbsoluteFill>
  );
};

export const Duelo = (d: DatosDuelo) => {
  const [espera] = useState(() => delayRender('letra'));
  useEffect(() => { document.fonts.load('100px "Lilita One"', '¿ÁÉ').then(() => continueRender(espera)); }, [espera]);
  return (
    <AbsoluteFill style={{fontFamily: '"Lilita One"', backgroundColor: TINTA}}>
      <Sequence durationInFrames={d.escena}><Escena clip={d.clip} /><Marcador d={d} /></Sequence>
      <Sequence from={d.escena}><Voto d={d} /></Sequence>
      {d.pulso && <Audio src={staticFile(d.pulso)} volume={0.55} />}
      {d.golpes.filter((g) => g.sonido).map((g) => <Sequence key={g.desde} from={g.desde} layout="none"><Audio src={staticFile('banderas/acierto.mp3')} volume={0.5} /></Sequence>)}
    </AbsoluteFill>
  );
};
