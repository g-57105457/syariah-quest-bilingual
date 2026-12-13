# SYARIAH QUEST — Portal Pembelajaran Dwibahasa

Portal pembelajaran interaktif Pendidikan Syariah dalam **Bahasa Melayu dan Bahasa Arab**. Projek ini menggunakan HTML, CSS dan JavaScript biasa tanpa framework atau pemasangan dependency.

## Kandungan portal

1. الطهارة والوضوء — Bersuci dan Wuduk
2. الصلاة — Solat
3. الصيام — Puasa
4. الزكاة — Zakat
5. الحج والعمرة — Haji dan Umrah
6. أساسيات الفقه الإسلامي — Asas Fiqh Islam
7. الأخلاق والآداب — Akhlak dan Adab

## Ciri-ciri

- Tukar bahasa Melayu / Arab.
- Susun atur RTL automatik untuk Bahasa Arab.
- Reka bentuk responsif untuk telefon, tablet dan komputer.
- Nota pembelajaran dwibahasa.
- Kuiz interaktif bagi setiap modul.
- Markah, lencana dan rekod kemajuan.
- Kemajuan disimpan dalam `localStorage` pada pelayar pengguna.
- Tiada backend atau akaun murid diperlukan.

## Cara menjalankan secara tempatan

1. Muat turun atau clone repository.
2. Buka `index.html` menggunakan pelayar web.
3. Untuk pembangunan, disarankan menggunakan Live Server atau pelayan web tempatan.

## Cara menerbitkan menggunakan GitHub Pages

1. Cipta repository baharu di GitHub, contohnya `syariah-quest-bilingual`.
2. Muat naik semua kandungan projek dengan mengekalkan struktur folder.
3. Pastikan `index.html` berada di root repository.
4. Buka **Settings → Pages**.
5. Di bawah **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/ (root)`.
7. Klik **Save** dan tunggu proses deployment selesai.
8. Pautan laman akan dipaparkan di bahagian GitHub Pages.

Pautan lazim:
`https://USERNAME.github.io/syariah-quest-bilingual/`

Gantikan `USERNAME` dengan nama pengguna GitHub anda.

## Struktur fail

```text
syariah-quest-bilingual/
├── index.html
├── README.md
├── LICENSE
└── assets/
    ├── css/
    │   └── styles.css
    └── js/
        ├── content.js
        └── app.js
```

## Mengubah kandungan

- Kandungan modul dan soalan kuiz: `assets/js/content.js`
- Fungsi bahasa, markah dan kemajuan: `assets/js/app.js`
- Reka bentuk: `assets/css/styles.css`
- Struktur laman: `index.html`

Setiap modul mempunyai teks `ms` (Bahasa Melayu) dan `ar` (Bahasa Arab). Untuk menambah modul, tambah satu objek baharu dalam senarai `modules` di `content.js`.

## Nota akademik

Bahan ini ialah prototaip pendidikan dan bahan ulang kaji asas, bukan fatwa atau pengganti pengajaran guru. Kandungan fiqh hendaklah disemak dan disesuaikan dengan kurikulum, tahap murid, mazhab dan rujukan pihak berautoriti yang digunakan oleh sekolah. Perincian zakat hendaklah disemak dengan pihak berkuasa zakat negeri.

## Privasi dan penyimpanan

Kemajuan disimpan dalam storan setempat (`localStorage`) pelayar pada peranti pengguna. Data tidak dihantar ke server dan tidak diselaraskan antara peranti. Memadam data pelayar boleh menghilangkan rekod kemajuan.

## Lesen

Lihat fail `LICENSE`.
