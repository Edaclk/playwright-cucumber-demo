@ui
Feature: Cart and checkout
  As a customer
  I want to manage my cart and place an order
  So that I can buy the products I need

  Background:
    Given I am logged in as "standard_user"

  @smoke
  Scenario: Add products to the cart
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    Then the cart badge should show 2
    When I open the cart
    Then the cart should contain:
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |

  Scenario: Remove a product from the cart
    When I add "Sauce Labs Backpack" to the cart
    And I remove "Sauce Labs Backpack" from the cart
    Then the cart badge should not be visible

  @e2e
  Scenario: Complete an order end to end
    When I add "Sauce Labs Backpack" to the cart
    And I open the cart
    And I go to checkout
    And I enter my details "Belemir" "Colak" "34000"
    And I continue to the overview
    Then the item total should be "$29.99"
    When I finish the order
    Then I should see the order confirmation "Thank you for your order!"

  Scenario: Checkout requires a first name
    When I add "Sauce Labs Backpack" to the cart
    And I open the cart
    And I go to checkout
    And I enter my details "" "Colak" "34000"
    And I continue to the overview
    Then I should see the checkout error "Error: First Name is required"
