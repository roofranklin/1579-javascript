// Passo 1. Criando as variáveis necessárias
const nome = prompt("Qual o nome do aluno:");
const primeiraNota = Number(prompt("Nota da prova 1:"));
const segundaNota = Number(prompt("Nota da prova 2:"));

// Passo 2. Declarar os pesos das notas em variáveis
const pesoPrimeiraNota = 4;
const pesoSegundaNota = 6;

// Passo 3. Cálculo ponderado
const mediaPonderada = (primeiraNota * pesoPrimeiraNota + segundaNota * pesoSegundaNota) / (pesoPrimeiraNota + pesoSegundaNota);

alert("Olá " + nome + " sua média final é " + mediaPonderada);
