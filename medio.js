
let meta = 2;
let bonus;

switch (meta) {
  case 1:
    bonus = 50;
    break;
  case 2:
    bonus = 100;
    break;
  case 3:
    bonus = 250;
    break;
  default:
    bonus = 0;
    console.log("Meta inválida.");
}
console.log("Bônus: R$ " + bonus.toFixed(2));


let mes = 2;

switch (mes) {
  case 1: case 3: case 5: case 7: case 8: case 10: case 12:
    console.log("Este mês tem 31 dias.");
    break;
  case 4: case 6: case 9: case 11:
    console.log("Este mês tem 30 dias.");
    break;
  case 2:
    console.log("Este mês tem 28 ou 29 dias (depende se o ano é bissexto).");
    break;
  default:
    console.log("Mês inválido.");
}


let numero = 4;
let fatorial;

switch (numero) {
  case 0:
  case 1:
    fatorial = 1;
    break;
  case 2:
    fatorial = 2;
    break;
  case 3:
    fatorial = 6;
    break;
  case 4:
    fatorial = 24;
    break;
  case 5:
    fatorial = 120;
    break;
  default:
    console.log("Cálculo não suportado.");
}
if (fatorial !== undefined) {
  console.log("Fatorial de " + numero + " = " + fatorial);
}


let palavra = "mouse";
let idioma = "fr";

switch (palavra) {
  case "mouse":
    switch (idioma) {
      case "es":
        console.log("ratón");
        break;
      case "fr":
        console.log("souris");
        break;
      default:
        console.log("Tradução não disponível.");
    }
    break;

  case "teclado":
    switch (idioma) {
      case "es":
        console.log("teclado");
        break;
      case "fr":
        console.log("clavier");
        break;
      default:
        console.log("Tradução não disponível.");
    }
    break;

  default:
    console.log("Tradução não disponível.");
}


let condicaoClimatica = "chuva";

switch (condicaoClimatica) {
  case "sol":
    console.log("Hoje está ensolarado. Use protetor solar.");
    break;
  case "chuva":
    console.log("Hoje está chovendo. Leve um guarda-chuva.");
    break;
  case "nublado":
    console.log("Hoje está nublado. O tempo está bom para uma caminhada.");
    break;
  case "neve":
    console.log("Hoje está nevando. É um bom dia para ficar em casa.");
    break;
  default:
    console.log("Condição climática desconhecida.");
}
