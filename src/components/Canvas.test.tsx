import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createDraftFromTemplate } from '../domain/draft'
import { templates } from '../domain/mockData'
import { Canvas } from './Canvas'

;(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const zeroTemplate = () => {
  const template = templates.find((item) => item.id === 'template_zero_tabbar')
  if (!template) {
    throw new Error('Missing template_zero_tabbar fixture')
  }
  return template
}

let root: ReturnType<typeof createRoot> | undefined
let container: HTMLDivElement | undefined

afterEach(() => {
  if (root) {
    act(() => {
      root?.unmount()
    })
  }
  container?.remove()
  root = undefined
  container = undefined
})

describe('Canvas', () => {
  it('renders component tiles as pure component previews without metadata text overlays', () => {
    const draft = createDraftFromTemplate(zeroTemplate())
    container = document.createElement('div')
    document.body.appendChild(container)
    root = createRoot(container)

    act(() => {
      root?.render(
        <Canvas
          draft={draft}
          selectedFrameId={draft.frames[0].id}
          loading={{ stage: 'idle', message: '' }}
          onSelectFrame={vi.fn()}
          onSelectNode={vi.fn()}
        />
      )
    })

    const firstTile = container.querySelector('.component-tile')

    expect(firstTile).not.toBeNull()
    expect(firstTile?.textContent).toBe('')
  })
})
