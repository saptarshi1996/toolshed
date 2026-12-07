import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { getEditorText, setEditorText } from '../../test/editor'
import { FromCsv } from './FromCsv'

describe('FromCsv', () => {
  it('converts as the input changes, with types optional', async () => {
    const user = userEvent.setup()
    render(<FromCsv />)
    setEditorText('CSV input', 'a\n1')
    expect(getEditorText('JSON output')).toContain('"a": 1')

    await user.click(screen.getByRole('checkbox', { name: 'Detect numbers and booleans' }))
    expect(getEditorText('JSON output')).toContain('"a": "1"')
  })

  it('reports a bad row with its line', () => {
    render(<FromCsv />)
    setEditorText('CSV input', 'a\n1,2')
    expect(screen.getByText('Line 2 · This row has 2 values for 1 column')).toBeInTheDocument()
    expect(getEditorText('JSON output')).toBe('')
    expect(screen.getByRole('button', { name: 'Download' })).toBeDisabled()
  })
})
