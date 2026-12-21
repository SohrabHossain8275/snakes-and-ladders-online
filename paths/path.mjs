import { Board } from "../board.mjs";

export class Path {
    constructor(arr) {
        this.nodes = arr;
        this.bounds = [0]; 
        for (let i = 0; i < this.nodes.length - 1; i++) {
            this.bounds.push(Math.sqrt((Board.decode(this.nodes[i + 1]).x - Board.decode(this.nodes[i]).x)**2 + (Board.decode(this.nodes[i + 1]).y - Board.decode(this.nodes[i]).y)**2));
        }
        let total = 0;
        for (const i of this.bounds) {
            total += i;
        }
        for (let i = 0; i < this.nodes.length; i++) {
            this.bounds[i] /= total;
            if (i > 0) {
                this.bounds[i] += this.bounds[i - 1];
            }
        }
        this.m = {x: [], y: []};
        this.c = {x: [], y: []};
        for (let i = 0; i < this.bounds.length - 1; i++) {
            this.m.x.push((Board.decode(this.nodes[i]).x - Board.decode(this.nodes[i + 1]).x)/(this.bounds[i] - this.bounds[i + 1]));
            this.m.y.push((Board.decode(this.nodes[i]).y - Board.decode(this.nodes[i + 1]).y)/(this.bounds[i] - this.bounds[i + 1]));
            this.c.x.push((this.bounds[i]*Board.decode(this.nodes[i + 1]).x - this.bounds[i + 1]*Board.decode(this.nodes[i]).x)/(this.bounds[i] - this.bounds[i + 1]));
            this.c.y.push((this.bounds[i]*Board.decode(this.nodes[i + 1]).y - this.bounds[i + 1]*Board.decode(this.nodes[i]).y)/(this.bounds[i] - this.bounds[i + 1]));
        }
    }

    piecewise(value) {
        for (let i = 0; i < this.bounds.length - 1; i++) {
            if (this.bounds[i] <= value && value <= this.bounds[i + 1]) {
                return {x: this.m.x[i]*value + this.c.x[i], y: this.m.y[i]*value + this.c.y[i]};
                break;
            }
        }
    }

    derivative(value) {
        for (let i = 0; i < this.bounds.length - 1; i++) {
            if (this.bounds[i] <= value && value <= this.bounds[i + 1]) {
                return {x: this.m.x[i], y: this.m.y[i]};
                break;
            }
        }
    }

    ease(x) {
        return x*(2 - x);
    }
}