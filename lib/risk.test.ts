import { describe, expect, it } from 'vitest'
import { getRiskLevelByScore, getRiskMeta } from './risk'

describe('risk helpers', () => {
  it('maps scores to risk levels', () => {
    expect(getRiskLevelByScore(82)).toBe('high')
    expect(getRiskLevelByScore(55)).toBe('medium')
    expect(getRiskLevelByScore(20)).toBe('low')
  })

  it('returns labels and classes for high risk', () => {
    expect(getRiskMeta('high')).toMatchObject({ label: '高风险', tone: 'danger' })
  })
})
