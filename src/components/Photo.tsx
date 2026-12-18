import type { CSSProperties } from 'react'
import { media, type PhotoId } from '../data/media'

type Props = {
  id: PhotoId
  alt: string
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
  objectPosition?: string
}

export function Photo({
  id,
  alt,
  className,
  imgClassName,
  sizes = '100vw',
  priority = false,
  objectPosition,
}: Props) {
  const photo = media[id]
  const base = import.meta.env.BASE_URL
  const srcSet = (ext: string) =>
    photo.widths.map((width) => `${base}media/${id}-${width}.${ext} ${width}w`).join(', ')
  const largest = photo.widths[photo.widths.length - 1]
  const style: CSSProperties | undefined = objectPosition ? { objectPosition } : undefined

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={`${base}media/${id}-${largest}.jpg`}
        srcSet={srcSet('jpg')}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'low'}
        className={imgClassName}
        style={style}
      />
    </picture>
  )
}
