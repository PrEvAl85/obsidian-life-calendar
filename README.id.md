# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

# Kalender Hidupku

## Penamaan

1. Di Obsidian: **Setelan → Peranti Komuniti → Penelusuran**.
2. Carilah **My Life Calendar** — dalam katalog plugin menunjukkan ini sebagai nama khusus, bukan sekadar Life Calendar — dan pasang.
3. Aktifkan lampitan dan jika perlu matikan **Mod Pembatas**.

> Pengisian secara tangan (jika lampitan belum terlihat di katalog — contohnya, semasa ulasan):
>
> 1. Muat turun rilis terkini atau bangun daripada sumber (lihat di bawah).
> 2. Salin folder yang mengandungi `main.js`, `manifest.json`, `styles.css` ke vault Anda:
>    `<Vault Anda>/.obsidian/plugins/my-life-calendar/`
> 3. Di Obsidian: **Setelan → Peranti Komuniti → Semak semula lampitan** (atau tempohkan Obsidian), kemudian aktifkan **My Life Calendar**.

### Pelancaran Pertama (onboarding)

Selepas mengaktifkan lampitan, permintaan akan muncul untuk **tarikh lahir** (wajib — daripada ia dibina kalender hidup). Selepas menyimpan, lampitan mencipta foldernya sendiri, supaya tidak pernah bertabrakan dengan not anda:

- `Life Calendar/Jurnal/` — entri harian, fail per hari (`DD.MM.YYYY.md`);
- `Life Calendar/Peristiwa.md` — peristiwa dalam YAML-frontmatter (`tarikh`, `warna`, `judul`);
- `Life Calendar/backup.json` — fail baki JSON (import/eksport).

Semua jalur ditetapkan dalam setelan lampitan.

#### Kemuanan

- **Jom Hidup**: jantung untuk setiap minggu daripada tarikh lahir selama seluruh hayat (default 100 tahun, boleh diubah 50–120).
- **Legenda**: tarikh lahir, tadi, umur (tahun + minggu), bilangan minggu dengan entri.
- **Saran**: menempelkan pada hantung menunjukkan teks minggu tersebut. Untuk minggu dengan entri, akan muncul cadangan interaktif dengan palet warna (8 warna) dan palet sekunder (8 warna) — klik kepada imagi untuk mengubahwarna hantung, klik semula (atau butang ✕) untuk mengulang semula. Penyesuaian boleh disimpan dan segera digunakan.
- **Klik pada hantung**: membuka jendela minggu dengan entri minggu dan peristiwa. Setiap entri mempunyai butang **📄 Buka Fail** — membuka fail hari.
- **Rencana dan hasil tahun**: klik kepada umur di sebelah kiri membuka nota "Rencana untuk tahun", klik pada tahun di kanan membuka "Hasil tahun". Nota disimpan sebagai fail Markdown `YYYY-plan.md` dan `YYYY-hasil.md` di `Life Calendar/Tahun/`; penuh ditandai dengan titik di samping nama.
- **📤 Eksport Cadangan**: mencipta `Life Calendar/backup.json` dengan semua data lampitan: `version`, `birthDate`, `lifespanYears`, `entries`, `events` (JSON yang tepat bagi impor Android- aplikasi BackupManager), plus tambahan kunci yang Android- aplikasi mengabaikan (`ignoreUnknownKeys`): `zones`, `yearNotes` (rencana dan hasil tahun), `custom` (warna dan sekunder minggu) dan `settings` (folder, jalur fail peristiwa dan eksport, bahasa). Impor fail ke aplikasi Android (Profil → cadangan) atau vault Obsidian lain.
- **📥 Impor Cadangan**: memulihkan cadangan sebagai salinan utuh sumber vault — tarikh lahir dan hayat masa, pengaturcaraan (folder, jalur fail, bahasa), entri jurnal, peristiwa, rencana dan hasil tahun, zona dan warna/sekunder minggu semua direproduk dari fail; entri jurnal wujud, peristiwa, nota rencana dan hasil, zona dan warna/sekunder minggu digantikan daripada data cadangan. Cadangan lama tanpa kunci baru (`zones`, `yearNotes`, `custom`, `settings` ) masih didukung: bahagian-bahagian ini tidak akan ditimpa, manakala entri, peristiwa dan tarikh lahir/masa hidup dipulihkan. Berguna apabila memindahkan kalender ke akaun Obsidian baru atau memulih dari eksport Android.

### Zon Hidup (Life Periods)

Zon Hidup membolehkan anda menandai tempoh hidup — sekolah, universitet, kerja, perkahwinan dan sebagainya — garis pelapis pastel ketat sepanjang minggu yang mereka selesaikan, supaya anda boleh dengan segera melihat tahap hidup manakah yang menyentuh setiap minggu.

#### Cara Membuat Zona

1. Buka pemandangan **Life Calendar**.
2. Tekan butang **🎨 Zona** di bilah alat atau jalankan amaran `My Life Calendar: Zona (pembentukan / pengubahsuaian / penghapusan)`.
3. Di dalam jendela "Zona", tekan **➕** (Tambah).
4. Isikan borang:
   - **Nama** — contohnya, "Universiti" (wajib);
   - **Tarikh Mulai** — tarikh tempoh bermula;
   - **Tarikh Berhenti** — tarikh tempoh berakhir (bukan boleh lebih awal dari tarikh bermula);
   - **Warna** — pilih satu daripada 8 warna pastel dari palet.
5. Tekan **Simpan**. Zona akan dipantau di grid sebagai garis penuh: daripada hantung yang menyertai tarikh bermula, hingga hantung dengan tarikh berakhir.

#### Pengubahsuaian dan Penghapusan

- **Pengubahsuaian**: Buka jendela "Zona" dan taip pada barisan Zona — akan terbuka borang dengan campo yang sama.
- **Penghapusan**: di dalam jendela "Zona", tekan **🗑** di samping Zona.

### Macam mana terlihat

- Garis — **penuh penutup** di belakang hantung: tanpa rift antara sel dan antara tahun.
- Pelapis letak pada **lapisan paling bawah** — ubahanwarna atau penyegel hantung sentiasa tidak menyembunyikan zona di bawahnya.
- **Zona yang tumpang tindih**: jika dua zona menutup minggu yang sama, pada permukaan akan menunjukkan warna zona dengan tarikh bermula yang lebih jauh; apabila menempel pada sucha minggu dalam cadangan, semua zona yang tumpang tindih (dengan tempoh tarikh) akan dinyatakan.
- Garis Zona — sekadar **penanda vizual**: ia tidak mencipta entri dan peristiwa.

### Di mana zona disimpan

Zona disimpan dalam pengaturan lampitan. Pada masa **eksport cadangan**, zona disimpan ke `backup.json` dalam kunci `zones` (warna — ARGB, seperti peristiwa). **Impor** menggantikan zona di vault zona dari cadangan. Aplikasi Android mengabaikan kunci `zones`, jadi fail tetap selesa.

### 📜 Halaman (Feed)

Halaman adalah senarai kronologik sempurna semua entri jurnal dari `Life Calendar/Jurnal/`. Berguna untuk melihat sepenuhnya sejarah anda, menemui entri anda berdasarkan teks atau imej dan mengeditnya tanpa perlu membuka fail secara manual.

#### Cara Membuka

1. Buka pemandangan **Life Calendar**.
2. Tekan butang **📜 Halaman** di bilah alat.

#### Kemampuan

- **Pembinaan**: entri dibina mengikut tahun → bulan → hari; setiap hari menunjukkan tarikh dan hari minggu.
- **Pencarian kepada teks**: bidang pencarian menyaring entri menurut kandungan (termasuk menyertai hubungi wiki dan caption imej).
- **Filtr terhadap julat tarikh**: bidang **Daripada** / **Sampai** membatasi julat yang boleh dilihat.
- **Hanya dengan imej**: checkbox memastikan hanya entri mengandungi `![[imej]]`.
- **Penyenggaraan**: pemutar ⬇/⬆ — baharu atau lama.
- **Tindakan dengan entri** (di sudut kanan atas setiap kad):
  - **📄** — buka entri hari (fail `DD.MM.YYYY.md`);
  - **▲ / ▼** — pindahkan entri ke atas/ke bawah dalam hari (mengubah susunan blok di fail hari);
  - **✏️** — sunting tarikh dan teks (termasuk menyertai hubungi wiki dan imej);
  - **🗑** — hapus entri (dengan penyahan).

Entri dirender sebagai Markdown hidup: hubungi wiki boleh diklik dan imej terlihat langsung dalam senarai.

### Pengaturcaraan

- Tarikh lahir
- Tempoh hayat (50–120 tahun)
- Bahasa: auto (bahasa Obsidian) / Rusia / Bahasa Inggeris
- Jurnal, fail peristiwa, jalur fail eksport
- Zona Hidup (pembentukan / pengubahsuaian / penghapusan melalui jendela "Zona")
- Sesenarai semula warna/sekunder hantung

### Pembangunan

Persyaratan: Node.js ≥ 18.

```bash
npm install
npm run dev     # mod saham
npm run build   # pembinaan menghasilkan -> main.js
```

### Menjalankan Projek

Program percuma tanpa iklan, dibangunkan masa yang bebas. Anda boleh menolong melalui:

- ⭐ merangkumi repositori;
- cerita kepada kawan-kawan mengenai projek ini;
- laporkan ralat dan cadangan di Issues.

**Sumbangan Kewangan:**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**Krypto:**

- USDT (TRC20): `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20): `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC: `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON: `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

### Hubungan

- **Telegram:** [GraphiCoreOne](https://t.me/GraphiCoreOne) — soalan, rujukan dan cadangan.

### Lesen

MIT
