import type { Draft, DraftFrame, DraftNode, LoadingState } from '../domain/types'
import { visualStyle } from './visualStyle'

interface CanvasProps {
  draft: Draft
  selectedFrameId?: string
  selectedNodeId?: string
  loading: LoadingState
  onSelectFrame: (frame: DraftFrame) => void
  onSelectNode: (frame: DraftFrame, node: DraftNode) => void
}

export function Canvas({ draft, selectedFrameId, selectedNodeId, loading, onSelectFrame, onSelectNode }: CanvasProps) {
  return (
    <div className="draft-workspace" style={{ width: draft.workspace.width, height: draft.workspace.height }}>
      {draft.frames.map((frame) => (
        <section
          className={`draft-frame ${frame.id === selectedFrameId ? 'active' : ''}`}
          key={frame.id}
          style={{
            left: frame.x,
            top: frame.y,
            width: frame.canvas.width,
            height: frame.canvas.height
          }}
          onPointerDown={() => onSelectFrame(frame)}
        >
          <div className="frame-label">{frame.name}</div>
          <div className="draft-canvas" style={{ width: frame.canvas.width, height: frame.canvas.height }}>
            {frame.nodes.map((node) => (
              <button
                key={node.id}
                aria-label={`${node.family} / ${node.variant} ${node.category}`}
                className={`component-tile ${
                  frame.id === selectedFrameId && node.id === selectedNodeId ? 'selected' : ''
                } ${loading.targetFrameId === frame.id && loading.targetNodeId === node.id ? 'loading-target' : ''}`}
                style={{
                  left: node.bounds.x,
                  top: node.bounds.y,
                  width: node.bounds.width,
                  height: node.bounds.height
                }}
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  onSelectNode(frame, node)
                }}
              >
                <span className="component-visual" style={visualStyle(node.thumbnailUrl)} />
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
