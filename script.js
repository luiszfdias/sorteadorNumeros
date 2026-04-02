//ESCOPO GLOBAL
//Informações do formulário inputs
const form = document.querySelector("form");
const selectionContent = document.querySelector(".selection-content");
const minInput = document.getElementById("min");
const maxInput = document.getElementById("max");
const quantityInput = document.getElementById("quantity");
const inputsText = document.querySelectorAll("input[type='text']");

const repeatInput = document.querySelector(".btn-radio");
const btnChecked = document.querySelector("#btn-wrapper");
const btnRepeat = document.querySelector("#btn-repeat");

//Lista de números criados
const resultContent = document.querySelector(".result-content");

//Cria uma "Promessa" que recebe a função de timer
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
//MAIN
inputsText.oninput = () => {
  let value = inputsText.value.replace(/\D/g, "");
  value = Number(value);
};

btnRepeat.addEventListener("change", (e) => {
  if (e.target.checked) {
    btnChecked.classList.add("toggle-checked");
  } else {
    btnChecked.classList.remove("toggle-checked");
  }
});
console.log(document.querySelector(".result-content"));

//Envio da informações escritas(números quantidades)
form.addEventListener("submit", async (e) => {
  e.preventDefault(); //Prevenção de reset

  //Altera texto do botão
  const draw = document.querySelector(".btn-draw");
  draw.textContent = "Sortear novamente";
  draw.classList.add("btn-drawn");
  //Conversão de valores de inputs para números
  const min = Number(minInput.value);
  const max = Number(maxInput.value);
  const quantity = Number(quantityInput.value);

  selectionContent.classList.add("ocult"); //Mostra números sorteados
  resultContent.classList.remove("ocult");

  const userNumbers = []; //Cria array de números já selecionados
  //Cria um loop para sortear a quantidade de números exigida
  for (let i = 1; i <= quantity; i++) {
    //Cria os números aleátórios
    let randomNumber;

    if (btnRepeat.checked) {
      do {
        randomNumber = Math.floor(Math.random() * (max - min + 1) + min);
      } while (userNumbers.includes(randomNumber)); //Confere se ja foi exibido o número
      userNumbers.push(randomNumber); //Adiciona o número há lista
    } else {
      randomNumber = Math.floor(Math.random() * (max - min + 1) + min);
    }
    const numSelect = document.createElement("span"); //Cria no documento uma "caixa" para o número sorteado
    numSelect.classList.add("result-wrapper"); //Adiciona classe de animação a "caixa" do número
    numSelect.textContent = randomNumber; //adiciona o valor dos números aleatórios para a caixa criada

    resultContent.append(numSelect); //Fieldset(result-content) recebe números sorteados

    await delay(1500);
  }
});
