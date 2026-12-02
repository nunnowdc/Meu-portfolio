/*
 * init.js — executado no <head>, antes da renderização da página.
 * 1. Marca o documento com a classe "js" (permite estilos que dependem de JavaScript,
 *    como o menu hambúrguer, sem prejudicar quem navega com JavaScript desativado).
 * 2. Aplica o tema antes da pintura, evitando o "piscar" de tema: o escuro é o padrão
 *    e o claro só é usado se o visitante o escolheu (salvo no localStorage).
 */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var theme = "dark";
  try {
    if (localStorage.getItem("portfolio-theme") === "light") {
      theme = "light";
    }
  } catch (error) {
    // localStorage indisponível (ex.: modo privado restrito): mantém o tema escuro padrão.
  }
  root.setAttribute("data-theme", theme);
})();
