function iniciarCadastro() {
    let nome = "";
    let idade = "";
    let textoErro = "";

    // VALIDAÇÃO 01. NOME
    do {
        nome = prompt("Etapa 01: Digite o seu nome (mínimo de 3 letras):");

        // Verificações:
        // 1. !nome = Se cancelou a operação (null) ou string vazia.
        // 2. lenght < 3 = Verifica se tem menos de 3 letras
        if (!nome || nome.length < 3) {
            textoErro = "Erro! O nome precisa ter ao menos 03 letras.";
            alert(textoErro);
        }
    // Repete enquanto o nome for inválido.
    } while (!nome || nome.length < 3);

    // VALIDAÇÃO 02. IDADE 
    do {
        idade = Number(prompt("Etapa 02: agora digite a sua idade (apenas maiores de 18 anos):"));

        // Verificações:
        // 1. !idade = Se cancelou a operação (null) ou string vazia.
        // 2. idade < 18 = Verifica se tem menos de 18 anos
        if (!idade || idade < 18) {
            textoErro = "Erro! A pessoa precisa ter 18 anos ou mais.";
            alert(textoErro);
        }
    // Repete enquanto a idade for inválido.
    } while (!idade || idade < 18);

    // CHEGOU NO SUCESSO
    const divResultado = document.getElementById("resultado");

    divResultado.style.display = "block";
    divResultado.innerHTML = `
        <h3 class="sucesso">Cadastro realizado!</h3>
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Idade:</strong> ${idade} anos.</p>
    `
}