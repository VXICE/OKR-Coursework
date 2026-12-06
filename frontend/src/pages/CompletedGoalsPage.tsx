import React from 'react'

import { Link } from 'react-router-dom'

import { KeyResultList } from '../components/KeyResultList'
import { OkrGoalCard } from '../components/OkrGoalCard'
import { useLanguage } from '../context/language'
import { calculateGoalProgress } from '../domain/okr'

import type { Goal } from '../domain/okr'

export interface CompletedGoalsPageProps {
  goals: Goal[]
  onProgressChange: (goalId: number, krId: number, actualValue: number) => void
  onToggleUrgent: (goalId: number) => void
}

export const CompletedGoalsPage: React.FC<CompletedGoalsPageProps> = ({
  goals,
  onProgressChange,
  onToggleUrgent,
}) => {
  const { t } = useLanguage()
  const completedGoals = goals.filter((goal) => calculateGoalProgress(goal) >= 100)

  return (
    <section className="goalsColumn">
      <h2 className="sectionTitle">{t.completedGoalsHeading(completedGoals.length)}</h2>

      {completedGoals.length === 0 ? (
        <div className="emptyGoals">
          <p>{t.emptyCompletedGoals}</p>
        </div>
      ) : (
        completedGoals.map((goal) => {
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
                    {t.openGoal}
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