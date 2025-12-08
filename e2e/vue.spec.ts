import { test, expect } from '@playwright/test'

test('visit about page', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'About' }).click()
  await expect(page.getByRole('heading', { name: 'About This Application' })).toBeVisible()
})

test('project list', async ({ page }) => {
  await page.goto('/')

  // Verify page title
  await expect(page.getByRole('heading', { name: 'Welcome to the Projects' })).toBeVisible()

  // Verify project cards are rendered
  await expect(page.getByTestId('project-card')).toHaveCount(4)

  // Verify project details toggle
  await page.getByTestId('toggle-details-button').first().click()
  await expect(page.getByText('Lorem ipsum dolor sit amet,')).toBeVisible()
  await page.getByRole('button', { name: 'Hide details' }).click()
  await expect(page.getByText('Lorem ipsum dolor sit amet,')).not.toBeVisible()

  // Verify search functionality
  await page.getByRole('textbox', { name: 'Search projects' }).click()
  await page.getByRole('textbox', { name: 'Search projects' }).fill('market')
  await page.getByTestId('submit-search-button').click()
  await expect(page.getByTestId('project-card')).toHaveCount(1)

  await page.getByTestId('clear-search-button').click()
  await page.getByRole('textbox', { name: 'Search projects' }).click()
  await expect(page.getByTestId('project-card')).toHaveCount(4)

  await page.getByRole('textbox', { name: 'Search projects' }).fill('noone')
  await page.getByTestId('submit-search-button').click()
  await expect(page.getByText('No projects found matching "')).toBeVisible()
})
