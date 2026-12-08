import { describe, test, expect } from 'vitest';
import ravintola from '../ravintola/ravintola.js';

describe('Ravintolan yksikkötestit', () => {

  // Tehtävä 1.1
  test('laskeLasku palauttaa oikean summan', () => {
    const summa = ravintola.laskeLasku(true, true, true);

    expect(summa).toBe(17);
  });

  // Tehtävä 1.2
  test('palautaTaulukonSatunnainenArvo palauttaa arvon annetusta taulukosta', () => {
    const satunnainenArvo =
      ravintola.palautaTaulukonSatunnainenArvo(ravintola.alkuruoat);

    expect(ravintola.alkuruoat).toContain(satunnainenArvo);
  });

  // Tehtävä 1.3
  test('syoRavintolassa palauttaa taulukon', () => {
    const tilaukset = ravintola.syoRavintolassa(2);

    expect(Array.isArray(tilaukset)).toBe(true);
  });

});
