ZENLESS // DAMAGE LAB
Project Pemrograman Web Dasar

CARA MENJALANKAN
1. Ekstrak folder ZIP.
2. Buka folder ZZZ-Damage-Lab menggunakan Visual Studio Code.
3. Buka file index.html di browser.
   (Opsional: gunakan extension Live Server di VS Code.)
4. Navigasikan halaman melalui menu di bagian atas.

STRUKTUR
- index.html       : halaman Home
- calculator.html : halaman Damage Calculator
- agents.html     : halaman Agent Database
- guide.html      : penjelasan rumus
- about.html      : informasi project
- css/style.css   : seluruh desain dan responsive layout
- js/main.js      : navigasi mobile
- js/calculator.js: validasi dan kalkulasi damage
- js/agents.js    : pencarian dan preset Agent

FITUR
- 5 halaman utama
- Kalkulator normal, critical, dan average damage
- Input ATK, CR, CD, skill multiplier, DMG bonus, DEF reduction, RES, jumlah hit
- Validasi input dengan JavaScript
- Preset profil Agent (nilai contoh/demonstrasi)
- Pencarian Agent
- Responsive layout untuk layar desktop dan mobile

RUMUS MODEL EDUKASI
Base Damage = ATK x Skill Multiplier
Normal Damage = Base Damage x (1 + DMG Bonus) x (1 - DEF Reduction) x (1 - RES)
Critical Damage = Normal Damage x (1 + CD)
Average Damage = Normal Damage x (1 + CR x CD)
Total Damage = Average Damage x jumlah hit

Semua persentase dikonversi ke desimal sebelum dihitung.
Model ini disederhanakan untuk pembelajaran JavaScript dan BUKAN formula resmi damage Zenless Zone Zero.

CATATAN SEBELUM PENGUMPULAN
- Isi identitas di about.html.
- Sesuaikan data contoh Agent bila diperlukan.
- Pastikan seluruh file tetap berada di struktur folder yang sama.
- Uji semua menu dan kalkulator di browser.
- Project tidak memerlukan backend atau database.
