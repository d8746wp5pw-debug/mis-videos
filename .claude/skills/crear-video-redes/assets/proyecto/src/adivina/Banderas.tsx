import '@fontsource/lilita-one/latin-400.css';
import {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Img, interpolate, random, Sequence, spring, staticFile, useCurrentFrame} from 'remotion';
import {Globo} from './Globo';

// Todo cae sobre el pulso: 120 BPM a 30 fps = 15 cuadros por tiempo.
const FPS = 30, GANCHO = 75, RONDA = 165, FINAL = 135;
const TICS = [15, 45, 75], REVELA = 105;
export const DURACION = GANCHO + RONDA * 5 + FINAL;

const TINTA = '#14110a', SOL = '#ffd91a';
const RONDAS = [
  {iso: 'br', pais: 'BRASIL', capital: 'Brasilia', nivel: 'FÁCIL', fondo: '#1c86e8', rayo: '#3b99f0'},
  {iso: 'kr', pais: 'COREA DEL SUR', capital: 'Seúl', nivel: 'NORMAL', fondo: '#ff8412', rayo: '#ff9a3a'},
  {iso: 'jm', pais: 'JAMAICA', capital: 'Kingston', nivel: 'DIFÍCIL', fondo: '#e23131', rayo: '#ec4b4b'},
  {iso: 'kz', pais: 'KAZAJISTÁN', capital: 'Astaná', nivel: 'EXPERTO', fondo: '#c8147a', rayo: '#d8328f'},
  {iso: 'bt', pais: 'BUTÁN', capital: 'Timbu', nivel: 'GENIO', fondo: '#1b1710', rayo: '#2e2818'},
];
const src = (f: string) => staticFile(`banderas/${f}`);
const pop = (frame: number, damping = 11) => spring({frame, fps: FPS, config: {damping, stiffness: 170, mass: 0.7}});
const borde = (n: number, c = TINTA): React.CSSProperties => ({WebkitTextStroke: `${n}px ${c}`, paintOrder: 'stroke fill'});

const Fondo = ({fondo, rayo}: {fondo: string; rayo: string}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: fondo, overflow: 'hidden'}}>
      <svg viewBox="-1200 -1200 2400 2400" style={{position: 'absolute', left: -660, top: -525, width: 2400, height: 2400, overflow: 'visible', transform: `rotate(${frame * 0.25}deg)`}}>
        {Array.from({length: 12}, (_, i) => <path key={i} d="M0 0 L-190 -1700 L190 -1700Z" fill={rayo} transform={`rotate(${i * 30})`} />)}
      </svg>
    </AbsoluteFill>
  );
};

// La bandera se corta en tiras y cada una sigue una onda, como tela al viento.
const Ondea = ({iso, ancho, frame}: {iso: string; ancho: number; frame: number}) => {
  const n = 38, w = ancho / n, alto = ancho * 0.75;
  const onda = (i: number) => Math.sin(i / 6 - frame / 7) * 15 * (0.25 + i / n);
  return (
    <div style={{position: 'relative', width: ancho, height: alto}}>
      {[true, false].map((sombra) => Array.from({length: n}, (_, i) => {
        const a = i / 6 - frame / 7, y = onda(i);
        const inclina = `skewY(${Math.atan((onda(i + 1) - y) / w)}rad)`;
        return (
          <div key={`${sombra}${i}`} style={{position: 'absolute', left: i * w - (sombra ? 10 : 0), top: y - (sombra ? 10 : 0), width: w + (sombra ? 20 : 2), height: alto + (sombra ? 20 : 0), overflow: 'hidden', backgroundColor: sombra ? TINTA : undefined, transform: inclina, transformOrigin: `${sombra ? 10 : 0}px 0`}}>
            {!sombra && <>
              <Img src={src(`${iso}.svg`)} style={{position: 'absolute', left: -i * w, top: 0, width: ancho, height: alto, maxWidth: 'none'}} />
              <div style={{position: 'absolute', inset: 0, backgroundColor: Math.cos(a) > 0 ? '#000' : '#fff', opacity: Math.abs(Math.cos(a)) * 0.13}} />
            </>}
          </div>
        );
      }))}
    </div>
  );
};

const Letras = ({pais, frame}: {pais: string; frame: number}) => {
  const espacios = pais.split(' ').length - 1;
  const u = Math.min(112, 800 / (pais.length - espacios * 0.6));
  return (
    <div style={{display: 'flex', justifyContent: 'center', height: 130, alignItems: 'center'}}>
      {[...pais].map((l, i) => {
        if (l === ' ') return <div key={i} style={{width: u * 0.4}} />;
        const desde = i === 0 ? TICS[1] : REVELA + i;
        const p = frame >= desde ? pop(frame - desde) : 0;
        const listo = frame >= REVELA + i;
        return (
          <div key={i} style={{width: u - 8, height: u * 1.16, margin: 4, borderRadius: 14, border: `6px solid ${TINTA}`, backgroundColor: listo ? SOL : '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: u * 0.86, lineHeight: 1, color: TINTA, transform: `scale(${listo ? 0.8 + 0.2 * p : 1})`}}>
            <span style={{transform: `scale(${p})`}}>{l}</span>
          </div>
        );
      })}
    </div>
  );
};

const Reloj = ({frame}: {frame: number}) => {
  const i = TICS.filter((x) => frame >= x).length - 1;
  const resta = interpolate(frame, [TICS[0], REVELA], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const c = 2 * Math.PI * 104;
  return (
    <div style={{position: 'relative', width: 270, height: 270}}>
      <svg viewBox="0 0 270 270" width={270} height={270}>
        <circle cx="135" cy="135" r="124" fill={TINTA} /><circle cx="135" cy="135" r="104" fill="#fff" />
        <circle cx="135" cy="135" r="104" fill="none" stroke={SOL} strokeWidth="26" strokeDasharray={`${c * resta} ${c}`} transform="rotate(-90 135 135)" />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 170, lineHeight: 1, color: TINTA,
        transform: `scale(${i < 0 ? 1 : 0.6 + 0.4 * pop(frame - TICS[i], 9)})`}}>{i < 0 ? 3 : 3 - i}</div>
    </div>
  );
};

const Confeti = ({frame}: {frame: number}) => (
  <>
    {Array.from({length: 34}, (_, i) => {
      const a = random(`a${i}`) * Math.PI * 2, v = 16 + random(`v${i}`) * 44;
      return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * v * frame, top: 700 + Math.sin(a) * v * frame * 0.8 + frame * frame * 0.55,
        width: 26, height: 40, backgroundColor: [SOL, '#fff', '#4fcf57', '#35b6f2'][i % 4], border: `4px solid ${TINTA}`, transform: `rotate(${frame * 13 + i * 40}deg)`}} />;
    })}
  </>
);

const Ronda = ({i}: {i: number}) => {
  const frame = useCurrentFrame(), r = RONDAS[i], hecho = frame >= REVELA;
  const entra = pop(frame, 13);
  const sale = interpolate(frame, [RONDA - 7, RONDA], [0, 1], {extrapolateLeft: 'clamp', easing: Easing.in(Easing.quad)});
  const golpe = hecho ? 1 + 0.09 * Math.exp(-(frame - REVELA) / 5) : 1;
  return (
    <AbsoluteFill>
      <Fondo fondo={r.fondo} rayo={r.rayo} />
      <div style={{position: 'absolute', top: 190, width: '100%', display: 'flex', justifyContent: 'center', gap: 16}}>
        {RONDAS.map((_, k) => <div key={k} style={{width: 92, height: 30, borderRadius: 15, border: `6px solid ${TINTA}`, outline: i === 4 ? '3px solid #fff' : 'none', backgroundColor: k < i || (k === i && hecho) ? SOL : '#fff'}} />)}
      </div>
      <div style={{position: 'absolute', top: 246, width: '100%', textAlign: 'center', fontSize: 104, lineHeight: 1, color: i === 4 ? SOL : '#fff', ...borde(18), transform: `scale(${0.5 + 0.5 * entra})`}}>
        {i + 1}. {r.nivel}
      </div>
      <div style={{position: 'absolute', left: 160, top: 410, transform: `translateX(${(1 - entra) * 1100 - sale * 1200}px) scale(${golpe})`}}>
        <Ondea iso={r.iso} ancho={760} frame={frame} />
      </div>
      <div style={{position: 'absolute', top: 1045, width: '100%'}}><Letras pais={r.pais} frame={frame} /></div>
      <div style={{position: 'absolute', left: 170, top: 1215}}><Globo animo={hecho ? 'feliz' : 'nervioso'} frame={frame} size={320} claro={i === 4} /></div>
      <div style={{position: 'absolute', left: 540, top: 1230, width: 390, height: 270, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {hecho ? (
          <div style={{backgroundColor: '#fff', border: `8px solid ${TINTA}`, borderRadius: 26, padding: '20px 30px', textAlign: 'center', color: TINTA, transform: `scale(${pop(frame - REVELA)}) rotate(-3deg)`}}>
            <div style={{fontSize: 46, lineHeight: 1.1}}>Capital</div><div style={{fontSize: 78, lineHeight: 1.1}}>{r.capital}</div>
          </div>
        ) : <Reloj frame={frame} />}
      </div>
      {hecho && <Confeti frame={frame - REVELA} />}
      <Sequence layout="none"><Audio src={src('barrido.mp3')} volume={0.5} /></Sequence>
      {TICS.map((x) => <Sequence key={x} from={x} layout="none"><Audio src={src('tic.mp3')} volume={0.9} /></Sequence>)}
      <Sequence from={REVELA} layout="none"><Audio src={src('acierto.mp3')} volume={0.8} /></Sequence>
    </AbsoluteFill>
  );
};

const Gancho = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Fondo fondo="#1c86e8" rayo="#3b99f0" />
      <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', color: '#fff', fontSize: 158, lineHeight: 1.02, ...borde(24), transform: `scale(${1 + 0.05 * Math.exp(-frame / 6)})`}}>
        ¿ACIERTAS<br /><span style={{color: SOL}}>LAS 5?</span>
      </div>
      {RONDAS.map((r, k) => {
        const g = (k - 2) * 11, p = pop(frame + 8 - k * 2, 12), ultimo = k === 4;
        const brinco = ultimo && frame > 36 ? Math.sin((frame - 36) / 4) * 14 : 0;
        return (
          <div key={k} style={{position: 'absolute', left: 390 + (k - 2) * 142, top: 700 + Math.abs(k - 2) * 26 + brinco, width: 300, height: 225, border: `10px solid ${TINTA}`, borderRadius: 18, overflow: 'hidden',
            backgroundColor: TINTA, transform: `rotate(${g * p}deg) scale(${ultimo ? 1.12 : 1})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {ultimo ? <span style={{fontSize: 200, lineHeight: 1, color: SOL}}>?</span> : <Img src={src(`${r.iso}.svg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 350, top: 1010}}><Globo animo="listo" frame={frame + 10} size={380} /></div>
      <div style={{position: 'absolute', top: 1420, width: '100%', textAlign: 'center', color: '#fff', fontSize: 72, lineHeight: 1.08, ...borde(16)}}>Si aciertas la última,<br />eres un genio</div>
      <Audio src={src('barrido.mp3')} volume={0.5} />
    </AbsoluteFill>
  );
};

const Cierre = () => {
  const frame = useCurrentFrame();
  const filas = [['5', 'GENIO'], ['4', 'CRACK'], ['3', 'VAS BIEN'], ['0-2', 'REVANCHA']];
  return (
    <AbsoluteFill>
      <Fondo fondo={SOL} rayo="#ffe455" />
      <div style={{position: 'absolute', top: 215, width: '100%', textAlign: 'center', color: TINTA, fontSize: 122, lineHeight: 1.02, transform: `scale(${0.7 + 0.3 * pop(frame)})`}}>¿CUÁNTAS<br />ACERTASTE?</div>
      {filas.map(([n, x], k) => {
        const p = pop(frame - 8 - k * 7, 13);
        return (
          <div key={n} style={{position: 'absolute', left: 170, top: 510 + k * 158, width: 740, height: 136, display: 'flex', border: `8px solid ${TINTA}`, borderRadius: 24, overflow: 'hidden', backgroundColor: '#fff', color: TINTA, transform: `translateX(${(1 - p) * (k % 2 ? 1100 : -1100)}px)`}}>
            <div style={{width: 210, backgroundColor: TINTA, color: SOL, fontSize: 98, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
            <div style={{flex: 1, fontSize: 84, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{x}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 130, top: 1185}}><Globo animo="feliz" frame={frame} size={320} /></div>
      <div style={{position: 'absolute', left: 480, top: 1225, width: 440, padding: '26px 10px', textAlign: 'center', backgroundColor: '#e23131', color: '#fff', border: `8px solid ${TINTA}`, borderRadius: 28, fontSize: 74, lineHeight: 1.05,
        transform: `scale(${pop(frame - 40) * (1 + 0.03 * Math.sin(frame / 4))}) rotate(-3deg)`}}>Comenta<br />tu número</div>
      <Audio src={src('final.mp3')} volume={0.8} />
    </AbsoluteFill>
  );
};

export const Banderas = () => {
  const [espera] = useState(() => delayRender('letra'));
  useEffect(() => { document.fonts.load('100px "Lilita One"', '¿ÁÍ').then(() => continueRender(espera)); }, [espera]);
  return (
    <AbsoluteFill style={{fontFamily: '"Lilita One"', backgroundColor: TINTA}}>
      <Audio src={src('musica.mp3')} volume={(f) => 0.42 * interpolate(f, [DURACION - 12, DURACION], [1, 0.5], {extrapolateLeft: 'clamp'})} />
      <Sequence durationInFrames={GANCHO}><Gancho /></Sequence>
      {RONDAS.map((r, i) => <Sequence key={r.iso} from={GANCHO + i * RONDA} durationInFrames={RONDA}><Ronda i={i} /></Sequence>)}
      <Sequence from={GANCHO + RONDA * 5}><Cierre /></Sequence>
    </AbsoluteFill>
  );
};
