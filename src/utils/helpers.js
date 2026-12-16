
export function scrollToSection(id) {
  const section = document.getElementById(id)

  if (!section) return

  section.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'long',
  }).format(new Date(date))
}
