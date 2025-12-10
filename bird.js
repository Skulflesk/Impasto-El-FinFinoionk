
let birdImage = new Image();
birdImage.src = "https://png.pngtree.com/png-clipart/20250104/original/pngtree-watercolor-illustration-of-a-paint-brush-png-image_18775636.png";

export class Bird {
    x = 50;
    y = 50;
    width = 50;
    height = 50;
    canvas;
    pencil;

    ySpeed = 1;
    maximumYSpeed = 20;

    constructor(canvas, pencil) {
        this.canvas = canvas;
        this.pencil = pencil;
        this.birdImage = new Image();
        this.birdImage.src = birdImage.src;

        this.isDead = false; 
    }

    draw() {
        this.pencil.drawImage(this.birdImage, this.x, this.y, this.width, this.height);
    }

    flap() {
        if (!this.isDead) {
            console.log("Flapped!");
            this.ySpeed = -15;
        }
    }

    gravity() {
        if (!this.isDead) {
            this.y += this.ySpeed;
            this.ySpeed += 2;
            if (this.ySpeed > this.maximumYSpeed) {
                this.ySpeed = this.maximumYSpeed;
            }
        }
    }

    isHitByPipe(pipeObstacle) {
     
        let isFarEnoughRight = this.x > pipeObstacle.topPipeTopLeft.x;
        let isLowEnough = this.y < pipeObstacle.topPipeBottomRight.y;
        let isFarEnoughLeft = this.x < pipeObstacle.topPipeBottomRight.x;
        let isHighEnough = this.y > pipeObstacle.topPipeTopLeft.y;

        if (isFarEnoughRight && isLowEnough && isFarEnoughLeft && isHighEnough) {
            console.log("Hit top pipe!");
            this.isDead = true;
            return true;
        }

   
        isFarEnoughRight = this.x > pipeObstacle.bottomPipeTopLeft.x;
        isLowEnough = this.y > pipeObstacle.bottomPipeTopLeft.y;
        isFarEnoughLeft = this.x < pipeObstacle.bottomPipeBottomRight.x;
        isHighEnough = this.y < pipeObstacle.bottomPipeBottomRight.y;

        if (isFarEnoughRight && isLowEnough && isFarEnoughLeft && isHighEnough) {
            console.log("Hit bottom pipe!");
            this.isDead = true;
            return true;
        }


        if (this.y + this.height >= this.canvas.height || this.y <= 0) {
            console.log("Hit canvas edge!");
            location.reload(); 
            return true;
        }

        return false;
    }
}
