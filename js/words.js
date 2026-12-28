// TypeRush Word Database

const Words = {
    easy: [
        "apple", "house", "water", "happy", "green",
        "music", "light", "smile", "dream", "table"
    ],

    medium: [
        "computer", "keyboard", "internet", "developer",
        "challenge", "keyboard", "technology", "practice"
    ],

    hard: [
        "programming", "synchronization",
        "configuration", "authentication",
        "development", "cybersecurity"
    ],

    getRandom(difficulty = "medium", count = 20) {
        const list = this[difficulty] || this.medium;

        return Array.from(
            { length: count },
            () => list[Math.floor(Math.random() * list.length)]
        );
    }
};

window.Words = Words;
