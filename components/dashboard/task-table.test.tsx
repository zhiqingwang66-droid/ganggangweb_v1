import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { mockJobs } from '@/lib/mock-data'
import TaskTable from './task-table'

describe('TaskTable', () => {
  it('filters jobs by keyword', async () => {
    render(<TaskTable jobs={mockJobs} />)
    await userEvent.type(screen.getByLabelText('搜索任务'), 'ACTIVEWEAR')
    expect(screen.getByText(/ACTIVEWEAR/)).toBeInTheDocument()
    expect(screen.queryByText(/DZMZIVAWEBIA/)).not.toBeInTheDocument()
  })
})
