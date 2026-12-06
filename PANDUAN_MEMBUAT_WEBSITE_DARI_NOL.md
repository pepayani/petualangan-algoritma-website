# Panduan Membuat Website Petualangan Algoritma dari Nol

Panduan ini membantu kamu memahami struktur, tampilan, dan interaksi website Petualangan Algoritma. Dengan mempelajari setiap bagian, kamu dapat melakukan perubahan, menguji hasil, dan menjelaskan kode yang digunakan.

Website menggunakan tiga teknologi dasar:

- **HTML** untuk kerangka dan isi halaman.
- **CSS** untuk warna, ukuran, jarak, dan tata letak.
- **JavaScript** untuk tombol demonstrasi, kuis, serta rangkuman pengamatan.

Tidak menggunakan database, login, atau framework karena belum diperlukan untuk proyek ini.

## A. Siapkan alat dan folder kerja

1. Pasang Visual Studio Code dari https://code.visualstudio.com/.
2. Buat folder baru di laptop dengan nama `Petualangan-Algoritma`.
3. Buka Visual Studio Code, pilih **File → Open Folder**, lalu pilih folder tersebut.
4. Di panel Explorer, buat tiga file: `index.html`, `style.css`, dan `script.js`.
5. Simpan pekerjaan secara berkala dengan `Ctrl + S`.

Fungsi masing-masing file:

| File | Tugas |
|---|---|
| `index.html` | Menyusun bagian halaman dan teks website. |
| `style.css` | Mengatur tampilan supaya rapi dan mudah dibaca. |
| `script.js` | Mengatur perilaku tombol dan interaksi. |

## B. Bangun kerangka HTML terlebih dahulu

Buka `index.html`, lalu ketik kerangka dasar berikut. Ketik dan pahami tiap bagian; jangan hanya menyalin seluruh website sekaligus.

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Petualangan Algoritma</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header>
    <h1>Petualangan Algoritma</h1>
    <nav>
      <a href="#panduan">Panduan</a>
      <a href="#demonstrasi">Demonstrasi</a>
      <a href="#pancasila">Sila ke-3</a>
    </nav>
  </header>

  <main>
    <section id="panduan">
      <h2>Panduan Permainan</h2>
      <p>Anak-anak bermain dengan papan permainan fisik dan kartu arah.</p>
    </section>

    <section id="demonstrasi">
      <h2>Demonstrasi Cara Bermain</h2>
      <p>Bagian ini menjelaskan langkah bermain secara bertahap.</p>
    </section>

    <section id="pancasila">
      <h2>Sila ke-3: Persatuan Indonesia</h2>
      <p>Belajar menjaga kekompakan, saling membantu, dan mencapai tujuan bersama.</p>
    </section>
  </main>

  <footer>
    <p>Media pendamping permainan fisik Petualangan Algoritma.</p>
  </footer>
</body>
</html>
```

**Pahami bagian pentingnya:**

- `<!DOCTYPE html>` memberi tahu browser bahwa dokumen menggunakan HTML5.
- `<head>` berisi informasi halaman, judul tab, pengaturan layar, dan tautan file CSS/JavaScript.
- `<body>` berisi hal-hal yang terlihat oleh pengunjung.
- `<header>` untuk bagian kepala halaman.
- `<nav>` untuk tautan menu.
- `<main>` untuk isi utama.
- `<section>` membagi halaman menjadi beberapa bagian. `id` menjadi tujuan tautan menu.
- `<footer>` untuk bagian penutup.

Setelah mengetik, simpan file. Klik dua kali `index.html` dari File Explorer untuk melihatnya di browser. Pada tahap ini tampilannya masih sederhana; itu normal.

## C. Buat tampilan dengan CSS

Buka `style.css`, lalu mulai dengan aturan dasar berikut:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  line-height: 1.6;
  color: #263b30;
  background: #fffdf7;
}

header, main, footer {
  width: min(100% - 32px, 1000px);
  margin: 0 auto;
}

header {
  padding: 24px 0;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

nav a {
  color: #28584d;
  text-decoration: none;
  font-weight: bold;
}

section {
  margin: 20px 0;
  padding: 24px;
  border-radius: 14px;
  background: #edf5ed;
}

footer {
  padding: 20px 0;
  color: #65736a;
}
```

Coba ubah warna `background`, `color`, dan nilai `padding`. Perhatikan perubahan di browser. Dengan mencoba sendiri, kamu akan memahami bahwa CSS mengatur tampilan, bukan isi atau logika permainan.

## D. Tambahkan demonstrasi permainan fisik

Demonstrasi website ini **bukan menggantikan permainan papan**. Mahasiswa membuka bagian demonstrasi untuk menunjukkan urutan kegiatan kepada anak-anak.

Contoh alur permainan yang ditunjukkan:

1. Perlihatkan titik mulai dan tujuan di papan.
2. Bagi peran: penyusun langkah, pembaca kartu, penggerak pion, dan pemeriksa jalur.
3. Amati jalur bersama.
4. Minta kelompok menyusun sendiri kartu arah berdasarkan denah yang ditampilkan.
5. Periksa urutan kartu bersama-sama sebelum pion bergerak.
6. Gerakkan pion satu kotak setiap kali satu kartu dibaca.
7. Setelah bermain, ajak anak merefleksikan kerja sama yang dilakukan.

Website menyediakan dua denah 5 × 5. Tombol arah menggerakkan pion satu petak setiap kali ditekan, sehingga perjalanannya dapat diamati secara bertahap. Urutan gerakan juga tercatat dan dapat diputar ulang dari titik Start.

Untuk membuat petak papan, gunakan elemen HTML seperti ini di dalam bagian demonstrasi:

```html
<div class="papan-contoh">
  <div class="petak">JALUR</div>
  <div class="petak">JALUR</div>
  <div class="petak">TUJUAN</div>
  <div class="petak">MULAI</div>
</div>
```

Lalu atur susunannya di CSS:

```css
.papan-contoh {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.petak {
  min-height: 75px;
  display: grid;
  place-items: center;
  border: 1px solid #b9cfb9;
  border-radius: 10px;
  background: #e7f2e5;
}
```

`display: grid` membuat petak tersusun sebagai kisi. `repeat(4, 1fr)` membagi ruang menjadi empat kolom dengan lebar sama. Untuk papan 5 × 5, buat 16 elemen petak.

## E. Pelajari cara kerja tombol demonstrasi

JavaScript dapat menyimpan tahapan demonstrasi dalam sebuah array. Contoh latihan sederhana:

```javascript
const tahapan = [
  "Kenali titik mulai dan tujuan.",
  "Bagi tugas setiap anggota.",
  "Susun kartu arah bersama.",
  "Gerakkan pion sesuai urutan kartu.",
  "Lakukan refleksi kerja sama."
];

let nomorTahap = 0;

const teksTahap = document.getElementById("teksTahap");
const tombolLanjut = document.getElementById("tombolLanjut");

tombolLanjut.addEventListener("click", function () {
  nomorTahap = nomorTahap + 1;

  if (nomorTahap >= tahapan.length) {
    nomorTahap = 0;
  }

  teksTahap.textContent = tahapan[nomorTahap];
});
```

Agar contoh latihan bekerja, tambahkan elemen ini pada HTML:

```html
<p id="teksTahap">Kenali titik mulai dan tujuan.</p>
<button id="tombolLanjut" type="button">Tahap berikutnya</button>
```

Penjelasan:

- `const tahapan` menyimpan daftar kalimat tahap permainan.
- `let nomorTahap = 0` menyimpan nomor tahap yang sedang ditampilkan. `let` dipakai karena nilainya berubah.
- `getElementById()` mencari elemen HTML berdasarkan `id`.
- `addEventListener("click", ...)` menjalankan fungsi ketika tombol diklik.
- `nomorTahap = nomorTahap + 1` berpindah ke tahap selanjutnya.
- `textContent` mengganti teks yang tampil pada halaman.
- `if` mengembalikan urutan ke awal setelah tahap terakhir.

Pada website lengkap, logika tersebut dikembangkan lagi agar tombol sebelumnya/berikutnya juga mengubah posisi pion pada ilustrasi papan.

## F. Cara menguji hasil pekerjaan

Lakukan pengujian setelah setiap bagian selesai, bukan menunggu semua kode selesai.

- Setelah HTML dibuat: pastikan judul, menu, dan bagian halaman muncul.
- Setelah CSS dibuat: pastikan warna, jarak, dan petak papan terlihat rapi.
- Setelah JavaScript dibuat: klik tombol demonstrasi dan pastikan tahap berubah.
- Uji tombol sebelumnya dan berikutnya, termasuk saat tahap pertama dan tahap terakhir.
- Buka website di ukuran layar laptop dan HP.
- Minta satu teman mencoba website tanpa diberi penjelasan. Catat bagian yang membingungkan.

Jika tombol tidak bekerja, periksa tiga hal: apakah `id` pada HTML sama persis dengan yang dicari JavaScript, apakah nama file sudah benar, dan apakah `script.js` sudah dihubungkan di HTML.

## G. Supaya website benar-benar menjadi hasil pengerjaan kelompok

Lakukan penyesuaian berikut sendiri. Jangan biarkan semua isi tetap berupa contoh umum.

- Tulis ulang penjelasan permainan dengan kata-kata kelompok berdasarkan aturan papan yang benar-benar dibuat.
- Ganti contoh jalur pada demonstrasi agar sama dengan papan fisik kalian.
- Tentukan warna dan gaya tampilan kelompok melalui CSS.
- Buat minimal satu pertanyaan kuis dari pengalaman yang mungkin dialami anak ketika bermain.
- Uji demonstrasi bersama anggota kelompok dan catat bagian yang diperbaiki.
- Masukkan foto kegiatan yang benar-benar dilakukan setelah memperoleh izin dokumentasi.

Untuk laporan atau presentasi, pastikan kamu dapat menjelaskan: HTML membangun struktur halaman, CSS mengatur tampilannya, dan JavaScript mengatur interaksi. Jelaskan juga bagian kode yang kamu ubah sendiri. Jangan mengaku menulis bagian yang belum kamu pahami atau kerjakan.

## H. Hubungan demonstrasi dengan Sila ke-3

Fokus proyek adalah **Sila ke-3, Persatuan Indonesia**. Hubungkan demonstrasi dengan perilaku nyata:

- Setiap anak mendapat kesempatan berperan.
- Anak saling membantu saat ada yang kesulitan membaca arah.
- Kelompok tidak menyalahkan teman ketika pion salah jalan.
- Anak menjaga kekompakan hingga misi selesai.
- Keberhasilan dirayakan sebagai hasil usaha bersama.

Mendengarkan pendapat dan berdiskusi dapat mendukung proses kerja sama. Namun, nilai utama yang ditekankan dalam proyek tetap persatuan dan kebersamaan sesuai Sila ke-3.
