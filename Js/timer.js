// TypeRush Timer Module

const Timer = {
    interval: null,
    remaining: 60,

    start(seconds = 60, callback = () => {}) {
        this.stop();
        this.remaining = seconds;

        callback(this.remaining);

        this.interval = setInterval(() => {
            this.remaining--;

            callback(this.remaining);

            if (this.remaining <= 0) {
                this.stop();
            }
        }, 1000);
    },

    stop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    },

    reset(seconds = 60) {
        this.stop();
        this.remaining = seconds;
    }
};

window.Timer = Timer;
