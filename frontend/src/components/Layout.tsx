import React from 'react'

import { Button, SegmentedProgress } from '@my-app/ui-library'
import { NavLink, Outlet } from 'react-router-dom'

import { useLanguage } from '../context/language'
import { useTheme } from '../context/theme'
import { calculateGoalProgress, calculateOverallProgress } from '../domain/okr'

import type { Goal } from '../domain/okr'

export interface LayoutProps {
  goals: Goal[]
}

export const Layout: React.FC<LayoutProps> = ({ goals }) => {
  const { theme, toggleTheme } = useTheme()
  const { language, t, toggleLanguage } = useLanguage()
  const overallProgress = calculateOverallProgress(goals)
  const completedCount = goals.filter((goal) => calculateGoalProgress(goal) >= 100).length
  const activeCount = goals.length - completedCount

  return (
    <div className="app">
      <header className="appHeader">
        <div className="headerTop">
          <div>
            <h1 className="appTitle">{t.appTitle}</h1>
            <p className="appSubtitle">{t.appSubtitle}</p>
          </div>
          <div className="headerControls">
            <Button
              type="button"
              variant="secondary"
              size="small"
              onClick={toggleTheme}
            >
              {theme === 'dark' ? t.themeToLight : t.themeToDark}
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="small"
              onClick={toggleLanguage}
            >
              {language === 'ru' ? 'EN' : 'RU'}
            </Button>
          </div>
        </div>

        <nav className="navBar" aria-label={t.navAriaLabel}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `navLink ${isActive ? 'navLinkActive' : ''}`}
          >
            {t.navActiveGoals(activeCount)}
          </NavLink>
          <NavLink
            to="/create"
            className={({ isActive }) => `navLink ${isActive ? 'navLinkActive' : ''}`}
          >
            {t.navCreateGoal}
          </NavLink>
          <NavLink
            to="/completed"
            className={({ isActive }) => `navLink ${isActive ? 'navLinkActive' : ''}`}
          >
            {t.navCompleted(completedCount)}
          </NavLink>
          <NavLink
            to="/components"
            className={({ isActive }) => `navLink ${isActive ? 'navLinkActive' : ''}`}
          >
            {t.navComponents}
          </NavLink>
        </nav>

        <div className="overallBox">
          <SegmentedProgress
            value={overallProgress}
            label={t.overallProgressLabel}
            showValue
            ariaLabel={t.overallProgressLabel}
          />
        </div>
      </header>

      <main className="pageContent">
        <Outlet />
      </main>
    </div>
  )
}