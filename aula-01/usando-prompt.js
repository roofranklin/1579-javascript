// Passo 1: Entrada de dados
let nome = prompt("Digite o seu nome:");
let entrada1 = prompt("Digite a primeira nota:");
let entrada2 = prompt("Digite a segunda nota:");

// Passo 2: Conversão de string para number
let n1 = Number(entrada1);
let n2 = Number(entrada2);

// Passo 3: Cálculo
let mediaFinal = (n1 + n2) / 2;

// Passo 4: Saída visual
alert("Olá " + nome + "! A média do aluno é: " + mediaFinal);