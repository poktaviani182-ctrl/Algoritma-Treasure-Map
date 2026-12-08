(function () {
    'use strict';

    const KEY = 'alpro-progress-v1';
    const TOTAL = 6;
    let state = [];

    function sanitize(list) {
        const clean = Array.from(new Set(list))
            .filter((n) => Number.isInteger(n) && n >= 1 && n <= TOTAL)
            .sort((a, b) => a - b);
        // Pos terakhir tidak boleh "selesai" kalau pos sebelumnya belum semua selesai
        const allBefore = Array.from({ length: TOTAL - 1 }, (_, i) => i + 1)
            .every((n) => clean.includes(n));
        return allBefore ? clean : clean.filter((n) => n !== TOTAL);
    }

    function load() {
        try {
            const raw = window.localStorage.getItem(KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? sanitize(parsed) : [];
        } catch (e) {
            return []; // localStorage diblokir / data rusak
        }
    }

    function save() {
        try {
            window.localStorage.setItem(KEY, JSON.stringify(state));
        } catch (e) {
            /* tetap jalan di memori kalau penyimpanan gagal */
        }
    }

    state = load();

    window.ALPROProgress = {
        total: TOTAL,
        get: () => state.slice(),
        isDone: (pos) => state.includes(pos),
        isUnlocked: (pos) => pos < TOTAL || state.filter((n) => n < TOTAL).length === TOTAL - 1,
        // Pos pertama yang belum selesai; null kalau semuanya sudah selesai
        activePos() {
            for (let i = 1; i <= TOTAL; i++) {
                if (!state.includes(i)) return i;
            }
            return null;
        },
        toggle(pos) {
            if (!this.isUnlocked(pos)) return false;
            if (state.includes(pos)) {
                state = state.filter((n) => n !== pos);
            } else {
                state = state.concat(pos);
            }
            state = sanitize(state);
            save();
            return true;
        },
        reset() {
            state = [];
            save();
        }
    };
})();
