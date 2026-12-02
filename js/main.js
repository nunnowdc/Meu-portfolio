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
