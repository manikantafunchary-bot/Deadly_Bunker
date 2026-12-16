import { InputHandler } from './input.js';
import { BunkerMap} from './map.js';
import { Player } from './player.js';
import { LightingEngine } from './lighting.js';
import { GoldenRadiant } from './item.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const statusDisplay = document.getElementById('status-display');
const batteryDisplay = document.getElementById('battery-display');
const hpDisplay = document.getElementById('hp-display');

const input = new InputHandler(canvas);
const map = new BunkerMap();
const player = new Player(80, 80);
const lighting = new LightingEngine(canvas.width, canvas.height);

const gem = new GoldenRadiant(11 * 40 + 20, 9 * 40 + 20);

let lastTime = 0;
let bunkerAlert = false;
let levelCleared = false;

function update(deltaTime) {
    if (levelCleared) return;

    player.update(deltaTime, input, map);

    if (gem.update(deltaTime, player)) {
        bunkerAlert = true;
        statusDisplay.textContent = 'WARNING DEAD ARMY AWAKENED // REACH EXTRACTION!';
        statusDisplay.style.color = '#ff4d4d';
    }

    const col = Math.floor(player.x / map.tileSize);
    const row = Math.floor(player.y / map.tileSize);
    if (gem.collected && map.grid[row]?.[col] === 3){
        levelCleared = true;
        statusDisplay.textContent = 'SECTOR 01 CLEARED // GOLDEN RADIANT SECURED';
        statusDisplay.style.color = '#ffd700';
    }

    batteryDisplay.textContent = `${Math.ceil(player.battery)}%`;
    hpDisplay.textContent = `${Math.ceil(player.hp)}%`;

}

function render() {
    ctx.fillStyle = '#070807';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    map.render(ctx);
    gem.render(ctx);
    player.render(ctx);

    const effectivePlayer = {
        ...player,
        battery: player.flashlightOn ? player.battery : 0
    };
    lighting.render(ctx, effectivePlayer, map, bunkerAlert);
    }

    function gameLoop(timestamp){
        const deltaTime = Math.min((timestamp - lastTime) / 1000, 0.1);
        lastTime = timestamp;

        update(deltaTime);
        render();

        requestAnimationFrame(gameLoop);
}
requestAnimationFrame(gameLoop);