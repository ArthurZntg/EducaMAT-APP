# EducaMat
confira: https://arthur007kk.pythonanywhere.com

Site que analisa o resultado de exercícios de matemática e mostra ao estudante
quais assuntos ele deve revisar primeiro.

**Quer o EducaMat como app de celular? Veja `LEIA-ME-APP.md`.**

## Como executar (com banco de dados)

O site agora tem um servidor Flask com banco SQLite. Contas, senhas, códigos de recuperação e o histórico dos testes ficam no banco.

```bash
pip install -r servidor/requirements.txt
python3 servidor/app.py
```

Abra `http://localhost:5000`. O banco (`servidor/educamat.db`) e a chave de sessão (`servidor/.segredo`) são criados sozinhos na primeira execução e não devem ir para o GitHub (já estão no `servidor/.gitignore`).

**GitHub Pages não roda Flask.** Para colocar online, hospede a pasta inteira em um serviço que rode Python (Render, Railway, PythonAnywhere, uma VPS). Comando de produção: `gunicorn -w 2 -b 0.0.0.0:8000 --chdir servidor app:app`.

### Variáveis de ambiente

| Variável | Para que serve |
|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_SENHA`, `SMTP_DE` | Envio real dos e-mails de recuperação e confirmação. **Sem `SMTP_HOST`, o e-mail aparece só no terminal do servidor (modo de teste).** |
| `OPENAI_API_KEY`, `OPENAI_MODEL` | Plano de estudo com IA no diagnóstico. Sem a chave, o botão não aparece. A chave fica só no servidor. |
| `EDUCAMAT_SEGREDO` | Chave que assina o cookie de sessão (em produção, defina uma e guarde). |
| `EDUCAMAT_HTTPS=1` | Marca o cookie como seguro. Ligue quando o site estiver em HTTPS. |
| `EDUCAMAT_DB` | Caminho do arquivo do banco (padrão: `servidor/educamat.db`). |
| `PORT` | Porta ao rodar `python3 servidor/app.py` (padrão 5000). |

## Estrutura

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura da página |
| `estilo.css` | Visual (cores, layout, tema claro e escuro) |
| `js/questoes.js` | Banco de questões e assuntos |
| `js/modelo.js` | Árvore de decisão que classifica a dificuldade |
| `js/sessao.js` | Conversa com a API do servidor (login, conta, recuperação, histórico) |
| `servidor/app.py` | Servidor Flask: API, regras de segurança e entrega do site |
| `servidor/schema.sql` | Tabelas do banco SQLite |
| `servidor/email_util.py` | Envio de e-mail por SMTP |
| `js/app.js` | Sorteio, telas, leitura das respostas e botões |
| `js/login.js` | Tela de login, abas e botão Sair |
| `js/conta.js` | Minha conta (perfil, segurança, preferências, excluir) e recuperação de senha |
| `js/notificacoes.js` | Avisos do sistema ao concluir o teste |
| `sw.js` | Service worker: avisos, modo offline e clique na notificação |
| `manifest.json` e `icones/` | Dados para instalar o site como app |

## Minha conta e recuperação de senha

- **Minha conta** (botão na barra de cima): perfil (nome e foto), troca de e-mail com código de confirmação, troca de senha (pede a atual), encerrar outras sessões, preferências (tema e aviso ao concluir o teste) e excluir conta (pede a senha).
- **Esqueceu a senha?** (na tela de login): o usuário informa o e-mail, recebe um código de 6 dígitos e cria a nova senha.
- Segurança aplicada: senha só como hash (PBKDF2); código com validade de 30 minutos, uso único, guardado só como hash e invalidado após 5 erros; resposta igual exista a conta ou não; limite de 3 pedidos de código a cada 15 minutos e de 5 erros de senha no login; trocar a senha encerra as outras sessões; cookie de sessão HttpOnly e API que só aceita JSON.
- **Histórico:** ao analisar um teste, o resultado é salvo no banco e os últimos 10 aparecem na tela de diagnóstico.

## Como funciona

1. Cada teste sorteia 6 assuntos e 3 questões de cada.
2. O site conta os acertos por assunto.
3. A árvore de decisão classifica: 3 acertos = domina, 2 = precisa revisar, 0 ou 1 = dificuldade alta.
4. A tela mostra o diagnóstico e a ordem de revisão.

## Como adicionar questões

Em `js/questoes.js`, inclua uma linha no `banco` do assunto. A **primeira**
alternativa é sempre a correta (o site embaralha antes de mostrar).
