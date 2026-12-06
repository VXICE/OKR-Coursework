import { render, screen } from '@testing-library/react'

import { Badge } from '../index'

describe('Badge', () => {
  test('renders children with default variant', () => {
    const { container } = render(<Badge>Status</Badge>)

    expect(screen.getByText('Status')).toBeInTheDocument()
    expect(container.firstChild).toHaveClass('badge--default')
  })

  test('applies variant and custom className', () => {
    const { container } = render(
      <Badge variant="solid" className="extra">
        Done
      </Badge>
    )

    expect(screen.getByText('Done')).toBeInTheDocument()
    expect(container.firstChild).toHaveClass('badge--solid')
    expect(container.firstChild).toHaveClass('extra')
  })
})