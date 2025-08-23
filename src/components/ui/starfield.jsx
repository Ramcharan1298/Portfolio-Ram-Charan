import React, { useRef, useEffect } from "react"

export default function Starfield({ stars = 120, speed = 0.02 }) {
  const ref = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")

    let width = canvas.clientWidth
    let height = canvas.clientHeight
    const dpr = Math.max(1, window.devicePixelRatio || 1)

    function resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener("resize", resize)

    // background stars
    const starArray = Array.from({ length: stars }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.2,
      alpha: Math.random() * 0.8 + 0.2,
      twinkle: Math.random() * 0.05 + 0.01,
      phase: Math.random() * Math.PI * 2,
    }))

    // Orbit config
    const centerX = width / 2
    const centerY = height / 1.2

    // 🔥 Bigger, responsive arcs
    const maxRadius = Math.min(width, height) / 1.8
    const arcRadii = [1.9, 1.2, 0.6].map(f => f * maxRadius)

    const arcColors = [
      "rgba(150, 100, 255, 0.25)", // purple
      "rgba(80, 200, 255, 0.2)",   // cyan
      "rgba(255, 100, 200, 0.15)", // pink
    ]

    // Stars orbiting along arcs
    const orbiters = arcRadii.flatMap((radius, i) =>
      Array.from({ length: 14 }).map((_, j) => ({
        radius,
        angle: (j / 14) * Math.PI, // distribute along half circle
        speed: 0.0015 + Math.random() * 0.0015, // smoother motion
        color: arcColors[i].replace("0.2", "0.9"), // brighter stars
      }))
    )

    let hue = 260

    function draw() {
      ctx.clearRect(0, 0, width, height)

      // Background gradient
      const g = ctx.createRadialGradient(width / 2, height, 0, width / 2, height, Math.max(width, height))
      g.addColorStop(0, "rgba(40,14,60,0.1)")
      g.addColorStop(1, "rgba(10,8,12,0.9)")
      ctx.fillStyle = g
      ctx.fillRect(0, 0, width, height)

      // Draw fixed arcs with glow
      arcColors.forEach((color, i) => {
        ctx.beginPath()
        ctx.arc(centerX, centerY, arcRadii[i], Math.PI, 2 * Math.PI)
        ctx.strokeStyle = color
        ctx.lineWidth = 1.5
        ctx.shadowBlur = 20
        ctx.shadowColor = color
        ctx.stroke()
        ctx.shadowBlur = 0
      })

      // Draw orbiting stars along arcs
      orbiters.forEach(o => {
        o.angle += o.speed
        const x = centerX + o.radius * Math.cos(o.angle)
        const y = centerY + o.radius * Math.sin(o.angle)

        ctx.beginPath()
        ctx.fillStyle = o.color
        ctx.arc(x, y, 3, 0, Math.PI * 2)
        ctx.shadowBlur = 20
        ctx.shadowColor = o.color
        ctx.fill()
        ctx.shadowBlur = 0
      })

      // Background twinkling stars
      for (let i = 0; i < starArray.length; i++) {
        const s = starArray[i]
        s.phase += s.twinkle
        const a = s.alpha * (0.6 + 0.4 * Math.sin(s.phase))

        ctx.beginPath()
        ctx.fillStyle = `hsla(${hue}, 80%, 70%, ${a})`
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Pan stars horizontally
      for (let i = 0; i < starArray.length; i++) {
        const s = starArray[i]
        s.x -= speed * (s.r + 0.2)
        if (s.x < -10) s.x = width + 10
      }

      animationRef.current = requestAnimationFrame(draw)
    }

    animationRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animationRef.current)
      window.removeEventListener("resize", resize)
    }
  }, [stars, speed])

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 -z-10 w-full h-full pointer-events-none"
      aria-hidden
    />
  )
}
