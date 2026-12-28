
// TypeRush User Profile

const Profile = {

    getClient() {
        if (!window.supabaseClient) {
            throw new Error("Supabase client is not initialized!");
        }

        return window.supabaseClient;
    },

    async get() {
        const { data, error } =
            await this.getClient().auth.getUser();

        if (error) {
            console.error("Profile error:", error);
            return null;
        }

        return data.user || null;
    },

    async update(username) {
        if (!username || !username.trim()) {
            throw new Error("Username is required!");
        }

        const { data, error } =
            await this.getClient().auth.updateUser({
                data: {
                    username: username.trim()
                }
            });

        if (error) {
            console.error("Update error:", error);
            throw error;
        }

        return data.user;
    },

    async logout() {
        const { error } =
            await this.getClient().auth.signOut();

        if (error) throw error;

        return true;
    }

};

window.Profile = Profile;
