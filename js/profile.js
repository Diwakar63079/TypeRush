// TypeRush User Profile

const Profile = {

    async get() {
        const { data: { user }, error } =
            await supabaseClient.auth.getUser();

        if (error || !user) return null;

        return user;
    },

    async update(username) {
        const { data, error } = await supabaseClient.auth.updateUser({
            data: {
                username: username
            }
        });

        if (error) {
            console.error(error);
            return null;
        }

        return data.user;
    },

    async logout() {
        return await supabaseClient.auth.signOut();
    }

};

window.Profile = Profile;
