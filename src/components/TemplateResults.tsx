import { ArrowRight } from 'lucide-react'
import type { PageTemplate, TemplateMatch } from '../domain/types'
import { visualStyle } from './visualStyle'

interface TemplateResultsProps {
  matches: TemplateMatch[]
  selectedTemplateId?: string
  onSelectTemplate: (template: PageTemplate) => void
}

export function TemplateResults({ matches, selectedTemplateId, onSelectTemplate }: TemplateResultsProps) {
  return (
    <section className="panel-section template-results">
      <div className="section-heading">
        <span>2</span>
        <h2>模板候选</h2>
      </div>

      <div className="template-list">
        {matches.map((match) => (
          <button
            className={`template-card ${match.template.id === selectedTemplateId ? 'active' : ''}`}
            type="button"
            key={match.template.id}
            onClick={() => onSelectTemplate(match.template)}
          >
            <div className="template-thumb" style={visualStyle(match.template.screenshotUrl)} />
            <div className="template-copy">
              <div className="template-topline">
                <strong>{match.template.name}</strong>
                <span>{Math.round(match.score)}</span>
              </div>
              <p>{match.reasons[0]}</p>
              <div className="tag-row">
                {[...match.template.businessTags.slice(0, 2), ...match.template.componentTags.slice(0, 2)].map(
                  (tag) => (
                    <span key={tag}>{tag}</span>
                  )
                )}
              </div>
            </div>
            <ArrowRight className="template-arrow" size={16} />
          </button>
        ))}
      </div>
    </section>
  )
}
