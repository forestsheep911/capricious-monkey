const app = () => {
  const existing = document.querySelector('#capricious-monkey-dev-badge')
  if (existing) {
    existing.remove()
  }

  const badge = document.createElement('div')
  badge.id = 'capricious-monkey-dev-badge'
  badge.textContent = `Capricious Monkey live reload ${new Date().toLocaleTimeString()}`
  badge.style.cssText = [
    'position: fixed',
    'right: 16px',
    'bottom: 16px',
    'z-index: 2147483647',
    'padding: 8px 10px',
    'border: 1px solid #1f2937',
    'border-radius: 6px',
    'background: #111827',
    'color: #ffffff',
    'font: 12px/1.4 Arial, sans-serif',
    'box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22)',
  ].join(';')

  document.body.append(badge)
}

export default app
