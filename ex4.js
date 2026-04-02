function primeiro() {
  let itens = document.querySelectorAll("#lista li");
  document.getElementById("campo").value = itens[0].textContent;
}

function ultimo() {
  let itens = document.querySelectorAll("#lista li");
  document.getElementById("campo").value = itens[itens.length - 1].textContent;
}