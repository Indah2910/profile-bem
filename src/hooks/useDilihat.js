import { useEffect, useRef, useState } from 'react'

export default function useDilihat(threshold = 0.15) {
  const ref = useRef(null)
  const [dilihat, setDilihat] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setDilihat(true); io.disconnect() }
    }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return [ref, dilihat]
}
