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
| `#FFC300` dourado | Acento: números, rótulos e sombras |
| `#1E3A8A` azul | Detalhes e degradês |

Elementos de personalidade: ondas em degradê marinho → laranja → dourado no topo e no rodapé das páginas, sombras sólidas em botões e cards, a foto de perfil na página "Sobre" e as logos das organizações na trajetória. O tema claro é opcional: a página fica em tons de papel creme, e o topo de cada página continua em azul-marinho com a onda do README. A pesquisa PIBIC aparece em destaque na página inicial, em "Sobre" e em "Projetos", com o artigo completo em PDF publicado nos anais do 66º Congresso Brasileiro do Concreto (CBC2025), do IBRACON.

---

## Páginas

| Página | Conteúdo |
| --- | --- |
| `index.html` | Apresentação, painel "Agora", o que eu faço, projetos em destaque (com o PIBIC primeiro) e chamada para contato. |
| `sobre.html` | Resumo com foto, experiência profissional em timeline, formação acadêmica e idiomas, certificações e stack tecnológica por categoria. |
| `projetos.html` | Portfólio completo com filtro por área (Todos, Full-Stack, Dados & IA, Pesquisa / Visão Computacional) e links para os repositórios. |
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
│   ├── favicon.svg      # Ícone do site
│   ├── foto-nunno.jpg   # Foto de perfil (página "Sobre")
│   ├── logos/           # Logos de VDev, Yames, CESAR School, UNICAP e Senac
│   └── docs/
│       └── artigo-pibic-cbc2025.pdf  # Artigo do PIBIC (CBC2025 / IBRACON)
└── README.md
```

## Tecnologias

- **HTML5 semântico**: `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `figcaption`, `time`, `address`, `footer`, listas de definição (`dl`) e formulário com rótulos acessíveis.
- **CSS3**: CSS Grid e Flexbox para o layout, custom properties (variáveis) para os temas, media queries para desktop, tablet e mobile, além de `prefers-reduced-motion`.
- **JavaScript (Vanilla JS)**: módulos isolados em funções autoexecutáveis, sem dependências.
- **Google Fonts**: Archivo (títulos), IBM Plex Sans (textos), IBM Plex Mono (badges e rótulos técnicos) e Press Start 2P (título do painel "Agora", em pixel).

## Recursos em JavaScript

1. **Menu hambúrguer responsivo**: abre e fecha a navegação em telas menores, com `aria-expanded` e `aria-controls`. Fecha com `Esc`, com clique fora do menu ou ao escolher um link.
2. **Link ativo automático**: identifica a página atual e aplica destaque visual e `aria-current="page"` ao link correspondente.
3. **Tema escuro/claro**: o escuro, nas cores do README, é o padrão e o claro é opcional. A escolha fica salva no `localStorage` e é aplicada antes da renderização, sem "piscar".
4. **Filtro de projetos**: exibe os projetos por categoria, com estado `aria-pressed` nos botões e contador anunciado por leitores de tela (`aria-live`).
5. **Copiar e-mail**: copia o e-mail para a área de transferência (Clipboard API com fallback) e mostra uma notificação.
6. **Validação e envio do formulário**: valida em tempo real, sem recarregar a página, com mensagens de erro por campo, `aria-invalid`, contador de caracteres e foco no primeiro campo inválido. Depois, envia a mensagem pelo [Web3Forms](https://web3forms.com) com `fetch`, sem sair da página: mostra "Enviando..." durante o envio, confirma o sucesso, avisa em caso de falha (mantendo o texto digitado) e tem um campo-armadilha contra spam.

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
