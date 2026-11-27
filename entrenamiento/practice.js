import { CATALOG, POSITIONS } from '../src/components/crack/catalog.js';

const element = id => document.getElementById(id);
let card;

function draw() {
  const available = CATALOG.filter(player => player !== card);
  card = available[Math.floor(Math.random() * available.length)];
  element('clue').textContent = 'Carta oculta · ' + POSITIONS[card.position].name + ' · Oferta rival: 10M';
  element('result').textContent = '';
  element('actions').hidden = false;
  element('again').hidden = true;
}

function reveal(bought) {
  const outcome = bought
    ? 'La fichaste por 12M. Te quedan 18M para dos puestos: 9M por fichaje si repartís el saldo en partes iguales.'
    : 'El rival la fichó por 10M. Conservás los 30M para tus tres puestos: 10M por fichaje en promedio.';
  element('result').textContent = card.name + ' · Media ' + card.rating + '. ' + outcome;
  element('actions').hidden = true;
  element('again').hidden = false;
  element('again').focus();
}

element('buy').addEventListener('click', () => reveal(true));
element('pass').addEventListener('click', () => reveal(false));
element('again').addEventListener('click', () => {
  draw();
  element('buy').focus();
});
draw();
element('round').hidden = false;
