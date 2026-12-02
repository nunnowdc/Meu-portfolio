/*
 * main.js — recursos interativos do portfólio (JavaScript puro).
 * Carregado com "defer": o DOM já está disponível quando este arquivo executa.
 * Cada recurso é isolado em uma função autoexecutável e só age se os elementos
 * necessários existirem na página atual.
 */

/* ==========================================================================
   1. Menu hambúrguer responsivo
   ========================================================================== */
(function initNavToggle() {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  var desktopQuery = window.matchMedia("(min-width: 901px)");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu de navegação" : "Abrir menu de navegação");
  }

  function isOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  toggle.addEventListener("click", function () {
    setMenu(!isOpen());
  });

  // Fecha com a tecla Esc e devolve o foco ao botão
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Fecha ao clicar fora do menu
  document.addEventListener("click", function (event) {
    if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) {
      setMenu(false);
    }
  });

  // Fecha ao escolher um link
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });

  // Garante estado consistente ao voltar para a largura de desktop
  desktopQuery.addEventListener("change", function (event) {
    if (event.matches) setMenu(false);
  });
})();

/* ==========================================================================
   2. Indicação automática do link ativo na navegação
   ========================================================================== */
(function initActiveLink() {
  "use strict";

  // Em "/" ou "/Meu-portfolio/" (GitHub Pages) o arquivo servido é o index.html
  var currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-link").forEach(function (link) {
    var linkPage = link.getAttribute("href").split("/").pop();
    if (linkPage === currentPage) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });
})();

/* ==========================================================================
   3. Alternância de tema (claro padrão / escuro) com persistência
   ========================================================================== */
(function initThemeToggle() {
  "use strict";

  var STORAGE_KEY = "portfolio-theme";
  var THEME_COLORS = { light: "#0F4C81", dark: "#0B1120" };
  var root = document.documentElement;
  var button = document.querySelector(".theme-toggle");
  var metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (!button) return;

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  // Atualiza rótulo acessível e cor da barra do navegador conforme o tema
  function syncUI(theme) {
    button.setAttribute("aria-label", theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro");
    if (metaThemeColor) metaThemeColor.setAttribute("content", THEME_COLORS[theme]);
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    syncUI(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      // Sem persistência disponível: o tema vale apenas para a sessão atual.
    }
  }

  syncUI(currentTheme());

  button.addEventListener("click", function () {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
  });
})();

/* ==========================================================================
   4. Filtro dinâmico de projetos por categoria
   ========================================================================== */
(function initProjectFilter() {
  "use strict";

  var buttons = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll("#project-list .project-card");
  var status = document.getElementById("filter-status");
  if (!buttons.length || !cards.length) return;

  function applyFilter(filter, label) {
    var visible = 0;

    cards.forEach(function (card) {
      // Um projeto pode pertencer a mais de uma categoria (ex.: "fullstack dados-ia")
      var categories = (card.getAttribute("data-category") || "").split(" ");
      var show = filter === "todos" || categories.indexOf(filter) !== -1;
      card.hidden = !show;
      if (show) visible += 1;
    });

    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-filter") === filter));
    });

    if (status) {
      var noun = visible === 1 ? "projeto" : "projetos";
      status.textContent = filter === "todos"
        ? "Exibindo " + visible + " " + noun
        : "Exibindo " + visible + " " + noun + " em " + label;
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.getAttribute("data-filter"), button.textContent.trim());
    });
  });

  // Links de repositório ainda não publicados não devem navegar
  document.querySelectorAll(".project-link.is-pending").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
    });
  });
})();
