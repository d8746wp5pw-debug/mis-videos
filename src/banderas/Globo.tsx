// Personaje original: un globo terráqueo que reacciona al juego.
export type Animo = 'listo' | 'nervioso' | 'feliz';

export const Globo = ({animo, frame, size, claro}: {animo: Animo; frame: number; size: number; claro?: boolean}) => {
  const salto = animo === 'feliz' ? -Math.abs(Math.sin(frame / 5)) * 26 : 0;
  const giro = animo === 'nervioso' ? Math.sin(frame * 1.4) * 2.5 : Math.sin(frame / 9) * 5;
  const parpadeo = frame % 70 < 4 ? 0.1 : 1;
  const mira = animo === 'nervioso' ? Math.sin(frame / 6) * 7 : 0;
  const brazo = animo === 'feliz' ? -62 + Math.sin(frame / 3) * 12 : 18 + Math.sin(frame / 8) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 300 300" style={{overflow: 'visible', transform: `translateY(${salto}px) rotate(${giro}deg)`}}>
      <defs><clipPath id="mundo"><circle cx="150" cy="140" r="104" /></clipPath></defs>
      {claro && <circle cx="150" cy="140" r="115" fill="#fff" />}
      {(claro ? ['#fff', '#14110a'] : ['#14110a']).map((color) => (
      <g key={color} stroke={color} strokeWidth={color === '#fff' ? 26 : 14} strokeLinecap="round" fill="none">
        <path d="M118 236 L112 280 L92 282 M182 236 L188 280 L208 282" />
        <path d="M52 158 L8 176" transform={`rotate(${-brazo} 52 158)`} />
        <path d="M248 158 L292 176" transform={`rotate(${brazo} 248 158)`} />
      </g>))}
      <g clipPath="url(#mundo)">
        <rect width="300" height="300" fill="#35b6f2" />
        <path d="M40 62 C80 20 130 40 124 72 C118 98 84 92 78 118 C66 128 40 108 40 62Z M192 30 C240 40 270 90 262 128 C236 136 216 108 208 86 C196 74 182 56 192 30Z M60 196 C92 178 128 196 122 222 C112 252 70 240 60 196Z M196 196 C226 182 250 196 238 222 C220 242 196 228 196 196Z" fill="#4fcf57" />
        <path d="M262 60 A130 130 0 0 1 130 262 L300 280 L300 40Z" fill="#14110a" opacity=".16" />
      </g>
      <circle cx="150" cy="140" r="104" fill="none" stroke="#14110a" strokeWidth="12" />
      <g transform={`translate(0 ${140 * (1 - parpadeo)}) scale(1 ${parpadeo})`}>
        <ellipse cx="116" cy="134" rx="25" ry="31" fill="#fff" stroke="#14110a" strokeWidth="7" />
        <ellipse cx="184" cy="134" rx="25" ry="31" fill="#fff" stroke="#14110a" strokeWidth="7" />
        <circle cx={118 + mira} cy="138" r="12" fill="#14110a" /><circle cx={182 + mira} cy="138" r="12" fill="#14110a" />
        <circle cx={122 + mira} cy="133" r="4" fill="#fff" /><circle cx={186 + mira} cy="133" r="4" fill="#fff" />
      </g>
      {animo === 'nervioso' ? (
        <>
          <path d="M122 194 q9 -11 18 0 t18 0 t18 0" fill="none" stroke="#14110a" strokeWidth="8" strokeLinecap="round" />
          <path d="M238 72 q16 24 0 32 q-16 -8 0 -32Z" fill="#fff" stroke="#14110a" strokeWidth="5" transform={`translate(0 ${(frame * 2) % 34})`} />
        </>
      ) : (
        <path d={animo === 'feliz' ? 'M112 178 Q150 184 188 178 Q180 226 150 226 Q120 226 112 178Z' : 'M120 184 Q150 212 180 184'}
          fill={animo === 'feliz' ? '#c4161f' : 'none'} stroke="#14110a" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      )}
    </svg>
  );
};
