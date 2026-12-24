import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from './Icons.jsx'

const MIN_SCALE = 1
const MAX_SCALE = 4
const TAP_ZOOM = 2.5
const SWIPE_MIN = 60

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

const pointerDistance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)
const pointerMid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })

export default function PhotoLightbox({ photos, index, onClose, onIndexChange }) {
  const photo = photos[index]
  const count = photos.length

  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const imgRef = useRef(null)
  const closeRef = useRef(null)
  const pointers = useRef(new Map())
  const gesture = useRef(null)

  const [view, setView] = useState({ scale: 1, x: 0, y: 0 })
  const viewRef = useRef(view)
  viewRef.current = view
  const isZoomed = view.scale > 1

  const go = useCallback(
    (step) => {
      if (count < 2) return
      onIndexChange((index + step + count) % count)
    },
    [count, index, onIndexChange],
  )

  // Keep the photo inside the frame when it is zoomed.
  const clampView = useCallback((next) => {
    const canvas = canvasRef.current
    const img = imgRef.current
    if (!canvas || !img || !img.naturalWidth) return next
    const rect = canvas.getBoundingClientRect()
    const fit = Math.min(rect.width / img.naturalWidth, rect.height / img.naturalHeight)
    const maxX = Math.max(0, (img.naturalWidth * fit * next.scale - rect.width) / 2)
    const maxY = Math.max(0, (img.naturalHeight * fit * next.scale - rect.height) / 2)
    return {
      scale: next.scale,
      x: clamp(next.x, -maxX, maxX),
      y: clamp(next.y, -maxY, maxY),
    }
  }, [])

  // Zoom keeping the point under the cursor or finger in the same place.
  const zoomAt = useCallback(
    (factor, clientX, clientY) => {
      setView((prev) => {
        const scale = clamp(prev.scale * factor, MIN_SCALE, MAX_SCALE)
        if (scale === prev.scale) return prev
        const canvas = canvasRef.current
        if (!canvas) return prev
        const rect = canvas.getBoundingClientRect()
        const px = clientX - (rect.left + rect.width / 2)
        const py = clientY - (rect.top + rect.height / 2)
        const ratio = scale / prev.scale
        return clampView({
          scale,
          x: px - (px - prev.x) * ratio,
          y: py - (py - prev.y) * ratio,
        })
      })
    },
    [clampView],
  )

  const zoomFromCenter = useCallback(
    (factor) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const rect = canvas.getBoundingClientRect()
      zoomAt(factor, rect.left + rect.width / 2, rect.top + rect.height / 2)
    },
    [zoomAt],
  )

  const resetView = useCallback(() => setView({ scale: 1, x: 0, y: 0 }), [])

  useEffect(() => {
    resetView()
  }, [index, resetView])

  useEffect(() => {
    const previous = document.activeElement
    document.body.classList.add('lightbox-open')
    closeRef.current?.focus()
    return () => {
      document.body.classList.remove('lightbox-open')
      if (previous && typeof previous.focus === 'function') previous.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowRight') {
        go(1)
      } else if (e.key === 'ArrowLeft') {
        go(-1)
      } else if (e.key === '+' || e.key === '=') {
        zoomFromCenter(1.4)
      } else if (e.key === '-' || e.key === '_') {
        zoomFromCenter(1 / 1.4)
      } else if (e.key === '0') {
        resetView()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose, resetView, zoomFromCenter])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined
    const onWheel = (e) => {
      e.preventDefault()
      zoomAt(e.deltaY < 0 ? 1.18 : 1 / 1.18, e.clientX, e.clientY)
    }
    stage.addEventListener('wheel', onWheel, { passive: false })
    return () => stage.removeEventListener('wheel', onWheel)
  }, [zoomAt])

  useEffect(() => {
    const onResize = () => setView((prev) => clampView(prev))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [clampView])

  const onPointerDown = (e) => {
    if (e.target.closest('button')) return
    if (e.pointerType === 'mouse' && e.button !== 0) return
    e.preventDefault()
    try {
      stageRef.current?.setPointerCapture?.(e.pointerId)
    } catch {
      // Pointer capture is optional. The drag still works without it.
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

    if (pointers.current.size === 1) {
      gesture.current = {
        type: 'single',
        startX: e.clientX,
        startY: e.clientY,
        startView: viewRef.current,
        moved: false,
        onImage: e.target === imgRef.current,
      }
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      gesture.current = {
        type: 'pinch',
        startDist: Math.max(1, pointerDistance(a, b)),
        startMid: pointerMid(a, b),
        startView: viewRef.current,
        moved: true,
      }
    }
  }

  const onPointerMove = (e) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const g = gesture.current
    if (!g) return

    if (g.type === 'pinch' && pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()]
      const dist = Math.max(1, pointerDistance(a, b))
      const mid = pointerMid(a, b)
      const canvas = canvasRef.current
      if (!canvas) return
      const rect = canvas.getBoundingClientRect()
      const ox = rect.left + rect.width / 2
      const oy = rect.top + rect.height / 2
      const s0 = g.startView.scale
      const s1 = clamp(s0 * (dist / g.startDist), MIN_SCALE, MAX_SCALE)
      const ux = (g.startMid.x - ox - g.startView.x) / s0
      const uy = (g.startMid.y - oy - g.startView.y) / s0
      setView(
        clampView({
          scale: s1,
          x: mid.x - ox - s1 * ux,
          y: mid.y - oy - s1 * uy,
        }),
      )
      return
    }

    const dx = e.clientX - g.startX
    const dy = e.clientY - g.startY
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) g.moved = true
    if (g.startView.scale > 1) {
      setView(
        clampView({
          scale: g.startView.scale,
          x: g.startView.x + dx,
          y: g.startView.y + dy,
        }),
      )
    }
  }

  const endPointer = (e, cancelled = false) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.delete(e.pointerId)

    if (pointers.current.size === 1) {
      const [p] = [...pointers.current.values()]
      gesture.current = {
        type: 'single',
        startX: p.x,
        startY: p.y,
        startView: viewRef.current,
        moved: true,
        onImage: false,
      }
      return
    }
    if (pointers.current.size > 1) return

    const g = gesture.current
    gesture.current = null
    if (!g || cancelled) return

    const v = viewRef.current
    if (g.type === 'single' && !g.moved) {
      if (g.onImage) {
        if (v.scale > 1) resetView()
        else zoomAt(TAP_ZOOM, e.clientX, e.clientY)
      } else {
        onClose()
      }
      return
    }

    if (g.type === 'single' && g.startView.scale === 1) {
      const dx = e.clientX - g.startX
      const dy = e.clientY - g.startY
      if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.3) {
        go(dx < 0 ? 1 : -1)
      }
    }
  }

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${count}: ${photo.caption}`}
    >
      <div className="lightbox-top">
        <span className="lightbox-count">
          {index + 1} / {count}
        </span>
        <button
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close photo viewer"
          ref={closeRef}
        >
          <Icon name="close" />
        </button>
      </div>

      <div
        className="lightbox-stage"
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endPointer(e)}
        onPointerCancel={(e) => endPointer(e, true)}
      >
        <div className="lightbox-canvas" ref={canvasRef}>
          <img
            ref={imgRef}
            className={isZoomed ? 'lightbox-img is-zoomed' : 'lightbox-img'}
            src={photo.url}
            alt={photo.alt}
            draggable={false}
            style={{
              transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
            }}
          />
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              className="lightbox-nav prev"
              onClick={() => go(-1)}
              aria-label="Previous photo"
            >
              <Icon name="arrow" />
            </button>
            <button
              type="button"
              className="lightbox-nav next"
              onClick={() => go(1)}
              aria-label="Next photo"
            >
              <Icon name="arrow" />
            </button>
          </>
        )}
      </div>

      <div className="lightbox-bottom">
        <p className="lightbox-caption">{photo.caption}</p>
        <div className="lightbox-controls">
          <button
            type="button"
            onClick={() => zoomFromCenter(1 / 1.5)}
            disabled={!isZoomed}
            aria-label="Zoom out"
          >
            −
          </button>
          <span className="lightbox-zoom-value">{Math.round(view.scale * 100)}%</span>
          <button
            type="button"
            onClick={() => zoomFromCenter(1.5)}
            disabled={view.scale >= MAX_SCALE}
            aria-label="Zoom in"
          >
            +
          </button>
          <button type="button" onClick={resetView} disabled={!isZoomed} aria-label="Reset zoom">
            Reset
          </button>
        </div>
        <p className="lightbox-hint">
          Click or tap the photo to zoom. Drag to move around. Scroll or pinch to zoom.
        </p>
      </div>
    </div>
  )
}
