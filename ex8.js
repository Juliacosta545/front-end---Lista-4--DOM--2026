function adicionar() {
  let input = document.getElementById("disciplina");
  let valor = input.value;

  if (valor !== "") {
    let li = document.createElement("li");
    li.textContent = valor;

    document.getElementById("lista").appendChild(li);

    input.value = ""; // limpa o campo
  }
}