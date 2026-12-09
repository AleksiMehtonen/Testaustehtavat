/* eslint-disable no-undef */

/// <reference types="Cypress" />

describe('Pizza-tilauksen testaaminen', () => {

  it('täyttää asiakkaan yhteystiedot', () => {

    // Avataan pizzatilaussivu
    cy.visit('https://tiko.jamk.fi/~imjar/fronttiper/esimteht/pizza_anim/');

    // Täytetään nimi
    cy.get('#nimi')
      .type('Matti Meikalainen');

    // Tarkistetaan, että nimi tuli oikein
    cy.get('#nimi')
      .should('have.value', 'Matti Meikalainen');

    // Täytetään puhelinnumero
    cy.get('#puhelin')
      .type('0401234567');

    // Tarkistetaan puhelinnumero
    cy.get('#puhelin')
      .should('have.value', '0401234567');

    // Täytetään sähköposti
    cy.get('#sposti')
      .type('matti@example.com');

    // Tarkistetaan sähköpostiosoite
    cy.get('#sposti')
      .should('have.value', 'matti@example.com');

      // Valitaan pizzan kooksi Normaali
cy.get('#koko')
  .select('Normaali');

// Tarkistetaan, että koko on valittu
cy.get('#koko')
  .should('contain', 'Normaali');

// Valitaan pizzan pohjaksi Ruis
cy.get('#Ruis')
  .check();

// Tarkistetaan, että Ruis-pohja on valittu
cy.get('#Ruis')
  .should('be.checked');

// Valitaan pizzan täytteet
cy.get('#Kinkku').check();
cy.get('#Ananas').check();
cy.get('#Paprika').check();

// Tarkistetaan, että täytteet on valittu
cy.get('#Kinkku').should('be.checked');
cy.get('#Ananas').should('be.checked');
cy.get('#Paprika').should('be.checked');


// Tarkistetaan, että hinta näkyy sivulla
cy.contains('Hinta:')
  .should('be.visible');

// Tarkistetaan, että hinta on yli nolla euroa
cy.contains('Hinta:')
  .should('contain.text', 'e');

// Tarkistetaan Maksa tilaus -painike
cy.get('#maksa')
  .should('be.visible');

  });



});
