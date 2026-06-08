export type ComponentCategory =
  | 'tabbar'
  | 'top-nav'
  | 'search-bar'
  | 'banner'
  | 'coupon'
  | 'product-card'
  | 'product-floor'
  | 'filter'
  | 'sort'
  | 'category-nav'
  | 'floating-action'
  | 'modal'
  | 'toast'
  | 'empty-state'
  | 'form'
  | 'button-group'
  | 'icon'
  | 'badge'

export interface Bounds {
  x: number
  y: number
  width: number
  height: number
}

export interface ComponentAsset {
  id: string
  zeroComponentId: string
  relayNodeId: string
  sourceName: string
  level: '原子' | '组件'
  family: string
  variant: string
  category: ComponentCategory
  designSystem: string
  sourceTemplateId?: string
  thumbnailUrl: string
  rawScreenshotUrl?: string
  tags: string[]
  description: string
  width: number
  height: number
  qualityScore: number
}

export interface DraftNode {
  id: string
  type: 'component_instance'
  componentAssetId: string
  zeroComponentId: string
  relayNodeId: string
  componentName: string
  family: string
  variant: string
  category: ComponentCategory
  bounds: Bounds
  props: Record<string, string | number | boolean>
  thumbnailUrl: string
  rawScreenshotUrl?: string
  tags: string[]
  children: DraftNode[]
}

export interface ComponentTree {
  canvas: {
    width: number
    height: number
  }
  nodes: DraftNode[]
}

export interface DraftFrame {
  id: string
  name: string
  x: number
  y: number
  canvas: ComponentTree['canvas']
  nodes: DraftNode[]
}

export interface PageTemplate {
  id: string
  name: string
  pageType: string
  relayFileKey: string
  relayNodeId: string
  screenshotUrl: string
  businessTags: string[]
  componentTags: string[]
  description: string
  qualityScore: number
  componentTree: ComponentTree
}

export interface TemplateMatch {
  template: PageTemplate
  score: number
  reasons: string[]
  matchedTerms: string[]
}

export interface ComponentMatch {
  component: ComponentAsset
  score: number
  reasons: string[]
}

export interface Draft {
  id: string
  templateId: string
  name: string
  workspace: {
    width: number
    height: number
  }
  frames: DraftFrame[]
  operations: DraftOperation[]
}

export interface DraftOperation {
  id: string
  draftId: string
  type: 'replace_component'
  targetFrameId: string
  targetNodeId: string
  before: {
    componentAssetId: string
    bounds: Bounds
  }
  after: {
    componentAssetId: string
    bounds: Bounds
  }
  layoutDelta: {
    heightDelta: number
    affectedNodeIds: string[]
  }
  createdAt: string
}

export type LoadingStage =
  | 'idle'
  | 'template_matching'
  | 'template_loading'
  | 'draft_hydrating'
  | 'component_thumbnail_loading'
  | 'component_recommending'
  | 'component_replacing'
  | 'layout_adapting'
  | 'draft_saving'

export interface LoadingState {
  stage: LoadingStage
  targetFrameId?: string
  targetNodeId?: string
  message: string
}
