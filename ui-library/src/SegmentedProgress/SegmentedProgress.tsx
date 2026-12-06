import React from 'react'

import styles from './SegmentedProgress.module.css'

export interface SegmentedProgressProps {
  value: number
  segments?: number
  size?: 'sm' | 'md'
  label?: string
  showValue?: boolean
  ariaLabel?: string
}

export const SegmentedProgress: React.FC<SegmentedProgressProps> = ({
  value,
  segments = 10,
  size = 'md',
  label,
  showValue = false,
  ariaLabel,
}) => {
  const safeSegments = Math.max(1, Math.floor(segments))
  const clampedValue = Math.min(100, Math.max(0, Math.round(value)))
  const filledCount = Math.floor((clampedValue / 100) * safeSegments)
  const indices = Array.from({ length: safeSegments }, (_, idx) => idx)

  return (
    <div className={size === 'md' ? styles.wrapper : styles.wrapperCompact}>
      {(label || showValue) && (
        <div className={styles.header}>
          {label && <span className={styles.label}>{label}</span>}
          {showValue && <span className={styles.value}>{clampedValue}%</span>}
        </div>
      )}
      <div
        className={size === 'md' ? styles.bar : styles.barCompact}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel || label || 'Progress'}
      >
        {indices.map((index) => {
          const isFilled = index < filledCount

          return (
            <span
              key={index}
              data-testid="progress-segment"
              data-filled={isFilled ? 'true' : 'false'}
              className={`${size === 'md' ? styles.segment : styles.segmentCompact} ${isFilled ? styles.segmentFilled : ''}`}
            />
          )
        })}
      </div>
    </div>
  )
}