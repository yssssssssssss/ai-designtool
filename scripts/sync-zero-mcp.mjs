import fs from 'node:fs/promises'
import path from 'node:path'

const MCP_URL = process.env.ZERO_MCP_URL ?? 'http://127.0.0.1:27618/mcp'
const MAX_COMPONENTS = Number.parseInt(process.env.ZERO_MCP_IMPORT_LIMIT ?? '4', 10)
const ROOT = path.resolve(new URL('..', import.meta.url).pathname)
const OUT_DIR = path.join(ROOT, 'public', 'zero-components')
const TS_OUT = path.join(ROOT, 'src', 'domain', 'zeroImportedData.ts')

const postMcp = async (method, params, id) => {
  const response = await fetch(MCP_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream'
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id,
      method,
      params
    })
  })

  if (!response.ok) {
    throw new Error(`MCP HTTP ${response.status}: ${await response.text()}`)
  }

  const eventText = await response.text()
  const dataLine = eventText
    .split('\n')
    .find((line) => line.startsWith('data: '))

  if (!dataLine) {
    throw new Error(`MCP response did not include SSE data: ${eventText.slice(0, 200)}`)
  }

  const payload = JSON.parse(dataLine.slice('data: '.length))
  if (payload.error) {
    throw new Error(`MCP error: ${payload.error.message}`)
  }
  return payload.result
}

const callTool = (name, arguments_, id) =>
  postMcp('tools/call', { name, arguments: arguments_ }, id)

const readMcpComponents = async () => {
  const code = `
const results = []
for (const page of relay.root.children) {
  await relay.setCurrentPageAsync(page)
  page.findAll((node) => {
    if (String(node.name || '').startsWith('mcp-')) {
      results.push({
        id: node.id,
        name: node.name,
        type: node.type,
        x: node.x,
        y: node.y,
        width: node.width,
        height: node.height,
        pageName: page.name
      })
    }
    return false
  })
}
return results
`

  const result = await callTool(
    'use_design_script',
    {
      description: 'Read all mcp- component nodes for AI Design Tool import',
      code
    },
    100
  )
  const text = result.content?.find((item) => item.type === 'text')?.text
  if (!text) {
    throw new Error('No text content returned from use_design_script')
  }
  return JSON.parse(text)
}

const parseMcpName = (sourceName) => {
  const match = sourceName.match(/^mcp-([^-/]+)-(.+?)\/(.+)$/)
  if (!match) {
    return { level: '组件', family: sourceName, variant: '默认' }
  }
  return {
    level: match[1],
    family: match[2],
    variant: match[3]
  }
}

const inferCategory = (item) => {
  const combined = `${item.name} ${item.pageName}`.toLowerCase()
  if (combined.includes('tabbar') || combined.includes('底部导航') || combined.includes('底导')) return 'tabbar'
  if (combined.includes('灵动岛')) return 'floating-action'
  if (combined.includes('joy agent')) return 'floating-action'
  return 'tabbar'
}

const safeId = (nodeId) => nodeId.replace(/[^a-zA-Z0-9_-]/g, '_')

const readPngSize = async (filePath) => {
  const buffer = await fs.readFile(filePath)
  if (buffer.toString('ascii', 1, 4) !== 'PNG') {
    throw new Error(`Not a PNG file: ${filePath}`)
  }
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20)
  }
}

const escapeXml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

const writeScreenshot = async (nodeId, fileName, id) => {
  const target = path.join(OUT_DIR, fileName)
  try {
    await fs.access(target)
    return
  } catch {
    // Cache miss, fetch from Zero MCP.
  }

  const result = await callTool(
    'get_screenshot',
    {
      nodeId,
      contentsOnly: true
    },
    id
  )
  const image = result.content?.find((item) => item.type === 'image')
  if (!image?.data) {
    throw new Error(`No image data returned for ${nodeId}`)
  }

  await fs.writeFile(target, Buffer.from(image.data, 'base64'))
}

const writeNormalizedPreview = async ({ rawFileName, previewFileName, width, height }) => {
  const rawPath = path.join(OUT_DIR, rawFileName)
  const previewPath = path.join(OUT_DIR, previewFileName)
  const rawSize = await readPngSize(rawPath)
  const rawImageBase64 = await fs.readFile(rawPath, 'base64')
  const x = (width - rawSize.width) / 2
  const y = (height - rawSize.height) / 2

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <image href="data:image/png;base64,${rawImageBase64}" x="${x}" y="${y}" width="${rawSize.width}" height="${rawSize.height}" preserveAspectRatio="none" />
</svg>
`

  await fs.writeFile(previewPath, svg)
}

const toTsString = (value) => JSON.stringify(value, null, 2)

const main = async () => {
  await fs.mkdir(OUT_DIR, { recursive: true })

  const rawComponents = (await readMcpComponents())
    .filter((item) => String(item.name || '').startsWith('mcp-组件-'))
    .slice(0, MAX_COMPONENTS)
  const components = []

  for (const [index, item] of rawComponents.entries()) {
    const parsed = parseMcpName(item.name)
    const id = `zero_${safeId(item.id)}`
    const rawFileName = `${id}.raw.png`
    const previewFileName = `${id}.preview.svg`
    await writeScreenshot(item.id, rawFileName, 200 + index)
    await writeNormalizedPreview({
      rawFileName,
      previewFileName,
      width: Math.round(item.width),
      height: Math.round(item.height)
    })

    components.push({
      id,
      zeroComponentId: item.id,
      relayNodeId: item.id,
      sourceName: item.name,
      level: parsed.level,
      family: parsed.family,
      variant: parsed.variant,
      category: inferCategory(item),
      designSystem: item.pageName,
      thumbnailUrl: `/zero-components/${previewFileName}`,
      rawScreenshotUrl: `/zero-components/${rawFileName}`,
      tags: [parsed.family, parsed.variant, inferCategory(item), item.pageName].filter(Boolean),
      description: `${item.pageName} 中的 ${item.name}`,
      width: Math.round(item.width),
      height: Math.round(item.height),
      qualityScore: 88,
      sourcePageName: item.pageName,
      sourceType: item.type
    })
  }

  const componentIds = components.filter((item) => item.level === '组件').slice(0, 4)
  const nodes = componentIds.map((component, index) => ({
    id: `node_zero_${index + 1}`,
    type: 'component_instance',
    componentAssetId: component.id,
    zeroComponentId: component.zeroComponentId,
    relayNodeId: component.relayNodeId,
    componentName: component.family,
    family: component.family,
    variant: component.variant,
    category: component.category,
    bounds: {
      x: 0,
      y: 506 + index * 76,
      width: 375,
      height: component.height
    },
    props: {},
    thumbnailUrl: component.thumbnailUrl,
    rawScreenshotUrl: component.rawScreenshotUrl,
    tags: component.tags,
    children: []
  }))

  const template = {
    id: 'template_zero_tabbar',
    name: 'Zero MCP 底部导航组件稿',
    pageType: 'component_template',
    relayFileKey: 'current-zero-mcp-file',
    relayNodeId: rawComponents[0]?.id ?? 'unknown',
    screenshotUrl: componentIds[0]?.thumbnailUrl ?? '/zero-components/zero_11_151.preview.svg',
    businessTags: ['底部导航', '组件稿', 'Zero MCP', 'Relay'],
    componentTags: ['tabbar', 'floating-action', 'mcp'],
    description: '从当前 Zero MCP / Relay 文件实际导入的底部导航组件模板。',
    qualityScore: 96,
    componentTree: {
      canvas: { width: 375, height: 842 },
      nodes
    }
  }

  const ts = `import type { ComponentAsset, PageTemplate } from './types'

export const zeroImportedComponents = ${toTsString(components)} satisfies Array<ComponentAsset & { sourcePageName?: string; sourceType?: string }>

export const zeroImportedTemplates = [${toTsString(template)}] satisfies PageTemplate[]
`

  await fs.writeFile(TS_OUT, ts)
  console.log(`Imported ${components.length} Zero MCP components`)
  console.log(`Wrote ${path.relative(ROOT, TS_OUT)}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
