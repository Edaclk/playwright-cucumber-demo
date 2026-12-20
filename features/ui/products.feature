@ui
Feature: Product list sorting
  As a customer
  I want to sort the product list
  So that I can find products faster

  Background:
    Given I am logged in as "standard_user"

  Scenario: Sort products by price, low to high
    When I sort products by "Price (low to high)"
    Then the product prices should be in ascending order

  Scenario: Sort products by price, high to low
    When I sort products by "Price (high to low)"
    Then the product prices should be in descending order

  Scenario: Sort products by name, Z to A
    When I sort products by "Name (Z to A)"
    Then the product names should be in descending order
