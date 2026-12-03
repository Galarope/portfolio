import { profile } from '../data/profile.js'

export default function About() {
  return (
    <section id="a-propos" className="section section--alt">
      <div className="container about">
        <h2 className="section__title">À propos</h2>
        <p className="about__text">{profile.about}</p>
      </div>
    </section>
  )
}
