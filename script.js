// PEGAR DADOS SALVOS
let sugestoes = JSON.parse(localStorage.getItem("sugestoes")) || [];

// MOSTRAR SUGESTÕES
function renderizar() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  sugestoes.forEach((s, index) => {
    lista.innerHTML += `
      <div class="card">
        <p>${s.mensagem}</p>
        <div class="tag">${s.categoria} • ${s.autor}</div>
      </div>
    `;
  });
}

// ENVIAR
function enviar() {
  const mensagem = document.getElementById("mensagem").value;
  const categoria = document.getElementById("categoria").value;
  const tipo = document.getElementById("tipo").value;
  const nome = document.getElementById("nome").value || "Anônimo";

  if (!mensagem) return alert("Escreva algo!");

  const novaSugestao = {
    mensagem,
    categoria,
    autor: tipo === "anonimo" ? "Anônimo" : nome
  };

  sugestoes.unshift(novaSugestao);

  // SALVAR NO NAVEGADOR
  localStorage.setItem("sugestoes", JSON.stringify(sugestoes));

  document.getElementById("mensagem").value = "";
  document.getElementById("nome").value = "";

  renderizar();
}

// MOSTRAR NOME OU NÃO
document.getElementById("tipo").addEventListener("change", (e) => {
  document.getElementById("nome").style.display =
    e.target.value === "identificado" ? "block" : "none";
});

// CARREGAR AO ABRIR
renderizar();