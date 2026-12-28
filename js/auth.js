
// TypeRush Authentication

const Auth = {
    getClient() {
        const client = window.supabaseClient;

        if (!client) {
            throw new Error(
                "Supabase is not connected. Check js/supabase.js"
            );
        }

        return client;
    },

    async signup(email, password) {
        return await this.getClient().auth.signUp({
            email,
            password
        });
    },

    async login(email, password) {
        return await this.getClient().auth.signInWithPassword({
            email,
            password
        });
    },

    async logout() {
        return await this.getClient().auth.signOut();
    },

    async getUser() {
        const { data, error } =
            await this.getClient().auth.getUser();

        if (error) throw error;

        return data.user;
    }
};

window.Auth = Auth;
