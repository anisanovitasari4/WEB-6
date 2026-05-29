// 1. FUNGSI UNTUK MEMBUKA MODAL (Pop-up)
// Fungsi ini akan bekerja untuk semua modal (Dusun maupun Kegiatan)
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = "flex";
        // Tambahan: agar layar tidak bisa di-scroll saat pop-up terbuka
        document.body.style.overflow = "hidden";
    }
}

// 2. FUNGSI UNTUK MENUTUP MODAL
function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = "none";
        // Tambahan: mengembalikan scroll layar
        document.body.style.overflow = "auto";
    }
}

// 3. FITUR TUTUP OTOMATIS
// Jika pengguna klik di area hitam (di luar kotak putih), modal akan tertutup
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// 4. FITUR UNTUK HAMBURGER MENU (NAVIGASI)
document.addEventListener("DOMContentLoaded", function () { // membaca dan memuat seluruh struktur html sebelum menjalankan js
    const menuToggle = document.querySelector(".menu-toggle"); // menu toggle untuk membuat bombol garis 3
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) { //kode akan berjalan jika kedua element memang di temukan
        menuToggle.addEventListener("click", function () {
            // Menambah atau menghapus class 'active' saat tombol di-klik
            menuToggle.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }

    // TAMBAHAN: Menutup menu navigasi secara otomatis saat link diklik (agar lebih user-friendly)
    const navLinks = document.querySelectorAll("#nav-menu a");
    navLinks.forEach(link => {
        link.addEventListener("click", function() {
            if (menuToggle && navMenu) {
                menuToggle.classList.remove("active");
                navMenu.classList.remove("active");
            }
        });
    });
});

/* ===================================================== 
   TAMBAHAN PENTING (JANGAN DIUBAH)
   Pengecekan ID cadangan jika querySelector di atas gagal
   ===================================================== */
const mobileBtn = document.getElementById('mobile-menu');
const mobileNav = document.getElementById('nav-menu');
if (mobileBtn && mobileNav) {
    mobileBtn.onclick = function() {
        mobileBtn.classList.toggle("active");
        mobileNav.classList.toggle("active");
    }
}