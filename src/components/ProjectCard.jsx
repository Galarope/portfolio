export default function ProjectCard({ project }) {
  const { title, description, tags = [], link, repo, image } = project
  const hasLink = link && link !== '#'

  return (
    <article className="card">
      <div className="card__media">
        {image ? (
          <img src={image} alt={`Aperçu de ${title}`} loading="lazy" />
        ) : (
          <span className="card__initial" aria-hidden="true">
            {title.charAt(0)}
          </span>
        )}
      </div>

      <div className="card__body">
        <h3 className="card__title">{title}</h3>
        <p className="card__desc">{description}</p>

        {tags.length > 0 && (
          <ul className="card__tags">
            {tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}

        <div className="card__links">
          {hasLink ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm">
              Voir le projet ↗
            </a>
          ) : (
            <span className="btn btn--disabled btn--sm">Lien à venir</span>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm">
              Code source
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
