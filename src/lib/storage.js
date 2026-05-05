// Helper localStorage typed-safe
export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw == null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // quota piena o storage non disponibile: ignora
  }
}

export const KEYS = {
  drafts: 'cea.drafts',
  analyses: 'cea.analyses',
  chat: 'cea.chat'
}
