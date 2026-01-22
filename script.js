// Fungsi untuk menampilkan popup
function bukaModal() {
    const modal = document.getElementById('modalTiket');
    modal.style.display = 'flex';
    // Mencegah scroll pada halaman utama saat modal terbuka
    document.body.style.overflow = 'hidden';
}

// Fungsi untuk menutup popup
function tutupModal() {
    const modal = document.getElementById('modalTiket');
    modal.style.display = 'none';
    // Mengaktifkan kembali scroll
    document.body.style.overflow = 'auto';
}

// Menutup popup secara otomatis jika pengguna mengklik area di luar kotak putih
window.onclick = function (event) {
    const modal = document.getElementById('modalTiket');
    if (event.target === modal) {
        tutupModal();
    }
}

// Fungsi untuk mengirim data ke halaman baru
function pilihTiket(namaKategori, hargaKategori) {
    // encodeURIComponent digunakan agar karakter spesial seperti spasi atau kurung aman di URL
    const url = `datadiri.html?kategori=${encodeURIComponent(namaKategori)}&harga=${encodeURIComponent(hargaKategori)}`;
    
    // Pindah ke halaman pembayaran
    window.location.href = url;
}