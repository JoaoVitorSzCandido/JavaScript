const conteiner = document.querySelector(".conteiner")

const elements = [
   {tag: "p",
   text: "phrase1"
   }, // 0
  {tag: "div",
   text: "phrase 2"
  }, // 1
   {tag: "footer",
    text: "phrase 3"
   }, // 2
  {tag: "section",
   text: "phrase 4"
  } // 3
]

for (let i = 0; i < elements.length; i++){
  
  const box = document.createElement(elements[i].tag)
  const texto = elements[i].text
  
  /* 
  Vi depois que também eu poderia usar a atribuição via desestruturação, fazendo:
  
  const { tag, texto } = elementos[i]
  */
  
  box.textContent = texto
  
  conteiner.appendChild(box)
  
}