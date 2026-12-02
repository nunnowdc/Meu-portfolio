/*
 * init.js — executado no <head>, antes da renderização da página.
 * 1. Marca o documento com a classe "js" (permite estilos que dependem de JavaScript,
 *    como o menu hambúrguer, sem prejudicar quem navega com JavaScript desativado).
 */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
})();
