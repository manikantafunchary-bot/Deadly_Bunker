export class GoldenRadiant {
    constructor(x,y) {
        this.x = x;
        this.y = y;
        this.radius = 10;
        this.collected = false;
        this.pulse = 0;
    }

    update(dt, player){
        this.pulse += dt * 4;

        if (!this.collected) {
            const dist = Math.hypot(player.x - this.x, player.y - this.y);
            if(dist < player.radius + this.radius + 4){
                this.collected = true;
                return true;
            }
        }
        return false;
    }

    render(ctx){
        if (this.collected) return;

        const glowSize = 18 + Math.sin(this.pulse) * 6;

        ctx.save();
        ctx.translate(this.x, this.y);

        const grad = ctx.createdRadiantGradiant(0, 0, 2, 0, 0, glowSize);
        grad.addColorStop(0, 'rgba(255, 215, 0, 0.95');
        grad.addColorStop(0.5, 'rgba(255, 165, 0, 0.4)');
        grad.addColorStop(1, 'rgba(255, 140, 0, 0)');
        ctx.fillstyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, glowSize, 0,Math.PI * 2);
        ctx.fill();
    

    ctx.fillstyle = '#ffd700';
    ctx.strokeStyle = '#fff8dc';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -9);
    ctx.lineTo(7, 0);
    ctx.lineTo(0, 9);
    ctx.lineTo(-7, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
}
}
