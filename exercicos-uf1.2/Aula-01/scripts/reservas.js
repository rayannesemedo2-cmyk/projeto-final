// --------------------------------------------------------------------------
// 1. Constantes e elementos do formulário
// --------------------------------------------------------------------------

const MAXIMO_PESSOAS = 8;
const PESSOAS_COM_SINAL = 5; // a partir de 5 pessoas, o café pede um sinal
const SINAL_POR_PESSOA = 200;
const MAXIMO_OBSERVACOES = 150;

const reservas = [];

const formulario = document.querySelector("#reserva");
const campoNome = document.querySelector("#nome");
const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data");
const campoHora = document.querySelector("#hora");
const campoPessoas = document.querySelector("#pessoas");
const campoEmail = document.querySelector("#email");
const campoObservacoes = document.querySelector("#observacoes");
const campoAceito = document.querySelector("#aceito");

const textoSinal = document.querySelector("#sinal");
const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const listaReservas = document.querySelector("#lista-reservas");
const semReservas = document.querySelector("#sem-reservas");


formulario.addEventListener("submit", (evento) => { evento.preventDefault();

console.log(`Nome: ${campoNome.value}`);
});

function validarNome(nome) {
    if (nome.trim ().length < 3) {
        return "Nome inválido! Insira um nome com pelo menos 3 caracteres.";
    }
    return "";
}

function validarTelefone(telefone) {
    if (telefone.trim().length !== 7) {
        return `Telefone inválido! O telefone deve ter exatamente 7 dígitos.`;
    }
    return "";
}

function validarEmail(emailInserido) { 
    const email = emailInserido.trim().toLowerCase();
    if (email === "") { 
        return "";
    }
    const arroba = email.indexOf("@");

    if (
        arroba < 1 || arroba === email.length - 1 || email.incluedes ("")  
    ) {
        return "Escreva um email válido. e.x.: exemplo@exemplo.com"
    
    }

}
    function hojeEmtexto() {
        return new Date().toISOString().slice(0,10);
    }



    function validarData(data) {
        if(data === "") {
            return "";
        }
        if(data < hojeEmtexto()) {
            return "A não ser que tenhas uma máquina do tempo, escolha uma data apartir do dia de hoje!"
        }
        return "";
    }

    function validarHora(hora) { 
    if (hora === "") {
        return "Escolham a hora.";
    }
    return "";
}

function numeroDePessoasValido(numero) {
    if (numero < 1 || numero > MAXIMO_PESSOAS || Number.isNaN(numero)) {
        return `O numero de pessoas deve estar entre 1 e ${MAXIMO_PESSOAS}`;
    }
    return"";
}

function obeservacoesValidas(observacoes) {
    if (observacoes.length > MAXIMO_OBSERVACOES) {    
    return `As observacoes excedem o limite de ${MAXIMO_OBSERVACOES} caracteres.`
}
return "";
} 

function validarAceite() {
    if(!campoAceito.checked) {
        return `Para enviar está reserva deve aceitar os termos.`;
    }
    return "";
}

function erroDoCampo(campo) {
    switch (campo.id) {
        case "nome" :
            return validarNome(campo.value);
            case "telefone":
                return validarTelefone(campo.value);
                case"data":
                return validarData(campo.value);
                case "hora":
                    return validarHora(campo.value)
                    case "pessoas":
                    return numeroDePessoasValido;
                    case "email":
                        return validarEmail(campo.value)
                        case "observacoes":
                        return obeservacoesValidas;
                        case "aceito":
                        return validarAceite;
                        default:
                            return "";

    }
}

function validarCampo(campo) {
    const erro = erroDoCampo(campo);
    const paragrafoErro = document.querySelector(`#erro-${campo.id}`);

    paragrafoErro.textContent = erro;

    if (erro === "") {
        campo.removeAttribute("aria-invalid");
        return true;
    }
    campo.setAttribute("aria-invalid", "true");
    return false; 
}

const camposValidados = [
    campoNome,
    campoTelefone,
    campoData,
    campoHora,
    campoPessoas,
    campoEmail,
    campoObservacoes,
    campoAceito
];

function validarFormulario() {
    let primeiroErrado = null;
    for (const campo of camposValidados) {
        if (!validarCampo(campo)) {
            primeiroErrado = campo;
            break;
        }
    }
    if (primeiroErrado) {
        primeiroErrado.focus();
        return false;
    }
    return true;
}

formulario.addEventListener("submit", (evento) => {
    event.preventDefault();

    if (!validarFormulario()) {
        return;
    }
    guardarReservas();
    console.log("formulario enviado com sucesso!")
});

function calcularSinal(numeroPessoas) {
    if (Number(numeroPessoas) >= PESSOAS_COM_SINAL) {
        const sinal = numeroPessoas * SINAL_POR_PESSOA;
        return sinal ;
    }
    return 0;
}


function atualizarSinal() {
    if (numeroDePessoasValido(campoPessoas.value) !== "") { 
    textoSinal.textContent = "-";
    return;
}
 textoSinal.textContent = calcularSinal(campoPessoas.value);
 return;
}


function guardarReservas(){
    const numPessoas = Number(campoPessoas.value);

    const reserva = {
        nome: campoNome.value.trim(),
        telefone: campoTelefone.value.trim(),
        data: campoData.value,
        hora: campoHora.value,
        numeroPessoas: campoPessoas.value,
        email: campoEmail.value.trim(),
        observacoes: campoObservacoes.value.trim(),
        sinal: calcularSinal(numPessoas)

    }
    reservas.push(reserva);
    desenharReservas();
    limparFormulario();
}

function limparFormulario() {
formulario.reset()
atualizarSinal();
}

function formatarData(data) {
    return`${data.slice(8, 10)}/${data.slice(5, 7)}/${data.slice(0, 4)}`;
}
console.log(formatarData("2026-12-09"));

function criarItemReserva(reserva) {
    const item = document.createElement("li")


// operadores ternario : condicao mai curta e dereta se for verdadeiro ou falso 3 < 4 : verdade : falso = responde falso ( falso spre e o segundno := else- entao)

const palavraPessoa = reserva.numeroPessoas === 1 ? "pessoa" : "pessoas" ;
const texto = document.createElement("span");
texto.className = "reserva-texto";
texto.textContent = `${formatarData(reserva.data)} - ${reserva.hora}:
${reserva.nome} (${reserva.numeroPessoas} ${palavraPessoa})`;

if (reservas.observacoes !== "") {
    const notas = document.createElement("small");
    notas.textContent = reservas.observacoes;
    item.appendChild(notas);
}

item.append(texto);
return item;
}

function desenharReservas() {
    listaReservas.innerHTML = "";

    for (const reserva of reservas) {
        listaReservas.append(criarItemReserva(reserva));
    }
    semReservas.hidden = reservas.length > 0;
}