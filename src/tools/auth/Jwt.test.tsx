import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { getEditorText, setEditorText } from '../../test/editor'
import { Jwt } from './Jwt'

// {"alg":"HS256"} . {"sub":"1","exp":1}
const EXPIRED = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiZXhwIjoxfQ.sig'

describe('Jwt', () => {
  it('opens empty', () => {
    render(<Jwt />)
    expect(screen.getByRole('heading', { name: 'Decode JWT' })).toBeInTheDocument()
    expect(getEditorText('Header output')).toBe('')
    expect(getEditorText('Payload output')).toBe('')
  })

  it('shows the decoded token and that it has expired', () => {
    render(<Jwt />)
    setEditorText('Token input', EXPIRED)
    expect(getEditorText('Header output')).toContain('"alg": "HS256"')
    expect(getEditorText('Payload output')).toContain('"sub": "1"')
    expect(screen.getByText('Expired')).toBeInTheDocument()
    expect(screen.getByText('Expires')).toBeInTheDocument()
  })

  it('reports a bad token and clears the output', () => {
    render(<Jwt />)
    setEditorText('Token input', EXPIRED)
    setEditorText('Token input', 'nope')
    expect(screen.getByRole('alert')).toHaveTextContent('three parts')
    expect(getEditorText('Payload output')).toBe('')
  })
})
