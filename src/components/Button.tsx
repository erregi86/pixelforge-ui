import React from 'react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Varianti di stile del bottone
   */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  /**
   * Dimensione del bottone
   */
  size?: 'sm' | 'md' | 'lg'
  /**
   * Se il bottone è disabilitato
   */
  disabled?: boolean
  /**
   * Se il bottone è in stato di loading
   */
  isLoading?: boolean
  /**
   * Contenuto personalizzato durante il loading
   */
  loadingText?: string
}

/**
 * Button Component
 * 
 * Un bottone retro-future con supporto a multiple varianti e dimensioni.
 * 
 * @example
 * ```tsx
 * <Button>Press Start</Button>
 * <Button variant="secondary" size="lg">Attack</Button>
 * <Button variant="outline" disabled>Disabled</Button>
 * ```
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      disabled = false,
      isLoading = false,
      loadingText,
      children,
      className = '',
      ...props
    },
    ref
  ) => {
    // Base styles
    const baseStyles = `
      inline-flex items-center justify-center
      font-pixel text-sm
      transition-all duration-200
      cursor-pointer
      active:scale-95
      focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pixelforge-accent
      disabled:opacity-50 disabled:cursor-not-allowed
    `

    // Size variants
    const sizeStyles = {
      sm: 'px-3 py-2 text-xs gap-2',
      md: 'px-4 py-3 text-sm gap-2',
      lg: 'px-6 py-4 text-base gap-3',
    }

    // Color variants
    const variantStyles = {
      primary: `
        bg-pixelforge-lime text-pixelforge-black
        border-2 border-pixelforge-darkLime
        shadow-px
        hover:shadow-px-lg hover:translate-y-[-2px]
        active:shadow-px-press active:translate-y-[2px]
        dark:bg-pixelforge-darkLime dark:text-pixelforge-white dark:border-pixelforge-lime
      `,
      secondary: `
        bg-pixelforge-lavender text-pixelforge-black
        border-2 border-pixelforge-darkLavender
        shadow-px
        hover:shadow-px-lg hover:translate-y-[-2px]
        active:shadow-px-press active:translate-y-[2px]
        dark:bg-pixelforge-darkLavender dark:text-pixelforge-white dark:border-pixelforge-lavender
      `,
      outline: `
        bg-transparent border-2
        text-pixelforge-black border-pixelforge-darkLime
        hover:bg-pixelforge-lime/10 active:bg-pixelforge-lime/20
        dark:text-pixelforge-white dark:border-pixelforge-lime
        dark:hover:bg-pixelforge-lime/30 dark:active:bg-pixelforge-lime/40
      `,
      ghost: `
        bg-transparent text-pixelforge-black border-2 border-transparent
        hover:bg-pixelforge-lime/20 active:bg-pixelforge-lime/30
        dark:text-pixelforge-white dark:hover:bg-pixelforge-lime/30
        dark:active:bg-pixelforge-lime/40
      `,
    }

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {isLoading ? (
          <>
            <span className="animate-spin">⟳</span>
            {loadingText || children}
          </>
        ) : (
          children
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'
