let levelData; // Variable to hold the JSON
let currentLevel = 0;
let tileSize = 40;
let player;

function preload() {
  // Load the JSON file
  levelData = loadJSON("levels.json");
}

function setup() {
  createCanvas(400, 400);
  spawnPlayer();
}

function draw() {
  background(40);

  // Access the array inside the JSON object
  let grid = levelData.levels[currentLevel];

  // Dynamic Level Generation
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      let x = col * tileSize;
      let y = row * tileSize;

      if (grid[row][col] === 1) {
        fill(80, 80, 150); // Wall color
        rect(x, y, tileSize, tileSize);
      } else if (grid[row][col] === 2) {
        fill(46, 204, 113); // Start color
        rect(x, y, tileSize, tileSize);
      } else if (grid[row][col] === 3) {
        fill(217, 33, 33); // Highlighted goal color
        rect(x, y, tileSize, tileSize);
      }
    }
  }

  player.update();
  player.show();
}

function spawnPlayer() {
  player = new Player(1, 1);
}

class Player {
  constructor(gx, gy) {
    this.x = gx * tileSize + tileSize / 2;
    this.y = gy * tileSize + tileSize / 2;
    this.speed = 4;
  }

  update() {
    let nextX = this.x;
    let nextY = this.y;

    // WSAD and Arrows
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) nextX -= this.speed;
    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) nextX += this.speed;
    if (keyIsDown(UP_ARROW) || keyIsDown(87)) nextY -= this.speed;
    if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) nextY += this.speed;

    // Collision Logic
    let grid = levelData.levels[currentLevel];
    let col = floor(nextX / tileSize);
    let row = floor(nextY / tileSize);

    if (grid[row] && grid[row][col] !== 1) {
      this.x = nextX;
      this.y = nextY;

      if (grid[row][col] === 3) {
        this.nextLevel();
      }
    }
  }

  show() {
    fill(255, 100, 100);
    noStroke();
    circle(this.x, this.y, 20);
  }

  nextLevel() {
    currentLevel++;
    if (currentLevel >= levelData.levels.length) {
      currentLevel = 0; // Loop back to start
    }
    spawnPlayer();
  }
}
