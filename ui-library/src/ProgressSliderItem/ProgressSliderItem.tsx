import React from 'react'

import styles from './ProgressSliderItem.module.css'
import { Badge } from '../Badge/Badge'
import { SegmentedProgress } from '../SegmentedProgress/SegmentedProgress'

export interface ProgressSliderItemProps {
  title: string
  value: number
  max: number
  min?: number
  metaText?: string
  badgeText?: string
  progressPercent?: number
  disabled?: boolean
  sliderAriaLabel?: string
  inputAriaLabel?: string
  onChange: (value: number) => void
}

export const ProgressSliderItem: React.FC<ProgressSliderItemProps> = ({
  title,
  value,
  max,
  min = 0,
  metaText,
  badgeText,
  progressPercent,
  disabled = false,
  sliderAriaLabel,
  inputAriaLabel,
  onChange,
}) => {
  const computedPercent =
    progressPercent !== undefined
      ? progressPercent
      : max > 0
        ? Math.min(100, Math.max(0, Math.round((value / max) * 100)))
        : 0

  const handleInputChange = (rawValue: string) => {
    const parsed = Number(rawValue)

    if (Number.isNaN(parsed) || parsed < min) {
      return
    }

    onChange(parsed)
  }

  return (
    <div className={styles.item}>
      <div className={styles.itemHeader}>
        <span className={styles.itemTitle}>{title}</span>
        {badgeText && <Badge variant="default">{badgeText}</Badge>}
      </div>

      <div className={styles.statsRow}>
        {metaText && <span className={styles.statsText}>{metaText}</span>}
        <SegmentedProgress
          value={computedPercent}
          size="sm"
          ariaLabel={`${title} progress`}
        />
      </div>

      <div className={styles.controls}>
        <input
          type="range"
          className={styles.slider}
          min={min}
          max={Math.max(min, max)}
          value={Math.min(Math.max(min, max), Math.max(min, value))}
          disabled={disabled}
          aria-label={sliderAriaLabel || title}
          onChange={(e) => handleInputChange(e.target.value)}
        />
        <input
          type="number"
          className={styles.numberInput}
          min={min}
          value={value}
          disabled={disabled}
          aria-label={inputAriaLabel || `${title} value`}
          onChange={(e) => handleInputChange(e.target.value)}
        />
      </div>
    </div>
  )
}