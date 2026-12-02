/* ============ CONTAS E SESSÃO (conversa com o servidor Flask + banco de dados) ============ */
// Contas, senhas, códigos e resultados ficam no banco de dados do servidor (SQLite).
// O navegador só guarda o cookie de sessão, que o servidor controla. Nada de senha aqui.
const SENHA_MINIMA = 6;

let usuarioAtual = null;    // dados do usuário logado (cópia do que o servidor devolveu)
let iaAtiva = false;        // o servidor tem a chave da OpenAI configurada?

function normalizarEmail(email) { return String(email || "").trim().toLowerCase(); }

// Faz uma chamada à API. Sempre devolve { ok, mensagem?, ... }, mesmo se o servidor estiver fora do ar.
async function api(metodo, caminho, dados) {
  try {
    const resposta = await fetch("/api" + caminho, {
      method: metodo,
      credentials: "same-origin",
      headers: dados === undefined ? {} : { "Content-Type": "application/json" },
      body: dados === undefined ? undefined : JSON.stringify(dados)
    });
    const json = await resposta.json().catch(function () { return null; });
    if (!json) return { ok: false, mensagem: "Resposta inesperada do servidor (código " + resposta.status + ")." };
    if (!resposta.ok && json.ok !== false) json.ok = false;
    if (json.usuario !== undefined) usuarioAtual = json.usuario;
    if (json.ia !== undefined) iaAtiva = json.ia;
    return json;
  } catch (erro) {
    return { ok: false, mensagem: "Não foi possível falar com o servidor (" + (erro && erro.name || "erro") + ": " + (erro && erro.message || "sem detalhe") + "). Confira sua internet e se o servidor está ligado." };
  }
}

function usuarioLogado() { return usuarioAtual; }

// Pergunta ao servidor quem está logado (chamado ao abrir o site)
async function carregarSessao() {
  const r = await api("GET", "/eu");
  if (!r.ok) usuarioAtual = null;
  return r;
}

/* ---------- cadastro, login e saída ---------- */
function cadastrar(nome, email, senha) {
  nome = nome.trim();
  email = normalizarEmail(email);
  if (nome === "") return Promise.resolve({ ok: false, mensagem: "Digite seu nome." });
  if (senha.length < SENHA_MINIMA) return Promise.resolve({ ok: false, mensagem: "A senha precisa ter pelo menos " + SENHA_MINIMA + " caracteres." });
  return api("POST", "/cadastro", { nome: nome, email: email, senha: senha });
}

function entrar(email, senha) {
  return api("POST", "/login", { email: normalizarEmail(email), senha: senha });
}

async function sair() {
  await api("POST", "/logout", {});
  usuarioAtual = null;
}

/* ---------- recuperação de senha ---------- */
function pedirRecuperacao(email) { return api("POST", "/recuperar/pedir", { email: normalizarEmail(email) }); }

function redefinirSenha(email, codigo, nova) {
  return api("POST", "/recuperar/redefinir", { email: normalizarEmail(email), codigo: String(codigo).trim(), nova: nova });
}

/* ---------- configurações da conta ---------- */
function atualizarPerfil(dados) { return api("PUT", "/perfil", dados); }
function alterarSenha(atual, nova) { return api("POST", "/senha", { atual: atual, nova: nova }); }
function encerrarOutrasSessoes() { return api("POST", "/sessoes/encerrar-outras", {}); }
function pedirTrocaEmail(novoEmail, senha) { return api("POST", "/email/pedir", { novoEmail: normalizarEmail(novoEmail), senha: senha }); }
function confirmarTrocaEmail(codigo) { return api("POST", "/email/confirmar", { codigo: String(codigo).trim() }); }
function salvarPreferencias(prefs) { return api("PUT", "/preferencias", prefs); }

async function excluirConta(senha) {
  const r = await api("DELETE", "/conta", { senha: senha });
  if (r.ok) usuarioAtual = null;
  return r;
}

/* ---------- histórico de testes ---------- */
function salvarResultado(resultados) {
  return api("POST", "/resultados", {
    assuntos: resultados.map(function (r) { return { id: r.assunto.id, nome: r.assunto.nome, acertos: r.acertos }; })
  });
}

function pedirPlanoIA(resultados) {
  return api("POST", "/ia/plano", {
    assuntos: resultados.map(function (r) { return { id: r.assunto.id, acertos: r.acertos }; })
  });
}

function lerHistorico() { return api("GET", "/resultados"); }
