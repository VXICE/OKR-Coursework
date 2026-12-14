import React from 'react'

import { ProgressSliderItem } from '@my-app/ui-library'

import { useLanguage } from '../context/language'
import { calculateKrContribution, calculateKrProgress } from '../domain/okr'

import type { KeyResult } from '../domain/okr'

export interface KeyResultListProps {
  keyResults: KeyResult[]
  onProgressChange: (krId: number, actualValue: number) => void
  disabled?: boolean
}

export const KeyResultList: React.FC<KeyResultListProps> = ({
  keyResults,
  onProgressChange,
  disabled = false,
}) => {
  const { t } = useLanguage()

  if (keyResults.length === 0) {
    return (
      <div className="krEmpty">
        {t.noKeyResults}
      </div>
    )
  }

  const totalCount = keyResults.length
  const maxShare = Math.round(100 / totalCount)
  const sortedKeyResults = [...keyResults].sort((a, b) => {
    const aDone = calculateKrProgress(a) >= 100 ? 1 : 0
    const bDone = calculateKrProgress(b) >= 100 ? 1 : 0

    return aDone - bDone
  })

  return (
    <div className="krList">
      {sortedKeyResults.map((kr) => {
        const krProg = calculateKrProgress(kr)
        const contribution = calculateKrContribution(kr, totalCount)

        return (
          <ProgressSliderItem
            key={kr.id}
            title={`${kr.id}. ${kr.title}`}
            value={kr.current}
            max={kr.target}
            progressPercent={krProg}
            badgeText={t.contributionBadge(contribution, maxShare)}
            metaText={t.krStatsText(kr.current, kr.target, krProg)}
            sliderAriaLabel={t.krSliderAria(kr.title)}
            inputAriaLabel={t.krInputAria(kr.title)}
            disabled={disabled}
            onChange={(val) => onProgressChange(kr.id, val)}
          />
        )
      })}
    </div>
  )
}