import { soundStore } from './preferences'

/*
 * The site's sounds, all synthesised on the spot with Web Audio (no sound files), all water-ish
 * and quiet. Every `play…` respects the visitor's sound setting; browsers keep the audio
 * suspended until the first click or key press, so nothing plays before the visitor has acted.
 */

let context: AudioContext | null = null
let noise: AudioBuffer | null = null

function audio() {
  context ??= new AudioContext()
  if (context.state === 'suspended') void context.resume()
  return context
}

/**
 * Call from a click or key press: wakes the audio so later sounds can play. Resolves once it is
 * running. (It listens for the state change itself: resume()'s own promise doesn't always settle.)
 */
export function unlockAudio(): Promise<void> {
  const ctx = audio()
  if (ctx.state === 'running') return Promise.resolve()
  return new Promise((resolve) => {
    const check = () => {
      if (ctx.state !== 'running') return
      ctx.removeEventListener('statechange', check)
      resolve()
    }
    ctx.addEventListener('statechange', check)
    void ctx.resume().then(check, () => {})
  })
}

const enabled = () => soundStore.get() && context?.state !== 'closed'

/** True once the browser has let the audio start (after a click or key press, or if it allows autoplay). */
export const audioRunning = () => context?.state === 'running'

/** A sine "ping" that falls in pitch, the building block of drips and plops. */
function ping(ctx: AudioContext, at: number, from: number, to: number, length: number, gain: number, type: OscillatorType = 'sine') {
  const osc = ctx.createOscillator()
  const amp = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(from, at)
  osc.frequency.exponentialRampToValueAtTime(to, at + length * 0.6)
  amp.gain.setValueAtTime(0.0001, at)
  amp.gain.exponentialRampToValueAtTime(gain, at + 0.006)
  amp.gain.exponentialRampToValueAtTime(0.0001, at + length)
  osc.connect(amp).connect(ctx.destination)
  osc.start(at)
  osc.stop(at + length + 0.02)
}

/**
 * A real drop sounds the way it does because of the little air bubble it traps: a sine whose
 * pitch rises quickly as the bubble shrinks, dying away in a tenth of a second.
 */
function bubble(ctx: AudioContext, at: number, freq: number, length: number, gain: number) {
  const osc = ctx.createOscillator()
  const amp = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(freq, at)
  osc.frequency.exponentialRampToValueAtTime(freq * 2.4, at + length * 0.55)
  amp.gain.setValueAtTime(0.0001, at)
  amp.gain.exponentialRampToValueAtTime(gain, at + 0.004)
  amp.gain.exponentialRampToValueAtTime(0.0001, at + length)
  osc.connect(amp).connect(ctx.destination)
  osc.start(at)
  osc.stop(at + length + 0.02)
}

/** The tiny bright "tick" of the drop meeting the water: a few milliseconds of high noise. */
function splash(ctx: AudioContext, at: number, gain: number) {
  const src = ctx.createBufferSource()
  src.buffer = whiteNoise(ctx)
  const high = ctx.createBiquadFilter()
  high.type = 'highpass'
  high.frequency.value = 3200
  const amp = ctx.createGain()
  amp.gain.setValueAtTime(gain, at)
  amp.gain.exponentialRampToValueAtTime(0.0001, at + 0.018)
  src.connect(high).connect(amp).connect(ctx.destination)
  src.start(at, Math.random() * 0.5)
  src.stop(at + 0.03)
}

function whiteNoise(ctx: AudioContext) {
  if (noise) return noise
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  return noise
}

/**
 * A water drop: the splash tick, the rising "plip" of its bubble, and sometimes a smaller second
 * drop just after, as from a tap. `pitch` 0–1 runs from a deep drop to a small bright one.
 */
export function playDrip({ volume = 0.04, pitch = Math.random(), force = false, echo = true } = {}) {
  if (!force && !enabled()) return
  const ctx = audio()
  const now = ctx.currentTime
  const f = 520 + pitch * 620 + (Math.random() - 0.5) * 60
  splash(ctx, now, volume * 0.35)
  bubble(ctx, now + 0.003, f, 0.09 + (1 - pitch) * 0.05, volume)
  if (echo && Math.random() < 0.45) bubble(ctx, now + 0.07 + Math.random() * 0.06, f * 1.35, 0.06, volume * 0.22)
}

/** A bigger, rounder drop, for clicks. */
export function playPlop() {
  if (!enabled()) return
  const ctx = audio()
  const now = ctx.currentTime
  splash(ctx, now, 0.02)
  bubble(ctx, now + 0.004, 300, 0.16, 0.07)
}

/**
 * The loader's flood: water rushing in (noise opening up through a low-pass filter and swelling),
 * with a few bubbles rising through it.
 */
export function playFlood(volume = 0.09) {
  if (!enabled()) return
  const ctx = audio()
  const now = ctx.currentTime
  const src = ctx.createBufferSource()
  src.buffer = whiteNoise(ctx)
  src.loop = true
  const low = ctx.createBiquadFilter()
  low.type = 'lowpass'
  low.Q.value = 0.8
  low.frequency.setValueAtTime(220, now)
  low.frequency.exponentialRampToValueAtTime(1600, now + 0.55)
  low.frequency.exponentialRampToValueAtTime(400, now + 1.3)
  const amp = ctx.createGain()
  amp.gain.setValueAtTime(0.0001, now)
  amp.gain.exponentialRampToValueAtTime(volume, now + 0.45)
  amp.gain.exponentialRampToValueAtTime(0.0001, now + 1.4)
  src.connect(low).connect(amp).connect(ctx.destination)
  src.start(now)
  src.stop(now + 1.45)
  for (let i = 0; i < 6; i++) bubble(ctx, now + 0.15 + Math.random() * 0.8, 380 + Math.random() * 700, 0.08, 0.025)
}

/** Two soft bell partials: rising for light, falling for dark. */
export function playChime(direction: 'up' | 'down') {
  if (!enabled()) return
  const ctx = audio()
  const now = ctx.currentTime
  const notes = direction === 'up' ? [659.3, 987.8] : [987.8, 587.3]
  notes.forEach((n, i) => {
    ping(ctx, now + i * 0.09, n, n * 0.999, 0.7, 0.035)
    ping(ctx, now + i * 0.09, n * 2, n * 1.998, 0.35, 0.008)
  })
}

/** Water rushing past: filtered noise sweeping up (opening) or down (closing). */
export function playWhoosh(direction: 'in' | 'out' = 'in', volume = 0.07) {
  if (!enabled()) return
  const ctx = audio()
  const now = ctx.currentTime
  const src = ctx.createBufferSource()
  src.buffer = whiteNoise(ctx)
  const band = ctx.createBiquadFilter()
  band.type = 'bandpass'
  band.Q.value = 1.4
  const [from, to] = direction === 'in' ? [350, 2600] : [2600, 350]
  band.frequency.setValueAtTime(from, now)
  band.frequency.exponentialRampToValueAtTime(to, now + 0.45)
  const amp = ctx.createGain()
  amp.gain.setValueAtTime(0.0001, now)
  amp.gain.exponentialRampToValueAtTime(volume, now + 0.12)
  amp.gain.exponentialRampToValueAtTime(0.0001, now + 0.55)
  src.connect(band).connect(amp).connect(ctx.destination)
  src.start(now)
  src.stop(now + 0.6)
}

/** Urgent mode: a gentle two-tone call when it opens, a single settling note when it closes. */
export function playAlert(on: boolean) {
  if (!enabled()) return
  const ctx = audio()
  const now = ctx.currentTime
  if (on) {
    ping(ctx, now, 740, 738, 0.16, 0.045, 'triangle')
    ping(ctx, now + 0.18, 587, 585, 0.22, 0.045, 'triangle')
  } else {
    ping(ctx, now, 587, 440, 0.3, 0.035, 'triangle')
  }
}

let lastTick = 0
/** A tiny tick, throttled, for dragging the before/after slider. */
export function playTick() {
  if (!enabled()) return
  const ctx = audio()
  if (ctx.currentTime - lastTick < 0.045) return
  lastTick = ctx.currentTime
  ping(ctx, ctx.currentTime, 2200, 1800, 0.025, 0.018)
}
