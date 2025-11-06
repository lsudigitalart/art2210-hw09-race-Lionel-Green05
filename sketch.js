let rCar1; // Establish a variable globally for the instance of the oject.
let rCar2;

let winner = "";

var backgroundimg;
var shipImg;


function preload() {

  backgroundimg = loadImage("assets/space.jpg");
  shipImg = loadImage("assets/rocket.gif");
}

function winnerCheck() {
  if (ship1.xPos > width) {
    winner = "Ship 1 Wins!";
    } else if (ship2.xPos > width) {
        winner = "Ship 2 Wins!";
    } else if (ship3.xPos > width) {
        winner = "Ship 3 Wins!";
    }
    if (ship4.xPos > width) {
        winner = "Ship 4 Wins!";
    }
    if (winner != "") {
      noLoop();
        fill(255);
  textSize(24);
  textAlign(CENTER, CENTER);
  text(winner, width / 2, height / 2);
    }
}

function setup() {

    let shipSpeed1 = random(1.01, 1.03);
let shipSpeed2 = random(1.01, 1.03);
let shipSpeed3 = random(1.01, 1.03);
let shipSpeed4 = random(1.01, 1.03);

  createCanvas(711, 400);
  ship1 = new spaceShip(80, 90, shipSpeed1); // Create a new instance of the spaceShip object.
  ship2 = new spaceShip(150, 90, shipSpeed2);
  ship3 = new spaceShip(220, 90, shipSpeed3);
  ship4 = new spaceShip(290, 90, shipSpeed4);

}



function draw() {
  image(backgroundimg, 0, 0, 711, 400);
    ship1.display(); //display spaceship 1
    ship1.move();
    ship2.display(); //display spaceship 2
    ship2.move();
    ship3.display(); //display spaceship 3
    ship3.move();
    ship4.display(); //display spaceship 4
    ship4.move();
  //display spaceship 1

    winnerCheck();
  
}

function spaceShip(tempY, tempSize, tempSpeed) { // Define temporary variables for the object inputs.

  this.speed = tempSpeed; // Assign the temporary variables coming in to instanced this. varibales.
  this.size = tempSize;
  this.yPos = tempY;
  this.xPos = 10;

  this.display = function() { // A method for displaying the race car.
    
    //rotate image 90 degrees
    
    image(shipImg, this.xPos, this.yPos, this.size, this.size);
  }

  this.move = function() {
    this.xPos = this.xPos * this.speed;
  }

}
