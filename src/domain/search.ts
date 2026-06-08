import type { ComponentAsset, ComponentMatch, DraftNode, PageTemplate, TemplateMatch } from './types'

const normalize = (value: string) => value.toLowerCase().trim()

const tokenize = (query: string): string[] => {
  const normalized = normalize(query)
  const asciiTerms = normalized.split(/[\s,，。；;、/]+/).filter(Boolean)
  const chineseTerms = normalized.match(/[\u4e00-\u9fa5]{2,}/g) ?? []
  return [...new Set([...asciiTerms, ...chineseTerms])]
}

const includesTerm = (value: string, term: string) => {
  const normalizedValue = normalize(value)
  return normalizedValue.includes(term) || term.includes(normalizedValue)
}

const scoreTextList = (items: string[], terms: string[], weight: number) => {
  let score = 0
  const matched: string[] = []

  for (const term of terms) {
    if (items.some((item) => includesTerm(item, term))) {
      score += weight
      matched.push(term)
    }
  }

  return { score, matched }
}

export const searchTemplates = (query: string, templates: PageTemplate[]): TemplateMatch[] => {
  const terms = tokenize(query)

  return templates
    .map((template) => {
      let score = template.qualityScore / 20
      const matchedTerms = new Set<string>()
      const reasons: string[] = []

      const pageType = scoreTextList([template.pageType], terms, 5)
      const business = scoreTextList(template.businessTags, terms, 4)
      const title = scoreTextList([template.name], terms, 3)
      const description = scoreTextList([template.description], terms, 2)
      const componentTags = scoreTextList(template.componentTags, terms, 2)

      for (const part of [pageType, business, title, description, componentTags]) {
        score += part.score
        part.matched.forEach((term) => matchedTerms.add(term))
      }

      if (business.matched.length) {
        reasons.push(`命中业务标签：${business.matched.join('、')}`)
      }
      if (componentTags.matched.length) {
        reasons.push(`包含组件能力：${componentTags.matched.join('、')}`)
      }
      if (title.matched.length || description.matched.length) {
        reasons.push('标题或描述与需求相符')
      }
      if (!reasons.length) {
        reasons.push('模板质量分较高，可作为候选起点')
      }

      return {
        template,
        score,
        reasons,
        matchedTerms: [...matchedTerms]
      }
    })
    .sort((left, right) => right.score - left.score)
    .slice(0, 5)
}

export const searchReplacementComponents = (
  query: string,
  selectedNode: DraftNode,
  components: ComponentAsset[],
  currentTemplateId: string
): ComponentMatch[] => {
  const terms = tokenize(query)

  return components
    .filter((component) => component.category === selectedNode.category)
    .filter((component) => component.id !== selectedNode.componentAssetId)
    .map((component) => {
      let score = 5 + component.qualityScore / 20
      const reasons = ['同 category，可安全替换']

      if (component.sourceTemplateId === currentTemplateId) {
        score += 4
        reasons.push('来自当前模板组件库')
      }

      const nameMatch = scoreTextList([component.family, component.variant, component.sourceName], terms, 3)
      const tagMatch = scoreTextList(component.tags, terms, 3)
      const descMatch = scoreTextList([component.description], terms, 2)
      const sizeCost = Math.abs(component.height - selectedNode.bounds.height) + Math.abs(component.width - selectedNode.bounds.width)

      score += nameMatch.score + tagMatch.score + descMatch.score

      if (sizeCost < 48) {
        score += 2
        reasons.push('尺寸适配成本低')
      }
      if (nameMatch.matched.length) {
        reasons.push(`名称命中：${nameMatch.matched.join('、')}`)
      }
      if (tagMatch.matched.length) {
        reasons.push(`标签命中：${tagMatch.matched.join('、')}`)
      }

      return { component, score, reasons }
    })
    .sort((left, right) => right.score - left.score)
    .slice(0, 5)
}
