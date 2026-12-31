import '@fontsource/lilita-one/latin-400.css';
import {type CSSProperties, useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Freeze, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame} from 'remotion';

// Plantilla "partido anime": escena generada + subtítulos, marcador, cuadros de impacto y pregunta final.
// Tiempos en cuadros, a 30 por segundo.
export type DatosPartido = {
  clip: string; pulso?: string; escena: number;
  gancho: [string, string]; finGancho: number;
  cortes: number[];                                   // acercamiento rápido en cada uno
  impacto: number;                                    // golpe fuerte: tinta, rojo y blanco
  gol: number;                                        // cuándo cambia el marcador
  equipos: [Equipo, Equipo]; antes: [number, number]; despues: [number, number];
  subtitulos: {desde: number; hasta: number; texto: string}[];
  cierre: {titulo: [string, string]; opciones: [Opcion, Opcion]; pie: string};
};
type Equipo = {nombre: string; color: string};
type Opcion = {texto: string; color: string};

const FPS = 30, FINAL = 120, TINTA = '#14110a', SOL = '#ffd91a';
export const duracionPartido = (d: DatosPartido) => d.escena + FINAL;
const borde = (n: number): CSSProperties => ({WebkitTextStroke: `${n}px ${TINTA}`, paintOrder: 'stroke fill'});
const pop = (f: number) => (f < 0 ? 0 : spring({frame: f, fps: FPS, config: {damping: 11, stiffness: 170, mass: 0.7}}));

const Escena = ({d, muda}: {d: DatosPartido; muda?: boolean}) => {
  const f = useCurrentFrame();
  const corte = [...d.cortes, d.impacto].filter((c) => c <= f).at(-1);
  const zoom = corte === undefined ? 1 : 1 + 0.1 * Math.exp(-(f - corte) / 4);
  const g = f - d.impacto;
  const filtro = g >= 0 && g < 3 ? 'grayscale(1) contrast(5)' : g >= 3 && g < 6 ? 'grayscale(1) contrast(5) invert(1)' : undefined;
  const temblor = g >= 0 && g < 18 ? Math.sin(g * 2.6) * 22 * Math.exp(-g / 6) : 0;
  return (
    <AbsoluteFill style={{backgroundColor: TINTA, overflow: 'hidden'}}>
      <OffthreadVideo muted={muda} src={staticFile(d.clip)} style={{width: 1080, height: 1920, objectFit: 'cover', filter: filtro, transform: `translate(${temblor}px, ${-temblor / 2}px) scale(${zoom})`}} />
      {g >= 0 && g < 3 && <AbsoluteFill style={{backgroundColor: '#e3122a', mixBlendMode: 'multiply'}} />}
      {g >= 6 && g < 9 && <AbsoluteFill style={{backgroundColor: '#fff', opacity: 1 - (g - 6) / 3}} />}
    </AbsoluteFill>
  );
};

const Marcador = ({d}: {d: DatosPartido}) => {
  const f = useCurrentFrame();
  const goles = f >= d.gol ? d.despues : d.antes;
  const lado = (e: Equipo) => <div style={{backgroundColor: e.color, color: '#fff', padding: '0 24px', minWidth: 214, textAlign: 'center'}}>{e.nombre}</div>;
  return (
    <div style={{position: 'absolute', top: 124, width: '100%', display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', fontSize: 46, lineHeight: '74px', border: `6px solid ${TINTA}`, borderRadius: 18, overflow: 'hidden', transform: `scale(${f >= d.gol ? 1 + 0.25 * Math.exp(-(f - d.gol) / 7) : 1})`}}>
        {lado(d.equipos[0])}
        <div style={{backgroundColor: TINTA, color: SOL, padding: '0 26px'}}>{goles[0]} - {goles[1]}</div>
        {lado(d.equipos[1])}
      </div>
    </div>
  );
};

const Textos = ({d}: {d: DatosPartido}) => {
  const f = useCurrentFrame();
  const sale = interpolate(f, [d.finGancho - 8, d.finGancho], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sub = d.subtitulos.find((s) => f >= s.desde && f < s.hasta);
  const g = f - d.gol;
  return (
    <AbsoluteFill style={{textAlign: 'center'}}>
      <div style={{position: 'absolute', top: 234, width: '100%', fontSize: 108, lineHeight: 1.02, color: '#fff', opacity: sale, ...borde(22)}}>{d.gancho[0]}<br /><span style={{color: SOL}}>{d.gancho[1]}</span></div>
      {sub && <div style={{position: 'absolute', top: 1390, left: 70, width: 890, fontSize: 74, lineHeight: 1.1, color: '#fff', ...borde(16)}}>{sub.texto}</div>}
      {g >= 0 && g < 40 && <div style={{position: 'absolute', top: 300, width: '100%', fontSize: 230, lineHeight: 1, color: SOL, ...borde(30), transform: `scale(${pop(g)}) rotate(-4deg)`}}>¡GOOOL!</div>}
    </AbsoluteFill>
  );
};

const Final = ({d}: {d: DatosPartido}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{textAlign: 'center'}}>
      <Freeze frame={d.escena - 4}><Escena d={d} muda /></Freeze>
      <AbsoluteFill style={{backgroundColor: TINTA, opacity: 0.5}} />
      <div style={{position: 'absolute', top: 330, width: '100%', fontSize: 138, lineHeight: 1.02, color: SOL, ...borde(26), transform: `scale(${0.6 + 0.4 * pop(f)})`}}>{d.cierre.titulo[0]}<br />{d.cierre.titulo[1]}</div>
      <div style={{position: 'absolute', top: 760, width: '100%', display: 'flex', justifyContent: 'center', gap: 36}}>
        {d.cierre.opciones.map((o, k) => (
          <div key={o.texto} style={{width: 400, border: `9px solid ${TINTA}`, borderRadius: 30, backgroundColor: o.color, color: '#fff', fontSize: 170, lineHeight: '270px', transform: `scale(${pop(f - 6 - k * 6)}) rotate(${k ? 3 : -3}deg)`}}>{o.texto}</div>
        ))}
      </div>
      <div style={{position: 'absolute', top: 1130, width: '100%', fontSize: 74, color: '#fff', ...borde(16), opacity: Math.min(1, pop(f - 24))}}>{d.cierre.pie}</div>
      <Audio src={staticFile('banderas/final.mp3')} volume={0.7} />
    </AbsoluteFill>
  );
};

export const Partido = (d: DatosPartido) => {
  const [espera] = useState(() => delayRender('letra'));
  useEffect(() => { document.fonts.load('100px "Lilita One"', '¿¡ÁÉ').then(() => continueRender(espera)); }, [espera]);
  return (
    <AbsoluteFill style={{fontFamily: '"Lilita One"', backgroundColor: TINTA}}>
      <Sequence durationInFrames={d.escena}><Escena d={d} /><Marcador d={d} /><Textos d={d} /></Sequence>
      <Sequence from={d.escena}><Final d={d} /></Sequence>
      {d.pulso && <Audio src={staticFile(d.pulso)} volume={0.35} />}
    </AbsoluteFill>
  );
};
