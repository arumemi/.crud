const API_BASE = "https://crudcrud.com/api/SEU_ENDPOINT_AQUI/clientes";

const form = document.getElementById("formCliente");
const lista = document.getElementById("listaClientes");

// Carregar lista ao abrir a página
document.addEventListener("DOMContentLoaded", listarClientes);

// Cadastrar novo cliente
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!nome || !email) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email }),
    });

    form.reset();
    listarClientes();
  } catch (erro) {
    console.error("Erro ao cadastrar:", erro);
  }
});

// Listar clientes
async function listarClientes() {
  lista.innerHTML = "<li>Carregando...</li>";

  try {
    const resposta = await fetch(API_BASE);
    const clientes = await resposta.json();

    lista.innerHTML = "";

    if (clientes.length === 0) {
      lista.innerHTML = "<li>Nenhum cliente cadastrado.</li>";
      return;
    }

    clientes.forEach((cliente) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span><strong>${cliente.nome}</strong> - ${cliente.email}</span>
        <button class="excluir" data-id="${cliente._id}">Excluir</button>
      `;
      lista.appendChild(li);
    });

    document.querySelectorAll(".excluir").forEach((btn) => {
      btn.addEventListener("click", () => excluirCliente(btn.dataset.id));
    });

  } catch (erro) {
    console.error("Erro ao listar clientes:", erro);
  }
}

// Excluir cliente
async function excluirCliente(id) {
  if (!confirm("Deseja realmente excluir este cliente?")) return;

  try {
    await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
    listarClientes();
  } catch (erro) {
    console.error("Erro ao excluir cliente:", erro);
  }
}
