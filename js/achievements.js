// TypeRush Achievements

const Achievements = {
    list: [
        { id: "first", name: "First Race", wpm: 1 },
        { id: "fast", name: "Speed Racer", wpm: 40 },
        { id: "pro", name: "Typing Pro", wpm: 70 },
        { id: "legend", name: "Typing Legend", wpm: 100 }
    ],

    check(wpm) {
        return this.list.filter(item => wpm >= item.wpm);
    },

    save(wpm) {
        const unlocked = this.check(wpm);
        localStorage.setItem(
            "typerush_achievements",
            JSON.stringify(unlocked)
        );
        return unlocked;
    },

    getSaved() {
        return JSON.parse(
            localStorage.getItem("typerush_achievements") || "[]"
        );
    }
};

window.Achievements = Achievements;
