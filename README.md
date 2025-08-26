# 🏋️‍♂️ Indice de Massa Corporal (IMC)

Este projeto em **JavaScript** calcula o Índice de Massa Corporal (IMC) de uma pessoa adulta, utilizando a fórmula recomendada pela Organização Mundial da Saúde.

---

## ✨ Funcionalidades

- ⚖️ Recebe peso (kg) e altura (m) como entrada
- 🧮 Calcula o IMC automaticamente
- 📊 Classifica o resultado conforme a tabela oficial:
	- Abaixo de 18,5: Abaixo do peso
	- Entre 18,5 e 25: Peso normal
	- Entre 25 e 30: Sobrepeso
	- Entre 30 e 40: Obesidade
	- Acima de 40: Obesidade grave

---

## 🚀 Como usar

1️⃣ Clone o repositório ou copie o arquivo `indice_massa_corporal.js` para seu projeto
2️⃣ Execute o código em um ambiente Node.js ou insira em uma página web
3️⃣ Informe o peso e a altura nos campos indicados no código
4️⃣ Veja o IMC e a classificação exibidos no console

---

## 💡 Exemplo de uso

```javascript
const peso = 80; // Peso em Kg
const altura = 1.81; // Altura em metros

const imc = peso / (altura * altura);
console.log("Seu IMC é:" + imc);

if (imc < 18.5) {
	console.log("Abaixo do peso");
} else if (imc >= 18.5 && imc < 25) {
	console.log("Peso normal");
} else if (imc >= 25 && imc < 30) {
	console.log("Sobrepeso");
} else if (imc >= 30 && imc < 40) {
	console.log("Obesidade");
} else {
	console.log("Obesidade grave");
}
```

---

## 👤 Autor

Desenvolvido por **Leandro Cesar Ramos**
