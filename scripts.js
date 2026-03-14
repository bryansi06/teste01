/*


    Variável - pedacinho de memória 
    que eu posso guardar o que eu quiser

    // Função - Pedacinho de código QUE só EXECUTA quando é chamado
    // Algoritmo - Receita do Bolo
    // Lógica de programação - Fazer o bolo
    
    [x] Saber quem é o botão
    [x] Saber quando o botão foi clicado
    [x] Saber quem é o textarea
    [x] Pegar o que tem dentro dele
    [x] Enviar para a IA
    [x] Pegar a resposta da IA e colocar na tela
    [/] Estilizar a resposta

     // Ir no HTML e pegar o botão
     // HTML = document (documento)
     // Selecionar (querySelector)
     // Quem ? Botão
     // Apelido para o botão - classes(class) = .
     fetch - ferramenta do JS para se comunicar com o servidor

    */
// Descobri o que é o botao
let botao = document.querySelector(".botao-gerar")
let endereco = "https://api.groq.com/openai/v1/chat/completions"

// Criei a funcao que será chamada quando clicar no botao
// async / await(espere)
async function gerarCodigo() {
    // value = valor
    let textoUsuario = document.querySelector(".caixa-texto").value
    let blocoCodigo = document.querySelector(".bloco-codigo")
    let resultadoCodigo = document.querySelector(".resultado-codigo")

    // endereço / configurações
    let resposta = await fetch(endereco, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer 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"
        },
        body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content: "Você é um gerador de código HTML e CSS. Responda somente com código puro. NUNCA use crases, markdown ou explicações. Formato: primeiro <style> com o CSS, depois o HTML. Siga EXATAMENTE o que o usuário pedir. Se pedir algo quicando, use translateY no @keyframes. Se pedir algo girando, use rotate."
                },
                {
                    role: "user",
                    content: textoUsuario
                }
            ]
        })
    }
    )

    let dados = await resposta.json()
    let resultado = dados.choices[0].message.content

    blocoCodigo.textContent = resultado
    resultadoCodigo.srcdoc = resultado




}

// ficar de olho no botao, quando clicado chamar o gerar código
botao.addEventListener("click", gerarCodigo)

// Botao clicado -> Faça X,Y, etc



// vizinho curioso (addEventListener)
// adicionar ouvinte de eventos
// Evento = clique, digitei...



