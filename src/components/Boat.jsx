export default function Boat() {
  return (
    <svg viewBox="0 0 260 150" className="w-full">
      <path d="M172 14h22v38h-22z" fill="#ffb938" />
      <path d="M172 14h22v10h-22z" fill="#05272d" />
      <path d="M56 50h148a10 10 0 0 1 10 10v36H46V60a10 10 0 0 1 10-10Z" fill="#fff" />
      <rect x="38" y="43" width="184" height="9" rx="4.5" fill="#7ce0da" />
      <g fill="#ffdf9e">
        {[58, 88, 118, 148, 178].map((x) => (
          <rect key={x} x={x} y="62" width="21" height="18" rx="5" />
        ))}
      </g>
      <path d="M8 92h244l-22 40a14 14 0 0 1-12 7H46a16 16 0 0 1-14-8Z" fill="#eaf4f2" />
      <path d="M8 92h244l-7 12H15Z" fill="#ffb938" />
    </svg>
  )
}
