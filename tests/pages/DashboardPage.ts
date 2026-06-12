import { Page } from '@playwright/test'
import { BasePage } from './BasePage'

export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page)

    // TODO: define your locators here
    // e.g.
    //   readonly heading     = this.page.getByTestId('...')
    //   readonly logoutButton = this.page.getByTestId('...')
  }

  // TODO: implement a method to verify the dashboard is visible / loaded

  // TODO: implement a method to log out

  // --- STRETCH GOAL: Todo interactions ---

  // TODO: implement a method to add a new todo item

  // TODO: implement a method to mark a todo as complete

  // TODO: implement a method to delete a todo item

  // TODO: implement a method to get all visible todo titles as a string[]
}
