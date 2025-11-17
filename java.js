document.querySelectorAll('.sidebar li').forEach(menu => {
    menu.addEventListener('click', () => {

        const target = menu.getAttribute('data-target');
        const welcomeTitle = document.getElementById('welcome-title');

        // Hapus highlight dari semua box dashboard
        document.querySelectorAll('#statistik, #progres, #aktivitas, #lampiran')
            .forEach(box => box.classList.remove('highlight'));

        // Reset tulisan default
        welcomeTitle.innerHTML = "Selamat Datang, Tiara Emilia Putri<br>Kelas SI-3F";

        // CASES
        if (target === "home") {
            welcomeTitle.innerHTML = "Selamat Datang, Nama Mahasiswa<br>Kelas SI-3F";
        }

        if (target === "mahasiswa") {
            welcomeTitle.innerHTML = "Selamat Datang, Tiara Emilia Putri<br>Kelas SI-3F";
        }

        if (target === "statistik") {
            document.getElementById("statistik").classList.add("highlight");
        }

        if (target === "progres") {
            document.getElementById("progres").classList.add("highlight");
        }

        if (target === "aktivitas") {
            document.getElementById("aktivitas").classList.add("highlight");
        }

        if (target === "lampiran") {
            document.getElementById("lampiran").classList.add("highlight");
        }
    });
});
