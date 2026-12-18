// Every sound is made here from oscillators and noise: the volcano's rumble,
// lava bubbling near by, a drone that tightens as the shell heats, the hiss of
// a cold vent, a slow pad, and each effect. Everything connects to the kit's
// output, so volume, mute and pause just work.
import type { Kit } from '../platform/kit/types';

export type SoundName =
  | 'crystal' | 'jump' | 'land' | 'dash' | 'grapple' | 'release' | 'hurt' | 'sizzle' | 'shatter'
  | 'bite' | 'gurgle' | 'spout' | 'thud' | 'collapse' | 'vent' | 'win' | 'lose' | 'empty' | 'crack'
  | 'moth' | 'frost' | 'bottle' | 'zone' | 'glow' | 'thaw' | 'step';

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
  /** 0 to 1: how close the nearest crystal still to take is. */
  crystal: number;
  /** 1 is a whole shell. Below a third a heartbeat thuds under everything. */
  health: number;
  /** True while a run is being played (false behind the title and end screens). */
  playing: boolean;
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

  // A crystal near by sings: two high sines beating against each other.
  const shimmerGain = ctx.createGain();
  shimmerGain.gain.value = 0;
  shimmerGain.connect(dry);
  shimmerGain.connect(send);
  for (const f of [note(43), note(43) * 1.006, note(50)]) {
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.value = f > note(45) ? 0.35 : 0.5;
    o.connect(g).connect(shimmerGain);
    o.start();
  }

  // The music bed. Behind the menus and on the way down: slow bell notes taken
  // from the pad's chord. On the way up: a driving pulse, a kick and a bass
  // line, louder the closer the roof is.
  const musicGain = ctx.createGain();
  musicGain.gain.value = 0;
  musicGain.connect(dry);
  const bell = (freq: number, at: number, level: number) => {
    for (const [mult, part] of [[1, 1], [2.76, 0.35], [5.4, 0.12]]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freq * mult;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(level * part, at + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 2.6 / mult);
      o.connect(g);
      g.connect(dry);
      g.connect(send);
      o.start(at);
      o.stop(at + 2.7 / mult);
    }
  };
  const kick = (at: number, level: number) => {
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(130, at);
    o.frequency.exponentialRampToValueAtTime(42, at + 0.16);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(level, at + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 0.3);
    o.connect(g).connect(musicGain);
    o.start(at);
    o.stop(at + 0.32);
  };
  const bass = (freq: number, at: number, length: number, level: number) => {
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = freq;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(900, at);
    f.frequency.exponentialRampToValueAtTime(160, at + length);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(level, at + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    o.connect(f).connect(g).connect(musicGain);
    o.start(at);
    o.stop(at + length + 0.02);
  };
  const hat = (at: number, level: number) => {
    const n = ctx.createBufferSource();
    n.buffer = noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 7000;
    const g = ctx.createGain();
    g.gain.setValueAtTime(level, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 0.05);
    n.connect(f).connect(g).connect(musicGain);
    n.start(at, Math.random());
    n.stop(at + 0.06);
  };
  const BEAT = 60 / 148 / 2;
  let nextBeat = 0;
  let beat = 0;
  let bellIn = 2;
  let heartIn = 0;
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
      // The crystal song.
      shimmerGain.gain.setTargetAtTime(state.playing ? state.crystal * state.crystal * 0.035 : 0, now, 0.15);
      // The music.
      const escaping = state.collapse > 0;
      musicGain.gain.setTargetAtTime(escaping ? 0.5 + state.collapse * 0.5 : 0, now, escaping ? 0.3 : 1.2);
      if (!escaping) {
        bellIn -= dt;
        if (bellIn <= 0) {
          bellIn = 1.8 + Math.random() * 3.2;
          const tones = CHORDS[chord];
          const pick = tones[Math.floor(Math.random() * tones.length)] + 24 + (Math.random() < 0.3 ? 12 : 0);
          bell(note(pick), now + 0.02, 0.035 * (state.playing ? 1 : 1.4));
        }
        nextBeat = 0;
      } else {
        if (nextBeat < now - 0.2) { nextBeat = now + 0.05; beat = 0; }
        while (nextBeat < now + 0.12) {
          const step = beat % 16;
          const root = note(CHORDS[chord][0] - 24);
          if (step % 4 === 0) kick(nextBeat, 0.32);
          if (step % 2 === 1) hat(nextBeat, 0.05);
          const pattern = [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 2, 1.5];
          if (pattern[step] > 0) bass(root * pattern[step], nextBeat, BEAT * 0.9, 0.09);
          nextBeat += BEAT;
          beat += 1;
        }
      }
      // A heartbeat when the shell is close to breaking.
      if (state.playing && state.health < 0.34 && state.health > 0) {
        heartIn -= dt;
        if (heartIn <= 0) {
          heartIn = 0.6 + state.health * 1.2;
          tone(70, 45, 0.18, 'sine', 0.22, 0, 0);
          tone(64, 40, 0.16, 'sine', 0.15, 0.17, 0);
        }
      }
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
        case 'step':
          // Glazed feet on basalt: a small clink and a scuff.
          tone(1900 + Math.random() * 500, 1500, 0.05, 'triangle', 0.018, 0, 0.1);
          burst('lowpass', 1200, 300, 0.07, 0.05);
          break;
        case 'thaw': burst('bandpass', 1800, 600, 0.4, 0.08); break;
        default: break;
      }
    },
  };
}
