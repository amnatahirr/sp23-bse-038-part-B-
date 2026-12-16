describe("Task 2: Custom Command", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("uses cy.login() instead of repeating login steps", () => {
    cy.login();   // custom command

    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
    cy.get("#login-button").should("not.exist");
    cy.screenshot("t2-custom-command");
  });

  it("cy.login() with wrong password shows error", () => {
    cy.login("standard_user", "wrong_password");

    cy.get('[data-test="error"]').should("be.visible");
    cy.screenshot("t2-custom-command-error");
  });
});