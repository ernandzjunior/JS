/**
 * Testes da classe ControleRemoto usando o test runner nativo do Node.
 * Rodar com: node --test
 */
const test = require('node:test');
const assert = require('node:assert');
const ControleRemoto = require('./controle-remoto');

test('começa desligada, no canal 1 e volume 10', () => {
  const c = new ControleRemoto();
  assert.deepStrictEqual(c.estado(), { ligada: false, canal: 1, volume: 10, mudo: false });
});

test('ligarDesligar alterna o estado', () => {
  const c = new ControleRemoto();
  c.ligarDesligar();
  assert.strictEqual(c.estado().ligada, true);
  c.ligarDesligar();
  assert.strictEqual(c.estado().ligada, false);
});

test('comandos são ignorados com a TV desligada', () => {
  const c = new ControleRemoto();
  c.aumentarVolume();
  c.proximoCanal();
  c.alternarMudo();
  assert.deepStrictEqual(c.estado(), { ligada: false, canal: 1, volume: 10, mudo: false });
});

test('volume respeita os limites 0 e 100', () => {
  const c = new ControleRemoto();
  c.ligarDesligar();
  for (let i = 0; i < 30; i++) c.aumentarVolume();
  assert.strictEqual(c.estado().volume, 100);
  for (let i = 0; i < 30; i++) c.diminuirVolume();
  assert.strictEqual(c.estado().volume, 0);
});

test('aumentar ou diminuir o volume desativa o mudo', () => {
  const c = new ControleRemoto();
  c.ligarDesligar();
  c.alternarMudo();
  assert.strictEqual(c.estado().mudo, true);
  c.aumentarVolume();
  assert.strictEqual(c.estado().mudo, false);
});

test('canais são circulares: depois do 99 vem o 1, antes do 1 vem o 99', () => {
  const c = new ControleRemoto();
  c.ligarDesligar();
  c.irParaCanal(99);
  c.proximoCanal();
  assert.strictEqual(c.estado().canal, 1);
  c.canalAnterior();
  assert.strictEqual(c.estado().canal, 99);
});

test('irParaCanal ignora canais fora do intervalo', () => {
  const c = new ControleRemoto();
  c.ligarDesligar();
  c.irParaCanal(0);
  c.irParaCanal(100);
  assert.strictEqual(c.estado().canal, 1);
  c.irParaCanal(42);
  assert.strictEqual(c.estado().canal, 42);
});

test('ouvintes registrados com onChange são notificados', () => {
  const c = new ControleRemoto();
  const eventos = [];
  c.onChange((estado, evento) => eventos.push(evento));
  c.ligarDesligar();
  c.proximoCanal();
  c.aumentarVolume();
  assert.deepStrictEqual(eventos, ['ligou', 'canal', 'volume']);
});
