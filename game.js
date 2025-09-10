var guessnumber=Math.round(Math.random()*100);
var message;
var lives=10;
console.log(guessnumber);
function submit(){
    lives--;
    const usernumber=document.getElementById("userinput").value;


    if(usernumber==guessnumber){
        
        window.location.href="./win.html";
    }
    else if(lives == 0){
        window.location.href="./lose.html";
    }
    else if(usernumber>guessnumber){
        document.getElementById("messa").innerHTML = "your guess the number is high";
    }
    else if(usernumber<guessnumber){
        document.getElementById("messa").innerHTML = "your guess the number is low";
    }

    document.getElementById("live").innerHTML = lives;
}