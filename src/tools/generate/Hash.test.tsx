import { render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { setEditorText } from '../../test/editor'
import { Hash } from './Hash'

describe('Hash', () => {
  it('shows the digests of the current text', async () => {
    render(<Hash />)
    setEditorText('Text input', 'abc')
    await waitFor(() =>
      expect(screen.getByRole('status', { name: 'SHA-256' })).toHaveTextContent(
        'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
      ),
    )
  })
})
