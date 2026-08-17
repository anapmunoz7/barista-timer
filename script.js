//introduce the buttons from html to js
//getting the html element and storing it in a variable 
let startBtn= document.getElementById("startBtn");
let pauseBtn= document.getElementById("pauseBtn");
let restartBtn= document.getElementById("restartBtn");
let menuBtn = document.getElementById("menuBtn");

//menu screen & buttons
let menuScreen = document.getElementById("menuScreen");
let backBtn = document.getElementById("backBtn");

//timer
let timer= document.getElementById("timer");
let timerInterval;

//global variable
let selectedRecipe;

//getting both screens in JavaScript
let timerScreen = document.getElementById("timerScreen");
//let menuScreen = document.getElementById("menuScreen");


//JS CAN GRAB ALL OF THEM
//MEANS FIND ALL THE ELEMENTS WITH THE BREW-BTN CLASS
//coffee buttons
let brewButtons = document.querySelectorAll(".brew-btn");


//connecting the button to a function
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
restartBtn.addEventListener("click", restartTimer);

menuBtn.addEventListener("click", openMenu );

backBtn.addEventListener("click", function() {
    menuScreen.style.display = "none";
    timerScreen.style.display = "flex";
});

//storing the timer in seconds (25 x 60 = 1500 sec)
let timeLeft = 1500; 

//defining the functions
function startTimer() {

    //if there is already an interval running, stop this function right here
    //makes sure only one interval is running at a time
    if(timerInterval) {
        return;
    }

       timerInterval = setInterval(() => {
        //this happens every second
        timeLeft = timeLeft - 1;

        timer.textContent = timeLeft;

        //update the timer display
        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        seconds = seconds.toString().padStart(2,"0");

        timer.textContent = `${minutes}:${seconds}`;

        if(timeLeft <= 0) { 
            clearInterval(timerInterval); //stops the countdown
            timerInterval = 0; //stops the interval (no active interval anymore)
            return; //exit theb interval callback
    }

    }, 1000); //1000 means 1000 milliseconds, which is 1 second
}

function pauseTimer() { 
    clearInterval(timerInterval);

    //tells program that there is no longer an active time
    //pause - stop here and remember the time
    timerInterval = null;
}

function restartTimer() { 
    //go all the way back to the default 25 min
    clearInterval(timerInterval);
    //means there is no active interval (it does NOT create a new timeLeft)
    timerInterval = null;

    timeLeft = 25 * 60;
    timer.textContent = "25:00";

}

//() are required when defining a function
function openMenu() {
    timerScreen.style.display = "none";
    menuScreen.style.display = "flex";
}

//recipes
const recipes = {
    icedLatte: {
        milk: 60,
        espresso: 20,
        ice: 20,
    },
    
    cappucino: {
        milk: 40,
        espresso: 30,
        foam: 30,
    },

    mocha: {
        milk: 50,
        espresso: 25,
        chocolate: 25,
    },

    americano: {
        espresso: 30,
        water: 70,
    },

    matcha: {
        matcha: 30,
        milk: 70,
    }
};


//brew buttons
//going through each brew button
brewButtons.forEach(button => {
    button.addEventListener("click", () => {

        //find out which coffee the user clicked
        let selectedCoffee = button.dataset.recipe;

        //find the actual recipe once you have the name of the coffee
        selectedRecipe = recipes[selectedCoffee];

        //connecting HTML menu to JS
        console.log(selectedCoffee);
        console.log(selectedRecipe);

        //menuScreen disappears
        menuScreen.style.display = "none";

        //timerScreen appears
        timerScreen.style.display = "flex";
    });
});

