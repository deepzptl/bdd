Feature: User Authentication
  As a registered user
  I want to log in to my Travelfika account
  So that I can access my saved trips and create new ones

  Scenario: Successful login with valid credentials
    Given I navigate to the Travelfika home page
    And I click the sign-in link
    When I enter the email "vonak40929@brixozu.com" and password "vonak40929@brixozu.coM"
    And I click the Sign In button
    Then I should be successfully logged in