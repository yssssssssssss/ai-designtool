import { describe, expect, it } from 'vitest'
import { components, templates } from './mockData'
import {
  addDraftFrameFromTemplate,
  createDraftFromTemplate,
  duplicateDraftFrame,
  findNodeAtPoint,
  replaceDraftComponent
} from './draft'
import { searchReplacementComponents, searchTemplates } from './search'

const promoTemplate = () => {
  const template = templates.find((item) => item.id === 'template_promo_home')
  if (!template) {
    throw new Error('Missing template_promo_home fixture')
  }
  return template
}

describe('template search', () => {
  it('ranks promo templates for promotion requirements', () => {
    const results = searchTemplates('需要一个大促活动会场，有优惠券和商品楼层', templates)

    expect(results[0].template.id).toBe('template_promo_home')
    expect(results[0].reasons.join(' ')).toContain('命中业务标签')
  })

  it('includes a real Zero MCP template built from imported components', () => {
    const template = templates.find((item) => item.id === 'template_zero_tabbar')

    expect(template).toBeDefined()
    expect(template?.componentTree.nodes).toHaveLength(4)
    expect(template?.componentTree.nodes.every((node) => node.componentAssetId.startsWith('zero_'))).toBe(true)
    expect(template?.componentTree.nodes.every((node) => node.thumbnailUrl.endsWith('.preview.svg'))).toBe(true)
    expect(template?.componentTree.nodes.every((node) => node.rawScreenshotUrl?.endsWith('.raw.png'))).toBe(true)
  })
})

describe('draft hit testing', () => {
  it('selects the smallest component at a click position', () => {
    const draft = createDraftFromTemplate(promoTemplate())
    const hit = findNodeAtPoint(draft.frames[0].nodes, 20, 160)

    expect(hit?.id).toBe('node_coupon')
  })
})

describe('component replacement', () => {
  it('only recommends components with the same category', () => {
    const draft = createDraftFromTemplate(promoTemplate())
    const selected = draft.frames[0].nodes.find((node) => node.id === 'node_coupon')
    expect(selected).toBeDefined()

    const results = searchReplacementComponents('更强运营感', selected!, components, draft.templateId)

    expect(results.length).toBeGreaterThan(0)
    expect(results.every((result) => result.component.category === 'coupon')).toBe(true)
  })

  it('replaces a component and pushes lower siblings when height changes', () => {
    const draft = createDraftFromTemplate(promoTemplate())
    const frame = draft.frames[0]
    const replacement = components.find((component) => component.id === 'cmp_coupon_stack')
    expect(replacement).toBeDefined()

    const nextDraft = replaceDraftComponent(draft, frame.id, 'node_coupon', replacement!, '2026-06-08T00:00:00Z')
    const nextFrame = nextDraft.frames[0]
    const coupon = nextFrame.nodes.find((node) => node.id === 'node_coupon')
    const floor = nextFrame.nodes.find((node) => node.id === 'node_floor')

    expect(coupon?.componentAssetId).toBe('cmp_coupon_stack')
    expect(coupon?.bounds.height).toBe(96)
    expect(floor?.bounds.y).toBe(260)
    expect(nextDraft.operations).toHaveLength(1)
    expect(nextDraft.operations[0].targetFrameId).toBe(frame.id)
    expect(nextDraft.operations[0].layoutDelta.heightDelta).toBe(36)
  })

  it('rejects cross-category replacement', () => {
    const draft = createDraftFromTemplate(promoTemplate())
    const frame = draft.frames[0]
    const tabbar = components.find((component) => component.id === 'cmp_tabbar_promo')
    expect(tabbar).toBeDefined()

    expect(() => replaceDraftComponent(draft, frame.id, 'node_coupon', tabbar!)).toThrow('Cannot replace coupon with tabbar')
  })

  it('adds and duplicates independent editable frames', () => {
    const draft = createDraftFromTemplate(promoTemplate())
    const withTemplateFrame = addDraftFrameFromTemplate(draft, promoTemplate())
    const withCopiedFrame = duplicateDraftFrame(withTemplateFrame, withTemplateFrame.frames[0].id)

    expect(withCopiedFrame.frames).toHaveLength(3)
    expect(withCopiedFrame.frames[1].x).toBeGreaterThan(withCopiedFrame.frames[0].x)
    expect(withCopiedFrame.frames[2].nodes[0]).not.toBe(withCopiedFrame.frames[0].nodes[0])
  })

  it('replaces a component only inside the target frame', () => {
    const draft = addDraftFrameFromTemplate(createDraftFromTemplate(promoTemplate()), promoTemplate())
    const targetFrame = draft.frames[1]
    const replacement = components.find((component) => component.id === 'cmp_coupon_stack')
    expect(replacement).toBeDefined()

    const nextDraft = replaceDraftComponent(draft, targetFrame.id, 'node_coupon', replacement!)

    expect(nextDraft.frames[0].nodes.find((node) => node.id === 'node_coupon')?.componentAssetId).toBe(
      'cmp_coupon_single'
    )
    expect(nextDraft.frames[1].nodes.find((node) => node.id === 'node_coupon')?.componentAssetId).toBe(
      'cmp_coupon_stack'
    )
  })
})
