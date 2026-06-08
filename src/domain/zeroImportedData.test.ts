import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { zeroImportedComponents, zeroImportedTemplates } from './zeroImportedData'

describe('Zero MCP imported previews', () => {
  it('uses self-contained normalized previews for canvas rendering', () => {
    const template = zeroImportedTemplates.find((item) => item.id === 'template_zero_tabbar')
    expect(template).toBeDefined()

    for (const component of zeroImportedComponents) {
      expect(component.thumbnailUrl).toMatch(/\.preview\.svg$/)
      expect(component.rawScreenshotUrl).toMatch(/\.raw\.png$/)

      const svgPath = join(process.cwd(), 'public', component.thumbnailUrl)
      const svg = readFileSync(svgPath, 'utf8')

      expect(svg).toContain(`width="${component.width}"`)
      expect(svg).toContain(`height="${component.height}"`)
      expect(svg).toContain('data:image/png;base64,')
      expect(svg).not.toContain('.raw.png')
    }

    expect(template?.componentTree.nodes.every((node) => node.thumbnailUrl.endsWith('.preview.svg'))).toBe(true)
  })
})
