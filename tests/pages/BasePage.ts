import { Page } from '@playwright/test'

export class BasePage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  // Navigate to a given path relative to baseURL
  async navigate(path: string) {
    await this.page.goto(path)
  }

  // TODO: add any shared helper methods that all pages might need
  // e.g. waitForNetworkIdle, getPageTitle, etc.
}
