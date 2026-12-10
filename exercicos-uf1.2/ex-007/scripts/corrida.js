// ==========================================================================
// Ficha 7: As Inscrições na Corrida da Baía
// ==========================================================================

const IDADE_MINIMA = 10;
const IDADE_MAXIMA = 80;
const IDADE_MINIMA_10KM = 16; // o percurso de 10 km é só a partir desta idade
const IDADE_MEIO_PRECO = 18; // abaixo desta idade, paga-se metade

// O preço de cada percurso, em escudos (a chave é o value da <option>)
const PRECOS = {
  "5 km": 300,
  "10 km": 500,
};

const inscritos = []; // as inscrições feitas, pela ordem
let proximoDorsal = 101; // o número do dorsal da próxima inscrição

// Escrevam o vosso código por baixo desta linha
const formulario = document.querySelector("#inscricao")
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoIdade = document.querySelector("#percurso");
const campoPercurso = document.querySelector("#percurso");
const campoTelefone = document.querySelector("#telefone");
const campoRegulamento = document.querySelector("#regulamento");
const campoPreco = document.querySelector("#preco");
const campoMensagem = document.querySelector("#mensagem");
const campoListaInscrito = document.querySelector("#titulos-inscritos");
const campoSemInscrito = document.querySelector("#sem-inscrito");

const campoValidos = [
  campoNome,
  campoEmail,
  campoIdade,
  campoPercurso,
  campoTelefone,
  campoRegulamento,
 
]

// validações

function validarNome(valor) {
  if (valor.trim().length < 3) {
    return "Escrevam um nome com (pelomenos 3 letras)."
  }
  return "";
}

function validarEmail(valor) {
  if (valor.trim () === "") {
    return "Escrevam um e-mail."};

  const arroba = valor.indexOf("@");
 
if (valor.indexOf(" ") !== -1 || arroba < 1 || arroba === valor.length - 1 )
{
    return "Escrevam um e-mail como ana@exemplo.cv."
  }
  return "";
}

function validarIdade(valor) {
  const numero = Number(valor);

  if (
    valor.trim() === "" || !Number.isInteger(idade) || idade < IDADE_MINIMA || idade > IDADE_MAXIMA )
{
  return "A idade tem de ser um número inteiro de 10 a 80.",
}
  return "";

}
 function validarPercurso(percurso, idade) {
  if (percurso === "") {
    return "Escolham o percurso"
  }

  if (
    percurso === "10 km" && validarIdade(idade) === "" && Number(idade) < IDADE_MINIMA_10KM
  )
  return "";
 }

function validarTelefone(valor) {
  if (telefone.trim ().length !== 7){
    return "O telefone tem de ter 7 algarismos."
  }
// verificar se todos são algarismos
for (const caracter of valor) {
  if (caracter < "0" || caracter > "9") {
    return "O telefone só pode ter algarismos."
  }
}
return "";
}

function valiodarRegulamento(marcado) {
  if (!marcado) {
    return "Para se inscreverem, têm de aceitar o regulamento",
  }
  return "";
}

// validar campo
function validarCampo(campo){
 switch (campo.id) {
  case "nome":
    return validarNome(campo.value);

    case "email":
      return validarEmail(campo.value);

      case "idade":
        return validarIdade(campo.value);

        case "percurso":
          return validarPercurso(campo.value, campoIdade.value )

          case "telefone":
            return validarTelefone(campo.value);

            case "regulamento":
              return valiodarRegulamento(campo.checked);

              default:
                return "";   
 }   
}

// mostrar erro

function valiidarcampo(campo) {

  const erro = erroDoCampo(campo);

  // procura op paragrafo do erro igual ao campo
  const paragrafoErro = document.querySelector(`#erro-${campo.id}`)
}