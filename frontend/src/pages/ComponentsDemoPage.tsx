import React, { useState } from 'react'

import {
  Badge,
  Button,
  Card,
  ProgressSliderItem,
  SegmentedProgress,
} from '@my-app/ui-library'

import { KeyResultList } from '../components/KeyResultList'
import { OkrGoalCard } from '../components/OkrGoalCard'
import { useLanguage } from '../context/language'
import { calculateGoalProgress } from '../domain/okr'

import type { KeyResult, OkrStatus } from '../domain/okr'

export const ComponentsDemoPage: React.FC = () => {
  const { t } = useLanguage()
  const [clickCount, setClickCount] = useState(0)
  const [progressDemoValue, setProgressDemoValue] = useState(60)
  const [sliderDemoValue, setSliderDemoValue] = useState(4)
  const [demoStatus, setDemoStatus] = useState<OkrStatus | undefined>(undefined)
  const [demoKrs, setDemoKrs] = useState<KeyResult[]>([
    { id: 1, title: 'KR 1', target: 5, current: 3 },
    { id: 2, title: 'KR 2', target: 4, current: 2 },
  ])

  const localizedDemoKrs: KeyResult[] = demoKrs.map((kr) => ({
    ...kr,
    title: kr.id === 1 ? t.demoSampleKr1 : t.demoSampleKr2,
  }))

  const demoGoalProgress = calculateGoalProgress({ keyResults: localizedDemoKrs })
  const sliderPercent = Math.min(100, Math.round((sliderDemoValue / 10) * 100))

  const handleDemoKrChange = (krId: number, value: number) => {
    setDemoKrs((prev) =>
      prev.map((kr) => (kr.id === krId ? { ...kr, current: value } : kr))
    )
  }

  const handleDemoToggleUrgent = () => {
    setDemoStatus((prev) => (prev === 'urgent' ? undefined : 'urgent'))
  }

  return (
    <section className="demoGrid">
      <div>
        <h2 className="sectionTitle">{t.demoTitle}</h2>
        <p className="mutedText">{t.demoSubtitle}</p>
      </div>

      <Card title={t.demoButtonsTitle}>
        <div className="demoColumn">
          <div className="demoRow">
            <Button variant="primary" size="small" onClick={() => setClickCount((c) => c + 1)}>
              {t.demoButtonPrimary} ({t.demoButtonSmall})
            </Button>
            <Button variant="primary" size="medium" onClick={() => setClickCount((c) => c + 1)}>
              {t.demoButtonPrimary} ({t.demoButtonMedium})
            </Button>
          </div>
          <div className="demoRow">
            <Button variant="secondary" size="small" onClick={() => setClickCount((c) => c + 1)}>
              {t.demoButtonSecondary} ({t.demoButtonSmall})
            </Button>
            <Button variant="secondary" size="medium" onClick={() => setClickCount((c) => c + 1)}>
              {t.demoButtonSecondary} ({t.demoButtonMedium})
            </Button>
            <span className="mutedText">{t.demoClickCounter(clickCount)}</span>
          </div>
        </div>
      </Card>

      <Card title={t.demoBadgesTitle}>
        <div className="demoRow">
          <Badge variant="default">{t.demoBadgeDefault}</Badge>
          <Badge variant="muted">{t.demoBadgeMuted}</Badge>
          <Badge variant="active">{t.demoBadgeActive}</Badge>
          <Badge variant="highlight">{t.demoBadgeHighlight}</Badge>
          <Badge variant="solid">{t.demoBadgeSolid}</Badge>
        </div>
      </Card>

      <Card title={t.demoCardsTitle}>
        <div className="demoCardsPair">
          <Card title={t.demoCardTitledHeading}>
            <p className="mutedText">{t.demoCardTitledBody}</p>
          </Card>
          <Card>
            <p className="mutedText">{t.demoCardPlainBody}</p>
          </Card>
        </div>
      </Card>

      <Card title={t.demoProgressTitle}>
        <div className="demoColumn">
          <div className="demoRangeControl">
            <label htmlFor="demo-progress-range" className="label">
              {t.demoProgressControlLabel}: {progressDemoValue}%
            </label>
            <input
              id="demo-progress-range"
              type="range"
              className="demoRange"
              min={0}
              max={100}
              value={progressDemoValue}
              onChange={(e) => setProgressDemoValue(Number(e.target.value))}
            />
          </div>
          <SegmentedProgress
            value={progressDemoValue}
            label={t.demoProgressMdLabel}
            showValue
          />
          <div className="demoRow">
            <span className="label">{t.demoProgressSmLabel}:</span>
            <SegmentedProgress value={progressDemoValue} size="sm" ariaLabel={t.demoProgressSmLabel} />
          </div>
        </div>
      </Card>

      <Card title={t.demoSliderItemTitle}>
        <div className="demoColumn">
          <ProgressSliderItem
            title={t.demoSliderItemSampleTitle}
            value={sliderDemoValue}
            max={10}
            badgeText={t.demoSliderItemBadge(sliderPercent)}
            metaText={t.demoSliderItemMeta(sliderDemoValue, 10)}
            onChange={setSliderDemoValue}
          />
        </div>
      </Card>

      <Card title={t.demoOkrCompositeTitle}>
        <OkrGoalCard
          title={t.demoSampleGoalTitle}
          deadline="31.12.2026"
          progress={demoGoalProgress}
          status={demoStatus}
          onToggleUrgent={handleDemoToggleUrgent}
        >
          <KeyResultList
            keyResults={localizedDemoKrs}
            onProgressChange={handleDemoKrChange}
          />
        </OkrGoalCard>
      </Card>
    </section>
  )
}