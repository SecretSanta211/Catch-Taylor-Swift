const images = import.meta.glob('./assets/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function getAsset(name) {
  return images[`./assets/${name}.png`]
}
