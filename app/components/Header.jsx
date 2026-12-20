'use client'
import { branding } from '../assets'
import InterfaceIcon from './InterfaceIcon'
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
      <InterfaceIcon name="theme" />
    </button>
  )
}
const sections = ['experience', 'projects', 'skills', 'education', 'references']
export default function Header({ cv, children }) {
  const [active, setActive] = useState('intro')
  const [links, setLinks] = useState([])
  const topSection = active === 'research' ? 'projects' : active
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
          Download CV <InterfaceIcon name="download" />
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
