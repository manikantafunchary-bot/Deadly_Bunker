export class Player {
    constructor(x,y) {
        this.x = x;
        this.y = y;
        this.radius = 12;
        this.speed = 160;
        this.angle = 0;
    }
    update(dt , input , map) {
        let dx = 0;
        let dy = 0;

        if (input.keys['w'] || input.keys['arrowsup']) dy -= 1;
        if (input.keys['s'] || input.keys['arrowdown']) dy += 1;
        if (input.keys['a'] || input.keys['arrowleft']) dx -= 1;
        if (input.keys['d'] || input.keys['arrowsright']) dx += 1;

        if (dx !== 0 && dy !== 0){
            const ln = Math.hypot(dx,dy);
            dx /= len;
            dy /= len; 
        }

        const nextX = this.X + dx * this.speed * dt;
        if(!this.collides(nextX, this.y, map)) {
            this.x = nextX;
        }
        this.angle = Math.atan2(input.mouse.y - this.y, input.mouse.x - this.x);
    }

    collides(x, y, map) {
        const pad = this.radius - 2;
        return (
            map.isWall(x - pad , y - pad) ||
            map.isWall(x + pad , y - pad) ||
            map.isWall(x - pad , y + pad) ||
            map.isWall(x + pad, y + pad)
        );
    }
    render(ctx){
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        const grad = ctx.createRadialGradiant(0, 0, 10, 0, 0, 180);
        grad.addColorStop(0, 'rgba(235, 245, 210, 0.35');
        grad.addColorStop(1, 'rgba(235 , 245, 210, 0) ');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 180, -0.45, 0.45);
        ctx.closePath();
        ctx.fill();

        ctx.fillstyle = '#8fa889';
        ctx.beginPath();
        ctx.arc( 0, 0, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#d4e0d1';
        ctx.fillRect(6, -3, 10, 6);

        ctx.restore();
        
    }
}