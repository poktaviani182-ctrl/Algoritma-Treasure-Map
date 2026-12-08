(function () {
    'use strict';

    if (typeof DATA_TAHAPAN === 'undefined' || !Array.isArray(DATA_TAHAPAN)) return;

    const $ = (id) => document.getElementById(id);
    const stageSelector = $('stage-selector');
    const featuredCard = $('featured-video-card');
    const catalogGrid = $('catalog-grid');
    const catalogStageLabel = $('catalog-stage-label');
    const catalogStageTitle = $('catalog-stage-title');
    const catalogCount = $('catalog-count');
    const searchInput = $('search-input');
    const btnResetSearch = $('btn-reset-search');
    const filterButtons = document.querySelectorAll('.filter-btn');

    let currentStageId = 1;
    let currentFilter = 'all';
    let searchQuery = '';

    const isPlaceholder = (url) => !url || url.startsWith('#');

    const esc = (str) => String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    // 1. Render 6 tombol tahap navigasi
    function renderStages() {
        if (!stageSelector) return;
        stageSelector.innerHTML = DATA_TAHAPAN.map((stage) => {
            const isActive = stage.id === currentStageId;
            return `
                <button type="button" data-stage="${stage.id}"
                    class="text-left p-4 rounded-2xl border transition-all ${
                        isActive
                            ? 'bg-navy text-white border-navy shadow-md -translate-y-0.5'
                            : 'bg-white hover:border-gold border-stone-200/80 shadow-sm hover:-translate-y-0.5'
                    }">
                    <span class="block font-mono text-[10px] font-bold uppercase mb-1 ${isActive ? 'text-sky-300' : 'text-gold-dark'}">${esc(stage.kode)}</span>
                    <h3 class="text-sm font-bold ${isActive ? 'text-white' : 'text-navy'}">${esc(stage.nama)}</h3>
                    <p class="text-xs mt-0.5 line-clamp-1 ${isActive ? 'text-sky-200/80' : 'text-slate-500'}">${esc(stage.subjudul)}</p>
                </button>
            `;
        }).join('');
    }

    // 2. Render Rekomendasi Video Utama & Katalog Materi
    function renderContent() {
        const stage = DATA_TAHAPAN.find((s) => s.id === currentStageId);
        if (!stage) return;

        // Rekomendasi Utama
        if (featuredCard && stage.rekomendasi) {
            const rec = stage.rekomendasi;
            featuredCard.innerHTML = `
                <div class="lg:col-span-8 space-y-3">
                    <div class="flex flex-wrap items-center gap-2.5">
                        <span class="px-3 py-1 rounded-full bg-gold text-navy-dark font-mono text-[11px] font-bold uppercase">Rekomendasi Utama &bull; ${esc(stage.kode)}</span>
                        <span class="font-mono text-xs font-semibold text-slate-600">Channel: ${esc(rec.kreator)}</span>
                    </div>
                    <h2 class="font-sans text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                        ${esc(rec.judul)}
                    </h2>
                    <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
                        ${esc(rec.deskripsi)}
                    </p>
                </div>
                <div class="lg:col-span-4">
                    <a href="${esc(rec.url)}" target="_blank" rel="noopener" class="group block rounded-2xl overflow-hidden border-2 border-navy bg-navy shadow-lg">
                        <div class="aspect-video bg-gradient-to-br from-navy via-navy-dark to-slate-800 grid place-items-center relative">
                            <span class="w-14 h-14 rounded-full bg-gold text-navy-dark flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <span class="material-symbols-outlined text-3xl">play_arrow</span>
                            </span>
                            <span class="absolute bottom-2.5 right-3 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">YouTube &bull; ${esc(rec.kreator)}</span>
                        </div>
                        <div class="py-3 px-4 bg-navy-dark text-center text-xs font-bold text-gold group-hover:bg-gold group-hover:text-navy-dark transition-colors">
                            Tonton di YouTube &rarr;
                        </div>
                    </a>
                </div>
            `;
        }

        // Filter & Pencarian Katalog
        const q = searchQuery.toLowerCase().trim();
        const filtered = stage.materi.filter((item) => {
            const matchType = currentFilter === 'all' || item.tipe === currentFilter;
            const matchQuery = !q ||
                item.judul.toLowerCase().includes(q) ||
                item.fokus.toLowerCase().includes(q) ||
                item.kreator.toLowerCase().includes(q);
            return matchType && matchQuery;
        });

        if (catalogStageLabel) {
            catalogStageLabel.textContent = `GUDANG LOGISTIK ${stage.kode} — ${stage.nama.toUpperCase()}`;
        }
        if (catalogStageTitle) {
            catalogStageTitle.textContent = `Perbekalan ${stage.subjudul}`;
        }
        if (catalogCount) {
            catalogCount.textContent = `Menampilkan ${filtered.length} materi`;
        }

        if (!catalogGrid) return;

        if (filtered.length === 0) {
            catalogGrid.innerHTML = `
                <div class="col-span-full text-center py-12 px-6 rounded-3xl bg-white border border-stone-200/80">
                    <p class="font-semibold text-slate-700 mb-1">Tidak ada materi yang cocok dengan pencarianmu.</p>
                    <p class="text-xs text-slate-500">Coba kata kunci lain atau klik tombol Reset.</p>
                </div>
            `;
            return;
        }

        catalogGrid.innerHTML = filtered.map((item) => {
            const isVideo = item.tipe === 'video';
            const disabled = isPlaceholder(item.url);

            const actionBtn = disabled
                ? `<span class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-stone-200/80 text-stone-500 cursor-not-allowed" title="Link modul segera tersedia">Segera Hadir</span>`
                : `<a href="${esc(item.url)}" target="_blank" rel="noopener"
                      class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                          isVideo
                              ? 'bg-navy hover:bg-navy-light text-white shadow-sm'
                              : 'bg-gold hover:bg-amber-400 text-navy-dark shadow-sm'
                      }">
                       ${isVideo ? 'Tonton Video' : 'Buka Modul'}
                       <span>&rarr;</span>
                   </a>`;

            return `
                <article class="flex flex-col justify-between bg-white rounded-3xl p-6 border ${isVideo ? 'border-stone-200/80' : 'border-gold/40 bg-gradient-to-b from-white to-gold-soft/30'} shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-3.5">
                            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] font-bold ${
                                isVideo ? 'bg-rose-50 text-rose-700' : 'bg-amber-100/80 text-amber-900'
                            }">
                                <span class="material-symbols-outlined text-sm">${isVideo ? 'play_circle' : 'folder_open'}</span>
                                ${isVideo ? 'VIDEO YOUTUBE' : 'MODUL DRIVE'}
                            </span>
                            <span class="font-mono text-[11px] font-semibold text-slate-500">${esc(item.kreator)}</span>
                        </div>

                        <h3 class="font-sans font-bold text-lg text-slate-900 leading-snug mb-2.5">${esc(item.judul)}</h3>
                        <p class="text-sm text-slate-600 leading-relaxed">${esc(item.fokus)}</p>
                    </div>

                    <div class="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                        <span class="font-mono text-[11px] text-slate-400">${isVideo ? 'Gratis &bull; YouTube' : (disabled ? 'Menunggu Link Drive' : 'Google Drive')}</span>
                        ${actionBtn}
                    </div>
                </article>
            `;
        }).join('');
    }

    // Event: Pilih Tahap (pakai event delegation tanpa onclick inline)
    if (stageSelector) {
        stageSelector.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-stage]');
            if (!btn) return;
            currentStageId = Number(btn.dataset.stage);
            renderStages();
            renderContent();
        });
    }

    // Event: Filter Tipe (Semua / Video / Modul)
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            filterButtons.forEach((b) => {
                b.classList.remove('bg-navy', 'text-white', 'shadow-sm');
                b.classList.add('bg-white', 'text-slate-700', 'border', 'border-stone-200');
            });
            btn.classList.remove('bg-white', 'text-slate-700', 'border', 'border-stone-200');
            btn.classList.add('bg-navy', 'text-white', 'shadow-sm');
            renderContent();
        });
    });

    // Event: Pencarian
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderContent();
        });
    }

    if (btnResetSearch) {
        btnResetSearch.addEventListener('click', () => {
            searchQuery = '';
            if (searchInput) searchInput.value = '';
            currentFilter = 'all';
            if (filterButtons[0]) filterButtons[0].click();
        });
    }

    // Event: Salin Kode di Laboratorium
    const btnCopy = $('btn-copy-code');
    const labCode = $('lab-code');
    if (btnCopy && labCode) {
        btnCopy.addEventListener('click', () => {
            navigator.clipboard.writeText(labCode.innerText);
            btnCopy.textContent = 'Tersalin!';
            setTimeout(() => { btnCopy.textContent = 'Salin Kode'; }, 1800);
        });
    }

    // Penanganan tombol Drive Utama di CTA bawah jika masih placeholder "#"
    const mainDriveBtn = document.querySelector('a[href="#LINK-FOLDER-DRIVE-UTAMA"]');
    if (mainDriveBtn) {
        mainDriveBtn.addEventListener('click', (e) => {
            if (isPlaceholder(mainDriveBtn.getAttribute('href'))) {
                e.preventDefault();
                window.alert('Link folder Google Drive utama belum ditautkan.');
            }
        });
    }

    // Inisialisasi awal
    renderStages();
    renderContent();
})();