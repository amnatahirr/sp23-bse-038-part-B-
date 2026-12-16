describe("Login Tests", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Login Test 1: valid login", () => {
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
    cy.screenshot("login1-valid-login");
  });

  it("Login Test 2: wrong password", () => {
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("wrong_password");
    cy.get("#login-button").click();
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain", "Username and password do not match");
    cy.screenshot("login2-wrong-password");
  });

  it("Login Test 3: empty fields", () => {
    cy.get("#login-button").click();
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain", "Username is required");
    cy.screenshot("login3-empty-fields");

  });

    it("Bonus: logout shows login page again", () => {
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    cy.get("#react-burger-menu-btn").click();
    cy.contains("Logout").click();

    cy.url().should("eq", "https://www.saucedemo.com/");
    cy.get("#login-button").should("be.visible");
  });
});