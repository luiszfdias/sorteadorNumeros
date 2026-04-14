//ESCOPO GLOBAL

//Informações do formulário inputs
const form = document.querySelector("form");
const selectionContent = document.querySelector(".selection-content");
const inputsText = document.querySelectorAll("input[type='text']");

const repeatInput = document.querySelector(".btn-radio");
const btnChecked = document.querySelector("#btn-wrapper");
const btnRepeat = document.querySelector("#btn-repeat");

//Lista de números criados
const resultContent = document.querySelector(".result-content");

//MAIN
inputsText.forEach((input) => {
  input.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, "");
  });
});

const userNumbers = []; //Cria array de números já selecionados
//Cria um loop para sortear a quantidade de números exigida

function awaitTime(ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(ms);
    }, 1500);
  });
}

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
      randomNumber = Math.floor(
        Math.random() * (maxValue - minValue + 1) + minValue,
      );
      userNumbers.push(randomNumber);
    }
  }
  return;
}

async function createDrawn() {
  try {
    // Tudo que pode dar erro fica aqui dentro
    raffling();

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
    alert("Ocorreu um erro inesperado. Tente novamente.");
  }
}

//Envio da informações escritas(números quantidades)
form.onsubmit = (e) => {
  e.preventDefault(); //Prevenção de reset

  if (
    isNaN(form.quantityInput.value) ||
    isNaN(form.minInput.value) ||
    isNaN(form.maxInput.value)
  ) {
    alert("Por favor, insira apenas números nos campos.");
    return;
  }

  //Altera texto do botão
  const draw = document.querySelector(".btn-draw");
  draw.textContent = "Sortear novamente";
  draw.classList.add("btn-drawn");

  selectionContent.classList.add("ocult"); //Mostra números sorteados
  resultContent.classList.remove("ocult");

  createDrawn();
};
