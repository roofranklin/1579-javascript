function adivinhar() {
    // passo 1. Gerar o número secreto
    const numeroSecreto = Math.floor(Math.random() * 20) + 1;

    let tentativa = 0;
    let chute = 0;

    // passo 2. loop while (enquanto eu não adivinhar repete)
    while (chute !== numeroSecreto) {

        // pegando o chute do usuário
        let entrada = prompt("Adivinha o número (1 a 20) ou digite 'sair':");

        if (entrada === null || entrada.toLowerCase() === 'sair') {
            alert('Jogo cancelado! O número era: ' + numeroSecreto);
        }

        chute = Number(entrada);
        tentativa++; // Incrementa meu contador de tentativas

        if (chute == numeroSecreto) {
            alert(`Parabéns! Você acertou o número ${numeroSecreto} em ${tentativa} tentativas.`);
        }
        else if (chute > numeroSecreto) {
            alert("MENOS! O número secreto é menor.");
        }
        else if (chute < numeroSecreto) {
            alert("MAIS! O número secreto é maior.");
        }
    }
}