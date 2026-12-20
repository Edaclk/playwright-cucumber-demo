@api
Feature: Booking API
  As an API client
  I want to create, read, update and delete bookings
  So that hotel reservations are managed correctly

  @smoke
  Scenario: Create a booking
    When I create a booking for "Belemir" "Colak" with total price 150
    Then the response status should be 200
    And the response should contain a booking id
    And the created booking should belong to "Belemir" "Colak"

  Scenario: Get an existing booking
    Given a booking exists for "Jane" "Doe"
    When I get the booking
    Then the response status should be 200
    And the booking first name should be "Jane"
    And the booking should have valid dates

  Scenario: Update a booking with a valid token
    Given I am authenticated as admin
    And a booking exists for "Jane" "Doe"
    When I update the booking total price to 300
    Then the response status should be 200
    And the booking total price should be 300

  Scenario: Update is rejected without a token
    Given a booking exists for "Jane" "Doe"
    When I try to update the booking total price to 300 without a token
    Then the response status should be 403

  Scenario: Delete a booking
    Given I am authenticated as admin
    And a booking exists for "Jane" "Doe"
    When I delete the booking
    Then the response status should be 201
    And the booking should no longer exist
