// js/data-karakter.js
// Peta Materi Mentor, Indikator Terperinci, & 5 Episode Simulasi Berantai per Karakter

window.KARAKTER_UTAMA = [
  // ==================== 01. RELIGIUS ====================
  {
    kode: 'religius',
    num: '01',
    nama: 'Religius',
    icon: '🤲',
    akarNilai: 'Bertakwa',
    singkat: 'Keselarasan antara keyakinan, ibadah, dan akhlak dalam keseharian.',
    quote: '"Ibadah yang sejati tercermin dari akhlak yang menenangkan sesama."',
    mentorIntro: {
      mengapaPenting: 'Di usia SMP, kamu mulai dihadapkan pada banyak pilihan pergaulan dan arus informasi digital yang cepat. Karakter religius bukan sekadar hafalan teori agama, melainkan jangkar batin yang menjaga agar ucapan, sikap, dan keputusanmu tetap selaras antara ibadah kepada Tuhan dan kebaikan kepada sesama manusia.',
      brainstorming: [
        'Pernahkah kamu melihat seseorang yang rajin beribadah, tetapi masih mudah mengejek temannya? Menurutmu, bagian mana yang belum selaras?',
        'Bagaimana cara menunjukkan sikap religius yang santun di sekolah yang siswanya memiliki beragam latar belakang?'
      ]
    },
    indikatorDetail: [
      { kode: 'REL-1', dimensi: 'Praktik Ibadah', teks: 'Menjalankan ibadah wajib tepat waktu dengan kesadaran sendiri tanpa menunda-nunda.' },
      { kode: 'REL-2', dimensi: 'Akhlak Sosial', teks: 'Membiasakan budaya senyum, salam, sapa, dan tutur kata santun kepada guru, staf, maupun teman.' },
      { kode: 'REL-3', dimensi: 'Toleransi & Empati', teks: 'Menghormati teman yang berbeda keyakinan serta membela teman yang diperlakukan tidak adil.' },
      { kode: 'REL-4', dimensi: 'Amanah Lingkungan', teks: 'Menjaga kebersihan tempat ibadah dan merawat fasilitas sekolah sebagai wujud rasa syukur.' }
    ],
    konteksOpsi: [
      'Menjaga ketepatan waktu ibadah wajib di sekolah maupun di rumah',
      'Membiasakan senyum, salam, sapa dan tutur kata santun setiap hari',
      'Menghormati perbedaan dan melindungi teman dari ejekan'
    ],
    // 5 EPISODE SIMULASI BERANTAI (Alur Sehari-hari dari Pagi hingga Pulang Sekolah)
    simulasiCerita: {
      judul: 'Satu Hari Penuh Ujian Akhlak di SMPN 49',
      pengantar: 'Ikuti perjalanan harimu sejak tiba di gerbang sekolah hingga waktu pulang. Setiap keputusanmu akan membentuk alur cerita berikutnya dan memetakan indikator karakter religiusmu.',
      episodes: [
        {
          babak: 'Episode 1 • Pukul 06.25 WIB di Gerbang Sekolah',
          situasi: 'Kamu tiba di gerbang SMPN 49 Jakarta dan melihat guru piket serta petugas kebersihan sekolah sedang menyapa siswa. Di belakangmu, teman-temanmu berjalan terburu-buru sambil menunduk menatap layar ponsel tanpa menyapa.',
          opsi: [
            { teks: 'Menghentikan langkah sejenak, tersenyum, mengucap salam kepada guru piket dan menyapa petugas kebersihan.', indikator: 'REL-2', skor: 20, respon: 'Sapaan tulusmu mencairkan suasana pagi. Petugas kebersihan tersenyum hangat dan mendoakan kelancaran belajarmu hari ini.' },
            { teks: 'Mengangguk singkat dari jauh sambil tetap berjalan cepat mengikuti arus teman.', indikator: 'REL-2', skor: 10, respon: 'Kamu tetap menjaga sopan santun dasar, meski sapaan lisan yang hangat sebenarnya jauh lebih bermakna.' },
            { teks: 'Ikut menunduk melihat ponsel agar tidak perlu berbasa-basi.', indikator: 'REL-2', skor: 0, respon: 'Kesibukan dengan gawai membuatmu melewatkan kesempatan menebar salam dan menghormati orang yang lebih tua.' }
          ]
        },
        {
          babak: 'Episode 2 • Pukul 09.45 WIB di Koridor Kelas',
          situasi: 'Saat jam istirahat pertama, seorang siswa baru yang logat daerahnya masih kental tidak sengaja menjatuhkan kotak bekalnya. Dua siswa di dekatnya mulai menirukan logatnya sambil tertawa.',
          opsi: [
            { teks: 'Segera menghampiri, membantu memungut kotak bekalnya, lalu mengajaknya duduk bersama di bangku koridor.', indikator: 'REL-3', skor: 20, respon: 'Tindakan empatimu menghentikan ejekan tanpa perlu memicu pertengkaran. Siswa baru itu merasa diterima dan dihargai.' },
            { teks: 'Menegur dua siswa tersebut dengan nada tinggi dan emosional di depan banyak orang.', indikator: 'REL-3', skor: 10, respon: 'Niatmu membela teman sudah baik, namun kemarahan yang meledak justru membuat suasana koridor menjadi tegang.' },
            { teks: 'Pura-pura tidak melihat karena khawatir ikut menjadi bahan tertawaan.', indikator: 'REL-3', skor: 0, respon: 'Membiarkan perundungan terjadi di depan mata berarti membiarkan nilai kasih sayang kalah oleh rasa takut.' }
          ]
        },
        {
          babak: 'Episode 3 • Pukul 12.10 WIB Saat Bel Istirahat Kedua',
          situasi: 'Azan Zuhur berkumandang. Di saat yang sama, teman sebangkumu mengajakmu langsung ke kantin dulu karena khawatir menu favorit habis, lalu beribadah di akhir waktu istirahat.',
          opsi: [
            { teks: 'Mengajak temanmu beribadah terlebih dahulu di awal waktu, baru kemudian ke kantin bersama.', indikator: 'REL-1', skor: 20, respon: 'Konsistensimu mengutamakan ibadah di awal waktu memberi pengaruh positif bagi sahabatmu.' },
            { teks: 'Pergi ke musala sendirian lebih dulu, dan berjanji menyusul teman ke kantin setelah selesai.', indikator: 'REL-1', skor: 15, respon: 'Kamu teguh menjaga ketepatan waktu ibadahmu sendiri dengan cara yang ramah.' },
            { teks: 'Mengikuti ajakan teman ke kantin hingga waktu istirahat hampir habis dan ibadah menjadi terburu-buru.', indikator: 'REL-1', skor: 5, respon: 'Menunda ibadah demi urusan perut membuat kekhusyukan ibadahmu berkurang.' }
          ]
        },
        {
          babak: 'Episode 4 • Pukul 12.35 WIB di Area Tempat Ibadah',
          situasi: 'Setelah selesai beribadah, kamu melihat beberapa perlengkapan ibadah (mukena/sarung) tergeletak berantakan di lantai dan lantai teras sedikit basah terkena jejak kaki.',
          opsi: [
            { teks: 'Melipat perlengkapan ibadah tersebut dengan rapi dan meletakkannya kembali ke rak sebelum keluar.', indikator: 'REL-4', skor: 20, respon: 'Kepedulianmu menjaga rumah ibadah membuat jamaah berikutnya dapat beribadah dengan nyaman.' },
            { teks: 'Hanya merapikan perlengkapan yang kamu pakai sendiri lalu segera pergi.', indikator: 'REL-4', skor: 10, respon: 'Kamu sudah bertanggung jawab atas barangmu, namun kepekaan terhadap kenyamanan bersama masih bisa ditingkatkan.' },
            { teks: 'Langsung keluar karena merasa ada petugas khusus yang bertugas merapikannya.', indikator: 'REL-4', skor: 0, respon: 'Menjaga kesucian dan kerapian tempat ibadah adalah tanggung jawab setiap pelajar yang menggunakannya.' }
          ]
        },
        {
          babak: 'Episode 5 • Pukul 14.30 WIB Saat Diskusi Kelompok Sore',
          situasi: 'Kelompokmu sedang menyusun jadwal kerja kelompok akhir pekan. Salah satu anggota menyampaikan bahwa ia tidak bisa hadir Minggu pagi karena harus mengikuti kegiatan ibadah rutin di gereja/pura.',
          opsi: [
            { teks: 'Menghargai jadwal ibadahnya dan mengusulkan pergeseran waktu diskusi ke Sabtu siang atau Minggu sore.', indikator: 'REL-3', skor: 20, respon: 'Sikap toleransimu menciptakan ruang kolaborasi yang adil dan menghormati hak beribadah setiap warga sekolah.' },
            { teks: 'Memintanya tetap menyusul di tengah diskusi setelah ibadahnya selesai tanpa mengubah jadwal.', indikator: 'REL-3', skor: 10, respon: 'Cukup akomodatif, namun menyesuaikan jadwal bersama akan membuatnya lebih terlibat utuh.' },
            { teks: 'Mengeluh bahwa jadwal kelompok menjadi ribet karena urusan pribadinya.', indikator: 'REL-3', skor: 0, respon: 'Menghormati waktu ibadah pemeluk agama lain adalah wujud nyata nilai ketakwaan dan kebinekaan.' }
          ]
        }
      ]
    },
    misiInspirasi: {
      judul: 'Jejak Karakter: Religius',
      panduanBebas: 'Dokumentasikan aksi nyata yang mencerminkan ketakwaan, keramahan salam, toleransi, atau kepedulianmu merawat tempat ibadah di sekolah maupun di rumah. Contoh: merapikan perlengkapan musala sekolah, berbagi kebaikan dengan teman, atau kegiatan keagamaan keluarga.',
      target: 2
    }
  },

  // ==================== 02. JUJUR ====================
  {
    kode: 'jujur',
    num: '02',
    nama: 'Jujur',
    icon: '💛',
    akarNilai: 'Berintegritas',
    singkat: 'Berkata benar, bekerja orisinal, dan berani bertanggung jawab.',
    quote: '"Kejujuran adalah bab pertama dalam buku kebijaksanaan."',
    mentorIntro: {
      mengapaPenting: 'Di dunia sekolah maupun dunia kerja kelak, kecerdasan tanpa kejujuran justru berbahaya. Karakter jujur membangun reputasi dirimu sebagai pribadi yang dapat dipercaya—baik dalam hasil ujian, pengelolaan amanah kelas, maupun keberanian mengakui kekeliruan.',
      brainstorming: [
        'Mengapa menyontek saat ulangan sebenarnya merugikan diri sendiri meskipun menghasilkan angka bagus di kertas?',
        'Apa yang membuat seseorang takut mengakui kesalahan kecil, dan bagaimana cara melatih keberanian untuk berkata jujur?'
      ]
    },
    indikatorDetail: [
      { kode: 'JJR-1', dimensi: 'Kejujuran Akademik', teks: 'Mengerjakan tugas dan ujian secara mandiri tanpa menyontek atau menjiplak karya teman.' },
      { kode: 'JJR-2', dimensi: 'Amanah Barang & Dana', teks: 'Mengembalikan barang temuan dan mengelola uang kas/titipan secara transparan.' },
      { kode: 'JJR-3', dimensi: 'Akuntabilitas Diri', teks: 'Berani mengakui kesalahan secara terbuka tanpa menyalahkan orang lain atau mengarang alasan.' },
      { kode: 'JJR-4', dimensi: 'Keterbukaan Informasi', teks: 'Menyampaikan pesan dan laporan kegiatan sesuai fakta yang sebenarnya.' }
    ],
    konteksOpsi: [
      'Mengerjakan seluruh ulangan dan tugas murni dari kemampuan sendiri',
      'Berani mengakui kesalahan tanpa mencari-cari alasan',
      'Menjaga amanah barang temuan atau titipan dengan jujur'
    ],
    simulasiCerita: {
      judul: 'Ujian Kejujuran di Balik Angka dan Amanah',
      pengantar: 'Hadapi lima situasi nyata yang sering menguji integritas pelajar SMP. Lihat bagaimana setiap pilihanmu memengaruhi kepercayaan orang di sekitarmu.',
      episodes: [
        {
          babak: 'Episode 1 • Pukul 07.15 WIB Sebelum Jam Pertama',
          situasi: 'Kamu baru teringat bahwa tugas PR Matematika belum selesai dikerjakan. Teman sebangkumu menyodorkan buku tugasnya dan berkata, "Salin punya aku saja cepat, keburu bel masuk!"',
          opsi: [
            { teks: 'Menolak menyalin, mengerjakan sebisa mungkin dalam sisa waktu, lalu melapor jujur kepada guru.', indikator: 'JJR-1', skor: 20, respon: 'Guru menghargai kejujuranmu dan memberikan kesempatan perbaikan. Kamu menjaga harga diri dan kejujuran akademikmu.' },
            { teks: 'Menyalin sebagian jawaban agar terlihat sudah mengerjakan.', indikator: 'JJR-1', skor: 5, respon: 'Menyalin jawaban teman tetap merupakan ketidakjujuran akademik yang menutupi bagian materi yang belum kamu pahami.' },
            { teks: 'Menyalin seluruh pekerjaan teman dan mengganti beberapa kalimat agar tidak ketahuan.', indikator: 'JJR-1', skor: 0, respon: 'Kamu mungkin lolos dari teguran hari ini, tetapi kamu menipu dirimu sendiri tentang kemampuanmu yang sebenarnya.' }
          ]
        },
        {
          babak: 'Episode 2 • Pukul 10.00 WIB di Kantin Sekolah',
          situasi: 'Kamu membeli makanan seharga Rp8.000 dengan uang Rp20.000. Karena antrean ramai, ibu kantin keliru memberikan uang kembalian sebesar Rp17.000 (lebih Rp5.000).',
          opsi: [
            { teks: 'Langsung menghitung ulang di depan ibu kantin dan mengembalikan kelebihan Rp5.000 tersebut.', indikator: 'JJR-2', skor: 20, respon: 'Ibu kantin sangat berterima kasih. Uang Rp5.000 itu tidak sebanding dengan ketenangan hati dan berkah kejujuranmu.' },
            { teks: 'Menyimpannya dulu dan baru mengembalikannya besok kalau ingat.', indikator: 'JJR-2', skor: 10, respon: 'Menunda mengembalikan hak orang lain berisiko membuatmu lupa atau tergoda menggunakannya.' },
            { teks: 'Menganggapnya sebagai rezeki tambahan untuk membeli minuman.', indikator: 'JJR-2', skor: 0, respon: 'Mengambil kelebihan kembalian yang bukan hakmu merugikan pedagang kecil dan melatih kebiasaan tidak jujur.' }
          ]
        },
        {
          babak: 'Episode 3 • Pukul 11.20 WIB Saat Ulangan Harian',
          situasi: 'Pengawas ujian keluar kelas sebentar untuk mengambil lembar soal cadangan. Beberapa teman di baris belakang mulai berbisik menanyakan jawaban nomor 15 kepadamu.',
          opsi: [
            { teks: 'Memberi isyarat tangan agar tenang dan tetap fokus menunduk pada lembar jawaban sendiri.', indikator: 'JJR-1', skor: 20, respon: 'Keteguhanmu menjaga suasana ujian tetap kondusif dan membuktikan bahwa integritas tidak bergantung pada ada tidaknya pengawas.' },
            { teks: 'Membisikkan jawaban karena merasa tidak enak hati jika menolak teman dekat.', indikator: 'JJR-1', skor: 5, respon: 'Membantu teman berbuat curang bukanlah bentuk kesetiakawanan yang sehat.' },
            { teks: 'Ikut bertanya jawaban nomor lain yang belum kamu yakini.', indikator: 'JJR-1', skor: 0, respon: 'Sekali membuka pintu kecurangan, nilai ujian kehilangan makna kejujurannya.' }
          ]
        },
        {
          babak: 'Episode 4 • Pukul 13.00 WIB di Ruang Kelas',
          situasi: 'Saat sedang bercanda di dekat meja guru, sikumu tidak sengaja menyenggol gelas kaca milik wali kelas hingga jatuh dan pecah, sementara kelas sedang kosong.',
          opsi: [
            { teks: 'Segera membersihkan pecahan kaca dengan hati-hati lalu menemui wali kelas untuk mengakui kesalahan dan meminta maaf.', indikator: 'JJR-3', skor: 20, respon: 'Wali kelas justru memuji keberanianmu bertanggung jawab. Kesalahan yang diakui dengan tulus selalu menemukan jalan penyelesaian.' },
            { teks: 'Membersihkan pecahannya saja tanpa melapor kepada wali kelas.', indikator: 'JJR-3', skor: 10, respon: 'Tindakanmu menjaga keamanan kelas sudah baik, namun keterbukaan melapor akan menyempurnakan tanggung jawabmu.' },
            { teks: 'Cepat-cepat keluar kelas dan berpura-pura tidak tahu saat ditanya.', indikator: 'JJR-3', skor: 0, respon: 'Menyembunyikan kesalahan membuatmu terus diliputi rasa cemas dan berpotensi membuat orang lain tertuduh.' }
          ]
        },
        {
          babak: 'Episode 5 • Pukul 15.15 WIB di Rumah',
          situasi: 'Orang tuamu menanyakan hasil ulangan yang dibagikan hari ini. Nilaimu kebetulan mendapat 68 (di bawah KKTP 75), sementara lembar ulangan masih ada di dalam tas.',
          opsi: [
            { teks: 'Menunjukkan kertas ulangan apa adanya, menjelaskan bagian materi yang masih sulit, dan meminta dukungan belajar.', indikator: 'JJR-4', skor: 20, respon: 'Keterbukaanmu membuat orang tua bangga pada kejujuranmu dan siap membantumu memperbaiki nilai pada remedial.' },
            { teks: 'Mengatakan bahwa kertas ulangan belum dibagikan oleh guru.', indikator: 'JJR-4', skor: 0, respon: 'Kebohongan kecil hanya menunda masalah dan merusak kepercayaan orang tua saat rapor dibagikan nanti.' },
            { teks: 'Menjawab singkat "lumayan" tanpa menunjukkan kertasnya.', indikator: 'JJR-4', skor: 10, respon: 'Kurang terbuka. Jujur tentang kesulitan belajar adalah langkah pertama menuju perbaikan.' }
          ]
        }
      ]
    },
    misiInspirasi: {
      judul: 'Jejak Karakter: Jujur',
      panduanBebas: 'Abadikan bukti aksi kejujuranmu secara bebas sesuai pengalaman nyatamu. Contoh: menyerahkan barang temuan ke ruang piket/guru, foto lembar ujian yang dikerjakan mandiri disertai catatan refleksi, atau laporan transparansi kegiatan kelas.',
      target: 1
    }
  },

  // ==================== 03. DISIPLIN ====================
  {
    kode: 'disiplin',
    num: '03',
    nama: 'Disiplin',
    icon: '⏰',
    akarNilai: 'Berintegritas & Mandiri',
    singkat: 'Menghargai waktu, tata tertib, dan kesepakatan bersama.',
    quote: '"Disiplin adalah jembatan antara cita-cita dan pencapaian."',
    mentorIntro: {
      mengapaPenting: 'Banyak siswa mengira disiplin itu mengekang kebebasan. Padahal sebaliknya: orang yang tidak disiplin justru diperbudak oleh rasa malas dan kebiasaan menunda. Dengan disiplin waktu, tata tertib, dan komitmen tugas, kamu punya kendali penuh atas harimu.',
      brainstorming: [
        'Apa dampak berantai yang terjadi jika satu siswa saja terlambat datang saat mendapat giliran piket pagi?',
        'Bagaimana cara mengatur batas waktu penggunaan HP di malam hari agar pagi hari selalu segar?'
      ]
    },
    indikatorDetail: [
      { kode: 'DSP-1', dimensi: 'Ketepatan Waktu', teks: 'Hadir di sekolah sebelum bel masuk dan mengikuti pergantian jam pelajaran tepat waktu.' },
      { kode: 'DSP-2', dimensi: 'Kepatuhan Tata Tertib', teks: 'Mengenakan seragam dan atribut sekolah lengkap serta mematuhi aturan penggunaan gawai.' },
      { kode: 'DSP-3', dimensi: 'Tanggung Jawab Piket', teks: 'Melaksanakan tugas kebersihan kelas sesuai jadwal tanpa perlu diingatkan berulang kali.' },
      { kode: 'DSP-4', dimensi: 'Komitmen Tugas', teks: 'Menyelesaikan dan mengumpulkan tugas pembelajaran sebelum tenggat waktu berakhir.' }
    ],
    konteksOpsi: [
      'Tiba di gerbang sekolah sebelum bel masuk berbunyi',
      'Menjalankan jadwal piket kelas tepat waktu dan tuntas',
      'Mengumpulkan seluruh tugas sebelum tenggat waktu'
    ],
    simulasiCerita: {
      judul: 'Mengendalikan Waktu di Tengah Godaan Sehari-hari',
      pengantar: 'Uji konsistensi disiplinmu mulai dari malam sebelum sekolah hingga pengelolaan tenggat tugas kelas.',
      episodes: [
        {
          babak: 'Episode 1 • Pukul 21.30 WIB di Kamar Tidur',
          situasi: 'Kamu sudah menyiapkan buku pelajaran untuk besok. Tiba-tiba notifikasi grup gim mengajakmu mabar satu ronde lagi yang biasanya memakan waktu 45 menit.',
          opsi: [
            { teks: 'Menolak ajakan mabar dengan santun, meletakkan HP di luar jangkauan kasur, dan langsung tidur.', indikator: 'DSP-1', skor: 20, respon: 'Tidur cukup membuatmu bangun pukul 05.00 WIB dengan bugar dan tidak terburu-buru.' },
            { teks: 'Menonton video pendek sebentar sampai pukul 22.30 WIB baru tidur.', indikator: 'DSP-1', skor: 10, respon: 'Jam tidurmu mundur satu jam, sehingga pagi hari terasa sedikit berat saat bangun.' },
            { teks: 'Ikut bermain hingga tengah malam karena merasa masih kuat bangun pagi.', indikator: 'DSP-1', skor: 0, respon: 'Kurang tidur menurunkan konsentrasi belajar dan memicu keterlambatan keesokan paginya.' }
          ]
        },
        {
          babak: 'Episode 2 • Pukul 06.10 WIB Sebelum Berangkat',
          situasi: 'Saat bercermin sebelum berangkat, kamu menyadari dasi sekolahmu terselip dan belum terpasang, sementara jam menunjukkan pukul 06.12 WIB.',
          opsi: [
            { teks: 'Mencari dasi dengan tenang di laci seragam selama 2 menit hingga lengkap sebelum berangkat.', indikator: 'DSP-2', skor: 20, respon: 'Kelengkapan atribut menunjukkan rasa hormatmu pada identitas sekolah dan ketertiban diri.' },
            { teks: 'Berangkat tanpa dasi dengan rencana meminjam dasi cadangan teman di kelas.', indikator: 'DSP-2', skor: 10, respon: 'Mengandalkan pinjaman teman tidak menyelesaikan akar masalah kerapian dirimu.' },
            { teks: 'Membiarkannya tanpa dasi karena merasa tidak akan diperiksa hari ini.', indikator: 'DSP-2', skor: 0, respon: 'Meremehkan aturan kecil adalah awal dari melemahnya kedisiplinan.' }
          ]
        },
        {
          babak: 'Episode 3 • Pukul 06.25 WIB di Ruang Kelas',
          situasi: 'Hari ini adalah jadwal piket kelompokmu. Kamu sudah tiba lebih awal, sementara dua anggota piket lainnya belum datang dan lantai kelas masih berdebu.',
          opsi: [
            { teks: 'Langsung mengambil sapu dan mulai membersihkan bagian depan kelas sambil menunggu teman datang.', indikator: 'DSP-3', skor: 20, respon: 'Inisiatifmu membuat kelas bersih tepat waktu sebelum bel masuk dan menginspirasi teman yang baru datang.' },
            { teks: 'Duduk menunggu di bangku sampai semua anggota piket berkumpul lengkap.', indikator: 'DSP-3', skor: 10, respon: 'Menunggu tanpa mulai bergerak berisiko membuat tugas piket tidak selesai sebelum pelajaran dimulai.' },
            { teks: 'Membiarkan kelas kotor sebagai bentuk protes kepada teman piket yang telat.', indikator: 'DSP-3', skor: 0, respon: 'Kelas yang kotor merugikan kenyamanan belajar seluruh warga kelas, termasuk dirimu sendiri.' }
          ]
        },
        {
          babak: 'Episode 4 • Pukul 10.15 WIB Pergantian Jam Pelajaran',
          situasi: 'Bel istirahat telah berakhir. Guru mata pelajaran berikutnya belum memasuki kelas karena sedang berjalan dari ruang guru.',
          opsi: [
            { teks: 'Segera duduk di bangku, menyiapkan buku dan alat tulis mata pelajaran tersebut dengan tenang.', indikator: 'DSP-2', skor: 20, respon: 'Kesiapanmu menjaga ketertiban kelas dan mempermudah guru langsung memulai pembelajaran efektif.' },
            { teks: 'Tetap mengobrol di dekat pintu sampai guru terlihat di ujung koridor.', indikator: 'DSP-2', skor: 10, respon: 'Suasana kelas menjadi bising dan mengganggu kelas sebelah yang sudah mulai belajar.' },
            { teks: 'Keluar kelas menuju kantin untuk membeli minuman sebentar.', indikator: 'DSP-2', skor: 0, respon: 'Meninggalkan kelas saat jam pelajaran berlangsung melanggar tata tertib sekolah.' }
          ]
        },
        {
          babak: 'Episode 5 • Pukul 16.00 WIB Pengumpulan Tugas Daring',
          situasi: 'Ada tugas proyek yang tenggat pengumpulannya pukul 20.00 WIB malam ini. Kamu baru menyelesaikan 80% bagiannya.',
          opsi: [
            { teks: 'Menyelesaikan sisa 20% sekarang juga dan mengunggahnya pukul 17.30 WIB jauh sebelum batas waktu.', indikator: 'DSP-4', skor: 20, respon: 'Mengumpulkan lebih awal menghindarkanmu dari kendala sinyal atau error teknis di menit-menit terakhir.' },
            { teks: 'Menunda pengerjaan hingga pukul 19.45 WIB karena merasa waktunya masih cukup.', indikator: 'DSP-4', skor: 10, respon: 'Mengerjakan di mepet tenggat waktu rawan membuat hasil tugas kurang teliti.' },
            { teks: 'Melewati tenggat waktu dan baru mengumpulkan keesokan harinya.', indikator: 'DSP-4', skor: 0, respon: 'Keterlambatan berulang menunjukkan perlunya perbaikan manajemen waktu.' }
          ]
        }
      ]
    },
    misiInspirasi: {
      judul: 'Jejak Karakter: Disiplin',
      panduanBebas: 'Dokumentasikan bukti kedisiplinanmu sesuai target atau konteks kegiatanmu. Contoh: foto selfie hadir di gerbang sekolah sebelum bel masuk, foto kelas rapi setelah piket pagi, atau meja belajar yang tertata rapi sesuai jadwal.',
      target: 3
    }
  },

  // ==================== 04. TANGGUH ====================
  {
    kode: 'tangguh',
    num: '04',
    nama: 'Tangguh',
    icon: '💪',
    akarNilai: 'Mandiri',
    singkat: 'Bangkit dari kegagalan, mengelola tekanan, dan pantang menyerah.',
    quote: '"Pelaut ulung tidak lahir dari laut yang tenang, melainkan dari badai yang berhasil dilewati."',
    mentorIntro: {
      mengapaPenting: 'Tidak ada siswa yang selalu mendapat nilai 100 atau selalu menang dalam setiap lomba. Pembeda utama antara pelajar yang sukses dan yang mudah menyerah adalah cara pandang saat gagal: apakah ia menganggap kegagalan sebagai akhir, atau sebagai bahan evaluasi untuk bangkit lebih kuat.',
      brainstorming: [
        'Ingat satu momen ketika kamu merasa kesulitan dalam pelajaran atau olahraga. Apa yang membuatmu akhirnya berhasil melewatinya?',
        'Mengapa menyalahkan keadaan atau orang lain saat gagal justru membuat kita semakin lemah?'
      ]
    },
    indikatorDetail: [
      { kode: 'TGH-1', dimensi: 'Pola Pikir Bertumbuh', teks: 'Memandang nilai rendah atau kesalahan sebagai bahan evaluasi belajar, bukan akhir kemampuan.' },
      { kode: 'TGH-2', dimensi: 'Ketekunan Proses', teks: 'Tetap tekun menyelesaikan tugas atau latihan yang sulit hingga tuntas tanpa mengeluh.' },
      { kode: 'TGH-3', dimensi: 'Pengendalian Emosi', teks: 'Mampu menenangkan diri saat menghadapi tekanan ujian, lomba, atau kritik.' },
      { kode: 'TGH-4', dimensi: 'Sportivitas', teks: 'Menerima kekalahan secara lapang dada dan memberi apresiasi kepada lawan yang menang.' }
    ],
    konteksOpsi: [
      'Memperbaiki nilai mata pelajaran yang masih di bawah target',
      'Menyelesaikan proyek atau soal sulit sampai tuntas tanpa menyerah',
      'Menjaga emosi tetap tenang dan sportif saat menghadapi kekalahan'
    ],
    simulasiCerita: {
      judul: 'Bangkit Melampaui Batas dan Kegagalan',
      pengantar: 'Rasakan berbagai tantangan akademik dan non-akademik, lalu pilih respons mental yang paling membangun ketangguhanmu.',
      episodes: [
        {
          babak: 'Episode 1 • Saat Pembagian Hasil Ulangan',
          situasi: 'Lembar ulangan dibagikan dan nilaimu 62, padahal kamu sudah belajar semalam. Teman di sebelahmu mendapat 90 dan mulai membanding-bandingkan.',
          opsi: [
            { teks: 'Menarik napas dalam, menandai soal yang salah, dan mencatat topik yang perlu ditanyakan ke guru.', indikator: 'TGH-1', skor: 20, respon: 'Kamu mengubah rasa kecewa menjadi langkah analisis yang terukur. Inilah ciri pola pikir bertumbuh.' },
            { teks: 'Menyimpan kertas di tas dengan murung dan enggan membahasnya seharian.', indikator: 'TGH-1', skor: 10, respon: 'Wajar merasa kecewa sejenak, namun jangan berlarut-larut tanpa menyusun langkah perbaikan.' },
            { teks: 'Menggerutu bahwa soal buatan guru terlalu menjebak dan tidak adil.', indikator: 'TGH-1', skor: 0, respon: 'Menyalahkan faktor luar membuatmu berhenti mengevaluasi cara belajarmu sendiri.' }
          ]
        },
        {
          babak: 'Episode 2 • Menghadapi Soal Proyek yang Rumit',
          situasi: 'Dalam tugas Informatika/IPA, percobaan atau kode programmu mengalami error sebanyak empat kali berturut-turut, sementara jam pelajaran tinggal 15 menit.',
          opsi: [
            { teks: 'Memeriksa alur langkah satu per satu dengan tenang hingga menemukan titik kesalahan kecilnya.', indikator: 'TGH-2', skor: 20, respon: 'Ketekunanmu membuahkan hasil! Percobaan kelima berhasil berjalan lancar.' },
            { teks: 'Meminta teman yang sudah selesai untuk mengirimkan file hasilnya saja.', indikator: 'TGH-2', skor: 0, respon: 'Menyerah sebelum menuntaskan proses membuatmu kehilangan keterampilan memecahkan masalah.' },
            { teks: 'Menghentikan percobaan dan mengumpulkan seadanya yang masih error.', indikator: 'TGH-2', skor: 10, respon: 'Masih ada sisa waktu 15 menit yang sebenarnya cukup untuk menelusuri sumber masalah.' }
          ]
        },
        {
          babak: 'Episode 3 • Menerima Masukan Kritik dari Guru Pembina',
          situasi: 'Karya poster atau latihan pidatomu dikritik oleh guru pembina karena alurnya masih kurang tajam dan perlu direvisi ulang sebelum lomba.',
          opsi: [
            { teks: 'Mencatat poin masukan guru dengan antusias dan segera membuat draf revisi yang lebih kuat.', indikator: 'TGH-3', skor: 20, respon: 'Kamu melihat kritik sebagai nutrisi untuk berkembang, bukan serangan pribadi.' },
            { teks: 'Menerima masukan dengan wajah cemberut dan merevisi hanya bagian kecil saja.', indikator: 'TGH-3', skor: 10, respon: 'Keterbukaan menerima masukan akan mempercepat peningkatan kualitas karyamu.' },
            { teks: 'Meminta mundur dari persiapan lomba karena merasa usahamu tidak dihargai.', indikator: 'TGH-3', skor: 0, respon: 'Mundur saat dikoreksi menghambat mental juaramu.' }
          ]
        },
        {
          babak: 'Episode 4 • Pertandingan Antar-Kelas (Class Meeting)',
          situasi: 'Tim kelasmu kalah tipis di babak semifinal setelah berjuang keras. Beberapa anggota tim mulai saling menyalahkan atas gol terakhir lawan.',
          opsi: [
            { teks: 'Mengajak tim bersalaman dengan tim lawan, lalu menyemangati rekan setim bahwa semua sudah berjuang maksimal.', indikator: 'TGH-4', skor: 20, respon: 'Sikap sportif dan kepemimpinan emosionalmu menjaga persatuan kelas tetap utuh.' },
            { teks: 'Diam menjauh dari lapangan karena kesal dengan kekalahan tersebut.', indikator: 'TGH-4', skor: 10, respon: 'Mengelola kekecewaan memang butuh waktu, namun sportivitas perlu tetap ditunjukkan.' },
            { teks: 'Ikut menyalahkan kiper atau pemain belakang di depan penonton.', indikator: 'TGH-4', skor: 0, respon: 'Saling menyalahkan saat kalah hanya memperburuk luka tim.' }
          ]
        },
        {
          babak: 'Episode 5 • Hari Pelaksanaan Ujian Perbaikan (Remedial)',
          situasi: 'Hari remedial tiba. Kamu sudah belajar 3 hari terakhir. Saat membuka soal, ada satu soal uraian yang membutuhkan penalaran panjang.',
          opsi: [
            { teks: 'Membaca perlahan, menuliskan hal yang diketahui terlebih dahulu, lalu menyusun jawabannya tahap demi tahap.', indikator: 'TGH-2', skor: 20, respon: 'Ketenangan dan ketekunanmu mengantarkanmu melampaui target KKTP dengan memuaskan!' },
            { teks: 'Mengisi sebaris kalimat singkat karena malas berpikir panjang.', indikator: 'TGH-2', skor: 10, respon: 'Usahamu sudah mulai membaik, namun ketuntasan berpikir masih bisa dimaksimalkan.' },
            { teks: 'Mengosongkan jawaban karena langsung merasa tidak bisa.', indikator: 'TGH-2', skor: 0, respon: 'Jangan pernah menyerah sebelum mencoba menuliskan langkah berpikirmu.' }
          ]
        }
      ]
    },
    misiInspirasi: {
      judul: 'Jejak Karakter: Tangguh',
      panduanBebas: 'Dokumentasikan bukti kegigihanmu menaklukkan tantangan belajar atau latihan. Contoh: foto hasil perbaikan nilai/tugas sulit yang akhirnya selesai, catatan latihan soal mandiri, atau dokumentasi latihan lomba yang penuh perjuangan.',
      target: 2
    }
  },

  // ==================== 05. KRITIS ====================
  {
    kode: 'kritis',
    num: '05',
    nama: 'Kritis',
    icon: '🧠',
    akarNilai: 'Mandiri',
    singkat: 'Berpikir logis, menguji bukti, dan tidak mudah terpengaruh hoaks.',
    quote: '"Jangan telan informasi mentah-mentah; ujilah dengan bukti dan nalar."',
    mentorIntro: {
      mengapaPenting: 'Setiap hari layar ponselmu dibanjiri ribuan potongan video, berita viral, dan opini yang belum tentu benar. Pelajar yang kritis tidak mudah terprovokasi oleh judul sensasional. Ia terbiasa bertanya: "Apa buktinya? Dari mana sumbernya? Apakah informasi ini masuk akal?"',
      brainstorming: [
        'Ciri-ciri apa yang biasanya muncul pada pesan berantai hoaks di grup WhatsApp atau media sosial?',
        'Bagaimana cara menyampaikan pendapat kritis di kelas tanpa terkesan menggurui atau merendahkan teman?'
      ]
    },
    indikatorDetail: [
      { kode: 'KRT-1', dimensi: 'Verifikasi Sumber', teks: 'Memeriksa kredibilitas sumber dan kebenaran fakta sebelum mempercayai atau menyebarkan informasi.' },
      { kode: 'KRT-2', dimensi: 'Analisis Bukti', teks: 'Membedakan antara fakta objektif yang memiliki bukti dan opini atau asumsi pribadi.' },
      { kode: 'KRT-3', dimensi: 'Penalaran Logis', teks: 'Menarik kesimpulan berdasarkan data dan argumen yang masuk akal, bukan ikut-ikutan.' },
      { kode: 'KRT-4', dimensi: 'Rasa Ingin Tahu Ilmiah', teks: 'Mengajukan pertanyaan bermutu yang menggali alasan ("mengapa" dan "bagaimana") dalam diskusi.' }
    ],
    konteksOpsi: [
      'Memeriksa fakta dan sumber setiap informasi viral sebelum dibagikan',
      'Membiasakan bertanya "apa buktinya" saat menganalisis masalah',
      'Membandingkan minimal dua sumber tepercaya saat mengerjakan tugas'
    ],
    simulasiCerita: {
      judul: 'Detektif Nalar di Era Banjir Informasi',
      pengantar: 'Uji ketajaman logikamu dalam menyaring kabar burung, menganalisis data diskusi, dan menjaga keamanan digital.',
      episodes: [
        {
          babak: 'Episode 1 • Pesan Berantai di Grup Kelas',
          situasi: 'Muncul pesan teruskan (forwarded) di grup kelas: "INFO RESMI: Besok sekolah diliburkan karena pemadaman listrik total. Klik tautan bit.ly/libur-smp49 untuk mengisi daftar hadir daring."',
          opsi: [
            { teks: 'Memeriksa kejanggalan tautan mencurigakan, mengecek info ke wali kelas, lalu mengingatkan teman agar tidak mengeklik tautan tersebut.', indikator: 'KRT-1', skor: 20, respon: 'Analisis tepat! Tautan itu adalah jebakan phishing. Sikap kritismu menyelamatkan data pribadi seluruh kelas.' },
            { teks: 'Bertanya di grup "Ini beneran nggak?" tanpa mengecek ke sumber resmi.', indikator: 'KRT-1', skor: 10, respon: 'Keraguanmu sudah bagus, namun langkah verifikasi langsung ke kanal resmi jauh lebih efektif.' },
            { teks: 'Langsung meneruskan pesan ke grup keluarga dan mengeklik tautannya.', indikator: 'KRT-1', skor: 0, respon: 'Menerima informasi tanpa verifikasi membuatmu rentan menjadi korban penipuan digital.' }
          ]
        },
        {
          babak: 'Episode 2 • Diskusi Kelompok IPA/IPS',
          situasi: 'Dalam diskusi tentang sampah plastik di sekolah, seorang teman berpendapat: "Menurutku sampah plastik nggak masalah, soalnya di kelasku tong sampahnya selalu kosong tiap sore."',
          opsi: [
            { teks: 'Mengajak kelompok mengecek tempat pembuangan sementara sekolah dan data volume sampah harian agar kesimpulannya berbasis fakta menyeluruh.', indikator: 'KRT-2', skor: 20, respon: 'Kamu membedakan pengamatan sempit dengan data menyeluruh. Argumen kelompokmu menjadi sangat kuat.' },
            { teks: 'Langsung menyetujui pendapatnya karena memang tong sampah kelas terlihat kosong.', indikator: 'KRT-2', skor: 5, respon: 'Tong sampah kelas kosong karena sudah dipindahkan petugas, bukan berarti sampah tidak dihasilkan.' },
            { teks: 'Menertawakan pendapat teman tersebut karena dianggap tidak logis.', indikator: 'KRT-2', skor: 0, respon: 'Berpikir kritis harus disampaikan dengan santun dan berbasis data, bukan merendahkan.' }
          ]
        },
        {
          babak: 'Episode 3 • Mencari Referensi Tugas Makalah',
          situasi: 'Kamu menemukan sebuah blog anonim tanpa nama penulis yang memuat angka statistik mengejutkan, sementara situs resmi kementerian/lembaga riset menyajikan angka yang berbeda.',
          opsi: [
            { teks: 'Menggunakan data dari situs resmi lembaga riset dan mencantumkan sumber rujukannya secara jelas.', indikator: 'KRT-1', skor: 20, respon: 'Kamu menerapkan standar literasi informasi yang akurat dan dapat dipertanggungjawabkan.' },
            { teks: 'Menggabungkan kedua angka tersebut agar terlihat banyak referensi.', indikator: 'KRT-1', skor: 5, respon: 'Menggabungkan data valid dengan sumber anonim justru merusak akurasi tulisanmu.' },
            { teks: 'Memilih angka dari blog anonim karena lebih dramatis untuk judul tugas.', indikator: 'KRT-1', skor: 0, respon: 'Kebenaran ilmiah mengutamakan validitas sumber, bukan sensasi.' }
          ]
        },
        {
          babak: 'Episode 4 • Rumor Pertengkaran Antar-Teman',
          situasi: 'Seorang teman bercerita dengan berapi-api bahwa siswa kelas sebelah menjelek-jelekkan kelasmu, dan mengajakmu membalas di kolom komentar media sosial.',
          opsi: [
            { teks: 'Menahan diri, menanyakan bukti langsung, dan mengajak klarifikasi baik-baik daripada terpancing emosi.', indikator: 'KRT-3', skor: 20, respon: 'Kamu tidak mudah diadu domba oleh rumor sepihak. Nalar sehatmu mencegah konflik yang tidak perlu.' },
            { teks: 'Ikut kesal dan menyebarkan cerita itu ke teman-teman lain di kelas.', indikator: 'KRT-3', skor: 5, respon: 'Menyebarkan rumor yang belum terkonfirmasi hanya memperkeruh suasana antar-kelas.' },
            { teks: 'Langsung menulis komentar balasan yang pedas di media sosial.', indikator: 'KRT-3', skor: 0, respon: 'Reaksi impulsif tanpa cek fakta sering kali berujung pada penyesalan.' }
          ]
        },
        {
          babak: 'Episode 5 • Sesi Tanya Jawab Presentasi Kelas',
          situasi: 'Kelompok penyaji baru saja memaparkan solusi penghematan listrik di kelas. Kamu melihat ada bagian rencana yang biayanya terlalu besar untuk kas kelas.',
          opsi: [
            { teks: 'Mengajukan pertanyaan konstruktif: "Idenya menarik, bagaimana strategi kelompok kalian menyesuaikan biayanya dengan kas kelas yang ada?"', indikator: 'KRT-4', skor: 20, respon: 'Pertanyaan kritismu membantu penyaji menyempurnakan solusinya agar benar-benar bisa diterapkan!' },
            { teks: 'Diam saja meski tahu rencana itu sulit dijalankan.', indikator: 'KRT-4', skor: 10, respon: 'Keberanian menyampaikan analisis secara santun akan membuat diskusi kelas jauh lebih hidup.' },
            { teks: 'Berkomentar "Idenya nggak masuk akal dan pemborosan!" tanpa memberi saran.', indikator: 'KRT-4', skor: 5, respon: 'Kritik yang tajam sebaiknya disertai pertanyaan atau solusi yang membangun.' }
          ]
        }
      ]
    },
    misiInspirasi: {
      judul: 'Jejak Karakter: Kritis',
      panduanBebas: 'Dokumentasikan bukti kemampuanmu menguji informasi atau menganalisis masalah secara logis. Contoh: foto tangkapan layar analisis cek fakta sebuah berita viral (fakta vs hoaks beserta buktinya), atau peta konsep perbandingan dua sumber belajar.',
      target: 1
    }
  }
  // ==================== 06. KREATIF ====================
  ,{
    kode: 'kreatif',
    num: '06',
    nama: 'Kreatif',
    icon: '🎨',
    akarNilai: 'Mandiri',
    singkat: 'Menciptakan ide baru dan solusi bermanfaat dari keterbatasan.',
    quote: '"Kreativitas adalah kecerdasan yang sedang bersenang-senang memecahkan masalah."',
    mentorIntro: {
      mengapaPenting: 'Kreativitas bukan hanya milik anak yang jago menggambar atau bermain musik. Kreativitas adalah cara berpikir untuk menemukan jalan keluar baru ketika sumber daya terbatas, waktu sempit, atau masalah terasa buntu. Pelajar kreatif selalu bertanya: "Cara lain apa yang lebih baik dan lebih menarik?"',
      brainstorming: [
        'Barang bekas apa di sekitar kelas atau rumah yang sebenarnya bisa diubah menjadi benda berguna?',
        'Bagaimana cara membuat presentasi kelompok agar teman-teman sekelas antusias menyimak dan tidak mengantuk?'
      ]
    },
    indikatorDetail: [
      { kode: 'KRF-1', dimensi: 'Orisinalitas Gagasan', teks: 'Menghasilkan ide segar dan tidak sekadar meniru contoh yang sudah ada.' },
      { kode: 'KRF-2', dimensi: 'Solusi dalam Keterbatasan', teks: 'Mampu memanfaatkan bahan sederhana atau barang daur ulang menjadi karya bermanfaat.' },
      { kode: 'KRF-3', dimensi: 'Eksplorasi Media', teks: 'Menyajikan tugas dan proyek dengan visual, cerita, atau pendekatan yang menarik.' },
      { kode: 'KRF-4', dimensi: 'Keluwesan Berpikir', teks: 'Terbuka mencoba alternatif baru ketika rencana awal menemui hambatan.' }
    ],
    konteksOpsi: [
      'Mendaur ulang barang bekas menjadi karya fungsional yang berguna',
      'Merancang media presentasi atau poster dengan konsep orisinal',
      'Mengusulkan ide segar untuk mengatasi masalah kebersihan/kerapian kelas'
    ],
    simulasiCerita: {
      judul: 'Menemukan Solusi Segar di Tengah Keterbatasan',
      pengantar: 'Ikuti tantangan kreatif dalam proyek kelas dan kehidupan sehari-hari. Lihat bagaimana ide orisinal lahir dari keterbatasan.',
      episodes: [
        {
          babak: 'Episode 1 • Perencanaan Proyek Kampanye Lingkungan',
          situasi: 'Kelompokmu ditugaskan membuat media kampanye pemilahan sampah di sekolah, namun anggaran kas kelompok sangat terbatas dan waktu pengerjaan hanya dua hari.',
          opsi: [
            { teks: 'Mengumpulkan kardus kemasan bekas, tutup botol warna-warni, dan spidol untuk membuat papan edukasi 3D interaktif.', indikator: 'KRF-2', skor: 20, respon: 'Keterbatasan biaya justru melahirkan karya ramah lingkungan yang selaras dengan pesan kampanyemu!' },
            { teks: 'Mencetak poster standar berukuran A4 di kertas HVS biasa.', indikator: 'KRF-2', skor: 10, respon: 'Tugas memang selesai, namun pesan kampanyemu kurang mencuri perhatian warga sekolah.' },
            { teks: 'Mengusulkan patungan mahal untuk membeli perlengkapan jadi di toko.', indikator: 'KRF-2', skor: 0, respon: 'Mengandalkan pembelian barang jadi melewatkan proses berpikir kreatif.' }
          ]
        },
        {
          babak: 'Episode 2 • Menyusun Konsep Presentasi Kelas',
          situasi: 'Materi presentasi kelompokmu cukup padat dan penuh teori. Kelompok sebelumnya baru saja tampil dengan membaca teks penuh di layar sehingga kelas mulai mengantuk.',
          opsi: [
            { teks: 'Mengubah teks panjang menjadi alur cerita singkat, infografis visual, dan membuka sesi dengan pertanyaan tebak kasus.', indikator: 'KRF-3', skor: 20, respon: 'Pendekatan visual dan interaktifmu langsung menghidupkan fokus seluruh kelas!' },
            { teks: 'Menambahkan animasi transisi yang ramai di setiap kalimat panjang.', indikator: 'KRF-3', skor: 10, respon: 'Visual menarik penting, tetapi inti masalahnya adalah menyederhanakan teks agar mudah dipahami.' },
            { teks: 'Tetap membacakan seluruh paragraf buku paket agar tidak ada materi yang terlewat.', indikator: 'KRF-3', skor: 0, respon: 'Presentasi yang hanya membaca teks membuat audiens cepat kehilangan minat.' }
          ]
        },
        {
          babak: 'Episode 3 • Kendala Teknis Sebelum Tampil',
          situasi: 'Lima menit sebelum giliran tampil, file presentasi di laptop mengalami kendala format sehingga beberapa gambar tidak muncul.',
          opsi: [
            { teks: 'Menggambar sketsa diagram langsung di papan tulis dengan spidol warna sambil menjelaskan alurnya secara runtut.', indikator: 'KRF-4', skor: 20, respon: 'Keluwesan berpikirmu menyelamatkan kelompok! Guru memuji kesiapan dan penguasaan materimu.' },
            { teks: 'Meminta penundaan tampil ke minggu depan karena kendala teknis.', indikator: 'KRF-4', skor: 5, respon: 'Menunda tampil menghilangkan kesempatan melatih ketangkasan mencari alternatif solusi.' },
            { teks: 'Panik dan menyalahkan teman yang bertugas menyimpan file.', indikator: 'KRF-4', skor: 0, respon: 'Kepanikan dan saling menyalahkan menghambat munculnya solusi cepat.' }
          ]
        },
        {
          babak: 'Episode 4 • Masalah Sudut Kelas yang Berantakan',
          situasi: 'Alat-alat kebersihan kelas (sapu, kemoceng, pengki) sering terjatuh dan berserakan di pojok belakang kelas karena tidak ada tempat gantungnya.',
          opsi: [
            { teks: 'Merancang rak gantung sederhana dari potongan kayu/pipa bekas bersama teman piket dengan label nama alat.', indikator: 'KRF-1', skor: 20, respon: 'Solusi praktis dan orisinalmu membuat sudut kelas rapi setiap hari!' },
            { teks: 'Menumpuk semua alat kebersihan di balik pintu agar tidak terlihat.', indikator: 'KRF-1', skor: 5, respon: 'Menyembunyikan masalah bukan solusi jangka panjang yang rapi.' },
            { teks: 'Membiarkannya saja sampai pihak sekolah memasangkan lemari baru.', indikator: 'KRF-1', skor: 0, respon: 'Pelajar kreatif mengambil inisiatif menciptakan perbaikan dari hal-hal kecil di sekitarnya.' }
          ]
        },
        {
          babak: 'Episode 5 • Tugas Membuat Karya Bebas Bertema Karakter',
          situasi: 'Kamu diminta membuat karya refleksi tentang arti kejujuran. Banyak teman memilih membuat poster kutipan yang mirip dari internet.',
          opsi: [
            { teks: 'Membuat komik strip 4 panel tentang pengalaman nyata siswa SMP yang dilema saat menemukan barang berharga.', indikator: 'KRF-1', skor: 20, respon: 'Karya orisinal yang berangkat dari pengalaman nyata jauh lebih menyentuh pembaca!' },
            { teks: 'Mengambil template poster populer dan mengganti warna serta jenis hurufnya saja.', indikator: 'KRF-1', skor: 10, respon: 'Modifikasi visual sudah lumayan, namun menggali ide cerita sendiri akan membuat karyamu lebih otentik.' },
            { teks: 'Menyalin gambar dan kutipan persis dari hasil pencarian internet.', indikator: 'KRF-1', skor: 0, respon: 'Menjiplak karya orang lain bertentangan dengan nilai kreativitas dan kejujuran.' }
          ]
        }
      ]
    },
    misiInspirasi: {
      judul: 'Jejak Karakter: Kreatif',
      panduanBebas: 'Dokumentasikan karya atau ide kreatifmu secara bebas. Contoh: foto kerajinan dari barang daur ulang, sketsa solusi untuk merapikan sudut belajar/kelas, atau karya desain infografis buatanmu sendiri.',
      target: 1
    }
  },

  // ==================== 07. KOLABORATIF ====================
  {
    kode: 'kolaboratif',
    num: '07',
    nama: 'Kolaboratif',
    icon: '🧩',
    akarNilai: 'Peduli',
    singkat: 'Bekerja sama secara adil, menyimak rekan, dan mengelola perbedaan.',
    quote: '"Sendiri kita melangkah cepat, bersama kita melangkah jauh."',
    mentorIntro: {
      mengapaPenting: 'Di dunia nyata, proyek besar tidak pernah dikerjakan sendirian. Kolaborasi bukan sekadar membagi tugas menjadi potongan terpisah, melainkan menyatukan kekuatan tiap anggota, mendengarkan teman yang pendiam, dan menyelesaikan perbedaan pendapat tanpa merusak kekompakan tim.',
      brainstorming: [
        'Apa yang biasanya membuat sebuah kerja kelompok menjadi tidak adil, dan bagaimana cara mencegahnya sejak awal diskusi?',
        'Bagaimana sikapmu jika idemu tidak terpilih dalam voting kelompok?'
      ]
    },
    indikatorDetail: [
      { kode: 'KLB-1', dimensi: 'Pembagian Peran Adil', teks: 'Membagi tugas kelompok secara proporsional dan menuntaskan bagian tanggung jawab masing-masing.' },
      { kode: 'KLB-2', dimensi: 'Inklusivitas Tim', teks: 'Mengajak seluruh anggota berpendapat, termasuk teman yang pendiam atau kurang percaya diri.' },
      { kode: 'KLB-3', dimensi: 'Resolusi Konflik', teks: 'Menengahi perbedaan pendapat dengan kepala dingin dan mencari titik temu bersama.' },
      { kode: 'KLB-4', dimensi: 'Gotong Royong', teks: 'Terlibat aktif dalam kerja bakti, piket kelas, dan kegiatan kolektif sekolah.' }
    ],
    konteksOpsi: [
      'Membagi tugas kelompok secara adil dan menuntaskan bagianku tepat waktu',
      'Mengajak teman yang pendiam untuk ikut menyumbang ide dalam diskusi',
      'Bergotong royong menjaga kebersihan kelas dan lingkungan sekolah'
    ],
    simulasiCerita: {
      judul: 'Menyatukan Perbedaan dalam Kerja Tim',
      pengantar: 'Hadapi dinamika kerja kelompok dan kegiatan kelas untuk melatih kepemimpinan kolaboratifmu.',
      episodes: [
        {
          babak: 'Episode 1 • Pembentukan Kelompok Proyek',
          situasi: 'Guru membagi kelompok secara acak. Satu anggota di kelompokmu dikenal pendiam dan jarang berbicara saat diskusi, sementara dua lainnya sangat dominan.',
          opsi: [
            { teks: 'Membuka ruang diskusi dengan menanyakan pendapat semua anggota satu per satu, termasuk teman yang pendiam.', indikator: 'KLB-2', skor: 20, respon: 'Ternyata teman yang pendiam itu memiliki ide desain yang brilian! Timmu menjadi jauh lebih solid.' },
            { teks: 'Membiarkan dua teman yang dominan mengatur semuanya agar cepat selesai.', indikator: 'KLB-2', skor: 5, respon: 'Tim kehilangan potensi kontribusi dari anggota lain yang tidak diberi kesempatan.' },
            { teks: 'Mengeluh kepada guru untuk meminta pindah ke kelompok teman dekat.', indikator: 'KLB-2', skor: 0, respon: 'Kolaborasi justru melatihmu mampu bekerja sama dengan siapa saja.' }
          ]
        },
        {
          babak: 'Episode 2 • Perselisihan Pembagian Tugas',
          situasi: 'Dua anggota tim bersitegang karena sama-sama menolak bagian merangkum materi dan menuduh bagian tersebut paling berat.',
          opsi: [
            { teks: 'Memecah bagian merangkum menjadi dua sub-topik kecil dan menawarkan diri membantu mengecek hasil akhirnya bersama.', indikator: 'KLB-3', skor: 20, respon: 'Mediasi adilmu meredakan ketegangan dan membuat semua anggota kembali fokus bekerja.' },
            { teks: 'Mengambil alih semua bagian yang diperebutkan untuk dikerjakan sendirian di rumah.', indikator: 'KLB-3', skor: 10, respon: 'Niatmu baik agar tugas selesai, namun anggota lain jadi tidak belajar bertanggung jawab.' },
            { teks: 'Ikut berdebat memihak salah satu teman.', indikator: 'KLB-3', skor: 0, respon: 'Memihak dalam konflik internal justru memecah belah kelompok.' }
          ]
        },
        {
          babak: 'Episode 3 • Ide Utama Tidak Terpilih',
          situasi: 'Kamu mengusulkan tema poster yang menurutmu sangat bagus, tetapi mayoritas anggota kelompok memilih konsep lain setelah voting.',
          opsi: [
            { teks: 'Menerima keputusan bersama dengan lapang dada dan memberikan dukungan penuh pada konsep terpilih.', indikator: 'KLB-1', skor: 20, respon: 'Kedewasaanmu menjaga semangat tim tetap tinggi dan kompak.' },
            { teks: 'Tetap ikut mengerjakan bagian tugasmu namun dengan setengah hati.', indikator: 'KLB-1', skor: 10, respon: 'Komitmen pada keputusan kolektif membutuhkan dukungan tulus dari seluruh anggota.' },
            { teks: 'Menarik diri dari diskusi karena merasa idemu diabaikan.', indikator: 'KLB-1', skor: 0, respon: 'Sikap egois menghambat kerja sama tim.' }
          ]
        },
        {
          babak: 'Episode 4 • Anggota Tim Mengalami Kendala',
          situasi: 'Sehari sebelum pengumpulan laporan, salah satu anggota mengabarkan bahwa ia sakit demam sehingga bagian kesimpulannya belum selesai.',
          opsi: [
            { teks: 'Mendoakan kesembuhannya, lalu mengajak anggota lain membagi sisa bagian tersebut agar laporan tetap tuntas tepat waktu.', indikator: 'KLB-4', skor: 20, respon: 'Solidaritas dan empati timmu membuat proyek selesai dengan hasil membanggakan.' },
            { teks: 'Mencoret namanya dari daftar kelompok tanpa konfirmasi lebih dulu.', indikator: 'KLB-4', skor: 0, respon: 'Ketika rekan terkena musibah sakit, tim yang baik saling menopang, bukan menyingkirkan.' },
            { teks: 'Membiarkan bagian kesimpulan kosong dan menjelaskan ke guru saat tampil.', indikator: 'KLB-4', skor: 10, respon: 'Menutup kekurangan tim bersama-sama jauh lebih baik daripada membiarkan hasil karya tidak utuh.' }
          ]
        },
        {
          babak: 'Episode 5 • Kegiatan Jumat Bersih Sekolah',
          situasi: 'Seluruh siswa diminta membersihkan taman dan selokan depan kelas. Sebagian siswa sudah selesai menyapu area mereka lebih cepat.',
          opsi: [
            { teks: 'Mengajak teman-teman yang sudah selesai untuk membantu kelompok lain yang areanya masih penuh daun kering.', indikator: 'KLB-4', skor: 20, respon: 'Semangat gotong royongmu mempercepat pekerjaan seluruh kelas dan mempererat kebersamaan!' },
            { teks: 'Duduk santai mengobrol sambil melihat teman lain masih bekerja.', indikator: 'KLB-4', skor: 10, respon: 'Tugas bagianmu sudah selesai, namunuluran bantuan kecil akan sangat berarti bagi teman lain.' },
            { teks: 'Langsung pergi ke kantin sebelum kegiatan bersih-bersih dinyatakan selesai.', indikator: 'KLB-4', skor: 0, respon: 'Meninggalkan kegiatan bersama sebelum tuntas mengurangi rasa kebersamaan.' }
          ]
        }
      ]
    },
    misiInspirasi: {
      judul: 'Jejak Karakter: Kolaboratif',
      panduanBebas: 'Dokumentasikan momen kerja sama atau gotong royongmu secara bebas. Contoh: foto diskusi kelompok belajar, gotong royong membersihkan kelas/lingkungan, atau bekerja sama membantu pekerjaan rumah bersama keluarga.',
      target: 2
    }
  },

  // ==================== 08. KOMUNIKATIF ====================
  {
    kode: 'komunikatif',
    num: '08',
    nama: 'Komunikatif',
    icon: '🗣️',
    akarNilai: 'Peduli',
    singkat: 'Menyampaikan gagasan dengan jelas, menyimak aktif, dan berkomunikasi empatik.',
    quote: '"Kata-kata yang tepat dan empatik mampu membangun jembatan di atas jurang perbedaan."',
    mentorIntro: {
      mengapaPenting: 'Banyak ide hebat gagal dipahami hanya karena disampaikan dengan cara yang ragu-ragu atau justru terlalu kasar. Pelajar yang komunikatif tahu cara menyampaikan pendapat dengan jelas, berani berbicara di depan kelas, menyimak lawan bicara tanpa memotong, serta menolak ajakan buruk secara tegas namun tetap santun.',
      brainstorming: [
        'Mengapa menjadi pendengar yang baik sama pentingnya dengan pandai berbicara?',
        'Bagaimana kalimat yang tepat untuk menolak ajakan teman membolos agar ia tidak tersinggung namun tetap tahu sikap tegasmu?'
      ]
    },
    indikatorDetail: [
      { kode: 'KMN-1', dimensi: 'Kejelasan Gagasan', teks: 'Menyampaikan ide, pertanyaan, atau presentasi secara runtut, jelas, dan percaya diri.' },
      { kode: 'KMN-2', dimensi: 'Menyimak Aktif', teks: 'Mendengarkan penjelasan guru atau pendapat teman hingga tuntas tanpa memotong pembicaraan.' },
      { kode: 'KMN-3', dimensi: 'Komunikasi Asertif', teks: 'Mampu menyatakan ketidaksetujuan atau menolak ajakan negatif secara tegas namun tetap santun.' },
      { kode: 'KMN-4', dimensi: 'Etika Digital', teks: 'Menggunakan bahasa yang sopan dan jelas saat mengirim pesan kepada guru maupun di grup kelas.' }
    ],
    konteksOpsi: [
      'Berani menyampaikan pendapat atau presentasi di depan kelas dengan percaya diri',
      'Menolak ajakan negatif teman dengan kalimat tegas namun tetap santun',
      'Menyimak aktif saat orang lain berbicara dan menjaga etika pesan digital'
    ],
    simulasiCerita: {
      judul: 'Jembatan Kata dalam Pergaulan dan Kelas',
      pengantar: 'Latih kecerdasan komunikasimu dalam situasi presentasi, pesan digital kepada guru, hingga menolak tekanan teman sebaya.',
      episodes: [
        {
          babak: 'Episode 1 • Mengirim Pesan WhatsApp ke Guru',
          situasi: 'Kamu berhalangan hadir sekolah karena sakit dan perlu mengirim pesan izin kepada wali kelas pada pukul 06.15 WIB.',
          opsi: [
            { teks: 'Mengawali dengan salam, menyebutkan nama lengkap dan kelas, menjelaskan alasan izin dengan sopan, lalu menutup dengan terima kasih.', indikator: 'KMN-4', skor: 20, respon: 'Pesanmu jelas, santun, dan memudahkan wali kelas mencatat presensi dengan akurat.' },
            { teks: 'Mengetik singkat: "Pak hari ini saya izin sakit ya" tanpa menyebutkan nama dan kelas.', indikator: 'KMN-4', skor: 10, respon: 'Guru mengajar ratusan siswa sehingga pesan tanpa identitas lengkap membingungkan penerima.' },
            { teks: 'Mengirim pesan dengan singkatan gaul seperti "P, izin sakit pak tq".', indikator: 'KMN-4', skor: 0, respon: 'Komunikasi kepada guru membutuhkan etika kesantunan dan kelengkapan informasi.' }
          ]
        },
        {
          babak: 'Episode 2 • Ajakan Keluar Area Sekolah Saat Jam Kosong',
          situasi: 'Sahabat dekatmu mengajakmu melompat pagar belakang untuk jajan di luar sekolah saat jam kosong, lalu berkata: "Ayo dong, masa sama sahabat sendiri nggak kompak?"',
          opsi: [
            { teks: 'Menatapnya tenang dan berkata: "Aku menghargai pertemanan kita, tapi aku nggak mau melanggar aturan sekolah. Yuk ke kantin dalam saja."', indikator: 'KMN-3', skor: 20, respon: 'Komunikasi asertif yang matang! Kamu menolak perilakunya dengan tegas tanpa menyerang pribadinya.' },
            { teks: 'Membentaknya di depan teman lain: "Kamu itu selalu bikin masalah, jangan ajak-ajak aku!"', indikator: 'KMN-3', skor: 10, respon: 'Penolakanmu benar, tetapi nada agresif membuat temanmu merasa dipermalukan.' },
            { teks: 'Ikut keluar pagar karena tidak enak hati menolak ajakan sahabat.', indikator: 'KMN-3', skor: 0, respon: 'Kesulitan berkata "tidak" secara asertif membuatmu ikut menanggung risiko pelanggaran.' }
          ]
        },
        {
          babak: 'Episode 3 • Teman Sedang Menyampaikan Pendapat',
          situasi: 'Dalam diskusi kelas, seorang teman sedang menjelaskan idenya dengan agak terbata-bata karena gugup, dan kalimatnya kurang tepat.',
          opsi: [
            { teks: 'Menyimak dengan kontak mata yang ramah hingga ia selesai berbicara, lalu menanggapi bagian baiknya sebelum memberi saran.', indikator: 'KMN-2', skor: 20, respon: 'Sikap menyimak aktifmu memberi rasa aman dan menumbuhkan keberanian temanmu berbicara.' },
            { teks: 'Langsung memotong pembicaraannya di tengah kalimat untuk meluruskan maksudnya.', indikator: 'KMN-2', skor: 10, respon: 'Memotong pembicaraan membuat lawan bicara kehilangan kepercayaan diri.' },
            { teks: 'Berbisik-bisik dengan teman sebangku sambil tersenyum mengejek.', indikator: 'KMN-2', skor: 0, respon: 'Menertawakan teman yang sedang berusaha berbicara merusak iklim komunikasi kelas.' }
          ]
        },
        {
          babak: 'Episode 4 • Kesempatan Presentasi di Depan Kelas',
          situasi: 'Guru menawarkan kesempatan bagi perwakilan kelompok untuk memaparkan hasil diskusi selama 3 menit di depan papan tulis.',
          opsi: [
            { teks: 'Mengambil kesempatan tersebut, berdiri tegak, menyapa kelas dengan jelas, dan menjelaskan poin utama dengan suara lantang.', indikator: 'KMN-1', skor: 20, respon: 'Keberanianmu melatih kepercayaan diri dan membuat gagasan kelompokmu tersampaikan dengan sangat baik!' },
            { teks: 'Mau maju tetapi berbicara pelan sambil menutupi wajah dengan kertas catatan.', indikator: 'KMN-1', skor: 10, respon: 'Langkah awal yang bagus sudah berani maju; terus latih kontak mata dan volume suara.' },
            { teks: 'Saling tunjuk dan menolak maju karena takut salah bicara.', indikator: 'KMN-1', skor: 0, respon: 'Keterampilan berbicara di depan umum hanya tumbuh jika kamu berani mencobanya.' }
          ]
        },
        {
          babak: 'Episode 5 • Kesalahpahaman di Grup Chat Kelas',
          situasi: 'Sebuah pesan teks di grup kelas memicu salah paham karena tidak ada nada suara, sehingga dua teman mulai saling membalas dengan kalimat ketus.',
          opsi: [
            { teks: 'Mengajak keduanya meluruskan maksud pesan secara langsung saat bertemu atau via telepon dengan bahasa yang menenangkan.', indikator: 'KMN-3', skor: 20, respon: 'Kamu memahami bahwa komunikasi langsung jauh lebih efektif menyelesaikan salah paham daripada teks.' },
            { teks: 'Mengirim stiker tertawa di tengah perdebatan mereka.', indikator: 'KMN-3', skor: 0, respon: 'Reaksi yang tidak empatik justru memperpanas suasana.' },
            { teks: 'Diam saja dan keluar dari grup sementara waktu.', indikator: 'KMN-3', skor: 10, respon: 'Menghindari konflik memang aman, namun menjadi penengah yang bijak jauh lebih berdampak.' }
          ]
        }
      ]
    },
    misiInspirasi: {
      judul: 'Jejak Karakter: Komunikatif',
      panduanBebas: 'Dokumentasikan bukti keterampilan komunikasimu secara bebas. Contoh: foto saat kamu mempresentasikan materi di depan kelas, mewawancarai guru/teman tentang karakter baik, atau berdiskusi aktif dalam forum OSIS/kelas.',
      target: 1
    }
  },

  // ==================== 09. NASIONALIS ====================
  {
    kode: 'nasionalis',
    num: '09',
    nama: 'Nasionalis',
    icon: '🇮🇩',
    akarNilai: 'Peduli & Bertakwa',
    singkat: 'Cinta tanah air, bangga berbudaya Indonesia, dan mengutamakan kepentingan umum.',
    quote: '"Jangan tanyakan apa yang negara berikan padamu, tanyakan apa yang kamu berikan pada negara."',
    mentorIntro: {
      mengapaPenting: 'Nasionalisme pelajar zaman sekarang tidak diwujudkan dengan mengangkat senjata, melainkan dengan merawat persatuan di tengah keberagaman budaya Nusantara, bangga menggunakan Bahasa Indonesia yang baik, menghargai karya anak bangsa, serta peduli pada lingkungan dan fasilitas umum.',
      brainstorming: [
        'Tindakan sederhana apa di lingkungan sekolah yang menunjukkan rasa cinta tanah air dan penghargaan terhadap jasa pahlawan?',
        'Bagaimana cara melestarikan budaya daerah Nusantara agar tetap keren di mata generasi muda?'
      ]
    },
    indikatorDetail: [
      { kode: 'NSL-1', dimensi: 'Khidmat Kebangsaan', teks: 'Mengikuti upacara bendera dengan tertib, atribut lengkap, dan menyanyikan lagu kebangsaan penuh semangat.' },
      { kode: 'NSL-2', dimensi: 'Cinta Budaya & Bahasa', teks: 'Menggunakan Bahasa Indonesia yang baik, mengenal keragaman budaya Nusantara, serta bangga memakai batik/produk lokal.' },
      { kode: 'NSL-3', dimensi: 'Kepentingan Umum', teks: 'Mengutamakan kepentingan bersama di atas kepentingan pribadi dan menjaga fasilitas umum sekolah.' },
      { kode: 'NSL-4', dimensi: 'Persatuan dalam Keberagaman', teks: 'Menjalin persahabatan erat tanpa membeda-bedakan suku, daerah asal, maupun latar belakang.' }
    ],
    konteksOpsi: [
      'Mengikuti upacara bendera dengan khidmat dan atribut lengkap',
      'Menggunakan Bahasa Indonesia yang baik dan bangga memakai produk/budaya lokal',
      'Merawat fasilitas umum sekolah dan mengutamakan kepentingan bersama'
    ],
    simulasiCerita: {
      judul: 'Wujud Cinta Tanah Air dalam Langkah Pelajar',
      pengantar: 'Buktikan makna nasionalisme dalam sikap upacara, menjaga fasilitas publik, dan menghargai keragaman budaya Indonesia.',
      episodes: [
        {
          babak: 'Episode 1 • Senin Pagi Saat Upacara Bendera',
          situasi: 'Matahari pagi mulai terasa hangat di lapangan upacara SMPN 49 Jakarta. Di barisan belakang, beberapa teman mulai mengobrol pelan saat amanat pembina upacara.',
          opsi: [
            { teks: 'Tetap berdiri tegak dengan sikap sempurna, menyimak amanat pembina, dan memberi isyarat tenang kepada teman di sebelah.', indikator: 'NSL-1', skor: 20, respon: 'Sikap khidmatmu mencerminkan penghormatan terhadap bendera merah putih dan perjuangan para pahlawan.' },
            { teks: 'Ikut berbisik sebentar karena merasa pegal berdiri.', indikator: 'NSL-1', skor: 5, respon: 'Upacara bendera hanya berlangsung singkat; melatih ketahanan dan penghormatan adalah bagian dari karakter kebangsaan.' },
            { teks: 'Bercanda di barisan hingga ditegur petugas OSIS.', indikator: 'NSL-1', skor: 0, respon: 'Kurang menghargai kekhidmatan simbol-simbol negara.' }
          ]
        },
        {
          babak: 'Episode 2 • Merawat Fasilitas Umum Sekolah',
          situasi: 'Kamu melihat keran air di tempat cuci tangan koridor dibiarkan terbuka deras tanpa ada yang memakai, sementara di dinding dekatnya ada coretan spidol.',
          opsi: [
            { teks: 'Segera menutup keran air agar tidak terbuang percuma dan melaporkan coretan dinding ke pengurus kelas/petugas.', indikator: 'NSL-3', skor: 20, respon: 'Menjaga fasilitas publik dan sumber daya air adalah wujud nyata bela negara di lingkungan sekolah!' },
            { teks: 'Menutup keran air saja namun membiarkan coretan dinding.', indikator: 'NSL-3', skor: 15, respon: 'Tindakan menghemat air sudah sangat bagus; melapor agar dinding dibersihkan akan menjaga keindahan sekolah.' },
            { teks: 'Berjalan melewatinya karena merasa bukan kamu yang membuka keran tersebut.', indikator: 'NSL-3', skor: 0, respon: 'Rasa memiliki terhadap fasilitas bersama perlu terus ditumbuhkan.' }
          ]
        },
        {
          babak: 'Episode 3 • Hari Batik / Gelar Budaya Nusantara',
          situasi: 'Sekolah mengadakan hari berpakaian adat/batik Nusantara. Ada seorang teman yang merasa malu mengenakan pakaian adat daerahnya karena dianggap kuno.',
          opsi: [
            { teks: 'Memuji keunikan motif pakaian adatnya dan mengajak berfoto bersama dengan bangga.', indikator: 'NSL-2', skor: 20, respon: 'Apresiasimu menumbuhkan rasa bangga pada warisan budaya Indonesia!' },
            { teks: 'Mengatakan bahwa pakai seragam biasa memang lebih praktis.', indikator: 'NSL-2', skor: 5, respon: 'Melestarikan budaya bangsa dimulai dari rasa bangga mengenakannya.' },
            { teks: 'Ikut mengomentari model pakaian adatnya sebagai sesuatu yang aneh.', indikator: 'NSL-2', skor: 0, respon: 'Merendahkan budaya daerah sendiri melemahkan identitas kebangsaan.' }
          ]
        },
        {
          babak: 'Episode 4 • Memilih Produk & Karya Anak Bangsa',
          situasi: 'Dalam bazar kewirausahaan sekolah atau pembelian perlengkapan alat tulis, kamu melihat produk buatan UMKM lokal yang kualitasnya bagus berdampingan dengan produk impor.',
          opsi: [
            { teks: 'Memilih mendukung produk buatan lokal/UMKM sebagai bentuk kebanggaan pada karya anak bangsa.', indikator: 'NSL-2', skor: 20, respon: 'Dukunganmu membantu menggerakkan kemandirian ekonomi masyarakat sekitar.' },
            { teks: 'Membandingkan kualitasnya dengan objektif tanpa merendahkan produk lokal.', indikator: 'NSL-2', skor: 15, respon: 'Sikap objektif yang tetap menghargai karya dalam negeri.' },
            { teks: 'Menganggap semua produk buatan dalam negeri pasti kalah kualitasnya.', indikator: 'NSL-2', skor: 0, respon: 'Stigma negatif terhadap karya bangsa sendiri perlu diubah dengan mengenal kualitas produk lokal.' }
          ]
        },
        {
          babak: 'Episode 5 • Kerja Bakti Lingkungan Rumah & Sekolah',
          situasi: 'Warga sekitar mengadakan kerja bakti membersihkan lingkungan dan memasang bendera menjelang peringatan hari besar nasional pada Sabtu pagi.',
          opsi: [
            { teks: 'Turun ikut membantu membersihkan lingkungan bersama warga sebagai wujud kepedulian pada kepentingan umum.', indikator: 'NSL-4', skor: 20, respon: 'Nasionalisme sejati hidup dalam gotong royong nyata di tengah masyarakat!' },
            { teks: 'Hanya membantu memasang bendera di depan rumah lalu masuk kamar.', indikator: 'NSL-4', skor: 10, respon: 'Partisipasi awal yang baik, namun kebersamaan dalam gotong royong jauh lebih bermakna.' },
            { teks: 'Tidak keluar rumah sama sekali karena ingin bermain gim seharian.', indikator: 'NSL-4', skor: 0, respon: 'Mengutamakan kepentingan bersama adalah inti dari semangat kebangsaan.' }
          ]
        }
      ]
    },
    misiInspirasi: {
      judul: 'Jejak Karakter: Nasionalis',
      panduanBebas: 'Dokumentasikan bukti rasa cinta tanah air dan kebanggaanmu berbudaya Indonesia secara bebas. Contoh: foto mengikuti upacara dengan atribut lengkap, mengenakan batik/pakaian adat Nusantara, merawat fasilitas umum, atau kerja bakti lingkungan.',
      target: 2
    }
  }
];

// ==================== PENGAYAAN LANDASAN ILMIAH & 6 PERTANYAAN BRAINSTORMING (9 KARAKTER) ====================
(function enrichKarakterScientificData() {
  if (!window.KARAKTER_UTAMA) return;

  const ENRICHMENT_MAP = {
    religius: {
      kerangkaIlmiah: {
        teori: 'Teori 5 Dimensi Keberagamaan (Charles Glock & Rodney Stark) & Positive Youth Development (Peter Benson, Journal of Adolescent Research)',
        ringkasanRiset: 'Penelitian psikologi perkembangan remaja membuktikan bahwa ketaatan spiritual yang disertai penghayatan nilai kasih sayang menurunkan tingkat kecemasan akademik, menekan perilaku agresif, dan memperkuat kontrol diri remaja di lingkungan sekolah.'
      },
      brainstorming: [
        'Pernahkah kamu merasa jauh lebih tenang setelah berdoa sebelum mengerjakan soal ujian yang sulit?',
        'Bagaimana perasaanmu ketika temanmu yang berbeda agama sedang beribadah dan kamu ikut menjaga ketenangan kelas?',
        'Apa bedanya beribadah karena takut ditegur guru piket dengan beribadah karena kesadaran diri sendiri?',
        'Menurutmu, mengapa menjaga ucapan di grup WhatsApp kelas juga termasuk bagian dari sikap religius?',
        'Hal kecil apa yang membuatmu paling bersyukur saat berangkat ke SMPN 49 Jakarta pagi ini?',
        'Jika teman satu kelompokmu mengejek penampilan teman lain, sikap religius seperti apa yang sebaiknya kamu tunjukkan?'
      ],
      indikatorExtras: [
        {
          elaborasiIlmiah: 'Berdasarkan dimensi ritualistik Glock & Stark, ketepatan waktu ibadah melatih disiplin kronobiologis dan kesadaran prioritas. Pelajar yang mampu menghentikan obrolan atau permainan saat waktu ibadah tiba memiliki tingkat regulasi emosi yang lebih stabil.',
          contohSekolah: 'Langsung menuju musala atau ruang ibadah begitu bel istirahat kedua berbunyi tanpa perlu dioprak-oprak pengurus OSIS maupun guru piket.',
          dampakIlmiah: 'Studi psikologi kesehatan menunjukkan rutinitas doa dan jeda spiritual menurunkan hormon stres (kortisol) dan memulihkan fokus belajar di jam pelajaran siang.'
        },
        {
          elaborasiIlmiah: 'Dalam konsep toleransi antarumat beragama (Allport, The Nature of Prejudice), kontak sosial yang dilandasi rasa hormat menghilangkan prasangka dan membangun iklim kelas yang inklusif bagi seluruh siswa.',
          contohSekolah: 'Tidak membuat kegaduhan saat teman berbeda keyakinan berdoa sebelum belajar, serta mengucapkan selamat atau doa kebaikan dengan santun.',
          dampakIlmiah: 'Lingkungan kelas yang toleran meningkatkan rasa aman psikologis (psychological safety) sehingga seluruh siswa berani berpartisipasi aktif.'
        },
        {
          elaborasiIlmiah: 'Dimensi konsekuensi sosial menegaskan bahwa spiritualitas sejati harus tampak dalam kelembutan perilaku (prosocial behavior) dan kepedulian terhadap sesama makhluk ciptaan Tuhan.',
          contohSekolah: 'Menyapa guru, staf kebersihan, dan penjaga gerbang dengan senyum dan salam yang tulus setiap pagi.',
          dampakIlmiah: 'Riset psikologi positif (Seligman) membuktikan praktik rasa syukur dan kebaikan harian meningkatkan kebahagiaan subjektif remaja secara signifikan.'
        },
        {
          elaborasiIlmiah: 'Kesadaran transendental (Pargament, Psychology of Religion and Coping) berfungsi sebagai pengawas internal yang menjaga integritas moral remaja saat berada di luar pantauan orang dewasa.',
          contohSekolah: 'Tetap menjaga tutur kata sopan dan menjauhi perundungan siber meskipun orang tua maupun guru tidak melihat layar ponselmu.',
          dampakIlmiah: 'Remaja dengan kesadaran moral internal terbukti jauh lebih tahan terhadap tekanan negatif teman sebaya (peer pressure).'
        }
      ]
    },
    jujur: {
      kerangkaIlmiah: {
        teori: 'Teori Perkembangan Moral (Lawrence Kohlberg) & 4 Komponen Perilaku Moral (James Rest, Journal of Moral Education)',
        ringkasanRiset: 'Riset psikologi moral menunjukkan bahwa kejujuran akademik di masa SMP membangun integritas identitas diri (moral identity) dan mencegah normalisasi perilaku curang di jenjang pendidikan tinggi maupun dunia kerja.'
      },
      brainstorming: [
        'Pernahkah kamu tergoda melihat jawaban teman saat ulangan karena takut nilaimu lebih rendah darinya?',
        'Bagaimana perasaanmu jika nilai 95 yang kamu dapat ternyata berasal dari menyalin pekerjaan orang lain?',
        'Apa yang biasanya membuat anak SMP berat untuk mengaku jujur saat tidak sengaja merusak barang di kelas?',
        'Jika kamu menemukan uang Rp10.000 jatuh di koridor yang sepi, pikiran pertama apa yang muncul di benakmu?',
        'Mengapa mencantumkan nama teman yang tidak ikut bekerja dalam tugas kelompok merugikan dirimu dan temanmu?',
        'Siapa orang di sekolah atau rumah yang paling kamu percayai ucapannya, dan kebiasaan apa yang membuatnya dipercaya?'
      ],
      indikatorExtras: [
        {
          elaborasiIlmiah: 'Dalam kerangka integritas akademik (McCabe, Research in Higher Education), mengerjakan evaluasi secara mandiri melatih metakognisi—kemampuan menilai sejauh mana pemahaman diri yang sesungguhnya.',
          contohSekolah: 'Menutup buku catatan saat ulangan harian maupun ASAS dan bangga mengumpulkan hasil pemikiran sendiri.',
          dampakIlmiah: 'Siswa yang jujur saat ujian mengalami peningkatan daya ingat jangka panjang (testing effect) dibandingkan siswa yang menyontek.'
        },
        {
          elaborasiIlmiah: 'Komponen Moral Character (James Rest) menekankan keberanian menanggung konsekuensi atas tindakan sendiri tanpa melemparkan kesalahan kepada pihak lain (blame shifting).',
          contohSekolah: 'Segera melapor kepada guru piket atau wali kelas jika tidak sengaja menjatuhkan alat laboratorium IPA saat praktikum.',
          dampakIlmiah: 'Mengakui kesalahan secara terbuka membangun kredibilitas sosial dan mengurangi kecemasan akibat menyembunyikan kebohongan.'
        },
        {
          elaborasiIlmiah: 'Kejujuran dalam mengelola amanah berkaitan erat dengan konsep Social Trust (Putnam)—modal sosial utama yang menentukan apakah seseorang layak dipercaya menjadi pemimpin.',
          contohSekolah: 'Mengembalikan kelebihan uang kembalian di kantin sekolah dan mencatat uang kas kelas secara transparan.',
          dampakIlmiah: 'Studi perilaku menunjukkan kepekaan moral terhadap hak orang lain sejak remaja berkorelasi kuat dengan kepemimpinan etis saat dewasa.'
        },
        {
          elaborasiIlmiah: 'Penalaran moral pasca-konvensional (Kohlberg) menuntut konsistensi antara ucapan dan kenyataan meskipun menghadapi tekanan kelompok sebaya.',
          contohSekolah: 'Menyampaikan alasan keterlambatan atau ketidakhadiran secara apa adanya tanpa mengarang cerita palsu.',
          dampakIlmiah: 'Konsistensi antara ucapan dan tindakan mencegah konflik batin (cognitive dissonance) dan memperkuat harga diri yang sehat.'
        }
      ]
    },
    disiplin: {
      kerangkaIlmiah: {
        teori: 'Self-Regulated Learning (Barry Zimmerman) & Marshmallow Delayed Gratification Study (Walter Mischel, Journal of Personality and Social Psychology)',
        ringkasanRiset: 'Studi longitudinal oleh Walter Mischel membuktikan bahwa kemampuan remaja mengendalikan impuls sesaat dan menaati jadwal terstruktur menjadi prediktor keberhasilan akademik yang lebih kuat daripada skor IQ semata.'
      },
      brainstorming: [
        'Jam berapa biasanya kamu mulai menyiapkan buku pelajaran dan seragam sekolah untuk keesokan harinya?',
        'Apa gangguan terbesar yang paling sering membuat jadwal belajarmu di rumah berantakan?',
        'Pernahkah kamu begadang main gim atau scroll media sosial hingga mengantuk berat saat pelajaran jam pertama?',
        'Bagaimana suasana kelas kalau semua anggota regu piket menjalankan tugasnya tepat waktu tanpa saling menunggu?',
        'Menurutmu, mengapa aturan seragam dan ketepatan waktu masuk gerbang sekolah perlu ditaati meski tidak ada razia?',
        'Kebiasaan disiplin kecil apa yang jika kamu lakukan rutin selama 30 hari akan mengubah prestasi belajarmu?'
      ],
      indikatorExtras: [
        {
          elaborasiIlmiah: 'Fase Forethought dalam teori Barry Zimmerman menekankan bahwa manajemen waktu preventif mencegah stres mendadak (cramming) dan meningkatkan kesiapan kognitif sebelum belajar.',
          contohSekolah: 'Hadir di gerbang SMPN 49 Jakarta sebelum pukul 06.25 WIB dan sudah menyiapkan isi tas sejak malam hari.',
          dampakIlmiah: 'Pelajar yang tiba lebih awal memiliki detak jantung lebih stabil dan konsentrasi lebih tinggi pada dua jam pelajaran pertama.'
        },
        {
          elaborasiIlmiah: 'Kepatuhan otonom terhadap tata tertib (Deci & Ryan, Self-Determination Theory) terjadi ketika aturan dipahami sebagai pelindung kenyamanan bersama, bukan sekadar paksaan luar.',
          contohSekolah: 'Memakai atribut seragam lengkap sesuai hari dan menjaga kerapian meja tanpa menunggu teguran guru.',
          dampakIlmiah: 'Internalisasi aturan mengurangi kelelahan mental akibat konflik dan menciptakan budaya kelas yang tertib serta kondusif.'
        },
        {
          elaborasiIlmiah: 'Fase Performance Control melatih otak memblokir distraksi digital (attention residue) sehingga informasi pelajaran tersimpan utuh di memori kerja.',
          contohSekolah: 'Menyimpan ponsel di tas saat pelajaran berlangsung dan menyelesaikan tugas tepat sebelum tenggat pengumpulan.',
          dampakIlmiah: 'Riset neurosains kognitif menunjukkan bebas dari notifikasi HP saat belajar meningkatkan kecepatan pemahaman hingga 40%.'
        },
        {
          elaborasiIlmiah: 'Tanggung jawab kolektif dalam pembagian peran (Bandura, Collective Efficacy) menumbuhkan kesadaran bahwa kelalaian satu anggota akan membebani rekan lainnya.',
          contohSekolah: 'Melaksanakan jadwal piket kebersihan kelas hingga tuntas sebelum pulang sekolah tanpa meninggalkan sampah di laci.',
          dampakIlmiah: 'Keterlibatan aktif merawat ruang belajar meningkatkan rasa memiliki (school connectedness) terhadap sekolah.'
        }
      ]
    },
    tangguh: {
      kerangkaIlmiah: {
        teori: 'Teori Grit: Passion and Perseverance (Angela Duckworth, Journal of Personality and Social Psychology) & Growth Mindset (Carol Dweck)',
        ringkasanRiset: 'Penelitian Carol Dweck dan Angela Duckworth membuktikan bahwa siswa yang memandang kesulitan sebagai latihan memperkuat koneksi saraf otak (neuroplastisitas) jauh lebih gigih bangkit dari kegagalan dibanding siswa yang merasa bakatnya sudah tetap.'
      },
      brainstorming: [
        'Pelajaran atau materi apa yang paling sering membuatmu ingin menyerah saat pertama kali melihat soalnya?',
        'Apa yang biasanya langsung kamu ucapkan di dalam hati ketika nilai ulanganmu di bawah KKM?',
        'Pernahkah kamu berhasil menguasai keterampilan baru (seperti olahraga, musik, atau rumus IPA) setelah gagal berkali-kali?',
        'Mengapa kata "belum bisa" jauh lebih menyehatkan otak daripada kalimat "aku memang nggak berbakat"?',
        'Bagaimana cara menenangkan diri ketika hasil kerja kelompokmu dikritik oleh guru atau teman di depan kelas?',
        'Jika teman sebangkumu sedang putus asa karena nilai jelek, kalimat penyemangat apa yang akan kamu katakan?'
      ],
      indikatorExtras: [
        {
          elaborasiIlmiah: 'Konsep Growth Mindset (Carol Dweck) menjelaskan bahwa setiap kali remaja berjuang memecahkan soal sulit, sel-sel neuron di otak membentuk sambungan mielin baru yang membuat otak semakin cerdas.',
          contohSekolah: 'Mencoba mengerjakan soal HOTS IPA atau Matematika minimal dua kali dengan cara berbeda sebelum meminta petunjuk guru.',
          dampakIlmiah: 'Studi pencitraan otak (EEG) membuktikan pemilik growth mindset menunjukkan aktivitas perbaikan kesalahan otak jauh lebih aktif saat menemui soal sulit.'
        },
        {
          elaborasiIlmiah: 'Regulasi stres akademik (Lazarus & Folkman, Coping Theory) melatih pelajar mengubah reaksi panik menjadi strategi pemecahan masalah yang terukur.',
          contohSekolah: 'Mengatur napas tenang saat menghadapi ujian praktik atau presentasi dan fokus mengerjakan bagian yang paling dikuasai terlebih dahulu.',
          dampakIlmiah: 'Strategi problem-focused coping terbukti menurunkan kecemasan ujian dan mencegah gejala psikosomatis pada remaja.'
        },
        {
          elaborasiIlmiah: 'Dalam teori Grit (Angela Duckworth), ketekunan jangka panjang (perseverance of effort) merupakan kunci utama menuntaskan proyek besar meskipun antusiasme awal mulai menurun.',
          contohSekolah: 'Menyelesaikan proyek penelitian, laporan observasi, atau karya seni hingga tahap akhir tanpa berhenti di tengah jalan.',
          dampakIlmiah: 'Skor Grit yang tinggi berkorelasi kuat dengan tingkat kelulusan dan pencapaian prestasi non-akademik siswa SMP.'
        },
        {
          elaborasiIlmiah: 'Resiliensi pasca-kegagalan (Masten, Ordinary Magic) adalah kemampuan mengevaluasi kekeliruan secara objektif dan bangkit dengan strategi baru.',
          contohSekolah: 'Mencatat nomor soal yang salah pada kertas ulangan dan mengikuti program remedial dengan antusias untuk memperbaiki pemahaman.',
          dampakIlmiah: 'Kebiasaan merefleksikan kesalahan mempercepat kurva belajar dan membangun kepercayaan diri yang tangguh.'
        }
      ]
    },
    kritis: {
      kerangkaIlmiah: {
        teori: 'Taksonomi Berpikir Kritis (Peter Facione, APA Delphi Report) & Inoculation Theory Literasi Digital (Sander van der Linden, Journal of Communication)',
        ringkasanRiset: 'Riset literasi digital menunjukkan bahwa pelajar yang terbiasa melakukan verifikasi sumber (lateral reading) sebelum mempercayai informasi viral mampu menangkal manipulasi hoaks dan mengambil keputusan berbasis bukti.'
      },
      brainstorming: [
        'Pernahkah kamu melihat video viral di TikTok atau Reels yang ternyata setelah dicek beritanya hoaks atau dipotong?',
        'Ciri-ciri mencurigakan apa yang biasanya muncul pada pesan berantai hoaks di grup WhatsApp?',
        'Mengapa judul berita yang sangat emosional atau memancing kemarahan perlu kita curigai kebenarannya?',
        'Bagaimana cara menyanggah pendapat teman saat diskusi kelas agar tetap sopan dan tidak terkesan menggurui?',
        'Dalam pelajaran IPA atau IPS, mengapa satu kesaksian pribadi belum cukup untuk dijadikan kesimpulan ilmiah?',
        'Pertanyaan "mengapa" atau "bagaimana" apa yang akhir-akhir ini sering muncul di pikiranmu tentang fenomena di sekitar kita?'
      ],
      indikatorExtras: [
        {
          elaborasiIlmiah: 'Keterampilan Lateral Reading (Wineburg & McGrew, Stanford History Education Group) mengajarkan pembaca untuk mengecek kredibilitas penulis dan membandingkan sumber lain sebelum memercayai sebuah informasi.',
          contohSekolah: 'Memeriksa kebenaran kabar pengumuman sekolah atau berita viral melalui sumber resmi sebelum meneruskannya ke grup kelas.',
          dampakIlmiah: 'Latihan verifikasi sumber meningkatkan akurasi deteksi misinformasi pada pelajar SMP hingga lebih dari 65%.'
        },
        {
          elaborasiIlmiah: 'Dimensi Analysis & Evaluation (Peter Facione) membedakan secara tegas antara data empiris yang dapat diukur dengan opini subjektif atau asumsi yang belum teruji.',
          contohSekolah: 'Menyertakan data pengamatan atau kutipan buku referensi saat menyusun argumen debat maupun laporan hasil observasi.',
          dampakIlmiah: 'Kemampuan memisahkan fakta dan opini melindungi remaja dari bias konfirmasi (confirmation bias).'
        },
        {
          elaborasiIlmiah: 'Penalaran deduktif dan induktif yang sehat (Paul & Elder, Critical Thinking Framework) mencegah kesalahan logika (logical fallacy) seperti ikut-ikutan mayoritas tanpa dasar.',
          contohSekolah: 'Menimbang baik-buruk suatu ajakan teman dengan nalar jernih sebelum ikut bergabung.',
          dampakIlmiah: 'Pelajar dengan penalaran logis terlatih memiliki kemampuan pengambilan keputusan mandiri yang lebih akurat.'
        },
        {
          elaborasiIlmiah: 'Rasa ingin tahu epistemik (Litman, Personality and Individual Differences) mendorong siswa menggali akar penyebab suatu fenomena secara mendalam daripada sekadar menghafal definisi.',
          contohSekolah: 'Aktif mengajukan pertanyaan terbuka ("Mengapa hal ini terjadi?" atau "Apa dampaknya jika...?") saat diskusi kelas berlangsung.',
          dampakIlmiah: 'Bertanya aktif merangsang pemrosesan informasi tingkat tinggi (deep processing) yang memperkuat pemahaman konseptual.'
        }
      ]
    },
    kreatif: {
      kerangkaIlmiah: {
        teori: 'Teori Berpikir Divergen (J.P. Guilford & E. Paul Torrance, Creativity Research Journal) & Design Thinking in Education (Tim Brown)',
        ringkasanRiset: 'Penelitian E. Paul Torrance membuktikan bahwa kreativitas bukanlah bakat bawaan segelintir seniman, melainkan keterampilan berpikir divergen—menghasilkan beragam alternatif solusi baru yang bermanfaat—yang dapat dilatih setiap hari.'
      },
      brainstorming: [
        'Pernahkah kamu menemukan cara belajar atau menghafal rumus yang unik dan lebih gampang dipahami versi dirimu sendiri?',
        'Masalah sehari-hari apa di ruang kelas atau kantin SMPN 49 Jakarta yang menurutmu bisa dipecahkan dengan ide baru?',
        'Mengapa rasa takut ditertawakan teman sering membunuh ide-ide kreatif sebelum sempat dicoba?',
        'Bagaimana cara memanfaatkan barang bekas atau limbah plastik di sekitar rumah menjadi benda yang berguna?',
        'Ketika tugas poster atau presentasi kelompok terasa monoton, sentuhan kreatif apa yang biasanya kamu tambahkan?',
        'Jika kamu diminta merancang satu kegiatan seru untuk memperingati Hari Bumi di sekolah, ide apa yang akan kamu usulkan?'
      ],
      indikatorExtras: [
        {
          elaborasiIlmiah: 'Indikator Fluency & Flexibility (Torrance Tests of Creative Thinking) mengukur kelancaran menghasilkan banyak gagasan dari berbagai sudut pandang yang tidak terpaku pada satu cara lama.',
          contohSekolah: 'Mengusulkan minimal dua alternatif konsep berbeda saat merancang proyek kelompok atau mading kelas.',
          dampakIlmiah: 'Latihan berpikir divergen meningkatkan fleksibilitas kognitif otak dalam beradaptasi menghadapi persoalan baru.'
        },
        {
          elaborasiIlmiah: 'Tahap Ideate & Prototype dalam kerangka Design Thinking melatih siswa mengubah gagasan abstrak menjadi produk nyata yang bisa diuji dan disempurnakan.',
          contohSekolah: 'Membuat infografis, komik edukasi, video kampanye, atau alat peraga sederhana dari bahan daur ulang.',
          dampakIlmiah: 'Pembelajaran berbasis penciptaan karya (constructionism, Papert) meningkatkan retensi pemahaman materi hingga 80%.'
        },
        {
          elaborasiIlmiah: 'Orisinalitas etis (Sternberg, Investment Theory of Creativity) menekankan keberanian menghadirkan ciri khas karya sendiri sambil tetap menghormati hak cipta orang lain.',
          contohSekolah: 'Merancang desain poster Canva dengan tata letak dan kalimat ajakan buatan sendiri tanpa menjiplak utuh karya orang lain.',
          dampakIlmiah: 'Menciptakan karya orisinal menumbuhkan rasa bangga diri (self-efficacy) dan identitas kreatif siswa.'
        },
        {
          elaborasiIlmiah: 'Elaboration & Evaluative Thinking memungkinkan siswa memperbaiki kekurangan desain awal berdasarkan umpan balik teman dan guru.',
          contohSekolah: 'Mencoba ulang rancangan percobaan atau tampilan presentasi setelah melihat bagian yang masih kurang jelas dibaca teman.',
          dampakIlmiah: 'Siklus perbaikan berkelanjutan melatih ketelitian estetika sekaligus ketajaman pemecahan masalah.'
        }
      ]
    },
    kolaboratif: {
      kerangkaIlmiah: {
        teori: 'Teori Interdependensi Sosial & Cooperative Learning (David & Roger Johnson, Educational Researcher)',
        ringkasanRiset: 'Meta-analisis ratusan studi oleh David dan Roger Johnson membuktikan bahwa kerja sama kooperatif (saling ketergantungan positif dan akuntabilitas individu) menghasilkan capaian belajar lebih tinggi dan hubungan pertemanan lebih sehat dibanding persaingan individual.'
      },
      brainstorming: [
        'Apa hal yang paling sering bikin kerja kelompok di kelas jadi macet atau cuma dikerjakan oleh satu-dua orang saja?',
        'Bagaimana perasaanmu jika ada anggota kelompok yang santai-santai saja tapi tetap minta namanya ditulis di sampul tugas?',
        'Jika teman satu kelompokmu punya ide yang berbeda jauh dengan idemu, bagaimana cara terbaik menggabungkannya?',
        'Peran apa yang biasanya paling kamu kuasai saat kerja kelompok (pencari materi, penulis, desainer, atau presenter)?',
        'Bagaimana cara mengajak teman sekelompok yang pendiam agar berani menyampaikan pendapatnya?',
        'Mengapa keberhasilan tim olahraga atau regu piket sangat bergantung pada kekompakan setiap anggotanya?'
      ],
      indikatorExtras: [
        {
          elaborasiIlmiah: 'Prinsip Positive Interdependence (Johnson & Johnson) menanamkan kesadaran bahwa keberhasilan kelompok hanya tercapai apabila setiap anggota berhasil menjalankan perannya masing-masing.',
          contohSekolah: 'Membagi tugas kelompok secara adil sejak awal pertemuan dan menyepakati jadwal penyelesaian tiap bagian.',
          dampakIlmiah: 'Saling ketergantungan positif meningkatkan motivasi intrinsik dan mengurangi kecenderungan menumpang kerja orang lain (social loafing).'
        },
        {
          elaborasiIlmiah: 'Akuntabilitas Individu (Individual Accountability) memastikan setiap siswa bertanggung jawab penuh atas kualitas bagian tugas yang dipercayakan kepadanya.',
          contohSekolah: 'Menuntaskan bagian riset atau desain presentasi sesuai kesepakatan tim sebelum waktu pengumpulan tiba.',
          dampakIlmiah: 'Riset cooperative learning menunjukkan akuntabilitas individu mencegah ketimpangan beban kerja dalam tim.'
        },
        {
          elaborasiIlmiah: 'Promotive Interaction (interaksi saling mendukung) mendorong anggota tim saling menjelaskan konsep, berbagi sumber, dan menyemangati rekan yang kesulitan.',
          contohSekolah: 'Membantu teman sekelompok yang belum paham cara mengedit slide atau menyusun kalimat kesimpulan.',
          dampakIlmiah: 'Menjelaskan materi kepada teman sebaya (peer tutoring) memperkuat penguasaan konsep kedua belah pihak.'
        },
        {
          elaborasiIlmiah: 'Resolusi konflik konstruktif (Deutsch, Theory of Cooperation and Competition) melatih remaja mengelola perbedaan pendapat tanpa permusuhan pribadi.',
          contohSekolah: 'Melakukan voting terbuka atau musyawarah mencari jalan tengah ketika terjadi perbedaan pilihan tema proyek.',
          dampakIlmiah: 'Keterampilan negosiasi sejak SMP membangun kecerdasan sosial yang sangat dibutuhkan di dunia organisasi dan kerja.'
        }
      ]
    },
    komunikatif: {
      kerangkaIlmiah: {
        teori: 'Kompetensi Komunikatif (Dell Hymes), Active Listening (Carl Rogers) & Nonviolent Communication (Marshall Rosenberg)',
        ringkasanRiset: 'Riset psikologi komunikasi menunjukkan bahwa kemampuan menyimak secara aktif (active listening) dan menyampaikan pesan secara asertif namun santun menurunkan kesalahpahaman remaja dan memperkuat empati antar-teman.'
      },
      brainstorming: [
        'Pernahkah terjadi salah paham di grup chat kelas hanya karena pemilihan kata atau tanda baca yang kurang tepat?',
        'Bagaimana rasanya ketika kamu sedang bercerita serius, tetapi lawan bicaramu malah sibuk menatap layar HP?',
        'Apa bedanya menyampaikan kritik dengan bahasa yang menyakitkan dan menyampaikan masukan dengan bahasa yang membangun?',
        'Hal apa yang membuatmu paling grogi saat harus berbicara atau presentasi di depan teman-teman sekelas?',
        'Bagaimana cara menyapa atau mengirim pesan WhatsApp yang sopan kepada Bapak/Ibu Guru?',
        'Menurutmu, mengapa mendengarkan sampai selesai tanpa memotong pembicaraan adalah kunci komunikasi yang baik?'
      ],
      indikatorExtras: [
        {
          elaborasiIlmiah: 'Active Empathic Listening (Carl Rogers) menuntut perhatian penuh baik secara verbal maupun bahasa tubuh (kontak mata, anggukan) tanpa terburu-buru menghakimi pembicara.',
          contohSekolah: 'Menatap pembicara, meletakkan pulpen/ponsel sejenak, dan mendengarkan penjelasan guru maupun teman hingga selesai.',
          dampakIlmiah: 'Pendengar aktif meningkatkan pemahaman pesan hingga 50% lebih akurat dan membuat lawan bicara merasa dihargai.'
        },
        {
          elaborasiIlmiah: 'Prinsip Nonviolent Communication (Marshall Rosenberg) mengajarkan penyampaian perasaan dan kebutuhan menggunakan kalimat "Saya" (I-statement) tanpa menyalahkan atau merendahkan.',
          contohSekolah: 'Menggunakan kata tolong, maaf, dan terima kasih, serta menyapa guru lewat pesan chat dengan salam dan identitas kelas yang jelas.',
          dampakIlmiah: 'Komunikasi santun dan asertif mencegah eskalasi konflik verbal maupun perundungan di lingkungan sekolah.'
        },
        {
          elaborasiIlmiah: 'Kejelasan struktur pesan (Berlo, SMCR Model of Communication) membantu pembicara menyusun ide secara runtut dari pembuka, inti argumen, hingga kesimpulan.',
          contohSekolah: 'Menyampaikan hasil diskusi kelompok di depan kelas dengan suara jelas, tempo teratur, dan bahasa Indonesia yang baik.',
          dampakIlmiah: 'Latihan berbicara terstruktur di depan kelas mengurangi kecemasan berbicara di depan umum (public speaking anxiety).'
        },
        {
          elaborasiIlmiah: 'Literasi komunikasi digital (etika netiket) melatih remaja menyadari jejak digital permanen dari setiap komentar yang ditulis di ruang publik maya.',
          contohSekolah: 'Menghindari kata-kata kasar, huruf kapital berlebihan, atau stiker mengejek di grup komunikasi kelas.',
          dampakIlmiah: 'Kesadaran etika digital melindungi remaja dari konflik siber dan menjaga reputasi positif di media sosial.'
        }
      ]
    },
    nasionalis: {
      kerangkaIlmiah: {
        teori: 'Teori Identitas Sosial (Henri Tajfel, European Journal of Social Psychology) & Civic Engagement in Adolescence (Constance Flanagan)',
        ringkasanRiset: 'Penelitian keterlibatan kewarganegaraan remaja (civic engagement) membuktikan bahwa rasa bangga terhadap budaya bangsa yang dibarengi kepedulian merawat fasilitas publik membentuk warga negara muda yang bertanggung jawab dan toleran.'
      },
      brainstorming: [
        'Budaya daerah, lagu tradisional, atau makanan khas Nusantara apa yang paling kamu banggakan dan sukai?',
        'Bagaimana sikapmu ketika melihat teman mengobrol atau bercanda saat upacara bendera hari Senin berlangsung?',
        'Mengapa mencoret-coret meja kelas atau merusak tanaman sekolah bertentangan dengan sikap cinta tanah air?',
        'Bagaimana cara kita menghormati teman di SMPN 49 Jakarta yang berasal dari suku, bahasa daerah, atau adat yang berbeda?',
        'Menurutmu, apa wujud nyata bela negara yang paling relevan dilakukan oleh seorang pelajar SMP saat ini?',
        'Hal sederhana apa yang bisa kita lakukan bersama untuk membuat lingkungan SMPN 49 Jakarta terasa nyaman dan membanggakan?'
      ],
      indikatorExtras: [
        {
          elaborasiIlmiah: 'Simbolisme kolektif dan identitas kebangsaan (Tajfel & Turner) menumbuhkan rasa persatuan melampaui batas suku, agama, ras, dan antargolongan dalam satu ikatan keindonesiaan.',
          contohSekolah: 'Mengikuti upacara bendera hari Senin dengan sikap sempurna, menyanyikan lagu Indonesia Raya penuh khidmat, dan mengenakan batik dengan bangga.',
          dampakIlmiah: 'Penghayatan simbol kebangsaan secara positif memperkuat kohesi sosial dan rasa persaudaraan antar-siswa.'
        },
        {
          elaborasiIlmiah: 'Multikulturalisme inklusif (Banks, Multicultural Education) memandang keberagaman budaya sebagai kekayaan bersama yang harus dirawat dengan dialog dan saling menghormati.',
          contohSekolah: 'Berteman akrab dengan siapa saja tanpa membeda-bedakan latar belakang daerah maupun status ekonomi.',
          dampakIlmiah: 'Interaksi lintas budaya sejak remaja meningkatkan keterbukaan pikiran dan menekan sikap diskriminatif.'
        },
        {
          elaborasiIlmiah: 'Etika kewarganegaraan ekologis (Civic Ecology, Krasny) menghubungkan cinta tanah air dengan tanggung jawab merawat ruang publik dan kelestarian lingkungan sekitar.',
          contohSekolah: 'Menjaga kebersihan ruang kelas, merawat fasilitas umum sekolah, serta mengurangi sampah plastik sekali pakai.',
          dampakIlmiah: 'Partisipasi remaja menjaga fasilitas bersama menumbuhkan kesadaran tanggung jawab publik jangka panjang.'
        },
        {
          elaborasiIlmiah: 'Kontribusi berprestasi (Achievement Citizenship) memaknai nasionalisme modern sebagai semangat belajar tekun untuk mengharumkan nama sekolah dan bangsa.',
          contohSekolah: 'Menjaga nama baik SMPN 49 Jakarta baik di dalam sekolah, perjalanan pulang, maupun di ruang media sosial.',
          dampakIlmiah: 'Kebanggaan positif terhadap almamater mendorong pelajar menjauhi tawuran dan perilaku merusak diri.'
        }
      ]
    }
  };

  window.KARAKTER_UTAMA.forEach(k => {
    const extra = ENRICHMENT_MAP[k.kode];
    if (!extra) return;
    k.kerangkaIlmiah = extra.kerangkaIlmiah;
    k.mentorIntro.brainstorming = extra.brainstorming;
    k.indikatorDetail = k.indikatorDetail.map((ind, idx) => ({
      ...ind,
      ...(extra.indikatorExtras[idx] || {})
    }));
  });
})();