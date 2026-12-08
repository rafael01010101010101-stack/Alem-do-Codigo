// Funcionalidade para copiar o exemplo de código Python

// criando as variaveis recebendo o id do cod e do botão de copiar o codigo
let codigoPython = document.getElementById("codigoPython");
let copiarCodigo = document.getElementById("copiarCodigo");

copiarCodigo.addEventListener("click", function(){
    
    // navigator.clipboard = api de navegador pra acessar a area de transferencia
    // writeText() = É um método utilizado para escrever um texto na área de transferência

    // Copia o conteúdo do código para a área de transferência
    navigator.clipboard.writeText(codigoPython.textContent)

    // Quando o codigo é copiado...
    .then(function() {

        // aparece o texto:
        copiarCodigo.textContent = "Copiado!";

         // Espera 2 segundos para volta o texto...
        setTimeout(function() {

            // volta o texto
            copiarCodigo.textContent = "Copiar código";

            // depois de 2 segundos
        }, 2000);
    });
})