// TypeRush Settings Module

const Settings = {
    defaults: {
        difficulty: "medium",
        duration: 60,
        sound: true,
        theme: "cyberpunk"
    },

    get(key) {
        const saved = localStorage.getItem("typerush_settings");
        const settings = saved
            ? JSON.parse(saved)
            : this.defaults;

        return settings[key];
    },

    set(key, value) {
        const saved = localStorage.getItem("typerush_settings");
        const settings = saved
            ? JSON.parse(saved)
            : { ...this.defaults };

        settings[key] = value;

        localStorage.setItem(
            "typerush_settings",
            JSON.stringify(settings)
        );
    },

    reset() {
        localStorage.setItem(
            "typerush_settings",
            JSON.stringify(this.defaults)
        );
    }
};

window.Settings = Settings;
