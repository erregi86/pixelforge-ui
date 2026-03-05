# Contributing to PixelForge UI

Thank you for your interest in contributing to PixelForge UI! 🎮

We're excited to have community contributions. Here's how you can help:

## Getting Started

1. **Fork the repository**
2. **Clone your fork**:
   ```bash
   git clone https://github.com/yourusername/pixelforge-ui.git
   cd pixelforge-ui
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Watch Mode
While developing, keep the watch mode running:
```bash
npm run dev
```

### Type Checking
Always check types before committing:
```bash
npm run type-check
```

### Building
Test the build locally:
```bash
npm run build
```

### Linting (optional)
```bash
npm run lint
```

## Contribution Guidelines

### Code Style
- Use **TypeScript** for all new components
- Follow the existing component structure
- Add **JSDoc comments** to exports
- Use **Tailwind CSS** utilities for styling
- Ensure **dark mode** support

### Component Structure
Every component should follow this pattern:

```tsx
import React from 'react'

export interface ComponentProps extends React.HTMLAttributes<HTMLElement> {
  // Props documentation
}

/**
 * Component description
 * 
 * @example
 * ```tsx
 * <Component prop="value">Content</Component>
 * ```
 */
export const Component = React.forwardRef<HTMLElement, ComponentProps>(
  ({ ...props }, ref) => {
    return (
      <div ref={ref} {...props}>
        {/* content */}
      </div>
    )
  }
)

Component.displayName = 'Component'
```

### Design System Rules
- **Colors**: Use tokens from `src/tokens/index.ts`
- **Dark mode**: Always add `dark:` classes
- **Spacing**: Use Tailwind spacing scale
- **Borders**: Use 2px solid with design system colors
- **Shadows**: Use shadow tokens from `src/tokens/index.ts`
- **Typography**: Use `font-pixel` for headers, `font-mono` for labels

### Adding a New Component

1. Create file: `src/components/ComponentName.tsx`
2. Export from `src/index.ts`
3. Add documentation in `docs/index.html`
4. Update `CHANGELOG.md`
5. Test dark mode and accessibility

## Commit Messages

Follow conventional commits:
- `feat: Add new component`
- `fix: Fix dark mode on Button`
- `docs: Update README`
- `style: Format code`
- `test: Add component tests`

## Pull Request Process

1. **Push to your fork**
2. **Create a Pull Request** with:
   - Clear title and description
   - Reference any related issues
   - Screenshots (if UI changes)
3. **Respond to reviews** promptly
4. **Ensure CI passes** (GitHub Actions)

## Design Principles

PixelForge UI follows these principles:

- **Retro-Future**: Balance nostalgia with modern design
- **Accessible**: WCAG 2.1 compliant
- **Dark Mode First**: Every component supports dark mode
- **No Dependencies**: React-only (peer dependency)
- **TypeScript**: Full type safety
- **Tailwind Compatible**: Works with any Tailwind setup

## Questions?

Open an issue or reach out to the maintainers. We're here to help! 🚀

---

**Happy contributing! 🎨**
