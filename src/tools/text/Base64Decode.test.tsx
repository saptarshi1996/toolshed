import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { getEditor, getEditorText, setEditorText } from '../../test/editor'
import { Base64Decode } from './Base64Decode'

describe('Base64Decode', () => {
  it('opens with both editors empty', () => {
    render(<Base64Decode />)
    expect(screen.getByRole('heading', { name: 'Base64 to Text' })).toBeInTheDocument()
    expect(getEditorText('Base64 input')).toBe('')
    expect(getEditorText('Decoded output')).toBe('')
    expect(screen.getByRole('button', { name: 'Copy' })).toBeDisabled()
  })

  it('decodes as the input changes', () => {
    render(<Base64Decode />)
    setEditorText('Base64 input', 'SGVsbG8sIFdvcmxkIQ==')
    expect(getEditorText('Decoded output')).toBe('Hello, World!')
    expect(getEditor('Decoded output').state.readOnly).toBe(true)
  })

  it('reports invalid Base64 and clears the output', () => {
    render(<Base64Decode />)
    setEditorText('Base64 input', 'a$b')
    expect(screen.getByText('Not valid Base64')).toBeInTheDocument()
    expect(getEditorText('Decoded output')).toBe('')
  })
})
