// This order matches the page and the vertical section navigation.
export const sections = [
  { id: 'intro', title: 'Overview' },
  { id: 'experience', title: 'Experience', navigationLabel: 'Experience' },
  {
    id: 'projects',
    title: 'Selected projects',
    navigationLabel: 'Projects',
    next: 'research',
  },
  {
    id: 'research',
    title: 'Software & Research',
    headingId: 'research-title',
    parent: 'projects',
  },
  {
    id: 'skills',
    title: 'Technical skills',
    navigationLabel: 'Skills',
    next: 'education',
  },
  {
    id: 'education',
    title: 'Education & Credentials',
    navigationLabel: 'Education',
    next: 'references',
  },
  { id: 'references', title: 'References', navigationLabel: 'References' },
]

export const sectionsById = Object.fromEntries(
  sections.map((section) => [section.id, section]),
)
export const headerSections = sections.filter(
  (section) => section.navigationLabel,
)
