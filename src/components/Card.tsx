import React from 'react'

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * Titolo della card
   */
  title?: string | React.ReactNode
  /**
   * Sottotitolo della card
   */
  subtitle?: string | React.ReactNode
  /**
   * Se la card ha uno sfondo interattivo
   */
  interactive?: boolean
  /**
   * Variant di colore della card
   */
  variant?: 'default' | 'lime' | 'lavender' | 'sky' | 'peach' | 'mint'
  /**
   * Header personalizzato della card
   */
  header?: React.ReactNode
  /**
   * Footer personalizzato della card
   */
  footer?: React.ReactNode
}

/**
 * Card Component
 * 
 * Contenitore retro-future con supporto a titolo, sottotitolo e varianti colore.
 * 
 * @example
 * ```tsx
 * <Card title="Player Stats" subtitle="Level 42">
 *   <p>HP: 100/100</p>
 * </Card>
 * 
 * <Card variant="lavender" interactive>
 *   <p>Click me!</p>
 * </Card>
 * ```
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      title,
      subtitle,
      interactive = false,
      variant = 'default',
      header,
      footer,
      children,
      className = '',
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      default: `
        bg-pixelforge-white dark:bg-pixelforge-dark
        border-pixelforge-darkLime dark:border-pixelforge-lime
      `,
      lime: `
        bg-pixelforge-lime/20 dark:bg-pixelforge-darkLime/20
        border-pixelforge-lime dark:border-pixelforge-lime
      `,
      lavender: `
        bg-pixelforge-lavender/20 dark:bg-pixelforge-darkLavender/20
        border-pixelforge-lavender dark:border-pixelforge-lavender
      `,
      sky: `
        bg-pixelforge-sky/20 dark:bg-pixelforge-darkSky/20
        border-pixelforge-sky dark:border-pixelforge-sky
      `,
      peach: `
        bg-pixelforge-peach/20 dark:bg-pixelforge-darkPeach/20
        border-pixelforge-peach dark:border-pixelforge-peach
      `,
      mint: `
        bg-pixelforge-mint/20 dark:bg-pixelforge-darkMint/20
        border-pixelforge-mint dark:border-pixelforge-mint
      `,
    }

    return (
      <div
        ref={ref}
        className={`
          border-2 border-solid
          rounded-px
          shadow-px
          transition-all duration-200
          ${interactive ? 'cursor-pointer hover:shadow-px-lg hover:translate-y-[-2px] active:shadow-px-press active:translate-y-[2px]' : ''}
          ${variantStyles[variant]}
          ${className}
        `}
        {...props}
      >
        {header && (
          <div className="border-b-2 border-pixelforge-darkLime dark:border-pixelforge-lime/30 px-6 py-4">
            {header}
          </div>
        )}

        <div className="p-6">
          {title && (
            <h3 className="font-pixel text-lg text-pixelforge-black dark:text-pixelforge-white mb-1">
              {title}
            </h3>
          )}

          {subtitle && (
            <p className="font-mono text-xs text-pixelforge-gray mb-4">
              {subtitle}
            </p>
          )}

          {children}
        </div>

        {footer && (
          <div className="border-t-2 border-pixelforge-darkLime dark:border-pixelforge-lime/30 px-6 py-4 bg-pixelforge-light/50 dark:bg-pixelforge-black/20">
            {footer}
          </div>
        )}
      </div>
    )
  }
)

Card.displayName = 'Card'
