/* ==========================================================
   File    : tugas17_jajang.js
   Tugas   : Tugas 17 - Dashboard Mahasiswa (MPA)
   Fungsi  : JavaScript eksternal untuk halaman input (17A)
             dan halaman data mahasiswa (17B)
   Catatan : Karena MPA, setiap halaman dimuat ulang sehingga
             array biasa akan hilang. Data disimpan di
             localStorage agar bisa dibaca di halaman lain.
   ========================================================== */

// 1. Mengambil data mahasiswa yang tersimpan (array kosong jika belum ada)
function ambilData() {
    try {
        const tersimpan = localStorage.getItem("dataMahasiswa");
        return tersimpan ? JSON.parse(tersimpan) : [];
    } catch (error) {
        return [];
    }
}

// 2. Menyimpan array data mahasiswa ke localStorage
function simpanData(data) {
    try {
        localStorage.setItem("dataMahasiswa", JSON.stringify(data));
    } catch (error) {
        alert("Data tidak dapat disimpan di browser ini.");
    }
}

// 3. Array data mahasiswa
let dataMahasiswa = ambilData();

// 4. Mengambil form HTML (hanya ada di halaman tugas17A)
const form = document.getElementById("formMahasiswa");

// 5. Jika form ada, pasang event submit
if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        // 6. Mengambil data dari input form
        const nim = document.getElementById("nim").value.trim();
        const nama = document.getElementById("nama").value.trim();
        const prodi = document.getElementById("prodi").value;

        // 7. Validasi: semua kolom harus diisi
        if (nim === "" || nama === "" || prodi === "") {
            alert("Semua kolom wajib diisi!");
            return;
        }

        // 8. Membuat object mahasiswa
        const mahasiswa = {
            nim: nim,
            nama: nama,
            prodi: prodi
        };

        // 9. Menambahkan object ke array lalu menyimpannya
        dataMahasiswa.push(mahasiswa);
        simpanData(dataMahasiswa);

        // 10. Mengosongkan form dan menampilkan pesan
        form.reset();
        alert("Data mahasiswa berhasil disimpan!");
    });
}

// 11. Fungsi menampilkan data ke tabel (dipakai di halaman tugas17B)
function tampilkanData() {
    const tabel = document.getElementById("tabelMahasiswa");
    if (!tabel) return;

    tabel.innerHTML = "";

    // 12. Jika belum ada data, tampilkan baris pemberitahuan
    if (dataMahasiswa.length === 0) {
        tabel.innerHTML = '<tr><td colspan="4" style="text-align:center;">Belum ada data mahasiswa.</td></tr>';
        return;
    }

    // 13. Perulangan untuk setiap data mahasiswa
    dataMahasiswa.forEach(function (mhs, index) {
        tabel.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${mhs.nim}</td>
                <td>${mhs.nama}</td>
                <td>${mhs.prodi}</td>
            </tr>
        `;
    });
}

// 14. Jalankan saat halaman dimuat
tampilkanData();
