export class InputHandler {
    constructor(canvas) {
        this.keys = {};
        this.mouse = { x: canvas.width / 2, y: canvas.height / 2 };

        window.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true; 
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;
        });
        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClinetRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clentY - rect.top;
        });
    }
}