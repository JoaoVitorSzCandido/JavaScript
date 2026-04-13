/* Exercicio 1:
Parte do botão pra mostrar do 1 ao 10 no log*/
const sendTen = document.querySelector("#sendTen")

sendTen.addEventListener("click", function(){
  let whileCounter = 10;
  let doCounter = 10;
  
  while (whileCounter >= 1){
    console.log("while " + whileCounter)
    whileCounter--
  }

  
  console.log("###########")
  
  do {
    console.log("doWhile " + doCounter)
    doCounter--
  }while (doCounter >= 1)
})

console.log("____________________")

/* Exercicio 2:
Parte do input dos numeros pares*/
const inputNum = document.querySelector("#inputNum")
const sendButton = document.querySelector("#inputBut")

sendButton.addEventListener("click", function(){
  let numValue = Number(inputNum.value)
  let counter = 0
  
  function even(num){
    if (num % 2 === 0){
      console.log(num)
  }}
  
    while (counter <= numValue){
      even(counter)
      counter++
    }
  
}
)

/* Exercicio 3:
  Fazer um do while pra mostrar um prompt sempre que não for um numero entre 1 e 10*/
const promptButton = document.querySelector("#promptButton")
promptButton.addEventListener("click", function(){
    
let valorPrompt = ""
  
  function promptNum(){
    let num = prompt("Digite um numero")
    
    return valorPrompt = Number(num)
  }
  
do {
  promptNum()
  if (valorPrompt < 1 || valorPrompt > 10 || isNaN(valorPrompt))
  {
    alert("Valor incorreto, tente novamente");
  }else{
  alert(valorPrompt + " Correto!");
  }
}while (valorPrompt > 10 || valorPrompt < 1 || isNaN(valorPrompt));

});

/* Exercicio 4:
  Somar ate o usuário decidir parar*/
const buttonStopOrNo = document.querySelector("#stopOrNo")
buttonStopOrNo.addEventListener("click", function(){

  let counterAdd = 0;
  let valueSN
  
  function promptSN(){
    let letter = prompt("Deseja adicionar +5? S/N");
    return valueSN = letter.toLowerCase()
  }
  
  promptSN();
  
  if (valueSN === "s" || valueSN === "n"){
    
  
    while (valueSN === "s" || valueSN === "n"){
      if (valueSN === "n"){
      
        alert("Loop finalizado!");
        break
      
      }else if (valueSN === "s"){
      
        counterAdd += 5
        alert("O valor atual é: " + counterAdd);
        promptSN();
      
        }
      }
  }else {
    do{
      
      alert("Apenas S ou N.");
      promptSN();
      
    }while (valueSN !== "s" || valueSN !== "n")
  }
  
})