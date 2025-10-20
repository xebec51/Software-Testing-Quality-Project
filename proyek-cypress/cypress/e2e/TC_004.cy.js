describe('Test Case 4: Login Kosong', () => {
  
  it('TC_004 - Verifikasi login saat username dan password kosong', () => {
    
    cy.visit('https://www.saucedemo.com/v1/');

    cy.get('#login-button').click();

    cy.get('[data-test="error"]').should(
      'contain.text',
      'Username is required'
    );
  });
});