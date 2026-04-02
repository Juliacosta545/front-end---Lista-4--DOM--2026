function adicionar() {
  let valor = document.getElementById("novoItem").value;

  let li = document.createElement("li");
  li.textContent = valor;

  document.getElementById("lista").appendChild(li);
}