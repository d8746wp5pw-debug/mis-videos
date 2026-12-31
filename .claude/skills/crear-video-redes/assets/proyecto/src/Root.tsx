import {Composition} from 'remotion';
import {Banderas, DURACION} from './adivina/Banderas';
import {type DatosDuelo, Duelo, duracionDuelo} from './duelo/Duelo';
import {MiVideo} from './MiVideo';

const ROJO = '#d3202b', AZUL = '#1f5fe0';

// Ejemplo del episodio 1. Los cuadros salen de los cortes reales de la escena (segundo x 30).
const duelo: DatosDuelo = {
  clip: 'duelo/escena.mp4', pulso: 'duelo/pulso.mp3', escena: 450,
  rivales: [{nombre: 'NEWTON', color: ROJO, letra: 'N'}, {nombre: 'DA VINCI', color: AZUL, letra: 'D'}],
  gancho: ['¿QUIÉN TIENE', 'MÁS AURA?'], finGancho: 82,
  cuentas: [
    {desde: 110, hasta: 145, total: [10000, 0]},
    {desde: 205, hasta: 245, total: [10000, 10000]},
    {desde: 272, hasta: 318, total: [99999, 99999]},
  ],
  golpes: [
    {desde: 108, texto: '+10.000', dato: 'Gravitación universal', color: ROJO, sonido: true},
    {desde: 203, texto: '+10.000', dato: 'Máquina voladora', color: AZUL, sonido: true},
    {desde: 318, texto: '¡EMPATE!', dato: 'Aura al máximo'},
    {desde: 398, texto: 'AURA: ∞', dato: '¿Quién es ella?'},
  ],
  cierre: ['El ganador vuelve', 'en el próximo piso'],
};

export const Root = () => (
  <>
    <Composition id="Duelo" component={Duelo} width={1080} height={1920} fps={30} durationInFrames={duracionDuelo(duelo)} defaultProps={duelo} />
    <Composition id="Adivina" component={Banderas} width={1080} height={1920} fps={30} durationInFrames={DURACION} />
    <Composition id="Vertical" component={MiVideo} width={1080} height={1920} fps={30} durationInFrames={120} defaultProps={{titulo: 'Mi primer video'}} />
  </>
);
