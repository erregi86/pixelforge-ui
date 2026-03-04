import React from 'react'

export interface FooterLink {
  /**
   * Label del link
   */
  label: string
  /**
   * URL del link
   */
  href?: string
  /**
   * Callback al click
   */
  onClick?: () => void
}

export interface FooterSection {
  /**
   * Titolo della sezione
   */
  title: string
  /**
   * Array di links della sezione
   */
  links: FooterLink[]
}

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Marchio o copyright text
   */
  brand?: string | React.ReactNode
  /**
   * Sezioni del footer
   */
  sections?: FooterSection[]
  /**
   * Testo di copyright
   */
  copyright?: string
  /**
   * Elemento personalizzato nel footer (es. social links)
   */
  socialLinks?: React.ReactNode
}

/**
 * Footer Component
 * 
 * Piè di pagina retro-future con supporto a sezioni, copyright, e social links.
 * 
 * @example
 * ```tsx
 * <Footer
 *   brand="PixelForge"
 *   copyright="© 2024 PixelForge. All rights reserved."
 *   sections={[
 *     {
 *       title: 'Product',
 *       links: [
 *         { label: 'Features', href: '#' },
 *         { label: 'Pricing', href: '#' },
 *       ],
 *     },
 *     {
 *       title: 'Company',
 *       links: [
 *         { label: 'About', href: '#' },
 *         { label: 'Contact', href: '#' },
 *       ],
 *     },
 *   ]}
 * />
 * ```
 */
export const Footer = React.forwardRef<HTMLElement, FooterProps>(
  (
    {
      brand,
      sections = [],
      copyright,
      socialLinks,
      className = '',
      ...props
    },
    ref
  ) => {
    return (
      <footer
        ref={ref}
        className={`
          bg-pixelforge-white dark:bg-pixelforge-dark
          text-pixelforge-black dark:text-pixelforge-white
          border-t-2 border-pixelforge-darkLime dark:border-pixelforge-lime
          ${className}
        `}
        {...props}
      >
        {/* Main content */}
        {(brand || sections.length > 0 || socialLinks) && (
          <div className="max-w-full px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Brand section */}
              {brand && (
                <div className="col-span-1">
                  <div className="font-pixel text-lg text-pixelforge-black dark:text-pixelforge-white mb-4">
                    {brand}
                  </div>
                  {socialLinks && (
                    <div className="flex gap-3">
                      {socialLinks}
                    </div>
                  )}
                </div>
              )}

              {/* Sections */}
              {sections.map((section, index) => (
                <div key={index}>
                  <h3 className="font-pixel text-sm text-pixelforge-black dark:text-pixelforge-white mb-4 uppercase tracking-wider">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a
                          href={link.href || '#'}
                          onClick={(e) => {
                            if (link.onClick) {
                              e.preventDefault()
                              link.onClick()
                            }
                          }}
                          className={`
                            font-mono text-sm
                            text-pixelforge-gray dark:text-pixelforge-gray/70
                            hover:text-pixelforge-black dark:hover:text-pixelforge-white
                            transition-colors duration-200
                            hover:underline
                          `}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom section - Copyright */}
        {copyright && (
          <div className="border-t-2 border-pixelforge-darkLime dark:border-pixelforge-lime/30 px-6 py-6 bg-pixelforge-light/50 dark:bg-pixelforge-black/20">
            <p className="font-mono text-xs text-pixelforge-gray dark:text-pixelforge-gray/70 text-center">
              {copyright}
            </p>
          </div>
        )}
      </footer>
    )
  }
)

Footer.displayName = 'Footer'
