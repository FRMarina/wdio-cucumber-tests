Feature: Selecting of checkboxes

  Scenario: Check the first checkbox
    Given I open the checkboxes page
    When I check the first checkbox
    Then the first checkbox should be checked
