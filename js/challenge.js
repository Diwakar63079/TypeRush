// TypeRush Challenge Module

const Challenge = {
    dailyTarget: 40,

    check(wpm) {
        return {
            completed: wpm >= this.dailyTarget,
            target: this.dailyTarget,
            current: wpm
        };
    },

    setTarget(wpm) {
        this.dailyTarget = wpm;
    }
};

window.Challenge = Challenge;
