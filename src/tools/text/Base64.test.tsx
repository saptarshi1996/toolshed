import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { getEditor, getEditorText, setEditorText } from '../../test/editor'
import { Base64 } from './Base64'

describe('Base64', () => {
  it('opens with both editors empty', () => {
    render(<Base64 />)
    expect(screen.getByRole('heading', { name: 'Text to Base64' })).toBeInTheDocument()
    expect(getEditorText('Text input')).toBe('')
    expect(getEditorText('Base64 output')).toBe('')
    expect(screen.getByRole('button', { name: 'Copy' })).toBeDisabled()
  })

  it('encodes as the text changes', () => {
    render(<Base64 />)
    setEditorText('Text input', 'Hello, World!')
    expect(getEditorText('Base64 output')).toBe('SGVsbG8sIFdvcmxkIQ==')
    setEditorText('Text input', '')
    expect(getEditorText('Base64 output')).toBe('')
  })

  it('copies the output and keeps it read-only', async () => {
    const user = userEvent.setup()
    render(<Base64 />)
    setEditorText('Text input', 'hi')
    await user.click(screen.getByRole('button', { name: 'Copy' }))
    expect(await navigator.clipboard.readText()).toBe('aGk=')
    expect(getEditor('Base64 output').state.readOnly).toBe(true)
  })
})
