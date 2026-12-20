@ui
Feature: Login
  As a registered customer
  I want to log in to the store
  So that I can see and buy products

  Background:
    Given I am on the login page

  @smoke
  Scenario: Successful login with valid credentials
    When I log in as "standard_user"
    Then I should see the products page

  Scenario Outline: Login is rejected with invalid data - <case>
    When I log in with username "<username>" and password "<password>"
    Then I should see the login error "<message>"

    Examples:
      | case            | username        | password     | message                                                                   |
      | locked user     | locked_out_user | secret_sauce | Epic sadface: Sorry, this user has been locked out.                       |
      | wrong password  | standard_user   | wrong_pass   | Epic sadface: Username and password do not match any user in this service |
      | empty username  |                 | secret_sauce | Epic sadface: Username is required                                        |
      | empty password  | standard_user   |              | Epic sadface: Password is required                                        |
