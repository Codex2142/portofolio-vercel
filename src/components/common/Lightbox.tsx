import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export interface LightboxImage {
  src: string
  caption?: string
}

interface LightboxProps {
  open: boolean
  image: LightboxImage | null
  onClose: () => void
}

export function Lightbox({ open, image, onClose }: LightboxProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-4 top-4 rounded-full p-2 text-white hover:bg-white/10"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="max-h-[88vh] max-w-5xl overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <img
              src={image.src}
              alt={image.caption ?? 'Image'}
              className="max-h-[85vh] w-full rounded-lg object-contain"
            />
            {image.caption && (
              <p className="mt-4 text-center text-sm text-white/80">{image.caption}</p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}