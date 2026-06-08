import type { ComponentAsset, ComponentCategory, PageTemplate } from './types'
import { zeroImportedComponents, zeroImportedTemplates } from './zeroImportedData'

const asset = (
  input: Omit<ComponentAsset, 'thumbnailUrl' | 'designSystem' | 'qualityScore'> & {
    color: string
    qualityScore?: number
  }
): ComponentAsset => ({
  ...input,
  designSystem: 'JD APP 15.0 Guideline',
  thumbnailUrl: `linear-gradient(135deg, ${input.color}, #ffffff)`,
  qualityScore: input.qualityScore ?? 80
})

export const categoryMappings: Record<ComponentCategory, string[]> = {
  tabbar: ['底部导航', '底导', 'tabbar', 'bottom nav', '导航栏'],
  'top-nav': ['顶部导航', 'top nav', 'navbar'],
  'search-bar': ['搜索', '搜索框', 'search'],
  banner: ['banner', '横幅', '营销图', '头图'],
  coupon: ['优惠券', '券', 'coupon'],
  'product-card': ['商品卡片', 'product card', 'sku'],
  'product-floor': ['商品楼层', '楼层', 'product floor', '瀑布流'],
  filter: ['筛选', 'filter'],
  sort: ['排序', 'sort'],
  'category-nav': ['分类导航', '金刚区', 'category'],
  'floating-action': ['浮层', '悬浮按钮', 'floating'],
  modal: ['弹窗', 'modal'],
  toast: ['toast', '提示'],
  'empty-state': ['空态', 'empty'],
  form: ['表单', 'form'],
  'button-group': ['按钮组', 'button'],
  icon: ['图标', 'icon'],
  badge: ['角标', 'badge', '红点']
}

const mockComponents: ComponentAsset[] = [
  asset({
    id: 'cmp_banner_promo',
    zeroComponentId: '11:301',
    relayNodeId: '10:1301',
    sourceName: 'mcp-组件-营销Banner/大促主视觉',
    level: '组件',
    family: '营销Banner',
    variant: '大促主视觉',
    category: 'banner',
    width: 375,
    height: 132,
    tags: ['banner', '大促', '营销', '主视觉'],
    description: '适合活动会场顶部的大促视觉 Banner。',
    color: '#ff3d57',
    qualityScore: 92
  }),
  asset({
    id: 'cmp_banner_daily',
    zeroComponentId: '11:302',
    relayNodeId: '10:1302',
    sourceName: 'mcp-组件-营销Banner/日常运营',
    level: '组件',
    family: '营销Banner',
    variant: '日常运营',
    category: 'banner',
    width: 375,
    height: 108,
    tags: ['banner', '运营', '日常'],
    description: '适合频道页和普通运营活动的轻量 Banner。',
    color: '#3c8cff',
    qualityScore: 84
  }),
  asset({
    id: 'cmp_coupon_stack',
    zeroComponentId: '11:401',
    relayNodeId: '10:1401',
    sourceName: 'mcp-组件-优惠券/双行强运营',
    level: '组件',
    family: '优惠券',
    variant: '双行强运营',
    category: 'coupon',
    width: 351,
    height: 96,
    tags: ['优惠券', '大促', '强运营', '双行'],
    description: '双行优惠券组件，适合促销活动中强化权益表达。',
    color: '#ff8a00',
    qualityScore: 90
  }),
  asset({
    id: 'cmp_coupon_single',
    zeroComponentId: '11:402',
    relayNodeId: '10:1402',
    sourceName: 'mcp-组件-优惠券/单行轻量',
    level: '组件',
    family: '优惠券',
    variant: '单行轻量',
    category: 'coupon',
    width: 351,
    height: 60,
    tags: ['优惠券', '单行', '轻量'],
    description: '单行优惠券组件，适合信息密度较低的运营页面。',
    color: '#ffd24d',
    qualityScore: 78
  }),
  asset({
    id: 'cmp_product_floor_double',
    zeroComponentId: '11:501',
    relayNodeId: '10:1501',
    sourceName: 'mcp-组件-商品楼层/双列商品',
    level: '组件',
    family: '商品楼层',
    variant: '双列商品',
    category: 'product-floor',
    width: 351,
    height: 286,
    tags: ['商品楼层', '双列', '商品卡片'],
    description: '双列商品楼层，适合活动会场主转化区域。',
    color: '#25b46b',
    qualityScore: 87
  }),
  asset({
    id: 'cmp_product_floor_filter',
    zeroComponentId: '11:502',
    relayNodeId: '10:1502',
    sourceName: 'mcp-组件-商品楼层/带筛选栏',
    level: '组件',
    family: '商品楼层',
    variant: '带筛选栏',
    category: 'product-floor',
    width: 351,
    height: 332,
    tags: ['商品楼层', '筛选', '双列', '商品'],
    description: '带筛选栏的商品楼层，适合需要细分导购的场景。',
    color: '#0aa384',
    qualityScore: 91
  }),
  asset({
    id: 'cmp_tabbar_5',
    zeroComponentId: '11:151',
    relayNodeId: '10:6810',
    sourceName: 'mcp-组件-普通形态/5个',
    level: '组件',
    family: '普通形态',
    variant: '5个',
    category: 'tabbar',
    width: 375,
    height: 69,
    tags: ['tabbar', '底部导航', '5坑位'],
    description: '底部导航栏，5 个坑位。',
    color: '#202636',
    qualityScore: 86
  }),
  asset({
    id: 'cmp_tabbar_promo',
    zeroComponentId: '11:185',
    relayNodeId: '10:6820',
    sourceName: 'mcp-组件-普通形态/大促灵动岛',
    level: '组件',
    family: '普通形态',
    variant: '大促灵动岛',
    category: 'tabbar',
    width: 375,
    height: 70,
    tags: ['tabbar', '底部导航', '大促', '灵动岛'],
    description: '带大促灵动岛的底部导航栏。',
    color: '#5e4bff',
    qualityScore: 89
  }),
  asset({
    id: 'cmp_search_compact',
    zeroComponentId: '11:601',
    relayNodeId: '10:1601',
    sourceName: 'mcp-组件-搜索框/紧凑',
    level: '组件',
    family: '搜索框',
    variant: '紧凑',
    category: 'search-bar',
    width: 351,
    height: 44,
    tags: ['搜索', '搜索框', '紧凑'],
    description: '紧凑搜索框，适合页面顶部。',
    color: '#d8e2ff',
    qualityScore: 75
  })
]

const byId = (id: string) => {
  const found = components.find((component) => component.id === id)
  if (!found) {
    throw new Error(`Missing component asset: ${id}`)
  }
  return found
}

const node = (
  id: string,
  componentId: string,
  x: number,
  y: number,
  width?: number,
  height?: number
) => {
  const component = byId(componentId)
  return {
    id,
    type: 'component_instance' as const,
    componentAssetId: component.id,
    zeroComponentId: component.zeroComponentId,
    relayNodeId: component.relayNodeId,
    componentName: component.family,
    family: component.family,
    variant: component.variant,
    category: component.category,
    bounds: {
      x,
      y,
      width: width ?? component.width,
      height: height ?? component.height
    },
    props: {},
    thumbnailUrl: component.thumbnailUrl,
    tags: component.tags,
    children: []
  }
}

export const components: ComponentAsset[] = [...zeroImportedComponents, ...mockComponents]

export const templates: PageTemplate[] = [
  ...zeroImportedTemplates,
  {
    id: 'template_promo_home',
    name: '大促活动会场页',
    pageType: 'promo_page',
    relayFileKey: 'relay_file_promo',
    relayNodeId: '10:9001',
    screenshotUrl: 'linear-gradient(160deg, #fff5f0, #ffe4e9 50%, #ffffff)',
    businessTags: ['大促', '活动会场', '促销', '优惠券', '商品楼层'],
    componentTags: ['banner', 'coupon', 'product-floor', 'tabbar'],
    description: '用于大促活动承接，包含强运营 Banner、优惠券、商品楼层和底部导航。',
    qualityScore: 94,
    componentTree: {
      canvas: { width: 375, height: 812 },
      nodes: [
        node('node_banner', 'cmp_banner_promo', 0, 0),
        node('node_coupon', 'cmp_coupon_single', 12, 148),
        node('node_floor', 'cmp_product_floor_double', 12, 224),
        node('node_tabbar', 'cmp_tabbar_5', 0, 743)
      ]
    }
  },
  {
    id: 'template_channel_daily',
    name: '频道运营首页',
    pageType: 'channel_page',
    relayFileKey: 'relay_file_channel',
    relayNodeId: '10:9002',
    screenshotUrl: 'linear-gradient(160deg, #f4f8ff, #e7efff 55%, #ffffff)',
    businessTags: ['频道页', '运营', '导购', '搜索'],
    componentTags: ['search-bar', 'banner', 'product-floor', 'tabbar'],
    description: '适合日常频道运营，顶部搜索、轻量运营 Banner 和商品导购楼层。',
    qualityScore: 86,
    componentTree: {
      canvas: { width: 375, height: 812 },
      nodes: [
        node('node_search', 'cmp_search_compact', 12, 12),
        node('node_banner', 'cmp_banner_daily', 0, 72),
        node('node_floor', 'cmp_product_floor_double', 12, 204),
        node('node_tabbar', 'cmp_tabbar_5', 0, 743)
      ]
    }
  },
  {
    id: 'template_coupon_focus',
    name: '优惠券权益页',
    pageType: 'coupon_page',
    relayFileKey: 'relay_file_coupon',
    relayNodeId: '10:9003',
    screenshotUrl: 'linear-gradient(160deg, #fff8df, #ffedb8 55%, #ffffff)',
    businessTags: ['优惠券', '权益', '促销', '会员'],
    componentTags: ['coupon', 'banner', 'product-floor'],
    description: '突出优惠券和权益承接，适合会员权益、促销券包和活动承接。',
    qualityScore: 82,
    componentTree: {
      canvas: { width: 375, height: 812 },
      nodes: [
        node('node_banner', 'cmp_banner_daily', 0, 0),
        node('node_coupon', 'cmp_coupon_stack', 12, 132),
        node('node_floor', 'cmp_product_floor_filter', 12, 252),
        node('node_tabbar', 'cmp_tabbar_5', 0, 743)
      ]
    }
  }
]
