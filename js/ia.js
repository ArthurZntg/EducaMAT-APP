/* ============ PLANO DE ESTUDO COM IA (OpenAI, pelo servidor) ============ */
// O navegador manda só os acertos por assunto. A chave da OpenAI fica no servidor.
let resultadosParaIA = null;

function prepararIA(resultados) {
  const bloco = document.getElementById("bloco-ia");
  if (!bloco) return;
  resultadosParaIA = resultados;
  bloco.hidden = !iaAtiva;          // só aparece se o servidor tiver a chave configurada
  document.getElementById("texto-ia").hidden = true;
  document.getElementById("aviso-ia").hidden = true;
  const botao = document.getElementById("botao-ia");
  botao.disabled = false;
  botao.textContent = "Gerar plano de estudo com IA";
}

document.getElementById("botao-ia").addEventListener("click", async function () {
  const botao = this;
  const texto = document.getElementById("texto-ia");
  const aviso = document.getElementById("aviso-ia");
  if (!resultadosParaIA) return;
  botao.disabled = true;
  botao.textContent = "Gerando…";
  aviso.hidden = true;
  texto.hidden = true;

  const resposta = await pedirPlanoIA(resultadosParaIA);
  if (resposta.ok) {
    texto.textContent = resposta.texto;   // textContent: nada vindo da IA vira HTML
    texto.hidden = false;
    botao.textContent = "Gerar de novo";
  } else {
    aviso.textContent = resposta.mensagem;
    aviso.hidden = false;
    botao.textContent = "Tentar de novo";
  }
  botao.disabled = false;
});
