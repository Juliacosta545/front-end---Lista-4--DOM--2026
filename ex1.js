function exibirTecnologias() {
  let itens = document.querySelectorAll("#lista li");
  let tecnologias = [];

  itens.forEach(function(item) {
    tecnologias.push(item.textContent);
  });

  document.getElementById("campo").value = tecnologias.join(", ");
}