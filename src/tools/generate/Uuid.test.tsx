import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { getEditorText } from '../../test/editor'
import { Uuid } from './Uuid'

const lines = () => getEditorText('UUID output').split('\n')

describe('Uuid', () => {
  it('starts with five version 4 UUIDs', () => {
    render(<Uuid />)
    expect(lines()).toHaveLength(5)
    expect(lines()[0][14]).toBe('4')
  })

  it('generates the number asked for, within the limit', async () => {
    const user = userEvent.setup()
    render(<Uuid />)
    const count = screen.getByRole('spinbutton', { name: 'How many' })
    await user.clear(count)
    await user.type(count, '5000')
    await user.click(screen.getByRole('button', { name: 'Generate' }))
    expect(lines()).toHaveLength(1000)
  })

  it('switches to version 7', async () => {
    const user = userEvent.setup()
    render(<Uuid />)
    await user.click(screen.getByRole('button', { name: 'Version 7' }))
    expect(lines()[0][14]).toBe('7')
  })
})
