import { Board } from "../../board.mjs";
import { Path } from "../path.mjs";

export class Snake extends Path {
    constructor(start, end, color) {
        let trail = [start];
        let visited = new Set();
        const chaos = 1.5;
        const distance = Math.sqrt((Board.decode(end).x - Board.decode(start).x)**2 + (Board.decode(end).y - Board.decode(start).y)**2);

        function h(n) {
            return chaos*distance*(2*Math.random() - 1) + Math.sqrt((Board.decode(end).x - Board.decode(n).x)**2 + (Board.decode(end).y - Board.decode(n).y)**2);
        }

        let nextNodes = [];

        function next(node) {
            nextNodes = [];
            if (Board.decode(node).x + 1 <= 9) {
                nextNodes.push(Board.right(node));
            }
            if (Board.decode(node).x - 1 >= 0) {
                nextNodes.push(Board.left(node));
            }
            if (Board.decode(node).y + 1 <= 9) {
                nextNodes.push(Board.up(node));
            }
            if (Board.decode(node).y - 1 >= 0) {
                nextNodes.push(Board.down(node));
            }
            visited.add(node);
        } 

        let table = [{node: start, g: 0, h: h(start), f: "", previous: null}];
        table[0].f = table[0].h;
        let Head;

        function pathFound() {
            let found = false;
            for (const i of table) {
                if (i.node == end) {
                    found = true;
                    Head = i;
                    break;
                }
            }
            return found;
        }
        
        let insert;

        let counter = 1;
        while (!pathFound()) {
            let min = Infinity;
            let choose; // Next node chosen to be visited by the algorithm
            for (let i = 0; i < table.length; i++) {
                if (table[i].f < min && !visited.has(table[i].node)) {
                    min = table[i].f;
                    choose = table[i];
                }
            }
            next(choose.node);
            for (const i of nextNodes) {
                insert = {node: i, g: counter, h: h(i), f: "", previous: choose.node};
                insert.f = insert.g + insert.h;
                table.push(insert);
            }
            counter += 1;
        }
        
        function build(head) {
            let body = [head.node];
            let point = head;
            while (point.previous != null) {
                for (const i of table) {
                    if (i.node == point.previous) {
                        point = i;
                        break;
                    }
                }
                body.push(point.node);
            }
            body.reverse();
            let temp = [start];
            for (let i = 1; i < body.length - 1; i++) {
                if (Board.decode(body[i + 1]).x != Board.decode(body[i - 1]).x && Board.decode(body[i + 1]).y != Board.decode(body[i - 1]).y) {
                    temp.push(body[i]);
                }
            }
            body = temp.concat(end);
            return body;
        }

        trail = build(Head);
        super(trail);
        this.start = start;
        this.end = end;
        this.color = color;
    }

    HTML() {
        let face;
        if (Board.decode(this.nodes[1]).x == Board.decode(this.start).x) {
            if (Board.decode(this.nodes[1]).y > Board.decode(this.start).y) {
                face = 180;
            } else if (Board.decode(this.nodes[1]).y < Board.decode(this.start).y) {
                face = 0;
            }
        } else if (Board.decode(this.nodes[1]).y == Board.decode(this.start).y) {
            if (Board.decode(this.nodes[1]).x > Board.decode(this.start).x) {
                face = 270;
            } else if (Board.decode(this.nodes[1]).x < Board.decode(this.start).x) {
                face = 90;
            }
        }
        let HTML = `<image class="sprite" src="./Paths/Snakes/Sprites/${this.color}/${this.color}_head.png" style='rotate: ${face}deg; --pos-x: ${Board.decode(this.start).x}; --pos-y:${Board.decode(this.start).y}'>`;
        let pos = this.start;
        let i = 1;
        let prev, left;

        while (pos != this.end) {
            if (Board.decode(this.nodes[i]).x == Board.decode(this.nodes[i - 1]).x) {
                if (Board.decode(this.nodes[i]).y > Board.decode(pos).y) {
                    pos = Board.up(pos);
                    face = 180;
                } else if (Board.decode(this.nodes[i]).y < Board.decode(pos).y) {
                    pos = Board.down(pos);
                    face = 0;
                }
            } else if (Board.decode(this.nodes[i]).y == Board.decode(this.nodes[i - 1]).y) {
                if (Board.decode(this.nodes[i]).x > Board.decode(pos).x) {
                    pos = Board.right(pos);
                    face = 270;
                } else if (Board.decode(this.nodes[i]).x < Board.decode(pos).x) {
                    pos = Board.left(pos);
                    face = 90;
                }
            }
            if (!(pos == this.start || pos == this.end)) {
                if (this.nodes.includes(pos)) {
                    i += 1;
                    prev = face;
                    if (Board.decode(this.nodes[i]).x == Board.decode(pos).x) {
                        if (Board.decode(this.nodes[i]).y > Board.decode(pos).y) {
                            face = 180;
                        } else if (Board.decode(this.nodes[i]).y < Board.decode(pos).y) {
                            face = 0;
                        }
                    } else if (Board.decode(this.nodes[i]).y == Board.decode(pos).y) {
                        if (Board.decode(this.nodes[i]).x > Board.decode(pos).x) {
                            face = 270;
                        } else if (Board.decode(this.nodes[i]).x < Board.decode(pos).x) {
                            face = 90;
                        }
                    }
                    if (prev - face == 270 || face - prev == 90) {
                        left = 90;
                    } else {
                        left = 0;
                    }
                    HTML += `\n<image class="sprite" src="./Paths/Snakes/Sprites/${this.color}/${this.color}_turn.png" style='rotate: ${face + left}deg; --pos-x: ${Board.decode(pos).x}; --pos-y:${Board.decode(pos).y}'>`;
                } else {
                    HTML += `\n<image class="sprite" src="./Paths/Snakes/Sprites/${this.color}/${this.color}_straight.png" style='rotate: ${face}deg; --pos-x: ${Board.decode(pos).x}; --pos-y:${Board.decode(pos).y}'>`;
                }
            }
        }

        HTML += `\n<image class="sprite" src="./Paths/Snakes/Sprites/${this.color}/${this.color}_tail.png" style='rotate: ${face}deg; --pos-x: ${Board.decode(this.end).x}; --pos-y:${Board.decode(this.end).y}'>`;
        return HTML;
    }

    ease(x) {
        return Math.sqrt(x*(2 - x));
    }
}