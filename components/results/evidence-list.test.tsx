import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import EvidenceList from './evidence-list'

const evidence = [{ id: 'ev-1', category: 'trademark' as const, matched: 'ACTIVEWEAR', source: 'USPTO', similarity: 0.89, description: '品牌词与注册商标高度近似。', imageUrl: '/evidence/activewear.svg' }]

describe('EvidenceList', () => {
  it('expands evidence details when clicked', async () => {
    render(<EvidenceList evidence={evidence} />)
    expect(screen.queryByText('品牌词与注册商标高度近似。')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /ACTIVEWEAR/ }))
    expect(screen.getByText('品牌词与注册商标高度近似。')).toBeInTheDocument()
  })
})
