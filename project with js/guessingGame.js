const max = prompt("enter tha max number");

const random = Math.floor(Math.random()*max)+1;

let user = prompt("enter your number");

while(true){
    if (user == random) {
    console.log("your guess was correct random number was", random);
    break;
} 
 if (user == "quit") {
    console.log("you have quit the game");
    break;
}else if (user < random) {
    user = prompt("hint: your guess was too small");
    
}else if (user > random) {
    user= prompt("hint: your guess was too large");
     
}
 else{
     user = prompt("answer is incorrect");
}

}

