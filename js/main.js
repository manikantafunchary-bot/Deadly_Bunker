const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let lastTime = 0;

function update(deltaTime) {

}

function render() {
    ctx.fillstyle = '#0d0f0d';
    ctx.fillRect(0, 0, canvas.clientWidth, canvas.height);

    ctx.strokeStyle = '#1a1f19';
    for(let x = 0; x < canvas.clientWidth; x += 40){
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 40){
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.clientWidth, y);
        ctx.stroke();
    }
}

function gameloop(timestamp){
    const deltaTime = (timestamp - lastTime) / 1000;
    lastTime = timestamp;

    update(delataTime);
    render();

    requestAnimationFrame(gameloop);
}

requestAnimationFrame(gameloop);