let level = 0;
var choices = ["green", "red", "yellow", "blue"];
let sequenceCorrect = true;
var enemyList = [];
let userList = [];
var sounds = {
green: new Audio("./sounds/green.mp3"),
red: new Audio("./sounds/red.mp3"),
yellow: new Audio("./sounds/yellow.mp3"),
blue: new Audio("./sounds/blue.mp3"),
wrong: new Audio("./sounds/wrong.mp3")
};



//Returns a random color
function enemyListGenerator() {
  return choices[Math.floor(Math.random() * 4)];
  
}


//Checks if player's answer is correct
function sequenceChecker(currentIndex) {
  if (userList[currentIndex] === enemyList[currentIndex]) {
    if (userList.length === enemyList.length) {
      setTimeout(function() {
        nextLevel();
      }, 1000);
    }
  } else {
    sounds["wrong"].play();
    $("body").addClass("game-over");
    $("#level-title").text("Game Over! Press Any Key to Play Again");

    setTimeout(function() {
      $("body").removeClass("game-over");
    }, 200);

    startOver();
  }
}  


//start game
$("body").on("keypress", function(event) {
  if(level === 0) {
    nextLevel();
  }
});


//Input Handler
$("div.btn").click(function() {
  if (level > 0) {
    var userChosenColor = $(this).attr("id");
    userList.push(userChosenColor);

    //Animation
    $(this).addClass("pressed");
    sounds[userChosenColor].play();
    setTimeout(() => {
      $(this).removeClass("pressed");
    }, 350);

    //Check if Answer is correct
    sequenceChecker(userList.length - 1);
    
  }
});


function nextLevel() {
  userList = [];
  level++;
  $("#level-title").text("Level " + level);

  //Add new color to enemy list
  enemyList.push(enemyListGenerator());
  var lastColor = enemyList.at(-1);

  //Enemy Turn
  $("div.btn." + lastColor).addClass("pressed");
  sounds[lastColor].play();
  setTimeout(function() {
    $("div.btn." + lastColor).removeClass("pressed");
  }, 350);
}


function startOver() {
  level = 0;
  enemyList = [];
}