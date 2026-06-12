import { Page } from '@playwright/test'
import { BasePage } from './BasePage'

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page)

    // TODO: define your locators here as readonly properties
    // e.g.
    //   readonly usernameInput = this.page.getByTestId('...')
    //   readonly passwordInput = this.page.getByTestId('...')
    //   readonly submitButton  = this.page.getByTestId('...')
    //   readonly errorMessage  = this.page.getByTestId('...')
  }

  // TODO: implement a method to navigate to the login page

  // TODO: implement a method to fill and submit the login form
  //       hint: it should accept username and password as parameters

  // TODO: implement a method to retrieve the visible error message text

  // TODO: (stretch) implement a method that combines navigate + login
  //       for use as a reusable "login as user" helper in other page objects
}
