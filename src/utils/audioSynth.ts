// Realistic procedural Web Audio API synthesis of a 6.5L V12 atmospheric hypercar engine

class V12SoundEngine {
  private ctx: AudioContext | null = null;
  private isRunning: boolean = false;
  private isMuted: boolean = false;
  private currentRpm: number = 950; // Idle
  private targetRpm: number = 950;
  private rpmInterval: number | null = null;

  // Audio Nodes
  private masterGain: GainNode | null = null;
  private idleOsc1: OscillatorNode | null = null;
  private idleOsc2: OscillatorNode | null = null;
  private roarOsc1: OscillatorNode | null = null;
  private roarOsc2: OscillatorNode | null = null;
  private roarGain: GainNode | null = null;
  private exhaustFilter: BiquadFilterNode | null = null;
  private distortionNode: WaveShaperNode | null = null;

  constructor() {
    // Lazy init on first user interaction
  }

  private initContext() {
    if (this.ctx) return;
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();

      // Master Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.18, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Waveshaper distortion for raw V12 mechanical raspy bite
      this.distortionNode = this.ctx.createWaveShaper();
      this.distortionNode.curve = this.makeDistortionCurve(18);
      this.distortionNode.oversample = '4x';

      // Exhaust Lowpass / Bandpass filter
      this.exhaustFilter = this.ctx.createBiquadFilter();
      this.exhaustFilter.type = 'lowpass';
      this.exhaustFilter.frequency.setValueAtTime(380, this.ctx.currentTime);
      this.exhaustFilter.Q.setValueAtTime(2.2, this.ctx.currentTime);

      this.distortionNode.connect(this.exhaustFilter);
      this.exhaustFilter.connect(this.masterGain);

      // Low Idle rumble oscillators (V12 cylinders firing frequency ~45-90Hz)
      this.idleOsc1 = this.ctx.createOscillator();
      this.idleOsc1.type = 'sawtooth';
      this.idleOsc1.frequency.setValueAtTime(48, this.ctx.currentTime);

      this.idleOsc2 = this.ctx.createOscillator();
      this.idleOsc2.type = 'triangle';
      this.idleOsc2.frequency.setValueAtTime(96, this.ctx.currentTime);

      const idleGain = this.ctx.createGain();
      idleGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
      this.idleOsc1.connect(idleGain);
      this.idleOsc2.connect(idleGain);
      idleGain.connect(this.distortionNode);

      // High RPM Roar Oscillators (Harmonic screaming overtones)
      this.roarOsc1 = this.ctx.createOscillator();
      this.roarOsc1.type = 'sawtooth';
      this.roarOsc1.frequency.setValueAtTime(140, this.ctx.currentTime);

      this.roarOsc2 = this.ctx.createOscillator();
      this.roarOsc2.type = 'square';
      this.roarOsc2.frequency.setValueAtTime(280, this.ctx.currentTime);

      this.roarGain = this.ctx.createGain();
      this.roarGain.gain.setValueAtTime(0.05, this.ctx.currentTime);

      this.roarOsc1.connect(this.roarGain);
      this.roarOsc2.connect(this.roarGain);
      this.roarGain.connect(this.distortionNode);

      // Start oscillators
      this.idleOsc1.start();
      this.idleOsc2.start();
      this.roarOsc1.start();
      this.roarOsc2.start();

      this.startRpmLoop();
    } catch {
      // AudioContext not supported or blocked
    }
  }

  private makeDistortionCurve(amount: number) {
    const k = typeof amount === 'number' ? amount : 50;
    const n_samples = 44100;
    const curve = new Float32Array(n_samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  private startRpmLoop() {
    if (this.rpmInterval) clearInterval(this.rpmInterval);
    this.rpmInterval = window.setInterval(() => {
      if (!this.ctx || !this.isRunning) return;

      // Smooth RPM interpolation toward target
      const delta = (this.targetRpm - this.currentRpm) * 0.12;
      this.currentRpm += delta;

      const now = this.ctx.currentTime;
      const baseFreq = (this.currentRpm / 60) * 6; // 12 cylinders / 2 strokes = 6 pulses per rev

      if (this.idleOsc1) this.idleOsc1.frequency.setTargetAtTime(baseFreq * 0.7, now, 0.05);
      if (this.idleOsc2) this.idleOsc2.frequency.setTargetAtTime(baseFreq * 1.4, now, 0.05);
      if (this.roarOsc1) this.roarOsc1.frequency.setTargetAtTime(baseFreq * 2.8, now, 0.05);
      if (this.roarOsc2) this.roarOsc2.frequency.setTargetAtTime(baseFreq * 4.2, now, 0.05);

      if (this.exhaustFilter) {
        // High rpm opens up exhaust acoustics up to 6500Hz
        const cutoff = 380 + (this.currentRpm / 9200) * 4500;
        this.exhaustFilter.frequency.setTargetAtTime(cutoff, now, 0.05);
      }

      if (this.roarGain) {
        const roarLevel = Math.max(0.04, Math.pow(this.currentRpm / 9200, 1.8) * 0.45);
        this.roarGain.gain.setTargetAtTime(roarLevel, now, 0.05);
      }
    }, 30);
  }

  public startEngine() {
    this.initContext();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.isRunning = true;
    this.targetRpm = 950; // Idle
  }

  public stopEngine() {
    this.isRunning = false;
    this.targetRpm = 0;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2);
    }
  }

  public revThrottle(rpm: number = 8800) {
    if (!this.isRunning) {
      this.startEngine();
    }
    this.targetRpm = Math.min(9200, Math.max(950, rpm));

    // Return to idle after burst
    setTimeout(() => {
      if (this.isRunning) {
        this.targetRpm = 950;
        // Trigger exhaust backfire crackle
        this.triggerExhaustPop();
      }
    }, 700);
  }

  public triggerExhaustPop() {
    if (!this.ctx || this.isMuted || !this.masterGain) return;
    try {
      // Noise burst for unburnt titanium exhaust overrun crackle
      const bufferSize = this.ctx.sampleRate * 0.08;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const popFilter = this.ctx.createBiquadFilter();
      popFilter.type = 'bandpass';
      popFilter.frequency.value = 1400;
      popFilter.Q.value = 4;

      const popGain = this.ctx.createGain();
      popGain.gain.value = 0.22;

      whiteNoise.connect(popFilter);
      popFilter.connect(popGain);
      popGain.connect(this.masterGain);

      whiteNoise.start();
    } catch {
      // ignore
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.18, this.ctx.currentTime, 0.05);
    }
    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public getIsRunning(): boolean {
    return this.isRunning;
  }

  public getCurrentRpm(): number {
    return Math.round(this.currentRpm);
  }
}

export const soundEngine = new V12SoundEngine();
