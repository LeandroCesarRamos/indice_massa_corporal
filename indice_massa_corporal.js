/* O IMC - Indice de Massa Corporal é um critério da Organização Mundial e Saúde para dar uma indicação sobre a condição de peso de uma pessoa adulta.
Para calcular o IMC, utiliza-se a seguinte fórmula:

IMC = peso / (altura * altura)

Onde:
- peso é em quilogramas
- altura é em metros

A interpretação do IMC é a seguinte:
- Abaixo de 18,5: Abaixo do peso
- Entre 18,5 e 25: Peso normal
- Entre 25 e 30: Sobrepeso
- Entre 30 e 40: Obesidade
- Acima de 40: Obesidade grave

É importante lembrar que o IMC é uma medida geral e pode não ser precisa para todos os indivíduos, especialmente atletas ou pessoas com alta massa muscular.

Sabendo disso, elabore um algoritmo que dado o peso e a altura de um adulto mostre sua condição com a tabela especificada acima.
*/

const peso = 80; // Peso em Kg
const altura = 1.81; // Altura em metros

const imc = peso / (altura * altura);
console.log("Seu IMC é:" + imc); // Imprime o IMC da pessoa

if (imc < 18.5) {
  // Se imc for meno que 18.5
  console.log("Abaixo do peso"); // Imprime 'Abaixo do peso'
} else if (imc >= 18.5 && imc < 25) {
  // Se imc for maior ou igual à 18.5 e menor que 25
  console.log("Peso normal"); // Imprime 'Peso normal'
} else if (imc >= 25 && imc < 30) {
  // Se imc for maior ou igual à 25 e menor que 30
  console.log("Sobrepeso"); // Imprime 'Sobrepeso'
} else if (imc >= 30 && imc < 40) {
  // Se imc for maior ou igual à 30 e menor que 40
  console.log("Obesidade"); // Imprime 'Obesidade'
} else {
  // se imc for maior ou igual à 40
  console.log("Obesidade grave"); // Imprime 'Obesidade grave'
}