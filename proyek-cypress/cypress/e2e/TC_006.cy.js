describe('Test Case 6: Login dengan Password Saja', () => {
  
  it('TC_006 - Verifikasi login dengan hanya password yang diisi', () => {
    
    cy.visit('https://www.saucedemo.com/v1/');

    cy.get('#password').type('secret_sauce');
    
    cy.get('#login-button').click();

    cy.get('[data-test="error"]').should(
      'contain.text',
      'Username is required'
    );
  });
});