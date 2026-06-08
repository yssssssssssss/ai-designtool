import { useEffect, useMemo, useRef, useState } from 'react'
import { BoxSelect, Copy, Maximize2, Minus, Plus, Sparkles, ZoomIn } from 'lucide-react'
import { Canvas } from './components/Canvas'
import { ComponentPanel } from './components/ComponentPanel'
import { LoadingLayer } from './components/LoadingLayer'
import { RequirementSearch } from './components/RequirementSearch'
import { TemplateResults } from './components/TemplateResults'
import { components, templates } from './domain/mockData'
import {
  addDraftFrameFromTemplate,
  createDraftFromTemplate,
  duplicateDraftFrame,
  findFrameById,
  findNodeById,
  replaceDraftComponent
} from './domain/draft'
import { searchReplacementComponents, searchTemplates } from './domain/search'
import type { ComponentAsset, Draft, DraftFrame, DraftNode, LoadingState, PageTemplate, TemplateMatch } from './domain/types'

const initialRequirement = '基于 Zero MCP 组件搭建一个底部导航组件稿，展示普通形态 5个、4个、3个、2个'
const CANVAS_STAGE_GUTTER = 48
const MIN_VIEWPORT_SCALE = 0.25
const MAX_VIEWPORT_SCALE = 1.5
const VIEWPORT_ZOOM_STEP = 0.1

interface CanvasViewport {
  scale: number
  panX: number
  panY: number
}

const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))
const clampScale = (value: number) => Math.min(MAX_VIEWPORT_SCALE, Math.max(MIN_VIEWPORT_SCALE, value))

export function App() {
  const canvasStageRef = useRef<HTMLDivElement>(null)
  const draftRef = useRef<Draft | undefined>(undefined)
  const viewportScaleRef = useRef(1)
  const panStartRef = useRef<{
    pointerId: number
    pointerX: number
    pointerY: number
    panX: number
    panY: number
  } | undefined>(undefined)
  const [requirement, setRequirement] = useState(initialRequirement)
  const [matches, setMatches] = useState<TemplateMatch[]>(() => searchTemplates(initialRequirement, templates))
  const [selectedTemplate, setSelectedTemplate] = useState<PageTemplate | undefined>(matches[0]?.template)
  const [draft, setDraft] = useState<Draft | undefined>(() =>
    matches[0] ? createDraftFromTemplate(matches[0].template) : undefined
  )
  const [selectedFrameId, setSelectedFrameId] = useState<string | undefined>(() => draft?.frames[0]?.id)
  const [selectedNodeId, setSelectedNodeId] = useState<string | undefined>()
  const [componentQuery, setComponentQuery] = useState('更强运营感')
  const [loading, setLoading] = useState<LoadingState>({
    stage: 'idle',
    message: ''
  })
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 })
  const [viewport, setViewport] = useState<CanvasViewport>({
    scale: 1,
    panX: 0,
    panY: 0
  })
  const [isPanning, setIsPanning] = useState(false)

  useEffect(() => {
    draftRef.current = draft
  }, [draft])

  useEffect(() => {
    viewportScaleRef.current = viewport.scale
  }, [viewport.scale])

  useEffect(() => {
    const stage = canvasStageRef.current
    if (!stage) return

    const updateSize = () => {
      const rect = stage.getBoundingClientRect()
      setStageSize({ width: rect.width, height: rect.height })
    }

    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(stage)
    window.addEventListener('resize', updateSize)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateSize)
    }
  }, [])

  const selectedFrame = useMemo(
    () => (draft && selectedFrameId ? findFrameById(draft, selectedFrameId) : undefined),
    [draft, selectedFrameId]
  )

  const selectedNode = useMemo(
    () => (selectedFrame && selectedNodeId ? findNodeById(selectedFrame.nodes, selectedNodeId) : undefined),
    [selectedFrame, selectedNodeId]
  )

  const replacementMatches = useMemo(() => {
    if (!selectedNode || !draft) return []
    return searchReplacementComponents(componentQuery, selectedNode, components, draft.templateId)
  }, [componentQuery, selectedNode, draft])

  const fitScale = useMemo(() => {
    if (!draft || !stageSize.width || !stageSize.height) return 1

    const availableWidth = Math.max(stageSize.width - CANVAS_STAGE_GUTTER, draft.workspace.width * MIN_VIEWPORT_SCALE)
    const availableHeight = Math.max(stageSize.height - CANVAS_STAGE_GUTTER, draft.workspace.height * 0.5)
    return clampScale(Math.min(1, availableWidth / draft.workspace.width, availableHeight / draft.workspace.height))
  }, [draft, stageSize])

  useEffect(() => {
    setViewport({ scale: fitScale, panX: 0, panY: 0 })
  }, [draft?.id, draft?.frames.length, fitScale])

  const runWithLoading = async (state: LoadingState, action: () => void | Promise<void>) => {
    setLoading(state)
    await sleep(360)
    await action()
    await sleep(160)
    setLoading({ stage: 'idle', message: '' })
  }

  const setViewportScale = (scale: number) => {
    setViewport((current) => ({
      ...current,
      scale: clampScale(scale)
    }))
  }

  useEffect(() => {
    const stage = canvasStageRef.current
    if (!stage) return

    const handleWheel = (event: WheelEvent) => {
      if (!draftRef.current) return

      event.preventDefault()
      event.stopPropagation()
      const zoomFactor = Math.exp(-event.deltaY * 0.001)
      setViewportScale(viewportScaleRef.current * zoomFactor)
    }

    stage.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      stage.removeEventListener('wheel', handleWheel)
    }
  }, [])

  useEffect(() => {
    const stage = canvasStageRef.current
    if (!stage) return

    const handleKeyDown = (event: KeyboardEvent) => {
      const isBrowserZoomShortcut = (event.metaKey || event.ctrlKey) && ['+', '-', '=', '0'].includes(event.key)
      if (!isBrowserZoomShortcut || !stage.matches(':hover')) return

      event.preventDefault()
      event.stopPropagation()

      if (event.key === '0') {
        setViewport({ scale: 1, panX: 0, panY: 0 })
        return
      }

      const direction = event.key === '-' ? -1 : 1
      setViewportScale(viewportScaleRef.current + direction * VIEWPORT_ZOOM_STEP)
    }

    window.addEventListener('keydown', handleKeyDown, { capture: true })

    return () => {
      window.removeEventListener('keydown', handleKeyDown, { capture: true })
    }
  }, [])

  const handleFitViewport = () => {
    setViewport({ scale: fitScale, panX: 0, panY: 0 })
  }

  const handleActualSize = () => {
    setViewport({ scale: 1, panX: 0, panY: 0 })
  }

  const canStartPanning = (target: EventTarget | null) => {
    if (!(target instanceof HTMLElement)) return false
    return !target.closest('button, input, textarea, .draft-frame')
  }

  const handleStagePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !canStartPanning(event.target)) return

    panStartRef.current = {
      pointerId: event.pointerId,
      pointerX: event.clientX,
      pointerY: event.clientY,
      panX: viewport.panX,
      panY: viewport.panY
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsPanning(true)
  }

  const handleStagePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = panStartRef.current
    if (!start || start.pointerId !== event.pointerId) return

    setViewport((current) => ({
      ...current,
      panX: start.panX + event.clientX - start.pointerX,
      panY: start.panY + event.clientY - start.pointerY
    }))
  }

  const stopPanning = (event: React.PointerEvent<HTMLDivElement>) => {
    if (panStartRef.current?.pointerId !== event.pointerId) return

    panStartRef.current = undefined
    event.currentTarget.releasePointerCapture(event.pointerId)
    setIsPanning(false)
  }

  const handleSearch = async () => {
    await runWithLoading({ stage: 'template_matching', message: '正在匹配完整页面模板' }, () => {
      const nextMatches = searchTemplates(requirement, templates)
      setMatches(nextMatches)
      setSelectedTemplate(nextMatches[0]?.template)
      const nextDraft = nextMatches[0] ? createDraftFromTemplate(nextMatches[0].template) : undefined
      setDraft(nextDraft)
      setSelectedFrameId(nextDraft?.frames[0]?.id)
      setSelectedNodeId(undefined)
    })
  }

  const handleSelectTemplate = async (template: PageTemplate) => {
    await runWithLoading({ stage: 'draft_hydrating', message: '正在拼接组件化稿件' }, () => {
      const nextDraft = createDraftFromTemplate(template)
      setSelectedTemplate(template)
      setDraft(nextDraft)
      setSelectedFrameId(nextDraft.frames[0]?.id)
      setSelectedNodeId(undefined)
    })
  }

  const handleSelectFrame = (frame: DraftFrame) => {
    setSelectedFrameId(frame.id)
    setSelectedNodeId(undefined)
  }

  const handleSelectNode = (frame: DraftFrame, node: DraftNode) => {
    setSelectedFrameId(frame.id)
    setSelectedNodeId(node.id)
  }

  const handleRecommend = async () => {
    if (!selectedNode) return
    await runWithLoading(
      {
        stage: 'component_recommending',
        targetFrameId: selectedFrameId,
        targetNodeId: selectedNode.id,
        message: '正在检索同类组件'
      },
      () => undefined
    )
  }

  const handleReplace = async (component: ComponentAsset) => {
    if (!draft || !selectedFrame || !selectedNode) return

    await runWithLoading(
      {
        stage: 'component_replacing',
        targetFrameId: selectedFrame.id,
        targetNodeId: selectedNode.id,
        message: '正在应用替换并调整布局'
      },
      () => {
        const nextDraft = replaceDraftComponent(draft, selectedFrame.id, selectedNode.id, component)
        setDraft(nextDraft)
        setSelectedFrameId(selectedFrame.id)
        setSelectedNodeId(selectedNode.id)
      }
    )
  }

  const handleAddFrame = async () => {
    if (!draft || !selectedTemplate) return

    await runWithLoading({ stage: 'draft_hydrating', message: '正在新建编辑区' }, () => {
      const nextDraft = addDraftFrameFromTemplate(draft, selectedTemplate)
      setDraft(nextDraft)
      setSelectedFrameId(nextDraft.frames[nextDraft.frames.length - 1]?.id)
      setSelectedNodeId(undefined)
    })
  }

  const handleDuplicateFrame = async () => {
    if (!draft || !selectedFrame) return

    await runWithLoading({ stage: 'draft_hydrating', message: '正在复制当前编辑区' }, () => {
      const nextDraft = duplicateDraftFrame(draft, selectedFrame.id)
      setDraft(nextDraft)
      setSelectedFrameId(nextDraft.frames[nextDraft.frames.length - 1]?.id)
      setSelectedNodeId(undefined)
    })
  }

  return (
    <main className="app-shell">
      <section className="left-panel">
        <div className="brand-block">
          <div className="brand-mark">
            <BoxSelect size={22} />
          </div>
          <div>
            <h1>AI Design Tool</h1>
            <p>Zero MCP component template workbench</p>
          </div>
        </div>

        <RequirementSearch
          requirement={requirement}
          onRequirementChange={setRequirement}
          onSearch={handleSearch}
          loading={loading.stage === 'template_matching'}
        />

        <TemplateResults
          matches={matches}
          selectedTemplateId={selectedTemplate?.id}
          onSelectTemplate={handleSelectTemplate}
        />
      </section>

      <section className="workbench">
        <div className="workbench-header">
          <div>
            <span className="eyebrow">Componentized Draft</span>
            <h2>{draft?.name ?? '选择一个模板开始'}</h2>
          </div>
          <div className="status-pill">
            <Sparkles size={15} />
            {draft
              ? `${draft.frames.length} frames / ${draft.frames.reduce((count, frame) => count + frame.nodes.length, 0)} components`
              : 'No draft'}
          </div>
          <div className="workbench-actions">
            <button className="icon-action" type="button" onClick={handleFitViewport} disabled={!draft}>
              <Maximize2 size={15} />
              适配
            </button>
            <button className="icon-action compact" type="button" onClick={() => setViewportScale(viewport.scale - VIEWPORT_ZOOM_STEP)} disabled={!draft}>
              <Minus size={15} />
            </button>
            <button className="zoom-readout" type="button" onClick={handleActualSize} disabled={!draft}>
              {Math.round(viewport.scale * 100)}%
            </button>
            <button className="icon-action compact" type="button" onClick={() => setViewportScale(viewport.scale + VIEWPORT_ZOOM_STEP)} disabled={!draft}>
              <ZoomIn size={15} />
            </button>
            <button className="icon-action" type="button" onClick={handleAddFrame} disabled={!draft || !selectedTemplate}>
              <Plus size={15} />
              新建编辑区
            </button>
            <button className="icon-action" type="button" onClick={handleDuplicateFrame} disabled={!draft || !selectedFrame}>
              <Copy size={15} />
              复制当前
            </button>
          </div>
        </div>

        <div
          className={`canvas-stage ${isPanning ? 'panning' : ''}`}
          ref={canvasStageRef}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={stopPanning}
          onPointerCancel={stopPanning}
        >
          {draft ? (
            <div
              className="canvas-fit"
              style={{
                width: draft.workspace.width * viewport.scale,
                height: draft.workspace.height * viewport.scale
              }}
            >
              <div
                className="canvas-scale"
                style={{
                  width: draft.workspace.width,
                  height: draft.workspace.height,
                  transform: `translate(${viewport.panX}px, ${viewport.panY}px) scale(${viewport.scale})`
                }}
              >
                <Canvas
                  draft={draft}
                  selectedFrameId={selectedFrameId}
                  selectedNodeId={selectedNodeId}
                  loading={loading}
                  onSelectFrame={handleSelectFrame}
                  onSelectNode={handleSelectNode}
                />
                <LoadingLayer draft={draft} loading={loading} />
              </div>
            </div>
          ) : (
            <div className="empty-canvas">Search and choose a template to hydrate a componentized draft.</div>
          )}
        </div>
      </section>

      <ComponentPanel
        selectedFrame={selectedFrame}
        selectedNode={selectedNode}
        query={componentQuery}
        onQueryChange={setComponentQuery}
        matches={replacementMatches}
        operationCount={draft?.operations.length ?? 0}
        onRecommend={handleRecommend}
        onReplace={handleReplace}
        loading={loading}
      />
    </main>
  )
}
