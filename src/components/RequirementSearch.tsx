import { Search } from 'lucide-react'

interface RequirementSearchProps {
  requirement: string
  loading: boolean
  onRequirementChange: (value: string) => void
  onSearch: () => void
}

export function RequirementSearch({ requirement, loading, onRequirementChange, onSearch }: RequirementSearchProps) {
  return (
    <section className="panel-section">
      <div className="section-heading">
        <span>1</span>
        <h2>需求输入</h2>
      </div>
      <textarea
        value={requirement}
        onChange={(event) => onRequirementChange(event.target.value)}
        className="requirement-input"
        rows={5}
      />
      <button className="primary-action" type="button" onClick={onSearch} disabled={loading}>
        <Search size={16} />
        {loading ? '匹配中' : '匹配模板'}
      </button>
    </section>
  )
}

