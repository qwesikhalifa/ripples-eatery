// Loads every image in src/assets automatically.
const files = import.meta.glob('../assets/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})

// Usage: img('Waakye.jpg')  (the name must match the file exactly)
export const img = (name) => files[`../assets/${name}`]