import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Example } from './Example'

describe('Example Component', () => {
  it('renders with initial count', () => {
    render(<Example initialCount={5} />)
    expect(screen.getByText('Count: 5')).toBeInTheDocument()
  })

  it('increments count when increment button is clicked', async () => {
    const user = userEvent.setup()
    render(<Example />)

    const incrementButton = screen.getByRole('button', { name: /increment/i })
    await user.click(incrementButton)

    expect(screen.getByText('Count: 1')).toBeInTheDocument()
  })

  it('decrements count when decrement button is clicked', async () => {
    const user = userEvent.setup()
    render(<Example initialCount={5} />)

    const decrementButton = screen.getByRole('button', { name: /decrement/i })
    await user.click(decrementButton)

    expect(screen.getByText('Count: 4')).toBeInTheDocument()
  })

  it('handles multiple clicks correctly', async () => {
    const user = userEvent.setup()
    render(<Example />)

    const incrementButton = screen.getByRole('button', { name: /increment/i })
    await user.click(incrementButton)
    await user.click(incrementButton)
    await user.click(incrementButton)

    expect(screen.getByText('Count: 3')).toBeInTheDocument()
  })
})
