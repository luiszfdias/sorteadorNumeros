//Informações do formulário
const form = document.querySelector("form");
const minNum = document.getElementById("min");
const maxNum = document.getElementById("max");
const quantityNum = document.getElementById("quantity");
//Puxa todos os inputs do form para verificação de string
const inputTexts = document.querySelectorAll("input[type='text']")

//Cria lista com todos os números da enviados pelo cliente
let selectNumber = [];
//Checa o que está sendo escrita
inputTexts.oninput = () => {
  //Retira todas as letras caso tenho sido digitado alguma letra
  let valueNum = inputTexts.value.replace(/\D/g, "");

  if (isNaN(valueNum)) {
    alert("Por favor, digite um valor válido!")
  }

}

function createList() {
  selectNumber = maxNum.value

}



form.onsubmit = (e) => {
  e.preventDefault();
  
}