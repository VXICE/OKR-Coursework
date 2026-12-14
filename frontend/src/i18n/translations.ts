import type { OkrStatus } from '../domain/okr'

export type Language = 'ru' | 'en'

export interface Translations {
  appTitle: string
  appSubtitle: string
  navAriaLabel: string
  navActiveGoals: (count: number) => string
  navCreateGoal: string
  navCompleted: (count: number) => string
  navComponents: string
  overallProgressLabel: string
  themeToLight: string
  themeToDark: string
  themeToggleAria: string
  languageToggleAria: string
  activeGoalsHeading: (count: number) => string
  newGoalButton: string
  emptyActiveGoals: string
  createGoalButton: string
  openGoalAndAddKr: string
  openGoal: string
  createGoalCardTitle: string
  goalTitleLabel: string
  goalTitlePlaceholder: string
  goalDeadlineLabel: string
  goalDeadlinePlaceholder: string
  goalTitleError: string
  goalDeadlineError: string
  cancelButton: string
  goalNotFoundTitle: string
  goalNotFoundText: string
  backToGoalsButton: string
  backToActiveGoalsLink: string
  addKrCardTitle: string
  krTitleLabel: string
  krTitlePlaceholder: string
  krTargetLabel: string
  krTitleError: string
  krTargetError: string
  addKrButton: string
  completedGoalsHeading: (count: number) => string
  emptyCompletedGoals: string
  notFoundTitle: string
  notFoundText: string
  returnToGoalsButton: string
  duePrefix: string
  goalProgressLabel: string
  goalProgressAria: (title: string) => string
  makeUrgentButton: string
  normalStatusButton: string
  noKeyResults: string
  contributionBadge: (contribution: number, maxShare: number) => string
  krStatsText: (current: number, target: number, percent: number) => string
  krSliderAria: (title: string) => string
  krInputAria: (title: string) => string
  statusLabels: Record<OkrStatus, string>
  demoTitle: string
  demoSubtitle: string
  demoButtonsTitle: string
  demoButtonPrimary: string
  demoButtonSecondary: string
  demoButtonSmall: string
  demoButtonMedium: string
  demoClickCounter: (count: number) => string
  demoBadgesTitle: string
  demoBadgeDefault: string
  demoBadgeMuted: string
  demoBadgeActive: string
  demoBadgeHighlight: string
  demoBadgeSolid: string
  demoCardsTitle: string
  demoCardTitledHeading: string
  demoCardTitledBody: string
  demoCardPlainBody: string
  demoProgressTitle: string
  demoProgressControlLabel: string
  demoProgressMdLabel: string
  demoProgressSmLabel: string
  demoSliderItemTitle: string
  demoSliderItemSampleTitle: string
  demoSliderItemBadge: (percent: number) => string
  demoSliderItemMeta: (value: number, max: number) => string
  demoOkrCompositeTitle: string
  demoSampleGoalTitle: string
  demoSampleKr1: string
  demoSampleKr2: string
}

export const translations: Record<Language, Translations> = {
  ru: {
    appTitle: 'Отслеживание целей OKR',
    appSubtitle: 'Управление целями и ключевыми результатами',
    navAriaLabel: 'Основная навигация',
    navActiveGoals: (count) => `Активные цели (${count})`,
    navCreateGoal: 'Создать цель',
    navCompleted: (count) => `Выполненные (${count})`,
    navComponents: 'Компоненты',
    overallProgressLabel: 'Общий прогресс по всем целям',
    themeToLight: 'Светлая тема',
    themeToDark: 'Тёмная тема',
    themeToggleAria: 'Переключить тему оформления',
    languageToggleAria: 'Переключить язык интерфейса',
    activeGoalsHeading: (count) => `Активные цели (${count})`,
    newGoalButton: 'Новая цель',
    emptyActiveGoals: 'У вас пока нет активных целей. Создайте первую цель, чтобы начать отслеживать прогресс.',
    createGoalButton: 'Создать цель',
    openGoalAndAddKr: 'Открыть цель и добавить KR →',
    openGoal: 'Открыть цель →',
    createGoalCardTitle: 'Добавить новую цель',
    goalTitleLabel: 'Название цели',
    goalTitlePlaceholder: 'Например: Выучить английский',
    goalDeadlineLabel: 'Срок выполнения (ДД.ММ.ГГГГ)',
    goalDeadlinePlaceholder: '31.12.2026',
    goalTitleError: 'Название цели не должно быть пустым, длиннее 100 символов или начинаться со слэша (/).',
    goalDeadlineError: 'Неверный формат даты или указана прошедшая дата! Введите дату в формате ДД.ММ.ГГГГ (например, 31.12.2026).',
    cancelButton: 'Отмена',
    goalNotFoundTitle: 'Цель не найдена',
    goalNotFoundText: 'Цель с указанным номером отсутствует.',
    backToGoalsButton: 'Вернуться к списку целей',
    backToActiveGoalsLink: '← Назад к активным целям',
    addKrCardTitle: 'Привязать ключевой результат',
    krTitleLabel: 'Краткое описание ключевого результата',
    krTitlePlaceholder: 'Например: Изучить Past Simple',
    krTargetLabel: 'Целевое значение (больше 0)',
    krTitleError: 'Описание не должно быть пустым, длиннее 100 символов или начинаться со слэша (/).',
    krTargetError: 'Целевое значение должно быть числом больше 0.',
    addKrButton: 'Добавить ключевой результат',
    completedGoalsHeading: (count) => `Выполненные цели (${count})`,
    emptyCompletedGoals: 'Выполненных целей пока нет. Когда прогресс цели достигнет 100%, она появится здесь.',
    notFoundTitle: '404 - Страница не найдена',
    notFoundText: 'Запрошенная страница не существует.',
    returnToGoalsButton: 'Вернуться к целям',
    duePrefix: 'до',
    goalProgressLabel: 'Прогресс цели',
    goalProgressAria: (title) => `Прогресс цели ${title}`,
    makeUrgentButton: 'Сделать срочным',
    normalStatusButton: 'Обычный статус',
    noKeyResults: 'Нет ключевых результатов',
    contributionBadge: (contribution, maxShare) => `Вклад в цель: ${contribution}% из ${maxShare}%`,
    krStatsText: (current, target, percent) => `выполнено ${current} из ${target} (${percent}%)`,
    krSliderAria: (title) => `Ползунок прогресса для ${title}`,
    krInputAria: (title) => `Текущее значение для ${title}`,
    statusLabels: {
      not_started: 'Не начато',
      in_progress: 'В работе',
      urgent: 'Срочное',
      completed: 'Выполнено',
    },
    demoTitle: 'Витрина компонентов',
    demoSubtitle: 'Интерактивная демонстрация всех компонентов ui-library и составных блоков приложения',
    demoButtonsTitle: 'Button',
    demoButtonPrimary: 'Основная',
    demoButtonSecondary: 'Второстепенная',
    demoButtonSmall: 'Маленькая',
    demoButtonMedium: 'Средняя',
    demoClickCounter: (count) => `Нажатий: ${count}`,
    demoBadgesTitle: 'Badge',
    demoBadgeDefault: 'Обычный',
    demoBadgeMuted: 'Приглушённый',
    demoBadgeActive: 'Активный',
    demoBadgeHighlight: 'Выделенный',
    demoBadgeSolid: 'Контрастный',
    demoCardsTitle: 'Card',
    demoCardTitledHeading: 'Карточка с заголовком',
    demoCardTitledBody: 'Универсальный контейнер для форм, разделов и информационных блоков.',
    demoCardPlainBody: 'Карточка без заголовка - отображает только переданное содержимое.',
    demoProgressTitle: 'SegmentedProgress',
    demoProgressControlLabel: 'Изменить значение прогресса',
    demoProgressMdLabel: 'Обычный размер (md)',
    demoProgressSmLabel: 'Компактный размер (sm)',
    demoSliderItemTitle: 'ProgressSliderItem',
    demoSliderItemSampleTitle: 'ProgressSliderItem',
    demoSliderItemBadge: (percent) => `Прогресс: ${percent}%`,
    demoSliderItemMeta: (value, max) => `значение ${value} из ${max}`,
    demoOkrCompositeTitle: 'OkrGoalCard + KeyResultList',
    demoSampleGoalTitle: 'OkrGoalCard',
    demoSampleKr1: 'KeyResultList (ProgressSliderItem #1)',
    demoSampleKr2: 'KeyResultList (ProgressSliderItem #2)',
  },
  en: {
    appTitle: 'OKR Goal Tracker',
    appSubtitle: 'Manage objectives and key results',
    navAriaLabel: 'Main navigation',
    navActiveGoals: (count) => `Active Goals (${count})`,
    navCreateGoal: 'Create Goal',
    navCompleted: (count) => `Completed (${count})`,
    navComponents: 'Components',
    overallProgressLabel: 'Overall progress across all goals',
    themeToLight: 'Light theme',
    themeToDark: 'Dark theme',
    themeToggleAria: 'Toggle color theme',
    languageToggleAria: 'Switch interface language',
    activeGoalsHeading: (count) => `Active Goals (${count})`,
    newGoalButton: 'New Goal',
    emptyActiveGoals: 'You have no active goals yet. Create your first goal to start tracking progress.',
    createGoalButton: 'Create Goal',
    openGoalAndAddKr: 'Open goal & add KR →',
    openGoal: 'Open goal →',
    createGoalCardTitle: 'Add a new goal',
    goalTitleLabel: 'Goal title',
    goalTitlePlaceholder: 'e.g. Learn English',
    goalDeadlineLabel: 'Deadline (DD.MM.YYYY)',
    goalDeadlinePlaceholder: '31.12.2026',
    goalTitleError: 'Goal title cannot be empty, longer than 100 characters, or start with a slash (/).',
    goalDeadlineError: 'Invalid or past date! Enter a date in DD.MM.YYYY format (e.g. 31.12.2026).',
    cancelButton: 'Cancel',
    goalNotFoundTitle: 'Goal not found',
    goalNotFoundText: 'No goal exists with the specified ID.',
    backToGoalsButton: 'Back to goals list',
    backToActiveGoalsLink: '← Back to active goals',
    addKrCardTitle: 'Attach a key result',
    krTitleLabel: 'Key result description',
    krTitlePlaceholder: 'e.g. Master Past Simple',
    krTargetLabel: 'Target value (greater than 0)',
    krTitleError: 'Description cannot be empty, longer than 100 characters, or start with a slash (/).',
    krTargetError: 'Target value must be a number greater than 0.',
    addKrButton: 'Add key result',
    completedGoalsHeading: (count) => `Completed Goals (${count})`,
    emptyCompletedGoals: 'No completed goals yet. Once a goal reaches 100% progress, it will appear here.',
    notFoundTitle: '404 - Page Not Found',
    notFoundText: 'The requested page does not exist.',
    returnToGoalsButton: 'Back to goals',
    duePrefix: 'due',
    goalProgressLabel: 'Goal progress',
    goalProgressAria: (title) => `Goal progress for ${title}`,
    makeUrgentButton: 'Mark urgent',
    normalStatusButton: 'Normal status',
    noKeyResults: 'No key results',
    contributionBadge: (contribution, maxShare) => `Goal contribution: ${contribution}% of ${maxShare}%`,
    krStatsText: (current, target, percent) => `completed ${current} of ${target} (${percent}%)`,
    krSliderAria: (title) => `Progress slider for ${title}`,
    krInputAria: (title) => `Current value for ${title}`,
    statusLabels: {
      not_started: 'Not started',
      in_progress: 'In progress',
      urgent: 'Urgent',
      completed: 'Completed',
    },
    demoTitle: 'Components Showcase',
    demoSubtitle: 'Interactive showcase of all ui-library components and composite app blocks',
    demoButtonsTitle: 'Button',
    demoButtonPrimary: 'Primary',
    demoButtonSecondary: 'Secondary',
    demoButtonSmall: 'Small',
    demoButtonMedium: 'Medium',
    demoClickCounter: (count) => `Clicks: ${count}`,
    demoBadgesTitle: 'Badge',
    demoBadgeDefault: 'Default',
    demoBadgeMuted: 'Muted',
    demoBadgeActive: 'Active',
    demoBadgeHighlight: 'Highlight',
    demoBadgeSolid: 'Solid',
    demoCardsTitle: 'Card',
    demoCardTitledHeading: 'Card with title',
    demoCardTitledBody: 'A generic container for forms, sections, and informational blocks.',
    demoCardPlainBody: 'A card without a title - renders only its child content.',
    demoProgressTitle: 'SegmentedProgress',
    demoProgressControlLabel: 'Adjust progress value',
    demoProgressMdLabel: 'Medium size (md)',
    demoProgressSmLabel: 'Compact size (sm)',
    demoSliderItemTitle: 'ProgressSliderItem',
    demoSliderItemSampleTitle: 'ProgressSliderItem',
    demoSliderItemBadge: (percent) => `Progress: ${percent}%`,
    demoSliderItemMeta: (value, max) => `value ${value} of ${max}`,
    demoOkrCompositeTitle: 'OkrGoalCard + KeyResultList',
    demoSampleGoalTitle: 'OkrGoalCard',
    demoSampleKr1: 'KeyResultList (ProgressSliderItem #1)',
    demoSampleKr2: 'KeyResultList (ProgressSliderItem #2)',
  },
}