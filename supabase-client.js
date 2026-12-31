(function () {
    "use strict";

    window.workavailableSupabase = null;

    function initializeSupabase() {
        if (!window.SUPABASE_CONFIG ||
            !window.SUPABASE_CONFIG.url ||
            !window.SUPABASE_CONFIG.key ||
            !window.supabase) {

            console.error("Supabase bağlantı bilgileri eksik.");
            return;
        }

        window.workavailableSupabase = window.supabase.createClient(
            window.SUPABASE_CONFIG.url,
            window.SUPABASE_CONFIG.key
        );

        console.log("Supabase istemcisi hazır.");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeSupabase);
    } else {
        initializeSupabase();
    }
})();
