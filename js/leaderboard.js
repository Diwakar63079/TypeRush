// TypeRush Leaderboard Module

const Leaderboard = {

    async getTopPlayers(limit = 10) {
        const { data, error } = await supabaseClient
            .from("leaderboard")
            .select("*")
            .order("wpm", { ascending: false })
            .limit(limit);

        if (error) {
            console.error(error);
            return [];
        }

        return data;
    },

    async addScore(userId, wpm, accuracy) {
        return await supabaseClient
            .from("leaderboard")
            .insert([{
                user_id: userId,
                wpm: wpm,
                accuracy: accuracy
            }]);
    }

};

window.Leaderboard = Leaderboard;
