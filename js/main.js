import { InputHandler } from './input.js';
import { BunkerMap } from './map.js';
import { player } from './player.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const input = new InputHandler(canvas);
const map = new BunkerMap();
const player = new Player(80 , 80);

let lastTime = 0;

function update(deltaTime){
    player.update(deltaTime, input, map);
}

function render() {
    ctx.fillstyle = '#070807';
    ctx.fillrect(0, 0, canvas.clientWidth, canvas.height);

    map.render(ctx);
}

function gameloop(timestamp) {
    const deltaTime = Math.min((timestamp - lastTime) / 1000, 0.1);
    lastTime = timestamp;

    update(deltaTime);
    render();

    requestAnimmationFrame(gameloop);
}

requestAnimationFrame(gameloop);