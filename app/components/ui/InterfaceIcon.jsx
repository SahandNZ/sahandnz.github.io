// Inline interface marks retain their individual view boxes and stroke widths.
const marks = {
  external: {
    size: 17,
    viewBox: '0 0 24 24',
    strokeWidth: 1.8,
    shape: <path d="M5 19 19 5M5 5H19V19" />,
  },
  download: {
    size: 16,
    viewBox: '0 0 20 20',
    strokeWidth: 1.6,
    shape: <path d="M10 1V13M5 8L10 13L15 8M2 14V18H18V14" />,
  },
  theme: {
    size: 20,
    viewBox: '0 0 24 24',
    strokeWidth: 1.7,
    shape: (
      <>
        <path className="moon" d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z" />
        <g className="sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
        </g>
      </>
    ),
  },
}

export default function InterfaceIcon({ name }) {
  const { size, viewBox, strokeWidth, shape } = marks[name]
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
    >
      {shape}
    </svg>
  )
}
