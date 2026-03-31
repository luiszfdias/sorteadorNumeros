//ESCOPO GLOBAL
//Informações do formulário inputs
const form = document.querySelector("form");
const minNum = document.getElementById("min");
const maxNum = document.getElementById("max");
const quantityNum = document.getElementById("quantity");
//Puxa todos os inputs do form para verificação de string
const inputTexts = document.querySelectorAll("input[type='text']");
//Botões
const btnRepeat = document.querySelector(".btn-radio");

//Cria um array com todos os números que foram selecionados
const drawnNum = [];
//Cria os números aleátórios
const number = Math.floor(Math.random() * maxNum) + minNum;
//MAIN
btnRepeat.addEventListener("change", (e) => {
  const btnChecked = document.querySelector("#btn-wrapper");

  if (e.target.checked) {
    btnChecked.classList.add("toggle-checked");
  } else {
    btnChecked.classList.remove("toggle-checked");
  }
  console.log(btnRepeat);
});

//Envio da informações escritas(números quantidades)
form.onsubmit = (e) => {
  e.preventDefault();

  if (number == quantityNum) {
  }
};
