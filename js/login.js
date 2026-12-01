/* ============ TELA DE LOGIN: abas, formulário e botão Sair ============ */
let modoCadastro = false;

// Mostra o login ou o teste, dependendo de quem está logado
function atualizarTela() {
  const usuario = usuarioLogado();
  document.getElementById("tela-login").hidden = !!usuario;
  document.getElementById("tela-teste").hidden = !usuario;
  if (usuario) document.getElementById("saudacao").textContent = "Olá, " + usuario.nome;
  atualizarTelasConta(usuario); // Minha conta, recuperar senha, tema e foto
  window.scrollTo(0, 0);
}

function escolherModo(cadastro) {
  modoCadastro = cadastro;
  document.getElementById("aba-entrar").setAttribute("aria-selected", String(!cadastro));
  document.getElementById("aba-criar").setAttribute("aria-selected", String(cadastro));
  document.getElementById("campo-nome").hidden = !cadastro;
  document.getElementById("dica-senha").hidden = !cadastro;
  document.getElementById("botao-login").textContent = cadastro ? "Criar conta" : "Entrar";
  document.getElementById("senha").setAttribute("autocomplete", cadastro ? "new-password" : "current-password");
  document.getElementById("mensagem-login").hidden = true;
  document.getElementById("link-esqueci").parentElement.hidden = cadastro;
}

function limparFormulario() {
  document.getElementById("formulario-login").reset();
}

document.getElementById("aba-entrar").addEventListener("click", function () { escolherModo(false); });
document.getElementById("aba-criar").addEventListener("click", function () { escolherModo(true); });

document.getElementById("formulario-login").addEventListener("submit", async function (evento) {
  evento.preventDefault();
  const mensagem = document.getElementById("mensagem-login");
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  const resposta = modoCadastro ? await cadastrar(nome, email, senha) : await entrar(email, senha);
  if (!resposta.ok) {
    mensagem.textContent = resposta.mensagem;
    mensagem.className = "aviso";
    mensagem.hidden = false;
    return;
  }
  mensagem.hidden = true;
  limparFormulario();
  atualizarTela();
});

document.getElementById("botao-sair").addEventListener("click", async function () {
  await sair();
  // o próximo usuário começa com um teste novo
  document.getElementById("resultado").hidden = true;
  montarProva();
  desenharQuestoes();
  escolherModo(false);
  limparFormulario();
  atualizarTela();
});

// Ao abrir o site, pergunta ao servidor se já existe uma sessão ativa
carregarSessao().then(atualizarTela);
