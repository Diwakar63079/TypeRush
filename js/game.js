// TypeRush Game Engine

const Game = {
    startTime: null,
    endTime: null,
    totalTyped: 0,
    correctTyped: 0,

    start() {
        this.startTime = Date.now();
        this.endTime = null;
        this.totalTyped = 0;
        this.correctTyped = 0;

        console.log("TypeRush game started!");
    },

    calculateWPM() {
        if (!this.startTime) return 0;

        const elapsed = (Date.now() - this.startTime) / 60000;

        if (elapsed <= 0) return 0;

        return Math.round((this.correctTyped / 5) / elapsed);
    },

    calculateAccuracy() {
        if (this.totalTyped === 0) return 100;

        return Math.round(
            (this.correctTyped / this.totalTyped) * 100
        );
    },

    addCharacter(isCorrect) {
        this.totalTyped++;

        if (isCorrect) {
            this.correctTyped++;
        }
    },

    finish() {
        this.endTime = Date.now();

        return {
            wpm: this.calculateWPM(),
            accuracy: this.calculateAccuracy()
        };
    },

    reset() {
        this.startTime = null;
        this.endTime = null;
        this.totalTyped = 0;
        this.correctTyped = 0;
    }
};

window.Game = Game;
