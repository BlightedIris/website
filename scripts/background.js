const canvas = document.getElementById("background")
const ctx = canvas.getContext("2d")

function resize() {
  const dpr = window.devicePixelRatio || 1
  canvas.width = Math.round(canvas.clientWidth * dpr)
  canvas.height = Math.round(canvas.clientHeight * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}
resize()
new ResizeObserver(resize).observe(canvas)

// --- Waveform settings ---------------------------------------------------
const CARRIER_CYCLES = 18     // carrier cycles across the screen
const CARRIER_SPEED = 0.6     // how fast the carrier scrolls (cycles per second)
const MOD_CYCLES_MIN = 0.8    // modulator cycles across the screen; drifts between min and max
const MOD_CYCLES_MAX = 2.2
const MOD_DRIFT_SPEED = 0.05  // how fast the modulator's frequency drifts
const MOD_SPEED = 0.15        // how fast the modulator scrolls
const MOD_STEPS = 4           // when fully digital, the modulator snaps to this many levels on each side of zero
const COLOR = "204, 153, 102"  // RGB of the site's gold, hsl(30, 50%, 60%) in styles.css (used by the navbar)
const OPACITY = 0.6           // overall line opacity
const AMPLITUDE = 100         // peak height in px
const FADE = 0.12             // fraction of the width faded in on each side
const POINTS = 1200
const MORPH_PERIOD = 20       // seconds for a full analog -> digital -> analog cycle
const MORPH_HOLD = 0.6        // 0 = constantly morphing, closer to 1 = longer pauses at each end
const SHARPNESS_MAX = 60      // how hard the edges get at the fully digital end
// -------------------------------------------------------------------------

const TAU = Math.PI * 2

// Bends a value in [-1, 1] towards ±1. sharpness ≈ 0 leaves it unchanged; large values make it a hard switch.
function saturate(v, sharpness) {
  return Math.tanh(sharpness * v) / Math.tanh(sharpness)
}

// Carrier: a sine that gets progressively squarer as sharpness rises.
function carrier(phase, sharpness) {
  return saturate(Math.sin(TAU * phase), sharpness)
}

// Modulator: a sine that gets progressively more stepped as sharpness rises.
// Each step's ramp is pushed through the same saturation, so the ramps flatten into stairs.
function modulator(phase, sharpness) {
  const v = Math.sin(TAU * phase) * MOD_STEPS
  const level = Math.floor(v)
  const ramp = v - level                         // 0 → 1 between two levels
  const shaped = 0.5 + 0.5 * saturate(2 * ramp - 1, sharpness)   // ≈ ramp when soft, a jump at 0.5 when sharp
  return (level + shaped) / MOD_STEPS
}

// How digital the wave is right now: 0 = analog, 1 = digital. Lingers at each end, then eases across.
function morph_amount(t) {
  const s = -Math.cos(TAU * t / MORPH_PERIOD) / (1 - MORPH_HOLD)   // -cos so the page opens analog
  const x = Math.min(1, Math.max(0, 0.5 + 0.5 * s))
  return x * x * (3 - 2 * x)                                       // smoothstep for a gentle start and finish
}

function frame(now) {
  const t = now / 1000
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  // Centre the wave on the middle of the logo (follows it when the page scrolls or resizes).
  const logo = document.querySelector(".logo")
  const rect = logo?.getBoundingClientRect()
  const mid = rect ? rect.top + rect.height / 2 : h / 2.5

  ctx.clearRect(0, 0, w, h)

  // The modulator's frequency slowly wanders, so the shape keeps evolving.
  const mod_cycles = MOD_CYCLES_MIN + (MOD_CYCLES_MAX - MOD_CYCLES_MIN) * (0.5 + 0.5 * Math.sin(t * MOD_DRIFT_SPEED * TAU))

  // Sharpness rises exponentially with the morph, so the change looks even rather than all at the end.
  const sharpness = 0.01 * Math.pow(SHARPNESS_MAX / 0.01, morph_amount(t))

  ctx.beginPath()
  for (let i = 0; i <= POINTS; i++) {
    const u = i / POINTS                                   // 0 at left edge, 1 at right edge
    const envelope = Math.sin(Math.PI * u)                 // 0 at both ends, 1 in the middle
    const c = carrier(CARRIER_CYCLES * u - CARRIER_SPEED * t, sharpness)
    const m = modulator(mod_cycles * (u - 0.5) + MOD_SPEED * t, sharpness)
    const y = mid + AMPLITUDE * envelope * c * m           // ring modulation = carrier × modulator
    i === 0 ? ctx.moveTo(0, y) : ctx.lineTo(u * w, y)
  }

  // Fade the line in from transparent at each edge.
  const gradient = ctx.createLinearGradient(0, 0, w, 0)
  gradient.addColorStop(0, `rgba(${COLOR}, 0)`)
  gradient.addColorStop(FADE, `rgba(${COLOR}, ${OPACITY})`)
  gradient.addColorStop(1 - FADE, `rgba(${COLOR}, ${OPACITY})`)
  gradient.addColorStop(1, `rgba(${COLOR}, 0)`)
  ctx.strokeStyle = gradient
  ctx.lineWidth = 4
  ctx.lineJoin = "miter"
  ctx.stroke()

  requestAnimationFrame(frame)
}

requestAnimationFrame(frame)
