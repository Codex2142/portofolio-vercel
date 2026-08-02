import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface GalleryImage {
  src: string
  caption: string
}

interface ImageGalleryProps {
  images: GalleryImage[]
  altPrefix?: string
}

export function ImageGallery({ images, altPrefix = '' }: ImageGalleryProps) {
  const [selected, setSelected] = useState<number | null>(null)

  useEffect(() => {
    if (selected === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
      if (e.key === 'ArrowRight') setSelected((s) => (s === null ? s : (s + 1) % images.length))
      if (e.key === 'ArrowLeft') setSelected((s) => (s === null ? s : (s - 1 + images.length) % images.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected, images.length])

  if (images.length === 0) return null

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img, i) => (
          <button
            key={img.src + i}
            onClick={() => setSelected(i)}
            className="group relative aspect-video overflow-hidden rounded-lg border border-border dark:border-gray-800"
            aria-label={`Open image: ${img.caption}`}
          >
            <img
              src={img.src}
              alt={`${altPrefix} ${img.caption}`}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="text-left text-sm text-white">{img.caption}</span>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="absolute right-4 top-4 rounded-full p-2 text-white hover:bg-white/10"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full p-2 text-white hover:bg-white/10"
              onClick={(e) => { e.stopPropagation(); setSelected((s) => (s === null ? s : (s - 1 + images.length) % images.length)) }}
              aria-label="Previous image"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-2 text-white hover:bg-white/10"
              onClick={(e) => { e.stopPropagation(); setSelected((s) => (s === null ? s : (s + 1) % images.length)) }}
              aria-label="Next image"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            <div className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <img
                src={images[selected].src}
                alt={images[selected].caption}
                className="max-h-[85vh] w-full rounded-lg object-contain"
              />
              <p className="mt-4 text-center text-sm text-white/80">{images[selected].caption}</p>
              <p className="mt-1 text-center text-xs text-white/50">
                {selected + 1} / {images.length} — use arrow keys
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
