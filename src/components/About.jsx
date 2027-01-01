import { profile } from '../data/profile.js'

export default function About({ projects, counts }) {
  const perfect = projects.filter((p) => p.scores?.[0] === 100).length
  const stack = [...new Set(projects.flatMap((p) => p.stack))].sort((a, b) =>
    a.localeCompare(b, 'fr', { sensitivity: 'base' }),
  )

  const facts = [
    [counts.jeu, 'jeux gratuits, à lancer dans le navigateur ou à télécharger'],
    [counts.site + counts.outil, 'sites et outils en ligne, de l’encyclopédie au site vitrine'],
    [perfect, 'projets notés 100 en performance mobile sur PageSpeed'],
  ]

  return (
    <section id="a-propos" className="section about">
      <div className="wrap about__grid">
        <div className="section__head" data-reveal>
          <p className="kicker">
            <span>02</span> À propos
          </p>
        </div>

        <div className="about__body">
          <h2 className="about__lead" data-reveal>
            Transformer une idée en quelque chose de <em>concret</em>, puis de <em>jouable</em>.
          </h2>
          <p className="about__text" data-reveal>
            {profile.about}
          </p>

          <dl className="facts">
            {facts.map(([n, label]) => (
              <div key={label} className="fact" data-reveal>
                <dt>{String(n).padStart(2, '0')}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>

          <div className="toolbox" data-reveal>
            <p className="toolbox__title">Boîte à outils</p>
            <ul className="tags tags--lg">
              {stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
