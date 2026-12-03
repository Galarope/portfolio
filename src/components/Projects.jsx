import { useMemo, useState } from 'react'
import { projects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'

const ALL = 'Tous'

export default function Projects() {
  const [filter, setFilter] = useState(ALL)

  const tags = useMemo(
    () => [ALL, ...new Set(projects.flatMap((p) => p.tags ?? []))],
    [],
  )

  const visible =
    filter === ALL ? projects : projects.filter((p) => p.tags?.includes(filter))

  return (
    <section id="projets" className="section">
      <div className="container">
        <h2 className="section__title">Mes projets</h2>
        <p className="section__subtitle">
          Une sélection de réalisations, avec une description et un lien pour chacune.
        </p>

        {tags.length > 2 && (
          <div className="filters" role="group" aria-label="Filtrer par catégorie">
            {tags.map((t) => (
              <button
                key={t}
                className={`filter ${filter === t ? 'filter--active' : ''}`}
                aria-pressed={filter === t}
                onClick={() => setFilter(t)}
              >
                {t}
              </button>
            ))}
          </div>
        )}

        <div className="grid">
          {visible.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
