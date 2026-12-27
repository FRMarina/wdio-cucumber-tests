Feature: Downloading files

  Scenario: Download selected file
    Given I am on download file page
    When I select the file to download
    Then the file is downloaded
