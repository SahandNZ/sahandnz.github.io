import { useEffect, useState } from 'react'
import { sectionsById } from '../data/navigation'

export default function useActiveSection() {
  const [active, setActive] = useState('intro')
  const [links, setLinks] = useState([])
  useEffect(() => {
    const targets = [...document.querySelectorAll('main > section[id]')]
    setLinks(
      targets.map((el) => ({
        id: el.id,
        label: sectionsById[el.id]?.title ?? 'Overview',
      })),
    )
    const header = document.querySelector('header')
    let frame
    function update() {
      const midpoint = (innerHeight + header.offsetHeight) / 2
      const section = targets.findLast(
        (el) => el.getBoundingClientRect().top <= midpoint,
      )
      const atEnd =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? targets.at(-1)?.id : (section?.id ?? 'intro'))
      frame = undefined
    }
    function schedule() {
      frame ??= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('entered')
          observer.unobserve(entry.target)
        }
      }),
    )
    targets.forEach((el) => observer.observe(el))

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  return { active, links }
}
