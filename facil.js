
let codigoErro = 403;

switch (codigoErro) {
  case 401:
    console.log("Não autorizado: Credenciais inválidas.");
    break;
  case 403:
    console.log("Acesso negado: Você não tem permissão para acessar esta página.");
    break;
  case 404:
    console.log("Página não encontrada.");
    break;
  default:
    console.log("Erro desconhecido. Entre em contato com o suporte.");
}


let ferramenta = "serra";

switch (ferramenta) {
  case "martelo":
  case "chave de fenda":
    console.log("Ferramenta manual");
    break;
  case "furadeira":
  case "serra":
    console.log("Ferramenta elétrica");
    break;
  default:
    console.log("Categoria não registrada.");
}


let statusMaquina = "ligada";

switch (statusMaquina) {
  case "ligada":
    console.log("Máquina em operação.");
    break;
  case "desligada":
    console.log("Máquina inativa.");
    break;
  case "manutenção":
    console.log("Aguardando reparo.");
    break;
  default:
    console.log("Status desconhecido.");
}


let turno = "vespertino";

switch (turno) {
  case "matutino":
    console.log("Início às 8h.");
    break;
  case "vespertino":
    console.log("Início às 13h.");
    break;
  case "noturno":
    console.log("Início às 19h.");
    break;
  default:
    console.log("Turno inválido.");
}


let conceito = "B";

switch (conceito) {
  case "A":
    console.log("Excelente!");
    break;
  case "B":
    console.log("Bom.");
    break;
  case "C":
    console.log("Regular.");
    break;
  case "D":
    console.log("Precisa de melhoria.");
    break;
  default:
    console.log("Conceito inválido.");
}
