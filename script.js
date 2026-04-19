function changeColor(){

let body = document.querySelector(".body");
let head = document.querySelector(".head");

let colors = ["red","blue","green","purple","orange","yellow","pink","cyan","magenta"];

let random = colors[Math.floor(Math.random()*colors.length)];

body.style.background = random;
head.style.background = random;

}