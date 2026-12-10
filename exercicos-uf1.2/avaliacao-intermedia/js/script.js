// ==========================================================================
// Avaliação Intermédia: Inscrição no Passeio à Cidade Velha
// Nome do formando: ...
// ==========================================================================

// Já está feita: devolve a data de hoje no formato do campo de data
// ("2026-12-01"). As datas neste formato comparam-se como texto:
// "2026-11-30" < "2026-12-01" dá true.
function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

// A partir daqui, o código é vosso.

const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data");
const campoAdulto = document.querySelector("#adultos");
const campoCrianca = document.querySelector("#criancas");
const campoEncontro = document.querySelector("#encontro"); // encontra
const campoTermos = document.querySelector("#termos");
const campoComentarios = document.querySelector("#comentarios");
const erroNome = document.querySelector("#erro-nome");
const erroEmail = document.querySelector("#erro-email");
const erroTelefone = document.querySelector("#erro-telefone");
const erroData = document.querySelector("#erro-data");
const erroAdulto = document.querySelector("#erro-adultos");
const erroCrianca = document.querySelector("#erro-criancas");
const erroEncontro = document.querySelector("#erro-encontro");
const erroTermos = document.querySelector("#erro-termos");
const contador = document.querySelector("#contador");
const formulario = document.querySelector("#formulario")
const campoContador = document.querySelector("#contador");

const PRECO_ADULTO = 2500;
const PRECO_CRIANCA = 1500;
const MAXIMO_COMENTARIO = 200;
const campoTotal = document.querySelector("#total");   

const inscricoes = [];   // aqui ficam todas as inscrições
const listaInscricoes = document.querySelector("#lista-inscricoes");
const semInscricoes = document.querySelector("#sem-inscricoes");
const mensagemSucesso = document.querySelector("#mensagem");


// validacoes


function validarNome(valor) {
  if (valor.trim().length < 3) { // o trim tira o espaço no incido nome
    return "Escrevam o nome completo (pelo menos 3 letras).";
  }
  return "";
}

function validarEmail(emailInserido) {
  const email = emailInserido.trim().toLowerCase();
  if (email === "" || email.includes(" ")) {
    return "Escreva um email válido."; }
    
  const arroba = email.indexOf("@");
  const ponto = email.indexOf(".", arroba);   //


  if (
    arroba < 1 ||
    arroba !== email.lastIndexOf("@") ||
    ponto < arroba + 2 ||
    ponto === email.length - 1
  ) {
    return "Escreva um email válido. Ex.: ana@exemplo.cv";
  }

  return "";
}

function validarTelefone(telefone) {
  if (telefone.trim().length !== 7) {
    return `Telefone inválido! O telefone deve ter exatamente 7 dígitos.`;
  }
  return "";
}

function validarData(data) {
  if (data === "") {
    return "Escolha uma data.";
  }
  if (data < hojeEmTexto()) {
    return "A não ser que tenhas uma máquina do tempo, escolha uma data apartir do dia de hoje!";
  }
  return "";
}

function validarAdulto(valor) {
  const numero = Number(valor);

  if (
    valor.trim() === "" ||
    !Number.isInteger(numero) ||
    numero < 1 ||
    numero > 10
  ) {
    return "Os adultos tem de ser um número inteiro de 1 a 10.";
  }
  return "";
}

function validarCrianca(valor) {
  const numero = Number(valor);

  if (
    valor.trim() === "" ||
    !Number.isInteger(numero) ||
    numero < 0 ||
    numero > 10
  ) {
    return "As criancas tem de ser um número inteiro de 0 a 10.";
  }
  return "";
}

function validarTotalAdultoMaisCrianca(valorAdulto, valorCrianca) {
  const adulto = Number(valorAdulto);
  const crianca = Number(valorCrianca)

  if (adulto + crianca > 10) {
    return "Ultrapassou o limite! Adultos mais crianças não pode passar de 10 pessoas.";
  }
  return "";
}

// validacao de que a escolha do lugar nao ir em branco
function validarEncontro(valor) {
  if (valor === "") {
    return "Escolha um ponto de encontro.";
  }
  return "";
}

function validarTermos(marcado) {
  if (!marcado) {
    return "A caixa tem de estar marcada.";
  }
  return "";
}

function validarComentarios(valor) {
if (valor.length > MAXIMO_COMENTARIO) {
    return "A caixa tem de estar marcada.";
  }
  return "";
}

// Mostrar ou apagar erro 1

function mostrarErro(campo, paragrafo, mensagem) { // ele recebe a mensagem se estiver vazio apaga o texto e se tiver erro marca vermelho como errado atraves do aria-invalid

  paragrafo.textContent = mensagem; // text.conte recebe texto simples
  if (mensagem !== "") {
    campo.setAttribute("aria-invalid", "true"); // ele põe um atibutu no elemnto
  } else {
    campo.removeAttribute("aria-invalid"); // 2 ele remove um atributo do elemnto
  }
}

////////////////////////////////////////////////////////////
 
// 3

formulario.addEventListener("submit", function (evento) {//  Submit = quando se carega no inscrever esta a avisar que vai executar a funcao de inscrever e ver se esta tudo bem

  evento.preventDefault(); // le previne que o formulario seja enviado quando toca se estar valido para que assim nao recaregue a pagina 

  let primeiroCampoErrado = null;

  // ele e um validador tmb onde recebe AS RESPOSTAS dadas nos campos e ois guarda
  // depois de guardar manda para o mostrar erro e valida se está invalido ele apaga e o mostarr erro executa aria-invalide que mostra o vermelho dizendo que esta erro
  const mensagemNome = validarNome(campoNome.value);
  mostrarErro(campoNome, erroNome, mensagemNome);
  if (mensagemNome !== "" && primeiroCampoErrado === null) {
    primeiroCampoErrado = campoNome;
  }

  const mensagemEmail = validarEmail(campoEmail.value);
  mostrarErro(campoEmail, erroEmail, mensagemEmail);
  if (mensagemEmail !== "" && primeiroCampoErrado === null) {
    primeiroCampoErrado = campoEmail;
  }

  const mensagemTelefone = validarTelefone(campoTelefone.value);
  mostrarErro(campoTelefone, erroTelefone, mensagemTelefone);
  if (mensagemTelefone !== "" && primeiroCampoErrado === null) {
    primeiroCampoErrado = campoTelefone;
  }

  const mensagemData = validarData(campoData.value);
  mostrarErro(campoData, erroData, mensagemData);
  if (mensagemData !== "" && primeiroCampoErrado === null) {
    primeiroCampoErrado = campoData;
  }

  
  mensagemAdulto = validarAdulto(campoAdulto.value);
  mostrarErro(campoAdulto, erroAdulto, mensagemAdulto);
  if (mensagemAdulto !== "" && primeiroCampoErrado === null) {
    primeiroCampoErrado = campoAdulto;
  }

  let mensagemCrianca = validarCrianca(campoCrianca.value);
  if (mensagemAdulto === "" && mensagemCrianca === "") {
    mensagemCrianca = validarTotalAdultoMaisCrianca(
      campoAdulto.value,
      campoCrianca.value
    );
  }
  mostrarErro(campoCrianca, erroCrianca, mensagemCrianca);
  if (mensagemCrianca !== "" && primeiroCampoErrado === null) {
    primeiroCampoErrado = campoCrianca;
  }

  const mensagemEncontro = validarEncontro(campoEncontro.value);
  mostrarErro(campoEncontro, erroEncontro, mensagemEncontro);
  if (mensagemEncontro !== "" && primeiroCampoErrado === null) {
    primeiroCampoErrado = campoEncontro;
  }

  const mensagemTermos = validarTermos(campoTermos.checked);
  mostrarErro(campoTermos, erroTermos, mensagemTermos);
  if (mensagemTermos !== "" && primeiroCampoErrado === null) {
    primeiroCampoErrado = campoTermos;
  }

  // se for identificadas erros em qualquer um deles o precesso e parado ai a nao guarda mais.
  if (primeiroCampoErrado !== null) {
    primeiroCampoErrado.focus(); // focos põe o cursor no campo
    return;
  }
////////////////////////////////////////////////////////////////////////////////////////////////
 // Desenhar lista de incrição
///////////////////////////////////////////////////////////////////
 
// agrupaçao de dados de uma pessoa que colocou no formulario dentro de um Objeto
  const inscricao = {
    nome: campoNome.value.trim(),
    email: campoEmail.value.trim(),
    telefone: campoTelefone.value,
    data: campoData.value,
    adultos: Number(campoAdulto.value),
    criancas: Number(campoCrianca.value),
    ponto: campoEncontro.value,
    comentarios: campoComentarios.value,
    total: campoTotal.textContent,
  }; 
  

  inscricoes.push(inscricao); // adiciona mais um elemento 
  desenharLista(); 
 mensagemSucesso.textContent = `Obrigado, ${inscricao.nome}! A inscrição foi registada.` 
  formulario.reset(); // limpa o formulario
  atualizarPreco();// chama-mos eles para atualizar 
  atualizarContador();
});
/////////////////////////////////////////////////////////

// As funções do preço e do contador//

function atualizarPreco() {
  // se os adultos ou as crianças estiverem inválidos, mostra "—"
  if (
    validarAdulto(campoAdulto.value) !== "" ||
    validarCrianca(campoCrianca.value) !== ""
  ) {
    campoTotal.textContent = "—";
    return;
  }

  const adultos = Number(campoAdulto.value);
  const criancas = Number(campoCrianca.value);

  let total = adultos * PRECO_ADULTO + criancas * PRECO_CRIANCA;

  // com 5 ou mais pessoas, há 10% de desconto
  if (adultos + criancas >= 5) {
    total = total * 0.9;

  }

  campoTotal.textContent = total;
}

campoAdulto.addEventListener("input", atualizarPreco);
campoCrianca.addEventListener("input", atualizarPreco);


function atualizarContador() {
  const quantos = campoComentarios.value.length;
  campoContador.textContent = `${quantos}/200 caracteres`;
}

campoComentarios.addEventListener("input", atualizarContador);


campoNome.addEventListener("blur", function () {
  mostrarErro(campoNome, erroNome, validarNome(campoNome.value));
});

campoNome.addEventListener("input", function () {
  // só valida de novo se o campo JÁ está com erro
  if (campoNome.getAttribute("aria-invalid") === "true") {
    mostrarErro(campoNome, erroNome, validarNome(campoNome.value));
  }
});

campoEmail.addEventListener("blur", function () {
  mostrarErro(campoEmail, erroEmail, validarEmail(campoEmail.value));
});

campoEmail.addEventListener("input", function () {
  if (campoEmail.getAttribute("aria-invalid") === "true") {
    mostrarErro(campoEmail, erroEmail, validarEmail(campoEmail.value));
  }
});

campoTelefone.addEventListener("blur", function () {
  mostrarErro(campoTelefone, erroTelefone, validarTelefone(campoTelefone.value));
});

campoTelefone.addEventListener("input", function () {
  if (campoTelefone.getAttribute("aria-invalid") === "true") {
    mostrarErro(campoTelefone, erroTelefone, validarTelefone(campoTelefone.value));
  }
});

campoData.addEventListener("blur", function () {
  mostrarErro(campoData, erroData, validarData(campoData.value));
});

campoData.addEventListener("input", function () {
  if (campoData.getAttribute("aria-invalid") === "true") {
    mostrarErro(campoData, erroData, validarData(campoData.value));
  }
});

campoAdulto.addEventListener("blur", function () {
  mostrarErro(campoAdulto, erroAdulto, validarAdulto(campoAdulto.value));
});

campoAdulto.addEventListener("input", function () {
  if (campoAdulto.getAttribute("aria-invalid") === "true") {
    mostrarErro(campoAdulto, erroAdulto, validarAdulto(campoAdulto.value));
  }
});


campoCrianca.addEventListener("blur", function () {
  mostrarErro(campoCrianca, erroCrianca, validarCrianca(campoCrianca.value));
});

campoCrianca.addEventListener("input", function () {
  if (campoCrianca.getAttribute("aria-invalid") === "true") {
    mostrarErro(campoCrianca, erroCrianca, validarCrianca(campoCrianca.value));
  }
});

campoEncontro.addEventListener("blur", function () {
  mostrarErro(campoEncontro, erroEncontro, validarEncontro(campoEncontro.value));
});

campoEncontro.addEventListener("input", function () {
  if (campoEncontro.getAttribute("aria-invalid") === "true") {
    mostrarErro(campoEncontro, erroEncontro, validarEncontro(campoEncontro.value));
  }
});

campoTermos.addEventListener("blur", function () { 
  mostrarErro(campoTermos, erroTermos, validarTermos(campoTermos.checked));
});

campoTermos.addEventListener("input", function () {
  if (campoTermos.getAttribute("aria-invalid") === "true") {
    mostrarErro(campoTermos, erroTermos, validarTermos(campoTermos.checked));
  }
});

campoComentarios.addEventListener("blur", function () {
  mostrarErro(campoComentarios, contador, validarComentarios(campoComentarios.value));
});

campoComentarios.addEventListener("input", function () {
  if (campoComentarios.getAttribute("aria-invalid") === "true") {
    mostrarErro(campoComentarios, contador, validarComentarios(campoComentarios.value));
  }
});



function desenharLista() {
  listaInscricoes.innerHTML = "";   // limpa a lista antes de a desenhar outra vez

  for (let i = 0; i < inscricoes.length; i++) {
    const inscricao = inscricoes[i];

    const item = document.createElement("li");
    const pessoas = inscricao.adultos + inscricao.criancas;
    item.textContent = `${inscricao.nome}, ${pessoas} pessoa(s), ${inscricao.data}, ${inscricao.ponto}, ${inscricao.total} escudos `;

    const botao = document.createElement("button");
    botao.textContent = "Remover";
    botao.addEventListener("click", function () {
      inscricoes.splice(i, 1);   // tira do array
      desenharLista();           // desenha a lista outra vez
    });

    item.appendChild(botao);
    listaInscricoes.appendChild(item);
  }

  // só mostra "Ainda não há inscrições" se a lista estiver vazia
  semInscricoes.hidden = inscricoes.length > 0;
}

