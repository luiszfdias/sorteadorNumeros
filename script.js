//ESCOPO GLOBAL
"use strict";
//Informações do formulário inputs
const form = document.querySelector("form");
const selectionContent = document.querySelector(".selection-content");
const inputsText = document.querySelectorAll("input[type='text']");

const repeatInput = document.querySelector(".btn-radio");
const btnChecked = document.querySelector("#btn-wrapper");
const btnRepeat = document.querySelector("#btn-repeat");

//Lista de números criados
const resultContent = document.querySelector(".result-content");

//Cria texto para o título do resultado
const h2Result = document.createElement("h2");
const h3Result = document.createElement("h3");

const userNumbers = []; //Cria array de números já selecionados

let totalResults = 0; //Contador para o total de números sorteados

//MAIN
//Função para mostrar o toggle de repetição
btnRepeat.addEventListener("change", (e) => {
  if (e.target.checked) {
    btnChecked.classList.add("toggle-checked");
  } else {
    btnChecked.classList.remove("toggle-checked");
  }
});

//Permite apenas números nos inputs
inputsText.forEach((input) => {
  input.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, "");
  });
});

//Envio da informações escritas(números quantidades)
draw.addEventListener("click", (e) => {
  e.preventDefault(); //Prevenção de reset

  if (errors()) {
    return; // Se houver erros, interrompe a execução
  }
  //Altera texto do botão
  const draw = document.querySelector(".btn-draw");
  draw.textContent = "Sortear novamente";
  draw.classList.add("btn-drawn");

  selectionContent.classList.add("ocult"); //Mostra números sorteados
  resultContent.classList.remove("ocult");

  userNumbers.length = 0; //Limpa os números sorteados
  resultContent.innerHTML = ""; //Limpa os números exibidos
  totalResults++; //Incrementa o contador de sorteios

  resultContent.appendChild(h2Result);
  h2Result.classList.add("h2");
  h2Result.textContent = "Resultado do sorteio";
  resultContent.appendChild(h3Result);
  h3Result.classList.add("h3");

  h3Result.textContent = `${totalResults}º Resultado`;

  createDrawn();
});

//Função para criar um delay entre a exibição dos números sorteados
function awaitTime(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

//Função para criar os números aleatórios e conferir se já foram exibidos
function raffling() {
  const minValue = parseInt(form.minInput.value);
  const maxValue = parseInt(form.maxInput.value);
  const quantityValue = parseInt(form.quantityInput.value);

  for (let i = 1; i <= quantityValue; i++) {
    //Cria os números aleátórios
    let randomNumber;

    if (btnRepeat.checked) {
      do {
        randomNumber = Math.floor(
          Math.random() * (maxValue - minValue + 1) + minValue,
        );
      } while (userNumbers.includes(randomNumber)); //Confere se ja foi exibido o número

      userNumbers.push(randomNumber); //Adiciona o número há lista
    } else {
      //Permite números repetidos
      randomNumber = Math.floor(
        Math.random() * (maxValue - minValue + 1) + minValue,
      );
      userNumbers.push(randomNumber);
    }
  }
}

//Função para criar os números sorteados e exibi-los um por um, com um delay entre cada exibição
async function createDrawn() {
  try {
    //Gerar os números aleatórios
    raffling();

    //Itera sobre o array 'userNumbers' e exibe os números sorteados um por um, com um delay de 1.5 segundos entre cada exibição
    for (let i = 0; i < userNumbers.length; i++) {
      const numSelect = document.createElement("span");
      numSelect.classList.add("result-wrapper");
      numSelect.textContent = userNumbers[i];

      resultContent.append(numSelect);
      await awaitTime(1500);
    }
  } catch (error) {
    // O que fazer se der erro
    console.error("Erro ao gerar sorteio:", error.message);
    alert("Tente novamente com caracteres válidos.");
  }
}

//Função para validar os erros de preenchimento dos campos
function errors() {
  const min = parseInt(form.minInput.value);
  const max = parseInt(form.maxInput.value);
  const quantity = parseInt(form.quantityInput.value);
  const totalNum = max - min + 1;
  //Validação para garantir que o valor mínimo seja menor que o valor máximo
  if (min >= max) {
    alert("O valor mínimo deve ser menor que o valor máximo.");
    return true; // Retorna true para indicar que há um erro
  }
  // Se o modo "não repetir" está ativo, checa se há números suficientes no intervalo
  if (btnRepeat.checked && quantity > totalNum) {
    alert(
      "Quantidade solicitada é maior que o intervalo disponível para números únicos.",
    );
    return true;
  }
  //Validação para garantir que o valor mínimo seja menor que o valor máximo
  if (form.minInput.value > form.maxInput.value) {
    alert("O valor mínimo deve ser menor que o valor máximo.");
    return true;
  }
  //Validação para garantir que os campos não estejam vazios
  if (
    !form.minInput.value ||
    !form.maxInput.value ||
    !form.quantityInput.value
  ) {
    alert("Por favor, preencha todos os campos.");
    return true;
  }
}

function updateTotals() {}
