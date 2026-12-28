// TypeRush Multiplayer Module

const Multiplayer = {

    async createRoom(roomCode, userId) {
        return await supabaseClient
            .from("rooms")
            .insert([{
                room_code: roomCode,
                host_id: userId
            }]);
    },

    async joinRoom(roomCode, userId) {
        return await supabaseClient
            .from("room_players")
            .insert([{
                room_code: roomCode,
                user_id: userId
            }]);
    },

    async getPlayers(roomCode) {
        return await supabaseClient
            .from("room_players")
            .select("*")
            .eq("room_code", roomCode);
    },

    listen(roomCode, callback) {
        return supabaseClient
            .channel("room-" + roomCode)
            .on(
                "postgres_changes",
                {
                    event: "*",
                    schema: "public",
                    table: "room_players",
                    filter: "room_code=eq." + roomCode
                },
                callback
            )
            .subscribe();
    }

};

window.Multiplayer = Multiplayer;
