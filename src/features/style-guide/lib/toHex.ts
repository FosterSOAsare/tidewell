/** Resolve any CSS color (hex, var(), color-mix…) to #RRGGBB using the browser. */
export function toHex(cssColor: string) {
  const probe = document.createElement('span')
  probe.style.color = cssColor
  document.body.appendChild(probe)
  const rgb = getComputedStyle(probe).color.match(/[\d.]+/g)?.slice(0, 3).map(Number) ?? [0, 0, 0]
  probe.remove()
  return `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`.toUpperCase()
}
