# EducaMat como app (Android) + servidor hospedado

O app é uma janela nativa que abre o EducaMat hospedado. Por isso ele tem **tudo** da versão com servidor:
login, Minha conta, recuperação de senha por e-mail, banco de dados e histórico de testes.
O banco e as regras de segurança ficam no servidor, nunca no celular.

```
Celular (app Android)  ──internet──▶  Servidor Flask + banco SQLite (hospedado)  ──▶  e-mail (SMTP)
```

## Passo 1: colocar o servidor no ar (Render)

1. Suba este projeto para um repositório seu no GitHub (a raiz do repositório é a pasta que tem o `Dockerfile`).
2. Em https://render.com, escolha **New → Blueprint** e aponte para o repositório. Ele lê o `render.yaml`.
3. Preencha as variáveis de e-mail no painel (veja a seção "E-mail" abaixo).
4. Espere o deploy. O Render dá um endereço como `https://educamat.onrender.com`. Abra no navegador e confira se o site funciona e se dá para criar conta.

**Custo:** o banco SQLite precisa de um disco persistente, e no Render isso só existe no plano pago (cerca de US$ 7 por mês).
Sem disco, **todas as contas somem a cada novo deploy**, por isso não use o plano gratuito para o banco de verdade.
Alternativas com disco persistente: Fly.io (volume) e Railway (volume). O `Dockerfile` serve para qualquer um deles;
nesse caso, defina `EDUCAMAT_DB` com o caminho do volume e `EDUCAMAT_SEGREDO` com uma chave longa e secreta.

### E-mail (recuperação de senha)
Defina no painel: `SMTP_HOST`, `SMTP_PORT` (587), `SMTP_USER`, `SMTP_SENHA` e `SMTP_DE`.
Exemplo com Gmail: `smtp.gmail.com`, seu Gmail e uma **senha de app** (Conta Google → Segurança → Senhas de app).
Sem `SMTP_HOST`, o código aparece só no log do servidor e nenhum e-mail é enviado.

### Chave da OpenAI (plano de estudo com IA)
Esta é a forma mais fácil: **a chave é só um campo no painel do Render**, sem mexer em código.
1. Crie uma chave em https://platform.openai.com/api-keys.
2. **Defina um limite de gasto** em platform.openai.com (Billing → Limits). É a sua proteção contra uso excessivo.
3. No Render: seu serviço → **Environment** → **Add Environment Variable** → nome `OPENAI_API_KEY`, valor a sua chave → **Save Changes**. O servidor reinicia sozinho.

Pronto: depois do diagnóstico aparece o botão "Gerar plano de estudo com IA". Sem a chave, o botão simplesmente não aparece.
A chave fica só no servidor (o site e o app nunca a veem), e cada aluno logado pode gerar até 10 planos por hora.
O modelo padrão é `gpt-4o-mini`; para trocar, crie a variável `OPENAI_MODEL`.

## Passo 2: gerar o app Android (APK) sem instalar nada no computador

1. No GitHub, abra o repositório → **Settings → Secrets and variables → Actions → aba Variables → New repository variable**.
   - Nome: `EDUCAMAT_URL`
   - Valor: o endereço do Passo 1, com `https://` e sem barra no final.
2. Abra a aba **Actions** → **Gerar app Android (APK)** → **Run workflow**.
3. Quando terminar (uns 5 a 10 minutos), abra a execução e baixe o arquivo **educamat-apk** (um zip com `app-debug.apk`).
4. Passe o `.apk` para o celular Android e abra. O Android pede para permitir "instalar apps de fontes desconhecidas".

Se o endereço do servidor mudar, rode o workflow de novo para gerar um APK novo.

## iPhone
Abra o endereço do servidor no Safari → botão de compartilhar → **Adicionar à Tela de Início**. Funciona como app, com o mesmo login e banco.
App nativo de iPhone (App Store) exige um Mac com Xcode e conta Apple Developer (US$ 99 por ano).

## Testar no computador (opcional)
```bash
pip install -r servidor/requirements.txt
python3 servidor/app.py          # http://localhost:5000
```
Para o emulador Android falar com esse servidor local: `EDUCAMAT_URL=http://10.0.2.2:5000 npx cap add android && npx cap open android` (precisa do Android Studio).

## Limites desta versão
- O APK gerado é de **teste (debug)**: serve para instalar direto no celular, mas **não** pode ser publicado na Play Store.
  Para a loja é preciso um pacote assinado (release `.aab`) e uma conta Google Play (taxa única de US$ 25).
- O app precisa de internet (as contas ficam no servidor). Sem conexão aparece uma tela de aviso com o botão "Tentar de novo".
- Os avisos de notificação do site não funcionam dentro do app Android (o botão fica escondido); no navegador continuam funcionando.
- Se você também usa o GitHub Pages, ele não roda mais este site (precisa do servidor). O site passa a ser o endereço do Passo 1.
