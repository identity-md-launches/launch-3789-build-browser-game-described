// Every sound is made here from oscillators and noise: the volcano's rumble,
// lava bubbling near by, a drone that tightens as the shell heats, the hiss of
// a cold vent, a slow pad, and each effect. Everything connects to the kit's
// output, so volume, mute and pause just work.
import type { Kit } from '../platform/kit/types';

export type SoundName =
  | 'crystal' | 'jump' | 'land' | 'dash' | 'grapple' | 'release' | 'hurt' | 'sizzle' | 'shatter'
  | 'bite' | 'gurgle' | 'spout' | 'thud' | 'collapse' | 'vent' | 'win' | 'lose' | 'empty' | 'crack'
  | 'moth' | 'frost' | 'bottle' | 'zone' | 'glow' | 'thaw';

export interface SoundState {
  /** 0 to 1: how hot the shell is. */
  heat: number;
  /** 0 to 1: how close the nearest lava is. */
  lava: number;
  /** True while standing in a vent that still has cold air. */
  venting: boolean;
  /** 0 to 1: how close the collapse is (0 when the roof is holding). */
  collapse: number;
  /** 0 to 1 of the way down the tube. */
  depth: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName): void;
}

const A = 110;
const note = (n: number): number => A * Math.pow(2, n / 12);
const CHORDS: number[][] = [[0, 3, 7, 10], [-4, 3, 8, 12], [-2, 5, 9, 12], [-5, 2, 7, 10]];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.connect(out);

  const seconds = 3.2;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2.6);
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.4;
  reverb.connect(wet).connect(out);
  const send = ctx.createGain();
  send.connect(reverb);

  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseData.length; i += 1) noiseData[i] = Math.random() * 2 - 1;
  const noiseLoop = (): AudioBufferSourceNode => {
    const node = ctx.createBufferSource();
    node.buffer = noiseBuffer;
    node.loop = true;
    node.start();
    return node;
  };

  // The volcano: deep filtered noise, louder when the roof is coming down.
  const rumbleFilter = ctx.createBiquadFilter();
  rumbleFilter.type = 'lowpass';
  rumbleFilter.frequency.value = 90;
  const rumbleGain = ctx.createGain();
  rumbleGain.gain.value = 0.25;
  noiseLoop().connect(rumbleFilter).connect(rumbleGain).connect(dry);

  // Lava hiss, by distance.
  const lavaFilter = ctx.createBiquadFilter();
  lavaFilter.type = 'bandpass';
  lavaFilter.frequency.value = 900;
  lavaFilter.Q.value = 0.6;
  const lavaGain = ctx.createGain();
  lavaGain.gain.value = 0;
  noiseLoop().connect(lavaFilter).connect(lavaGain).connect(dry);

  // Cold vent hiss.
  const ventFilter = ctx.createBiquadFilter();
  ventFilter.type = 'highpass';
  ventFilter.frequency.value = 2600;
  const ventGain = ctx.createGain();
  ventGain.gain.value = 0;
  noiseLoop().connect(ventFilter).connect(ventGain).connect(dry);
  ventGain.connect(send);

  // The heat drone: two detuned saws, brighter and louder as the shell heats.
  const droneFilter = ctx.createBiquadFilter();
  droneFilter.type = 'lowpass';
  droneFilter.frequency.value = 300;
  droneFilter.Q.value = 4;
  const droneGain = ctx.createGain();
  droneGain.gain.value = 0;
  droneFilter.connect(droneGain).connect(dry);
  const drones: OscillatorNode[] = [];
  for (const detune of [-8, 7]) {
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = 55;
    o.detune.value = detune;
    o.connect(droneFilter);
    o.start();
    drones.push(o);
  }

  // The pad: slow chords, soft, into the reverb.
  const padGain = ctx.createGain();
  padGain.gain.value = 0.05;
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 700;
  padFilter.connect(padGain);
  padGain.connect(dry);
  padGain.connect(send);
  const padVoices: OscillatorNode[] = [];
  for (let i = 0; i < 4; i += 1) {
    const o = ctx.createOscillator();
    o.type = i % 2 ? 'triangle' : 'sine';
    o.frequency.value = note(CHORDS[0][i]);
    o.connect(padFilter);
    o.start();
    padVoices.push(o);
  }

  const tone = (freq: number, to: number, length: number, type: OscillatorType, level: number, delay = 0, reverbSend = 0.4) => {
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + length);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    o.connect(g).connect(dry);
    if (reverbSend > 0) {
      const s = ctx.createGain();
      s.gain.value = reverbSend;
      g.connect(s).connect(send);
    }
    o.start(t);
    o.stop(t + length + 0.05);
  };

  const burst = (filterType: BiquadFilterType, freq: number, to: number, length: number, level: number, delay = 0) => {
    const t = ctx.currentTime + delay;
    const n = ctx.createBufferSource();
    n.buffer = noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = filterType;
    f.frequency.setValueAtTime(freq, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + length);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    n.connect(f).connect(g).connect(dry);
    n.start(t, Math.random() * 1.5);
    n.stop(t + length + 0.05);
  };

  let chord = 0;
  let chordIn = 6;
  let bubbleIn = 0.5;

  return {
    update(dt, state) {
      const now = ctx.currentTime;
      rumbleGain.gain.setTargetAtTime(0.18 + state.depth * 0.12 + state.collapse * 0.9, now, 0.2);
      rumbleFilter.frequency.setTargetAtTime(80 + state.collapse * 140, now, 0.3);
      lavaGain.gain.setTargetAtTime(state.lava * 0.07, now, 0.3);
      ventGain.gain.setTargetAtTime(state.venting ? 0.09 : 0, now, 0.08);
      const hot = Math.max(0, state.heat - 0.35) / 0.65;
      droneGain.gain.setTargetAtTime(hot * 0.06, now, 0.3);
      droneFilter.frequency.setTargetAtTime(200 + hot * 1400, now, 0.3);
      for (const d of drones) d.frequency.setTargetAtTime(55 * (1 + hot * 0.5), now, 0.5);
      chordIn -= dt;
      if (chordIn <= 0) {
        chordIn = 7;
        chord = (chord + 1) % CHORDS.length;
        for (let i = 0; i < padVoices.length; i += 1) padVoices[i].frequency.setTargetAtTime(note(CHORDS[chord][i]), now, 1.2);
      }
      padGain.gain.setTargetAtTime(0.04 + state.collapse * 0.03, now, 0.5);
      // Lava bubbles: little low plops when lava is close.
      bubbleIn -= dt;
      if (bubbleIn <= 0) {
        bubbleIn = 0.15 + Math.random() * 0.6;
        if (state.lava > 0.15) tone(70 + Math.random() * 90, 180 + Math.random() * 160, 0.12, 'sine', 0.05 * state.lava, 0, 0.2);
      }
    },
    play(name) {
      switch (name) {
        case 'crystal':
          [0, 4, 7, 12].forEach((n, i) => tone(note(n + 24), note(n + 24) * 1.002, 0.9, 'sine', 0.13, i * 0.06, 0.8));
          tone(note(36), note(36), 1.4, 'triangle', 0.04, 0.25, 1);
          break;
        case 'jump': tone(260, 520, 0.14, 'square', 0.04, 0, 0.1); break;
        case 'land': burst('lowpass', 500, 120, 0.12, 0.12); break;
        case 'dash': burst('bandpass', 600, 2400, 0.22, 0.14); tone(180, 90, 0.2, 'sawtooth', 0.04); break;
        case 'grapple': tone(1200, 300, 0.25, 'sawtooth', 0.05, 0, 0.2); burst('highpass', 3000, 1500, 0.2, 0.08); break;
        case 'release': tone(500, 900, 0.1, 'triangle', 0.06, 0, 0.2); break;
        case 'hurt': tone(1800, 1400, 0.08, 'square', 0.05, 0, 0.1); burst('highpass', 4000, 2000, 0.15, 0.15); tone(140, 60, 0.3, 'sine', 0.2); break;
        case 'crack': tone(2600, 2000, 0.05, 'square', 0.035, 0, 0.3); burst('highpass', 6000, 5000, 0.06, 0.08); break;
        case 'sizzle': burst('highpass', 3000, 1200, 0.9, 0.22); tone(90, 40, 0.6, 'sine', 0.25); break;
        case 'shatter':
          for (let i = 0; i < 6; i += 1) tone(1400 + Math.random() * 2400, 900, 0.18, 'triangle', 0.04, i * 0.025, 0.4);
          burst('bandpass', 1500, 400, 0.3, 0.14);
          break;
        case 'bite': tone(220, 80, 0.18, 'sawtooth', 0.08, 0, 0.1); break;
        case 'gurgle': for (let i = 0; i < 4; i += 1) tone(60 + Math.random() * 40, 160, 0.15, 'sine', 0.06, i * 0.12, 0.2); break;
        case 'spout': burst('lowpass', 1400, 200, 1.2, 0.2); tone(70, 40, 1, 'sine', 0.2); break;
        case 'thud': burst('lowpass', 300, 60, 0.4, 0.3); tone(70, 35, 0.4, 'sine', 0.25); break;
        case 'collapse':
          burst('lowpass', 600, 40, 3, 0.45);
          tone(55, 30, 3, 'sawtooth', 0.12, 0, 0.6);
          [0, 3, 6].forEach((n, i) => tone(note(n - 12), note(n - 12), 1.2, 'square', 0.03, 0.5 + i * 0.25, 0.6));
          break;
        case 'vent': burst('highpass', 5000, 3000, 0.5, 0.12); tone(note(19), note(24), 0.5, 'sine', 0.04, 0, 0.8); break;
        case 'empty': tone(200, 150, 0.12, 'square', 0.03, 0, 0); break;
        case 'win': [0, 4, 7, 11, 14, 19].forEach((n, i) => tone(note(n + 12), note(n + 12), 1.6, 'sine', 0.1, i * 0.12, 0.9)); break;
        case 'lose': [7, 3, 0, -5].forEach((n, i) => tone(note(n), note(n) * 0.97, 1.2, 'triangle', 0.12, i * 0.22, 0.8)); burst('highpass', 5000, 1500, 0.6, 0.2); break;
        case 'moth': tone(900, 2400, 0.12, 'sawtooth', 0.04, 0, 0.2); burst('bandpass', 2200, 700, 0.35, 0.16); tone(120, 60, 0.25, 'sine', 0.12); break;
        case 'frost':
          burst('highpass', 7000, 1800, 0.9, 0.22);
          [12, 19, 24, 31].forEach((n, i) => tone(note(n + 12), note(n + 12) * 0.98, 0.7, 'sine', 0.07, i * 0.04, 0.9));
          tone(220, 70, 0.5, 'triangle', 0.1);
          break;
        case 'bottle': [7, 12, 19].forEach((n, i) => tone(note(n + 12), note(n + 12), 0.35, 'sine', 0.06, i * 0.07, 0.7)); break;
        case 'zone': [0, 7].forEach((n, i) => tone(note(n - 12), note(n - 12), 2.4, 'triangle', 0.06, i * 0.5, 1)); break;
        case 'glow': tone(110, 220, 0.6, 'sawtooth', 0.05, 0, 0.5); tone(note(24), note(24) * 1.01, 0.5, 'sine', 0.05, 0.1, 0.6); break;
        case 'thaw': burst('bandpass', 1800, 600, 0.4, 0.08); break;
        default: break;
      }
    },
  };
}
