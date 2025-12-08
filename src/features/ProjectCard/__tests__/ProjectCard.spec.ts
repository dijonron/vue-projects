import { beforeAll, describe, it, expect } from 'vitest'
import ProjectCard from '../components/ProjectCard.vue'
import type { Project } from '@/types/project'
import { mount } from '@vue/test-utils'

describe('ProjectCard', () => {
  const project: Project = {
    id: '1',
    name: 'Test Project',
    description: 'This is a test project',
    status: 'active',
    owner: 'Test Owner',
    createdAt: '1999-01-01T19:00:00Z',
  }

  it('should render project information correctly', () => {
    // Arrange
    const wrapper = mount(ProjectCard, { props: { project } })

    // Assert
    expect(wrapper.text()).toContain('Test Project')
    expect(wrapper.text()).toContain('active')
    expect(wrapper.text()).toContain('Test Owner')
    expect(wrapper.text()).toContain('Created At: 1/1/1999')
    expect(wrapper.find('[data-testid="toggle-details-button"]').exists()).toBe(true)

    // Assert - description is not shown initially
    expect(wrapper.text()).not.toContain('This is a test project')
  })

  it('should toggle project details on button click', async () => {
    // Arrange
    const wrapper = mount(ProjectCard, { props: { project } })
    const button = wrapper.find('[data-testid="toggle-details-button"]')

    // Act - click to show details
    await button.trigger('click')

    // Assert - description is shown
    expect(wrapper.text()).toContain('This is a test project')
    expect(button.text()).toBe('Hide details')

    // Act - click to hide details
    await button.trigger('click')

    // Assert - description is hidden again
    expect(wrapper.text()).not.toContain('This is a test project')
    expect(button.text()).toBe('View details')
  })
})
