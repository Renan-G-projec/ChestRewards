# RewardsChest

Este aplicativo faz parte do processo seletivo da ![Gamefik](https://gamefik.com/). O objetivo era desenvolver a Interface Gráfica apresentada ao usuario que completou a missão.

![Screenshot](./readmeAssets/screenshot.png)

## Features
- Animações
- Transições suaves
- Imagens vetoriais para melhor escalar em dispositivos com outras resoluções
- Responsividade mobile

## Tecnologias
- Vue.js
- Typescript
- CSS
- HTML

## Decisões arquiteturais
- Codigo desacoplado. O fluxo de dados dos componentes ocorre via props e nas **views** por estado global.
- Composable. Pinia não foi escolhido por dar um certo overhead ao escopo do projeto. Uma instância reativa global foi exportada no entanto.

## Rodar o projeto localmente
1. Clone o repositório com:
```bash
git clone https://github.com/Renan-G-projec/ChestRewards.git
cd ChestRewards
```
2. Instale as dependencias:
```bash
npm install
```
3. Rode localmente:
```bash
npm run dev
```
