// Bank Soal SKD CPNS 2026 - 100 Soal Unik (30 TWK + 35 TIU + 35 TKP)
const questions = [
  // ==================== BAGIAN 1: TWK (30 SOAL) ====================
  {
    id: 1, category: "TWK",
    text: "Dalam sistem ketatanegaraan Indonesia pasca-amandemen UUD 1945, kekuasaan kehakiman yang merdeka dilakukan oleh sebuah Mahkamah Agung dan badan peradilan di bawahnya, serta oleh sebuah Mahkamah Konstitusi. Ketentuan ini diatur dalam...",
    options: [
      { label: "A", text: "Pasal 24 ayat (1) dan (2) UUD 1945", score: 5 },
      { label: "B", text: "Pasal 24A ayat (1) UUD 1945", score: 0 },
      { label: "C", text: "Pasal 24B ayat (1) UUD 1945", score: 0 },
      { label: "D", text: "Pasal 24C ayat (1) UUD 1945", score: 0 },
      { label: "E", text: "Pasal 25 UUD 1945", score: 0 }
    ],
    explanation: "Pasal 24 ayat (1) menegaskan kekuasaan kehakiman yang merdeka, dan ayat (2) menyebut pelakunya yaitu MA dan badan peradilan di bawahnya serta MK."
  },
  {
    id: 2, category: "TWK",
    text: "Semboyan Bhinneka Tunggal Ika yang tercantum pada pita lambang negara Garuda Pancasila dikutip dari kitab Kakawin Sutasoma karangan...",
    options: [
      { label: "A", text: "Mpu Prapanca", score: 0 },
      { label: "B", text: "Mpu Tantular", score: 5 },
      { label: "C", text: "Mpu Sedah", score: 0 },
      { label: "D", text: "Mpu Panuluh", score: 0 },
      { label: "E", text: "Mpu Kanwa", score: 0 }
    ],
    explanation: "Bhinneka Tunggal Ika berasal dari Kakawin Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit."
  },
  {
    id: 3, category: "TWK",
    text: "Pancasila sebagai ideologi terbuka memiliki tiga dimensi utama agar tetap relevan dengan perkembangan zaman, yaitu...",
    options: [
      { label: "A", text: "Dimensi realitas, idealisme, dan fleksibilitas", score: 5 },
      { label: "B", text: "Dimensi historis, sosiologis, dan yuridis", score: 0 },
      { label: "C", text: "Dimensi politik, ekonomi, dan budaya", score: 0 },
      { label: "D", text: "Dimensi primer, sekunder, dan tersier", score: 0 },
      { label: "E", text: "Dimensi struktural, fungsional, dan kultural", score: 0 }
    ],
    explanation: "Tiga dimensi ideologi terbuka menurut Alfian adalah Realitas, Idealisme, dan Fleksibilitas (pengembangan)."
  },
  {
    id: 4, category: "TWK",
    text: "Lembaga negara yang berwenang mengusulkan pengangkatan Hakim Agung serta menjaga dan menegakkan kehormatan, keluhuran martabat, dan perilaku hakim adalah...",
    options: [
      { label: "A", text: "Mahkamah Konstitusi", score: 0 },
      { label: "B", text: "Komisi Yudisial", score: 5 },
      { label: "C", text: "Dewan Perwakilan Rakyat", score: 0 },
      { label: "D", text: "Kementerian Hukum", score: 0 },
      { label: "E", text: "Ombudsman RI", score: 0 }
    ],
    explanation: "Berdasarkan Pasal 24B ayat (1) UUD 1945, Komisi Yudisial berwenang mengusulkan pengangkatan Hakim Agung dan menjaga kehormatan hakim."
  },
  {
    id: 5, category: "TWK",
    text: "Tindakan berikut yang paling mencerminkan nilai integritas antikorupsi bagi seorang pengelola sistem informasi peradilan adalah...",
    options: [
      { label: "A", text: "Membagikan kredensial database kepada rekan satu tim agar kerja cepat selesai", score: 0 },
      { label: "B", text: "Menolak permintaan pihak luar mempercepat antrean berkas digital di luar prosedur meski diberi imbalan", score: 5 },
      { label: "C", text: "Menunda perbaikan bug sistem sampai ada surat perintah lembur", score: 0 },
      { label: "D", text: "Menggunakan software bajakan demi menghemat anggaran instansi", score: 0 },
      { label: "E", text: "Menyimpan salinan data perkara di laptop pribadi untuk memudahkan WFH", score: 0 }
    ],
    explanation: "Menolak gratifikasi dan intervensi prosedur resmi adalah wujud nyata integritas dan tanggung jawab profesi ASN."
  },
  {
    id: 6, category: "TWK",
    text: "Menurut Pasal 1 ayat (3) UUD NRI Tahun 1945 hasil amandemen, ditegaskan bahwa Negara Indonesia adalah negara...",
    options: [
      { label: "A", text: "Kesatuan yang berbentuk republik", score: 0 },
      { label: "B", text: "Hukum", score: 5 },
      { label: "C", text: "Demokrasi Pancasila", score: 0 },
      { label: "D", text: "Berkedaulatan rakyat", score: 0 },
      { label: "E", text: "Kepulauan berciri nusantara", score: 0 }
    ],
    explanation: "Pasal 1 ayat (3) UUD 1945 berbunyi: 'Negara Indonesia adalah negara hukum'."
  },
  {
    id: 7, category: "TWK",
    text: "Bentuk bela negara yang paling relevan dilakukan oleh seorang ASN di bidang teknologi informasi di era modern adalah...",
    options: [
      { label: "A", text: "Mengunggah dokumen internal kantor ke media sosial sebagai transparansi", score: 0 },
      { label: "B", text: "Menjaga keamanan data negara, mencegah serangan siber, dan menangkal hoaks sesuai kompetensi", score: 5 },
      { label: "C", text: "Mematikan firewall kantor agar akses internet lebih cepat", score: 0 },
      { label: "D", text: "Menolak menggunakan aplikasi buatan dalam negeri", score: 0 },
      { label: "E", text: "Membahas kebijakan rahasia negara di forum publik anonim", score: 0 }
    ],
    explanation: "Bela negara dapat diwujudkan dengan pengabdian sesuai profesi, termasuk menjaga kedaulatan siber dan keamanan informasi negara."
  },
  {
    id: 8, category: "TWK",
    text: "Pada alinea pertama Pembukaan UUD 1945, kalimat 'Bahwa sesungguhnya kemerdekaan itu ialah hak segala bangsa...' mengandung dalil...",
    options: [
      { label: "A", text: "Dalil subjektif", score: 0 },
      { label: "B", text: "Dalil objektif", score: 5 },
      { label: "C", text: "Dalil historis", score: 0 },
      { label: "D", text: "Dalil religius", score: 0 },
      { label: "E", text: "Dalil sosiologis", score: 0 }
    ],
    explanation: "Dalil objektif menyatakan bahwa penjajahan tidak sesuai dengan perikemanusiaan dan perikeadilan sehingga harus dihapuskan."
  },
  {
    id: 9, category: "TWK",
    text: "Penulisan kalimat yang seluruhnya menggunakan kata baku sesuai KBBI dan EYD V adalah...",
    options: [
      { label: "A", text: "Resiko keterlambatan pengiriman berkas sangat mempengaruhi jadwal sidang.", score: 0 },
      { label: "B", text: "Risiko keterlambatan pengiriman berkas sangat memengaruhi jadwal sidang.", score: 5 },
      { label: "C", text: "Risiko keterlambatan pengiriman berkas sangat mempengaruhi jadual sidang.", score: 0 },
      { label: "D", text: "Resiko keterlambatan pengiriman berkas sangat memengaruhi jadual sidang.", score: 0 },
      { label: "E", text: "Risiko keterlambatan pengiriman berqas sangat memengaruhi jadwal sidang.", score: 0 }
    ],
    explanation: "Kata baku yang tepat adalah 'risiko' (bukan resiko), 'memengaruhi' (huruf p luluh), dan 'jadwal' (bukan jadual)."
  },
  {
    id: 10, category: "TWK",
    text: "Sidang pertama BPUPKI yang dilaksanakan pada tanggal 29 Mei hingga 1 Juni 1945 berfokus pada pembahasan...",
    options: [
      { label: "A", text: "Bentuk pemerintahan", score: 0 },
      { label: "B", text: "Dasar negara Indonesia merdeka", score: 5 },
      { label: "C", text: "Wilayah negara", score: 0 },
      { label: "D", text: "Sistem ekonomi nasional", score: 0 },
      { label: "E", text: "Pengangkatan Presiden dan Wakil Presiden", score: 0 }
    ],
    explanation: "Sidang I BPUPKI (29 Mei–1 Juni 1945) membahas rumusan dasar negara."
  },
  {
    id: 11, category: "TWK",
    text: "Sila keempat Pancasila yang berbunyi 'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan' dilambangkan dengan...",
    options: [
      { label: "A", text: "Bintang", score: 0 },
      { label: "B", text: "Rantai emas", score: 0 },
      { label: "C", text: "Pohon beringin", score: 0 },
      { label: "D", text: "Kepala banteng", score: 5 },
      { label: "E", text: "Padi dan kapas", score: 0 }
    ],
    explanation: "Kepala banteng melambangkan hewan sosial yang suka berkumpul, menggambarkan musyawarah mufakat."
  },
  {
    id: 12, category: "TWK",
    text: "Kewenangan Mahkamah Konstitusi menurut Pasal 24C ayat (1) UUD 1945 adalah mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk...",
    options: [
      { label: "A", text: "Menguji peraturan di bawah undang-undang terhadap undang-undang", score: 0 },
      { label: "B", text: "Menguji undang-undang terhadap Undang-Undang Dasar", score: 5 },
      { label: "C", text: "Memutus perkara kasasi pidana dan perdata", score: 0 },
      { label: "D", text: "Mengangkat dan memberhentikan hakim agung", score: 0 },
      { label: "E", text: "Menyelesaikan sengketa pajak daerah", score: 0 }
    ],
    explanation: "MK berwenang menguji UU terhadap UUD (judicial review). Menguji peraturan di bawah UU terhadap UU adalah wewenang MA."
  },
  {
    id: 13, category: "TWK",
    text: "Nasionalisme yang mengutamakan persatuan seluruh warga negara Indonesia di atas kepentingan suku, agama, ras, dan golongan disebut nasionalisme...",
    options: [
      { label: "A", text: "Sempit (Chauvinisme)", score: 0 },
      { label: "B", text: "Kewarganegaraan (Civic Nationalism)", score: 5 },
      { label: "C", text: "Etnis", score: 0 },
      { label: "D", text: "Kedaerahan", score: 0 },
      { label: "E", text: "Eksklusif", score: 0 }
    ],
    explanation: "Nasionalisme kewarganegaraan menyatukan seluruh warga negara berdasarkan kesamaan hak, hukum, dan tanah air tanpa memandang suku/agama."
  },
  {
    id: 14, category: "TWK",
    text: "Tokoh yang menyampaikan pidato tentang lima asas dasar negara dan mengusulkan nama 'Pancasila' pada tanggal 1 Juni 1945 adalah...",
    options: [
      { label: "A", text: "Mr. Muhammad Yamin", score: 0 },
      { label: "B", text: "Prof. Dr. Soepomo", score: 0 },
      { label: "C", text: "Ir. Soekarno", score: 5 },
      { label: "D", text: "Drs. Moh. Hatta", score: 0 },
      { label: "E", text: "K.H. Agus Salim", score: 0 }
    ],
    explanation: "Ir. Soekarno mengusulkan nama Pancasila pada pidato tanggal 1 Juni 1945, yang kini diperingati sebagai Hari Lahir Pancasila."
  },
  {
    id: 15, category: "TWK",
    text: "Menurut UU No. 20 Tahun 2023 tentang ASN, salah satu nilai dasar (core values) BerAKHLAK yang menuntut ASN terus belajar dan mengembangkan kapabilitas adalah...",
    options: [
      { label: "A", text: "Akuntabel", score: 0 },
      { label: "B", text: "Kompeten", score: 5 },
      { label: "C", text: "Harmonis", score: 0 },
      { label: "D", text: "Loyal", score: 0 },
      { label: "E", text: "Kolaboratif", score: 0 }
    ],
    explanation: "Kompeten berarti terus belajar dan mengembangkan kapabilitas untuk meningkatkan kualitas pelayanan."
  },
  {
    id: 16, category: "TWK",
    text: "Deklarasi Djuanda yang dicetuskan pada 13 Desember 1957 memiliki arti penting bagi kedaulatan NKRI karena...",
    options: [
      { label: "A", text: "Memisahkan wilayah laut antar-pulau di Indonesia", score: 0 },
      { label: "B", text: "Menyatakan laut di antara pulau-pulau Indonesia sebagai satu kesatuan wilayah utuh", score: 5 },
      { label: "C", text: "Menetapkan ibu kota negara di Jakarta", score: 0 },
      { label: "D", text: "Membubarkan sistem pemerintahan parlementer", score: 0 },
      { label: "E", text: "Mengakhiri perjanjian Konferensi Meja Bundar", score: 0 }
    ],
    explanation: "Deklarasi Djuanda melahirkan konsep Wawasan Nusantara yang menyatukan daratan dan lautan Indonesia."
  },
  {
    id: 17, category: "TWK",
    text: "Wewenang Presiden dalam memberikan grasi dan rehabilitasi harus memperhatikan pertimbangan dari...",
    options: [
      { label: "A", text: "Dewan Perwakilan Rakyat", score: 0 },
      { label: "B", text: "Mahkamah Agung", score: 5 },
      { label: "C", text: "Mahkamah Konstitusi", score: 0 },
      { label: "D", text: "Komisi Yudisial", score: 0 },
      { label: "E", text: "Majelis Permusyawaratan Rakyat", score: 0 }
    ],
    explanation: "Sesuai Pasal 14 ayat (1) UUD 1945, grasi dan rehabilitasi memperhatikan pertimbangan MA (sedangkan amnesti dan abolisi memperhatikan DPR)."
  },
  {
    id: 18, category: "TWK",
    text: "Sumpah Pemuda yang diikrarkan pada 28 Oktober 1928 menghasilkan tiga butir kesepakatan utama mengenai...",
    options: [
      { label: "A", text: "Satu tanah air, satu bangsa, dan satu bahasa persatuan", score: 5 },
      { label: "B", text: "Satu ideologi, satu partai, dan satu pemimpin", score: 0 },
      { label: "C", text: "Satu agama, satu suku, dan satu budaya", score: 0 },
      { label: "D", text: "Satu tentara, satu mata uang, dan satu bendera", score: 0 },
      { label: "E", text: "Satu parlemen, satu presiden, dan satu konstitusi", score: 0 }
    ],
    explanation: "Sumpah Pemuda menyatakan bertumpah darah satu (Indonesia), berbangsa satu (Indonesia), dan menjunjung bahasa persatuan (Bahasa Indonesia)."
  },
  {
    id: 19, category: "TWK",
    text: "Contoh penerapan nilai 'Berorientasi Pelayanan' dari nilai dasar ASN BerAKHLAK adalah...",
    options: [
      { label: "A", text: "Menutup loket layanan lebih awal ketika tidak ada pengawasan", score: 0 },
      { label: "B", text: "Memahami dan memenuhi kebutuhan masyarakat dengan ramah, cekatan, dan solutif", score: 5 },
      { label: "C", text: "Mengutamakan urusan pribadi sebelum melayani pemohon", score: 0 },
      { label: "D", text: "Memberikan informasi berbeda-beda kepada setiap warga", score: 0 },
      { label: "E", text: "Menolak keluhan masyarakat karena dianggap merepotkan", score: 0 }
    ],
    explanation: "Berorientasi Pelayanan menekankan komitmen memberikan layanan prima demi kepuasan masyarakat."
  },
  {
    id: 20, category: "TWK",
    text: "Sistem pemerintahan yang dianut Negara Republik Indonesia berdasarkan UUD 1945 adalah...",
    options: [
      { label: "A", text: "Parlementer", score: 0 },
      { label: "B", text: "Presidensial", score: 5 },
      { label: "C", text: "Monarki Konstitusional", score: 0 },
      { label: "D", text: "Federal", score: 0 },
      { label: "E", text: "Otoriter", score: 0 }
    ],
    explanation: "Indonesia menganut sistem presidensial di mana Presiden bertindak sebagai kepala negara sekaligus kepala pemerintahan."
  },
  {
    id: 21, category: "TWK",
    text: "Kalimat berikut yang menggunakan tanda koma dengan tepat sesuai EYD V adalah...",
    options: [
      { label: "A", text: "Meskipun hujan deras, ia tetap berangkat ke kantor tepat waktu.", score: 5 },
      { label: "B", text: "Ia tetap berangkat ke kantor tepat waktu, meskipun hujan deras.", score: 0 },
      { label: "C", text: "Ibu membeli beras, gula dan minyak di pasar.", score: 0 },
      { label: "D", text: "Oleh karena itu kita harus selalu menjaga integritas.", score: 0 },
      { label: "E", text: "Rapat akan dimulai, jika semua peserta sudah hadir.", score: 0 }
    ],
    explanation: "Tanda koma wajib dipakai untuk memisahkan anak kalimat yang mendahului induk kalimat."
  },
  {
    id: 22, category: "TWK",
    text: "Amandemen UUD NRI Tahun 1945 telah dilaksanakan sebanyak...",
    options: [
      { label: "A", text: "2 kali", score: 0 },
      { label: "B", text: "3 kali", score: 0 },
      { label: "C", text: "4 kali", score: 5 },
      { label: "D", text: "5 kali", score: 0 },
      { label: "E", text: "6 kali", score: 0 }
    ],
    explanation: "UUD 1945 diamandemen sebanyak 4 kali pada tahun 1999, 2000, 2001, dan 2002."
  },
  {
    id: 23, category: "TWK",
    text: "Lembaga negara yang bertugas memeriksa pengelolaan dan tanggung jawab tentang keuangan negara adalah...",
    options: [
      { label: "A", text: "BPKP", score: 0 },
      { label: "B", text: "BPK", score: 5 },
      { label: "C", text: "KPK", score: 0 },
      { label: "D", text: "OJK", score: 0 },
      { label: "E", text: "Bank Indonesia", score: 0 }
    ],
    explanation: "Menurut Pasal 23E UUD 1945, Badan Pemeriksa Keuangan (BPK) bertugas memeriksa pengelolaan dan tanggung jawab keuangan negara."
  },
  {
    id: 24, category: "TWK",
    text: "Sikap yang mencerminkan pencegahan paham radikalisme di lingkungan kerja pemerintahan adalah...",
    options: [
      { label: "A", text: "Menyebarkan berita yang belum terverifikasi kebenarannya", score: 0 },
      { label: "B", text: "Menghargai perbedaan keyakinan dan menolak segala bentuk ujaran kebencian serta kekerasan", score: 5 },
      { label: "C", text: "Membatasi pergaulan hanya dengan rekan yang satu daerah asal", score: 0 },
      { label: "D", text: "Mendiamkan rekan yang menyebarkan paham intoleran di grup kantor", score: 0 },
      { label: "E", text: "Memaksakan pandangan pribadi dalam forum diskusi tim", score: 0 }
    ],
    explanation: "Moderasi, toleransi, dan ketegasan menolak ujaran kebencian adalah kunci menangkal radikalisme."
  },
  {
    id: 25, category: "TWK",
    text: "Makna kata 'antitesis' dalam paragraf ilmiah yang tepat adalah...",
    options: [
      { label: "A", text: "Persamaan pendapat", score: 0 },
      { label: "B", text: "Pertentangan yang benar-benar berlawanan", score: 5 },
      { label: "C", text: "Kesimpulan akhir", score: 0 },
      { label: "D", text: "Daftar pustaka", score: 0 },
      { label: "E", text: "Latar belakang masalah", score: 0 }
    ],
    explanation: "Dalam KBBI, antitesis berarti pertentangan yang benar-benar berlawanan."
  },
  {
    id: 26, category: "TWK",
    text: "Hak DPR untuk melakukan penyelidikan terhadap pelaksanaan suatu undang-undang/kebijakan pemerintah yang diduga bertentangan dengan peraturan perundang-undangan disebut...",
    options: [
      { label: "A", text: "Hak interpelasi", score: 0 },
      { label: "B", text: "Hak angket", score: 5 },
      { label: "C", text: "Hak menyatakan pendapat", score: 0 },
      { label: "D", text: "Hak imunitas", score: 0 },
      { label: "E", text: "Hak budget", score: 0 }
    ],
    explanation: "Hak angket adalah hak penyelidikan DPR, sedangkan hak interpelasi adalah hak meminta keterangan."
  },
  {
    id: 27, category: "TWK",
    text: "Piagam Jakarta yang disusun oleh Panitia Sembilan ditandatangani pada tanggal...",
    options: [
      { label: "A", text: "1 Juni 1945", score: 0 },
      { label: "B", text: "22 Juni 1945", score: 5 },
      { label: "C", text: "17 Agustus 1945", score: 0 },
      { label: "D", text: "18 Agustus 1945", score: 0 },
      { label: "E", text: "28 Oktober 1928", score: 0 }
    ],
    explanation: "Panitia Sembilan merumuskan Piagam Jakarta (Jakarta Charter) pada tanggal 22 Juni 1945."
  },
  {
    id: 28, category: "TWK",
    text: "Salah satu bentuk pengamalan Pancasila sila ke-2 dalam kehidupan bermasyarakat adalah...",
    options: [
      { label: "A", text: "Mengakui persamaan derajat, hak, dan kewajiban asasi setiap manusia", score: 5 },
      { label: "B", text: "Mengutamakan hasil musyawarah untuk mufakat", score: 0 },
      { label: "C", text: "Menjaga kedaulatan wilayah dari ancaman luar", score: 0 },
      { label: "D", text: "Beribadah sesuai agama masing-masing", score: 0 },
      { label: "E", text: "Mengembangkan sikap hemat dan tidak bergaya hidup mewah", score: 0 }
    ],
    explanation: "Sila Kemanusiaan yang Adil dan Beradab menekankan persamaan derajat serta penghargaan terhadap HAM."
  },
  {
    id: 29, category: "TWK",
    text: "Tujuan negara yang tercantum dalam alinea keempat Pembukaan UUD 1945 meliputi empat hal, KECUALI...",
    options: [
      { label: "A", text: "Melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia", score: 0 },
      { label: "B", text: "Memajukan kesejahteraan umum", score: 0 },
      { label: "C", text: "Mencerdaskan kehidupan bangsa", score: 0 },
      { label: "D", text: "Ikut melaksanakan ketertiban dunia", score: 0 },
      { label: "E", text: "Memperluas wilayah kekuasaan ke negara tetangga", score: 5 }
    ],
    explanation: "Indonesia tidak menganut paham ekspansionisme atau perluasan wilayah ke negara lain."
  },
  {
    id: 30, category: "TWK",
    text: "Konsep 'Netralitas ASN' dalam pemilihan umum mewajibkan setiap pegawai negeri untuk...",
    options: [
      { label: "A", text: "Ikut berkampanye di luar jam kerja dengan seragam dinas", score: 0 },
      { label: "B", text: "Tidak berpihak dari segala bentuk pengaruh dan tidak memihak kepada kepentingan siapapun", score: 5 },
      { label: "C", text: "Menjadi tim sukses pasangan calon tertentu di media sosial", score: 0 },
      { label: "D", text: "Menyalahgunakan fasilitas negara untuk acara partai politik", score: 0 },
      { label: "E", text: "Mengarahkan rekan kerja untuk memilih calon tertentu", score: 0 }
    ],
    explanation: "ASN wajib menjaga netralitas agar pelayanan publik tetap objektif dan profesional tanpa konflik kepentingan politik."
  },

  // ==================== BAGIAN 2: TIU (35 SOAL) ====================
  {
    id: 31, category: "TIU",
    text: "Deret angka: 4, 7, 13, 25, 49, ...",
    options: [
      { label: "A", text: "87", score: 0 }, { label: "B", text: "95", score: 0 }, { label: "C", text: "97", score: 5 },
      { label: "D", text: "98", score: 0 }, { label: "E", text: "101", score: 0 }
    ],
    explanation: "Selisih berlipat dua: +3, +6, +12, +24, selanjutnya +48. Maka 49 + 48 = 97."
  },
  {
    id: 32, category: "TIU",
    text: "Deret angka: 2, 6, 12, 20, 30, 42, ...",
    options: [
      { label: "A", text: "52", score: 0 }, { label: "B", text: "54", score: 0 }, { label: "C", text: "56", score: 5 },
      { label: "D", text: "58", score: 0 }, { label: "E", text: "60", score: 0 }
    ],
    explanation: "Selisih bertambah 2: +4, +6, +8, +10, +12, selanjutnya +14. Maka 42 + 14 = 56."
  },
  {
    id: 33, category: "TIU",
    text: "Deret angka: 100, 95, 85, 70, 50, ...",
    options: [
      { label: "A", text: "20", score: 0 }, { label: "B", text: "25", score: 5 }, { label: "C", text: "30", score: 0 },
      { label: "D", text: "35", score: 0 }, { label: "E", text: "40", score: 0 }
    ],
    explanation: "Pengurangan bertambah 5: -5, -10, -15, -20, selanjutnya -25. Maka 50 - 25 = 25."
  },
  {
    id: 34, category: "TIU",
    text: "Deret angka: 3, 9, 27, 81, ...",
    options: [
      { label: "A", text: "162", score: 0 }, { label: "B", text: "216", score: 0 }, { label: "C", text: "243", score: 5 },
      { label: "D", text: "270", score: 0 }, { label: "E", text: "324", score: 0 }
    ],
    explanation: "Pola perkalian 3: 81 x 3 = 243."
  },
  {
    id: 35, category: "TIU",
    text: "Deret angka: 1, 1, 2, 3, 5, 8, 13, ...",
    options: [
      { label: "A", text: "18", score: 0 }, { label: "B", text: "20", score: 0 }, { label: "C", text: "21", score: 5 },
      { label: "D", text: "22", score: 0 }, { label: "E", text: "24", score: 0 }
    ],
    explanation: "Deret Fibonacci (jumlah dua angka sebelumnya): 8 + 13 = 21."
  },
  {
    id: 36, category: "TIU",
    text: "Deret huruf: A, C, F, J, O, ...",
    options: [
      { label: "A", text: "T", score: 0 }, { label: "B", text: "U", score: 5 }, { label: "C", text: "V", score: 0 },
      { label: "D", text: "W", score: 0 }, { label: "E", text: "X", score: 0 }
    ],
    explanation: "Loncatan huruf bertambah 1: +2, +3, +4, +5, selanjutnya +6 dari O (15+6=21 = U)."
  },
  {
    id: 37, category: "TIU",
    text: "Sinonim dari kata 'VALIDITAS' adalah...",
    options: [
      { label: "A", text: "Keabsahan", score: 5 }, { label: "B", text: "Kelonggaran", score: 0 }, { label: "C", text: "Kecepatan", score: 0 },
      { label: "D", text: "Kemudahan", score: 0 }, { label: "E", text: "Keberanian", score: 0 }
    ],
    explanation: "Validitas berarti kebenaran menurut bukti logis atau keabsahan."
  },
  {
    id: 38, category: "TIU",
    text: "Sinonim dari kata 'AKURAT' adalah...",
    options: [
      { label: "A", text: "Cepat", score: 0 }, { label: "B", text: "Tepat", score: 5 }, { label: "C", text: "Luas", score: 0 },
      { label: "D", text: "Berat", score: 0 }, { label: "E", text: "Tinggi", score: 0 }
    ],
    explanation: "Akurat bermakna teliti, saksama, dan tepat."
  },
  {
    id: 39, category: "TIU",
    text: "Antonim dari kata 'PROGRESIF' adalah...",
    options: [
      { label: "A", text: "Inovatif", score: 0 }, { label: "B", text: "Regresif", score: 5 }, { label: "C", text: "Agresif", score: 0 },
      { label: "D", text: "Aktif", score: 0 }, { label: "E", text: "Kreatif", score: 0 }
    ],
    explanation: "Progresif berarti maju; lawannya adalah regresif (mundur)."
  },
  {
    id: 40, category: "TIU",
    text: "Antonim dari kata 'SPORADIS' adalah...",
    options: [
      { label: "A", text: "Jarang", score: 0 }, { label: "B", text: "Sering / Kontinu", score: 5 }, { label: "C", text: "Acak", score: 0 },
      { label: "D", text: "Terbatas", score: 0 }, { label: "E", text: "Lambat", score: 0 }
    ],
    explanation: "Sporadis berarti kadang-kadang/tidak tentu; lawannya adalah sering atau kontinu."
  },
  {
    id: 41, category: "TIU",
    text: "KOMPUTER : PERANGKAT KERAS = ... : ...",
    options: [
      { label: "A", text: "Buku : Perpustakaan", score: 0 }, { label: "B", text: "Mobil : Mesin", score: 5 },
      { label: "C", text: "Meja : Kursi", score: 0 }, { label: "D", text: "Pensil : Kertas", score: 0 }, { label: "E", text: "Air : Minum", score: 0 }
    ],
    explanation: "Hubungan keseluruhan dan bagian penyusun utamanya."
  },
  {
    id: 42, category: "TIU",
    text: "DOKTER : STETOSKOP = ... : ...",
    options: [
      { label: "A", text: "Montir : Kunci pas", score: 5 }, { label: "B", text: "Guru : Murid", score: 0 },
      { label: "C", text: "Koki : Restoran", score: 0 }, { label: "D", text: "Pilot : Penumpang", score: 0 }, { label: "E", text: "Polisi : Jalan", score: 0 }
    ],
    explanation: "Hubungan profesi dan alat kerja utamanya."
  },
  {
    id: 43, category: "TIU",
    text: "API : PANAS = ES : ...",
    options: [
      { label: "A", text: "Air", score: 0 }, { label: "B", text: "Cair", score: 0 }, { label: "C", text: "Dingin", score: 5 },
      { label: "D", text: "Putih", score: 0 }, { label: "E", text: "Keras", score: 0 }
    ],
    explanation: "Hubungan benda dan sifat utamanya."
  },
  {
    id: 44, category: "TIU",
    text: "Semua server inti memiliki sistem cadangan daya (UPS). Sebagian perangkat di ruang kendali adalah server inti. Kesimpulan yang tepat adalah...",
    options: [
      { label: "A", text: "Semua perangkat di ruang kendali memiliki UPS", score: 0 },
      { label: "B", text: "Sebagian perangkat di ruang kendali memiliki UPS", score: 5 },
      { label: "C", text: "Semua yang memiliki UPS ada di ruang kendali", score: 0 },
      { label: "D", text: "Tidak ada perangkat di ruang kendali yang punya UPS", score: 0 },
      { label: "E", text: "Tidak dapat disimpulkan", score: 0 }
    ],
    explanation: "Semua A adalah B; Sebagian C adalah A -> Maka sebagian C adalah B."
  },
  {
    id: 45, category: "TIU",
    text: "Jika hari ini hujan, maka Budi membawa payung. Hari ini Budi tidak membawa payung. Kesimpulan yang sah adalah...",
    options: [
      { label: "A", text: "Hari ini hujan deras", score: 0 },
      { label: "B", text: "Hari ini tidak hujan", score: 5 },
      { label: "C", text: "Payung Budi tertinggal", score: 0 },
      { label: "D", text: "Besok akan hujan", score: 0 },
      { label: "E", text: "Budi naik mobil", score: 0 }
    ],
    explanation: "Modus tollens: P -> Q, dan ~Q, maka kesimpulannya ~P."
  },
  {
    id: 46, category: "TIU",
    text: "Tidak ada ikan yang hidup di darat. Semua hiu adalah ikan. Kesimpulan yang benar adalah...",
    options: [
      { label: "A", text: "Semua hiu hidup di darat", score: 0 },
      { label: "B", text: "Tidak ada hiu yang hidup di darat", score: 5 },
      { label: "C", text: "Sebagian hiu hidup di darat", score: 0 },
      { label: "D", text: "Sebagian ikan bukan hiu", score: 0 },
      { label: "E", text: "Tidak dapat ditarik kesimpulan", score: 0 }
    ],
    explanation: "Karena hiu termasuk himpunan ikan, maka sifat ikan berlaku pula pada hiu."
  },
  {
    id: 47, category: "TIU",
    text: "Jika sebuah proyek migrasi database dikerjakan 6 teknisi selama 20 hari, berapa hari yang dibutuhkan jika dikerjakan 10 teknisi dengan kecepatan sama?",
    options: [
      { label: "A", text: "10 hari", score: 0 }, { label: "B", text: "12 hari", score: 5 }, { label: "C", text: "14 hari", score: 0 },
      { label: "D", text: "15 hari", score: 0 }, { label: "E", text: "16 hari", score: 0 }
    ],
    explanation: "Perbandingan berbalik nilai: 6 x 20 = 10 x H -> H = 12 hari."
  },
  {
    id: 48, category: "TIU",
    text: "Harga 5 buku adalah Rp75.000. Berapakah harga 8 buku sejenis?",
    options: [
      { label: "A", text: "Rp105.000", score: 0 }, { label: "B", text: "Rp115.000", score: 0 }, { label: "C", text: "Rp120.000", score: 5 },
      { label: "D", text: "Rp125.000", score: 0 }, { label: "E", text: "Rp130.000", score: 0 }
    ],
    explanation: "Harga 1 buku = Rp15.000. Maka 8 x Rp15.000 = Rp120.000."
  },
  {
    id: 49, category: "TIU",
    text: "Hasil dari 15% x 400 + 25% x 160 adalah...",
    options: [
      { label: "A", text: "80", score: 0 }, { label: "B", text: "90", score: 0 }, { label: "C", text: "100", score: 5 },
      { label: "D", text: "110", score: 0 }, { label: "E", text: "120", score: 0 }
    ],
    explanation: "15% x 400 = 60; 25% x 160 = 40; Total = 60 + 40 = 100."
  },
  {
    id: 50, category: "TIU",
    text: "Sebuah laptop seharga Rp10.000.000 mendapat diskon 20%. Harga yang harus dibayar adalah...",
    options: [
      { label: "A", text: "Rp7.500.000", score: 0 }, { label: "B", text: "Rp8.000.000", score: 5 }, { label: "C", text: "Rp8.200.000", score: 0 },
      { label: "D", text: "Rp8.500.000", score: 0 }, { label: "E", text: "Rp9.000.000", score: 0 }
    ],
    explanation: "Diskon 20% = Rp2.000.000. Harga bayar = Rp10.000.000 - Rp2.000.000 = Rp8.000.000."
  },
  {
    id: 51, category: "TIU",
    text: "Jarak kota A ke kota B adalah 180 km. Jika mobil melaju dengan kecepatan rata-rata 60 km/jam, berapa waktu tempuhnya?",
    options: [
      { label: "A", text: "2 jam", score: 0 }, { label: "B", text: "2,5 jam", score: 0 }, { label: "C", text: "3 jam", score: 5 },
      { label: "D", text: "3,5 jam", score: 0 }, { label: "E", text: "4 jam", score: 0 }
    ],
    explanation: "Waktu = Jarak / Kecepatan = 180 / 60 = 3 jam."
  },
  {
    id: 52, category: "TIU",
    text: "Rata-rata nilai dari 4 ujian adalah 80. Jika nilai 3 ujian pertama adalah 75, 80, dan 85, berapa nilai ujian keempat?",
    options: [
      { label: "A", text: "75", score: 0 }, { label: "B", text: "80", score: 5 }, { label: "C", text: "82", score: 0 },
      { label: "D", text: "85", score: 0 }, { label: "E", text: "90", score: 0 }
    ],
    explanation: "Total nilai = 4 x 80 = 320. Jumlah 3 nilai = 240. Nilai ke-4 = 320 - 240 = 80."
  },
  {
    id: 53, category: "TIU",
    text: "Perbandingan umur Ani dan Budi adalah 2 : 3. Jika jumlah umur mereka 35 tahun, berapa umur Budi?",
    options: [
      { label: "A", text: "14 tahun", score: 0 }, { label: "B", text: "18 tahun", score: 0 }, { label: "C", text: "21 tahun", score: 5 },
      { label: "D", text: "24 tahun", score: 0 }, { label: "E", text: "25 tahun", score: 0 }
    ],
    explanation: "Umur Budi = (3 / (2+3)) x 35 = (3/5) x 35 = 21 tahun."
  },
  {
    id: 54, category: "TIU",
    text: "Jika 3x + 5 = 20, maka nilai x adalah...",
    options: [
      { label: "A", text: "3", score: 0 }, { label: "B", text: "4", score: 0 }, { label: "C", text: "5", score: 5 },
      { label: "D", text: "6", score: 0 }, { label: "E", text: "7", score: 0 }
    ],
    explanation: "3x = 20 - 5 = 15 -> x = 5."
  },
  {
    id: 55, category: "TIU",
    text: "Nilai dari √144 + √81 adalah...",
    options: [
      { label: "A", text: "19", score: 0 }, { label: "B", text: "20", score: 0 }, { label: "C", text: "21", score: 5 },
      { label: "D", text: "22", score: 0 }, { label: "E", text: "23", score: 0 }
    ],
    explanation: "√144 = 12 dan √81 = 9. Jadi 12 + 9 = 21."
  },
  {
    id: 56, category: "TIU",
    text: "Luas sebuah persegi panjang dengan panjang 12 cm dan lebar 8 cm adalah...",
    options: [
      { label: "A", text: "40 cm²", score: 0 }, { label: "B", text: "80 cm²", score: 0 }, { label: "C", text: "96 cm²", score: 5 },
      { label: "D", text: "100 cm²", score: 0 }, { label: "E", text: "120 cm²", score: 0 }
    ],
    explanation: "Luas = p x l = 12 x 8 = 96 cm²."
  },
  {
    id: 57, category: "TIU",
    text: "Sebuah toko menjual barang seharga Rp120.000 dengan keuntungan 20%. Berapakah harga beli barang tersebut?",
    options: [
      { label: "A", text: "Rp90.000", score: 0 }, { label: "B", text: "Rp96.000", score: 0 }, { label: "C", text: "Rp100.000", score: 5 },
      { label: "D", text: "Rp105.000", score: 0 }, { label: "E", text: "Rp110.000", score: 0 }
    ],
    explanation: "Harga beli = 120.000 / 1,2 = Rp100.000."
  },
  {
    id: 58, category: "TIU",
    text: "Peluang munculnya angka genap pada pelemparan satu buah dadu bersisi enam adalah...",
    options: [
      { label: "A", text: "1/6", score: 0 }, { label: "B", text: "1/3", score: 0 }, { label: "C", text: "1/2", score: 5 },
      { label: "D", text: "2/3", score: 0 }, { label: "E", text: "5/6", score: 0 }
    ],
    explanation: "Angka genap = {2, 4, 6} -> 3 dari 6 = 1/2."
  },
  {
    id: 59, category: "TIU",
    text: "Jika a = 4 dan b = 3, maka nilai dari (a² - b²) adalah...",
    options: [
      { label: "A", text: "5", score: 0 }, { label: "B", text: "7", score: 5 }, { label: "C", text: "9", score: 0 },
      { label: "D", text: "12", score: 0 }, { label: "E", text: "25", score: 0 }
    ],
    explanation: "16 - 9 = 7."
  },
  {
    id: 60, category: "TIU",
    text: "Keliling sebuah persegi yang memiliki luas 64 cm² adalah...",
    options: [
      { label: "A", text: "16 cm", score: 0 }, { label: "B", text: "24 cm", score: 0 }, { label: "C", text: "32 cm", score: 5 },
      { label: "D", text: "36 cm", score: 0 }, { label: "E", text: "48 cm", score: 0 }
    ],
    explanation: "Sisi = √64 = 8 cm. Keliling = 4 x 8 = 32 cm."
  },
  {
    id: 61, category: "TIU",
    text: "Dari 5 orang (A, B, C, D, E), nilai A > B, C > D, B > C. Siapakah yang memiliki nilai paling tinggi?",
    options: [
      { label: "A", text: "A", score: 5 }, { label: "B", text: "B", score: 0 }, { label: "C", text: "C", score: 0 },
      { label: "D", text: "D", score: 0 }, { label: "E", text: "E", score: 0 }
    ],
    explanation: "Urutannya adalah A > B > C > D, sehingga A paling tinggi."
  },
  {
    id: 62, category: "TIU",
    text: "Hasil dari 0,25 + 1/2 + 25% adalah...",
    options: [
      { label: "A", text: "0,75", score: 0 }, { label: "B", text: "1,00", score: 5 }, { label: "C", text: "1,25", score: 0 },
      { label: "D", text: "1,50", score: 0 }, { label: "E", text: "2,00", score: 0 }
    ],
    explanation: "0,25 + 0,5 + 0,25 = 1,00."
  },
  {
    id: 63, category: "TIU",
    text: "120 menit ditambah 1 jam sama dengan berapa menit?",
    options: [
      { label: "A", text: "150 menit", score: 0 }, { label: "B", text: "180 menit", score: 5 }, { label: "C", text: "200 menit", score: 0 },
      { label: "D", text: "210 menit", score: 0 }, { label: "E", text: "240 menit", score: 0 }
    ],
    explanation: "1 jam = 60 menit. 120 + 60 = 180 menit."
  },
  {
    id: 64, category: "TIU",
    text: "Hasil dari 2³ + 3² adalah...",
    options: [
      { label: "A", text: "13", score: 0 }, { label: "B", text: "15", score: 0 }, { label: "C", text: "17", score: 5 },
      { label: "D", text: "19", score: 0 }, { label: "E", text: "21", score: 0 }
    ],
    explanation: "8 + 9 = 17."
  },
  {
    id: 65, category: "TIU",
    text: "Sebuah mesin dapat mencetak 200 lembar dalam 4 menit. Berapa lembar yang dicetak dalam 10 menit?",
    options: [
      { label: "A", text: "400 lembar", score: 0 }, { label: "B", text: "450 lembar", score: 0 }, { label: "C", text: "500 lembar", score: 5 },
      { label: "D", text: "550 lembar", score: 0 }, { label: "E", text: "600 lembar", score: 0 }
    ],
    explanation: "Kecepatan = 50 lembar/menit. Dalam 10 menit = 500 lembar."
  },

  // ==================== BAGIAN 3: TKP (35 SOAL) ====================
  {
    id: 66, category: "TKP",
    text: "Saat menangani gangguan teknis aplikasi layanan publik, atasan meminta laporan mendadak dalam 30 menit. Sikap Anda?",
    options: [
      { label: "A", text: "Menghentikan penanganan gangguan demi laporan", score: 3 },
      { label: "B", text: "Menjelaskan kondisi darurat ke atasan, memulihkan layanan utama dulu, lalu segera mengirim laporan", score: 5 },
      { label: "C", text: "Meminta rekan mengerjakan laporan tanpa konteks", score: 2 },
      { label: "D", text: "Mengabaikan pesan atasan", score: 1 },
      { label: "E", text: "Mengirim laporan minggu lalu yang diubah tanggalnya", score: 4 }
    ],
    explanation: "Aspek Pelayanan Publik & Profesionalisme: Prioritaskan layanan publik dan jaga komunikasi transparan."
  },
  {
    id: 67, category: "TKP",
    text: "Beberapa pegawai senior kesulitan memakai aplikasi tanda tangan elektronik baru dan kembali memakai cara manual. Langkah Anda?",
    options: [
      { label: "A", text: "Melaporkan mereka ke pimpinan", score: 2 },
      { label: "B", text: "Membiarkan saja asal selesai", score: 1 },
      { label: "C", text: "Membuat panduan ringkas bergambar dan mendampingi mereka secara bertahap", score: 5 },
      { label: "D", text: "Mengirim link video panjang ke grup", score: 3 },
      { label: "E", text: "Mengerjakan input mereka setiap kali diminta", score: 4 }
    ],
    explanation: "Aspek TIK: Mendorong adaptasi teknologi secara solutif dan edukatif."
  },
  {
    id: 68, category: "TKP",
    text: "Anda ditempatkan di unit baru dengan budaya kerja yang sangat berbeda. Hal pertama yang dilakukan?",
    options: [
      { label: "A", text: "Mengusulkan perubahan sesuai cara lama", score: 2 },
      { label: "B", text: "Mengamati, mempelajari alur kerja baru, dan aktif berkoordinasi dengan tim", score: 5 },
      { label: "C", text: "Bekerja sendiri agar terhindar dari konflik", score: 1 },
      { label: "D", text: "Menunggu rekan menyapa dulu", score: 3 },
      { label: "E", text: "Hanya patuh pada aturan tertulis", score: 4 }
    ],
    explanation: "Aspek Sosial Budaya: Kemampuan adaptasi dan proaktif membangun jejaring."
  },
  {
    id: 69, category: "TKP",
    text: "Dalam rapat, ide inovasi Anda ditolak mayoritas rekan karena dianggap rumit. Respons Anda?",
    options: [
      { label: "A", text: "Kecewa dan diam saja ke depannya", score: 1 },
      { label: "B", text: "Memaksakan ide sendiri", score: 2 },
      { label: "C", text: "Menerima dengan lapang dada dan mengajak diskusi mencari alternatif yang lebih sederhana", score: 5 },
      { label: "D", text: "Ikut saja tanpa memberi saran lagi", score: 3 },
      { label: "E", text: "Mengajukan langsung ke atasan tanpa sepengetahuan tim", score: 4 }
    ],
    explanation: "Aspek Jejaring Kerja: Terbuka pada kritik dan berorientasi solusi bersama."
  },
  {
    id: 70, category: "TKP",
    text: "5 menit sebelum jam istirahat, warga datang panik karena belum tahu cara mengunggah berkas yang tenggatnya hari ini. Tindakan Anda?",
    options: [
      { label: "A", text: "Menyuruh kembali setelah istirahat", score: 3 },
      { label: "B", text: "Memintanya membaca poster di dinding", score: 2 },
      { label: "C", text: "Melayaninya dengan ramah sampai selesai baru beristirahat", score: 5 },
      { label: "D", text: "Bilang sistem sedang sibuk", score: 1 },
      { label: "E", text: "Menyerahkannya ke satpam", score: 4 }
    ],
    explanation: "Aspek Pelayanan Publik: Mengutamakan kepentingan masyarakat dengan empati."
  },
  {
    id: 71, category: "TKP",
    text: "Di grup chat internal kantor muncul diskusi yang mengarah ke isu radikalisme dan merendahkan kelompok lain. Sikap Anda?",
    options: [
      { label: "A", text: "Keluar dari grup", score: 2 },
      { label: "B", text: "Ikut berdebat secara emosional", score: 1 },
      { label: "C", text: "Mengingatkan dengan santun agar menjaga persatuan dan lapor admin/pimpinan jika berlanjut", score: 5 },
      { label: "D", text: "Mendiamkan saja", score: 3 },
      { label: "E", text: "Kirim stiker lucu untuk mencairkan suasana", score: 4 }
    ],
    explanation: "Aspek Anti Radikalisme: Tegas namun bijak menjaga keharmonisan dan keutuhan."
  },
  {
    id: 72, category: "TKP",
    text: "Rekan satu tim melakukan kesalahan input data laporan yang bisa berakibat fatal jika tidak segera diperbaiki. Apa tindakan Anda?",
    options: [
      { label: "A", text: "Membiarkan karena bukan tanggung jawab saya", score: 1 },
      { label: "B", text: "Langsung melaporkannya ke atasan tanpa bicara padanya", score: 2 },
      { label: "C", text: "Memberi tahu dengan baik, membantu memperbaikinya bersama sebelum dikirim, dan mengecek ulang", score: 5 },
      { label: "D", text: "Memperbaikinya diam-diam tanpa memberi tahu dia", score: 4 },
      { label: "E", text: "Menunggu dia menyadari sendiri", score: 3 }
    ],
    explanation: "Aspek Jejaring Kerja & Profesionalisme: Peduli pada kualitas kerja tim dan komunikasi konstruktif."
  },
  {
    id: 73, category: "TKP",
    text: "Atasan memberikan tugas baru di luar deskripsi pekerjaan utama Anda karena tim sedang kekurangan personel. Sikap Anda?",
    options: [
      { label: "A", text: "Menolak karena bukan tugas saya", score: 1 },
      { label: "B", text: "Menerima sambil mengeluh kepada rekan", score: 2 },
      { label: "C", text: "Menerima dengan terbuka, mempelajari caranya, dan tetap mengatur prioritas tugas utama", score: 5 },
      { label: "D", text: "Menerima tapi dikerjakan seadanya", score: 3 },
      { label: "E", text: "Meminta tambahan tunjangan dulu", score: 4 }
    ],
    explanation: "Aspek Profesionalisme: Fleksibel, bertanggung jawab, dan berorientasi pada keberhasilan organisasi."
  },
  {
    id: 74, category: "TKP",
    text: "Seorang teman lama meminta Anda membocorkan kisi-kisi atau data internal kantor untuk kepentingannya. Jawaban Anda?",
    options: [
      { label: "A", text: "Memberikan sebagian kecil saja", score: 2 },
      { label: "B", text: "Menolak dengan tegas namun sopan karena itu melanggar kode etik dan kerahasiaan instansi", score: 5 },
      { label: "C", text: "Memberikan semua demi persahabatan", score: 1 },
      { label: "D", text: "Menunda jawaban agar ia lupa", score: 3 },
      { label: "E", text: "Meminta imbalan jika ingin diberi", score: 1 }
    ],
    explanation: "Aspek Profesionalisme & Integritas: Menjaga kerahasiaan data negara di atas kepentingan pribadi."
  },
  {
    id: 75, category: "TKP",
    text: "Peralatan kerja di kantor Anda rusak tepat saat tenggat waktu penyelesaian laporan tinggal 2 jam lagi. Tindakan Anda?",
    options: [
      { label: "A", text: "Pulang lebih awal", score: 1 },
      { label: "B", text: "Melapor ke atasan dan menunggu besok", score: 2 },
      { label: "C", text: "Mencari solusi alternatif (meminjam perangkat cadangan/lapor IT) agar target tetap tercapai", score: 5 },
      { label: "D", text: "Mengeluh di grup WhatsApp", score: 3 },
      { label: "E", text: "Menyuruh rekan lain yang mengerjakannya", score: 4 }
    ],
    explanation: "Aspek Profesionalisme: Proaktif mencari solusi saat menghadapi kendala."
  },
  {
    id: 76, category: "TKP",
    text: "Masyarakat memberikan ulasan negatif yang cukup pedas terhadap layanan publik unit Anda di media sosial. Sikap Anda?",
    options: [
      { label: "A", text: "Membalas komentar dengan emosi", score: 1 },
      { label: "B", text: "Menghapus komentar tersebut", score: 2 },
      { label: "C", text: "Menanggapi dengan sopan, meminta maaf atas ketidaknyamanan, dan menjadikannya bahan evaluasi perbaikan", score: 5 },
      { label: "D", text: "Mengabaikannya saja", score: 3 },
      { label: "E", text: "Menyalahkan sistem pusat", score: 4 }
    ],
    explanation: "Aspek Pelayanan Publik: Responsif terhadap keluhan dan terbuka untuk perbaikan."
  },
  {
    id: 77, category: "TKP",
    text: "Kantor mengadakan pelatihan teknologi baru di akhir pekan tanpa uang lembur tambahan. Sikap Anda?",
    options: [
      { label: "A", text: "Tidak hadir karena hari libur", score: 2 },
      { label: "B", text: "Hadir dengan antusias karena bermanfaat untuk meningkatkan kompetensi diri", score: 5 },
      { label: "C", text: "Hadir sebentar lalu pulang", score: 3 },
      { label: "D", text: "Protes ke bagian SDM", score: 1 },
      { label: "E", text: "Meminta materi saja tanpa ikut", score: 4 }
    ],
    explanation: "Aspek TIK & Pengembangan Diri: Berkomitmen meningkatkan keahlian untuk mendukung pekerjaan."
  },
  {
    id: 78, category: "TKP",
    text: "Rekan kerja dari daerah lain memiliki gaya bicara yang keras sehingga beberapa staf merasa tersinggung. Langkah Anda?",
    options: [
      { label: "A", text: "Ikut menjauhinya", score: 1 },
      { label: "B", text: "Memarahinya di depan umum", score: 2 },
      { label: "C", text: "Memahami latar belakang budayanya dan menjembatani komunikasi tim agar tetap harmonis", score: 5 },
      { label: "D", text: "Berdiam diri saja", score: 3 },
      { label: "E", text: "Melaporkannya ke pimpinan", score: 4 }
    ],
    explanation: "Aspek Sosial Budaya: Mampu mengelola keberagaman budaya di tempat kerja."
  },
  {
    id: 79, category: "TKP",
    text: "Ketika menerima tugas kelompok, satu anggota tim terlihat pasif dan jarang berkontribusi. Apa yang Anda lakukan?",
    options: [
      { label: "A", text: "Mengerjakan semua bagiannya sendiri", score: 3 },
      { label: "B", text: "Menyindirnya di grup", score: 1 },
      { label: "C", text: "Mengajaknya bicara pribadi untuk mengetahui kendalanya dan membagi ulang tugas secara jelas", score: 5 },
      { label: "D", text: "Membiarkan saja", score: 2 },
      { label: "E", text: "Mencoret namanya dari laporan", score: 4 }
    ],
    explanation: "Aspek Jejaring Kerja: Mampu memotivasi dan berkoordinasi dengan sesama anggota tim."
  },
  {
    id: 80, category: "TKP",
    text: "Anda menemukan celah keamanan kecil pada aplikasi internal yang belum disadari pengembang. Tindakan Anda?",
    options: [
      { label: "A", text: "Memanfaatkannya untuk keuntungan pribadi", score: 1 },
      { label: "B", text: "Mempublikasikannya di media sosial", score: 2 },
      { label: "C", text: "Melaporkannya secara tertulis dan rahasia kepada tim pengembang/atasan agar segera ditambal", score: 5 },
      { label: "D", text: "Mendiamkannya karena bukan tugas saya", score: 3 },
      { label: "E", text: "Menceritakannya ke rekan lain sambil bercanda", score: 4 }
    ],
    explanation: "Aspek TIK & Profesionalisme: Bertanggung jawab atas keamanan sistem informasi instansi."
  },
  {
    id: 81, category: "TKP",
    text: "Anda tidak sengaja menghapus file penting milik tim, namun Anda punya cadangannya di drive pribadi. Sikap Anda?",
    options: [
      { label: "A", text: "Diam saja dan pura-pura tidak tahu", score: 1 },
      { label: "B", text: "Menyalahkan sistem", score: 2 },
      { label: "C", text: "Mengakui kesalahan dengan jujur, segera memulihkan file dari cadangan, dan lebih berhati-hati", score: 5 },
      { label: "D", text: "Memulihkannya diam-diam tanpa melapor", score: 4 },
      { label: "E", text: "Menunggu ada yang mencari file tersebut", score: 3 }
    ],
    explanation: "Aspek Profesionalisme: Jujur, akuntabel, dan cepat tanggap menyelesaikan masalah."
  },
  {
    id: 82, category: "TKP",
    text: "Tenggat waktu dua proyek besar jatuh di hari yang sama. Bagaimana cara Anda menanganinya?",
    options: [
      { label: "A", text: "Mengerjakan secara acak", score: 2 },
      { label: "B", text: "Menyusun jadwal prioritas, fokus pada bagian paling kritis, dan berkomunikasi jika butuh dukungan", score: 5 },
      { label: "C", text: "Panik dan menunda keduanya", score: 1 },
      { label: "D", text: "Hanya mengerjakan yang paling mudah", score: 3 },
      { label: "E", text: "Menyerahkan salah satunya ke rekan tanpa izin atasan", score: 4 }
    ],
    explanation: "Aspek Profesionalisme: Kemampuan manajemen waktu dan skala prioritas."
  },
  {
    id: 83, category: "TKP",
    text: "Ada pemohon layanan penyandang disabilitas datang ke kantor yang belum memiliki jalur khusus. Sikap Anda?",
    options: [
      { label: "A", text: "Memintanya menunggu di luar", score: 1 },
      { label: "B", text: "Segera membantunya mengakses layanan dengan nyaman dan mengusulkan perbaikan fasilitas ke pimpinan", score: 5 },
      { label: "C", text: "Melayaninya seperti biasa tanpa bantuan ekstra", score: 3 },
      { label: "D", text: "Menyuruh keluarganya yang mengurus", score: 2 },
      { label: "E", text: "Meminta petugas lain yang membantu", score: 4 }
    ],
    explanation: "Aspek Pelayanan Publik: Layanan inklusif dan berkeadilan bagi semua masyarakat."
  },
  {
    id: 84, category: "TKP",
    text: "Instansi mewajibkan rapat mingguan dilakukan secara daring melalui aplikasi baru. Reaksi Anda?",
    options: [
      { label: "A", text: "Menolak karena lebih suka tatap muka", score: 2 },
      { label: "B", text: "Mengikuti dengan baik dan mempelajari fitur kolaborasi yang tersedia agar rapat tetap efektif", score: 5 },
      { label: "C", text: "Hadir tanpa menyalakan kamera dan tidak fokus", score: 1 },
      { label: "D", text: "Hanya ikut jika diwajibkan absen", score: 3 },
      { label: "E", text: "Minta izin tidak ikut karena kendala sinyal", score: 4 }
    ],
    explanation: "Aspek TIK: Adaptif terhadap transformasi digital di lingkungan kerja."
  },
  {
    id: 85, category: "TKP",
    text: "Anda menerima kritik tajam dari atasan atas hasil kerja Anda yang dinilai kurang rapi. Respons Anda?",
    options: [
      { label: "A", text: "Membela diri dengan berbagai alasan", score: 2 },
      { label: "B", text: "Menerima kritik dengan tenang, mencatat poin perbaikan, dan segera memperbaikinya", score: 5 },
      { label: "C", text: "Merasa tersinggung dan tidak semangat", score: 1 },
      { label: "D", text: "Diam saja tanpa melakukan perbaikan", score: 3 },
      { label: "E", text: "Meminta rekan lain yang memperbaiki", score: 4 }
    ],
    explanation: "Aspek Profesionalisme: Dewasa menerima evaluasi demi peningkatan kinerja."
  },
  {
    id: 86, category: "TKP",
    text: "Saat bertugas di luar kota, Anda diajak makan siang mewah oleh vendor yang sedang mengikuti tender di kantor Anda. Sikap Anda?",
    options: [
      { label: "A", text: "Menerima karena sekadar makan siang", score: 2 },
      { label: "B", text: "Menolak secara sopan demi menjaga objektivitas dan menghindari konflik kepentingan", score: 5 },
      { label: "C", text: "Menerima asalkan tidak ada yang tahu", score: 1 },
      { label: "D", text: "Mengajak rekan lain ikut makan", score: 3 },
      { label: "E", text: "Membayar sendiri makanannya tapi tetap duduk bersama membahas tender", score: 4 }
    ],
    explanation: "Aspek Anti Korupsi & Profesionalisme: Menolak segala bentuk gratifikasi terkait jabatan."
  },
  {
    id: 87, category: "TKP",
    text: "Di lingkungan tempat tinggal Anda, warga sedang bergotong royong membersihkan saluran air. Sikap Anda?",
    options: [
      { label: "A", text: "Tetap di dalam rumah karena lelah bekerja", score: 2 },
      { label: "B", text: "Ikut berpartisipasi aktif dan berbaur dengan warga sekitar", score: 5 },
      { label: "C", text: "Hanya memberi uang tanpa ikut hadir", score: 3 },
      { label: "D", text: "Acuh tak acuh", score: 1 },
      { label: "E", text: "Ikut sebentar lalu pulang", score: 4 }
    ],
    explanation: "Aspek Sosial Budaya: Menumbuhkan semangat kebersamaan dan gotong royong di masyarakat."
  },
  {
    id: 88, category: "TKP",
    text: "Sebuah kebijakan baru kantor dirasa memperlambat pekerjaan rutin tim Anda. Apa yang Anda lakukan?",
    options: [
      { label: "A", text: "Melanggar kebijakan tersebut diam-diam", score: 1 },
      { label: "B", text: "Tetap mematuhinya sambil mengumpulkan data untuk mengusulkan perbaikan prosedur kepada pimpinan", score: 5 },
      { label: "C", text: "Mengeluh setiap hari di kantor", score: 2 },
      { label: "D", text: "Bekerja lambat dengan sengaja", score: 3 },
      { label: "E", text: "Menunggu rekan lain yang protes", score: 4 }
    ],
    explanation: "Aspek Profesionalisme: Patuh pada aturan namun tetap kritis dan konstruktif."
  },
  {
    id: 89, category: "TKP",
    text: "Ketika ada rekan kerja yang sedang berduka karena musibah keluarga, sikap Anda?",
    options: [
      { label: "A", text: "Tidak peduli karena urusan pribadi", score: 1 },
      { label: "B", text: "Mengucapkan belasungkawa dan membantu mengambil alih tugas mendesaknya sementara waktu", score: 5 },
      { label: "C", text: "Hanya mengirim pesan singkat", score: 3 },
      { label: "D", text: "Menanyakan kapan ia bisa masuk kembali", score: 2 },
      { label: "E", text: "Menunggu arahan atasan untuk bertindak", score: 4 }
    ],
    explanation: "Aspek Sosial Budaya & Jejaring Kerja: Menunjukkan empati dan solidaritas tim."
  },
  {
    id: 90, category: "TKP",
    text: "Aplikasi kerja mengalami pembaruan tampilan yang membingungkan banyak pengguna internal. Langkah Anda?",
    options: [
      { label: "A", text: "Menunggu pengguna terbiasa sendiri", score: 2 },
      { label: "B", text: "Membuat FAQ singkat dan membuka sesi tanya jawab agar transisi berjalan lancar", score: 5 },
      { label: "C", text: "Mengembalikan ke versi lama tanpa izin", score: 1 },
      { label: "D", text: "Hanya membantu rekan dekat saja", score: 3 },
      { label: "E", text: "Mengarahkan semua keluhan ke pusat bantuan", score: 4 }
    ],
    explanation: "Aspek TIK & Pelayanan Publik: Proaktif membantu pengguna beradaptasi dengan teknologi."
  },
  {
    id: 91, category: "TKP",
    text: "Anda diminta menjadi ketua panitia acara kantor padahal belum pernah punya pengalaman memimpin acara besar. Sikap Anda?",
    options: [
      { label: "A", text: "Menolak karena takut gagal", score: 2 },
      { label: "B", text: "Menerima sebagai tantangan, belajar dari pengalaman senior, dan membentuk tim kerja yang solid", score: 5 },
      { label: "C", text: "Menerima tapi menyerahkan semua tugas ke wakil", score: 3 },
      { label: "D", text: "Minta digantikan orang lain", score: 1 },
      { label: "E", text: "Menjalankan seadanya saja", score: 4 }
    ],
    explanation: "Aspek Profesionalisme & Kepemimpinan: Berani mengambil tanggung jawab dan terus belajar."
  },
  {
    id: 92, category: "TKP",
    text: "Di ruang publik, Anda melihat dua kelompok warga berdebat panas soal isu suku dan agama. Sikap Anda?",
    options: [
      { label: "A", text: "Merekam dan menyebarkannya agar viral", score: 1 },
      { label: "B", text: "Ikut membela kelompok saya", score: 2 },
      { label: "C", text: "Berusaha menenangkan dengan kepala dingin atau melapor ke pihak berwenang jika berpotensi ricuh", score: 5 },
      { label: "D", text: "Pergi meninggalkan tempat", score: 3 },
      { label: "E", text: "Menonton dari jauh", score: 4 }
    ],
    explanation: "Aspek Anti Radikalisme & Sosial Budaya: Berperan aktif menjaga ketertiban dan persatuan."
  },
  {
    id: 93, category: "TKP",
    text: "Target pekerjaan bulanan Anda sudah selesai 3 hari lebih cepat dari jadwal. Apa yang Anda lakukan?",
    options: [
      { label: "A", text: "Santai dan bermain game di kantor", score: 1 },
      { label: "B", text: "Melakukan pengecekan ulang kualitas pekerjaan dan menawarkan bantuan kepada rekan yang masih sibuk", score: 5 },
      { label: "C", text: "Menunda pengiriman hingga hari terakhir", score: 2 },
      { label: "D", text: "Pulang lebih awal setiap hari", score: 3 },
      { label: "E", text: "Mengerjakan proyek sampingan pribadi", score: 4 }
    ],
    explanation: "Aspek Profesionalisme: Inisiatif tinggi dan peduli pada pencapaian tim."
  },
  {
    id: 94, category: "TKP",
    text: "Ada informasi penting di grup kantor yang ternyata belum dibaca oleh salah satu rekan yang sedang cuti namun terdampak. Sikap Anda?",
    options: [
      { label: "A", text: "Membiarkan karena itu salahnya tidak membaca grup", score: 2 },
      { label: "B", text: "Menghubunginya secara pribadi saat ia siap untuk memastikan informasi penting tersampaikan", score: 5 },
      { label: "C", text: "Tidak melakukan apa-apa", score: 1 },
      { label: "D", text: "Menyuruhnya membaca ratusan chat lama", score: 3 },
      { label: "E", text: "Melaporkan ke atasan", score: 4 }
    ],
    explanation: "Aspek Jejaring Kerja: Menjaga komunikasi yang efektif dan empatik."
  },
  {
    id: 95, category: "TKP",
    text: "Saat presentasi di depan pimpinan, data yang Anda tampilkan ternyata terdapat salah ketik angka. Tindakan Anda?",
    options: [
      { label: "A", text: "Terus lanjut berharap tidak ada yang sadar", score: 1 },
      { label: "B", text: "Menyalahkan tim pengolah data", score: 2 },
      { label: "C", text: "Mengoreksi angka tersebut saat itu juga dengan jujur dan segera mengirim revisi setelah rapat", score: 5 },
      { label: "D", text: "Menutup rapat secepatnya", score: 3 },
      { label: "E", text: "Mengatakan itu data perkiraan", score: 4 }
    ],
    explanation: "Aspek Profesionalisme & Integritas: Jujur dan akurat dalam menyajikan informasi."
  },
  {
    id: 96, category: "TKP",
    text: "Warga datang meminta informasi yang ternyata bukan kewenangan unit kerja Anda. Sikap Anda?",
    options: [
      { label: "A", text: "Menyuruhnya mencari sendiri", score: 1 },
      { label: "B", text: "Menjelaskan dengan sopan dan mengarahkannya langsung ke unit atau petugas yang tepat", score: 5 },
      { label: "C", text: "Mengatakan 'bukan urusan saya'", score: 2 },
      { label: "D", text: "Memberikan jawaban asal-asalan", score: 3 },
      { label: "E", text: "Memintanya datang besok", score: 4 }
    ],
    explanation: "Aspek Pelayanan Publik: Memberikan kepastian dan kemudahan akses informasi bagi warga."
  },
  {
    id: 97, category: "TKP",
    text: "Anda mendapatkan kesempatan mengikuti program sertifikasi keahlian gratis dari instansi. Sikap Anda?",
    options: [
      { label: "A", text: "Mengikuti hanya untuk mendapatkan sertifikat", score: 3 },
      { label: "B", text: "Mengikuti dengan sungguh-sungguh dan menerapkan ilmunya untuk meningkatkan mutu kerja unit", score: 5 },
      { label: "C", text: "Menolak karena tidak ada uang saku", score: 1 },
      { label: "D", text: "Datang terlambat di setiap sesi", score: 2 },
      { label: "E", text: "Berbagi materi hanya jika diminta", score: 4 }
    ],
    explanation: "Aspek Pengembangan Diri & Profesionalisme: Memanfaatkan fasilitas instansi untuk peningkatan kinerja."
  },
  {
    id: 98, category: "TKP",
    text: "Suasana ruang kerja menjadi kurang kondusif karena ada dua rekan yang sedang berselisih paham. Tindakan Anda?",
    options: [
      { label: "A", text: "Ikut memanasi suasana", score: 1 },
      { label: "B", text: "Berpihak pada salah satu teman dekat", score: 2 },
      { label: "C", text: "Bersikap netral dan mendorong keduanya berdialog dengan kepala dingin demi kelancaran kerja", score: 5 },
      { label: "D", text: "Mengadu ke divisi lain", score: 3 },
      { label: "E", text: "Pindah meja kerja", score: 4 }
    ],
    explanation: "Aspek Jejaring Kerja & Sosial Budaya: Berperan positif menjaga kondusivitas lingkungan kerja."
  },
  {
    id: 99, category: "TKP",
    text: "Anda diminta mengelola anggaran kegiatan kecil di unit kerja. Prinsip utama yang Anda pegang adalah...",
    options: [
      { label: "A", text: "Menghabiskan seluruh anggaran meski tidak perlu", score: 2 },
      { label: "B", text: "Transparan, efisien, sesuai kebutuhan nyata, dan disertai bukti pertanggungjawaban lengkap", score: 5 },
      { label: "C", text: "Menyimpan sisa anggaran untuk pribadi", score: 1 },
      { label: "D", text: "Membuat kuitansi fiktif agar laporan rapi", score: 1 },
      { label: "E", text: "Menyerahkan pencatatan ke orang lain tanpa dicek", score: 3 }
    ],
    explanation: "Aspek Integritas & Akuntabilitas: Pengelolaan sumber daya negara harus transparan dan jujur."
  },
  {
    id: 100, category: "TKP",
    text: "Secara keseluruhan, apa motivasi terbesar Anda menjadi Aparatur Sipil Negara (ASN)?",
    options: [
      { label: "A", text: "Mencari status sosial tinggi di masyarakat", score: 2 },
      { label: "B", text: "Ingin mengabdikan keahlian untuk melayani masyarakat dan memajukan instansi secara profesional", score: 5 },
      { label: "C", text: "Mencari pekerjaan yang santai dan tanpa target", score: 1 },
      { label: "D", text: "Hanya mengikuti keinginan orang tua", score: 3 },
      { label: "E", text: "Mendapatkan jaminan pensiun semata", score: 4 }
    ],
    explanation: "Aspek Pelayanan Publik & Profesionalisme: Integritas pengabdian dan orientasi pelayanan adalah ruh utama ASN."
  }
];