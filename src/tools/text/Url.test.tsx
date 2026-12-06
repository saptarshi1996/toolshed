import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { getEditorText, setEditorText } from '../../test/editor'
import { Url } from './Url'

describe('Url', () => {
  it('encodes, then decodes after switching direction', async () => {
    const user = userEvent.setup()
    render(<Url />)
    setEditorText('URL input', 'a b&c')
    expect(getEditorText('URL output')).toBe('a%20b%26c')

    await user.click(screen.getByRole('button', { name: 'Decode' }))
    setEditorText('URL input', 'a%20b')
    expect(getEditorText('URL output')).toBe('a b')
  })

  it('reports a broken sequence', async () => {
    const user = userEvent.setup()
    render(<Url />)
    await user.click(screen.getByRole('button', { name: 'Decode' }))
    setEditorText('URL input', '%zz')
    expect(screen.getByText(/Not a valid encoded string/)).toBeInTheDocument()
    expect(getEditorText('URL output')).toBe('')
  })
})
