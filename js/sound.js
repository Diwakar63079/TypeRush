// TypeRush Sound Effects

const Sound = {
    audioContext: null,

    init() {
        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        if (AudioContext && !this.audioContext) {
            this.audioContext = new AudioContext();
        }
    },

    play(frequency = 600, duration = 100) {
        if (!this.audioContext) this.init();
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        oscillator.frequency.value = frequency;
        oscillator.connect(gain);
        gain.connect(this.audioContext.destination);

        gain.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            this.audioContext.currentTime + duration / 1000
        );

        oscillator.start();
        oscillator.stop(
            this.audioContext.currentTime + duration / 1000
        );
    },

    correct() {
        this.play(700, 80);
    },

    wrong() {
        this.play(200, 120);
    },

    win() {
        this.play(900, 250);
    }
};

window.Sound = Sound;
