const canvas = document.getElementById("canvas1");
const ctx = canvas.getContext("2d");
const CANVAS_WIDTH = (canvas.width = 800);
const CANVAS_HEIGHT = (canvas.height = 700);

let gameFrame = 0;
let gameSpeed = 5;
// let x = 0;
// let x2 = 2400;

const backgroundLayer1 = new Image();
backgroundLayer1.src = "layer-1.png";
const backgroundLayer2 = new Image();
backgroundLayer2.src = "layer-2.png";
const backgroundLayer3 = new Image();
backgroundLayer3.src = "layer-3.png";
const backgroundLayer4 = new Image();
backgroundLayer4.src = "layer-4.png";
const backgroundLayer5 = new Image();
backgroundLayer5.src = "layer-5.png";

class Layer {
  constructor(image, speedModifier) {
    this.x = 0;
    this.y = 0;
    this.width = 2400;
    this.height = 700;
    // this.x2 = this.width;
    this.image = image;
    this.speedModifier = speedModifier;
    this.speed = gameSpeed * this.speedModifier;
  }
  update() {
    this.speed = gameSpeed * this.speedModifier;
    if (this.x <= -this.width) this.x = 0;
    // if (this.x <= -this.width) this.x = this.width + this.x - this.speed;
    // this.x = this.x - this.speed;
    // this.x2 = Math.floor(this.x2 - this.speed);
    this.x = (gameFrame * this.speed) % this.width;
  }
  draw() {
    ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    ctx.drawImage(
      this.image,
      this.x + this.width,
      this.y,
      this.width,
      this.height,
    );
  }
}

layer1 = new Layer(backgroundLayer1, 0.2);
layer2 = new Layer(backgroundLayer2, 0.4);
layer3 = new Layer(backgroundLayer3, 0.6);
layer4 = new Layer(backgroundLayer4, 0.8);
layer5 = new Layer(backgroundLayer5, 1);

const slider = document.getElementById("slider");
slider.value = gameSpeed;
const showGameSpeed = document.getElementById("showGameSpeed");
showGameSpeed.innerHTML = gameSpeed;

slider.addEventListener("input", (e) => {
  gameSpeed = parseInt(e.target.value);
  showGameSpeed.innerHTML = gameSpeed;
});

const gameObjects = [layer1, layer2, layer3, layer4, layer5];

function animate() {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  gameObjects.forEach((layer) => {
    layer.update();
    layer.draw();
  });
  //   ctx.drawImage(backgroundLayer4, x, 0);
  //   ctx.drawImage(backgroundLayer4, x2, 0);
  //   if (x < -2400) x = 2400 + x2 - gameSpeed;
  //   else x -= gameSpeed;
  //   if (x2 < -2400) x2 = 2400 + x - gameSpeed;
  //   else x2 -= gameSpeed;
  gameFrame--;

  requestAnimationFrame(animate);
}
animate();
