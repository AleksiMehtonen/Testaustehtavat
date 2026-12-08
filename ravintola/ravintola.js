
/*
TIKO RAVINTOLA
OHJELMAKOODI
*/

const Ravintola = function () {
  // Ruokien nimet ja hinnat
  this.alkuruoat = [
    { ruoka: 'Tomaattikeitto', hinta: 4 },
    { ruoka: 'Leipä', hinta: 2 },
    { ruoka: 'Vihersalaatti', hinta: 5 },
    { ruoka: 'Salsa', hinta: 3 },
  ];

  this.paaruoat = [
    { ruoka: 'Kalakeitto', hinta: 8 },
    { ruoka: 'Makaroonilaatikko', hinta: 7 },
    { ruoka: 'Kasvispihvi', hinta: 9 },
    { ruoka: 'Kanasalaatti', hinta: 10 },
  ];

  this.jalkiruoat = [
    { ruoka: 'Hedelmäsalaatti', hinta: 5 },
    { ruoka: 'Jäätelö', hinta: 4 },
    { ruoka: 'Pulla', hinta: 3 },
    { ruoka: 'Donitsi', hinta: 4 },
  ];

  this.juomat = [
    { ruoka: 'Tee', hinta: 2 },
    { ruoka: 'Kahvi', hinta: 3 },
    { ruoka: 'Maito', hinta: 2 },
    { ruoka: 'Mehu', hinta: 3 },
  ];

  this.paikkojenMaara = 15;
  this.paikat;
};

/**
 * Palauttaa satunnaisen boolean arvon.
 * @return {boolean} Satunnainen boolean-arvo.
 */
function generoiBoolean() {
  return Math.random() < 0.5;
}

/**
 * Tarjoilee asiakkaille ateriat ja varaa tarvittavat paikat.
 *
 * @param {number} asiakkaidenMaara Asiakkaiden määrä.
 * @return {object[]|undefined} Asiakkaiden tilaukset.
 */
Ravintola.prototype.syoRavintolassa = function (asiakkaidenMaara) {
  const onTilaa = this.tarkistaPaikkojenMaara(asiakkaidenMaara);

  if (!onTilaa) {
    return;
  }

  // Varataan paikat ennen asiakkaiden tarjoilua.
  if (!this.varaaPaikat(asiakkaidenMaara)) {
    throw new Error('Ravintolassa ei ole tarpeeksi vapaita paikkoja!');
  }

  const tilaukset = [];

  for (let i = 0; i < asiakkaidenMaara; i++) {
    console.log('-------------------------------------------------------');
    console.log(
      'Tarjoillaan asiakasta numero ' + (i + 1) + '. Mitä teille saisi olla?'
    );

    tilaukset.push(
      this.tilaaAteria(generoiBoolean(), generoiBoolean(), generoiBoolean())
    );

    console.log('Asiakkaalle tarjoiltu. Hyvää ruokahalua!');
  }

  console.log('-------------------------------------------------------');
  console.log('Kaikille asiakkaille tarjoiltu!');

  return tilaukset;
};

/**
 * Tarkistaa, että asiakkaiden määrä on suurempi kuin 0
 * ja pienempi tai yhtä suuri kuin ravintolan paikkamäärä.
 *
 * @param {number} asiakkaidenMaara Asiakkaiden määrä.
 * @return {boolean} Onnistuminen.
 */
Ravintola.prototype.tarkistaPaikkojenMaara = function (asiakkaidenMaara) {
  if (typeof asiakkaidenMaara !== 'number') {
    throw new TypeError();
  }

  if (asiakkaidenMaara <= 0) {
    console.log('Asiakkaiden määrä ei voi olla 0 tai pienempi.');
    return false;
  } else if (asiakkaidenMaara <= this.paikkojenMaara) {
    console.log(
      'Tilaa on ' + asiakkaidenMaara + ' asiakkaalle. Tervetuloa ravintolaamme!'
    );
    return true;
  } else {
    console.log(
      'Ravintolaamme ei mahdu ' + asiakkaidenMaara + ' asiakasta.'
    );
    return false;
  }
};

/**
 * Luo ravintolan paikat-muuttujaan taulukon.
 * Jokainen paikka alustetaan vapaaksi eli false-arvolla.
 *
 * @return {boolean[]} Taulukko ravintolan paikoista.
 */
Ravintola.prototype.generoiPaikat = function () {
  this.paikat = Array(this.paikkojenMaara).fill(false);
  return this.paikat;
};

/**
 * Varaa ravintolasta halutun määrän vapaita paikkoja.
 * Jos paikkataulukkoa ei ole olemassa, se luodaan ensin.
 * Vapaat paikat merkitään true-arvolla varatuiksi.
 *
 * @param {number} varauksenMaara Varattavien paikkojen määrä.
 * @return {boolean} Palauttaa true, jos varaus onnistuu, muuten false.
 */
Ravintola.prototype.varaaPaikat = function (varauksenMaara = 1) {
  if (!Array.isArray(this.paikat)) {
    this.generoiPaikat();
  }

  const vapaatPaikat = this.paikat.filter(
    (paikka) => paikka === false
  ).length;

  if (vapaatPaikat < varauksenMaara) {
    return false;
  }

  for (let i = 0; i < this.paikat.length; i++) {
    if (this.paikat[i] === false && varauksenMaara > 0) {
      this.paikat[i] = true;
      varauksenMaara--;
    }
  }

  return true;
};

/**
 * Tilaa aterian asiakkaalle.
 *
 * @param {boolean} ottaaAlkuruoan Valitseeko asiakas alkuruoan.
 * @param {boolean} ottaaJalkiruoan Valitseeko asiakas jälkiruoan.
 * @param {boolean} ottaaJuoman Valitseeko asiakas juoman.
 * @return {{summa: number, ruoat: object[]}} Asiakkaan tilaus.
 */
Ravintola.prototype.tilaaAteria = function (
  ottaaAlkuruoan,
  ottaaJalkiruoan,
  ottaaJuoman
) {
  if (
    typeof ottaaAlkuruoan !== 'boolean' ||
    typeof ottaaJalkiruoan !== 'boolean' ||
    typeof ottaaJuoman !== 'boolean'
  ) {
    throw new TypeError();
  }

  const ruoat = [];

  if (ottaaAlkuruoan) {
    const ruoka = this.palautaTaulukonSatunnainenArvo(this.alkuruoat);
    console.log('Ottaisin alkuruoaksi: ' + ruoka.ruoka);
    ruoat.push(ruoka);
  }

  const paaruoka = this.palautaTaulukonSatunnainenArvo(this.paaruoat);
  console.log('Ottaisin pääruoaksi: ' + paaruoka.ruoka);
  ruoat.push(paaruoka);

  if (ottaaJalkiruoan) {
    const ruoka = this.palautaTaulukonSatunnainenArvo(this.jalkiruoat);
    console.log('Ottaisin jälkiruoaksi: ' + ruoka.ruoka);
    ruoat.push(ruoka);
  }

  if (ottaaJuoman) {
    const ruoka = this.palautaTaulukonSatunnainenArvo(this.juomat);
    console.log('Ottaisin juomaksi: ' + ruoka.ruoka);
    ruoat.push(ruoka);
  }

  const summa = this.laskeLasku(ruoat);

  return { summa, ruoat };
};

/**
 * Palauttaa satunnaisen arvon annetusta taulukosta.
 *
 * @param {object[]} taulukko Ruokien taulukko.
 * @return {object} Satunnainen ruokaolio.
 */
Ravintola.prototype.palautaTaulukonSatunnainenArvo = function (taulukko) {
  return taulukko[Math.floor(Math.random() * taulukko.length)];
};

/**
 * Laskee tilauksen hinnan ruokien hintojen perusteella.
 *
 * @param {object[]} ruoat Tilattujen ruokien taulukko.
 * @return {number} Tilauksen loppusumma.
 */
Ravintola.prototype.laskeLasku = function (ruoat) {
  if (!Array.isArray(ruoat)) {
    throw new TypeError('Ruoat-parametrin pitää olla taulukko.');
  }

  return ruoat.reduce((summa, ruoka) => summa + ruoka.hinta, 0);
};

const ravintola = new Ravintola();

export default ravintola;
