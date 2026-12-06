import React, { useState } from 'react'

import { Button, Card } from '@my-app/ui-library'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { KeyResultList } from '../components/KeyResultList'
import { OkrGoalCard } from '../components/OkrGoalCard'
import { useLanguage } from '../context/language'
import {
  calculateGoalProgress,
  isPositiveNumber,
  isValidId,
  isValidTitle,
} from '../domain/okr'

import type { Goal } from '../domain/okr'

export interface GoalDetailsPageProps {
  goals: Goal[]
  onAddKeyResult: (goalId: number, title: string, target: number) => void
  onProgressChange: (goalId: number, krId: number, actualValue: number) => void
  onToggleUrgent: (goalId: number) => void
}

export const GoalDetailsPage: React.FC<GoalDetailsPageProps> = ({
  goals,
  onAddKeyResult,
  onProgressChange,
  onToggleUrgent,
}) => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [krTitle, setKrTitle] = useState('')
  const [krTarget, setKrTarget] = useState('')
  const [krError, setKrError] = useState('')

  const numericGoalId = id && isValidId(id) ? Number(id) : null
  const goal = numericGoalId !== null ? goals.find((g) => g.id === numericGoalId) : undefined

  if (!goal) {
    return (
      <section className="narrowPage">
        <Card title={t.goalNotFoundTitle}>
          <div className="notFoundBody">
            <p className="mutedText">{t.goalNotFoundText}</p>
            <Button type="button" variant="primary" size="medium" onClick={() => navigate('/')}>
              {t.backToGoalsButton}
            </Button>
          </div>
        </Card>
      </section>
    )
  }

  const goalProg = calculateGoalProgress(goal)

  const handleAddKeyResult = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!isValidTitle(krTitle)) {
      setKrError(t.krTitleError)

      return
    }

    if (!isPositiveNumber(krTarget)) {
      setKrError(t.krTargetError)

      return
    }

    onAddKeyResult(goal.id, krTitle, Number(krTarget))
    setKrTitle('')
    setKrTarget('')
    setKrError('')
  }

  return (
    <section className="detailsPage">
      <div className="pageHeaderRow">
        <Link to="/" className="backLink">
          {t.backToActiveGoalsLink}
        </Link>
      </div>

      <div className="detailsLayout">
        <OkrGoalCard
          title={`${goal.id}. ${goal.title}`}
          deadline={goal.deadline}
          progress={goalProg}
          status={goal.status}
          onToggleUrgent={() => onToggleUrgent(goal.id)}
        >
          <KeyResultList
            keyResults={goal.keyResults}
            onProgressChange={(krId, val) => onProgressChange(goal.id, krId, val)}
          />
        </OkrGoalCard>

        <Card title={t.addKrCardTitle}>
          <form onSubmit={handleAddKeyResult} className="form">
            <div className="fieldGroup">
              <label htmlFor="kr-title" className="label">
                {t.krTitleLabel}
              </label>
              <input
                id="kr-title"
                type="text"
                className="input"
                placeholder={t.krTitlePlaceholder}
                value={krTitle}
                onChange={(e) => setKrTitle(e.target.value)}
              />
            </div>

            <div className="fieldGroup">
              <label htmlFor="kr-target" className="label">
                {t.krTargetLabel}
              </label>
              <input
                id="kr-target"
                type="number"
                className="input"
                placeholder="5"
                value={krTarget}
                onChange={(e) => setKrTarget(e.target.value)}
              />
            </div>

            {krError && <div className="errorText">{krError}</div>}

            <Button type="submit" variant="primary" size="medium">
              {t.addKrButton}
            </Button>
          </form>
        </Card>
      </div>
    </section>
  )
}