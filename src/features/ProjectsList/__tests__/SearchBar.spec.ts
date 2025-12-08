import { describe, it, expect, test, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import SearchBar from '../components/SearchBar.vue'

describe('SearchBar', () => {
  it('renders input and buttons', () => {
    // Arrange
    const wrapper = mount(SearchBar)

    // Assert
    expect(wrapper.find('input').exists()).toBe(true)
    expect(wrapper.findAll('button')).toHaveLength(2)
  })

  it('updates searchQuery on input', async () => {
    // Arrange
    const wrapper = mount(SearchBar)
    const input = wrapper.find('input')

    // Act
    await input.setValue('test query')

    // Assert
    expect(input.element.value).toBe('test query')
  })

  it('emits submitSearch with query on Search button click', async () => {
    // Arrange
    const wrapper = mount(SearchBar)

    // Act
    const inputValue = 'test'
    await wrapper.find('input').setValue(inputValue)
    await wrapper.find('[data-testid="submit-search-button"]').trigger('click')

    // Assert
    expect(wrapper.emitted('submitSearch')).toBeTruthy()
    expect(wrapper.emitted('submitSearch')[0]).toEqual([inputValue])
  })

  it('clears input and emits submitSearch with empty string on Clear button click', async () => {
    const wrapper = mount(SearchBar)
    await wrapper.find('input').setValue('test')
    await wrapper.find('[data-testid="clear-search-button"]').trigger('click')

    expect(wrapper.find('input').element.value).toBe('')
    expect(wrapper.emitted('submitSearch')[0]).toEqual([''])
  })
})
