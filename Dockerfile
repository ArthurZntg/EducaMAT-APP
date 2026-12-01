# Backend + site do EducaMat em um só contêiner (Flask + SQLite servindo o site e a API)
FROM python:3.12-slim

ENV PYTHONUNBUFFERED=1 \
    EDUCAMAT_PROXY=1 \
    EDUCAMAT_HTTPS=1

WORKDIR /app
COPY servidor/requirements.txt servidor/requirements.txt
RUN pip install --no-cache-dir -r servidor/requirements.txt

COPY index.html estilo.css manifest.json sw.js ./
COPY js ./js
COPY icones ./icones
COPY servidor ./servidor

# O banco precisa ficar em um disco que sobreviva a novos deploys (veja LEIA-ME-APP.md)
ENV EDUCAMAT_DB=/data/educamat.db
RUN mkdir -p /data

EXPOSE 10000
CMD ["sh", "-c", "gunicorn -w 2 -b 0.0.0.0:${PORT:-10000} --chdir servidor app:app"]
