import type { Bounds, ComponentAsset, Draft, DraftFrame, DraftNode, DraftOperation, PageTemplate } from './types'

const FRAME_GAP = 48

const cloneNode = (node: DraftNode): DraftNode => ({
  ...node,
  bounds: { ...node.bounds },
  props: { ...node.props },
  tags: [...node.tags],
  children: node.children.map(cloneNode)
})

const flattenNodes = (nodes: DraftNode[]): DraftNode[] =>
  nodes.flatMap((node) => [node, ...flattenNodes(node.children)])

const containsPoint = (bounds: Bounds, x: number, y: number) =>
  x >= bounds.x && x <= bounds.x + bounds.width && y >= bounds.y && y <= bounds.y + bounds.height

const area = (bounds: Bounds) => bounds.width * bounds.height

const createFrame = (template: PageTemplate, index: number): DraftFrame => ({
  id: `frame_${template.id}_${index + 1}`,
  name: index === 0 ? template.name : `${template.name} ${index + 1}`,
  x: index * (template.componentTree.canvas.width + FRAME_GAP),
  y: 0,
  canvas: { ...template.componentTree.canvas },
  nodes: template.componentTree.nodes.map(cloneNode)
})

const updateWorkspaceSize = (frames: DraftFrame[]) => {
  const width = Math.max(...frames.map((frame) => frame.x + frame.canvas.width), 0)
  const height = Math.max(...frames.map((frame) => frame.y + frame.canvas.height), 0)
  return { width, height }
}

export const createDraftFromTemplate = (template: PageTemplate): Draft => {
  const frame = createFrame(template, 0)

  return {
    id: `draft_${template.id}`,
    templateId: template.id,
    name: `${template.name} 草稿`,
    workspace: updateWorkspaceSize([frame]),
    frames: [frame],
    operations: []
  }
}

export const findNodeAtPoint = (nodes: DraftNode[], x: number, y: number): DraftNode | undefined => {
  const matches = flattenNodes(nodes).filter((node) => containsPoint(node.bounds, x, y))
  return matches.sort((left, right) => area(left.bounds) - area(right.bounds))[0]
}

export const findNodeById = (nodes: DraftNode[], nodeId: string): DraftNode | undefined =>
  flattenNodes(nodes).find((node) => node.id === nodeId)

export const findFrameById = (draft: Draft, frameId: string): DraftFrame | undefined =>
  draft.frames.find((frame) => frame.id === frameId)

export const addDraftFrameFromTemplate = (draft: Draft, template: PageTemplate): Draft => {
  const nextFrame = createFrame(template, draft.frames.length)
  const frames = [...draft.frames, nextFrame]

  return {
    ...draft,
    frames,
    workspace: updateWorkspaceSize(frames)
  }
}

export const duplicateDraftFrame = (draft: Draft, sourceFrameId: string): Draft => {
  const source = findFrameById(draft, sourceFrameId)
  if (!source) {
    throw new Error(`Cannot duplicate missing frame: ${sourceFrameId}`)
  }

  const nextFrame: DraftFrame = {
    ...source,
    id: `frame_${draft.templateId}_${draft.frames.length + 1}`,
    name: `${source.name} Copy`,
    x: draft.frames.length * (source.canvas.width + FRAME_GAP),
    y: 0,
    canvas: { ...source.canvas },
    nodes: source.nodes.map(cloneNode)
  }
  const frames = [...draft.frames, nextFrame]

  return {
    ...draft,
    frames,
    workspace: updateWorkspaceSize(frames)
  }
}

const replaceNode = (
  nodes: DraftNode[],
  targetNodeId: string,
  replacement: ComponentAsset
): { nodes: DraftNode[]; before?: DraftNode; after?: DraftNode; heightDelta: number } => {
  let before: DraftNode | undefined
  let after: DraftNode | undefined
  let heightDelta = 0

  const nextNodes = nodes.map((node) => {
    if (node.id !== targetNodeId) {
      return {
        ...node,
        bounds: before && node.bounds.y > before.bounds.y ? { ...node.bounds, y: node.bounds.y + heightDelta } : { ...node.bounds },
        children: node.children.map(cloneNode)
      }
    }

    before = cloneNode(node)
    heightDelta = replacement.height - node.bounds.height
    after = {
      ...node,
      componentAssetId: replacement.id,
      zeroComponentId: replacement.zeroComponentId,
      relayNodeId: replacement.relayNodeId,
      componentName: replacement.family,
      family: replacement.family,
      variant: replacement.variant,
      category: replacement.category,
      bounds: {
        ...node.bounds,
        width: node.bounds.width,
        height: replacement.height
      },
      thumbnailUrl: replacement.thumbnailUrl,
      rawScreenshotUrl: replacement.rawScreenshotUrl,
      tags: replacement.tags,
      children: node.children.map(cloneNode)
    }
    return after
  })

  return { nodes: nextNodes, before, after, heightDelta }
}

export const replaceDraftComponent = (
  draft: Draft,
  targetFrameId: string,
  targetNodeId: string,
  replacement: ComponentAsset,
  now = new Date().toISOString()
): Draft => {
  const targetFrame = findFrameById(draft, targetFrameId)
  if (!targetFrame) {
    throw new Error(`Cannot replace inside missing frame: ${targetFrameId}`)
  }

  const selected = findNodeById(targetFrame.nodes, targetNodeId)
  if (!selected) {
    throw new Error(`Cannot replace missing node: ${targetNodeId}`)
  }
  if (selected.category !== replacement.category) {
    throw new Error(`Cannot replace ${selected.category} with ${replacement.category}`)
  }

  const { nodes, before, after, heightDelta } = replaceNode(targetFrame.nodes, targetNodeId, replacement)
  if (!before || !after) {
    throw new Error(`Replacement did not produce before/after nodes for ${targetNodeId}`)
  }

  const affectedNodeIds = nodes
    .filter((node) => node.id !== targetNodeId && node.bounds.y > before.bounds.y)
    .map((node) => node.id)

  const operation: DraftOperation = {
    id: `op_${draft.operations.length + 1}`,
    draftId: draft.id,
    type: 'replace_component',
    targetFrameId,
    targetNodeId,
    before: {
      componentAssetId: before.componentAssetId,
      bounds: before.bounds
    },
    after: {
      componentAssetId: after.componentAssetId,
      bounds: after.bounds
    },
    layoutDelta: {
      heightDelta,
      affectedNodeIds
    },
    createdAt: now
  }

  const frames = draft.frames.map((frame) =>
    frame.id === targetFrameId
      ? {
          ...frame,
          canvas: {
            ...frame.canvas,
            height: Math.max(frame.canvas.height + Math.max(heightDelta, 0), frame.canvas.height)
          },
          nodes
        }
      : frame
  )

  return {
    ...draft,
    workspace: updateWorkspaceSize(frames),
    frames,
    operations: [...draft.operations, operation]
  }
}
