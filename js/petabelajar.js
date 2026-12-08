(function () {
    'use strict';

    const P = window.ALPROProgress;
    if (!P) return;

    const TOTAL = P.total;
    const $ = (id) => document.getElementById(id);
    const timeline = $('pb-timeline');
    const cards = Array.from(document.querySelectorAll('#pb-timeline article[data-pos]'));
    if (!timeline || !cards.length) return;

    const el = {
        log: $('journal-log'),
        title: $('journal-title'),
        desc: $('journal-desc'),
        pct: $('progress-pct'),
        bar: $('progress-bar-wrap'),
        fill: $('progress-fill'),
        time: $('progress-time'),
        count: $('progress-count'),
        reset: $('btn-reset'),
        next: $('btn-active-pos')
    };

    // Teks awal jurnal (saat belum ada progres) diambil dari HTML
    const initial = {
        title: el.title.textContent.trim(),
        desc: el.desc.textContent.trim()
    };

    const BADGE_BASE = 'px-3 py-1 rounded-full font-mono text-[11px] font-bold uppercase ';
    const BADGE = {
        done: 'bg-emerald-100 text-emerald-800',
        active: 'bg-sky-100 text-sky-800',
        idle: 'bg-peach text-amber-900',
        idleFinal: 'bg-gold/20 text-gold-dark',
        locked: 'bg-stone-200 text-stone-600'
    };
    const LABEL = {
        done: 'Selesai',
        active: 'Sedang dipelajari',
        idle: 'Belum dimulai',
        idleFinal: 'Belum dimulai',
        locked: 'Terkunci'
    };
    const TOGGLE_BASE = 'toggle-btn px-4 py-2 rounded-full border text-xs font-semibold transition-colors ';
    const TOGGLE_OFF = 'bg-white border-stone-300 text-slate-700 hover:border-gold';
    const TOGGLE_ON = 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700';
    const BUBBLE_DONE = ['!bg-emerald-500', '!border-emerald-600', '!text-white'];

    const pad = (n) => String(n).padStart(2, '0');
    const nameOf = (card) => {
        const h3 = card.querySelector('h3');
        return h3 ? h3.textContent.trim() : 'Pos ' + card.dataset.pos;
    };

    function render() {
        const active = P.activePos();
        const doneCount = P.get().length;
        let remaining = 0;

        cards.forEach((card) => {
            const pos = Number(card.dataset.pos);
            const minutes = Number(card.dataset.menit) || 0;
            const done = P.isDone(pos);
            const locked = !P.isUnlocked(pos);
            if (!done) remaining += minutes;

            const key = done ? 'done'
                : locked ? 'locked'
                : pos === active ? 'active'
                : pos === TOTAL ? 'idleFinal'
                : 'idle';

            const badge = card.querySelector('[data-status]');
            const bubble = card.querySelector('[data-bubble]');
            const toggle = card.querySelector('[data-toggle]');
            const link = card.querySelector('[data-link]');
            const lockedNote = card.querySelector('[data-locked]');

            if (badge) {
                badge.className = BADGE_BASE + BADGE[key];
                badge.textContent = LABEL[key];
            }
            if (bubble) {
                BUBBLE_DONE.forEach((c) => bubble.classList.toggle(c, done));
            }
            if (toggle) {
                toggle.className = TOGGLE_BASE + (done ? TOGGLE_ON : TOGGLE_OFF) + (locked ? ' hidden' : '');
                toggle.textContent = done ? '\u2713 Selesai' : 'Tandai selesai';
                toggle.setAttribute('aria-pressed', String(done));
                toggle.title = done ? 'Klik untuk membatalkan' : '';
            }
            if (link) link.classList.toggle('hidden', locked);
            if (lockedNote) lockedNote.classList.toggle('hidden', !locked);
        });

        // Progress bar
        const pct = Math.round((doneCount / TOTAL) * 100);
        el.pct.textContent = pct + '%';
        el.fill.style.width = pct + '%';
        el.bar.setAttribute('aria-valuenow', String(pct));
        el.count.textContent = doneCount + ' / ' + TOTAL + ' pos selesai';
        el.time.textContent = remaining > 0
            ? 'Est. ' + remaining + ' menit sisa'
            : 'Semua pos selesai';

        // Jurnal pelayaran
        el.log.textContent = 'Jurnal pelayaran log ' + pad(doneCount);
        if (doneCount === 0) {
            el.title.textContent = initial.title;
            el.desc.textContent = initial.desc;
        } else if (active === null) {
            el.title.textContent = 'Tahap ' + TOTAL + ' dari ' + TOTAL + ' \u2013 Ekspedisi Selesai!';
            el.desc.textContent = 'Selamat! Seluruh pos sudah kamu taklukkan. Harta karun logika pemrograman kini menjadi milikmu, Pelaut Algoritma.';
        } else {
            const target = cards.find((c) => Number(c.dataset.pos) === active);
            el.title.textContent = 'Tahap ' + doneCount + ' dari ' + TOTAL + ' \u2013 Berlayar menuju ' + nameOf(target);
            el.desc.textContent = 'Kamu sudah menaklukkan ' + doneCount + ' dari ' + TOTAL +
                ' pos. Lanjutkan pelayaran ke Pos ' + active + ' untuk mengumpulkan kunci algoritma berikutnya.';
        }

        // Tombol "lanjut"
        if (doneCount === 0) {
            el.next.textContent = 'Mulai dari Pos 1 \u2192';
            el.next.setAttribute('href', '#pos-1');
        } else if (active === null) {
            el.next.textContent = 'Lihat semua pos \u2192';
            el.next.setAttribute('href', '#petabelajar');
        } else {
            el.next.textContent = 'Lanjut ke Pos ' + active + ' \u2192';
            el.next.setAttribute('href', '#pos-' + active);
        }
    }

    timeline.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-toggle]');
        if (!btn) return;
        P.toggle(Number(btn.dataset.toggle));
        render();
    });

    el.reset.addEventListener('click', () => {
        if (window.confirm('Reset semua progres belajar? Tindakan ini tidak bisa dibatalkan.')) {
            P.reset();
            render();
        }
    });

    render();
})();
