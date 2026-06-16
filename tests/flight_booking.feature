Feature: Flight Booking Flow
  As a traveler
  I want to search and book flights
  So that I can secure travel to my destination

  Scenario: Successful one-way flight search
    Given I am on the flight booking home page
    When I select the "One way" trip option
    And I enter "ahme" as the departure city
    And I enter "toronto" as the destination city
    And I set the departure date to "Thursday, June 18th, 2026"
    And I click the "Search" button
    Then I should see a list of available flights from "AMD" to "YYZ"
    And the search results should be sorted by price

  Scenario: Successfully booking a selected flight
    Given I have a list of available flights from "ahme" to "toronto"
    When I select the first flight in the results
    And I proceed to trip summary
    And I handle seat selection
    And I enter valid passenger details
    And I complete the payment process with valid credentials
    Then I should be redirected to the confirmation page
    And I should see a booking reference number (PNR)