"""Pulso y subida originales para la serie Duelo de aura.

Uso: python scripts/sonido_serie.py <ffmpeg> <segundo en que para> <segundos de los golpes> <salida.mp3>
Ejemplo: python scripts/sonido_serie.py node_modules/ffmpeg-static/ffmpeg 11.7 3.04,6.04,9.0 public/duelo/pulso-nuevo.mp3
"""
import os, subprocess, sys, tempfile, wave
import numpy as np
SR, FIN = 44100, float(sys.argv[2])
GOLPES = [float(x) for x in sys.argv[3].split(',')]
rng = np.random.default_rng(8)
mix = np.zeros(int(SR * FIN))
def pon(x, s, g):
    i = int(s * SR); x = x[:max(0, len(mix) - i)]; mix[i:i+len(x)] += x * g
def golpe(s, f=46, k=9):
    t = np.arange(int(SR * s)) / SR
    return np.tanh(1.8 * np.sin(2*np.pi*(f*t + 7*(1-np.exp(-t*30))))) * np.exp(-t * k)
def tic():
    t = np.arange(int(SR * .05)) / SR
    return np.diff(rng.standard_normal(len(t)), prepend=0) * np.exp(-t * 95)
s = 0.0
while s < FIN:
    pon(golpe(.35), s, .55); pon(golpe(.25, 46, 14), s + .25, .3)      # latido
    if s >= GOLPES[0]: pon(tic(), s + .5, .16); pon(tic(), s + .75, .1)
    if s >= GOLPES[-1]: pon(golpe(.35), s + .5, .5)
    s += 1.0
for s in GOLPES: pon(golpe(1.4, 38, 2.6), s, .9)            # impacto en cada corte
sube = FIN - GOLPES[-1]
t = np.arange(int(SR * sube)) / SR
n = np.convolve(rng.standard_normal(len(t)), np.ones(10)/10, 'same')
pon(n * (t / sube) ** 2.5, GOLPES[-1], .5)                                    # subida hasta las puertas
mix[-200:] *= np.linspace(1, 0, 200)
mix *= .85 / np.abs(mix).max()
os.makedirs('public/duelo', exist_ok=True)
with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
    with wave.open(tmp.name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
    subprocess.run([sys.argv[1], '-y', '-loglevel', 'error', '-i', tmp.name, '-b:a', '160k', sys.argv[4]], check=True)
