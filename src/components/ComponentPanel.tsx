import { Info, Replace, Search, WandSparkles } from 'lucide-react'
import type { ComponentAsset, ComponentMatch, DraftFrame, DraftNode, LoadingState } from '../domain/types'
import { visualStyle } from './visualStyle'

interface ComponentPanelProps {
  selectedFrame?: DraftFrame
  selectedNode?: DraftNode
  query: string
  matches: ComponentMatch[]
  operationCount: number
  loading: LoadingState
  onQueryChange: (value: string) => void
  onRecommend: () => void
  onReplace: (component: ComponentAsset) => void
}

export function ComponentPanel({
  selectedFrame,
  selectedNode,
  query,
  matches,
  operationCount,
  loading,
  onQueryChange,
  onRecommend,
  onReplace
}: ComponentPanelProps) {
  return (
    <aside className="right-panel">
      <section className="panel-section">
        <div className="section-heading">
          <span>3</span>
          <h2>组件操作</h2>
        </div>

        {selectedNode ? (
          <div className="component-menu">
            <div className="selected-card">
              <div className="selected-title">
                <Info size={16} />
                <strong>{selectedNode.family}</strong>
              </div>
              <dl>
                <div>
                  <dt>Frame</dt>
                  <dd>{selectedFrame?.name ?? '-'}</dd>
                </div>
                <div>
                  <dt>Variant</dt>
                  <dd>{selectedNode.variant}</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{selectedNode.category}</dd>
                </div>
                <div>
                  <dt>Relay node</dt>
                  <dd>{selectedNode.relayNodeId}</dd>
                </div>
                <div>
                  <dt>Size</dt>
                  <dd>
                    {selectedNode.bounds.width} x {selectedNode.bounds.height}
                  </dd>
                </div>
              </dl>
            </div>

            <label className="search-label" htmlFor="component-search">
              <Search size={15} />
              搜索或描述替换需求
            </label>
            <input
              id="component-search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              className="component-input"
            />

            <button className="secondary-action" type="button" onClick={onRecommend}>
              <WandSparkles size={16} />
              {loading.stage === 'component_recommending' ? '推荐中' : 'AI 推荐替换'}
            </button>

            <div className="replacement-list">
              {loading.stage === 'component_recommending'
                ? Array.from({ length: 3 }).map((_, index) => <div className="candidate-skeleton" key={index} />)
                : matches.map((match) => (
                    <button
                      className="replacement-card"
                      type="button"
                      key={match.component.id}
                      onClick={() => onReplace(match.component)}
                    >
                      <span className="mini-thumb" style={visualStyle(match.component.thumbnailUrl)} />
                      <span>
                        <strong>{match.component.family}</strong>
                        <em>{match.component.variant}</em>
                        <small>{match.reasons.slice(0, 2).join(' / ')}</small>
                      </span>
                      <Replace size={16} />
                    </button>
                  ))}
            </div>
          </div>
        ) : (
          <div className="empty-panel">点击画布中的组件后，可以查看信息、搜索同类组件并替换。</div>
        )}
      </section>

      <section className="panel-section">
        <div className="section-heading compact">
          <span>4</span>
          <h2>草稿记录</h2>
        </div>
        <div className="operation-meter">
          <strong>{operationCount}</strong>
          <span>operations logged</span>
        </div>
      </section>
    </aside>
  )
}
