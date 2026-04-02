function destacar() {
  let itens = document.querySelectorAll("#lista li");

  itens.forEach(function(item) {
    item.style.color = "purple";
  });
}