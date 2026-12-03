class Solution {
    islands = 0;
    grid;
    w;
    h;
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        this.grid = grid;
        this.w = grid[0].length - 1;
        this.h = grid.length - 1;
        for (let y = 0; y <= this.h; y++) {
            for (let x = 0; x <= this.w; x++) {
                if (grid[y][x] == "0") continue;
                this.islands++;
                this.claimAdjacent(x,y);
            }
        }
        return this.islands;
    }
    claimAdjacent(x, y, id) {
        if (this.grid[y][x] == "0") return;
        this.claim(x, y);
        if (x > 0) this.claimAdjacent(x-1, y);
        if (x < this.w) this.claimAdjacent(x+1, y);
        if (y > 0) this.claimAdjacent(x, y-1);
        if (y < this.h) this.claimAdjacent(x, y+1);
    }
    claim(x, y) {
        this.grid[y][x] = "0";
    }
}
