type Listener = () => void

let ready = false
const listeners = new Set<Listener>()

export function markHeroVideoReady() {
  if (ready) return
  ready = true
  listeners.forEach((listener) => listener())
  listeners.clear()
}

export function onHeroVideoReady(listener: Listener) {
  if (ready) {
    listener()
    return () => {}
  }
  listeners.add(listener)
  return () => listeners.delete(listener)
}
