// Web Audio API ambient noise & tone generator for healing background atmosphere

class AmbientSynthesizer {
  private ctx: AudioContext | null = null;
  private currentMode: string | null = null;
  private isPlaying: boolean = false;
  private activeNodes: (AudioNode | number)[] = [];
  private intervalId: number | null = null;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public stop() {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.activeNodes.forEach((node) => {
      if (typeof node !== 'number' && 'stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
        try {
          (node as AudioScheduledSourceNode).stop();
        } catch {
          // Ignore
        }
      }
      if (typeof node !== 'number' && 'disconnect' in node) {
        try {
          node.disconnect();
        } catch {
          // Ignore
        }
      }
    });
    this.activeNodes = [];
    this.isPlaying = false;
    this.currentMode = null;
  }

  public play(mode: 'forest' | 'wave' | 'rain' | 'harmony') {
    this.initCtx();
    if (!this.ctx) return;

    if (this.isPlaying && this.currentMode === mode) {
      this.stop();
      return;
    }

    this.stop();
    this.isPlaying = true;
    this.currentMode = mode;

    switch (mode) {
      case 'forest':
        this.startForestBirds();
        break;
      case 'wave':
        this.startOceanWaves();
        break;
      case 'rain':
        this.startSoftRain();
        break;
      case 'harmony':
        this.startSunlightHarmony();
        break;
    }
  }

  public getStatus() {
    return {
      isPlaying: this.isPlaying,
      currentMode: this.currentMode,
    };
  }

  // Pink/White noise generator buffer
  private createNoiseBuffer(duration = 2): AudioBuffer | null {
    if (!this.ctx) return null;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  // 1. Forest Birds & Chords
  private startForestBirds() {
    if (!this.ctx) return;

    // Warm ambient base drone (A Major 7 chord soft pad)
    const freqs = [220, 277.18, 329.63, 440];
    freqs.forEach((freq) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.015, this.ctx.currentTime);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();

      this.activeNodes.push(osc, gain);
    });

    // Random bird chirp interval
    const playChirp = () => {
      if (!this.isPlaying || !this.ctx || this.currentMode !== 'forest') return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      const startFreq = 2200 + Math.random() * 800;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(startFreq + 600, this.ctx.currentTime + 0.1);
      osc.frequency.exponentialRampToValueAtTime(startFreq - 300, this.ctx.currentTime + 0.2);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.03, this.ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.22);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.25);
    };

    this.intervalId = window.setInterval(playChirp, 1800);
  }

  // 2. Ocean Waves
  private startOceanWaves() {
    if (!this.ctx) return;
    const noiseBuffer = this.createNoiseBuffer(5);
    if (!noiseBuffer) return;

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.02, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();

    this.activeNodes.push(noise, filter, gain);

    // Wave swell LFO
    const lfo = this.ctx.createOscillator();
    lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // ~8 sec wave swell
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(250, this.ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    this.activeNodes.push(lfo, lfoGain);
  }

  // 3. Soft Rain
  private startSoftRain() {
    if (!this.ctx) return;
    const noiseBuffer = this.createNoiseBuffer(4);
    if (!noiseBuffer) return;

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1000, this.ctx.currentTime);
    filter.Q.setValueAtTime(0.6, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.025, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();

    this.activeNodes.push(noise, filter, gain);
  }

  // 4. Sunlight Harmony (Soothing Warm Chords)
  private startSunlightHarmony() {
    if (!this.ctx) return;
    // C Major 9 gentle warm pads (130.81Hz C3, 164.81Hz E3, 196.00Hz G3, 246.94Hz B3, 293.66Hz D4)
    const chord = [130.81, 164.81, 196.0, 246.94, 293.66];
    chord.forEach((freq, index) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = index % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.012 / (index + 1), this.ctx.currentTime);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();

      this.activeNodes.push(osc, gain);
    });
  }
}

export const ambientAudio = new AmbientSynthesizer();
