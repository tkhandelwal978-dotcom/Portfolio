import { useEffect, useRef, useState } from 'react'
import Matter from 'matter-js'
import { skills } from '../data/portfolio'

// A physics playground: each skill is a glass ball that drops in, bounces,
// collides with the others, and can be grabbed and thrown around.
export default function BouncyBalls() {
  const sceneRef = useRef(null)
  const ballRefs = useRef([])
  const [dims, setDims] = useState({ w: 0, h: 0 })

  // Track the container size so the physics world matches the layout.
  useEffect(() => {
    const el = sceneRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setDims({ w: Math.round(width), h: Math.round(height) })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const radius = dims.w < 540 ? 46 : 58

  useEffect(() => {
    if (!dims.w || !dims.h) return
    const { Engine, World, Bodies, Body, Mouse, MouseConstraint, Vector } = Matter

    const engine = Engine.create()
    engine.gravity.y = 0.8
    const world = engine.world

    const { w, h } = dims
    const r = radius
    const t = 200 // thick walls prevent fast bodies from tunneling through

    const wallOpts = { isStatic: true, restitution: 0.6 }
    const walls = [
      Bodies.rectangle(w / 2, h + t / 2, w + 2 * t, t, wallOpts), // floor
      Bodies.rectangle(w / 2, -t / 2, w + 2 * t, t, wallOpts), // ceiling
      Bodies.rectangle(-t / 2, h / 2, t, h + 2 * t, wallOpts), // left
      Bodies.rectangle(w + t / 2, h / 2, t, h + 2 * t, wallOpts), // right
    ]
    World.add(world, walls)

    // Start the balls spread out inside the box so they tumble into place
    // without building up tunneling-level speed.
    const bodies = skills.map((_, i) => {
      const cols = Math.max(1, Math.floor(w / (r * 2.4)))
      const col = i % cols
      const row = Math.floor(i / cols)
      const x = r + 20 + col * (r * 2.2)
      const y = r + 20 + row * (r * 2.2)
      return Bodies.circle(Math.min(x, w - r), y, r, {
        restitution: 0.7,
        friction: 0.05,
        frictionAir: 0.02,
        density: 0.001,
      })
    })
    World.add(world, bodies)

    // Drag to grab / throw.
    const mouse = Mouse.create(sceneRef.current)
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.2, render: { visible: false } },
    })
    World.add(world, mouseConstraint)
    // Don't hijack page scroll over the playground.
    mouse.element.removeEventListener('wheel', mouse.mousewheel)
    mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel)

    // Sync DOM balls to physics body positions.
    const sync = () => {
      bodies.forEach((b, i) => {
        const el = ballRefs.current[i]
        if (!el) return
        el.style.transform = `translate(${b.position.x - r}px, ${
          b.position.y - r
        }px) rotate(${b.angle}rad)`
      })
    }

    // Manual fixed-step loop — deterministic and safe across StrictMode remounts.
    const MAX_SPEED = r * 0.8 // keep per-step travel below wall thickness
    let raf
    let running = true
    const tick = () => {
      if (!running) return
      Engine.update(engine, 1000 / 60)
      // Clamp velocity so nothing can punch through a wall.
      bodies.forEach((b) => {
        const speed = Math.hypot(b.velocity.x, b.velocity.y)
        if (speed > MAX_SPEED) {
          const scaled = Vector.mult(Vector.normalise(b.velocity), MAX_SPEED)
          Body.setVelocity(b, scaled)
        }
      })
      sync()
      raf = requestAnimationFrame(tick)
    }
    sync()
    raf = requestAnimationFrame(tick)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      World.clear(world, false)
      Engine.clear(engine)
    }
  }, [dims.w, dims.h, radius])

  return (
    <div
      ref={sceneRef}
      className="relative w-full h-[440px] sm:h-[540px] rounded-2xl glass overflow-hidden cursor-grab active:cursor-grabbing select-none"
    >
      <span className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-10 text-[10px] uppercase tracking-widest text-on-surface-variant/50">
        Drag the balls ↗
      </span>

      {skills.map(({ name, icon: Icon }, i) => (
        <div
          key={name}
          ref={(el) => (ballRefs.current[i] = el)}
          style={{ width: radius * 2, height: radius * 2, willChange: 'transform' }}
          className="absolute top-0 left-0 rounded-full glass border border-primary/20 flex flex-col items-center justify-center gap-1 text-center shadow-[0_0_20px_rgba(208,188,255,0.08)] pointer-events-none"
        >
          <Icon size={radius < 50 ? 24 : 30} className="text-secondary" />
          <span className="font-label-sm text-[10px] sm:text-[11px] uppercase tracking-tight px-1 leading-tight">
            {name}
          </span>
        </div>
      ))}
    </div>
  )
}
