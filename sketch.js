let time = 2;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(0);

  let x = 200 + sin(time) * 60;
  time += .10;

  // Goblin body
  fill(255);
  noStroke();
  ellipse(x, 150, 120, 120);
  rect(x - 60, 150, 120, 150);

  //Wavy bottom
  triangle(x - 60, 300, x - 30, 280, x, 300);
  triangle(x, 300, x + 30, 280, x + 60, 300);

  //Eyes
  fill(0);
  ellipse(x + 25, 140, 15, 20);
  ellipse(x - 25, 140, 15, 20);
}

