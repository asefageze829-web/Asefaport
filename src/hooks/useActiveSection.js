
import { useEffect, useState } from 'react'

function useActiveSection(sectionIds = []) {
  const [activeSection, setActiveSection] = useState(
    sectionIds[0] || ''
  )

  useEffect(() => {
    if (!sectionIds.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          )

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.25, 0.5, 0.75],
      }
    )

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)

      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [sectionIds])

  return activeSection
}

export default useActiveSection
