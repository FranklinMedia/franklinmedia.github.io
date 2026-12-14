/**
 * The nav releases its `mix-blend-mode: difference` before the hero's dot
 * matrix scrolls up behind it: the difference blend inverts whatever is behind
 * the header, and inverted bone dots punch straight through the white logo.
 *
 * The matrix publishes its topmost ink row, the nav derives the switch point
 * from it, and this module carries that number between the two.
 */
let navSolidAt = 40

export function setNavSolidAt(value: number) {
  navSolidAt = value
  window.dispatchEvent(new Event('nav:solid-at'))
}

export function getNavSolidAt() {
  return navSolidAt
}
