import { describe, expect, it } from 'vitest'
import { createJob, getJobResults } from './api'

describe('api mock boundary', () => {
  it('creates a mock job id that is not the fixed example id', async () => {
    const result = await createJob({ detectionType: 'trademark', brand: 'NORTHBIRD', category: 'apparel', market: 'UK', productLink: 'https://example.com/product', title: '', hasFile: false })
    expect(result.jobId).not.toBe('1001')
    expect(result.jobId).toMatch(/^mock-/)
  })

  it('returns null for unknown non-mock results', async () => {
    await expect(getJobResults('unknown')).resolves.toBeNull()
  })
})
