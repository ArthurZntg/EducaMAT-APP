// Configuração do app. O app abre o EducaMat hospedado (o mesmo site, com login e banco de dados).
// O endereço do servidor é este (PythonAnywhere). Para usar outro, defina EDUCAMAT_URL ao gerar o app.
const ENDERECO_PADRAO = "https://arthur007kk.pythonanywhere.com";
const url = (process.env.EDUCAMAT_URL || ENDERECO_PADRAO).trim().replace(/\/+$/, "");
const host = new URL(url).host;

/** @type {import('@capacitor/cli').CapacitorConfig} */
const config = {
  appId: "br.com.educamat.app",
  appName: "EducaMat",
  webDir: "www",
  server: {
    url: url,
    allowNavigation: [host],                 // o app só navega dentro do próprio site
    cleartext: url.startsWith("http://"),   // http só para testes (emulador); em produção use https
    errorPath: "erro.html"                   // tela mostrada se o app estiver sem internet
  },
  android: { allowMixedContent: false }
};

module.exports = config;
