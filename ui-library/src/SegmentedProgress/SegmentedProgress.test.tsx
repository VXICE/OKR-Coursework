import { render, screen } from '@testing-library/react'

import { SegmentedProgress } from '../index'

describe('SegmentedProgress', () => {
  test('renders 10 segments by default and fills according to value', () => {
    render(<SegmentedProgress value={65} label="Completion" showValue />)

    expect(screen.getByText('Completion')).toBeInTheDocument()
    expect(screen.getByText('65%')).toBeInTheDocument()

    const bar = screen.getByRole('progressbar', { name: 'Completion' })

    expect(bar).toHaveAttribute('aria-valuenow', '65')

    const segments = screen.getAllByTestId('progress-segment')

    expect(segments).toHaveLength(10)
    expect(segments.filter((el) => el.getAttribute('data-filled') === 'true')).toHaveLength(6)
  })

  test('clamps out-of-range values and supports compact size', () => {
    const { rerender } = render(<SegmentedProgress value={-20} size="sm" ariaLabel="Mini" />)

    expect(screen.getByRole('progressbar', { name: 'Mini' })).toHaveAttribute('aria-valuenow', '0')
    expect(
      screen.getAllByTestId('progress-segment').filter((el) => el.getAttribute('data-filled') === 'true')
    ).toHaveLength(0)

    rerender(<SegmentedProgress value={140} segments={5} />)

    expect(screen.getByRole('progressbar', { name: 'Progress' })).toHaveAttribute('aria-valuenow', '100')
    expect(screen.getAllByTestId('progress-segment')).toHaveLength(5)
    expect(
      screen.getAllByTestId('progress-segment').filter((el) => el.getAttribute('data-filled') === 'true')
    ).toHaveLength(5)
  })
})