import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import AuthForm from './auth-form'

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }))

describe('AuthForm', () => {
  it('starts a countdown after requesting a code with a valid phone number', async () => {
    render(<AuthForm />)
    await userEvent.type(screen.getByLabelText('手机号'), '13800000000')
    await userEvent.click(screen.getByRole('button', { name: '获取验证码' }))
    expect(screen.getByRole('button', { name: /秒后重试/ })).toBeDisabled()
  })
})
