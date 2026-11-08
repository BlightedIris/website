const canvas = document.getElementById("background")
const dpr = window.devicePixelRatio || 1
canvas.width = Math.round(canvas.clientWidth * dpr)
canvas.height = Math.round(canvas.clientHeight * dpr)
const ctx = canvas.getContext("2d")
ctx.setTransform(dpr, 0, 0, dpr, 0, 0)


function resize() {
  const dpr = window.devicePixelRatio || 1
  canvas.width = Math.round(canvas.clientWidth * dpr)
  canvas.height = Math.round(canvas.clientHeight * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

new ResizeObserver(resize).observe(canvas)
let x = 0
let last = performance.now()

function frame(now) {
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  let dt = (now - last) / 1000
  last = now
  x += 5 * dt 
    const w = canvas.clientWidth
    const h = canvas.clientHeight

    ctx.beginPath()
    ctx.moveTo(0, h / 2.5)
    for (let i = 1; i <= 500; i++) {
        const px = (i / 500) * w
        const y = Math.sin(px * 0.01 * x) * 100
        ctx.lineTo(px, h / 2.5 + y)
    }
    ctx.strokeStyle = "white"
    ctx.lineWidth = 4
    ctx.stroke()
  requestAnimationFrame(frame)
}

requestAnimationFrame(frame)
