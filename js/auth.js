// TypeRush Authentication
const Auth = {
    async signup(email, password) {
        return await supabase.auth.signUp({
            email,
            password
        });
    },

    async login(email, password) {
        return await supabase.auth.signInWithPassword({
            email,
            password
        });
    },

    async logout() {
        return await supabase.auth.signOut();
    },

    async getUser() {
        const { data } = await supabase.auth.getUser();
        return data.user;
    }
};

window.Auth = Auth;
