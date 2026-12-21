export class Sound {
    constructor(src) {
        this.element = document.createElement("audio");
        this.element.src = src;
        this.element.setAttribute("preload", "auto");
        this.element.style.display = "none";
        document.body.appendChild(this.element);
    }

    play() {
        this.element.currentTime = 0;
        this.element.play();
    }

    stop() {
        this.element.currentTime = 0;
        this.element.pause();
    }
}