describe('Test Case 19: Keranjang Kosong', () => {
  it('TC_019 - Verifikasi halaman keranjang saat kosong', () => {
    
    cy.visit('https://www.saucedemo.com/v1/');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.get('.shopping_cart_link').click();

    cy.url().should('include', '/cart.html');

    cy.get('body').should('contain.text', 'Your cart is empty');
  });
});