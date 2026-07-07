import { render, screen, fireEvent } from '@testing-library/react'
import HomeworkCard from '../src/Componets/HomeworkCard'

describe('HomeworkCard', () => {
  const baseItem = {
    id: 1,
    tag: 'macro',
    title: 'Crossmap when they show',
    description: 'Check their cs the moment the jungler shows on the map',
    completed: false
  }

  it('renders the tag title and description', () => {
    render(<HomeworkCard item={baseItem} />)
    expect(screen.getByText('macro')).toBeInTheDocument()
    expect(screen.getByText('Crossmap when they show')).toBeInTheDocument()
    expect(screen.getByText(/check their cs/i)).toBeInTheDocument()
  })

  it('calls onComplete when the mark complete button is clicked', () => {
    const handleComplete = jest.fn()
    render(<HomeworkCard item={baseItem} onComplete={handleComplete} />)

    fireEvent.click(screen.getByRole('button', { name: /mark complete/i }))

    expect(handleComplete).toHaveBeenCalledWith(1)
  })

  it('shows a completed badge and does not call onComplete again once completed', () => {
    const handleComplete = jest.fn()
    render(<HomeworkCard item={{ ...baseItem, completed: true }} onComplete={handleComplete} />)

    const button = screen.getByRole('button', { name: /completed/i })
    fireEvent.click(button)

    expect(handleComplete).not.toHaveBeenCalled()
  })

  it('does not render a button when onComplete is not provided', () => {
    render(<HomeworkCard item={baseItem} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
