// TypeRush Utility Functions

const Utils = {

    randomId(length = 8) {
        return Math.random().toString(36).substring(2, 2 + length);
    },

    formatTime(seconds) {
        const min = Math.floor(seconds / 60);
        const sec = seconds % 60;

        return `${min}:${String(sec).padStart(2, "0")}`;
    },

    shuffle(array) {
        return [...array].sort(() => Math.random() - 0.5);
    },

    escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    },

    randomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

};

window.Utils = Utils;
