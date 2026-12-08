
import { describe, test, expect, beforeEach } from 'vitest';
import ravintola from '../ravintola/ravintola.js';

describe('Ravintolan yksikkötestit', () => {

  beforeEach(() => {
    // Nollataan paikat ennen jokaista testiä.
    ravintola.paikat = undefined;
  });

  // Testitapaus 1
  test('syoRavintolassa toimii, kun asiakkaat mahtuvat ravintolaan', () => {
    const tulos = ravintola.syoRavintolassa(5);

    expect(Array.isArray(tulos)).toBe(true);
    expect(ravintola.paikat.filter(p => p === true).length).toBe(5);
  });

  // Testitapaus 2
  test('ravintolaan ei voi varata enempää paikkoja kuin on vapaana', () => {
    ravintola.syoRavintolassa(10);

    expect(() => {
      ravintola.syoRavintolassa(6);
    }).toThrowError();
  });

  // Testitapaus 3
  test('laskeLasku laskee ruokien hinnat oikein', () => {
    const ruoat = [
      { ruoka: 'Tomaattikeitto', hinta: 4 },
      { ruoka: 'Kalakeitto', hinta: 8 },
      { ruoka: 'Kahvi', hinta: 3 },
    ];

    const summa = ravintola.laskeLasku(ruoat);

    expect(summa).toBe(15);
  });

});
