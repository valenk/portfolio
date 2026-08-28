import { EXPERIENCES } from '../lib/experience'
import { Section } from './Section'
import './Work.css'

export function Work() {
  return (
    <Section id="work" title="Work" display>
      <div className="work-list">
        {EXPERIENCES.map(job => {
          return (
            <article key={job.company} className="work-item">
              <div className="work-mark">
                {job.logo ? (
                  <img src={job.logo} alt="" loading="lazy" />
                ) : (
                  <span className="work-mark-letter">{job.mark ?? job.company[0]}</span>
                )}
              </div>
              <div className="work-body">
                <header className="work-head">
                  <h3 className="work-company">{job.company}</h3>
                  <span className="work-period">{job.period}</span>
                </header>
                <p className="work-role">{job.role}</p>
                {job.description && <p className="work-desc">{job.description}</p>}
                {job.stack && <p className="work-stack">{job.stack}</p>}
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
