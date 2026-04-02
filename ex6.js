function remover() {
  let lista = document.getElementById("lista");
  let itens = document.querySelectorAll("#lista li");

  if (itens.length > 0) {
    lista.removeChild(itens[itens.length - 1]);
  }
}