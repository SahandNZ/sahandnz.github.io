'use client'
import { branding } from '../assets'
import { useEffect, useState } from 'react'

function ThemeToggle() {
  function toggle() {
    const root = document.documentElement
    const current =
      root.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    root.dataset.theme = current === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', root.dataset.theme)
    } catch {}
  }
  return (
    <button aria-label="Toggle light and dark theme" onClick={toggle}>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.7"
        fill="none"
        aria-hidden="true"
      >
        <path className="moon" d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z" />
        <g className="sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
        </g>
      </svg>
    </button>
  )
}
const sections = ['experience', 'projects', 'skills', 'education']
export default function Header({ cv, children }) {
  const [active, setActive] = useState('intro')
  const [links, setLinks] = useState([])
  const topSection =
    active === 'research'
      ? 'projects'
      : active === 'references'
        ? 'education'
        : active
  useEffect(() => {
    const targets = [...document.querySelectorAll('main > section[id]')]
    setLinks(
      targets.map((el) => ({
        id: el.id,
        label: el.querySelector(':scope > h2')?.textContent ?? 'Overview',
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
  return (
    <header>
      <div className="bar">
        <a className="logo" href="#top" aria-label="Sahand Nazarzadeh, home">
          <img src={branding('favicon.svg')} width="44" height="44" alt="" />
          Sahand Nazarzadeh
        </a>
        <nav aria-label="Main">
          {sections.map((id) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={topSection === id ? 'location' : undefined}
            >
              {id[0].toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
        <div className="header-profiles">{children}</div>
        <ThemeToggle />
        <a className="cv" href={cv} download aria-label="Download CV">
          Download CV{' '}
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M10 1V13M5 8L10 13L15 8M2 14V18H18V14" />
          </svg>
        </a>
      </div>
      <div
        role="navigation"
        className="section-dots"
        aria-label="Page sections"
      >
        {links.map(({ id, label }) => (
          <a
            key={id}
            href={'#' + id}
            aria-label={label}
            aria-current={active === id ? 'location' : undefined}
          >
            <span aria-hidden="true">{label}</span>
          </a>
        ))}
      </div>
    </header>
  )
}
