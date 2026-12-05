import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { getEditorText, setEditorText } from '../../test/editor'
import { Format } from './Format'

describe('Format', () => {
  it('formats as the input changes and switches style', async () => {
    const user = userEvent.setup()
    render(<Format />)
    setEditorText('JSON input', '{"a":[1]}')
    expect(getEditorText('Formatted output')).toBe('{\n  "a": [\n    1\n  ]\n}')
    expect(screen.getByText('Valid JSON')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Minify' }))
    expect(screen.getByRole('button', { name: 'Minify' })).toHaveAttribute('aria-pressed', 'true')
    expect(getEditorText('Formatted output')).toBe('{"a":[1]}')
  })

  it('reports invalid JSON with its line', () => {
    render(<Format />)
    setEditorText('JSON input', '{\n"a" 1}')
    expect(screen.getByText('Line 2 · Expected ":" after key')).toBeInTheDocument()
    expect(getEditorText('Formatted output')).toBe('')
  })
})
