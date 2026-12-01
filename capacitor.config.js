// Configuração do app. O app abre o EducaMat hospedado (o mesmo site, com login e banco de dados).
// O endereço vem da variável de ambiente EDUCAMAT_URL, por exemplo:
//   EDUCAMAT_URL=https://educamat.onrender.com npx cap sync android
const url = (process.env.EDUCAMAT_URL || "").trim().replace(/\/+$/, "");

if (!url) {
  throw new Error("Defina EDUCAMAT_URL com o endereço do seu site hospedado (veja LEIA-ME-APP.md).");
}

/** @type {import('@capacitor/cli').CapacitorConfig} */
const config = {
  appId: "br.com.educamat.app",
  appName: "EducaMat",
  webDir: "www",
  server: {
    url: url,
    cleartext: url.startsWith("http://"),   // http só para testes (emulador); em produção use https
    errorPath: "erro.html"                   // tela mostrada se o app estiver sem internet
  },
  android: { allowMixedContent: false }
};

module.exports = config;
