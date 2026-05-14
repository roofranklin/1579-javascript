function gerarBoletim () {
    // Passo 1. Criar o array vazio de notas
    let notas = [];

    // Passo 2. Injetar no array as notas do HTML
    let nomeAluno = document.getElementById("nome").value;
    let nota1 = document.getElementById("nota1").value;
    let nota2 = document.getElementById("nota2").value;
    let nota3 = document.getElementById("nota3").value;

    notas.push(Number(nota1));
    notas.push(Number(nota2));
    notas.push(Number(nota3));

    // Debug: conferindo as notas chegarem
    console.log("Notas registradas:", notas);

    // Passo 3. Processamento do cálculo de média com pesos
    const peso1 = 2;
    const peso2 = 3;
    const peso3 = 5;

    // Acessando os valores pelo índice do array
    let somaPonderada = (notas[0] * peso1) + (notas[1] * peso2) + (notas[2] * peso3);
    let mediaFinal = somaPonderada / 10;

    // Plus: exibindo conteúdo personalizado
    let corNota = 'black';
    let status = 'Analisado';
    let frequencia = document.getElementById("frequencia").value;

    if (mediaFinal >= 6 && frequencia >= 75) {
        corNota = 'green';
        status = 'Aprovado';
    }
    else if (mediaFinal >= 4 && frequencia >= 75) {
        corNota = 'orange';
        status = 'Recuperação';
    }
     else {
        corNota = 'red';
        status = 'Reprovado';
     }

    // Passo 4. Saída dos dados
    let areaBoletim = document.getElementById("boletim-area");

    areaBoletim.innerHTML = `
        <h3>Boletim de: ${nomeAluno}</h3>
        <ul class="lista-notas">
            <li>
                <span>Prova 01 (Peso 2):</span>
                <strong>${notas[0].toFixed(1)}</strong>
            </li>
            <li>
                <span>Prova 02 (Peso 3):</span>
                <strong>${notas[1].toFixed(1)}</strong>
            </li>
            <li>
                <span>Prova 03 (Peso 5):</span>
                <strong>${notas[2].toFixed(1)}</strong>
            </li>
        </ul>

        <div class="resultado-final">
            <p>Média final:</p>
            <h2 style="color: ${corNota}">
                ${mediaFinal.toFixed(1)}
            </h2>
            <small>Status: ${status}</small>
        </div>
    `
}