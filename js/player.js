export class Player {
    constructor(x,y) {
        this.x = x;
        this.y = y;
        this.radius = 12;
        this.speed = 160;
        this.angle = 0;
        this.hp = 100;
        this.battery = 100;
        this.flashlightOn = true;
        this.toggleCooldown = 0;
    }

    update(dt, input, map){
        if(this.toggleCooldown > 0) this.toggleCooldown -= dt;

        if(input.keys['f'] && this.toggleCooldown <= 0) {
            this.flashlightOn = !this.flashlightOn;
            this.toggleCooldown = 0.25;
        }

        if(this.flashlightOn && this.battery > 0){
            this.battery = Math.max(0, this.battery - dt * 1.2);
        }
        let dx = 0;
        let dy = 0;

        if(input.keys['w'] || input.keys['arrowup']) dy -= 1;
        if(input.keys['s'] || input.keys['arrowdown']) dy += 1;
        if(input.keys['a'] || input.keys['arrowleft']) dx -= 1;
        if(input.keys['d'] || input.keys['arrowright']) dx += 1;

        if(dx !== 0 && dy !== 0) {
            const len = Math.hypot(dx, dy);
            dx /= len;
            dy /= len;
        }

        const nextX = this.x + dx * this.speed * dt;
        if(!this.collides(nextX, this.y, map)){
            this.x = nextX;
        }

        const nextY = this.y + dy * this.speed * dt;
        if(!this.collides(this.x, nextY, map)){
            this.y = nextY;
        }

        this.angle = Math.atan2(input.mouse.y - this.y, input.mouse.x - this.x);
    }

    collides(x, y, map){
        const pad = this.radius - 2;
        return (
            map.isWall(x - pad, y - pad) ||
            map.isWall(x + pad, y - pad) ||
            map.isWall(x - pad , y + pad)||
            map.isWall(x + pad , y + pad)
        );
    }

    render(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        ctx.fillstyle = '#8fa889';
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = this.flashlightOn ? '#fff6cc' : '#555e54';
        ctx.fillRect(6, -3, 10 ,6);

        ctx.restore();
    }
}