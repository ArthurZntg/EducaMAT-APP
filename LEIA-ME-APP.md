# EducaMat como app (Android) + servidor hospedado

O app é uma janela nativa que abre o EducaMat hospedado em **https://arthur007kk.pythonanywhere.com**.
Por isso ele tem **tudo** da versão com servidor: login, Minha conta, recuperação de senha, banco de dados e histórico de testes.
O banco e as regras de segurança ficam no servidor, nunca no celular.

```
Celular (app Android)  ──internet──▶  https://arthur007kk.pythonanywhere.com  (Flask + banco SQLite)
```

## Servidor (PythonAnywhere, plano gratuito)

Já está no ar. Para atualizar o código depois de mudanças no GitHub:
1. PythonAnywhere → **Consoles → Bash**: `cd ~/EducaMAT-APP && git pull`
2. Aba **Web** → botão verde **Reload**.

O WSGI (aba Web → *WSGI configuration file*) deve ter:
```python
import os, sys
sys.path.insert(0, "/home/Arthur007kk/EducaMAT-APP/servidor")
os.environ["EDUCAMAT_HTTPS"] = "1"
os.environ["EDUCAMAT_PROXY"] = "1"
# os.environ["OPENAI_API_KEY"] = "..."   # opcional: precisa de crédito na OpenAI
from app import app as application
```

**Plano gratuito:** é preciso entrar na aba **Web** uma vez por mês e apertar **"Run until 1 month from today"**, senão o site é desligado.
Neste plano a recuperação de senha por e-mail não funciona (o PythonAnywhere gratuito não envia e-mail).

### Chave da OpenAI (opcional)
Coloque a linha `os.environ["OPENAI_API_KEY"] = "sua-chave"` no arquivo WSGI, dê **Save** e **Reload**. Sem crédito na conta da OpenAI, o botão aparece mas dá erro.
Nunca coloque a chave no GitHub. Se ela aparecer em print ou chat, apague-a em platform.openai.com/api-keys e crie outra.

## Gerar o app Android (APK) sem instalar nada no computador

1. No GitHub, aba **Actions** → **Gerar app Android (APK)** (na lista da esquerda, não *pages build and deployment*) → **Run workflow**.
2. Espere a bolinha ficar verde (uns 5 a 10 minutos) e abra a execução. O passo **"Mostrar o endereço que o app vai usar"** confirma o endereço.
3. Baixe o arquivo **educamat-apk** (um zip com `app-debug.apk`).
4. **Desinstale o app antigo** do celular e instale o novo. O APK de teste é assinado com uma chave diferente a cada execução, e o Android recusa instalar por cima.
5. O Android pede para permitir "instalar apps de fontes desconhecidas".

O endereço do site está gravado em `.github/workflows/android.yml` (linha `EDUCAMAT_URL`), em `capacitor.config.js` e nas telas de `www/`. Se mudar de servidor, troque nos três.
Atualizações do site (código novo no servidor) chegam ao app sozinhas: **não é preciso gerar outro APK**. Só gere outro se mudar o endereço, o ícone ou a configuração do app.

## iPhone
Abra https://arthur007kk.pythonanywhere.com no Safari → botão de compartilhar → **Adicionar à Tela de Início**.
App nativo de iPhone (App Store) exige um Mac com Xcode e conta Apple Developer.

## Testar no computador (opcional)
```bash
pip install -r servidor/requirements.txt
python3 servidor/app.py          # http://localhost:5000
```

## Outras hospedagens
O `Dockerfile` e o `render.yaml` servem para hospedar no Render (plano pago, por causa do disco do banco), Railway ou Fly.io. Se mudar de servidor, troque o endereço no app (veja acima) e gere um APK novo.

## Limites desta versão
- O APK é de **teste (debug)**: instala direto no celular, mas **não** pode ser publicado na Play Store. Para a loja é preciso um pacote assinado (release `.aab`) e uma conta Google Play (taxa única de US$ 25).
- O app precisa de internet (as contas ficam no servidor). Sem conexão aparece uma tela de aviso com o botão "Tentar de novo".
- Os avisos de notificação do site não funcionam dentro do app Android (o botão fica escondido); no navegador continuam funcionando.
- O endereço `arthurzntg.github.io/EducaMAT-APP` (GitHub Pages) **não tem servidor**: não use para login.
