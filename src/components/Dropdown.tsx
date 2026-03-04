import React, { useEffect, useRef, useState } from 'react'

export interface DropdownItem {
  /**
   * ID univoco dell'item
   */
  id: string
  /**
   * Label visualizzato
   */
  label: string | React.ReactNode
  /**
   * Se l'item è disabilitato
   */
  disabled?: boolean
  /**
   * Se è un separatore
   */
  divider?: boolean
  /**
   * Callback al click
   */
  onClick?: () => void
}

export interface DropdownProps {
  /**
   * Trigger element (il bottone che apre il dropdown)
   */
  trigger: React.ReactNode
  /**
   * Array di items del dropdown
   */
  items: DropdownItem[]
  /**
   * Se il dropdown è aperto
   */
  isOpen?: boolean
  /**
   * Callback quando l'apertura cambia
   */
  onOpenChange?: (isOpen: boolean) => void
  /**
   * Posizionamento del dropdown
   */
  placement?: 'top' | 'bottom' | 'left' | 'right'
}

/**
 * Dropdown Component
 * 
 * Menu a tendina retro-future con supporto a items, divider, e disabilitazione.
 * 
 * @example
 * ```tsx
 * <Dropdown
 *   trigger={<Button>Menu</Button>}
 *   items={[
 *     { id: '1', label: 'Edit', onClick: () => {} },
 *     { id: '2', label: 'Delete', onClick: () => {} },
 *     { id: '3', label: '', divider: true },
 *     { id: '4', label: 'Copy', onClick: () => {} },
 *   ]}
 * />
 * ```
 */
export const Dropdown: React.FC<DropdownProps> = ({
  trigger,
  items,
  isOpen: controlledIsOpen,
  onOpenChange,
  placement = 'bottom',
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false)
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen
  const triggerRef = useRef<HTMLDivElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Gestisce click fuori
  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (e: MouseEvent) => {
      if (
        triggerRef.current?.contains(e.target as Node) ||
        dropdownRef.current?.contains(e.target as Node)
      ) {
        return
      }
      handleClose()
    }

    window.addEventListener('mousedown', handleClickOutside)
    return () => window.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  // Gestisce ESC key
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const handleOpen = () => {
    const newState = !isOpen
    if (controlledIsOpen === undefined) {
      setInternalIsOpen(newState)
    }
    onOpenChange?.(newState)
  }

  const handleClose = () => {
    if (controlledIsOpen === undefined) {
      setInternalIsOpen(false)
    }
    onOpenChange?.(false)
  }

  const handleItemClick = (item: DropdownItem) => {
    if (item.disabled) return
    item.onClick?.()
    handleClose()
  }

  const placementStyles = {
    bottom: 'top-full mt-2',
    top: 'bottom-full mb-2',
    left: 'right-full mr-2',
    right: 'left-full ml-2',
  }

  return (
    <div className="relative inline-block">
      {/* Trigger */}
      <div
        ref={triggerRef}
        onClick={handleOpen}
        className="cursor-pointer"
      >
        {trigger}
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className={`
            absolute ${placementStyles[placement]}
            min-w-max
            bg-pixelforge-white dark:bg-pixelforge-dark
            border-2 border-pixelforge-darkLime dark:border-pixelforge-lime
            rounded-px-sm
            shadow-px-lg
            z-dropdown
            py-1
            animation-in fade-in zoom-in-95 duration-200
          `}
          role="menu"
        >
          {items.map((item, index) => {
            if (item.divider) {
              return (
                <div
                  key={item.id || `divider-${index}`}
                  className="h-px bg-pixelforge-darkLime/20 dark:bg-pixelforge-lime/20 my-1"
                  role="separator"
                />
              )
            }

            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item)}
                disabled={item.disabled}
                className={`
                  w-full text-left
                  px-4 py-2.5
                  font-mono text-sm
                  transition-colors duration-150
                  flex items-center gap-2
                  ${
                    item.disabled
                      ? 'opacity-50 cursor-not-allowed text-pixelforge-gray dark:text-pixelforge-gray/50'
                      : `
                        text-pixelforge-black dark:text-pixelforge-white
                        hover:bg-pixelforge-lime/20 dark:hover:bg-pixelforge-lime/40
                        active:bg-pixelforge-lime/30 dark:active:bg-pixelforge-lime/50
                      `
                  }
                `}
                role="menuitem"
              >
                {item.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

Dropdown.displayName = 'Dropdown'
