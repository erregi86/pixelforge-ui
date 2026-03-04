import React from 'react'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Variante di stile della badge
   */
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'lime' | 'lavender' | 'sky' | 'peach' | 'mint'
  /**
   * Dimensione della badge
   */
  size?: 'sm' | 'md' | 'lg'
  /**
   * Se la badge è dismissible (ha una X)
   */
  dismissible?: boolean
  /**
   * Callback quando la badge viene dismessa
   */
  onDismiss?: () => void
}

/**
 * Badge Component
 * 
 * Piccola etichetta retro-future con supporto a varianti colore e dimensioni.
 * 
 * @example
 * ```tsx
 * <Badge>Active</Badge>
 * <Badge variant="success">Completed</Badge>
 * <Badge variant="error" dismissible onDismiss={() => {}}>Alert</Badge>
 * ```
 */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = 'default',
      size = 'md',
      dismissible = false,
      onDismiss,
      children,
      className = '',
      ...props
    },
    ref
  ) => {
    const sizeStyles = {
      sm: 'px-2 py-1 text-xs',
      md: 'px-3 py-1.5 text-sm',
      lg: 'px-4 py-2 text-base',
    }

    const variantStyles = {
      default: `
        bg-pixelforge-light dark:bg-pixelforge-dark
        text-pixelforge-black dark:text-pixelforge-white
        border-pixelforge-darkLime dark:border-pixelforge-lime
      `,
      lime: `
        bg-pixelforge-lime text-pixelforge-black
        border-pixelforge-darkLime dark:bg-pixelforge-darkLime dark:text-pixelforge-white dark:border-pixelforge-lime
      `,
      lavender: `
        bg-pixelforge-lavender text-pixelforge-black
        border-pixelforge-darkLavender dark:bg-pixelforge-darkLavender dark:text-pixelforge-white dark:border-pixelforge-lavender
      `,
      sky: `
        bg-pixelforge-sky text-pixelforge-black
        border-pixelforge-darkSky dark:bg-pixelforge-darkSky dark:text-pixelforge-white dark:border-pixelforge-sky
      `,
      peach: `
        bg-pixelforge-peach text-pixelforge-black
        border-pixelforge-darkPeach dark:bg-pixelforge-darkPeach dark:text-pixelforge-white dark:border-pixelforge-peach
      `,
      mint: `
        bg-pixelforge-mint text-pixelforge-black
        border-pixelforge-darkMint dark:bg-pixelforge-darkMint dark:text-pixelforge-white dark:border-pixelforge-mint
      `,
      success: `
        bg-pixelforge-success/20 text-pixelforge-success
        border-pixelforge-success dark:bg-pixelforge-success/10 dark:text-pixelforge-success/80
      `,
      warning: `
        bg-pixelforge-warning/20 text-pixelforge-warning
        border-pixelforge-warning dark:bg-pixelforge-warning/10 dark:text-pixelforge-warning/80
      `,
      error: `
        bg-pixelforge-error/20 text-pixelforge-error
        border-pixelforge-error dark:bg-pixelforge-error/10 dark:text-pixelforge-error/80
      `,
      info: `
        bg-pixelforge-sky/20 text-pixelforge-sky
        border-pixelforge-sky dark:bg-pixelforge-sky/10 dark:text-pixelforge-sky/80
      `,
    }

    return (
      <span
        ref={ref}
        className={`
          inline-flex items-center gap-2
          font-pixel text-xs
          border-2
          rounded-px-sm
          whitespace-nowrap
          transition-all duration-200
          ${sizeStyles[size]}
          ${variantStyles[variant]}
          ${className}
        `}
        {...props}
      >
        {children}
        {dismissible && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDismiss?.()
            }}
            className="ml-1 font-bold hover:opacity-70 transition-opacity"
            aria-label="Dismiss"
          >
            ✕
          </button>
        )}
      </span>
    )
  }
)

Badge.displayName = 'Badge'
