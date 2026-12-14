import React from 'react'

import { Button, Card } from '@my-app/ui-library'
import { useNavigate } from 'react-router-dom'

import { useLanguage } from '../context/language'

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate()
  const { t } = useLanguage()

  return (
    <section className="narrowPage">
      <Card title={t.notFoundTitle}>
        <div className="notFoundBody">
          <p className="mutedText">{t.notFoundText}</p>
          <Button type="button" variant="primary" size="medium" onClick={() => navigate('/')}>
            {t.returnToGoalsButton}
          </Button>
        </div>
      </Card>
    </section>
  )
}