# Portfólio de Nunno Wakiyama

Site de portfólio profissional de **Nunno Wakiyama**, estudante de Ciência da Computação com atuação em Engenharia de Software Full-Stack, Dados & IA.

Desenvolvido apenas com **HTML5, CSS3 e JavaScript puro**: sem frameworks e sem etapa de build. Pronto para ser publicado no GitHub Pages.

🔗 **Acesse:** https://nunnowdc.github.io/Meu-portfolio/

## Identidade visual

A identidade segue o README do meu perfil no GitHub:

| Cor | Uso |
| --- | --- |
| `#0D1B2A` azul-marinho | Fundo do tema escuro (padrão) |
| `#F85B1A` laranja | Cor primária: botões, links e destaques |
| `#FFC300` dourado | Destaques pontuais, como a marcação do IBRACON 2025 |
| `#1E3A8A` azul | Detalhe na faixa do rodapé |

O layout é editorial: títulos de seção na coluna da esquerda, conteúdo em linhas em vez de cards e texto em primeira pessoa. Títulos usam **Archivo** em largura expandida e o texto usa **IBM Plex Sans**/**IBM Plex Mono**. O tema claro é opcional, em tons de papel creme, com marinho e laranja queimado.

---

## Páginas

| Página | Conteúdo |
| --- | --- |
| `index.html` | Apresentação com foto, o que estou fazendo agora e projetos selecionados, com a pesquisa PIBIC em destaque. |
| `sobre.html` | Resumo, experiência profissional em timeline, formação e idiomas, certificações e eventos e stack por categoria. |
| `projetos.html` | Todos os projetos com filtro por área (Todos, Full-Stack, Dados & IA, Pesquisa / Visão Computacional), o PIBIC em destaque e links para os repositórios. |
| `contato.html` | Canais diretos (e-mails, telefone, LinkedIn e GitHub) e formulário com validação em JavaScript. |

## Estrutura de arquivos

```
Meu-portfolio/
├── index.html          # Página inicial
├── sobre.html          # Trajetória profissional
├── projetos.html       # Portfólio de projetos com filtro
├── contato.html        # Canais de contato e formulário
├── css/
│   └── style.css       # Toda a estilização (design tokens, layout, temas, responsividade)
├── js/
│   ├── init.js         # Executado no <head>: aplica o tema (escuro padrão) antes da renderização
│   └── main.js         # Recursos interativos
├── assets/
│   ├── favicon.svg     # Ícone do site
│   ├── foto-nunno.jpg  # Foto de perfil (início e "Sobre")
│   └── avatar-nunno.jpg # Avatar do cabeçalho
└── README.md
```

## Tecnologias

- **HTML5 semântico**: `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `figcaption`, `time`, `mark`, `address`, `footer`, listas de definição (`dl`) e formulário com rótulos acessíveis.
- **CSS3**: CSS Grid e Flexbox para o layout, custom properties (variáveis) para os temas, media queries para desktop, tablet e mobile, além de `prefers-reduced-motion`.
- **JavaScript (Vanilla JS)**: módulos isolados em funções autoexecutáveis, sem dependências.
- **Google Fonts**: Archivo (títulos), IBM Plex Sans (texto) e IBM Plex Mono (datas, categorias e tecnologias).

## Recursos em JavaScript

1. **Menu hambúrguer responsivo**: abre e fecha a navegação em telas menores, com `aria-expanded` e `aria-controls`. Fecha com `Esc`, com clique fora do menu ou ao escolher um link.
2. **Link ativo automático**: identifica a página atual e aplica destaque visual e `aria-current="page"` ao link correspondente.
3. **Tema escuro/claro**: o escuro, nas cores do README, é o padrão e o claro é opcional. A escolha fica salva no `localStorage` e é aplicada antes da renderização, sem "piscar".
4. **Filtro de projetos**: exibe os projetos por categoria, com estado `aria-pressed` nos botões e contador anunciado por leitores de tela (`aria-live`).
5. **Copiar e-mail**: copia o e-mail para a área de transferência (Clipboard API com fallback) e mostra uma notificação.
6. **Validação do formulário**: valida em tempo real, sem recarregar a página, com mensagens de erro por campo, `aria-invalid`, contador de caracteres e foco no primeiro campo inválido. Após a validação, abre o aplicativo de e-mail com a mensagem preenchida.

## Acessibilidade e qualidade

- HTML validado no [W3C Markup Validation Service](https://validator.w3.org/) sem erros nem avisos.
- Um único `<h1>` por página e hierarquia de títulos sem saltos.
- Paleta com contraste compatível com WCAG AA nos dois temas.
- Link "Pular para o conteúdo", foco visível e navegação completa por teclado.
- Nenhum CSS inline: toda a estilização está em `css/style.css`.

## Como executar localmente

Não há dependências para instalar.

**Opção 1:** abrir o arquivo `index.html` diretamente no navegador.

**Opção 2 (recomendada):** usar um servidor local.

```bash
# Clonar o repositório
git clone https://github.com/nunnowdc/Meu-portfolio.git
cd Meu-portfolio

# Com Python
python -m http.server 8000

# ou com Node.js
npx serve .
```

Em seguida, acesse `http://localhost:8000` (Python) ou o endereço indicado pelo `serve`.

## Publicação no GitHub Pages

1. No repositório, acesse **Settings → Pages**.
2. Em **Source**, selecione **Deploy from a branch**.
3. Escolha a branch `main` e a pasta `/ (root)` e salve.
4. O site ficará disponível em `https://nunnowdc.github.io/Meu-portfolio/`.

## Contato

- E-mail: nunnowdcarvalho@gmail.com
- LinkedIn: [linkedin.com/in/nunnowakiyama](https://www.linkedin.com/in/nunnowakiyama/)
- GitHub: [github.com/nunnowdc](https://github.com/nunnowdc)
