import React, { useEffect, useRef } from 'react'
import Matter from 'matter-js'
import { ALL_STACK_ITEMS, STACK_CATEGORIES } from '../../data/profile'
import { playTick } from '../../utils/sound'

interface StackPhysicsProps {
  activeCategory: string
  onCategoryChange: (catId: string, label: string, items: string[]) => void
}

interface RockMeta {
  id: number
  name: string
  category: string
  radius: number
  verts: Array<{ x: number; y: number }>
  innerVerts: Array<{ x: number; y: number }>
  body: Matter.Body
}

function makeRockVertices(radius: number, sides: number, seed: number) {
  const verts: Array<{ x: number; y: number }> = []
  const innerVerts: Array<{ x: number; y: number }> = []
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2
    const jitter = 0.86 + 0.19 * Math.sin(seed * 13.7 + i * 2.91)
    const r = radius * jitter
    verts.push({ x: Math.cos(angle) * r, y: Math.sin(angle) * r })
    innerVerts.push({ x: Math.cos(angle) * (r * 0.72), y: Math.sin(angle) * (r * 0.72) })
  }
  return { verts, innerVerts }
}

function wrapLabel(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(' ')
  if (words.length === 1) return [text]
  const lines: string[] = []
  let current = ''
  for (const w of words) {
    const test = current ? `${current} ${w}` : w
    if (ctx.measureText(test).width > maxW && current) {
      lines.push(current)
      current = w
    } else {
      current = test
    }
  }
  if (current) lines.push(current)
  return lines
}

export const StackPhysics: React.FC<StackPhysicsProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
  const pitRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const activeCatRef = useRef(activeCategory)
  const rocksRef = useRef<RockMeta[]>([])

  useEffect(() => {
    activeCatRef.current = activeCategory
    // Give matching rocks a lively upward hop when category switches
    rocksRef.current.forEach((rock) => {
      if (rock.category === activeCategory) {
        Matter.Body.setVelocity(rock.body, {
          x: rock.body.velocity.x + (Math.random() - 0.5) * 3.5,
          y: -4.2 - Math.random() * 2.8,
        })
        Matter.Body.setAngularVelocity(rock.body, (Math.random() - 0.5) * 0.08)
      }
    })
  }, [activeCategory])

  useEffect(() => {
    const pit = pitRef.current
    const canvas = canvasRef.current
    if (!pit || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.05, scale: 0.001 },
    })
    const world = engine.world

    let width = Math.max(320, pit.clientWidth)
    let height = Math.max(360, pit.clientHeight)
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resizeCanvas = () => {
      width = Math.max(320, pit.clientWidth)
      height = Math.max(360, pit.clientHeight)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resizeCanvas()

    const wallThick = 120
    const floor = Matter.Bodies.rectangle(
      width / 2,
      height + wallThick / 2 - 4,
      width + 400,
      wallThick,
      { isStatic: true, friction: 0.7, restitution: 0.25 },
    )
    const leftWall = Matter.Bodies.rectangle(
      -wallThick / 2,
      height / 2,
      wallThick,
      height * 4,
      { isStatic: true },
    )
    const rightWall = Matter.Bodies.rectangle(
      width + wallThick / 2,
      height / 2,
      wallThick,
      height * 4,
      { isStatic: true },
    )
    Matter.World.add(world, [floor, leftWall, rightWall])

    const isNarrow = width < 700
    const scaleFactor = isNarrow ? 0.68 : width < 1100 ? 0.85 : 1

    const rocks: RockMeta[] = ALL_STACK_ITEMS.map((item, i) => {
      const lenFactor = Math.min(1.24, Math.max(0.86, item.name.length / 7.5))
      const baseRadius = (46 + (i % 3) * 9) * lenFactor * scaleFactor
      const sides = 7 + (i % 3)
      const { verts, innerVerts } = makeRockVertices(baseRadius, sides, i + 1)
      const cols = isNarrow ? 5 : 9
      const col = i % cols
      const row = Math.floor(i / cols)
      const spacingX = (width - 80) / cols
      const spawnX = 40 + col * spacingX + spacingX * 0.5 + (Math.random() - 0.5) * 18
      const spawnY = height - 65 - row * (baseRadius * 1.45) - Math.random() * 40

      const body = Matter.Bodies.fromVertices(
        spawnX,
        spawnY,
        [verts],
        {
          restitution: 0.22,
          friction: 0.65,
          frictionAir: 0.018,
          angle: (Math.random() - 0.5) * 0.48,
        },
        true,
      )
      // Fallback circle if polygon creation yields empty vertices
      const safeBody =
        body ||
        Matter.Bodies.circle(spawnX, spawnY, baseRadius * 0.92, {
          restitution: 0.22,
          friction: 0.65,
          frictionAir: 0.018,
        })

      Matter.World.add(world, safeBody)
      return {
        id: i,
        name: item.name,
        category: item.category,
        radius: baseRadius,
        verts,
        innerVerts,
        body: safeBody,
      }
    })
    rocksRef.current = rocks

    // Interactive dragging without trapping page wheel scrolling
    const mouse = Matter.Mouse.create(canvas)
    mouse.pixelRatio = dpr
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.18,
        render: { visible: false },
      },
    })
    // Allow smooth Lenis / native scrolling right over the physics pit
    const wheelEvents = ['wheel', 'mousewheel', 'DOMMouseScroll'] as const
    const mouseEl = mouse.element as HTMLElement & {
      removeEventListener: (t: string, fn: EventListener) => void
    }
    const mWithSource = mouse as unknown as {
      mousewheel?: EventListener
    }
    if (mWithSource.mousewheel) {
      wheelEvents.forEach((ev) => mouseEl.removeEventListener(ev, mWithSource.mousewheel!))
    }

    Matter.World.add(world, mouseConstraint)

    const onResize = () => {
      resizeCanvas()
      Matter.Body.setPosition(floor, {
        x: width / 2,
        y: height + wallThick / 2 - 4,
      })
      Matter.Body.setPosition(rightWall, {
        x: width + wallThick / 2,
        y: height / 2,
      })
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    let lastTime = performance.now()

    const render = (now: number) => {
      const dt = Math.min(28, Math.max(8, now - lastTime))
      lastTime = now
      Matter.Engine.update(engine, dt)

      ctx.clearRect(0, 0, width, height)

      // Subtle dark bedrock base
      const activeCat = activeCatRef.current

      for (const rock of rocks) {
        const isActive = rock.category === activeCat
        const pos = rock.body.position
        const angle = rock.body.angle

        ctx.save()
        ctx.translate(pos.x, pos.y)
        ctx.rotate(angle)

        // Outer comic polygon
        ctx.beginPath()
        rock.verts.forEach((v, idx) => {
          if (idx === 0) ctx.moveTo(v.x, v.y)
          else ctx.lineTo(v.x, v.y)
        })
        ctx.closePath()
        ctx.fillStyle = isActive ? '#f4f2ee' : '#262422'
        ctx.fill()
        ctx.lineWidth = 2.6
        ctx.strokeStyle = isActive ? '#0b0b0b' : '#050505'
        ctx.stroke()

        // Inner faceted comic shading
        ctx.beginPath()
        rock.innerVerts.forEach((v, idx) => {
          if (idx === 0) ctx.moveTo(v.x, v.y)
          else ctx.lineTo(v.x, v.y)
        })
        ctx.closePath()
        ctx.fillStyle = isActive ? '#ffffff' : '#35322f'
        ctx.fill()
        ctx.lineWidth = 1.4
        ctx.strokeStyle = isActive ? 'rgba(11,11,11,0.55)' : 'rgba(11,11,11,0.7)'
        ctx.stroke()

        // Facet lines from outer vertices to inner bevel
        ctx.beginPath()
        for (let i = 0; i < rock.verts.length; i++) {
          ctx.moveTo(rock.verts[i].x, rock.verts[i].y)
          ctx.lineTo(rock.innerVerts[i].x, rock.innerVerts[i].y)
        }
        ctx.lineWidth = 1.2
        ctx.strokeStyle = isActive ? 'rgba(11,11,11,0.45)' : 'rgba(11,11,11,0.65)'
        ctx.stroke()

        // Bold condensed label
        const fontSize = Math.max(10.5, Math.min(24, rock.radius * 0.42))
        ctx.font = `400 ${fontSize}px "Anton", "Helvetica Compressed", Impact, sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = isActive ? '#0b0b0b' : '#f2f0ec'

        const lines = wrapLabel(ctx, rock.name, rock.radius * 1.32)
        const lineH = fontSize * 0.96
        const startY = -((lines.length - 1) * lineH) / 2
        lines.forEach((line, lIdx) => {
          ctx.fillText(line, 0, startY + lIdx * lineH)
        })

        ctx.restore()
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(rafId)
      Matter.World.clear(world, false)
      Matter.Engine.clear(engine)
    }
  }, [])

  return (
    <section className="t-stack" id="stack" aria-label="Tech stack physics">
      <div className="t-stack-head">
        <h2 className="t-stack-title">FEWER MOVING PARTS.</h2>
        <div className="t-stack-pills" role="tablist" aria-label="Filter stack by area">
          {STACK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`t-filter-pill ${activeCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => {
                playTick()
                onCategoryChange(cat.id, cat.label, cat.items)
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="stack-pit" ref={pitRef}>
        <canvas
          ref={canvasRef}
          aria-label="Interactive draggable physics pile of technologies"
        />
      </div>
    </section>
  )
}
