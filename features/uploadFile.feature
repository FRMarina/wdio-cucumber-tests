Feature: Uploading file

  Scenario: Uploading any file
    Given I am on uploading file page
    When I select the file "aiqa-note.txt" to be uploaded
    Then the file "aiqa-note.txt" is uploaded successfully
