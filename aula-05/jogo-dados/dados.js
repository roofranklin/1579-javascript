function rolarDados() {
    const quant = Number(document.getElementById("quant").value);
    const lados = Number(document.getElementById("lados").value);
    const divResultado = document.getElementById("resultado");

    //limpar resultado anterior
    divResultado.innerHTML = "";
    let somaTotal = 0 // Acumulador

    // LAÇO FOR CLASSICO
    // sabemos a quantidade exata de loops, nesse caso o clássico atende
    for (let i = 1; i <= quant; i++) {
        // lógica matemática do dado
        let sorteio = Math.floor(Math.random() * lados) + 1;
        // Acumulo de pontos
        somaTotal += sorteio // somaTotal = somaTotal + sorteio
        // Mostrar o dado jogado
        divResultado.innerHTML += `<span class="dado">${sorteio}</span>`
    }
    // Mostra o total no fim
    divResultado.innerHTML += `<h3>Total: ${somaTotal}</h3>`;
}