



// // import { PipeObstacle } from "./pipeObstacle.js";
// // import { Bird } from "./bird.js";

// // let canvas = document.getElementById("myCanvas");
// // let pencil = canvas.getContext("2d");


// // let items = [];

// // function createItems(count) {
// //     for (let i = 0; i < count; i++) {
// //         items.push({
// //             x: canvas.width + i * 200,
// //             y: Math.random() * (canvas.height - 50),
// //             radius: 25,
// //             speed: 0, 

// //             reset() {
// //                 const oneSecondDistance = testPipe.speed * 20;
// //                 this.x = testPipe.x + oneSecondDistance + Math.random() * 200;
// //                 this.y = Math.random() * (canvas.height - this.radius * 2);
// //             },

// //             move() {
// //                 this.x -= testPipe.speed;
// //                 if (this.x + this.radius < 0) this.reset();
// //             },

// //             draw() {
// //                 // yellow fill
// //                 pencil.beginPath();
// //                 pencil.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
// //                 pencil.fillStyle = "red";
// //                 pencil.fill();

               
// //                 pencil.lineWidth = 4;
// //                 pencil.strokeStyle = "black";
// //                 pencil.stroke();
// //                 pencil.closePath();
// //             }
// //         });
// //     }
// // }


// // createItems(3);


// // let testPipe = new PipeObstacle(canvas, pencil);
// // let bird = new Bird(canvas, pencil);

// // let gameOver = false;


// // function hitYellowBall(bird, ball) {
// //     const dist = Math.hypot(
// //         (bird.x + bird.width / 2) - ball.x,
// //         (bird.y + bird.height / 2) - ball.y
// //     );

// //     return dist < bird.width / 2 + ball.radius;
// // }


// // function drawGameOver() {
// //     pencil.fillStyle = "rgba(0,0,0,0.7)";
// //     pencil.fillRect(0, 0, canvas.width, canvas.height);

// //     pencil.font = "48px sans-serif";
// //     pencil.fillStyle = "white";
// //     pencil.textAlign = "center";
// //     pencil.fillText("Game Over", canvas.width / 2, canvas.height / 2);

// //     pencil.font = "24px sans-serif";
// //     pencil.fillText("Click or press any key to restart", canvas.width / 2, canvas.height / 2 + 50);
// // }


// // function gameLoop() {
// //     pencil.clearRect(0, 0, canvas.width, canvas.height);

// //     if (!gameOver) {
// //         testPipe.move();
// //         testPipe.draw();

  
// //         bird.gravity();
// //         bird.draw();

    
// //         for (let itm of items) {
// //             itm.move();
// //             itm.draw();

// //            if (hitYellowBall(bird, itm)) {
// //     gameOver = true;   
// //     return;
// // }

// //         }

        
// //         if (testPipe.isHit(bird)) {
// //             gameOver = true;
// //         }
// //     } else {
// //         drawGameOver();
// //     }
// // }

// // setInterval(gameLoop, 50);


// // function handleInput() {
// //     if (gameOver) {
// //         window.location.reload();
// //     } else {
// //         bird.flap();
// //     }
// // }

// // canvas.addEventListener("click", handleInput);
// // document.addEventListener("keypress", handleInput);


// import { PipeObstacle } from "./pipeObstacle.js";
// import { Bird } from "./bird.js";

// let canvas = document.getElementById("myCanvas");
// let pencil = canvas.getContext("2d");

// let items = [];

// function createItems(count) {
//     for (let i = 0; i < count; i++) {
//         items.push({
//             x: canvas.width + i * 200,
//             y: Math.random() * (canvas.height - 50),
//             radius: 25,
//             speed: 0, 

//             reset() {
//                 const oneSecondDistance = testPipe.speed * 20;
//                 this.x = testPipe.x + oneSecondDistance + Math.random() * 200;
//                 this.y = Math.random() * (canvas.height - this.radius * 2);
//             },

//             move() {
//                 this.x -= testPipe.speed;
//                 if (this.x + this.radius < 0) this.reset();
//             },

//             draw() {
//                 pencil.beginPath();
//                 pencil.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
//                 pencil.fillStyle = "red";
//                 pencil.fill();
//                 pencil.lineWidth = 4;
//                 pencil.strokeStyle = "black";
//                 pencil.stroke();
//                 pencil.closePath();
//             }
//         });
//     }
// }

// createItems(3);

// let testPipe = new PipeObstacle(canvas, pencil);
// let bird = new Bird(canvas, pencil);

// let gameOver = false;

// // Automatic game over after 38 seconds
// setTimeout(() => {
//     gameOver = true;
// }, 38000);

// function hitYellowBall(bird, ball) {
//     const dist = Math.hypot(
//         (bird.x + bird.width / 2) - ball.x,
//         (bird.y + bird.height / 2) - ball.y
//     );
//     return dist < bird.width / 2 + ball.radius;
// }

// function drawGameOver() {
//     pencil.fillStyle = "rgba(0,0,0,0.7)";
//     pencil.fillRect(0, 0, canvas.width, canvas.height);

//     pencil.font = "48px sans-serif";
//     pencil.fillStyle = "white";
//     pencil.textAlign = "center";
//     pencil.fillText("Game Over", canvas.width / 2, canvas.height / 2);

//     pencil.font = "24px sans-serif";
//     pencil.fillText("Click or press any key to restart", canvas.width / 2, canvas.height / 2 + 50);
// }

// function gameLoop() {
//     pencil.clearRect(0, 0, canvas.width, canvas.height);

//     if (!gameOver) {
//         testPipe.move();
//         testPipe.draw();

//         bird.gravity();
//         bird.draw();

//         for (let itm of items) {
//             itm.move();
//             itm.draw();

//             if (hitYellowBall(bird, itm)) {
//                 gameOver = true;   
//                 return;
//             }
//         }

//         if (testPipe.isHit(bird)) {
//             gameOver = true;
//         }
//     } else {
//         drawGameOver();
//     }
// }

// setInterval(gameLoop, 50);

// function handleInput() {
//     if (gameOver) {
//         window.location.reload();
//     } else {
//         bird.flap();
//     }
// }

// canvas.addEventListener("click", handleInput);
// document.addEventListener("keypress", handleInput);


import { PipeObstacle } from "./pipeObstacle.js";
import { Bird } from "./bird.js";

let canvas = document.getElementById("myCanvas");
let pencil = canvas.getContext("2d");

let items = [];
let testPipe = new PipeObstacle(canvas, pencil);
let bird = new Bird(canvas, pencil);

let gameOver = false;
let gameStarted = false;

// Create yellow balls
function createItems(count) {
    for (let i = 0; i < count; i++) {
        items.push({
            x: canvas.width + i * 200,
            y: Math.random() * (canvas.height - 50),
            radius: 25,

            reset() {
                const oneSecondDistance = testPipe.speed * 20;
                this.x = testPipe.x + oneSecondDistance + Math.random() * 200;
                this.y = Math.random() * (canvas.height - this.radius * 2);
            },

            move() {
                this.x -= testPipe.speed;
                if (this.x + this.radius < 0) this.reset();
            },

            draw() {
                pencil.beginPath();
                pencil.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                pencil.fillStyle = "red";
                pencil.fill();
                pencil.lineWidth = 4;
                pencil.strokeStyle = "black";
                pencil.stroke();
                pencil.closePath();
            }
        });
    }
}

createItems(3);

// Collision with yellow ball
function hitYellowBall(bird, ball) {
    const dist = Math.hypot(
        (bird.x + bird.width / 2) - ball.x,
        (bird.y + bird.height / 2) - ball.y
    );
    return dist < bird.width / 2 + ball.radius;
}

// Game over screen
function drawGameOver() {
    pencil.fillStyle = "rgba(0,0,0,0.7)";
    pencil.fillRect(0, 0, canvas.width, canvas.height);

    pencil.font = "48px sans-serif";
    pencil.fillStyle = "white";
    pencil.textAlign = "center";
    pencil.fillText("Game Over", canvas.width / 2, canvas.height / 2);

    pencil.font = "24px sans-serif";
    pencil.fillText("Click or press any key to restart", canvas.width / 2, canvas.height / 2 + 50);
}

// GAME LOOP
function gameLoop() {
    if (!gameStarted) return;

    pencil.clearRect(0, 0, canvas.width, canvas.height);

    if (!gameOver) {
        testPipe.move();
        testPipe.draw();

        bird.gravity();
        bird.draw();

        for (let itm of items) {
            itm.move();
            itm.draw();

            if (hitYellowBall(bird, itm)) {
                gameOver = true;
                return;
            }
        }

        if (testPipe.isHit(bird)) {
            gameOver = true;
        }
    } else {
        drawGameOver();
    }
}

setInterval(gameLoop, 50);

// Input handler
function handleInput() {
    if (!gameStarted) return;

    if (gameOver) {
        window.location.reload();
    } else {
        bird.flap();
    }
}

canvas.addEventListener("click", handleInput);
document.addEventListener("keypress", handleInput);

// START MENU LOGIC
const startMenu = document.getElementById("startMenu");
const startButton = document.getElementById("startButton");

startButton.addEventListener("click", () => {
    startMenu.style.display = "none";
    gameStarted = true;
});
