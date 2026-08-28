import { Section } from './Section'
import './Studies.css'

type Language = { name: string; level: string }

const LANGUAGES: Language[] = [
  { name: 'Portuguese', level: 'native' },
  { name: 'English',    level: 'fluent' },
  { name: 'Russian',    level: 'native' },
]

export function Studies() {
  return (
    <Section id="studies" title="Studies" display className="studies">
      {/* title | crest | meta, laid out like the original svg */}
      <article className="cred">
        <h3 className="cred-title">BSc Computer Engineering</h3>
        <img src="/logos/ualg.png" alt="University of Algarve" className="cred-logo" loading="lazy" />
        <p className="cred-meta">University of Algarve · 2023 - 2026 (graduated)</p>
      </article>
      <article className="cred">
        <h3 className="cred-title">CompTIA Security+ Certificate</h3>
        <img src="/logos/comptia.png" alt="CompTIA Security+" className="cred-logo" loading="lazy" />
        <p className="cred-meta">CompTIA · 2023 - 2026 (graduated)</p>
      </article>

      <div className="languages-row">
        <ul className="languages">
          {LANGUAGES.map(l => (
            <li key={l.name} className="language">
              <span className="language-name">{l.name}</span>
              <span className="language-level">{l.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
