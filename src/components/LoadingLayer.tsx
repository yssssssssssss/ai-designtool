import { MousePointer2 } from 'lucide-react'
import type { Draft, LoadingState } from '../domain/types'

interface LoadingLayerProps {
  draft: Draft
  loading: LoadingState
}

export function LoadingLayer({ draft, loading }: LoadingLayerProps) {
  if (loading.stage === 'idle') return null

  const targetFrame = loading.targetFrameId ? draft.frames.find((frame) => frame.id === loading.targetFrameId) : undefined
  const target = targetFrame && loading.targetNodeId ? targetFrame.nodes.find((node) => node.id === loading.targetNodeId) : undefined

  if (loading.stage === 'draft_hydrating' || loading.stage === 'template_loading') {
    return (
      <div className="loading-overlay">
        <div className="draft-workspace" style={{ width: draft.workspace.width, height: draft.workspace.height }}>
          {draft.frames.map((frame) => (
            <div
              className="draft-frame"
              key={frame.id}
              style={{
                left: frame.x,
                top: frame.y,
                width: frame.canvas.width,
                height: frame.canvas.height
              }}
            >
              <div
                className="draft-canvas skeleton-canvas"
                style={{
                  width: frame.canvas.width,
                  height: frame.canvas.height
                }}
              >
                {frame.nodes.map((node) => (
                  <span
                    className="skeleton-block"
                    key={node.id}
                    style={{
                      left: node.bounds.x,
                      top: node.bounds.y,
                      width: node.bounds.width,
                      height: node.bounds.height
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (!targetFrame || !target) return null

  return (
    <div className="ai-pointer-layer">
      <div
        className="ai-pointer"
        style={{
          left: targetFrame.x + target.bounds.x + Math.min(40, target.bounds.width / 2),
          top: targetFrame.y + target.bounds.y + Math.min(28, target.bounds.height / 2)
        }}
      >
        <MousePointer2 size={18} />
        <span>{loading.message}</span>
      </div>
      <div
        className="local-skeleton"
        style={{
          left: targetFrame.x + target.bounds.x,
          top: targetFrame.y + target.bounds.y,
          width: target.bounds.width,
          height: target.bounds.height
        }}
      />
    </div>
  )
}
