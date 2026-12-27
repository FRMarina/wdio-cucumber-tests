Feature: Login flow
As a user I can login into Secure area.

  Background:
    Given I'm on login page

  @login
  Scenario Outline: Login with credentials and check status.
    Given I'm on login page
    When I login with <username> and <password>
    Then I should see a flash message saying <message>

    Examples:
      | username   | password               | message                          |
      | "tomsmith" | "SuperSecretPassword!" | "You logged into a secure area!" |
      | "wrong"    | "wrong"                | "Your username is invalid!"      |
