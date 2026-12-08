// Criando variaveis aonde ira receber os botoes dos cards e o conteudo principal

// querySelectorAll = selecionar todos os elementos
const botoes = document.querySelectorAll(".Card a");

// query selector = selecionar o elemento
const main = document.querySelector("main");

// variavel que vai guardar para qual pagina o botao clicado leva
let destino = "";

// para cada botao dos cards...
botoes.forEach(botao => {
    // quando o botao for clicado o event vai...
    botao.addEventListener("click", event => {
        event.preventDefault(); // impede o carregamento da pagina
        destino = botao.href; // guarda o endereço da pagina do botao clicado
        main.classList.add("oculta-main"); // adicionando a classe oculta-main ao HTML
    });
});

// quando a animação terminar...
main.addEventListener("animationend", event => {
    if(event.animationName == "top")
    {
        // muda a pagina:
        window.location.href = destino;
    }
});