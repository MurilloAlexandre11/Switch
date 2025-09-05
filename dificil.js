
let num1 = 10;
let num2 = 0;
let operacao = "/";

switch (operacao) {
  case "+":
    console.log("Resultado: " + (num1 + num2));
    break;
  case "-":
    console.log("Resultado: " + (num1 - num2));
    break;
  case "*":
    console.log("Resultado: " + (num1 * num2));
    break;
  case "/":
    if (num2 === 0) {
      console.log("Não é possível dividir por zero.");
    } else {
      console.log("Resultado: " + (num1 / num2));
    }
    break;
  default:
    console.log("Operação inválida.");
}


let media = 7.5;
let conceito;

if (media >= 9) {
  conceito = "A";
} else if (media >= 7) {
  conceito = "B";
} else if (media >= 5) {
  conceito = "C";
} else {
  conceito = "D";
}

switch (conceito) {
  case "A":
    console.log("Parabéns, você é um aluno de alto desempenho!");
    break;
  case "B":
    console.log("Muito bem, seu desempenho é bom!");
    break;
  case "C":
    console.log("Seu desempenho é regular. Continue se esforçando!");
    break;
  case "D":
    console.log("Seu desempenho está abaixo do esperado. Procure ajuda do instrutor.");
    break;
}


let valorCompra = 150;
let descontoPercentual = 0;

if (valorCompra >= 50 && valorCompra <= 99) {
  descontoPercentual = 5;
} else if (valorCompra >= 100 && valorCompra <= 199) {
  descontoPercentual = 10;
} else if (valorCompra >= 200) {
  descontoPercentual = 15;
}

switch (descontoPercentual) {
  case 5:
    console.log("Valor final: R$ " + (valorCompra * 0.95).toFixed(2));
    break;
  case 10:
    console.log("Valor final: R$ " + (valorCompra * 0.90).toFixed(2));
    break;
  case 15:
    console.log("Valor final: R$ " + (valorCompra * 0.85).toFixed(2));
    break;
  default:
    console.log("Sem desconto. Valor final: R$ " + valorCompra.toFixed(2));
}


let idade = 16;

switch (true) {
  case (idade < 12):
    console.log("Criança");
    break;
  case (idade >= 12 && idade <= 17):
    console.log("Adolescente");
    break;
  case (idade >= 18 && idade <= 59):
    console.log("Adulto");
    break;
  case (idade >= 60):
    console.log("Idoso");
    break;
  default:
    console.log("Idade inválida");
}


let acao = "depositarItem";
let multiplicador = 3;
let pontos = 0;

switch (acao) {
  case "coletarItem":
    switch (multiplicador) {
      case 1:
        pontos = 5;
        break;
      case 2:
        pontos = 10;
        break;
      case 3:
        pontos = 15;
        break;
    }
    break;

  case "depositarItem":
    switch (multiplicador) {
      case 1:
        pontos = 10;
        break;
      case 2:
        pontos = 20;
        break;
      case 3:
        pontos = 30;
        break;
    }
    break;

  case "tocarParede":
    switch (multiplicador) {
      case 1:
        pontos = -5;
        break;
      case 2:
        pontos = -10;
        break;
      case 3:
        pontos = -15;
        break;
    }
    break;

  default:
    console.log("Ação inválida.");
}

console.log("Pontos obtidos: " + pontos);
