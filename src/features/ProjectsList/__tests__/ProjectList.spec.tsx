import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

describe('ProjectList', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  it('renders loading state', async () => {
    // Mock Vue Query for THIS test
    vi.doMock('../composables/useProjectsList', () => ({
      useProjectsList: () => ({
        data: { value: null },
        isPending: true,
        isError: false,
        error: null,
        refetch: vi.fn(),
      }),
    }))
    const { default: ProjectList } = await import('../components/ProjectList.vue')

    const wrapper = mount(ProjectList)

    expect(wrapper.text()).toContain('Loading projects...')
  })

  it('renders error state', async () => {
    vi.doMock('../composables/useProjectsList', () => ({
      useProjectsList: () => ({
        data: { value: null },
        isPending: false,
        isError: true,
        error: { message: 'Failed to load' },
        refetch: vi.fn(),
      }),
    }))

    const { default: ProjectList } = await import('../components/ProjectList.vue')

    const wrapper = mount(ProjectList)

    expect(wrapper.find('[data-testid="error-message"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="retry-button"]').exists()).toBe(true)
  })

  it('retries fetching projects on Retry button click', async () => {
    const mockRefetch = vi.fn()

    vi.doMock('../composables/useProjectsList', () => ({
      useProjectsList: () => ({
        data: { value: null },
        isPending: false,
        isError: true,
        error: { message: 'Failed to load' },
        refetch: mockRefetch,
      }),
    }))

    const { default: ProjectList } = await import('../components/ProjectList.vue')

    const wrapper = mount(ProjectList)

    await wrapper.find('[data-testid="retry-button"]').trigger('click')

    expect(mockRefetch).toHaveBeenCalled()
  })

  it('renders list of projects', async () => {
    vi.doMock('../composables/useProjectsList', () => ({
      useProjectsList: () => ({
        data: {
          value: [
            {
              id: 1,
              name: 'Project A',
              description: 'Description A',
              status: 'active',
              createdAt: '2024-01-01',
            },
          ],
        },
        isPending: false,
        isError: false,
        error: null,
        refetch: vi.fn(),
      }),
    }))

    const { default: ProjectList } = await import('../components/ProjectList.vue')

    const wrapper = mount(ProjectList)

    expect(wrapper.text()).toContain('Project A')
    expect(wrapper.findComponent({ name: 'ProjectCard' }).exists()).toBe(true)
  })

  it('renders empty filtered state', async () => {
    vi.doMock('../composables/useProjectsList', () => ({
      useProjectsList: () => ({
        data: {
          value: [{ id: 1, name: 'Test Project', description: '', status: 'active' }],
        },
        isPending: false,
        isError: false,
        error: null,
        refetch: vi.fn(),
      }),
    }))

    const { default: ProjectList } = await import('../components/ProjectList.vue')

    const wrapper = mount(ProjectList)

    // simulate search input
    await wrapper.findComponent({ name: 'SearchBar' }).vm.$emit('submitSearch', 'zzz')

    expect(wrapper.text()).toContain('No projects found')
  })
})
