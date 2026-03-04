import React, { useEffect, useRef, useState } from 'react'

export interface TooltipProps {
  /**
   * Contenuto del tooltip
   */
  content: string | React.ReactNode
  /**
   * Elemento su cui mostrare il tooltip
   */
  children: React.ReactElement
  /**
   * Posizionamento del tooltip
   */
  placement?: 'top' | 'bottom' | 'left' | 'right'
  /**
   * Delay prima di mostrare il tooltip (ms)
   */
  delay?: number
  /**
   * Se il tooltip è disabilitato
   */
  disabled?: boolean
  /**
   * Tema del tooltip
   */
  variant?: 'default' | 'dark'
}

/**
 * Tooltip Component
 * 
 * Suggerimento che appare al passaggio del mouse, con supporto a placement e delay.
 * 
 * @example
 * ```tsx
 * <Tooltip content="This is helpful text" placement="top">
 *   <Button>Hover me</Button>
 * </Tooltip>
 * ```
 */
export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  placement = 'top',
  delay = 200,
  disabled = false,
  variant = 'default',
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [position, setPosition] = useState({ top: 0, left: 0 })
  const triggerRef = useRef<HTMLDivElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout>()

  const handleMouseEnter = () => {
    if (disabled) return

    timeoutRef.current = setTimeout(() => {
      setIsVisible(true)
      updatePosition()
    }, delay)
  }

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsVisible(false)
  }

  const updatePosition = () => {
    if (!triggerRef.current || !tooltipRef.current) return

    const triggerRect = triggerRef.current.getBoundingClientRect()
    const tooltipRect = tooltipRef.current.getBoundingClientRect()

    const offset = 8
    let top = 0
    let left = 0

    switch (placement) {
      case 'top':
        top = triggerRect.top - tooltipRect.height - offset
        left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2
        break
      case 'bottom':
        top = triggerRect.bottom + offset
        left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2
        break
      case 'left':
        top = triggerRect.top + (triggerRect.height - tooltipRect.height) / 2
        left = triggerRect.left - tooltipRect.width - offset
        break
      case 'right':
        top = triggerRect.top + (triggerRect.height - tooltipRect.height) / 2
        left = triggerRect.right + offset
        break
    }

    setPosition({ top, left })
  }

  // Aggiorna posizione quando diventa visibile
  useEffect(() => {
    if (isVisible) {
      updatePosition()
      const handleResize = () => updatePosition()
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }
  }, [isVisible, placement])

  // Cleanup timeout
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const variantStyles = {
    default: `
      bg-pixelforge-black dark:bg-pixelforge-white
      text-pixelforge-white dark:text-pixelforge-black
      border-2 border-pixelforge-darkLime
    `,
    dark: `
      bg-pixelforge-black/90 dark:bg-pixelforge-white/90
      text-pixelforge-white dark:text-pixelforge-black
      border-2 border-pixelforge-darkLime/50
      backdrop-blur-xs
    `,
  }

  return (
    <>
      {/* Trigger */}
      <div
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="inline-block"
      >
        {children}
      </div>

      {/* Tooltip */}
      {isVisible && (
        <div
          ref={tooltipRef}
          style={{
            position: 'fixed',
            top: `${position.top}px`,
            left: `${position.left}px`,
          }}
          className={`
            z-tooltip
            px-3 py-2
            font-mono text-xs
            rounded-px-sm
            shadow-px-lg
            whitespace-nowrap
            pointer-events-none
            transition-opacity duration-200
            ${variantStyles[variant]}
          `}
          role="tooltip"
        >
          {content}
          {/* Arrow */}
          <div
            className={`
              absolute w-2 h-2 bg-pixelforge-black dark:bg-pixelforge-white
              border-r-2 border-b-2 border-pixelforge-darkLime
              ${
                placement === 'top'
                  ? 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45'
                  : placement === 'bottom'
                    ? 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-45'
                    : placement === 'left'
                      ? 'right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rotate-[135deg]'
                      : 'left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 -rotate-[135deg]'
              }
            `}
          />
        </div>
      )}
    </>
  )
}

Tooltip.displayName = 'Tooltip'
