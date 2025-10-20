describe('Test Case 8: Logout Pengguna', () => {
  it('TC_008 - Verifikasi bahwa pengguna dapat log out', () => {
    // --- PRASYARAT: Login dulu ---
    cy.visit('https://www.saucedemo.com/v1/');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.url().should('include', '/inventory.html');

    cy.get('.bm-burger-button').click();

    cy.get('#logout_sidebar_link').should('be.visible').click();

    cy.url().should('eq', 'https://www.saucedemo.com/v1/index.html');

    cy.get('#user-name').should('be.visible');
  });
});