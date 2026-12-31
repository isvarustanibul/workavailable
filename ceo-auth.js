(function () {
    "use strict";

    window.verifyCEOLogin = async function (email, password) {
        const client = window.workavailableSupabase;

        if (!client) {
            return {
                success: false,
                message: "Supabase bağlantısı hazır değil."
            };
        }

        const { data, error } = await client.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error || !data.user) {
            return {
                success: false,
                message: error ? error.message : "Kullanıcı bilgisi alınamadı."
            };
        }

        const { data: staff, error: staffError } = await client
            .from("staff_accounts")
            .select("role,status")
            .eq("user_id", data.user.id)
            .single();

        if (staffError ||
            !staff ||
            staff.role !== "ceo" ||
            staff.status !== "active") {

            await client.auth.signOut();

            return {
                success: false,
                message: "CEO erişim yetkisi bulunamadı."
            };
        }

        return {
            success: true,
            message: "CEO doğrulaması başarılı."
        };
    };
})();



