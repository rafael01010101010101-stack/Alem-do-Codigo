// criando as variaveis no js usando "const" recebendo o id do codigo no editor, no botão e o texto no terminal...  

// Atividade 1: classes e objetos (POO)
const editorPOO = document.getElementById("codigoAlunoPOO");
const botaoPOO = document.getElementById("executarCodigoPOO");
const terminalPOO = document.getElementById("saidaTerminalPOO");

// Atividade 2: construtor __init__()
const editorConstrutor = document.getElementById("codigoAlunoConstrutor");
const botaoConstrutor = document.getElementById("executarCodigoConstrutor");
const terminalConstrutor = document.getElementById("saidaTerminalConstrutor");

// Atividade 3: herança
const editorHeranca = document.getElementById("codigoAlunoHeranca");
const botaoHeranca = document.getElementById("executarCodigoHeranca");
const terminalHeranca = document.getElementById("saidaTerminalHeranca");

// Atividade 4: polimorfismo
const editorPolimorfismo = document.getElementById("codigoAlunoPolimorfismo");
const botaoPolimorfismo = document.getElementById("executarCodigoPolimorfismo");
const terminalPolimorfismo = document.getElementById("saidaTerminalPolimorfismo");

// Atividade 5: sobrescrita de métodos
const editorSobrescrita = document.getElementById("codigoAlunoSobrescrita");
const botaoSobrescrita = document.getElementById("executarCodigoSobrescrita");
const terminalSobrescrita = document.getElementById("saidaTerminalSobrescrita");

// Atividade 6: listas
const editorLista = document.getElementById("codigoLista");
const botaoLista = document.getElementById("executarCodigoLista");
const terminalLista = document.getElementById("saidaTerminalLista");

// Atividade 7: listas duplamente ligadas
const editorListaDupla = document.getElementById("codigoListaDupla");
const botaoListaDupla = document.getElementById("executarCodigoListaDupla");
const terminalListaDupla = document.getElementById("saidaTerminalListaDupla");

// Atividade 8: filas
const editorFila = document.getElementById("codigoFila");
const botaoFila = document.getElementById("executarCodigoFila");
const terminalFila = document.getElementById("saidaTerminalFila");

// Atividade 9: pilhas
const editorPilha = document.getElementById("codigoAlunoPilha");
const botaoPilha = document.getElementById("executarCodigoPilha");
const terminalPilha = document.getElementById("saidaTerminalPilha");

// Atividade 10: tabelas hash (dicionários)
const editorTabelaHash = document.getElementById("codigoAlunoTabelaHash");
const botaoTabelaHash = document.getElementById("executarCodigoTabelaHash");
const terminalTabelaHash = document.getElementById("saidaTerminalTabelaHash");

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
    // (isso também remove o texto "Aguardando execução do código...")
    terminal.textContent = "";

    // pyodide.setStdout() = configura oq vai sair no terminal
    // Capturando as mensagens enviadas pelo print()
    pyodide.setStdout({
        batched: (mensagem) => {
            // adiciona a mensagem no terminal e quebra a linha
            terminal.textContent += mensagem + "\n";
        }
    });

    // Capturando as mensagens de erro do Python
    pyodide.setStderr({
        batched: (mensagem) => {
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

// Fazendo com q os botoes de executar de cada exercicio rodem o codigo ao serem clicados

// Conectando o botão de classes e objetos ao seu editor e terminal
botaoPOO.addEventListener("click", function() {
    executarCodigo(editorPOO, terminalPOO);
});

// Conectando o botão do construtor ao seu editor e terminal
botaoConstrutor.addEventListener("click", function() {
    executarCodigo(editorConstrutor, terminalConstrutor);
});

// Conectando o botão de herança ao seu editor e terminal
botaoHeranca.addEventListener("click", function() {
    executarCodigo(editorHeranca, terminalHeranca);
});

// Conectando o botão de polimorfismo ao seu editor e terminal
botaoPolimorfismo.addEventListener("click", function() {
    executarCodigo(editorPolimorfismo, terminalPolimorfismo);
});

// Conectando o botão de sobrescrita ao seu editor e terminal
botaoSobrescrita.addEventListener("click", function() {
    executarCodigo(editorSobrescrita, terminalSobrescrita);
});

// Conectando o botão de listas ao seu editor e terminal
botaoLista.addEventListener("click", function() {
    executarCodigo(editorLista, terminalLista);
});

// Conectando o botão de listas duplamente ligadas ao seu editor e terminal
botaoListaDupla.addEventListener("click", function() {
    executarCodigo(editorListaDupla, terminalListaDupla);
});

// Conectando o botão de filas ao seu editor e terminal
botaoFila.addEventListener("click", function() {
    executarCodigo(editorFila, terminalFila);
});

// Conectando o botão de pilhas ao seu editor e terminal
botaoPilha.addEventListener("click", function() {
    executarCodigo(editorPilha, terminalPilha);
});

// Conectando o botão de tabelas hash ao seu editor e terminal
botaoTabelaHash.addEventListener("click", function() {
    executarCodigo(editorTabelaHash, terminalTabelaHash);
});

// Iniciando o ambiente Python
iniciarPyodide();