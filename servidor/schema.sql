-- Banco de dados do EducaMat (SQLite). Criado automaticamente na primeira execução.
CREATE TABLE IF NOT EXISTS usuarios (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  nome        TEXT    NOT NULL,
  email       TEXT    NOT NULL UNIQUE,
  senha_hash  TEXT    NOT NULL,            -- nunca a senha em texto
  foto        TEXT    NOT NULL DEFAULT '', -- imagem pequena em data URL
  tema        TEXT    NOT NULL DEFAULT 'auto',
  avisos      INTEGER NOT NULL DEFAULT 1,
  versao      INTEGER NOT NULL DEFAULT 0,  -- sobe ao trocar a senha: derruba sessões antigas
  criado_em   INTEGER NOT NULL
);

-- Códigos de recuperação de senha e de confirmação de novo e-mail (só o hash é guardado)
CREATE TABLE IF NOT EXISTS codigos (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario_id  INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  tipo        TEXT    NOT NULL,            -- 'recuperacao' ou 'troca_email'
  codigo_hash TEXT    NOT NULL,
  novo_email  TEXT,
  expira      INTEGER NOT NULL,
  tentativas  INTEGER NOT NULL DEFAULT 0,
  UNIQUE (usuario_id, tipo)
);

-- Registro de pedidos/tentativas para o limite de abuso
CREATE TABLE IF NOT EXISTS pedidos (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  chave TEXT    NOT NULL,
  ts    INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS pedidos_chave ON pedidos (chave, ts);

-- Histórico dos testes de cada aluno
CREATE TABLE IF NOT EXISTS resultados (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  criado_em  INTEGER NOT NULL,
  acertos    INTEGER NOT NULL,
  total      INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS resultados_usuario ON resultados (usuario_id, criado_em);

CREATE TABLE IF NOT EXISTS resultados_assuntos (
  resultado_id INTEGER NOT NULL REFERENCES resultados(id) ON DELETE CASCADE,
  assunto_id   TEXT    NOT NULL,
  assunto_nome TEXT    NOT NULL,
  acertos      INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS resultados_assuntos_res ON resultados_assuntos (resultado_id);
