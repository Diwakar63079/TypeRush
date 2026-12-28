// TypeRush Main Initialization

document.addEventListener("DOMContentLoaded", () => {

    console.log("🚀 TypeRush Initialized!");

    // Initialize settings
    if (window.Settings) {
        console.log("Settings loaded");
    }

    // Initialize sound
    if (window.Sound) {
        console.log("Sound module ready");
    }

    // Initialize game
    if (window.Game) {
        console.log("Game engine ready");
    }

    // Initialize notifications
    if (window.Notifications) {
        console.log("Notifications ready");
    }

    // Application ready
    window.TypeRush = {
        version: "2.0",
        ready: true
    };

    console.log("TypeRush is ready!");
});
