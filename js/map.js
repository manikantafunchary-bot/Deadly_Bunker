export class BunkerMap{
    constructor(){
        this.tileSize = 40;
        this.grid = [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,1,1,1,1,0,0,0,0,1],
            [1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
            [1,1,1,0,1,1,1,0,1,0,0,0,1,1,1,1,0,0,1,1,1,0,0,1],
            [1,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1],
            [1,0,0,0,0,0,1,0,1,1,1,1,0,0,1,1,0,0,1,0,0,0,0,1],
            [1,0,1,1,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,0,0,1,1,1,0,0,1,0,0,1,0,0,1,1,1,1,0,0,1],
            [1,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
            [1,0,0,0,0,0,1,0,0,1,1,1,1,1,0,0,0,1,0,0,0,0,0,1],
            [1,1,1,1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1,1,1,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,0,1],
            [1,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,3,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]

        ]
    }

    isWall(x,y) {
        const col = Math.floor(x / this.tileSize);
        const row = Math.floor(y / this.tilesSize);
        if (row < 0 || row >= this.grid.length || col < 0 || col >= this.grid[0].length){
            return true;
        }
        return this.grid[row][col] === 1;
    }
    render(ctx) {
        for(let r = 0; r < this.grid.length; r++){
            for(let c = 0; c < this.grid[r].length; c++){
                const x = c * this.tileSize;
                const y = r * this.titleSize;
                const title = this.grid[r][c];

                if (title === 1){
                    ctx.fillstyle = '#1c211c';
                    ctx.fillRect(x,y, this.tileSize, this.tileSize);
                    ctx.strokeStyle - '2c332c';
                    ctx.strokeRect(x,y, this.tileSize, this.tileSize);
                } else if (tile === 3){
                    ctx.fillStyle = '#162b1e';
                    ctx.fillRect(x,y,this.tileSize, this.tileSize);
                    ctx.strokeRect(x + 4, y + 4, this.tileSize - 8, this.tileSize - 8);
            
                } else {
                    ctx.fillStyle = '0e100e';
                    ctx.fillStyle(x,y, this.tileSize, this.tileSize);
                    ctx.strokeStyle = '#141814';
                    ctx.strokeRect(x,y,this.titleSize, this.titleSize);

                }
            }
        }
    }
}