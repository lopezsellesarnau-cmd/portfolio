import { useEffect, useRef, useState } from 'react'

// A silent looping video that iPhone Safari will autoplay:
// muted is set on the element itself (React's muted prop does not write the attribute),
// the poster shows at once, and the file only downloads when it is about to come on screen.
// eager: load from the start instead of waiting to come near the screen (the first card's video).
export default function LoopVideo({ src, onError, eager = false }: { src: string; onError?: () => void; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(eager)
  const poster = src.replace(/\.mp4$/, '.jpg')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.muted = true
    el.defaultMuted = true
    el.setAttribute('muted', '')
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true)
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { rootMargin: '300px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (near) ref.current?.play().catch(() => {})
  }, [near])

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload={eager ? 'auto' : 'none'}
      onError={onError}
    />
  )
}
