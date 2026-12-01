"""Envio de e-mail. Configure por variáveis de ambiente:

  SMTP_HOST, SMTP_PORT (587), SMTP_USER, SMTP_SENHA, SMTP_DE (remetente)

Sem SMTP_HOST, o e-mail NÃO é enviado: o texto aparece no terminal do servidor
(modo de desenvolvimento). Em produção, configure o SMTP.
"""
import os
import smtplib
from email.message import EmailMessage


def enviar(destino, assunto, texto):
    host = os.environ.get("SMTP_HOST")
    if not host:
        print("\n[E-MAIL SIMULADO] para: %s\nassunto: %s\n%s\n" % (destino, assunto, texto), flush=True)
        return True
    msg = EmailMessage()
    msg["From"] = os.environ.get("SMTP_DE") or os.environ.get("SMTP_USER", "nao-responda@educamat")
    msg["To"] = destino
    msg["Subject"] = assunto
    msg.set_content(texto)
    try:
        with smtplib.SMTP(host, int(os.environ.get("SMTP_PORT", "587")), timeout=15) as smtp:
            smtp.starttls()
            if os.environ.get("SMTP_USER"):
                smtp.login(os.environ["SMTP_USER"], os.environ.get("SMTP_SENHA", ""))
            smtp.send_message(msg)
        return True
    except Exception as erro:  # não derruba o pedido: o erro vai para o log
        print("[ERRO DE E-MAIL]", erro, flush=True)
        return False
