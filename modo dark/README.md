# 🌙 Mode Dark

Um exemplo simples de **modo escuro (dark mode)** feito com HTML, CSS e JavaScript puro. Ao clicar no botão, a página alterna entre o tema claro e o tema escuro.

## 📌 Sobre o projeto

Este projeto foi criado para praticar a manipulação de classes CSS com JavaScript. A ideia é simples: um botão adiciona ou remove a classe `mode-dark` no `<body>`, e o CSS cuida de mudar as cores.

## 🚀 Funcionalidades

- Alternar entre modo claro e modo escuro com um clique
- Layout simples e responsivo
- Código sem bibliotecas ou frameworks

## 🛠️ Tecnologias utilizadas

- **HTML5**: estrutura da página
- **CSS3**: estilos e cores dos dois temas
- **JavaScript (vanilla)**: lógica do botão

## 📂 Estrutura de arquivos

```
mode-dark/
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚙️ Como funciona

1. O JavaScript seleciona o botão pelo `id`:

```javascript
const modeDark = document.querySelector('#btn-dark');
```

2. Ao clicar, ele alterna a classe `mode-dark` no `<body>`:

```javascript
modeDark.addEventListener('click', () => {
    document.body.classList.toggle("mode-dark");
});
```

3. O CSS define as cores do tema escuro dentro da classe:

```css
.mode-dark {
    color: #ffffff;
    background-color: #121212;
}
```

O método `classList.toggle()` adiciona a classe se ela não existir e remove se ela já existir. Por isso o botão funciona nos dois sentidos.

## ▶️ Como executar

1. Baixe ou clone este repositório
2. Abra a pasta do projeto
3. Abra o arquivo `index.html` no navegador

Não é necessário instalar nada.

## 🎨 Cores utilizadas

| Tema   | Texto     | Fundo     |
|--------|-----------|-----------|
| Claro  | `#222222` | `#f5f5f5` |
| Escuro | `#ffffff` | `#121212` |

## 💡 Ideias para evoluir

- Salvar a escolha do usuário com `localStorage`
- Detectar o tema do sistema com `prefers-color-scheme`
- Trocar o texto do botão ("Mode dark" / "Mode light")
- Usar variáveis CSS (`--bg`, `--text`) para organizar as cores
- Adicionar uma transição suave na troca de tema

## 👤 Autor

Feito por **Nagato** como projeto de estudo de front-end.