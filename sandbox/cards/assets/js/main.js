// Form
const formCard = document.querySelector("#form")
formCard.addEventListener("submit", function(event){
  event.preventDefault()
})

const conteinerCard = document.querySelector("#conteiner-card")

// Inputs
const inputName = document.querySelector("#inputName")
const inputSurname = document.querySelector("#inputSurname")
const inputAge = document.querySelector("#inputAge")
const inputImage = document.querySelector("#inputImage")
const buttonSend = document.querySelector("#button")

// Cards pré definidas
let cards = [ { 
  nome: "João",
  sobrenome: "Souza",
  idade: 18,
  imagem: "assets/images/img1.jpeg" }, { 
    
  nome: "Jonas",
  sobrenome: "Silva",
  idade: 19,
  imagem: "assets/images/img2.jpeg" }, {
    
  nome: "Vitor",
  sobrenome: "Oliveira",
  idade: 20,
  imagem: "assets/images/img3.jpeg" }
];

function visualCards(){
  
  conteinerCard.innerHTML = ""
  
  // Fazendo uma estrutura de repetição pra passar por cada índice da array de objetos
for (let i = 0; i < cards.length; i++) {
  
  let users = cards[i]
  let div = document.createElement("div")
  conteinerCard.appendChild(div)
  
  // Essa estrutura é pra deixar mais dinâmico, invés de pegar um por um
  for (let key in users) {
    
    // Verificação pra ver se é imagem, se for vai pra div de imagem do card, se não for vai para a div de informações
    if (key === "imagem") {
      
      let divImg = document.createElement("div")
      let img = document.createElement("img")
      img.src = users.imagem
      
      div.appendChild(divImg)
      divImg.appendChild(img)
      
    } else {
      
      let p = document.createElement("p")
      
      p.textContent = `${key} : ${users[key]}`
      div.appendChild(p)
      
    }
  }
}
}

// Função pra quando clicar no botão adicionar um card de acordo com as informações no formulário preenchido
buttonSend.addEventListener("click", function(){
    
    
    const cardAdd = {
      nome: inputName.value,
      sobrenome: inputSurname.value,
      idade: Number(inputAge.value),
      imagem: inputImage.value
    }
    cards.push(cardAdd)
    
    visualCards()

  }
 )