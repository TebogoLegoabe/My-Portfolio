import { useEffect, useRef } from 'react'

class Particle {
  constructor(w, h) {
    this.x = Math.random() * w
    this.y = Math.random() * h
    this.size = Math.random() * 1.8 + 0.5
    this.speedX = (Math.random() - 0.5) * 0.15
    this.speedY = (Math.random() - 0.5) * 0.15
    this.opacity = Math.random() * 0.2 + 0.08
    this.color = Math.random() > 0.7 ? '#818cf8' : '#38bdf8'
  }

  update(w, h) {
    this.x += this.speedX
    this.y += this.speedY
    if (this.x < 0 || this.x > w) this.speedX *= -1
    if (this.y < 0 || this.y > h) this.speedY *= -1
  }

  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fillStyle = this.color
    ctx.globalAlpha = this.opacity
    ctx.fill()
    ctx.globalAlpha = 1
  }
}

export default function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const init = () => {
      resize()
      particles = []
      const count = Math.min(30, Math.floor((canvas.width * canvas.height) / 35000))
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(canvas.width, canvas.height))
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.update(canvas.width, canvas.height)
        p.draw(ctx)
      })
      if (!reduceMotion) animationId = requestAnimationFrame(animate)
    }

    const handleResize = () => {
      cancelAnimationFrame(animationId)
      init()
      animate()
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} id="particle-canvas" />
      <div className="grid-overlay" />
    </>
  )
}
