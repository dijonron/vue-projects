import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ProjectStatusBadge from '../components/ProjectStatusBadge.vue'

describe('ProjectStatusBadge', () => {
  it('should render active status correctly', () => {
    // Arrange
    const wrapper = mount(ProjectStatusBadge, { props: { projectStatus: 'active' } })

    // Assert
    expect(wrapper.text()).toBe('active')
    expect(wrapper.classes()).toContain('bg-green-200')
  })

  it('should render paused status correctly', () => {
    // Arrange
    const wrapper = mount(ProjectStatusBadge, { props: { projectStatus: 'paused' } })

    // Assert
    expect(wrapper.text()).toBe('paused')
    expect(wrapper.classes()).toContain('bg-yellow-200')
  })

  it('should render archived status correctly', () => {
    // Arrange
    const wrapper = mount(ProjectStatusBadge, { props: { projectStatus: 'archived' } })

    // Assert
    expect(wrapper.text()).toBe('archived')
    expect(wrapper.classes()).toContain('bg-gray-200')
  })
})
