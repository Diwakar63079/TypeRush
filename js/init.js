
// TypeRush Application Initializer

document.addEventListener("DOMContentLoaded", () => {

    console.log("TypeRush is starting...");

    if (!window.supabaseClient) {
        console.error("Supabase connection missing!");
    } else {
        console.log("Supabase client ready!");
    }

    if (window.Auth) {
        console.log("Authentication module ready!");
    }

    if (window.Profile) {
        console.log("Profile module ready!");
    }

    console.log("TypeRush initialization complete!");

});
