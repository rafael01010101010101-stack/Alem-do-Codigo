// criando as variaveis no js usando "const" recebendo o id do codigo no editor, no botão e o texto no terminal...  

// Atividade 1: vetores (produtos)
const editorVetores = document.getElementById("codigoAlunoVetores");
const botaoVetores = document.getElementById("executarCodigoVetores");
const terminalVetores = document.getElementById("saidaTerminalVetores");

// Atividade 2: vetor com tamanho definido e input()
const editorTamanhoVetor = document.getElementById("codigoAlunoTamanhoVetor");
const botaoTamanhoVetor = document.getElementById("executarCodigoTamanhoVetor");
const terminalTamanhoVetor = document.getElementById("saidaTerminalTamanhoVetor");

// Atividade 3: operações matemáticas com vetores
const editorOperacoesVetor = document.getElementById("codigoAlunoOperacoesVetor");
const botaoOperacoesVetor = document.getElementById("executarCodigoOperacoesVetor");
const terminalOperacoesVetor = document.getElementById("saidaTerminalOperacoesVetor");

// Atividade 4: matriz básica (criar, acessar e alterar)
const editorMatrizBasica = document.getElementById("codigoAlunoMatrizBasica");
const botaoMatrizBasica = document.getElementById("executarCodigoMatrizBasica");
const terminalMatrizBasica = document.getElementById("saidaTerminalMatrizBasica");

// Atividade 5: percorrer e preencher matriz com dois for
const editorMatrizTamanhoDefinido = document.getElementById("codigoMatrizTamanhoDefinido");
const botaoMatrizTamanhoDefinido = document.getElementById("executarMatrizTamanhoDefinido");
const terminalMatrizTamanhoDefinido = document.getElementById("saidaTerminalMatrizTamanhoDefinido");

// Atividade 6: operações matemáticas com matrizes
const editorOperacoesMatriz = document.getElementById("codigoAlunoOperacoesMatriz");
const botaoOperacoesMatriz = document.getElementById("executarCodigoOperacoesMatriz");
const terminalOperacoesMatriz = document.getElementById("saidaTerminalOperacoesMatriz");

// Atividade 7: funções
const editorFuncoes = document.getElementById("codigoAlunoFuncoesExercicio1");
const botaoFuncoes = document.getElementById("executarFuncoesExercicio1");
const terminalFuncoes = document.getElementById("saidaTerminalFuncoesExercicio1");

// Atividade 8: dicionários
const editorDicionarios = document.getElementById("codigoAlunoDicionarios");
const botaoDicionarios = document.getElementById("executarCodigoDicionarios");
const terminalDicionarios = document.getElementById("saidaTerminalDicionarios");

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

// Conectando o botão de vetores ao seu editor e terminal
botaoVetores.addEventListener("click", function() {
    executarCodigo(editorVetores, terminalVetores);
});

// Conectando o botão de vetor com tamanho definido ao seu editor e terminal
botaoTamanhoVetor.addEventListener("click", function() {
    executarCodigo(editorTamanhoVetor, terminalTamanhoVetor);
});

// Conectando o botão de operações com vetores ao seu editor e terminal
botaoOperacoesVetor.addEventListener("click", function() {
    executarCodigo(editorOperacoesVetor, terminalOperacoesVetor);
});

// Conectando o botão de matriz básica ao seu editor e terminal
botaoMatrizBasica.addEventListener("click", function() {
    executarCodigo(editorMatrizBasica, terminalMatrizBasica);
});

// Conectando o botão de matriz com dois for ao seu editor e terminal
botaoMatrizTamanhoDefinido.addEventListener("click", function() {
    executarCodigo(editorMatrizTamanhoDefinido, terminalMatrizTamanhoDefinido);
});

// Conectando o botão de operações com matrizes ao seu editor e terminal
botaoOperacoesMatriz.addEventListener("click", function() {
    executarCodigo(editorOperacoesMatriz, terminalOperacoesMatriz);
});

// Conectando o botão de funções ao seu editor e terminal
botaoFuncoes.addEventListener("click", function() {
    executarCodigo(editorFuncoes, terminalFuncoes);
});

// Conectando o botão de dicionários ao seu editor e terminal
botaoDicionarios.addEventListener("click", function() {
    executarCodigo(editorDicionarios, terminalDicionarios);
});

// Iniciando o ambiente Python
iniciarPyodide();