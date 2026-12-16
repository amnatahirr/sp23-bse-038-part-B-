describe("Task 2: Assertions, Negative and Alias", () => {
  // beforeEach hook: har test se pehle login page kholta hai
  beforeEach(() => {
    cy.visit("/");
  });

  // 1. Assertion practice: 3 alag assertion types, 3 alag elements
  it("Assertion 1: be.visible on login button", () => {
    cy.get("#login-button").should("be.visible");
    cy.screenshot("t2-assert-visible");
  });

  it("Assertion 2: have.text on the logo", () => {
    cy.get(".login_logo").should("have.text", "Swag Labs");
    cy.screenshot("t2-assert-text");
  });

  it("Assertion 3: have.attr on username input", () => {
    cy.get("#user-name").should("have.attr", "placeholder", "Username");
    cy.screenshot("t2-assert-attr");
  });

  // 2. Negative assertion
  it("Negative: error message does not exist before login attempt", () => {
    cy.get('[data-test="error"]').should("not.exist");
    cy.screenshot("t2-negative");
  });

  // 3. Alias practice
  it("Alias: save inputs as aliases and reuse them", () => {
    cy.get("#user-name").as("usernameInput");
    cy.get("#password").as("passwordInput");

    cy.get("@usernameInput").type("standard_user");
    cy.get("@passwordInput").type("secret_sauce");

    cy.get("@usernameInput").should("have.value", "standard_user");
    cy.get("@passwordInput").should("have.value", "secret_sauce");
    cy.screenshot("t2-alias");
  });
});