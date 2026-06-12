import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { VALID_USER, INVALID_USER } from '../fixtures/testData'

// TODO: initialize a LoginPage instance and navigate to the login page before each test
//       hint: use test.beforeEach and the page fixture

test.describe('Login', () => {

  // TODO: write a test that logs in with VALID_USER
  //       and asserts the user lands on the dashboard

  // TODO: write a test that attempts login with INVALID_USER
  //       and asserts the error message is visible

  // TODO: (stretch) write a test that verifies the login button is disabled
  //       or shows a loading state while the request is in flight

})
