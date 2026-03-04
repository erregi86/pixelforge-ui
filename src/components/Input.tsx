import React from 'react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /**
   * Label del campo input
   */
  label?: string
  /**
   * Messaggio di errore da mostrare
   */
  error?: string
  /**
   * Testo di aiuto sotto l'input
   */
  helperText?: string
  /**
   * Se il campo è obbligatorio
   */
  required?: boolean
  /**
   * Icona o elemento da mostrare a sinistra dell'input
   */
  leftIcon?: React.ReactNode
  /**
   * Icona o elemento da mostrare a destra dell'input
   */
  rightIcon?: React.ReactNode
}

/**
 * Input Component
 * 
 * Campo di testo retro-future con supporto a label, errori e icone.
 * 
 * @example
 * ```tsx
 * <Input placeholder="Enter name" />
 * <Input label="Username" required />
 * <Input error="Invalid email" type="email" />
 * ```
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      required,
      leftIcon,
      rightIcon,
      className = '',
      disabled,
      ...props
    },
    ref
  ) => {
    const hasError = !!error

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={props.id}
            className={`
              block font-pixel text-xs mb-2
              text-pixelforge-black dark:text-pixelforge-white
              ${required ? "after:content-['*'] after:text-pixelforge-error after:ml-1" : ''}
            `}
          >
            {label}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-pixelforge-black dark:text-pixelforge-white">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            disabled={disabled}
            className={`
              w-full
              px-4 py-3
              font-mono text-sm
              bg-pixelforge-white dark:bg-pixelforge-dark
              text-pixelforge-black dark:text-pixelforge-white
              border-2 border-pixelforge-darkLime dark:border-pixelforge-lime
              rounded-px-sm
              shadow-px
              transition-all duration-200
              placeholder:text-pixelforge-gray/50
              focus:outline-none focus:shadow-px-lg focus:translate-y-[-2px]
              focus:border-pixelforge-accent
              disabled:opacity-50 disabled:cursor-not-allowed
              ${hasError ? 'border-pixelforge-error focus:border-pixelforge-error shadow-px focus:shadow-px-glow' : ''}
              ${leftIcon ? 'pl-10' : ''}
              ${rightIcon ? 'pr-10' : ''}
              ${className}
            `}
            {...props}
          />

          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-pixelforge-black dark:text-pixelforge-white">
              {rightIcon}
            </div>
          )}
        </div>

        {error && (
          <p className="mt-2 font-mono text-xs text-pixelforge-error">
            ⚠ {error}
          </p>
        )}

        {helperText && !error && (
          <p className="mt-2 font-mono text-xs text-pixelforge-gray">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
