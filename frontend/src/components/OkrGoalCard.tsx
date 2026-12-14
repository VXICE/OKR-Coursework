import React from 'react'

import { Badge, Button, SegmentedProgress } from '@my-app/ui-library'

import { useLanguage } from '../context/language'
import { resolveGoalStatus } from '../domain/okr'

import type { OkrStatus } from '../domain/okr'
import type { BadgeVariant } from '@my-app/ui-library'

export interface OkrGoalCardProps {
  title: string
  progress: number
  status?: OkrStatus
  deadline?: string
  onToggleUrgent?: () => void
  children?: React.ReactNode
}

const STATUS_BADGE_VARIANT: Record<OkrStatus, BadgeVariant> = {
  not_started: 'muted',
  in_progress: 'active',
  urgent: 'highlight',
  completed: 'solid',
}

export const OkrGoalCard: React.FC<OkrGoalCardProps> = ({
  title,
  progress,
  status,
  deadline,
  onToggleUrgent,
  children,
}) => {
  const { t } = useLanguage()
  const clampedProgress = Math.min(100, Math.max(0, Math.round(progress)))
  const resolvedStatus = resolveGoalStatus(clampedProgress, status)
  const statusLabel = t.statusLabels[resolvedStatus]

  return (
    <div className="okrCard">
      <div className="okrCardHeader">
        <div className="okrTitleBlock">
          <h3 className="okrTitle">{title}</h3>
          {deadline && (
            <span className="okrDeadline">
              {t.duePrefix} {deadline}
            </span>
          )}
        </div>
        <div className="okrStatusActions">
          <Badge variant={STATUS_BADGE_VARIANT[resolvedStatus]}>
            {statusLabel}
          </Badge>
          {onToggleUrgent && resolvedStatus !== 'completed' && (
            <Button
              type="button"
              variant="secondary"
              size="small"
              onClick={onToggleUrgent}
            >
              {resolvedStatus === 'urgent' ? t.normalStatusButton : t.makeUrgentButton}
            </Button>
          )}
        </div>
      </div>

      <div className="okrProgressBox">
        <SegmentedProgress
          value={clampedProgress}
          label={t.goalProgressLabel}
          showValue
          ariaLabel={t.goalProgressAria(title)}
        />
      </div>

      {children && <div className="okrCardContent">{children}</div>}
    </div>
  )
}