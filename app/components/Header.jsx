import { base } from '../data'
const sections = ['experience', 'projects', 'skills']
export default function Header({ cv }) {
  return (
    <header>
      <div className="bar">
        <a className="logo" href="#top" aria-label="Sahand Nazarzadeh, home">
          <img src={base + '/favicon.svg'} width="44" height="44" alt="" />
          Sahand Nazarzadeh
        </a>
        <nav aria-label="Main">
          {sections.map((id) => (
            <a
              key={id}
              href={'#' + id}
            >
              {id[0].toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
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
    </header>
  )
}
