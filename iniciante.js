// criando as variaveis no js usando "const" recebendo o id do codigo no editor, no botão e o texto no terminal...  
const editorVariaveis = document.getElementById("codigoAluno");
const botaoVariaveis = document.getElementById("executarCodigo");
const terminalVariaveis = document.getElementById("saidaTerminal");

// fazendo o mesmo no codigo no editor, no botão e no texto do terminal da segunda atividade
const editorEntrada = document.getElementById("codigoAlunoInput");
const botaoEntrada = document.getElementById("executarCodigoInput");
const terminalEntrada = document.getElementById("saidaTerminalInput");

// fazendo o mesmo no codigo no editor, no botão e no texto do terminal da terceira atividade
const editorOperadores = document.getElementById("codigoAlunoOperadores");
const botaoOperadores = document.getElementById("executarCodigoOperadores");
const terminalOperadores = document.getElementById("saidaTerminalOperadores");

// fazendo o mesmo no codigo no editor, no botão e no texto do terminal da quarta atividade
const editorCondicionais = document.getElementById("codigoAlunoCondicionais");
const botaoCondicionais = document.getElementById("executarCodigoCondicionais");
const terminalCondicionais = document.getElementById("saidaTerminalCondicionais");

// fazendo o mesmo no codigo no editor, no botão e no texto do terminal da quinta atividade
const editorRepeticao = document.getElementById("codigoAlunoRepeticao");
const botaoRepeticao = document.getElementById("executarCodigoRepeticao");
const terminalRepeticao = document.getElementById("saidaTerminalRepeticao");

// let pq o ambiente vai mudar entao a variavel vai tambem pq a variavel ta recebendo o ambiente
// Variável que armazenará o ambiente Python:
let pyodide = null;

// Armazena o terminal que está sendo utilizado na execução atual
let terminalAtivo = null;

// async = permite usar await dentro da função
// Função responsável por carregar o Pyodide:
async function iniciarPyodide() {

    // try = tenta fazer algo
    // catch = deu errado ai mostra algo
    try {

        // Aguarda o carregamento do ambiente Python
        pyodide = await loadPyodide();

        // Criando uma função JavaScript para exibir o prompt
        pyodide.globals.set("mostrarPrompt", (mensagem) => {

            // Exibe a mensagem do input() no terminal
            terminalAtivo.textContent += String(mensagem);

            // Abre o prompt solicitando uma entrada do usuário
            const resposta = prompt(mensagem);

            // Exibe a resposta informada pelo usuário no terminal
            terminalAtivo.textContent += (resposta ?? "") + "\n";

            // Retorna a resposta para o Python
            return resposta;

        });

        // Personalizando a função input() do Python
        pyodide.runPython(`
            import builtins

            def entrada_personalizada(mensagem=""):

                # Envia a mensagem do input() para o JavaScript
                resposta = mostrarPrompt(mensagem)

                # Verifica se a resposta é None
                if resposta is None:

                    # Retorna uma string vazia
                    return ""

                else:

                    # Retorna a resposta informada pelo usuário
                    return resposta

            # Substitui o input() original pelo personalizado
            builtins.input = entrada_personalizada
        `);

    } 
    catch (erro) {

        // Exibe o erro no console do navegador
        console.error("Erro ao carregar o Pyodide:", erro);

    }

}

// Configurando a saída do Python no terminal HTML
function configurarTerminal(terminal) {

    // Limpando o conteúdo anterior do terminal
    terminal.textContent = "";

    // pyodide.setStdout() = configura oq vai sair no terminal
    // Capturando as mensagens enviadas pelo print()
    pyodide.setStdout({
        // vai receber oq for informado no editor
        batched: (mensagem) => {
            // trocar oq ta no terminal pelo oq foi informado no editor
            terminal.textContent += mensagem + "\n";
        }
    });

    // Se a tiver mais de uma linha de codigo...
    pyodide.setStderr({
        batched: (mensagem) => {
            // junta as mensagem e da quebra de linha
            // ex: print("A")
            // print("B")
            // vai junta os dois no texto do terminal e vai quebra a linha pra nao fica os dois na mesma linha feio e errado
            terminal.textContent += mensagem + "\n";
        }
    });
}

// Função responsável por executar o código Python escrito pelo usuário
async function executarCodigo(editor, terminal) {

    // Verifica se o ambiente Python já foi carregado
    if (!pyodide) {

        terminal.textContent = "O ambiente Python ainda está carregando.";

        return;
    }

    // tenta fazer essas paradas, se nao der executa o catch
    try {

        // Define qual terminal está sendo utilizado
        terminalAtivo = terminal;

        // Configura o terminal para receber as saídas do Python
        configurarTerminal(terminal);

        // Executa o código escrito no editor
        await pyodide.runPythonAsync(editor.value);

    } 
    catch (erro) {

        // Exibe a mensagem do erro no terminal
        terminal.textContent += erro.message;

    }

}

// Fazendo com q os botoes de run code de cada exercicio execute o terminal ao serem clicados

// Conectando o botão de variáveis ao seu editor e terminal
botaoVariaveis.addEventListener("click", function() {

    // Executa o código do editor de variáveis
    executarCodigo(editorVariaveis, terminalVariaveis);

});


// Conectando o botão de entrada de dados ao seu editor e terminal
botaoEntrada.addEventListener("click", function() {

    // Executa o código do editor de entrada de dados
    executarCodigo(editorEntrada, terminalEntrada);

});


// Conectando o botão de operadores ao seu editor e terminal
botaoOperadores.addEventListener("click", function() {

    // Executa o código do editor de operadores
    executarCodigo(editorOperadores, terminalOperadores);

});


// Conectando o botão de condicionais ao seu editor e terminal
botaoCondicionais.addEventListener("click", function() {

    // Executa o código do editor de condicionais
    executarCodigo(editorCondicionais, terminalCondicionais);

});


// Conectando o botão de repetição ao seu editor e terminal
botaoRepeticao.addEventListener("click", function() {

    // Executa o código do editor de repetição
    executarCodigo(editorRepeticao, terminalRepeticao);

});

// Iniciando o ambiente Python
iniciarPyodide();