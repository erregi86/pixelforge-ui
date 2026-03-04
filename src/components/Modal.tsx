import React, { useEffect } from 'react'

export interface ModalProps {
  /**
   * Se il modal è aperto
   */
  isOpen: boolean
  /**
   * Callback quando il modal viene chiuso
   */
  onClose: () => void
  /**
   * Titolo del modal
   */
  title?: string | React.ReactNode
  /**
   * Se il modal può essere chiuso cliccando fuori
   */
  closeOnBackdropClick?: boolean
  /**
   * Se mostrare il bottone di chiusura (X)
   */
  showCloseButton?: boolean
  /**
   * Footer personalizzato del modal
   */
  footer?: React.ReactNode
  /**
   * Size del modal
   */
  size?: 'sm' | 'md' | 'lg'
  /**
   * Contenuto del modal
   */
  children: React.ReactNode
}

/**
 * Modal Component
 * 
 * Finestra modale retro-future con backdrop, chiusura, e supporto a size.
 * 
 * @example
 * ```tsx
 * const [isOpen, setIsOpen] = useState(false)
 * 
 * return (
 *   <>
 *     <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
 *     <Modal
 *       isOpen={isOpen}
 *       onClose={() => setIsOpen(false)}
 *       title="Confirm Action"
 *     >
 *       <p>Are you sure?</p>
 *     </Modal>
 *   </>
 * )
 * ```
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  closeOnBackdropClick = true,
  showCloseButton = true,
  footer,
  size = 'md',
  children,
}) => {
  // Gestisce l'ESC key per chiudere il modal
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    // Previeni lo scroll del body quando il modal è aperto
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const sizeStyles = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`
          fixed inset-0 z-modal
          bg-black/40 backdrop-blur-xs
          transition-opacity duration-200
          ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
        `}
        onClick={() => closeOnBackdropClick && onClose()}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className={`
          fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          z-modal w-11/12 ${sizeStyles[size]}
          bg-pixelforge-white dark:bg-pixelforge-dark
          border-2 border-pixelforge-darkLime dark:border-pixelforge-lime
          rounded-px
          shadow-lg
          transition-all duration-200
          ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}
        `}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between border-b-2 border-pixelforge-darkLime dark:border-pixelforge-lime/30 px-6 py-4">
            <h2 className="font-pixel text-lg text-pixelforge-black dark:text-pixelforge-white">
              {title}
            </h2>
            {showCloseButton && (
              <button
                onClick={onClose}
                className={`
                  text-2xl font-bold
                  text-pixelforge-black dark:text-pixelforge-white
                  hover:opacity-70
                  transition-opacity
                  p-1 -mr-2
                `}
                aria-label="Close modal"
              >
                ✕
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="px-6 py-6 max-h-[60vh] overflow-y-auto">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="border-t-2 border-pixelforge-darkLime dark:border-pixelforge-lime/30 px-6 py-4 bg-pixelforge-light/50 dark:bg-pixelforge-black/20">
            {footer}
          </div>
        )}
      </div>
    </>
  )
}

Modal.displayName = 'Modal'
