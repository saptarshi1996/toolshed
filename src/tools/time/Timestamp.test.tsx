import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Timestamp } from './Timestamp'

const input = () => screen.getByRole('textbox', { name: 'Timestamp or date' })

describe('Timestamp', () => {
  it('converts a timestamp', async () => {
    const user = userEvent.setup()
    render(<Timestamp />)
    await user.type(input(), '1700000000')
    expect(screen.getByText('Read as seconds.')).toBeInTheDocument()
    expect(screen.getByRole('status', { name: 'ISO 8601' })).toHaveTextContent('2023-11-14T22:13:20.000Z')
  })

  it('fills in the current time', async () => {
    const user = userEvent.setup()
    render(<Timestamp />)
    await user.click(screen.getByRole('button', { name: 'Now' }))
    expect((input() as HTMLInputElement).value).toMatch(/^\d{10}$/)
  })

  it('reports what it cannot read', async () => {
    const user = userEvent.setup()
    render(<Timestamp />)
    await user.type(input(), 'soon')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a Unix timestamp')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })
})
