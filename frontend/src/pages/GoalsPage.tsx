import React from 'react'

import { Button } from '@my-app/ui-library'
import { Link, useNavigate } from 'react-router-dom'

import { KeyResultList } from '../components/KeyResultList'
import { OkrGoalCard } from '../components/OkrGoalCard'
import { useLanguage } from '../context/language'
import { calculateGoalProgress } from '../domain/okr'

import type { Goal } from '../domain/okr'

export interface GoalsPageProps {
  goals: Goal[]
  onProgressChange: (goalId: number, krId: number, actualValue: number) => void
  onToggleUrgent: (goalId: number) => void
}

export const GoalsPage: React.FC<GoalsPageProps> = ({
  goals,
  onProgressChange,
  onToggleUrgent,
}) => {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const activeGoals = goals.filter((goal) => calculateGoalProgress(goal) < 100)

  return (
    <section className="goalsColumn">
      <div className="pageHeaderRow">
        <h2 className="sectionTitle">{t.activeGoalsHeading(activeGoals.length)}</h2>
        <Button type="button" variant="primary" size="small" onClick={() => navigate('/create')}>
          {t.newGoalButton}
        </Button>
      </div>

      {activeGoals.length === 0 ? (
        <div className="emptyGoals">
          <p>{t.emptyActiveGoals}</p>
          <div className="emptyActions">
            <Button type="button" variant="primary" size="medium" onClick={() => navigate('/create')}>
              {t.createGoalButton}
            </Button>
          </div>
        </div>
      ) : (
        activeGoals.map((goal) => {
          const goalProg = calculateGoalProgress(goal)

          return (
            <OkrGoalCard
              key={goal.id}
              title={`${goal.id}. ${goal.title}`}
              deadline={goal.deadline}
              progress={goalProg}
              status={goal.status}
              onToggleUrgent={() => onToggleUrgent(goal.id)}
            >
              <div className="goalCardBody">
                <KeyResultList
                  keyResults={goal.keyResults}
                  onProgressChange={(krId, val) => onProgressChange(goal.id, krId, val)}
                />
                <div className="goalCardFooter">
                  <Link to={`/goals/${goal.id}`} className="detailsLink">
                    {t.openGoalAndAddKr}
                  </Link>
                </div>
              </div>
            </OkrGoalCard>
          )
        })
      )}
    </section>
  )
}