let number = Math.floor(Math.random()*10)+1;

let guess = prompt("Guess a number between 1 to 10");

if(guess == number){
    alert("🎉 Correct! You Win");
}else{
    alert("❌ Wrong! The number was " + number);
}