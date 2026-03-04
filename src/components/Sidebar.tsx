import React, { useState } from 'react'

export interface SidebarItem {
  /**
   * ID univoco dell'item
   */
  id: string
  /**
   * Label visualizzato
   */
  label: string
  /**
   * Icona o elemento prima del label
   */
  icon?: React.ReactNode
  /**
   * URL o action dell'item
   */
  href?: string
  /**
   * Callback al click
   */
  onClick?: () => void
  /**
   * Se l'item è attivo
   */
  active?: boolean
  /**
   * Se l'item è disabilitato
   */
  disabled?: boolean
  /**
   * Sottomenu (nesting supportato)
   */
  children?: SidebarItem[]
}

export interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Logo o brand della sidebar
   */
  brand?: string | React.ReactNode
  /**
   * Array di items della sidebar
   */
  items: SidebarItem[]
  /**
   * Se la sidebar è collassabile
   */
  collapsible?: boolean
  /**
   * Se la sidebar è di default collassata
   */
  defaultCollapsed?: boolean
  /**
   * Elemento nel footer della sidebar
   */
  footer?: React.ReactNode
}

/**
 * Sidebar Component
 * 
 * Pannello laterale retro-future con supporto a nested items, collapsing, e icone.
 * 
 * @example
 * ```tsx
 * <Sidebar
 *   brand="Menu"
 *   items={[
 *     { id: '1', label: 'Home', icon: '🏠' },
 *     { id: '2', label: 'Settings', icon: '⚙️', active: true },
 *     {
 *       id: '3',
 *       label: 'More',
 *       icon: '📁',
 *       children: [
 *         { id: '3a', label: 'Option A' },
 *         { id: '3b', label: 'Option B' },
 *       ],
 *     },
 *   ]}
 * />
 * ```
 */
export const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(
  (
    {
      brand,
      items,
      collapsible = true,
      defaultCollapsed = false,
      footer,
      className = '',
      ...props
    },
    ref
  ) => {
    const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed)
    const [expandedItems, setExpandedItems] = useState<string[]>([])

    const toggleExpand = (itemId: string) => {
      setExpandedItems((prev) =>
        prev.includes(itemId)
          ? prev.filter((id) => id !== itemId)
          : [...prev, itemId]
      )
    }

    const renderItem = (item: SidebarItem, depth = 0) => {
      const isExpanded = expandedItems.includes(item.id)
      const hasChildren = item.children && item.children.length > 0

      return (
        <div key={item.id}>
          <button
            onClick={() => {
              if (hasChildren) {
                toggleExpand(item.id)
              }
              item.onClick?.()
            }}
            disabled={item.disabled}
            className={`
              w-full text-left
              px-4 py-3
              font-mono text-sm
              border-2 border-transparent
              rounded-px-sm
              transition-all duration-200
              flex items-center gap-3
              ${
                item.disabled
                  ? 'opacity-50 cursor-not-allowed text-pixelforge-gray dark:text-pixelforge-gray/50'
                  : `
                    text-pixelforge-black dark:text-pixelforge-white
                    hover:bg-pixelforge-lime/20 dark:hover:bg-pixelforge-lime/40
                    ${
                      item.active
                        ? 'bg-pixelforge-lime/30 dark:bg-pixelforge-lime/50 border-pixelforge-darkLime dark:border-pixelforge-lime'
                        : ''
                    }
                  `
              }
              ml-${depth * 4}
            `}
            style={{
              marginLeft: `${depth * 16}px`,
            }}
          >
            {item.icon && (
              <span className="flex-shrink-0 text-lg">{item.icon}</span>
            )}
            <span className="flex-1">{item.label}</span>
            {hasChildren && (
              <span
                className={`
                  transition-transform duration-200
                  ${isExpanded ? 'rotate-180' : ''}
                `}
              >
                ▼
              </span>
            )}
          </button>

          {/* Submenu */}
          {hasChildren && isExpanded && (
            <div className="mt-1">
              {item.children?.map((child) => renderItem(child, depth + 1))}
            </div>
          )}
        </div>
      )
    }

    return (
      <div
        ref={ref}
        className={`
          bg-pixelforge-white dark:bg-pixelforge-dark
          text-pixelforge-black dark:text-pixelforge-white
          border-r-2 border-pixelforge-darkLime dark:border-pixelforge-lime
          h-screen
          overflow-y-auto
          transition-all duration-300
          flex flex-col
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${className}
        `}
        {...props}
      >
        {/* Header */}
        <div className="border-b-2 border-pixelforge-darkLime dark:border-pixelforge-lime px-4 py-4">
          <div className="flex items-center justify-between gap-2">
            {!isCollapsed && brand && (
              <h2 className="font-pixel text-sm text-pixelforge-black dark:text-pixelforge-white truncate">
                {brand}
              </h2>
            )}
            {collapsible && (
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className={`
                  p-2 -mr-2
                  text-pixelforge-black dark:text-pixelforge-white
                  hover:bg-pixelforge-lime/20 dark:hover:bg-pixelforge-lime/30
                  rounded-px-sm
                  transition-all
                  flex-shrink-0
                `}
                aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {isCollapsed ? '→' : '←'}
              </button>
            )}
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {items.map((item) => renderItem(item))}
        </div>

        {/* Footer */}
        {footer && (
          <div className="border-t-2 border-pixelforge-darkLime dark:border-pixelforge-lime px-4 py-4">
            {footer}
          </div>
        )}
      </div>
    )
  }
)

Sidebar.displayName = 'Sidebar'
