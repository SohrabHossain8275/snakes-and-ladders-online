import { Board } from "../board.mjs";
import { Sound } from "../Sounds/sound.mjs";

export class Player {
    walk = [new Sound("../Sounds/Walk/walk1.ogg"), new Sound("../Sounds/Walk/walk2.ogg"), new Sound("../Sounds/Walk/walk3.ogg"), new Sound("../Sounds/Walk/walk4.ogg")]
    swallow = new Sound("../Sounds/snake_swallow.mp3")
    climb = new Sound("../Sounds/ladder_climb.mp3");
    tada = new Sound("../Sounds/win.mp3");

    constructor(number, name) {
        this.pos = 1;
        this.number = number;
        this.anim = null;
        this.cancelled = false;
        this.name = name;
    }

    get body() {
        return document.getElementById(`player${this.number}`);
    }

    traverse(path, duration) {
        this.cancelled = false;
        return new Promise((resolve) => {
            if (this.anim) {
                clearInterval(this.anim);
            }

            let time = 0;
            
            const fps = 60;
            const intervalMs = 1000 / fps;
            const timeStepPerFrame = intervalMs / (duration * 1000);
            if (path.constructor.name == "Snake") {
                this.swallow.play();
            } else if (path.constructor.name == "Ladder") {
                this.climb.play();
            } else {
                this.walk[Math.floor(Math.random()*4)].play();
            }
            this.anim = setInterval(() => {
                time += timeStepPerFrame;

                if (time >= 1 || this.cancelled) {
                    this.body.style.setProperty('--pos-x', Board.decode(path.nodes[path.nodes.length - 1]).x);
                    this.body.style.setProperty('--pos-y', Board.decode(path.nodes[path.nodes.length - 1]).y);
                    clearInterval(this.anim);
                    this.anim = null;
                    this.pos = path.nodes[path.nodes.length - 1]; 
                    this.body.src = `./Players/Player ${this.number}/idle${this.number}.png`;
                    resolve();
                } else {
                    const currentPos = path.piecewise(path.ease(time));
                    this.body.style.setProperty('--pos-x', currentPos.x);
                    this.body.style.setProperty('--pos-y', currentPos.y);
                    if (path.constructor.name == "Snake") {
                        this.body.src = `./Players/Player ${this.number}/scared${this.number}.png`;
                    } else if (path.constructor.name == "Ladder") {
                        this.body.src = `./Players/Player ${this.number}/happy${this.number}.png`;
                    } else {
                        if (path.derivative(time).x > 0) {
                            this.body.src = `./Players/Player ${this.number}/right${this.number}.png`;
                        } else if (path.derivative(time).x < 0) {
                            this.body.src = `./Players/Player ${this.number}/left${this.number}.png`;
                        } else {
                            this.body.src = `./Players/Player ${this.number}/up${this.number}.png`;
                        }
                    }
                }
            }, intervalMs);
        });
    }

    stopAnimation() {
        this.cancelled = true;
        this.pos = 1;
        this.body.style.setProperty('--pos-x', 0);
        this.body.style.setProperty('--pos-y', 0);
        this.body.src = `./Players/Player ${this.number}/idle${this.number}.png`;
        if (this.anim) {
            clearInterval(this.anim);
            this.anim = null;
        }
        for (const i of this.walk) {
            i.stop();
        }
        this.climb.stop();
        this.swallow.stop();
        this.tada.stop();
        this.body.style.display = "";
    }

    win() {
        return new Promise((resolve) => {
            const despawn = () => {
                this.body.style.display = "none";
                resolve();
            }
            this.tada.play();
            this.body.src = `./Players/Player ${this.number}/win${this.number}.png`;
            setTimeout(despawn, 1000);
        });
    }

    lose() {
        this.body.src = `./Players/Player ${this.number}/sad${this.number}.png`;
    }
}