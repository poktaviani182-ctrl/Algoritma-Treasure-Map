(function () {
    'use strict';

    const P = window.ALPROProgress;
    const cards = document.querySelectorAll('#pulau-grid article[data-pos]');
    if (!P || !cards.length) return;

    const active = P.activePos();
    const BADGE_BASE = 'shrink-0 px-3 py-1 rounded-full font-mono text-[11px] font-bold ';

    cards.forEach((card) => {
        const pos = Number(card.dataset.pos);

        // Kartu bisa diklik -> lompat ke pos terkait di Peta Belajar
        const go = () => { window.location.href = 'petabelajar.html#pos-' + pos; };
        card.classList.add('cursor-pointer');
        card.setAttribute('role', 'link');
        card.tabIndex = 0;
        card.addEventListener('click', go);
        card.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });

        if (pos === P.total) return; // kartu "Harta Karun" punya tampilan khusus

        const badge = card.querySelector('span.shrink-0');
        const label = card.querySelector('.border-t span:first-child');
        if (!badge || !label) return;

        if (P.isDone(pos)) {
            badge.className = BADGE_BASE + 'bg-emerald-100 text-emerald-800';
            badge.textContent = 'Selesai';
            label.textContent = 'Sudah Ditaklukkan';
        } else if (pos === active) {
            badge.className = BADGE_BASE + 'bg-sky-100 text-sky-800';
            badge.textContent = 'Sedang Dipelajari';
            label.textContent = 'Pos Berikutnya';
        }
    });
})();
