let robot = document.getElementById("robot");
let enemy = document.getElementById("enemy");
let gameArea = document.getElementById("gameArea");

let robotPos = 220;

document.addEventListener("keydown", function(e){

if(e.key=="ArrowLeft"){
robotPos -= 20;
robot.style.left = robotPos + "px";
}

if(e.key=="ArrowRight"){
robotPos += 20;
robot.style.left = robotPos + "px";
}

if(e.key==" "){
shoot();
}

});

function shoot(){

let bullet = document.createElement("div");
bullet.classList.add("bullet");

bullet.style.left = robot.offsetLeft + 20 + "px";
bullet.style.bottom = "60px";

gameArea.appendChild(bullet);

let shootInterval = setInterval(function(){

let bulletBottom = parseInt(bullet.style.bottom);
bullet.style.bottom = bulletBottom + 10 + "px";

if(bulletBottom > 500){
bullet.remove();
clearInterval(shootInterval);
}

let enemyTop = enemy.offsetTop;
let enemyLeft = enemy.offsetLeft;

if(bulletBottom > 450 &&
bullet.offsetLeft > enemyLeft &&
bullet.offsetLeft < enemyLeft + 40){

enemy.style.top = "0px";
enemy.style.left = Math.random()*450 + "px";

bullet.remove();
clearInterval(shootInterval);

}

},30);

}

setInterval(function(){

let enemyTop = enemy.offsetTop;
enemy.style.top = enemyTop + 5 + "px";

if(enemyTop > 460){

enemy.style.top = "0px";
enemy.style.left = Math.random()*450 + "px";

}

},50);