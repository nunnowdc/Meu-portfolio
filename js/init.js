/*
 * init.js — executado no <head>, antes da renderização da página.
 * 1. Marca o documento com a classe "js" (permite estilos que dependem de JavaScript,
 *    como o menu hambúrguer, sem prejudicar quem navega com JavaScript desativado).
 * 2. Aplica o tema salvo no localStorage antes da pintura, evitando o "piscar" de tema.
 */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  try {
    var savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      root.setAttribute("data-theme", savedTheme);
    }
  } catch (error) {
    // localStorage indisponível (ex.: modo privado restrito): mantém o tema claro padrão.
  }
})();
