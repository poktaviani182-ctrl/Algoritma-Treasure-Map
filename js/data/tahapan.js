const DATA_TAHAPAN = [
    {
        id: 1,
        kode: "TAHAP 01",
        nama: "Pelabuhan Awal",
        subjudul: "Konsep & Alur Algoritma",
        rekomendasi: {
            judul: "Cara Kerja Program, Compiler & Alur Eksekusi Kode dari Nol",
            kreator: "Kelas Terbuka",
            deskripsi: "Memahami perjalanan kode sumber dari tulisan manusia menjadi bahasa mesin yang dieksekusi komputer secara runtut.",
            url: "https://youtu.be/Wzxknjyd3hE?si=v-hCb4MU5RkI9fCl"
        },
        materi: [
            {
                tipe: "video",
                kreator: "Kelas Terbuka",
                judul: "Apa itu Pemrograman & Cara Kerja Compiler C++",
                fokus: "Fokus pada perbedaan source code dan machine code serta alur kompilasi.",
                url: "https://youtu.be/Wzxknjyd3hE?si=v58RjOZyIb08IewJ"
            },
            {
                tipe: "video",
                kreator: "Petani Kode",
                judul: "Pengenalan Bahasa Pemrograman C untuk Pemula",
                fokus: "Fokus pada persiapan instalasi teks editor/IDE dan membuat file .c pertama.",
                url: "https://www.youtube.com/results?search_query=Petani+Kode+Pengenalan+Bahasa+Pemrograman+C"
            },
            {
                tipe: "video",
                kreator: "Jagat Koding",
                judul: "Konsep Dasar Algoritma: Input, Proses, dan Output",
                fokus: "Fokus pada cara memecah masalah menjadi urutan langkah logis.",
                url: "https://youtu.be/0sFh-rALd2Q?si=l3pxGYvutYjGhIlt"
            },
            {
                tipe: "video",
                kreator: "Kelas Terbuka",
                judul: "Memahami Struktur Dasar Program & Preprocessing Directive",
                fokus: "Fokus pada fungsi #include <stdio.h>, int main(), dan return 0.",
                url: "https://youtu.be/H2sAAx3asZE?si=rXIOx1JiM1H4kqdI"
            },
            {
                tipe: "video",
                kreator: "Petani Kode",
                judul: "Fungsi Input dan Output Dasar (printf dan scanf)",
                fokus: "Fokus pada cara menampilkan teks dan menangkap input pengguna dari keyboard.",
                url: "https://www.youtube.com/results?search_query=Petani+Kode+Fungsi+Input+Output+printf+scanf+C"
            },
            {
                tipe: "modul",
                kreator: "Modul Drive • Bab 01",
                judul: "Modul 01: Pengantar Logika Komputasi & Flowchart",
                fokus: "Ringkasan simbol diagram alir, pseudocode, dan penyusunan algoritma sekuensial",
                url: "#LINK-DRIVE-MODUL-01"
            }
        ]
    },
    {
        id: 2,
        kode: "TAHAP 02",
        nama: "Pulau Variabel",
        subjudul: "Tipe Data & Variabel",
        rekomendasi: {
            judul: "Membedah Tipe Data dan Alokasi Memori dengan Analogi Peti Muatan Kapal",
            kreator: "Kelas Terbuka",
            deskripsi: "Visualisasi bagaimana komputer menyediakan ruang di memori RAM untuk menyimpan berbagai jenis nilai dan data.",
            url: "https://youtu.be/Ei3nBpyTtew?si=DNIkOdZ8DS7_gds-"
        },
        materi: [
            {
                tipe: "video",
                kreator: "Kelas Terbuka",
                judul: "Pengenalan Variabel & Cara Deklarasi di Memori",
                fokus: "Fokus pada bagaimana RAM menyimpan nilai variabel pada alamat memori.",
                url: "https://youtu.be/vnYWr7jFl5M?si=9SWkzk61NyUlcL3C"
            },
            {
                tipe: "video",
                kreator: "Petani Kode",
                judul: "Mengenal Variabel, Konstanta, dan Tipe Data Bahasa C",
                fokus: "Fokus pada perbedaan const vs variabel biasa serta penggunaan format specifier (%d, %f, %c).",
                url: "https://www.youtube.com/results?search_query=Petani+Kode+Variabel+Konstanta+Tipe+Data+Bahasa+C"
            },
            {
                tipe: "video",
                kreator: "Jagat Koding",
                judul: "Tipe Data Fundamental (int, float, char, double)",
                fokus: "Fokus pada perbandingan bilangan bulat, desimal, dan karakter tunggal.",
                url: "https://youtu.be/zbSzPA9xTLo?si=H4VjGbwYmYTKa5PR"
            },
            {
                tipe: "video",
                kreator: "Kelas Terbuka",
                judul: "Operator Aritmatika dan Urutan Eksekusi Matematika",
                fokus: "Fokus pada penggunaan +, -, *, /, sisa bagi (%), dan prioritas tanda kurung.",
                url: "https://youtu.be/bxNqTu4N-Is?si=zFq7FkGO2QuMHDGG"
            },
            {
                tipe: "video",
                kreator: "Petani Kode",
                judul: "Operator Penugasan, Pembanding, dan Logika Dasar",
                fokus: "Fokus pada operator =, +=, ==, !=, <, >, serta && dan ||.",
                url: "https://www.youtube.com/results?search_query=Petani+Kode+Operator+Penugasan+Pembanding+Logika+C"
            },
            {
                tipe: "modul",
                kreator: "Modul Drive • Bab 02",
                judul: "Modul 02: Tabel Tipe Data & Format Specifier Bahasa C",
                fokus: "Panduan lengkap ukuran memori, jangkauan nilai, dan aturan penamaan variabel",
                url: "#LINK-DRIVE-MODUL-02"
            }
        ]
    },
    {
        id: 3,
        kode: "TAHAP 03",
        nama: "Persimpangan",
        subjudul: "Kondisional If–Else",
        rekomendasi: {
            judul: "Menentukan Arah Kompas: Logika Percabangan If-Else dan Switch-Case",
            kreator: "Kelas Terbuka",
            deskripsi: "Membuat program mampu mengambil keputusan cerdas berdasarkan kondisi dan syarat logika yang terpenuhi.",
            url: "https://youtu.be/HLVPLIhP_SA?si=t4AvXszPmUrPAUKL"
        },
        materi: [
            {
                tipe: "video",
                kreator: "Kelas Terbuka",
                judul: "Konsep Logika Boolean & Pengenalan if Statement",
                fokus: "Fokus pada evaluasi kondisi bernilai benar (true / 1) dan salah (false / 0).",
                url: "https://youtu.be/6dAAX5B85PM?si=mQfojjRZJnUPpb8b"
            },
            {
                tipe: "video",
                kreator: "Petani Kode",
                judul: "Belajar Percabangan if, else if, dan else pada Bahasa C",
                fokus: "Fokus pada penulisan struktur percabangan berantai untuk banyak syarat.",
                url: "https://www.youtube.com/results?search_query=Petani+Kode+Percabangan+if+else+if+else+Bahasa+C"
            },
            {
                tipe: "video",
                kreator: "Jagat Koding",
                judul: "Tutorial Percabangan Bertingkat (Nested If)",
                fokus: "Fokus pada cara menaruh blok if di dalam blok if lainnya secara rapi.",
                url: "https://youtu.be/VSL19lCLqHk?si=6V9uyVuHkKH4KR4K"
            },
            {
                tipe: "video",
                kreator: "Kelas Terbuka",
                judul: "Penggunaan switch case untuk Banyak Pilihan",
                fokus: "Fokus pada pembuatan menu pilihan dan fungsi perintah break.",
                url: "https://youtu.be/u5DpGWeVSG8?si=NGiV7nHYsjzJX3rK"
            },
            {
                tipe: "video",
                kreator: "Petani Kode",
                judul: "Operator Ternary dan Kombinasi Logika && / ||",
                fokus: "Fokus pada penyederhanaan kondisi satu baris (kondisi ? benar : salah).",
                url: "https://www.youtube.com/results?search_query=Petani+Kode+Operator+Ternary+Bahasa+C"
            },
            {
                tipe: "modul",
                kreator: "Modul Drive • Bab 03",
                judul: "Modul 03: Struktur Keputusan If-Else & Nested If",
                fokus: "Diagram alur percabangan tunggal, majemuk, dan bersarang beserta contoh kasus",
                url: "#LINK-DRIVE-MODUL-03"
            }
        ]
    },
    {
        id: 4,
        kode: "TAHAP 04",
        nama: "Laut Berulang",
        subjudul: "Perulangan For, While & Do-While",
        rekomendasi: {
            judul: "Mengendalikan Arus Perulangan: For, While, dan Do-While Tanpa Infinite Loop",
            kreator: "Kelas Terbuka",
            deskripsi: "Menjalankan tugas berulang secara otomatis dan efisien tanpa terjebak dalam putaran tanpa henti.",
            url: "https://www.youtube.com/results?search_query=Kelas+Terbuka+For+Loop+While+Loop+Do+While"
        },
        materi: [
            {
                tipe: "video",
                kreator: "Kelas Terbuka",
                judul: "Konsep Dasar Perulangan & Cara Kerja while Loop",
                fokus: "Fokus pada pengecekan kondisi di awal sebelum blok perulangan dijalankan.",
                url: "https://www.youtube.com/results?search_query=Kelas+Terbuka+While+Loop"
            },
            {
                tipe: "video",
                kreator: "Petani Kode",
                judul: "Memahami Perulangan do-while pada Bahasa C",
                fokus: "Fokus pada perulangan yang pasti berjalan minimal satu kali sebelum mengecek syarat.",
                url: "https://www.youtube.com/results?search_query=Petani+Kode+Perulangan+do+while+Bahasa+C"
            },
            {
                tipe: "video",
                kreator: "Jagat Koding",
                judul: "Tutorial Perulangan Terhitung Menggunakan for Loop",
                fokus: "Fokus pada tiga komponen utama for (inisialisasi, kondisi, dan increment/decrement).",
                url: "https://www.youtube.com/results?search_query=Jagat+Koding+Perulangan+for+Loop"
            },
            {
                tipe: "video",
                kreator: "Kelas Terbuka",
                judul: "Pengendalian Alur Loop dengan break dan continue",
                fokus: "Fokus pada cara menghentikan paksa loop atau melewati satu iterasi tertentu.",
                url: "https://www.youtube.com/results?search_query=Kelas+Terbuka+Break+dan+Continue"
            },
            {
                tipe: "video",
                kreator: "Petani Kode",
                judul: "Perulangan Bersarang (Nested Loop) dan Pola Dasar",
                fokus: "Fokus pada penggunaan loop baris dan kolom untuk membentuk pola bintang/matriks.",
                url: "https://www.youtube.com/results?search_query=Petani+Kode+Perulangan+Bersarang+Nested+Loop+C"
            },
            {
                tipe: "modul",
                kreator: "Modul Drive • Bab 04",
                judul: "Modul 04: Perbandingan For, While, dan Do-While",
                fokus: "Kapan memakai tiap jenis loop serta cara mencegah infinite loop",
                url: "#LINK-DRIVE-MODUL-04"
            }
        ]
    },
    {
        id: 5,
        kode: "TAHAP 05",
        nama: "Benteng Larik",
        subjudul: "Array 1D & Multidimensi",
        rekomendasi: {
            judul: "Visualisasi Memori Berderet: Cara Kerja Array dan Indeks Mulai dari Nol",
            kreator: "Kelas Terbuka",
            deskripsi: "Menyimpan ratusan data sejenis dalam satu struktur terindeks yang rapi dan mudah diolah dengan perulangan.",
            url: "https://www.youtube.com/results?search_query=Kelas+Terbuka+Pendahuluan+Array"
        },
        materi: [
            {
                tipe: "video",
                kreator: "Kelas Terbuka",
                judul: "Pendahuluan Array & Cara Kerja Indeks Mulai dari Nol",
                fokus: "Fokus pada konsep menyimpan banyak data sejenis dalam satu nama variabel.",
                url: "https://www.youtube.com/results?search_query=Kelas+Terbuka+Pendahuluan+Array+Indeks+Nol"
            },
            {
                tipe: "video",
                kreator: "Petani Kode",
                judul: "Mengenal Struktur Data Array 1 Dimensi pada Bahasa C",
                fokus: "Fokus pada cara deklarasi kapasitas array, mengisi nilai, dan membaca elemen tertentu.",
                url: "https://www.youtube.com/results?search_query=Petani+Kode+Array+1+Dimensi+Bahasa+C"
            },
            {
                tipe: "video",
                kreator: "Jagat Koding",
                judul: "Mengisi dan Menampilkan Elemen Array dengan Loop for",
                fokus: "Fokus pada otomatisasi input dan cetak puluhan elemen array menggunakan perulangan.",
                url: "https://www.youtube.com/results?search_query=Jagat+Koding+Mengisi+Menampilkan+Array+dengan+For"
            },
            {
                tipe: "video",
                kreator: "Kelas Terbuka",
                judul: "Pengenalan Array Multidimensi (Matriks 2 Dimensi)",
                fokus: "Fokus pada pembacaan indeks baris dan kolom (array[baris][kolom]).",
                url: "https://www.youtube.com/results?search_query=Kelas+Terbuka+Array+Multidimensi+2+Dimensi"
            },
            {
                tipe: "video",
                kreator: "Petani Kode",
                judul: "Studi Kasus Pencarian dan Perhitungan Rata-rata Data Array",
                fokus: "Fokus pada algoritma mencari nilai maksimum, minimum, dan rata-rata nilai.",
                url: "https://www.youtube.com/results?search_query=Petani+Kode+Studi+Kasus+Array+Rata+rata+C"
            },
            {
                tipe: "modul",
                kreator: "Modul Drive • Bab 05",
                judul: "Modul 05: Konsep Larik (Array) & Manipulasi Indeks",
                fokus: "Visualisasi alamat memori berderet dan cara menghindari kesalahan index out of bounds",
                url: "#LINK-DRIVE-MODUL-05"
            }
        ]
    },
    {
        id: 6,
        kode: "TAHAP 06",
        nama: "Harta Karun",
        subjudul: "Fungsi & Rekursif",
        rekomendasi: {
            judul: "Memecah Kode Menjadi Modul Rapi dengan Fungsi, Parameter, dan Rekursi",
            kreator: "Kelas Terbuka",
            deskripsi: "Puncak ekspedisi: merancang program berskala besar yang bersih, modular, dan dapat memanggil dirinya sendiri secara elegan.",
            url: "https://www.youtube.com/results?search_query=Kelas+Terbuka+Pengenalan+Fungsi+dan+Rekursi"
        },
        materi: [
            {
                tipe: "video",
                kreator: "Kelas Terbuka",
                judul: "Pengenalan Fungsi: Memecah Kode Jadi Blok Modular",
                fokus: "Fokus pada manfaat memisahkan logika program ke luar fungsi main().",
                url: "https://www.youtube.com/results?search_query=Kelas+Terbuka+Pengenalan+Fungsi+Modular"
            },
            {
                tipe: "video",
                kreator: "Petani Kode",
                judul: "Perbedaan Prosedur (void) dan Fungsi Nilai Balik (return)",
                fokus: "Fokus pada kapan fungsi hanya mencetak output dan kapan harus mengembalikan hasil perhitungan.",
                url: "https://www.youtube.com/results?search_query=Petani+Kode+Fungsi+void+dan+return+Bahasa+C"
            },
            {
                tipe: "video",
                kreator: "Jagat Koding",
                judul: "Penggunaan Parameter dan Argumen pada Fungsi Bahasa C",
                fokus: "Fokus pada pengiriman nilai masukan ke dalam fungsi.",
                url: "https://www.youtube.com/results?search_query=Jagat+Koding+Parameter+dan+Argumen+Fungsi+C"
            },
            {
                tipe: "video",
                kreator: "Kelas Terbuka",
                judul: "Konsep Ruang Lingkup Variabel (Local vs Global Scope)",
                fokus: "Fokus pada batas akses variabel di dalam fungsi vs di luar fungsi.",
                url: "https://www.youtube.com/results?search_query=Kelas+Terbuka+Local+vs+Global+Scope"
            },
            {
                tipe: "video",
                kreator: "Petani Kode",
                judul: "Memahami Fungsi Rekursif dan Kondisi Berhenti (Base Case)",
                fokus: "Fokus pada fungsi yang memanggil dirinya sendiri (contoh kasus faktorial) beserta syarat berhentinya.",
                url: "https://www.youtube.com/results?search_query=Petani+Kode+Fungsi+Rekursif+Bahasa+C"
            },
            {
                tipe: "modul",
                kreator: "Modul Drive • Bab 06",
                judul: "Modul 06: Pemrograman Modular, Void, Return & Scope Variabel",
                fokus: "Struktur prototipe fungsi, passing parameter, serta manajemen variabel lokal/global",
                url: "#LINK-DRIVE-MODUL-06"
            }
        ]
    }
];
