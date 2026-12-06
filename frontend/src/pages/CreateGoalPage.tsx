import React, { useState } from 'react'

import { Button, Card } from '@my-app/ui-library'
import { useNavigate } from 'react-router-dom'

import { useLanguage } from '../context/language'
import { isValidDate, isValidTitle } from '../domain/okr'

import type { Goal } from '../domain/okr'

export interface CreateGoalPageProps {
  onAddGoal: (title: string, deadline: string) => Goal
}

export const CreateGoalPage: React.FC<CreateGoalPageProps> = ({ onAddGoal }) => {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [goalTitle, setGoalTitle] = useState('')
  const [goalDeadline, setGoalDeadline] = useState('')
  const [goalError, setGoalError] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!isValidTitle(goalTitle)) {
      setGoalError(t.goalTitleError)

      return
    }

    if (!isValidDate(goalDeadline)) {
      setGoalError(t.goalDeadlineError)

      return
    }

    const createdGoal = onAddGoal(goalTitle, goalDeadline)

    setGoalTitle('')
    setGoalDeadline('')
    setGoalError('')
    navigate(`/goals/${createdGoal.id}`)
  }

  return (
    <section className="narrowPage">
      <Card title={t.createGoalCardTitle}>
        <form onSubmit={handleSubmit} className="form">
          <div className="fieldGroup">
            <label htmlFor="goal-title" className="label">
              {t.goalTitleLabel}
            </label>
            <input
              id="goal-title"
              type="text"
              className="input"
              placeholder={t.goalTitlePlaceholder}
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
            />
          </div>

          <div className="fieldGroup">
            <label htmlFor="goal-deadline" className="label">
              {t.goalDeadlineLabel}
            </label>
            <input
              id="goal-deadline"
              type="text"
              className="input"
              placeholder={t.goalDeadlinePlaceholder}
              value={goalDeadline}
              onChange={(e) => setGoalDeadline(e.target.value)}
            />
          </div>

          {goalError && <div className="errorText">{goalError}</div>}

          <div className="formActions">
            <Button type="submit" variant="primary" size="medium">
              {t.createGoalButton}
            </Button>
            <Button type="button" variant="secondary" size="medium" onClick={() => navigate('/')}>
              {t.cancelButton}
            </Button>
          </div>
        </form>
      </Card>
    </section>
  )
}