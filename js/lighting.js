export class LightingEngine {
    constructor(width, height) {
        this.lightCanvas = document.createElement('canvas');
        this.lightCanvas.width = width;
        this.lightCanvas.height = height;
        this.lCtx = this.lightCanvas.getContext('2d');
    }

    castRay(startX, startY, angle, maxDist, map) {
        const step = 4;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        for(let d = 0; d < maxDist; d += step) {
            const testX = startX + cos * d;
            const testY = startY + sin * d;
            if(map.isWall(testX, testY)) {
                return { x: testX, y: testY };
            }
        }
        return { 
            x: startX + cos * maxDist,
            y : startY + sin * maxDist
        };
    }

    render(ctx, player,map, alertMode = false){
        const w = this.lightCanvas.width;
        const h = this.lightCanvas.height;
        const lCtx = this.lCtx;

        lCtx.globalCompositeOperation = 'source-over';
        lCtx.fillStyle = alertMode ? 'rgba(18, 4, 4, 0.96)': 'rgba(4, 6, 4, 0.97)';
        lCtx.fillRect(0, 0, w, h);

        lCtx.globalCompositeOperation = 'destination-out';

        const ambientGrad = lCtx.createRadialGradient(
            player.x, player.y, 5,
            player.x, player.y, 45
        );
        ambientGrad.addColorStop(0, 'rgba(0, 0, 0, 0.9)');
        ambientGrad.addColorStop(1, 'rgba(2, 0, 0, 0)');
        lCtx.fillStyle = ambientGrad;
        lCtx.beginPath();
        lCtx.arc(player.x, player.y, 45,0,Math.PI * 2);
        lCtx.fill();

        if (player.battery > 0) {

            const fov = 0.75;
            const rayCount = 120;
            const maxDist = 280 * (0.4 + 0.6 * (player.battery / 100));
            const startAngle = player.angle - fov / 2;
            const angleStep = fov / rayCount;

            const flicker = player.battery< 25 && Math.random() < 0.15 ? 0.4 : 1;

            const beamGrad = lCtx.createRadialGradient(
                player.x, player.y, 10,
                player.x, player.y, maxDist
            );
            beamGrad.addColorStop(0, `rgba(0,0,0, ${1 * flicker})`);
            beamGrad.addColorStop(0.7, `rgba(0, 0, 0, ${0.85 * flicker})`);
            beamGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

            lCtx.fillStyle = beamGrad;
            lCtx.beginPath();
            lCtx.moveTo(player.x, player.y);

            for(let i = 0; i <= rayCount; i++){
                const rayAngle = startAngle + i * angleStep;
                const hit = this.castRay(player.x, player.y, rayAngle, maxDist, map);
                lCtx.lineTo(hit.x, hit.y);
            }

            lCtx.closePath();
            lCtx.fill();
        }
        ctx.drawImage(this.lightCanvas, 0, 0);
    }
}