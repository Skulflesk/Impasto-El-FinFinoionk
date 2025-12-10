export class PipeObstacle {
    x = 300;
    radius = 25; 
    canvas;
    pencil;
    speed = 8;
    gap = 200; 
    topPipeCenter;
    bottomPipeCenter;

    coinRadius = 12;
    coinCenter = { x: 0, y: 0 };
    coinCollected = false;

    constructor(canvas, pencil) {
        this.pencil = pencil;
        this.canvas = canvas;
        this.randomizeY(); 
    }

    randomizeY() {
        const minY = this.radius;
        const maxY = this.canvas.height - this.gap - this.radius;
        this.y = Math.random() * (maxY - minY) + minY;

        this.coinCenter = {
            x: this.x,
            y: this.y + this.gap / 2
        };
        this.coinCollected = false;
    }

    draw() {
        this.topPipeCenter = { x: this.x, y: this.y };
        this.bottomPipeCenter = { x: this.x, y: this.y + this.gap };

        this.pencil.fillStyle = "red";
        this.pencil.beginPath();
        this.pencil.arc(this.topPipeCenter.x, this.topPipeCenter.y, this.radius, 0, Math.PI * 2);
        this.pencil.fill();

        this.pencil.beginPath();
        this.pencil.arc(this.bottomPipeCenter.x, this.bottomPipeCenter.y, this.radius, 0, Math.PI * 2);
        this.pencil.fill();
    }

    move() {
        this.x -= this.speed;
        this.coinCenter.x -= this.speed;

        if (this.x < -this.radius * 2) {
            this.x = this.canvas.width;
            this.randomizeY(); 
        }
    }

    isHit(bird) {
        const distTop = Math.hypot(
            (bird.x + bird.width / 2) - this.topPipeCenter.x,
            (bird.y + bird.height / 2) - this.topPipeCenter.y
        );

        const distBottom = Math.hypot(
            (bird.x + bird.width / 2) - this.bottomPipeCenter.x,
            (bird.y + bird.height / 2) - this.bottomPipeCenter.y
        );

        return distTop < this.radius + bird.width / 2 ||
               distBottom < this.radius + bird.width / 2;
    }

    checkCoinCollected(bird) {
        if (this.coinCollected) return false;

        const dist = Math.hypot(
            (bird.x + bird.width / 2) - this.coinCenter.x,
            (bird.y + bird.height / 2) - this.coinCenter.y
        );

        if (dist < this.coinRadius + bird.width / 2) {
            this.coinCollected = true;
            return true; 
        }

        return false;
    }
}



let score = 0;

function raiseScore() {
    score++;
    const scoreElement = document.getElementById("scoreDisplay");
    if (scoreElement) scoreElement.innerHTML = "SCORE: " + score;

    if (score === 10) {
        const drawSkyButton = document.getElementById("drawSky");
        if (drawSkyButton) drawSkyButton.click();
    }

    if (score === 15) {
        const drawSunButton = document.getElementById("drawSun");
        if (drawSunButton) drawSunButton.click();
    }

    if (score === 20) {
        const drawGrassButton = document.getElementById("drawGrass");
        if (drawGrassButton) drawGrassButton.click();
    }

    if (score === 25) {
        const drawRockButton = document.getElementById("drawRock");
        if (drawRockButton) drawRockButton.click();
    }

    if (score === 30) {
        const drawLukeButton = document.getElementById("drawLuke");
        if (drawLukeButton) drawLukeButton.click();
    }

    if (score === 36) {
        startFireLoop();
    }
}

setInterval(raiseScore, 1000);



let fireInterval;

function startFireLoop() {
    if (fireInterval) return; 
    fireInterval = setInterval(() => {
        const drawFireButton = document.getElementById("drawFire");
        if (drawFireButton) drawFireButton.click();
    }, 100);
}
