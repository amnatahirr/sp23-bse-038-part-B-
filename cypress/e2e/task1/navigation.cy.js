describe("Navigation Tests", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
  });

  it("Navigation Test 1: cart link", () => {
    cy.get(".shopping_cart_link").click();
    
    cy.url().should("include", "/cart.html");
    cy.get(".title").should("have.text", "Your Cart");
    cy.screenshot("nav1-cart-page");
  });

  it("Navigation Test 2: two pages in sequence", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
    

    cy.contains(".inventory_item_name", "Sauce Labs Backpack").click();
    cy.url().should("include", "/inventory-item.html");
    cy.get(".inventory_details_name").should("have.text", "Sauce Labs Backpack");
    cy.screenshot("nav2-product-details"); 
  });
});