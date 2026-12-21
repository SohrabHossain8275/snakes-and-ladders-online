import { Board } from "../../board.mjs";
import { Path } from "../path.mjs";

export class Ladder extends Path {
    constructor(start, end) {
        super([start, end]);
        this.start = start;
        this.end = end;
    }

    HTML() {
        const length = Math.sqrt((Board.decode(this.end).x - Board.decode(this.start).x)**2 + (Board.decode(this.end).y - Board.decode(this.start).y)**2);
        const angle = Math.atan2(Board.decode(this.end).x - Board.decode(this.start).x, Board.decode(this.end).y - Board.decode(this.start).y);
        const unit = {x: (Board.decode(this.end).x - Board.decode(this.start).x) / length, y: (Board.decode(this.end).y - Board.decode(this.start).y) / length};
        let pos = {x: Board.decode(this.start).x + 0.5*unit.x*(length - Math.round(length)), y: Board.decode(this.start).y + 0.5*unit.y*(length - Math.round(length))};
        let HTML = `<image class="sprite" src="./Paths/Ladders/Sprites/edge.png" style='rotate: ${angle}rad; --pos-x: ${pos.x}; --pos-y:${pos.y}'>`

        for (let i = 1; i < Math.round(length); i++) {
            pos.x += unit.x;
            pos.y += unit.y;
            HTML += `<image class="sprite" src="./Paths/Ladders/Sprites/body.png" style='rotate: ${angle}rad; --pos-x: ${pos.x}; --pos-y:${pos.y}'>`
        }

        pos.x += unit.x;
        pos.y += unit.y;
        HTML += `<image class="sprite" src="./Paths/Ladders/Sprites/edge.png" style='rotate: ${angle + Math.PI}rad; --pos-x: ${pos.x}; --pos-y:${pos.y}'>`

        return HTML;
    }

    ease(x) {
        return (x**2)*(3 - 2*x);
    }
}