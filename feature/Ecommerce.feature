
Feature: Ecommerce verification

 Scenario: Place order
   Given "patilmshubham222@gmail.com" and "Shubham@25" for excommerce site
   When Add "Zara Coat 3" to cart
   Then verify "Zara Coat 3" added to cart
   #When Enter validat details and place order
   #Then vwerify order placed 