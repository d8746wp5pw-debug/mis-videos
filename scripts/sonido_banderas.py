"""Genera la música y los efectos originales del video 01 (sin material de terceros)."""
import subprocess, sys, wave
import numpy as np

SR, BPM, DUR = 44100, 120, 34.5
FFMPEG, OUT = sys.argv[1], 'public/banderas/'
rng = np.random.default_rng(5)
t = lambda s: np.arange(int(SR * s)) / SR
env = lambda x, k: np.exp(-x * k)
midi = lambda n: 440 * 2 ** ((n - 69) / 12)

def guardar(nombre, x, pico):
    x = x / np.abs(x).max() * pico
    n = min(300, len(x)); x[-n:] *= np.linspace(1, 0, n)
    with wave.open('/tmp/_s.wav', 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype('<i2').tobytes())
    subprocess.run([FFMPEG, '-y', '-loglevel', 'error', '-i', '/tmp/_s.wav', '-b:a', '160k', OUT + nombre + '.mp3'], check=True)

def pluck(n, s=.35, k=9):
    x = t(s); f = midi(n)
    return (np.sin(2*np.pi*f*x) + .5*np.sin(4*np.pi*f*x) + .25*np.sign(np.sin(2*np.pi*f*x))) * env(x, k)

def kick():
    x = t(.22); return np.sin(2*np.pi*(48*x + 9*(1-np.exp(-x*32)))) * env(x, 14)

def ruido(s, k):
    x = t(s); n = rng.standard_normal(len(x)); return np.diff(n, prepend=0) * env(x, k)

mix = np.zeros(int(SR * DUR) + SR)
def pon(x, s, g):
    i = int(s * SR); mix[i:i+len(x)] += x * g

beat = 60 / BPM
bajo = [45, 45, 41, 43]                       # La, La, Fa, Sol
arp = [[69,72,76,81], [69,76,72,79], [65,69,72,77], [67,71,74,79]]
for b in range(int(DUR / beat)):
    s, c = b * beat, (b // 4) % 4
    pon(kick(), s, .9)
    if b % 2: pon(ruido(.12, 32), s, .22)
    pon(ruido(.04, 90), s + beat/2, .14)
    pon(pluck(bajo[c], .28, 7), s, .33); pon(pluck(bajo[c] + 12, .2, 12), s + beat/2, .2)
    for h in range(2): pon(pluck(arp[c][(b*2+h) % 4], .25, 13), s + h*beat/2, .13)
guardar('musica', mix[:int(SR * DUR)], .8)

x = t(.09); guardar('tic', np.sin(2*np.pi*1250*x) * env(x, 55), .7)
x = t(.5); a = np.zeros(int(SR*.8))
for i, n in enumerate([76, 81, 88]):
    p = pluck(n, .5, 7); k = int(SR*.07*i); a[k:k+len(p)] += p
guardar('acierto', a, .8)
x = t(.35); n = np.convolve(rng.standard_normal(len(x)), np.ones(14)/14, 'same')
guardar('barrido', n * np.sin(np.pi * x / .35) ** 2, .7)
a = np.zeros(int(SR*1.5))
for i, m in enumerate([69, 73, 76, 81, 85, 88]):
    p = pluck(m, .9, 4); k = int(SR*.08*i); a[k:k+len(p)] += p
guardar('final', a, .8)
