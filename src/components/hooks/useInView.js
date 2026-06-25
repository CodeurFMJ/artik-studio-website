import { useState, useEffect, useRef } from 'react'

export function useInView(threshold = 0.2) {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, isInView]
}

export function useCountUp(end, duration = 2000, startOnView = false) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(!startOnView)

  useEffect(() => {
    if (!started) return

    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [end, duration, started])

  return [count, () => setStarted(true)]
}
