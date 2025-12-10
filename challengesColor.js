
let canvas = document.getElementById("myCanvas2");
let pencil = canvas.getContext("2d");

function drawSky() {
    pencil.fillStyle = "#F89880";     
    pencil.fillRect(0, 0, canvas.width, canvas.height); 
}

function drawGrass() {
    pencil.fillStyle = "#ebd976ff";     
    pencil.fillRect(0, 300, canvas.width, canvas.height - 300); 
}

function drawSun() {  
    pencil.beginPath();              
    pencil.fillStyle = "#ee8c0bff";      
    pencil.arc(400, 75, 50, 0, Math.PI * 2);  
    pencil.closePath();               
    pencil.fill();

    pencil.beginPath();              
    pencil.fillStyle = "#f3c8afff";     
    pencil.arc(550, 200, 40, 0, Math.PI * 2);  
    pencil.closePath();               
    pencil.fill();
}


function drawRock() {
    pencil.beginPath();
    pencil.strokeStyle = "tan";
    pencil.lineWidth = 50;

    pencil.moveTo(80, 440);
    pencil.lineTo(90, 420);
    pencil.lineTo(100, 410);
    pencil.lineTo(115, 400);
    pencil.lineTo(135, 395);
    pencil.lineTo(160, 400);
    pencil.lineTo(190, 410);
    pencil.lineTo(205, 420);
    pencil.lineTo(220, 430);
    pencil.lineTo(235, 440);

    pencil.closePath();
    pencil.stroke();
}


function drawLuke() {
    pencil.lineWidth = 4;
    pencil.strokeStyle = "#3b2f2f"; 

    let offsetX = 400;  // moved more toward the middle
    let baseY = 305;    

    // Head
    pencil.beginPath();
    pencil.fillStyle = "#3b2f2f"; 
    pencil.arc(offsetX, baseY - 60, 20, 0, Math.PI * 2); 
    pencil.fill();
    pencil.stroke();

    // Body
    pencil.beginPath();
    pencil.moveTo(offsetX, baseY - 40); 
    pencil.lineTo(offsetX, baseY); 
    pencil.stroke();

    // Arms
    pencil.beginPath();
    pencil.moveTo(offsetX, baseY - 30); 
    pencil.lineTo(offsetX - 30, baseY - 5);  
    pencil.moveTo(offsetX, baseY - 30);
    pencil.lineTo(offsetX + 30, baseY - 10); 
    pencil.stroke();

    // Legs
    pencil.beginPath();
    pencil.moveTo(offsetX, baseY); 
    pencil.lineTo(offsetX - 20, baseY + 40); 
    pencil.moveTo(offsetX, baseY); 
    pencil.lineTo(offsetX + 20, baseY + 40);
    pencil.stroke();

    // Lightsaber hilt (shorter)
    pencil.beginPath();
    pencil.strokeStyle = "#808080";  
    pencil.lineWidth = 4;
    pencil.moveTo(offsetX + 30, baseY - 10);
    pencil.lineTo(offsetX + 34, baseY - 50); // slightly shorter hilt
    pencil.stroke();

    // Lightsaber blade
    pencil.beginPath();
    pencil.strokeStyle = "#0099FF"; 
    pencil.lineWidth = 5;
    pencil.moveTo(offsetX + 34, baseY - 50);
    pencil.lineTo(offsetX + 34, baseY - 130); 
    pencil.stroke();
}
function drawFire() {
    let baseY = 360; // higher up
    let rockLeft = 100; // more left
    let rockRight = 240;
    let fireCount = 5;

    function drawFlame(baseX, baseY, width, height, color) {
        pencil.beginPath();
        pencil.fillStyle = color;

        let offsetX1 = Math.random() * width / 4;
        let offsetX2 = Math.random() * width / 4;
        let offsetX3 = Math.random() * width / 6;

        pencil.moveTo(baseX, baseY);
        pencil.bezierCurveTo(baseX - width/2 - offsetX1, baseY + height/2,
                             baseX - width/4 - offsetX2, baseY + height,
                             baseX, baseY + height);
        pencil.bezierCurveTo(baseX + width/4 + offsetX2, baseY + height,
                             baseX + width/2 + offsetX1, baseY + height/2,
                             baseX, baseY - offsetX3);
        pencil.closePath();
        pencil.fill();
    }

    let spacing = (rockRight - rockLeft) / (fireCount - 1);
    for (let i = 0; i < fireCount; i++) {
        let fireX = rockLeft + i * spacing;
        let fireY = baseY + Math.random() * 10 - 5;
        drawFlame(fireX, fireY, 80, 90, "#FF6600");
        drawFlame(fireX, fireY, 65, 70, "#FFFF33");
        drawFlame(fireX, fireY, 50, 60, "#FF3300");
        drawFlame(fireX, fireY, 70, 75, "#FF9933");
        drawFlame(fireX, fireY, 60, 65, "#FF6666");
    }
}




// BUTTON EVENTS
document.getElementById("drawSky").addEventListener("click", drawSky);
document.getElementById("drawSun").addEventListener("click", drawSun);
document.getElementById("drawGrass").addEventListener("click", drawGrass);
document.getElementById("drawRock").addEventListener("click", drawRock);
document.getElementById("drawLuke").addEventListener("click", drawLuke);
document.getElementById("drawFire").addEventListener("click", drawFire);

