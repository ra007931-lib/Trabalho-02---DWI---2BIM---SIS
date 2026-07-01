function enviarFormulario(event) {
  event.preventDefault();

  var nome = document.getElementById("nome").value;
  var mensagem = document.getElementById("mensagem");

  mensagem.textContent = "Obrigado, " + nome + "! Sua mensagem foi enviada com sucesso.";

  document.getElementById("form-contato").reset();
}

var form = document.getElementById("form-contato");
form.addEventListener("submit", enviarFormulario);
