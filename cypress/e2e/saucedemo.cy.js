const normal_login_username = "standard_user";
const normal_login_password = "secret_sauce";

describe("Place an Order Successfully", () => {
	it("passes", () => {
		cy.visit("https://www.saucedemo.com/");
		cy.get('#user-name').type(`${normal_login_username}`);
		cy.get('#password').type(`${normal_login_password}`);

		cy.get('#login-button').click();

		cy.url().should("match", /\/inventory.html$/);
		cy.contains("Products").should("be.visible");
	});
});