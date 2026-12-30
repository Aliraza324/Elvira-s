const styles = {
  aqua: 'bg-aqua text-ink hover:bg-white',
  ink: 'bg-ink text-white hover:bg-teal',
  glass: 'text-white ring-1 ring-inset ring-white/40 hover:bg-white hover:text-ink',
}

export default function Button({ look = 'aqua', className = '', ...props }) {
  return (
    <a
      className={`inline-flex min-h-13 items-center justify-center whitespace-nowrap rounded-full px-7 font-semibold transition duration-200 active:scale-[0.97] ${styles[look]} ${className}`}
      {...props}
    />
  )
}
