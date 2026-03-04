// PixelForge UI - Design System Entry Point
// Export dei tokens e componenti

export * from './tokens'

// FASE 2 - Componenti Base
export { Button, type ButtonProps } from './components/Button'
export { Input, type InputProps } from './components/Input'
export { Card, type CardProps } from './components/Card'
export { Badge, type BadgeProps } from './components/Badge'

// FASE 3 - Componenti Composti
export { Modal, type ModalProps } from './components/Modal'
export { Dropdown, type DropdownProps, type DropdownItem } from './components/Dropdown'
export { Tooltip, type TooltipProps } from './components/Tooltip'

// FASE 4 - Layout Components
export { Navbar, type NavbarProps, type NavbarLink } from './components/Navbar'
export { Sidebar, type SidebarProps, type SidebarItem } from './components/Sidebar'
export { Footer, type FooterProps, type FooterSection, type FooterLink } from './components/Footer'

import './styles/globals.css'
