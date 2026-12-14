import { fireEvent, render, screen } from '@testing-library/react'

import { ProgressSliderItem } from '../index'

describe('ProgressSliderItem', () => {
  test('renders title, badge, meta text and handles slider and number input changes', () => {
    const onChange = jest.fn()

    render(
      <ProgressSliderItem
        title="Item 1"
        value={3}
        max={10}
        metaText="3 of 10"
        badgeText="30%"
        sliderAriaLabel="Slider for Item 1"
        inputAriaLabel="Input for Item 1"
        onChange={onChange}
      />
    )

    expect(screen.getByText('Item 1')).toBeInTheDocument()
    expect(screen.getByText('3 of 10')).toBeInTheDocument()
    expect(screen.getByText('30%')).toBeInTheDocument()

    const slider = screen.getByLabelText('Slider for Item 1')
    const numberInput = screen.getByLabelText('Input for Item 1')

    fireEvent.change(slider, { target: { value: '7' } })
    expect(onChange).toHaveBeenCalledWith(7)

    fireEvent.change(numberInput, { target: { value: '9' } })
    expect(onChange).toHaveBeenCalledWith(9)

    fireEvent.change(numberInput, { target: { value: '-2' } })
    expect(onChange).toHaveBeenCalledTimes(2)
  })

  test('supports explicit progressPercent, zero max, and disabled state', () => {
    const onChange = jest.fn()

    render(
      <ProgressSliderItem
        title="Disabled Item"
        value={0}
        max={0}
        disabled
        onChange={onChange}
      />
    )

    const slider = screen.getByLabelText('Disabled Item')
    const numberInput = screen.getByLabelText('Disabled Item value')

    expect(slider).toBeDisabled()
    expect(numberInput).toBeDisabled()
  })

  test('uses explicit progressPercent when provided', () => {
    render(
      <ProgressSliderItem
        title="Custom Percent"
        value={999}
        max={1000}
        progressPercent={99}
        onChange={jest.fn()}
      />
    )

    expect(screen.getByRole('progressbar', { name: 'Custom Percent progress' })).toHaveAttribute('aria-valuenow', '99')
  })
})