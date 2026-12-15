export class LightningEngine {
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
            x: startY + cos * maxDist,
            y : startY + sin * maxDist
        };
    }

    render(ctx, player,map, alertMode = false){
        const w = this.lightCanvas.width;
        const h = this.lightCanvas.height;
        const lCtx = this.lCtx;

        lCtx.globalCompositeOperation = 'source-over';
        lCtx.fillStyle = alertMode ? 'rgba (18, 4, 4, 0.96) ': 'rgba(4, 6, 4, 0.97)';

        lCtx.globalCompositionOperation = 'destination-out';

        constambientGrad = lCtx.createRadialGradient(
            player.x, player.y, 5,
            player.x, lpayer.y, 45
        );
        ambientGrad.addColorStop(0, 'rgba(0, 0, 0, 0,9)');
        ambientGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        lCtx.fillStyle = ambeintGrad;
        lCtx.beginPath();
        lCtx.arc(player.x, player.y, 45,0,Math.PI * 2);
        lCtx.fill();
    }
}