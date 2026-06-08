import type { CSSProperties } from 'react'

const isImageSource = (source: string) => /^(\/|https?:\/\/|data:image\/)/.test(source)

export const visualStyle = (source: string): CSSProperties => {
  if (isImageSource(source)) {
    return {
      backgroundImage: `url("${source}")`,
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'contain'
    }
  }

  return { background: source }
}
