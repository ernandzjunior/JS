/**
 * Estudo de JS: classe que representa um controle remoto de TV.
 *
 * Conceitos praticados:
 *  - Classes e encapsulamento de estado (ligada, canal, volume, mudo)
 *  - Métodos que validam limites (volume 0–100, canais 1–99)
 *  - Padrão observer simples: quem usar a classe se inscreve com onChange
 *    e é avisado sempre que o estado muda (é assim que a "TV" na tela
 *    reage aos botões).
 */
class ControleRemoto {
  static VOLUME_MIN = 0;
  static VOLUME_MAX = 100;
  static CANAL_MIN = 1;
  static CANAL_MAX = 99;

  constructor() {
    this.ligada = false;
    this.canal = 1;
    this.volume = 10;
    this.mudo = false;
    this.ouvintes = [];
  }

  /** Registra uma função que será chamada a cada mudança de estado. */
  onChange(fn) {
    this.ouvintes.push(fn);
  }

  notificar(evento) {
    const estado = this.estado();
    this.ouvintes.forEach((fn) => fn(estado, evento));
  }

  /** Retorna uma cópia do estado atual (evita mutação por fora). */
  estado() {
    return {
      ligada: this.ligada,
      canal: this.canal,
      volume: this.volume,
      mudo: this.mudo,
    };
  }

  ligarDesligar() {
    this.ligada = !this.ligada;
    this.notificar(this.ligada ? 'ligou' : 'desligou');
  }

  // Todos os comandos abaixo só funcionam com a TV ligada,
  // igual a um controle de verdade.

  aumentarVolume() {
    if (!this.ligada) return;
    this.mudo = false;
    this.volume = Math.min(this.volume + 5, ControleRemoto.VOLUME_MAX);
    this.notificar('volume');
  }

  diminuirVolume() {
    if (!this.ligada) return;
    this.mudo = false;
    this.volume = Math.max(this.volume - 5, ControleRemoto.VOLUME_MIN);
    this.notificar('volume');
  }

  alternarMudo() {
    if (!this.ligada) return;
    this.mudo = !this.mudo;
    this.notificar('mudo');
  }

  proximoCanal() {
    if (!this.ligada) return;
    // Passou do último canal? Volta para o primeiro (comportamento circular).
    this.canal = this.canal >= ControleRemoto.CANAL_MAX
      ? ControleRemoto.CANAL_MIN
      : this.canal + 1;
    this.notificar('canal');
  }

  canalAnterior() {
    if (!this.ligada) return;
    this.canal = this.canal <= ControleRemoto.CANAL_MIN
      ? ControleRemoto.CANAL_MAX
      : this.canal - 1;
    this.notificar('canal');
  }

  irParaCanal(numero) {
    if (!this.ligada) return;
    if (numero < ControleRemoto.CANAL_MIN || numero > ControleRemoto.CANAL_MAX) return;
    this.canal = numero;
    this.notificar('canal');
  }
}

// Permite usar a classe também no Node (para os testes),
// além do <script> no navegador.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ControleRemoto;
}
