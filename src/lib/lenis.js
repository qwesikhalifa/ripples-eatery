import Lenis from 'lenis'

// One shared smooth-scroll instance for the whole site
export const lenis = new Lenis({ autoRaf: true, duration: 1.1 })