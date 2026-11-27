/**
 * Generador DSP de Audio de Estudio para SoloMyCRM (48 kHz Estéreo · CERO VOZ EN OFF).
 * Crea pistas limpias listas para probar y renderizar de inmediato en /public/audio/:
 *   - bg-beat.wav  (32.0s @ 120 BPM pista minimalista tech/upbeat instrumental)
 *   - whoosh.wav   (barrido de aire suave para transiciones de cámara)
 *   - click.wav    (clic táctil mecánico limpio)
 *   - pop.wav      (pop orgánico de tarjeta/modal)
 *   - chime.wav    (acorde corto brillante de logro / venta ganada)
 *   - snap.wav     (snap rítmico nítido para cambios de tema en Escena 5)
 *
 * Puedes reemplazar cualquiera de estos archivos en /public/audio con tus propios MP3/WAV
 * libres de derechos y ajustar sus nombres en `src/timeline.config.ts`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const audioDir = path.resolve(__dirname, "../public/audio");
fs.mkdirSync(audioDir, { recursive: true });

const SAMPLE_RATE = 48000;

let seed = 0x2468ace1;
function randSigned() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 4294967296) * 2 - 1;
}

function mtof(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function writeStereoWav(filePath, left, right) {
  const numSamples = left.length;
  const dataSize = numSamples * 4; // 16-bit stereo = 4 bytes/sample
  const buf = Buffer.alloc(44 + dataSize);

  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(2, 22); // Stereo
  buf.writeUInt32LE(SAMPLE_RATE, 24);
  buf.writeUInt32LE(SAMPLE_RATE * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-0.98, Math.min(0.98, Math.tanh(left[i])));
    const r = Math.max(-0.98, Math.min(0.98, Math.tanh(right[i])));
    buf.writeInt16LE(Math.round(l * 32767), offset);
    buf.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(filePath, buf);
}

/* 1. CLICK MECÁNICO SUAVE */
function buildClick() {
  const n = Math.floor(0.08 * SAMPLE_RATE);
  const L = new Float64Array(n);
  const R = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const transient = Math.sin(2 * Math.PI * 1850 * t) * Math.exp(-t * 260);
    const body = Math.sin(2 * Math.PI * 420 * t) * Math.exp(-t * 120);
    const noise = randSigned() * 0.25 * Math.exp(-t * 380);
    const s = (transient * 0.55 + body * 0.45 + noise) * 0.8;
    L[i] = s;
    R[i] = s;
  }
  writeStereoWav(path.join(audioDir, "click.wav"), L, R);
}

/* 2. POP DE UI (DRAG / MODAL) */
function buildPop() {
  const n = Math.floor(0.14 * SAMPLE_RATE);
  const L = new Float64Array(n);
  const R = new Float64Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const freq = 260 + 480 * Math.min(1, t / 0.035);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 38);
    const s = Math.sin(phase) * env * 0.72;
    L[i] = s;
    R[i] = s * 0.96;
  }
  writeStereoWav(path.join(audioDir, "pop.wav"), L, R);
}

/* 3. WHOOSH LIMPIO DE CÁMARA */
function buildWhoosh() {
  const dur = 0.42;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float64Array(n);
  const R = new Float64Array(n);
  let lpL = 0;
  let lpR = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm) ** 1.7;
    const alpha = 0.04 + 0.22 * Math.sin(Math.PI * norm);
    lpL += alpha * (randSigned() - lpL);
    lpR += alpha * (randSigned() - lpR);
    const sub = Math.sin(2 * Math.PI * (95 + 90 * norm) * t) * 0.18;
    L[i] = (lpL * 0.65 + sub) * env * 0.75;
    R[i] = (lpR * 0.65 + sub) * env * 0.75;
  }
  writeStereoWav(path.join(audioDir, "whoosh.wav"), L, R);
}

/* 4. CHIME CORTO DE LOGRO (VENTA GANADA / CITA AGENDADA) */
function buildChime() {
  const dur = 0.75;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float64Array(n);
  const R = new Float64Array(n);
  const notes = [
    { start: 0.0, freq: mtof(76), amp: 0.36 },   // E5
    { start: 0.075, freq: mtof(83), amp: 0.42 }, // B5
    { start: 0.15, freq: mtof(88), amp: 0.38 },  // E6
  ];
  for (const note of notes) {
    const sIdx = Math.floor(note.start * SAMPLE_RATE);
    for (let i = sIdx; i < n; i++) {
      const t = (i - sIdx) / SAMPLE_RATE;
      const env = Math.min(1, t / 0.006) * Math.exp(-t * 5.8);
      const tone =
        Math.sin(2 * Math.PI * note.freq * t) +
        0.25 * Math.sin(2 * Math.PI * note.freq * 2 * t) * Math.exp(-t * 10);
      L[i] += tone * env * note.amp;
      R[i] += Math.sin(2 * Math.PI * (note.freq * 1.0015) * t) * env * note.amp;
    }
  }
  writeStereoWav(path.join(audioDir, "chime.wav"), L, R);
}

/* 5. SNAP RÍTMICO PARA LOS 4 CAMBIOS DE TEMA */
function buildSnap() {
  const n = Math.floor(0.16 * SAMPLE_RATE);
  const L = new Float64Array(n);
  const R = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const crack = randSigned() * Math.exp(-t * 180) * 0.65;
    const res =
      (Math.sin(2 * Math.PI * 1120 * t) + 0.5 * Math.sin(2 * Math.PI * 2280 * t)) *
      Math.exp(-t * 68) *
      0.42;
    L[i] = crack + res;
    R[i] = crack * 0.92 + res * 1.05;
  }
  writeStereoWav(path.join(audioDir, "snap.wav"), L, R);
}

/* 6. PISTA MUSICAL TECH/UPBEAT MINIMALISTA (32.0s @ 120 BPM · CERO VOZ) */
function buildBgBeat() {
  const dur = 32.0;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float64Array(n);
  const R = new Float64Array(n);

  const bpm = 120;
  const beatSec = 60 / bpm; // 0.5s por negra, 0.25s por corchea
  const totalBeats = Math.floor(dur / beatSec); // 64 beats

  function mix(idx, l, r = l) {
    if (idx >= 0 && idx < n) {
      L[idx] += l;
      R[idx] += r;
    }
  }

  function addKick(startSec, amp = 0.34) {
    const s = Math.floor(startSec * SAMPLE_RATE);
    const len = Math.floor(0.24 * SAMPLE_RATE);
    let phase = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const pitch = 48 + 95 * Math.exp(-t * 36);
      phase += (2 * Math.PI * pitch) / SAMPLE_RATE;
      const env = Math.min(1, t / 0.0025) * Math.exp(-t * 14);
      const v = Math.sin(phase) * env * amp;
      mix(s + i, v, v);
    }
  }

  function addHat(startSec, amp = 0.05, pan = 0.15) {
    const s = Math.floor(startSec * SAMPLE_RATE);
    const len = Math.floor(0.055 * SAMPLE_RATE);
    let prev = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const noise = randSigned();
      const hp = noise - prev;
      prev = noise;
      const v = hp * Math.exp(-t * 85) * amp;
      mix(s + i, v * (1 - pan * 0.3), v * (1 + pan * 0.3));
    }
  }

  function addPluck(startSec, duration, midi, amp = 0.11, pan = 0) {
    const s = Math.floor(startSec * SAMPLE_RATE);
    const len = Math.floor(duration * SAMPLE_RATE);
    const freq = mtof(midi);
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 3.2);
      const tone =
        Math.sin(2 * Math.PI * freq * t) +
        0.28 * Math.sin(2 * Math.PI * freq * 2 * t) * Math.exp(-t * 6);
      mix(s + i, tone * env * amp * (1 - pan * 0.25), tone * env * amp * (1 + pan * 0.25));
    }
  }

  function addBass(startSec, duration, midi, amp = 0.22) {
    const s = Math.floor(startSec * SAMPLE_RATE);
    const len = Math.floor(duration * SAMPLE_RATE);
    const freq = mtof(midi);
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const env = Math.min(1, t / 0.014) * Math.exp(-t * 2.1);
      const v = (Math.sin(2 * Math.PI * freq * t) + 0.18 * Math.sin(4 * Math.PI * freq * t)) * env * amp;
      mix(s + i, v, v);
    }
  }

  // Progresión moderna estilo Linear/Stripe: C#m9 -> Aadd9 -> E -> Bsus4
  const chordRoots = [49, 45, 40, 47];
  const chordVoicings = [
    [61, 64, 68, 71],
    [57, 61, 64, 71],
    [59, 64, 68, 71],
    [59, 63, 66, 71],
  ];

  for (let b = 0; b < totalBeats; b++) {
    const t = b * beatSec;
    const bar = Math.floor(b / 4);
    const stepInBar = b % 4;
    const progIdx = bar % 4;

    // Cierre limpio en los últimos 2 segundos (beat 60+)
    if (b >= 60) {
      if (b === 60) {
        addKick(t, 0.36);
        addBass(t, 1.8, 40, 0.24);
        for (const note of [52, 59, 64, 68, 71]) {
          addPluck(t, 1.9, note, 0.1, 0);
        }
      }
      continue;
    }

    // Pulso de Kick four-on-the-floor suave
    addKick(t, stepInBar === 0 ? 0.34 : 0.27);

    // Hi-hats ágiles en corcheas y semicorcheas sutiles
    addHat(t + beatSec * 0.5, 0.055, (b % 2 === 0 ? 1 : -1) * 0.2);
    if (stepInBar % 2 === 1) {
      addHat(t + beatSec * 0.75, 0.032, -0.15);
    }

    // Bajo en tiempo 1 y síncopa en 2.5
    if (stepInBar === 0) {
      addBass(t, 0.9, chordRoots[progIdx] - 12, 0.22);
      const chord = chordVoicings[progIdx];
      chord.forEach((m, idx) => {
        addPluck(t + idx * 0.015, 0.85, m, 0.085, (idx - 1.5) * 0.2);
      });
    }
    if (stepInBar === 2) {
      addBass(t + beatSec * 0.5, 0.55, chordRoots[progIdx] - 12, 0.16);
      const arpNote = chordVoicings[progIdx][(bar + 1) % 4] + 12;
      addPluck(t + beatSec * 0.5, 0.45, arpNote, 0.07, 0.25);
    }
  }

  writeStereoWav(path.join(audioDir, "bg-beat.wav"), L, R);
}

buildClick();
buildPop();
buildWhoosh();
buildChime();
buildSnap();
buildBgBeat();

console.log("Audio de estudio generado en public/audio/ (6 archivos WAV 48kHz, cero voz).");
