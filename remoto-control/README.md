# 📺 Controle Remoto

Exercício de estudo de JavaScript: um simulador de controle remoto de TV.

## Como usar

Abra o arquivo `index.html` no navegador. Use os botões do controle ou os
atalhos do teclado:

| Tecla | Ação |
|-------|------|
| `P` | Ligar / desligar |
| `↑` / `↓` | Volume + / − |
| `→` / `←` | Canal + / − |
| `M` | Mudo |

## Como rodar os testes

Requer Node.js 18+ (usa o test runner nativo, sem dependências):

```bash
cd remoto-control
node --test
```

## Conceitos praticados

- **Classes** — `ControleRemoto` encapsula o estado (ligada, canal, volume, mudo)
- **Validação de limites** — volume entre 0 e 100, canais circulares de 1 a 99
- **Padrão observer** — a interface se inscreve com `onChange` e reage às mudanças
- **Manipulação do DOM** — a TV na tela é atualizada a partir do estado
- **Event delegation** — um único listener para todo o teclado numérico
- **Eventos de teclado** — atalhos com `keydown`
- **Testes automatizados** — com o `node:test` nativo

## Estrutura

```
remoto-control/
├── index.html              # marcação da TV e do controle
├── style.css               # visual
├── controle-remoto.js      # a classe (lógica pura, sem DOM)
├── app.js                  # cola entre a classe e a interface
└── controle-remoto.test.js # testes da classe
```
