// TypeRush Notifications Module

const Notifications = {

    show(message, type = "info", duration = 3000) {
        let container = document.getElementById("toast-container");

        if (!container) {
            container = document.createElement("div");
            container.id = "toast-container";
            container.style.cssText = `
                position:fixed;
                top:20px;
                right:20px;
                z-index:99999;
            `;
            document.body.appendChild(container);
        }

        const toast = document.createElement("div");
        toast.textContent = message;

        toast.style.cssText = `
            background:#121a30;
            color:#00f5ff;
            padding:12px 18px;
            margin-bottom:10px;
            border:1px solid #00f5ff;
            border-radius:8px;
            font-family:Arial,sans-serif;
        `;

        container.appendChild(toast);

        setTimeout(() => toast.remove(), duration);
    },

    success(message) {
        this.show(message, "success");
    },

    error(message) {
        this.show(message, "error");
    },

    info(message) {
        this.show(message, "info");
    }
};

window.Notifications = Notifications;
