Feature: Dynamic loading

  Scenario: Dynamic loading text
    Given I am on the Dynamic loading page
    When I click on the button Start and waiting when the text is loaded
    Then the text "Hello World!" is loaded successfully
