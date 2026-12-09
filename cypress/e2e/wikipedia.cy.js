/* eslint-disable no-undef */

/// <reference types="Cypress" />

describe('Wikipedia-sivuston testaaminen', () => {

  it('hakee JAMKin ja vaihtaa englanninkieliselle sivulle', () => {

    // Avataan suomenkielinen Wikipedia
    cy.visit('https://fi.wikipedia.org');

    // Etsitään hakukenttä ja haetaan JAMK
    cy.get('#searchInput')
    .should('exist')
      .type('JAMK{enter}', { force: true });
    
    // Tarkistetaan, että päädyttiin oikealle sivulle
    cy.url().should(
      'include',
      'Jyv%C3%A4skyl%C3%A4n_ammattikorkeakoulu'
    );


    // Etsitään Kampukset-otsikko ja rullataan sen kohdalle
    cy.contains('h2, h3', 'Kampukset')
      .scrollIntoView()
      .should('be.visible');


    // Odotetaan tehtävänannon mukaisesti viisi sekuntia
    cy.wait(5000);


    // Tarkistetaan englanninkielisen sivun linkki ja siirrytään sille
    cy.get('a[hreflang="en"]')
      .filter('[href*="JAMK_University_of_Applied_Sciences"]')
      .first()
      .should('have.attr', 'href')
      .then((href) => {
        cy.visit(href);
      });


    // Tarkistetaan, että englanninkielinen JAMK-sivu avautui
    cy.url().should(
      'include',
      'JAMK_University_of_Applied_Sciences'
    );
  });

});
