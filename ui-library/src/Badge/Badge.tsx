import React from 'react'

import styles from './Badge.module.css'

export type BadgeVariant = 'default' | 'muted' | 'active' | 'highlight' | 'solid'

export interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  children,
  className = '',
}) => {
  const classes = [
    styles.badge,
    styles[`badge--${variant}`],
    className,
  ].filter(Boolean).join(' ')

  return (
    <span className={classes}>
      {children}
    </span>
  )
}