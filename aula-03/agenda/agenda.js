// passo 1 criar a lista vazia
const agenda = [];

function salvarContato() {
    // passo 2 pegar os elementos do HTML
    let nome = document.getElementById("inputNome").value;
    let email = document.getElementById("inputEmail").value;

    if (nome === "" || email === "" ) {
        alert("Por favor preencha todos os campos!");
        return
    }

    // passo 3. criar o objeto (criando o molde)
    let contato = {
        nome: nome,
        email: email,
        id: Date.now() // Gera um ID único (opcional, mas é boa prática)
    }

    // passo 4 adicionar o objeto ao array
    agenda.push(contato);
    console.log("Agenda atualizada:", agenda);

    // passo 5 limpar inputs e atualizar a tela
    document.getElementById("inputNome").value = "";
    document.getElementById("inputEmail").value = "";
    renderizarAgenda();
} 

function renderizarAgenda() {
    let lista = document.getElementById("lista-contatos");
    lista.innerHTML = ""; // Limpa o HTML para não duplicar resultados
    
    // Loop para percorrer o array de objetos
    for (let i = 0; i < agenda.length; i++) {
        let novoContato = agenda[i]; // novoContato é o objeto da vez

        lista.innerHTML += `
            <li>
                <strong>${novoContato.nome}</strong>
                <strong>${novoContato.email}</strong>
            </li>
        `;
    }
}