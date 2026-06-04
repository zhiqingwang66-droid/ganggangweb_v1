import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import DetectionForm from './detection-form'

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }))

describe('DetectionForm', () => {
  it('keeps submit disabled until required fields are valid', async () => {
    render(<DetectionForm />)
    expect(screen.getByRole('button', { name: '提交检测' })).toBeDisabled()
    await userEvent.click(screen.getByRole('radio', { name: '商标检测' }))
    await userEvent.type(screen.getByLabelText('商品链接'), 'https://www.amazon.com/dp/B0F4CGDH2P')
    await userEvent.type(screen.getByLabelText('品牌名'), 'ACTIVEWEAR')
    await userEvent.selectOptions(screen.getByLabelText('商品类目'), 'shoes')
    await userEvent.selectOptions(screen.getByLabelText('目标市场'), 'US')
    expect(screen.getByRole('button', { name: '提交检测' })).toBeEnabled()
  })
})
