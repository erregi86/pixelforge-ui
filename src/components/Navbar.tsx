import React from 'react'

export interface NavbarLink {
  /**
   * Label del link
   */
  label: string
  /**
   * URL o action del link
   */
  href?: string
  /**
   * Callback al click
   */
  onClick?: () => void
  /**
   * Se il link è attivo
   */
  active?: boolean
  /**
   * Se il link è disabilitato
   */
  disabled?: boolean
}

export interface NavbarProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Logo o brand della navbar
   */
  brand?: string | React.ReactNode
  /**
   * Array di links della navbar
   */
  links?: NavbarLink[]
  /**
   * Elemento a destra della navbar (es. user menu)
   */
  rightElement?: React.ReactNode
  /**
   * Callback quando il brand viene cliccato
   */
  onBrandClick?: () => void
  /**
   * Se la navbar è sticky
   */
  sticky?: boolean
}

/**
 * Navbar Component
 * 
 * Barra di navigazione retro-future con supporto a brand, links e elemento destro.
 * 
 * @example
 * ```tsx
 * <Navbar
 *   brand="PixelForge"
 *   links={[
 *     { label: 'Home', href: '/', active: true },
 *     { label: 'Docs', href: '/docs' },
 *     { label: 'About', href: '/about' },
 *   ]}
 *   rightElement={<Button size="sm">Login</Button>}
 * />
 * ```
 */
export const Navbar = React.forwardRef<HTMLDivElement, NavbarProps>(
  (
    {
      brand,
      links = [],
      rightElement,
      onBrandClick,
      sticky = false,
      className = '',
      ...props
    },
    ref
  ) => {
    return (
      <nav
        ref={ref}
        className={`
          bg-pixelforge-white dark:bg-pixelforge-dark
          text-pixelforge-black dark:text-pixelforge-white
          border-b-2 border-pixelforge-darkLime dark:border-pixelforge-lime
          shadow-px
          transition-all duration-200
          ${sticky ? 'sticky top-0 z-fixed' : ''}
          ${className}
        `}
        {...props}
      >
        <div className="max-w-full px-6 py-4">
          <div className="flex items-center justify-between gap-8">
            {/* Brand */}
            {brand && (
              <button
                onClick={onBrandClick}
                className={`
                  font-pixel text-lg
                  text-pixelforge-black dark:text-pixelforge-white
                  hover:text-pixelforge-accent
                  transition-colors
                  whitespace-nowrap
                  ${onBrandClick ? 'cursor-pointer' : 'cursor-default'}
                `}
              >
                {brand}
              </button>
            )}

            {/* Links */}
            {links.length > 0 && (
              <div className="hidden md:flex items-center gap-1">
                {links.map((link, index) => (
                  <a
                    key={index}
                    href={link.href || '#'}
                    onClick={(e) => {
                      if (link.onClick) {
                        e.preventDefault()
                        link.onClick()
                      }
                    }}
                    className={`
                      px-4 py-2
                      font-mono text-sm
                      border-2 border-transparent
                      rounded-px-sm
                      transition-all duration-200
                      ${
                        link.disabled
                          ? 'opacity-50 cursor-not-allowed text-pixelforge-gray dark:text-pixelforge-gray/50'
                          : `
                            text-pixelforge-black dark:text-pixelforge-white
                            hover:bg-pixelforge-lime/20 dark:hover:bg-pixelforge-lime/40
                            ${
                              link.active
                                ? 'bg-pixelforge-lime/30 dark:bg-pixelforge-lime/50 border-pixelforge-darkLime dark:border-pixelforge-lime'
                                : ''
                            }
                          `
                      }
                    `}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}

            {/* Spacer */}
            <div className="flex-1" />

            {/* Right Element */}
            {rightElement && (
              <div className="flex items-center gap-4">
                {rightElement}
              </div>
            )}
          </div>
        </div>
      </nav>
    )
  }
)

Navbar.displayName = 'Navbar'
