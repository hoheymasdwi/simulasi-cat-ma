// Bank Soal SKB TI - 30 Soal Unik Penata Kelola Sistem dan Teknologi Informasi Mahkamah Agung RI
const questionsSKB = [
  // --- JARINGAN & INFRASTRUKTUR (1 - 7) ---
  {
    id: 1, category: "Jaringan",
    text: "Dalam perancangan jaringan antar-gedung pengadilan yang terhubung ke Data Center Mahkamah Agung, protokol routing dinamis yang digunakan untuk bertukar informasi routing antar Autonomous System (AS) dengan atribut AS-PATH adalah...",
    options: [
      { label: "A", text: "RIPv2", score: 0 },
      { label: "B", text: "BGP (Border Gateway Protocol)", score: 5 },
      { label: "C", text: "OSPF", score: 0 },
      { label: "D", text: "STP (Spanning Tree Protocol)", score: 0 },
      { label: "E", text: "ARP", score: 0 }
    ],
    explanation: "BGP adalah protokol exterior gateway (EGP) yang digunakan antar Autonomous System (AS) di jaringan WAN/ISP besar dengan atribut AS-PATH."
  },
  {
    id: 2, category: "Jaringan",
    text: "Untuk memisahkan lalu lintas jaringan ruang server, jaringan staf administrasi, dan jaringan Wi-Fi tamu di kantor pengadilan secara logis pada satu switch fisik, teknologi yang diterapkan adalah...",
    options: [
      { label: "A", text: "NAT (Network Address Translation)", score: 0 },
      { label: "B", text: "VLAN (Virtual Local Area Network)", score: 5 },
      { label: "C", text: "DNS (Domain Name System)", score: 0 },
      { label: "D", text: "DHCP Relay", score: 0 },
      { label: "E", text: "VPN PPTP", score: 0 }
    ],
    explanation: "VLAN (IEEE 802.1Q) memungkinkan segmentasi jaringan secara logis pada switch fisik untuk keamanan dan isolasi broadcast domain."
  },
  {
    id: 3, category: "Jaringan",
    text: "Dalam pengalamatan IPv4, berapa jumlah alamat IP host yang dapat digunakan (usable host) pada sebuah subnet dengan prefix /26 (subnet mask 255.255.255.192)?",
    options: [
      { label: "A", text: "30 host", score: 0 },
      { label: "B", text: "62 host", score: 5 },
      { label: "C", text: "64 host", score: 0 },
      { label: "D", text: "126 host", score: 0 },
      { label: "E", text: "254 host", score: 0 }
    ],
    explanation: "Prefix /26 menyisakan 6 bit untuk host (2^6 = 64). Dikurangi 2 alamat (network ID dan broadcast), sehingga host yang bisa dipakai adalah 62."
  },
  {
    id: 4, category: "Jaringan",
    text: "Protokol pada jaringan Layer 2 (Data Link) yang berfungsi mencegah terjadinya loop jaringan (broadcast storm) ketika terdapat jalur redundan antar-switch adalah...",
    options: [
      { label: "A", text: "ICMP", score: 0 },
      { label: "B", text: "SNMP", score: 0 },
      { label: "C", text: "STP (Spanning Tree Protocol)", score: 5 },
      { label: "D", text: "LLDP", score: 0 },
      { label: "E", text: "LACP", score: 0 }
    ],
    explanation: "STP (IEEE 802.1D) memblokir salah satu jalur redundan secara otomatis agar tidak terjadi loop di Layer 2."
  },
  {
    id: 5, category: "Jaringan",
    text: "Untuk menggabungkan beberapa tautan fisik Ethernet menjadi satu tautan logis berkapasitas lebih besar sekaligus menyediakan failover antar-switch, digunakan teknologi...",
    options: [
      { label: "A", text: "Link Aggregation / LACP (IEEE 802.3ad)", score: 5 },
      { label: "B", text: "Port Mirroring (SPAN)", score: 0 },
      { label: "C", text: "QoS Policing", score: 0 },
      { label: "D", text: "VTP Pruning", score: 0 },
      { label: "E", text: "MAC Filtering", score: 0 }
    ],
    explanation: "LACP (Link Aggregation Control Protocol) menggabungkan beberapa port fisik menjadi satu channel logis untuk bandwidth lebih besar dan redundansi."
  },
  {
    id: 6, category: "Infrastruktur",
    text: "Dalam manajemen High Availability database perkara, metode replikasi di mana transaksi dianggap commit hanya setelah data berhasil ditulis di server utama (primary) dan minimal satu server cadangan (standby) disebut...",
    options: [
      { label: "A", text: "Asynchronous Replication", score: 0 },
      { label: "B", text: "Synchronous Replication", score: 5 },
      { label: "C", text: "Cold Backup", score: 0 },
      { label: "D", text: "RAID 0 Striping", score: 0 },
      { label: "E", text: "Load Balancing Round Robin", score: 0 }
    ],
    explanation: "Synchronous replication menjamin zero data loss (RPO = 0) karena menunggu konfirmasi penulisan dari node standby sebelum commit."
  },
  {
    id: 7, category: "Infrastruktur",
    text: "Konfigurasi RAID pada server penyimpanan yang menawarkan striping dan mirroring sekaligus (minimal 4 disk) untuk performa tinggi dan toleransi kegagalan optimal adalah...",
    options: [
      { label: "A", text: "RAID 0", score: 0 },
      { label: "B", text: "RAID 1", score: 0 },
      { label: "C", text: "RAID 5", score: 0 },
      { label: "D", text: "RAID 10 (1+0)", score: 5 },
      { label: "E", text: "JBOD", score: 0 }
    ],
    explanation: "RAID 10 menggabungkan kecepatan RAID 0 (striping) dan keamanan redundansi RAID 1 (mirroring)."
  },

  // --- KEAMANAN INFORMASI (8 - 14) ---
  {
    id: 8, category: "Keamanan",
    text: "Untuk melindungi data perkara e-Court dan SIPP saat ditransmisikan melalui jaringan publik dari penyadapan (man-in-the-middle attack), standar keamanan lapisan transport yang wajib diterapkan adalah...",
    options: [
      { label: "A", text: "HTTP dengan Basic Auth", score: 0 },
      { label: "B", text: "Telnet terenkripsi", score: 0 },
      { label: "C", text: "TLS 1.3 (HTTPS)", score: 5 },
      { label: "D", text: "FTP Passive Mode", score: 0 },
      { label: "E", text: "ICMP Tunneling", score: 0 }
    ],
    explanation: "TLS 1.3 pada HTTPS mengenkripsi lalu lintas data end-to-end antara browser dan server sehingga mencegah penyadapan dan manipulasi paket."
  },
  {
    id: 9, category: "Keamanan",
    text: "Prinsip keamanan informasi yang memastikan data hanya dapat diakses pihak berwenang, tidak diubah tanpa izin, dan selalu tersedia saat dibutuhkan disebut...",
    options: [
      { label: "A", text: "AAA (Authentication, Authorization, Accounting)", score: 0 },
      { label: "B", text: "CIA Triad (Confidentiality, Integrity, Availability)", score: 5 },
      { label: "C", text: "OSI Layer Model", score: 0 },
      { label: "D", text: "RAID Architecture", score: 0 },
      { label: "E", text: "SLA (Service Level Agreement)", score: 0 }
    ],
    explanation: "CIA Triad adalah tiga pilar utama keamanan informasi: Confidentiality (kerahasiaan), Integrity (keutuhan), dan Availability (ketersediaan)."
  },
  {
    id: 10, category: "Keamanan",
    text: "Serangan siber dengan menyisipkan perintah SQL berbahaya ke kolom input formulir login web untuk membobol basis data disebut...",
    options: [
      { label: "A", text: "DDoS Attack", score: 0 },
      { label: "B", text: "SQL Injection", score: 5 },
      { label: "C", text: "Phishing", score: 0 },
      { label: "D", text: "Brute Force", score: 0 },
      { label: "E", text: "ARP Spoofing", score: 0 }
    ],
    explanation: "SQL Injection mengeksploitasi input yang tidak disanitasi. Mitigasi utamanya adalah prepared statement / parameterized queries."
  },
  {
    id: 11, category: "Keamanan",
    text: "Perangkat keamanan yang ditempatkan di depan server aplikasi web untuk menyaring dan memblokir lalu lintas HTTP berbahaya seperti SQLi dan XSS disebut...",
    options: [
      { label: "A", text: "DHCP Server", score: 0 },
      { label: "B", text: "WAF (Web Application Firewall)", score: 5 },
      { label: "C", text: "Load Balancer L4", score: 0 },
      { label: "D", text: "NTP Server", score: 0 },
      { label: "E", text: "Syslog Collector", score: 0 }
    ],
    explanation: "WAF beroperasi pada Layer 7 (Aplikasi) untuk mendeteksi dan memblokir pola serangan web seperti SQL Injection dan Cross-Site Scripting (XSS)."
  },
  {
    id: 12, category: "Keamanan",
    text: "Dalam prinsip hak akses minimum (Least Privilege), setiap akun pengguna atau administrator sistem seharusnya hanya diberikan...",
    options: [
      { label: "A", text: "Akses penuh root agar tidak menghambat pekerjaan", score: 0 },
      { label: "B", text: "Hak akses paling minimal yang benar-benar diperlukan untuk menjalankan tugasnya", score: 5 },
      { label: "C", text: "Password yang sama dengan rekan satu tim", score: 0 },
      { label: "D", text: "Akses baca dan hapus ke semua database instansi", score: 0 },
      { label: "E", text: "Izin tanpa batas selama jam kerja", score: 0 }
    ],
    explanation: "Principle of Least Privilege meminimalkan risiko kerusakan atau kebocoran data jika sebuah akun disalahgunakan atau diretas."
  },
  {
    id: 13, category: "Keamanan",
    text: "Metode enkripsi yang menggunakan dua kunci berbeda—satu kunci publik untuk mengenkripsi dan satu kunci privat untuk mendekripsi—disebut...",
    options: [
      { label: "A", text: "Enkripsi Simetris (contoh: AES)", score: 0 },
      { label: "B", text: "Enkripsi Asimetris (contoh: RSA)", score: 5 },
      { label: "C", text: "Hashing satu arah (contoh: SHA-256)", score: 0 },
      { label: "D", text: "Encoding Base64", score: 0 },
      { label: "E", text: "Obfuscation", score: 0 }
    ],
    explanation: "Enkripsi asimetris (public-key cryptography) seperti RSA atau ECC memakai pasangan kunci publik dan privat."
  },
  {
    id: 14, category: "Keamanan",
    text: "Metrik dalam Disaster Recovery Plan (DRP) yang menyatakan batas maksimal durasi waktu sebuah layanan TI boleh mati (downtime) sebelum pulih kembali adalah...",
    options: [
      { label: "A", text: "RPO (Recovery Point Objective)", score: 0 },
      { label: "B", text: "RTO (Recovery Time Objective)", score: 5 },
      { label: "C", text: "MTBF (Mean Time Between Failures)", score: 0 },
      { label: "D", text: "RTT (Round Trip Time)", score: 0 },
      { label: "E", text: "TTL (Time To Live)", score: 0 }
    ],
    explanation: "RTO mengukur durasi maksimal downtime yang dapat ditoleransi; sedangkan RPO mengukur batas maksimal kehilangan data (berdasarkan waktu backup)."
  },

  // --- BASIS DATA & PENGEMBANGAN (15 - 22) ---
  {
    id: 15, category: "Basis Data",
    text: "Dalam SQL, klausa yang tepat untuk menyaring hasil fungsi agregasi seperti COUNT(*) setelah data dikelompokkan dengan GROUP BY adalah...",
    options: [
      { label: "A", text: "WHERE", score: 0 },
      { label: "B", text: "HAVING", score: 5 },
      { label: "C", text: "ORDER BY", score: 0 },
      { label: "D", text: "DISTINCT", score: 0 },
      { label: "E", text: "LIMIT", score: 0 }
    ],
    explanation: "WHERE menyaring baris sebelum pengelompokan, sedangkan HAVING menyaring hasil setelah GROUP BY / fungsi agregasi."
  },
  {
    id: 16, category: "Basis Data",
    text: "Properti ACID pada transaksi basis data relasional terdiri dari Atomicity, Consistency, Isolation, dan...",
    options: [
      { label: "A", text: "Availability", score: 0 },
      { label: "B", text: "Durability", score: 5 },
      { label: "C", text: "Distribution", score: 0 },
      { label: "D", text: "Deduplication", score: 0 },
      { label: "E", text: "Decentralization", score: 0 }
    ],
    explanation: "Durability menjamin bahwa transaksi yang sudah berhasil di-commit akan tersimpan permanen meski terjadi mati listrik atau crash sistem."
  },
  {
    id: 17, category: "Basis Data",
    text: "Tujuan utama proses normalisasi tabel (1NF, 2NF, 3NF) dalam perancangan basis data relasional adalah...",
    options: [
      { label: "A", text: "Memperbanyak duplikasi data agar query lebih panjang", score: 0 },
      { label: "B", text: "Mengurangi redundansi data dan mencegah anomali insert, update, serta delete", score: 5 },
      { label: "C", text: "Menghapus seluruh primary key dan foreign key", score: 0 },
      { label: "D", text: "Mengubah database relasional menjadi file teks biasa", score: 0 },
      { label: "E", text: "Menonaktifkan indeks pada semua tabel", score: 0 }
    ],
    explanation: "Normalisasi memecah tabel secara terstruktur untuk menghilangkan redundansi dan menjaga integritas data."
  },
  {
    id: 18, category: "Basis Data",
    text: "Jenis JOIN dalam SQL yang mengembalikan seluruh baris dari tabel kiri beserta baris yang cocok dari tabel kanan (bernilai NULL jika tidak ada kecocokan) adalah...",
    options: [
      { label: "A", text: "INNER JOIN", score: 0 },
      { label: "B", text: "LEFT JOIN (LEFT OUTER JOIN)", score: 5 },
      { label: "C", text: "RIGHT JOIN", score: 0 },
      { label: "D", text: "CROSS JOIN", score: 0 },
      { label: "E", text: "SELF JOIN", score: 0 }
    ],
    explanation: "LEFT JOIN selalu mempertahankan seluruh record dari tabel kiri walaupun tidak memiliki pasangan di tabel kanan."
  },
  {
    id: 19, category: "Pengembangan",
    text: "Dalam arsitektur RESTful API untuk integrasi sistem peradilan, metode HTTP yang paling tepat untuk memperbarui sebagian field pada data yang sudah ada adalah...",
    options: [
      { label: "A", text: "GET", score: 0 },
      { label: "B", text: "DELETE", score: 0 },
      { label: "C", text: "PATCH", score: 5 },
      { label: "D", text: "HEAD", score: 0 },
      { label: "E", text: "OPTIONS", score: 0 }
    ],
    explanation: "PATCH digunakan untuk pembaruan parsial (sebagian atribut), sedangkan PUT mengganti keseluruhan resource."
  },
  {
    id: 20, category: "Pengembangan",
    text: "Kode status HTTP '403 Forbidden' yang dikembalikan oleh sebuah API atau web server menandakan bahwa...",
    options: [
      { label: "A", text: "Halaman atau endpoint tidak ditemukan", score: 0 },
      { label: "B", text: "Server mengalami error internal", score: 0 },
      { label: "C", text: "Permintaan dipahami server, tetapi pengguna tidak memiliki hak akses (otorisasi) ke resource tersebut", score: 5 },
      { label: "D", text: "Permintaan berhasil diproses tanpa kendala", score: 0 },
      { label: "E", text: "Koneksi timeout ke database", score: 0 }
    ],
    explanation: "401 Unauthorized berarti belum terautentikasi, sedangkan 403 Forbidden berarti identitas diketahui namun akses ditolak."
  },
  {
    id: 21, category: "Pengembangan",
    text: "Dalam sistem kontrol versi Git, perintah yang digunakan untuk menggabungkan perubahan dari branch fitur ke branch utama (main) adalah...",
    options: [
      { label: "A", text: "git clone", score: 0 },
      { label: "B", text: "git merge", score: 5 },
      { label: "C", text: "git init", score: 0 },
      { label: "D", text: "git status", score: 0 },
      { label: "E", text: "git rm", score: 0 }
    ],
    explanation: "git merge menggabungkan riwayat commit dari satu branch ke branch yang sedang aktif."
  },
  {
    id: 22, category: "Infrastruktur",
    text: "Teknologi kontainerisasi seperti Docker memiliki keunggulan dibandingkan Virtual Machine (VM) tradisional karena...",
    options: [
      { label: "A", text: "Setiap container membawa sistem operasi kernel sendiri secara penuh", score: 0 },
      { label: "B", text: "Container berbagi kernel OS host sehingga jauh lebih ringan dan cepat dijalankan", score: 5 },
      { label: "C", text: "Container hanya bisa berjalan di komputer tanpa jaringan", score: 0 },
      { label: "D", text: "Container membutuhkan alokasi RAM lebih besar dari VM", score: 0 },
      { label: "E", text: "Container tidak mendukung aplikasi web", score: 0 }
    ],
    explanation: "Container mengisolasi proses aplikasi sambil berbagi kernel host OS, membuat startup cepat dan penggunaan resource efisien."
  },

  // --- SPBE, TATA KELOLA TI & SISTEM PERADILAN (23 - 30) ---
  {
    id: 23, category: "SPBE",
    text: "Sesuai Perpres Nomor 95 Tahun 2018 tentang SPBE, salah satu tujuan utama integrasi data dan layanan antar-instansi pemerintah adalah...",
    options: [
      { label: "A", text: "Memperbanyak jumlah server fisik di setiap satuan kerja", score: 0 },
      { label: "B", text: "Mewujudkan tata kelola pemerintahan yang bersih, efektif, transparan, akuntabel, dan pelayanan publik terpadu", score: 5 },
      { label: "C", text: "Menghapus seluruh peran aparatur sipil negara di bidang administrasi", score: 0 },
      { label: "D", text: "Mengganti jaringan fiber optik dengan koneksi satelit seluruhnya", score: 0 },
      { label: "E", text: "Mewajibkan penggunaan perangkat lunak berbayar di semua instansi", score: 0 }
    ],
    explanation: "SPBE bertujuan mewujudkan tata kelola pemerintahan yang bersih, efektif, transparan, akuntabel, serta pelayanan publik yang terpadu."
  },
  {
    id: 24, category: "Tata Kelola TI",
    text: "Dokumen kesepakatan resmi antara unit pengelola TI dengan unit pengguna layanan yang berisi target waktu pemulihan sistem (MTTR) dan persentase uptime minimal disebut...",
    options: [
      { label: "A", text: "SOP (Standard Operating Procedure)", score: 0 },
      { label: "B", text: "SLA (Service Level Agreement)", score: 5 },
      { label: "C", text: "RFP (Request for Proposal)", score: 0 },
      { label: "D", text: "BRD (Business Requirement Document)", score: 0 },
      { label: "E", text: "NDA (Non-Disclosure Agreement)", score: 0 }
    ],
    explanation: "SLA mendefinisikan tingkat layanan terukur yang disepakati, termasuk uptime, waktu respons, dan MTTR."
  },
  {
    id: 25, category: "Tata Kelola TI",
    text: "Dalam kerangka kerja ITIL (Information Technology Infrastructure Library), perbedaan utama antara 'Incident' dan 'Problem' adalah...",
    options: [
      { label: "A", text: "Incident berfokus pada pemulihan layanan secepat mungkin, sedangkan Problem berfokus mencari akar penyebab (root cause)", score: 5 },
      { label: "B", text: "Incident selalu bersifat jangka panjang, Problem selalu bersifat sementara", score: 0 },
      { label: "C", text: "Incident hanya terjadi di perangkat keras, Problem hanya di software", score: 0 },
      { label: "D", text: "Problem tidak perlu didokumentasikan", score: 0 },
      { label: "E", text: "Keduanya memiliki arti dan tujuan yang sama persis", score: 0 }
    ],
    explanation: "Incident management memulihkan layanan normal secepatnya; Problem management menginvestigasi akar penyebab agar insiden tidak berulang."
  },
  {
    id: 26, category: "SPBE",
    text: "Dalam UU Pelindungan Data Pribadi (UU No. 27 Tahun 2022), pihak yang menentukan tujuan dan melakukan kendali pemrosesan data pribadi disebut...",
    options: [
      { label: "A", text: "Subjek Data Pribadi", score: 0 },
      { label: "B", text: "Pengendali Data Pribadi", score: 5 },
      { label: "C", text: "Penyedia Jaringan", score: 0 },
      { label: "D", text: "Auditor Eksternal", score: 0 },
      { label: "E", text: "Vendor Perangkat Keras", score: 0 }
    ],
    explanation: "Pengendali Data Pribadi adalah pihak yang menentukan tujuan dan melakukan kendali pemrosesan data pribadi."
  },
  {
    id: 27, category: "Sistem Peradilan",
    text: "Aplikasi resmi Mahkamah Agung RI yang digunakan untuk administrasi dan persidangan perkara secara elektronik (e-Filing, e-Payment, e-Summons, e-Litigation) adalah...",
    options: [
      { label: "A", text: "e-Court", score: 5 },
      { label: "B", text: "SIASN", score: 0 },
      { label: "C", text: "SPAN", score: 0 },
      { label: "D", text: "SIMPEG", score: 0 },
      { label: "E", text: "e-Katalog", score: 0 }
    ],
    explanation: "e-Court adalah layanan Mahkamah Agung untuk pendaftaran, pembayaran, pemanggilan, dan persidangan perkara secara elektronik."
  },
  {
    id: 28, category: "Sistem Peradilan",
    text: "SIPP (Sistem Informasi Penelusuran Perkara) di lingkungan pengadilan berfungsi utama sebagai...",
    options: [
      { label: "A", text: "Aplikasi penggajian pegawai negeri", score: 0 },
      { label: "B", text: "Sistem manajemen administrasi perkara dan keterbukaan informasi jadwal/status perkara bagi publik", score: 5 },
      { label: "C", text: "Aplikasi absensi harian berbasis wajah", score: 0 },
      { label: "D", text: "Sistem pengadaan barang dan jasa pemerintah", score: 0 },
      { label: "E", text: "Server penyimpanan email internal", score: 0 }
    ],
    explanation: "SIPP mengelola seluruh siklus administrasi perkara di pengadilan serta menyediakan akses informasi perkara yang transparan bagi masyarakat."
  },
  {
    id: 29, category: "Tata Kelola TI",
    text: "Dalam pemantauan infrastruktur jaringan dan server (monitoring), protokol standar yang umum dipakai untuk mengambil metrik performa perangkat (CPU, memori, traffic interface) dari router/switch adalah...",
    options: [
      { label: "A", text: "SNMP (Simple Network Management Protocol)", score: 5 },
      { label: "B", text: "SMTP (Simple Mail Transfer Protocol)", score: 0 },
      { label: "C", text: "FTP (File Transfer Protocol)", score: 0 },
      { label: "D", text: "POP3", score: 0 },
      { label: "E", text: "Telnet", score: 0 }
    ],
    explanation: "SNMP (terutama SNMPv3 yang terenkripsi) digunakan untuk memantau status dan performa perangkat jaringan serta server secara real-time."
  },
  {
    id: 30, category: "Infrastruktur",
    text: "Perintah jaringan di Linux/macOS yang paling tepat digunakan untuk melacak setiap lompatan (hop) router yang dilewati paket data menuju alamat server tujuan adalah...",
    options: [
      { label: "A", text: "chmod", score: 0 },
      { label: "B", text: "traceroute", score: 5 },
      { label: "C", text: "ls -la", score: 0 },
      { label: "D", text: "mkdir", score: 0 },
      { label: "E", text: "cat", score: 0 }
    ],
    explanation: "traceroute (atau tracert di Windows) memetakan jalur hop router dari sumber ke tujuan dan membantu mendiagnosis titik latensi/putus."
  }
];