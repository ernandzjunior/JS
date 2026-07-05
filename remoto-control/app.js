/**
 * Liga a classe ControleRemoto à interface (DOM).
 * A classe não sabe nada de HTML: aqui só traduzimos
 * cliques em comandos e estado em visual.
 */
const controle = new ControleRemoto();

const tela = document.getElementById('tela');
const led = document.getElementById('led');
const conteudo = document.getElementById('conteudo');
const infoCanal = document.getElementById('infoCanal');
const barraVolume = document.getElementById('barraVolume');

// Nomes fictícios só para a tela ter algo divertido para mostrar.
const PROGRAMAS = [
  'Jornal da Noite', 'Sessão de Filmes', 'Desenhos Animados',
  'Futebol ao Vivo', 'Documentário: Natureza', 'Culinária com a Vovó',
  'Videoclipes', 'Novela das Oito', 'Programa de Auditório',
];

function renderizar(estado, evento) {
  tela.classList.toggle('desligada', !estado.ligada);
  led.classList.toggle('aceso', estado.ligada);

  if (!estado.ligada) {
    conteudo.textContent = 'TV desligada';
    infoCanal.textContent = '';
    barraVolume.textContent = '';
    return;
  }

  const programa = PROGRAMAS[estado.canal % PROGRAMAS.length];
  infoCanal.textContent = `Canal ${String(estado.canal).padStart(2, '0')}`;
  conteudo.textContent = programa;

  if (estado.mudo) {
    barraVolume.textContent = '🔇 mudo';
  } else {
    const blocos = Math.round(estado.volume / 10);
    barraVolume.textContent = `VOL ${'▮'.repeat(blocos)}${'▯'.repeat(10 - blocos)} ${estado.volume}`;
  }
}

controle.onChange(renderizar);

// Botões do controle
document.getElementById('btnPower').addEventListener('click', () => controle.ligarDesligar());
document.getElementById('btnCanalMais').addEventListener('click', () => controle.proximoCanal());
document.getElementById('btnCanalMenos').addEventListener('click', () => controle.canalAnterior());
document.getElementById('btnVolumeMais').addEventListener('click', () => controle.aumentarVolume());
document.getElementById('btnVolumeMenos').addEventListener('click', () => controle.diminuirVolume());
document.getElementById('btnMudo').addEventListener('click', () => controle.alternarMudo());

// Teclado numérico: um listener só no pai (event delegation)
document.getElementById('teclado').addEventListener('click', (e) => {
  const numero = e.target.dataset.numero;
  if (numero) controle.irParaCanal(Number(numero));
});

// Bônus: atalhos do teclado físico
document.addEventListener('keydown', (e) => {
  const teclas = {
    p: () => controle.ligarDesligar(),
    ArrowUp: () => controle.aumentarVolume(),
    ArrowDown: () => controle.diminuirVolume(),
    ArrowRight: () => controle.proximoCanal(),
    ArrowLeft: () => controle.canalAnterior(),
    m: () => controle.alternarMudo(),
  };
  if (teclas[e.key]) {
    e.preventDefault();
    teclas[e.key]();
  }
});
