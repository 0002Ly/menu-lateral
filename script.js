// Menu Lateral — trocar de aba sem sair do lugar
// Funciona no computador e no celular.
const botoes = document.querySelectorAll(".tab-btn");
const botoesBaixo = document.querySelectorAll(".bottom-btn");
const paineis = document.querySelectorAll(".panel");

function abrirAba(nome) {
  // tira o destaque de todas as abas
  botoes.forEach(function (b) { b.classList.remove("active"); });
  botoesBaixo.forEach(function (b) { b.classList.remove("active"); });
  paineis.forEach(function (p) { p.classList.remove("active"); });

  // acende a aba tocada (no menu do lado e na barra de baixo)
  document.querySelectorAll('[data-tab="' + nome + '"]')
    .forEach(function (b) { b.classList.add("active"); });

  // abre o conteúdo ao lado
  document.getElementById("panel-" + nome).classList.add("active");

  // no celular, fecha a gaveta e volta para o topo
  document.body.classList.remove("menu-open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

botoes.forEach(function (botao) {
  botao.addEventListener("click", function () {
    abrirAba(botao.dataset.tab);
  });
});

botoesBaixo.forEach(function (botao) {
  botao.addEventListener("click", function () {
    abrirAba(botao.dataset.tab);
  });
});

// ===== CELULAR: abrir e fechar a gaveta do lado =====
const menuBtn = document.getElementById("menuBtn");
const scrim = document.getElementById("scrim");

menuBtn.addEventListener("click", function () {
  document.body.classList.toggle("menu-open");
});

// tocar no fundo escuro fecha a gaveta
scrim.addEventListener("click", function () {
  document.body.classList.remove("menu-open");
});
