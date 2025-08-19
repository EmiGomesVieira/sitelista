let lista = [];

function gravar() {
  const input = document.getElementById("itemInput");
  const valor = input.value.trim();
  if (valor) {
    lista.push(valor);
    input.value = "";
    atualizarLista();
  }
}

function atualizarLista() {
  const ul = document.getElementById("lista");
  ul.innerHTML = "";

  lista.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item;

    const btnAtualizar = document.createElement("button");
    btnAtualizar.textContent = "Atualizar";
    btnAtualizar.onclick = () => atualizarItem(index);

    const btnDeletar = document.createElement("button");
    btnDeletar.textContent = "Deletar";
    btnDeletar.onclick = () => deletar(index);

    li.appendChild(btnAtualizar);
    li.appendChild(btnDeletar);
    ul.appendChild(li);
  });
}

function deletar(index) {
  lista.splice(index, 1);
  atualizarLista();
}

function atualizarItem(index) {
  const novoItem = prompt("Digite o novo valor:", lista[index]);
  if (novoItem !== null && novoItem.trim() !== "") {
    lista[index] = novoItem.trim();
    atualizarLista();
  }
}
