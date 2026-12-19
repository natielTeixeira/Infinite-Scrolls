# ♾️ Infinite Scrolls
 
Projeto de estudo em **HTML, CSS e JavaScript puro (vanilla)** que mostra, lado a lado, quatro formas de exibir listas longas de conteúdo na web: **Infinite Scroll**, **Paginação**, **Load More** e **Infinite Scroll com botão "Back to Top"**. Também tem um botão de **modo escuro**.
 
Cada técnica está em uma seção da página e em um módulo JavaScript separado, para facilitar a comparação entre elas.
 
---
 
## 📚 Índice
 
- [O problema que esses padrões resolvem](#-o-problema-que-esses-padrões-resolvem)
- [1. Infinite Scroll](#1--infinite-scroll)
- [2. Paginação](#2--paginação)
- [3. Load More](#3--load-more)
- [4. Infinite Scroll com Back to Top](#4--infinite-scroll-com-back-to-top)
- [Comparação rápida](#️-comparação-rápida)
- [Modo escuro](#-modo-escuro)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Como executar](#-como-executar)
- [Tecnologias](#️-tecnologias)
 
---
 
## 🧩 O problema que esses padrões resolvem
 
Quando um site tem muito conteúdo (posts, produtos, fotos, comentários), carregar tudo de uma vez deixa a página lenta e difícil de navegar. Os padrões abaixo mostram o conteúdo **aos poucos**. A diferença entre eles está em **quem decide quando mais conteúdo aparece**: o próprio scroll ou o clique do usuário em um botão.
 
---
 
## 1. ♾️ Infinite Scroll
 
### O que é
É a lista que "nunca acaba": conforme o usuário desce, novos itens são adicionados automaticamente no final. Ele não precisa clicar em nada. É muito usado em redes sociais e feeds de notícias.
 
### Como funciona neste projeto
Arquivo: `js/infinite-scroll.js`
 
A lista fica dentro de uma caixa com rolagem própria (`#infiniteScroll`, com 300px de altura e `overflow-y: auto`).
 
1. **Carregamento inicial:** ao abrir a página, `loadPost()` é chamada uma vez e adiciona mais 10 posts aos 10 que já estão no HTML.
2. **Detecção do fim:** um evento de `scroll` na própria caixa verifica se o usuário chegou a menos de **100px do final**:
 
```js
const reachedBottom =
    container.scrollTop + container.clientHeight >= container.scrollHeight - 100;
 
if (reachedBottom) {
    loadPost();
}
```
 
3. **Carregamento:** `loadPost()` espera **500ms** (um `setTimeout` que simula uma requisição a um servidor) e então adiciona **10 novos posts**.
4. **Trava anti-repetição:** a variável `isLoading` impede que vários carregamentos aconteçam ao mesmo tempo, já que o evento de scroll dispara muitas vezes enquanto o usuário rola.
5. **Numeração:** o número de cada post vem de `container.children.length + 1`.
 
**Conceitos praticados:** `createElement`, `classList.add`, `appendChild`, evento `scroll`, `scrollTop`, `clientHeight`, `scrollHeight`, `setTimeout`, variável de controle (*flag*).
 
---
 
## 2. 📄 Paginação
 
### O que é
O conteúdo é dividido em **páginas**. O usuário vê só uma parte da lista por vez e usa botões para ir para a página anterior ou para a próxima. É o padrão clássico de sites de busca e lojas virtuais.
 
### Como funciona neste projeto
Arquivo: `js/pagination.js`
 
- Existem **12 posts no total**, mostrados **3 por página**, ou seja, **4 páginas** (`Math.ceil(12 / 3)`).
- A variável `currentPage` guarda a página atual.
- A função `renderPost()` limpa o container e desenha só os posts da página atual, calculando o início e o fim:
 
```js
const start = (currentPage - 1) * postPerPage;
const end = start + postPerPage;
```
 
- O botão **Next** aumenta `currentPage` e o **Previous** diminui. Depois de cada clique, `renderPost()` é chamada de novo.
- Os botões ficam **desativados** quando não há para onde ir: *Previous* na página 1 e *Next* na última página.
 
**Conceitos praticados:** `innerHTML = ""`, laço `for` com limites, `Math.ceil`, propriedade `disabled`, controle de estado com variáveis.
 
---
 
## 3. ➕ Load More
 
### O que é
Uma lista com um botão **"Load More"** no final. O conteúdo novo só aparece quando o usuário **decide** clicar. Os itens anteriores continuam na tela e a lista só cresce. Fica entre o infinite scroll (automático) e a paginação (troca de página).
 
### Como funciona neste projeto
Arquivo: `js/loadmore.js`
 
1. A seção começa com 3 posts.
2. Cada clique no botão chama `loadMorePost()`, que cria **3 novos posts** e os adiciona ao final do container.
3. O número do novo post vem da quantidade de filhos do container:
 
```js
post.textContent = `Post ${container.children.length + 1}`;
```
 
**Conceitos praticados:** evento `click`, `children.length`, criação dinâmica de elementos.
 
---
 
## 4. ⬆️ Infinite Scroll com Back to Top
 
### O que é
É um infinite scroll com dois recursos a mais pensados para listas longas:
 
- um botão **"↑ Back to top"**, que leva o usuário de volta ao início sem precisar rolar tudo de volta;
- um indicador **"Loading..."**, que avisa que mais conteúdo está sendo carregado.
 
### Como funciona neste projeto
Arquivo: `js/back-to-top.js`
 
O evento `scroll` da caixa (`.box-back-to-top`) faz duas verificações:
 
1. **Mostrar ou esconder o botão:** se o usuário rolou mais de 100px, o botão aparece. Se voltou ao topo, ele some.
 
```js
btnBackToTop.style.display = container.scrollTop > 100 ? 'block' : 'none';
```
 
2. **Detectar o fim da caixa:** se `scrollTop + clientHeight` chega a 5px do `scrollHeight`, o usuário está no final e `loadMorePost()` é chamada (desde que `isLoading` seja `false`).
 
Na função `loadMorePost()`:
 
- `isLoading` vira `true` e o indicador "Loading..." é exibido;
- um `setTimeout` de **1 segundo** simula uma busca no servidor;
- **3 novos posts** são adicionados;
- o indicador é escondido e `isLoading` volta para `false`, liberando o próximo carregamento.
 
Ao clicar no botão, a caixa volta ao topo com rolagem suave:
 
```js
container.scrollTo({ top: 0, behavior: "smooth" });
```
 
No CSS, a seção usa `position: relative` e o botão usa `position: absolute` (canto inferior direito), assim ele flutua sobre a lista.
 
**Conceitos praticados:** scroll em um elemento específico, `scrollTop`, `clientHeight`, `setTimeout`, `scrollTo` com `smooth`, `let` para variáveis que mudam, `position: absolute` no CSS.
 
---
 
## ⚖️ Comparação rápida
 
| | Infinite Scroll | Paginação | Load More | Infinite + Back to Top |
|---|---|---|---|---|
| **Quem dispara o carregamento** | O scroll | Clique em *Next/Previous* | Clique em *Load More* | O scroll |
| **Quantos posts por vez** | 10 | 3 (troca de página) | 3 | 3 |
| **Os itens antigos continuam na tela?** | Sim | Não | Sim | Sim |
| **Usuário controla quando carrega?** | Não | Sim | Sim | Não |
| **Indicador de carregamento** | Não | Não | Não | Sim ("Loading...") |
| **Bom para** | Feeds e redes sociais | Buscas e catálogos | Listas com rodapé importante | Feeds longos |
| **Ponto de atenção** | Difícil chegar ao rodapé | Mais cliques | Um clique a cada carregamento | Precisa de botão para voltar |
 
---
 
## 🌙 Modo escuro
 
O botão no cabeçalho alterna a classe `toggle-dark` no `body` com `classList.toggle`, o que muda a cor do texto e do fundo. O código está em `js/main.js`.
 
---
 
## 📁 Estrutura do projeto
 
```
infinite scrolls/
├── index.html
├── styles.css
├── README.md
└── js/
    ├── main.js             # Ponto de entrada: modo escuro e inicialização dos módulos
    ├── infinite-scroll.js  # 1. Infinite Scroll
    ├── pagination.js       # 2. Paginação
    ├── loadmore.js         # 3. Load More
    └── back-to-top.js      # 4. Infinite Scroll com Back to Top
```
 
Cada módulo exporta uma função `init...()`. O `main.js` importa todas e as chama quando o evento `DOMContentLoaded` acontece.
 
---
 
## 🚀 Como executar
 
O projeto usa **módulos ES6** (`<script type="module">`), então o navegador não deixa abrir o `index.html` direto pelo arquivo (`file://`). Use um servidor local:
 
**Live Server (VS Code)**
1. Instale a extensão **Live Server**.
2. Clique com o botão direito no `index.html`.
3. Escolha **Open with Live Server**.
 
**Terminal**
```bash
# dentro da pasta "infinite scrolls"
npx serve
# ou
python -m http.server 8000
```
 
---
 
## 🛠️ Tecnologias
 
- **HTML5**
- **CSS3** (Flexbox, caixas com `overflow-y: auto`, `position: absolute`)
- **JavaScript ES6+** (módulos, manipulação do DOM, eventos)
 
---
 
## 📄 Licença
 
Projeto criado para fins de estudo. Sinta-se livre para usar como referência.
 