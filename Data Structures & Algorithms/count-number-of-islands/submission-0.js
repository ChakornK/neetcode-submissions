class Solution {
    islands = [];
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
                if (this.claimed(x,y) || grid[y][x] == "0") continue;
                this.islands.push(new Set());
                this.claimAdjacent(x,y, this.islands.length - 1);
            }
        }
        return this.islands.length;
    }
    claimAdjacent(x, y, id) {
        if (this.grid[y][x] == "0") return;
        if (this.claimed(x, y)) return;
        this.claim(id, x, y)
        if (x > 0) this.claimAdjacent(x-1, y, id);
        if (x < this.w) this.claimAdjacent(x+1, y, id);
        if (y > 0) this.claimAdjacent(x, y-1, id);
        if (y < this.h) this.claimAdjacent(x, y+1, id);
    }
    claim(id, x, y) {
        try {
            this.islands[id].add(`${x},${y}`);
        } catch {};
    }
    claimed(x,y) {
        const point = `${x},${y}`
        return Boolean(this.islands.find((i) => i.has(point)));
    }
}
