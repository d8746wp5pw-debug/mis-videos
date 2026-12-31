import {Composition} from 'remotion';
import {Duelo, DURACION_DUELO} from './duelo/Duelo';
import {type DatosDuelo, Duelo as DueloSerie, duracionDuelo} from './duelo/DueloSerie';
import {type DatosPartido, duracionPartido, Partido} from './futbol/Partido';
import {MiVideo} from './MiVideo';
import {Banderas, DURACION} from './banderas/Banderas';

const CORAL = '#d8443a', VERDE = '#1f8a4c';

// Especial con personajes propios. Cortes reales de la escena: 3,04 / 6,08 / 9,21 / 12,08 s.
const mareaTronco: DatosDuelo = {
  clip: 'duelo/marea-tronco.mp4', pulso: 'duelo/pulso-marea-tronco.mp3', escena: 450,
  rivales: [{nombre: 'MAREA', color: CORAL, letra: 'M'}, {nombre: 'TRONCO', color: VERDE, letra: 'T'}],
  gancho: ['¿QUIÉN TIENE', 'MÁS AURA?'], ganchoArriba: true, finGancho: 88,
  cuentas: [
    {desde: 110, hasta: 145, total: [10000, 0]},
    {desde: 217, hasta: 252, total: [10000, 10000]},
    {desde: 278, hasta: 303, total: [99999, 99999]},
    {desde: 390, hasta: 415, total: [0, 0]},        // llega la abuela y los deja en cero
  ],
  golpes: [
    {desde: 108, texto: '+10.000', dato: 'Medusas de caldo', color: CORAL, sonido: true},
    {desde: 215, texto: '+10.000', dato: 'Bosque en la barra', color: VERDE, sonido: true},
    {desde: 303, texto: '¡EMPATE!', dato: 'Aura al máximo'},
    {desde: 388, texto: 'AURA: ∞', dato: 'La abuela', arriba: true},
  ],
  cierre: ['¿O ganó la abuela?', 'Comenta A'],
};

// Los cortes son los del guion; se ajustan a los reales cuando llegue la escena.
const abuelaPartido: DatosPartido = {
  clip: 'futbol/abuela-partido.mp4', pulso: 'futbol/pulso-partido.mp3', escena: 450,
  gancho: ['MINUTO 90.', 'FALTA UNO.'], finGancho: 86,
  cortes: [90, 180, 270, 360], impacto: 300, gol: 335,
  equipos: [{nombre: 'COMETAS', color: '#e8641b'}, {nombre: 'BÚHOS', color: '#6a35b0'}], antes: [5, 5], despues: [6, 5],
  subtitulos: [
    {desde: 20, hasta: 86, texto: '¡Nos falta un jugador!'},
    {desde: 115, hasta: 176, texto: 'Ya terminé la sopa.'},
    {desde: 205, hasta: 266, texto: '¿Quién es esa señora?'},
  ],
  cierre: {titulo: ['¿LA FICHAS', 'EN TU EQUIPO?'], opciones: [{texto: 'SÍ', color: '#1f8a4c'}, {texto: 'NO', color: '#d8443a'}], pie: 'Comenta y etiqueta al portero'},
};

export const Root = () => (
  <>
    <Composition id="Especial-AbuelaPartido" component={Partido} width={1080} height={1920} fps={30} durationInFrames={duracionPartido(abuelaPartido)} defaultProps={abuelaPartido} />
    <Composition id="Especial-MareaTronco" component={DueloSerie} width={1080} height={1920} fps={30} durationInFrames={duracionDuelo(mareaTronco)} defaultProps={mareaTronco} />
    <Composition id="Video02-Duelo" component={Duelo} width={1080} height={1920} fps={30} durationInFrames={DURACION_DUELO} />
    <Composition id="Video01-Banderas" component={Banderas} width={1080} height={1920} fps={30} durationInFrames={DURACION} />
    <Composition id="Vertical" component={MiVideo} width={1080} height={1920}
      fps={30} durationInFrames={120} defaultProps={{titulo: 'Mi primer video'}} />
    <Composition id="Horizontal" component={MiVideo} width={1920} height={1080}
      fps={30} durationInFrames={120} defaultProps={{titulo: 'Mi primer video'}} />
  </>
);
