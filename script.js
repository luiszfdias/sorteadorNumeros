//Informações do formulário
const form = document.querySelector("form");
let minNum = document.getElementById("min");
const maxNum = document.getElementById("max");
const quantityNum = document.getElementById("quantity");
//Puxa todos os inputs do form para verificação de string
const inputTexts = document.querySelectorAll("input[type='text']")
//Botões
const btnRepeat = document.querySelector(".btn-radio");

btnRepeat.addEventListener("change", (e) => {
  const btnChecked = document.querySelector("#btn-wrapper")
 
  if(e.target.checked) {
    btnChecked.classList.add("toggle-checked")
  } else {
    btnChecked.classList.remove("toggle-checked")
  }
  console.log(btnRepeat)

  
})

