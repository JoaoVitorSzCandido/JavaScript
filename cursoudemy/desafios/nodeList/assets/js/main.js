const conteiner = document.querySelector(".conteiner");
const ps = conteiner.querySelectorAll("p");

const bodyStyle = getComputedStyle(document.body);
const bodyBackground = bodyStyle.backgroundColor;

ps.style.backgroundColor = bodyBackground;

/*for (let p of ps){
  p.style.backgroundColor = bodyBackground;
  p.style.color = "white"
}
*/