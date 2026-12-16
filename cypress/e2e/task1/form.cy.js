describe("Form Test", () => {
  it("Form Test 1: checkout form", () => {
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    cy.get("#add-to-cart-sauce-labs-backpack").click();
    cy.get(".shopping_cart_link").click();
    cy.get("#checkout").click();

    cy.get("#first-name").type("Ali");
    cy.get("#last-name").type("Khan");
    cy.get("#postal-code").type("54000");
    cy.get("#continue").click();
    cy.get("#finish").click();

    cy.get(".complete-header").should("have.text", "Thank you for your order!");
     cy.screenshot("order-complete");
  });
});