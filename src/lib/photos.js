const files = import.meta.glob('../assets/photos/*.webp', { eager: true, import: 'default' })

/** src and srcSet for a photo exported as name-640 plus a larger size. */
export function photo(name) {
  const sizes = Object.entries(files)
    .map(([path, url]) => [path.match(/([a-z]+)-(\d+)\.webp$/), url])
    .filter(([match]) => match?.[1] === name)
    .map(([match, url]) => ({ width: Number(match[2]), url }))
    .sort((a, b) => a.width - b.width)
  return {
    src: sizes.at(-1).url,
    srcSet: sizes.map(({ url, width }) => `${url} ${width}w`).join(', '),
  }
}
