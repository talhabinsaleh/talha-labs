"""Original background music for the explainer videos, synthesised from scratch with numpy.

Nothing is sampled or copied, so the music is free of any third-party copyright.
usage: python3 music.py <out.wav> <seconds> <key_semitones> [whoosh times in seconds, comma separated]
"""
import sys
import wave

import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt

SR = 44100
BPM = 100
BEAT = 60 / BPM
BAR = BEAT * 4


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def env(n, a, r):
    """attack / release envelope, in seconds, over n samples"""
    e = np.ones(n)
    na, nr = min(int(a * SR), n // 2), min(int(r * SR), n // 2)
    if na:
        e[:na] = np.linspace(0, 1, na)
    if nr:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def pad_note(f, dur):
    t = np.arange(int(dur * SR)) / SR
    s = np.zeros_like(t)
    for det in (-0.12, 0.0, 0.12):  # slight detune = warm chorus
        ff = f * 2 ** (det / 12)
        s += np.sin(2 * np.pi * ff * t) + 0.35 * np.sin(2 * np.pi * 2 * ff * t) + 0.12 * np.sin(2 * np.pi * 3 * ff * t)
    return s / 3 * env(len(t), 0.6, 0.9)


def bass_note(f, dur):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t)
    return s * env(len(t), 0.01, 0.25) * np.exp(-t * 1.5)


def pluck(f, dur, bright=0.5):
    """Karplus-Strong plucked string"""
    n = int(dur * SR)
    period = int(SR / f)
    buf = np.random.uniform(-1, 1, period)
    out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % period]
        buf[i % period] = 0.5 * (buf[i % period] + buf[(i + 1) % period]) * (0.994 + 0.004 * bright)
    return out * env(n, 0.002, 0.05)


def kick(dur=0.35):
    t = np.arange(int(dur * SR)) / SR
    f = 110 * np.exp(-t * 18) + 42
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def hat(dur=0.06):
    n = int(dur * SR)
    noise = sosfilt(butter(4, 7000, "hp", fs=SR, output="sos"), np.random.uniform(-1, 1, n))
    return noise * np.exp(-np.arange(n) / SR * 60)


def whoosh(dur=0.9):
    n = int(dur * SR)
    noise = np.random.uniform(-1, 1, n)
    out = np.zeros(n)
    # sweep a band-pass upward in chunks
    chunk = 1024
    for i in range(0, n, chunk):
        c = min(4000, 300 + 3700 * (i / n) ** 1.5)
        sos = butter(2, [c * 0.6, c * 1.4], "bp", fs=SR, output="sos")
        out[i : i + chunk] = sosfilt(sos, noise[i : i + chunk])
    shape = np.sin(np.linspace(0, np.pi, n)) ** 2
    return out * shape


def add(track, sig, at, gain=1.0):
    i = int(at * SR)
    if i >= len(track):
        return
    j = min(len(track), i + len(sig))
    track[i:j] += sig[: j - i] * gain


def reverb(x, secs=1.8, mix=0.25):
    n = int(secs * SR)
    ir = np.random.uniform(-1, 1, n) * np.exp(-np.arange(n) / SR * 3.2)
    ir = sosfilt(butter(2, 5000, "lp", fs=SR, output="sos"), ir)
    wet = fftconvolve(x, ir)[: len(x)]
    wet /= np.max(np.abs(wet)) + 1e-9
    return x * (1 - mix) + wet * mix * np.max(np.abs(x))


def compose(seconds, key, whooshes):
    np.random.seed(7 + key)
    n = int(seconds * SR)
    L, R = np.zeros(n), np.zeros(n)
    root = 57 + key  # A3 + key
    # vi - IV - I - V  (uplifting pop progression), as intervals from the minor root
    prog = [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]]
    bass_roots = [0, -4, 3, -2]

    bars = int(np.ceil(seconds / BAR))
    for b in range(bars):
        t0 = b * BAR
        ch = prog[b % 4]
        # pad
        for iv in ch:
            p = pad_note(midi(root + iv), BAR + 0.8) * 0.09
            add(L, p, t0)
            add(R, p, t0)
        # bass from bar 2
        if b >= 1:
            for beat in range(4):
                bn = bass_note(midi(root - 12 + bass_roots[b % 4]), BEAT * 0.9)
                add(L, bn, t0 + beat * BEAT, 0.13)
                add(R, bn, t0 + beat * BEAT, 0.13)
        # arpeggio, 8th notes, from bar 1
        if b >= 1:
            pattern = [0, 1, 2, 1, 2, 0, 1, 2]
            for k in range(8):
                note = root + 12 + ch[pattern[k]]
                pl = pluck(midi(note), BEAT * 1.2, bright=0.4)
                pan = 0.35 if k % 2 else -0.35
                add(L, pl, t0 + k * BEAT / 2, 0.16 * (1 - pan))
                add(R, pl, t0 + k * BEAT / 2, 0.16 * (1 + pan))
        # drums from bar 2
        if b >= 2:
            for beat in range(4):
                add(L, kick(), t0 + beat * BEAT, 0.42)
                add(R, kick(), t0 + beat * BEAT, 0.42)
                add(L, hat(), t0 + beat * BEAT + BEAT / 2, 0.05)
                add(R, hat(), t0 + beat * BEAT + BEAT / 2, 0.07)

    for w in whooshes:
        s = whoosh()
        add(L, s, w - 0.7, 0.12)
        add(R, s, w - 0.7, 0.12)

    L, R = reverb(L), reverb(R)
    # fades
    fi, fo = int(0.8 * SR), int(2.2 * SR)
    for ch in (L, R):
        ch[:fi] *= np.linspace(0, 1, fi)
        ch[-fo:] *= np.linspace(1, 0, fo) ** 1.5
    st = np.stack([L, R], axis=1)
    st = np.tanh(st * 1.2) # gentle glue
    st /= np.max(np.abs(st)) + 1e-9
    return (st * 0.7 * 32767).astype(np.int16)


if __name__ == "__main__":
    out, secs, key = sys.argv[1], float(sys.argv[2]), int(sys.argv[3])
    wh = [float(x) for x in sys.argv[4].split(",")] if len(sys.argv) > 4 and sys.argv[4] else []
    data = compose(secs, key, wh)
    with wave.open(out, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    print("wrote", out)
