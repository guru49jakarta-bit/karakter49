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

// ==================== PENGAYAAN PEMAKNAAN MENDALAM & KONTEKSTUAL REMAJA SMP (9 KARAKTER) ====================
(function enrichKarakterScientificData() {
  if (!window.KARAKTER_UTAMA) return;

  const ENRICHMENT_MAP = {
    religius: {
      kerangkaIlmiah: {
        teori: 'Psikologi Perkembangan Remaja',
        ringkasanRiset: 'Tahukah kamu? Penelitian psikologi remaja (seperti yang diteliti oleh ilmuwan Charles Glock dan Peter Benson) menemukan bahwa pelajar yang rutin beribadah dan memaknai nilai kasih sayang punya tingkat stres ujian lebih rendah, emosi lebih tenang saat menghadapi masalah, serta jauh lebih kuat menahan diri dari pergaulan yang merugikan.'
      },
      brainstorming: [
        'Pernahkah kamu merasa hati jauh lebih tenang setelah berdoa sebelum mengerjakan soal ulangan yang sulit?',
        'Bagaimana perasaanmu ketika temanmu yang berbeda agama sedang beribadah dan kamu ikut menjaga ketenangan kelas?',
        'Apa bedanya beribadah karena takut ditegur guru piket dengan beribadah karena kesadaran diri sendiri?',
        'Menurutmu, mengapa menjaga ucapan di grup WhatsApp kelas juga termasuk bagian dari sikap religius?',
        'Hal kecil apa yang membuatmu paling bersyukur saat berangkat ke SMPN 49 Jakarta pagi ini?',
        'Jika teman satu kelompokmu mengejek penampilan teman lain, sikap religius seperti apa yang sebaiknya kamu tunjukkan?'
      ],
      indikatorExtras: [
        {
          elaborasiIlmiah: 'Menjalankan ibadah tepat waktu bukan sekadar menggugurkan kewajiban, melainkan latihan melatih "rem kendali" dalam dirimu. Ketika kamu sanggup menghentikan obrolan seru atau gim sejenak demi menunaikan ibadah, saat itulah kamu sedang melatih diri menjadi tuan atas waktumu sendiri, bukan dikendalikan oleh rasa malas.',
          contohSekolah: 'Begitu bel istirahat kedua atau waktu ibadah berbunyi, kamu langsung bergegas menuju musala atau ruang ibadah dengan tenang tanpa perlu dioprak-oprak pengurus OSIS maupun guru piket.',
          dampakIlmiah: 'Para ahli kesehatan jiwa menemukan bahwa jeda ibadah dan doa di tengah padatnya jam sekolah membantu menurunkan hormon stres (kortisol) sehingga pikiran kembali segar saat pelajaran siang.'
        },
        {
          elaborasiIlmiah: 'Di SMPN 49 Jakarta, kita hidup berdampingan dengan teman-teman dari berbagai latar belakang keyakinan. Pelajar yang religius tidak pernah merasa paling benar dengan merendahkan orang lain; justru keyakinannya membuat ia menghormati hak teman lain untuk beribadah dengan tenang dan nyaman.',
          contohSekolah: 'Menjaga ketenangan kelas saat doa sebelum belajar dimulai, tidak bercanda ketika teman berbeda agama berdoa, serta mengucapkan salam atau doa kebaikan dengan tulus dan santun.',
          dampakIlmiah: 'Riset psikologi sosial membuktikan bahwa suasana kelas yang saling menghormati perbedaan membuat setiap siswa merasa aman, dihargai, dan lebih berani menyampaikan pendapat.'
        },
        {
          elaborasiIlmiah: 'Keyakinan kepada Tuhan harus terasa manfaatnya oleh orang-orang di sekitarmu. Kalau seseorang rajin beribadah tetapi ucapannya masih sering menyakiti perasaan teman atau meremehkan orang lain, berarti nilai religiusnya belum meresap sampai ke hati.',
          contohSekolah: 'Membiasakan senyum, salam, dan sapa dengan tulus kepada Bapak/Ibu Guru, teman sekelas, petugas kebersihan, hingga penjaga gerbang sekolah setiap pagi.',
          dampakIlmiah: 'Penelitian psikologi positif menunjukkan bahwa kebiasaan bersyukur dan berbuat baik setiap hari meningkatkan rasa bahagia dan kepercayaan diri remaja secara nyata.'
        },
        {
          elaborasiIlmiah: 'Ujian sejati dari karakter religius terjadi saat tidak ada guru maupun orang tua di dekatmu. Kesadaran bahwa Tuhan selalu melihat setiap tindakan membuatmu tetap menjaga kejujuran, kesopanan, dan harga diri meskipun sedang sendirian atau berselancar di dunia maya.',
          contohSekolah: 'Tetap menjaga tutur kata sopan di kolom komentar media sosial dan menolak ikut-ikutan menyebarkan ejekan atau perundungan siber di grup chat.',
          dampakIlmiah: 'Remaja yang memiliki kesadaran moral dari dalam hati terbukti jauh lebih tangguh menghadapi tekanan negatif teman sebaya.'
        }
      ]
    },
    jujur: {
      kerangkaIlmiah: {
        teori: 'Psikologi Moral Remaja',
        ringkasanRiset: 'Menurut penelitian pakar perkembangan moral Lawrence Kohlberg dan James Rest, kebiasaan jujur sejak bangku SMP membentuk jati diri yang berintegritas. Pelajar yang terbiasa jujur saat ujian dan pergaulan lebih dipercaya menjadi pemimpin dan punya rasa percaya diri yang asli, bukan hasil menipu diri sendiri.'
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
          elaborasiIlmiah: 'Nilai ulangan sejatinya adalah cermin untuk mengetahui bagian materi mana yang sudah kamu pahami dan mana yang perlu dipelajari lagi. Saat kamu menyontek, kamu memang mendapat angka tinggi di kertas, tetapi otakmu kehilangan kesempatan berlatih dan kamu sedang membohongi kemampuanmu sendiri.',
          contohSekolah: 'Menutup rapat buku catatan maupun catatan kecil di ponsel saat ulangan harian dan ASAS, serta bangga mengumpulkan jawaban hasil pemikiran sendiri.',
          dampakIlmiah: 'Studi psikologi belajar membuktikan bahwa berusaha mengingat dan mengerjakan soal sendiri memperkuat daya ingat otak jangka panjang jauh lebih baik daripada menyalin jawaban.'
        },
        {
          elaborasiIlmiah: 'Semua orang pasti pernah berbuat salah atau ceroboh. Bedanya, pelajar berkarakter jujur berani berkata "Iya, saya yang melakukannya" tanpa mencari kambing hitam atau menyalahkan teman lain demi menyelamatkan diri sendiri.',
          contohSekolah: 'Segera melapor kepada guru piket atau wali kelas apabila tidak sengaja menjatuhkan atau merusak alat praktikum di laboratorium IPA.',
          dampakIlmiah: 'Mengakui kesalahan secara terbuka justru membuat guru dan teman semakin respek kepadamu sekaligus melegakan beban pikiranmu.'
        },
        {
          elaborasiIlmiah: 'Kepercayaan itu mahal harganya—sekali rusak karena ketidakjujuran, butuh waktu lama untuk memulihkannya. Menjaga amanah sekecil apa pun melatih dirimu menjadi pribadi yang layak dipercaya memegang tanggung jawab besar di masa depan.',
          contohSekolah: 'Mengembalikan kelebihan uang kembalian saat berbelanja di kantin sekolah dan mencatat pemasukan serta pengeluaran uang kas kelas secara terbuka.',
          dampakIlmiah: 'Para peneliti perilaku menemukan bahwa kepekaan menjaga hak orang lain sejak masa remaja merupakan ciri utama pemimpin yang bersih dan disegani.'
        },
        {
          elaborasiIlmiah: 'Kejujuran berarti menyelaraskan antara apa yang terjadi sebenarnya dengan apa yang keluar dari mulutmu. Kamu tidak perlu mengarang alasan palsu hanya untuk menutupi keterlambatan atau tugas yang belum selesai.',
          contohSekolah: 'Menyampaikan alasan keterlambatan masuk sekolah atau ketidakhadiran secara apa adanya kepada wali kelas tanpa rekayasa.',
          dampakIlmiah: 'Hidup tanpa kebohongan membuat pikiran jauh lebih tenang karena kamu tidak perlu repot mengingat-ingat cerita palsu yang pernah dibuat.'
        }
      ]
    },
    disiplin: {
      kerangkaIlmiah: {
        teori: 'Psikologi Pengendalian Diri & Kebiasaan Belajar',
        ringkasanRiset: 'Dalam sebuah riset terkenal (Marshmallow Study oleh Walter Mischel dan riset belajar mandiri Barry Zimmerman), para ilmuwan menemukan fakta mengejutkan: kemampuan remaja mengatur waktu dan menahan godaan bermain demi menyelesaikan kewajiban ternyata jauh lebih menentukan kesuksesan masa depan dibandingkan nilai IQ semata!'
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
          elaborasiIlmiah: 'Disiplin waktu bukan berarti hidupmu kaku seperti robot, melainkan tanda bahwa kamu menghargai waktumu dan waktu orang lain. Pelajar yang menyiapkan perlengkapan sejak malam hari tidak akan panik terburu-buru di pagi hari sehingga otaknya lebih siap menerima pelajaran.',
          contohSekolah: 'Tiba di gerbang SMPN 49 Jakarta sebelum pukul 06.25 WIB dengan tas dan buku pelajaran yang sudah tersusun rapi sejak malam sebelumnya.',
          dampakIlmiah: 'Pelajar yang datang lebih awal memiliki detak jantung lebih tenang dan daya konsentrasi lebih tajam pada jam-jam pelajaran pertama.'
        },
        {
          elaborasiIlmiah: 'Tata tertib sekolah dibuat bukan untuk mengekang siswa, melainkan untuk menjaga kenyamanan dan keamanan ratusan pelajar di sekolah. Pelajar disiplin menaati aturan karena sadar itu baik bagi dirinya, bukan karena takut dihukum guru.',
          contohSekolah: 'Memakai atribut seragam lengkap sesuai ketentuan hari dan menjaga kerapian meja belajar tanpa perlu ditegur berulang kali.',
          dampakIlmiah: 'Membiasakan diri tertib sejak remaja melatih mental profesional yang sangat dihargai saat kamu melanjutkan ke SMA favorit maupun dunia kerja.'
        },
        {
          elaborasiIlmiah: 'Di era smartphone, tantangan terbesar pelajar adalah menunda-nunda tugas gara-gara keasyikan membuka notifikasi atau video pendek. Disiplin diri berarti berani menaruh ponsel sejenak sampai tugas sekolahmu benar-benar tuntas.',
          contohSekolah: 'Menyimpan ponsel di dalam tas saat jam pelajaran berlangsung dan mengumpulkan tugas tepat waktu sebelum tenggat berakhir.',
          dampakIlmiah: 'Riset otak membuktikan bahwa belajar tanpa gangguan notifikasi HP membuatmu memahami pelajaran 40% lebih cepat dan tidak mudah lelah.'
        },
        {
          elaborasiIlmiah: 'Ketika kamu mendapat giliran piket atau tugas kelompok, teman-temanmu bergantung pada tanggung jawabmu. Menjalankan peran sesuai jadwal menunjukkan bahwa kamu adalah anggota tim yang bisa diandalkan.',
          contohSekolah: 'Melaksanakan jadwal piket kebersihan kelas hingga tuntas sebelum pulang sekolah dan memastikan tidak ada sampah tertinggal di laci.',
          dampakIlmiah: 'Merawat ruang kelas bersama-sama menumbuhkan rasa nyaman dan kebanggaan terhadap sekolah sendiri.'
        }
      ]
    },
    tangguh: {
      kerangkaIlmiah: {
        teori: 'Ilmu Perkembangan Otak (Growth Mindset) & Daya Juang',
        ringkasanRiset: 'Penelitian pakar otak dan motivasi Carol Dweck serta Angela Duckworth membuktikan bahwa kecerdasan bukan bawaan lahir yang kaku. Setiap kali kamu berjuang memecahkan soal sulit dan tidak menyerah, sel-sel saraf di otakmu membentuk sambungan baru yang membuat otakmu benar-benar bertumbuh lebih pintar!'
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
          elaborasiIlmiah: 'Saat bertemu soal yang rumit, orang yang mudah menyerah langsung berkata "Aku memang bodoh di pelajaran ini." Sebaliknya, pelajar tangguh berkata "Aku memang belum paham sekarang, tapi kalau aku coba pelajari langkahnya pelan-pelan, pasti lama-lama bisa!"',
          contohSekolah: 'Mencoba mengerjakan soal tantangan (HOTS) IPA atau Matematika minimal dua kali dengan cara berbeda sebelum meminta bantuan guru.',
          dampakIlmiah: 'Pemindaian aktivitas otak membuktikan bahwa otak siswa yang pantang menyerah bekerja jauh lebih aktif memperbaiki kesalahan dibanding otak siswa yang langsung pasrah.'
        },
        {
          elaborasiIlmiah: 'Rasa gugup atau deg-degan menjelang ujian praktik atau presentasi adalah hal yang wajar dialami siapa saja. Pelajar tangguh tidak membiarkan rasa panik menguasai pikirannya, melainkan mengubah ketegangan itu menjadi fokus.',
          contohSekolah: 'Menarik napas dalam-dalam saat menghadapi ujian atau tampil di depan kelas, lalu fokus mengerjakan bagian yang paling dikuasai terlebih dahulu.',
          dampakIlmiah: 'Kemampuan menenangkan diri di bawah tekanan terbukti menjaga daya ingat tetap jernih saat ujian berlangsung.'
        },
        {
          elaborasiIlmiah: 'Banyak proyek sekolah terasa seru di hari pertama, lalu terasa berat di pertengahan jalan. Karakter tangguh melatihmu untuk tetap bertahan menuntaskan apa yang sudah kamu mulai hingga garis finis.',
          contohSekolah: 'Menyelesaikan laporan praktikum, proyek kelompok, atau karya seni hingga tuntas dan rapi tanpa berhenti di tengah jalan.',
          dampakIlmiah: 'Daya juang (grit) yang terlatih sejak SMP menjadi kunci keberhasilan siswa meraih prestasi baik di bidang akademik maupun ekstrakurikuler.'
        },
        {
          elaborasiIlmiah: 'Nilai jelek atau teguran guru bukanlah akhir dari segalanya, melainkan petunjuk bagian mana yang perlu kamu perbaiki. Pelajar tangguh menjadikan kegagalan sebagai batu loncatan untuk tampil lebih baik di kesempatan berikutnya.',
          contohSekolah: 'Mencatat nomor soal yang salah saat ulangan dibagikan dan mengikuti remedial dengan sungguh-sungguh untuk memperbaiki pemahaman.',
          dampakIlmiah: 'Kebiasaan mengevaluasi kesalahan diri mempercepat penguasaan materi dan membangun mental pemenang.'
        }
      ]
    },
    kritis: {
      kerangkaIlmiah: {
        teori: 'Psikologi Penalaran & Literasi Digital Remaja',
        ringkasanRiset: 'Riset literasi digital (termasuk studi dari Universitas Stanford) menunjukkan bahwa remaja yang terbiasa mengecek kebenaran sumber informasi sebelum mempercayainya jauh lebih kebal terhadap tipuan hoaks, penipuan online, maupun provokasi di media sosial.'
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
          elaborasiIlmiah: 'Setiap hari layar ponsel kita dibanjiri ribuan potongan video dan pesan berantai. Pelajar yang kritis tidak pernah langsung menekan tombol "teruskan/share" hanya karena judulnya heboh; ia selalu berhenti sejenak untuk memeriksa siapa pembuat beritanya dan apakah sumbernya terpercaya.',
          contohSekolah: 'Mengecek kebenaran informasi jadwal sekolah atau berita viral melalui pengumuman resmi sebelum menyebarkannya ke grup WhatsApp kelas.',
          dampakIlmiah: 'Kebiasaan memeriksa sumber informasi meningkatkan ketepatan pelajar SMP dalam mengenali berita palsu hingga lebih dari 65%.'
        },
        {
          elaborasiIlmiah: 'Dalam berdiskusi, kita harus jeli membedakan mana yang merupakan "fakta" (kejadian nyata yang ada buktinya) dan mana yang baru sekadar "opini" (pendapat atau perasaan pribadi seseorang). Dengan begitu, kamu tidak mudah terpengaruh gosip.',
          contohSekolah: 'Menyertakan data hasil pengamatan atau rujukan buku pelajaran saat menyusun argumen debat maupun laporan observasi.',
          dampakIlmiah: 'Kemampuan memisahkan fakta dan opini melatih otak berpikir jernih dan objektif dalam menilai setiap persoalan.'
        },
        {
          elaborasiIlmiah: 'Berpikir kritis melatihmu untuk tidak asal ikut-ikutan arus teman (FOMO) tanpa memikirkan akibatnya. Sebelum mengambil keputusan, kamu menimbang dengan akal sehat apakah tindakan itu masuk akal, aman, dan bermanfaat.',
          contohSekolah: 'Menimbang baik-buruk suatu ajakan teman dengan nalar jernih sebelum memutuskan untuk ikut bergabung.',
          dampakIlmiah: 'Pelajar dengan penalaran logis yang terlatih memiliki kemampuan mengambil keputusan mandiri yang jauh lebih tepat.'
        },
        {
          elaborasiIlmiah: 'Rasa ingin tahu yang sehat membuat belajarmu terasa hidup. Kamu tidak puas hanya menghafal rumus atau definisi, tetapi terdorong mencari tahu alasan di balik suatu peristiwa dengan bertanya "Mengapa bisa begitu?" dan "Bagaimana prosesnya?"',
          contohSekolah: 'Aktif mengajukan pertanyaan bermutu ("Mengapa hal ini terjadi?" atau "Apa dampaknya jika...?") saat diskusi kelas berlangsung.',
          dampakIlmiah: 'Bertanya aktif merangsang otak memproses pelajaran secara mendalam sehingga ilmu lebih melekat kuat.'
        }
      ]
    },
    kreatif: {
      kerangkaIlmiah: {
        teori: 'Psikologi Kreativitas & Pemecahan Masalah',
        ringkasanRiset: 'Penelitian pakar kreativitas E. Paul Torrance membuktikan bahwa kreatif bukan berarti harus jago melukis atau bermain musik saja. Kreativitas adalah kemampuan menghasilkan berbagai ide baru untuk memecahkan masalah sehari-hari—dan keterampilan ini bisa dilatih oleh setiap pelajar!'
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
          elaborasiIlmiah: 'Saat menghadapi satu masalah, orang biasa hanya melihat satu jalan buntu. Pelajar kreatif melatih pikirannya untuk mencari dua, tiga, bahkan empat alternatif jalan keluar yang segar dan berbeda dari kebiasaan lama.',
          contohSekolah: 'Mengusulkan minimal dua pilihan konsep berbeda yang menarik saat merancang proyek kelompok atau mading kelas.',
          dampakIlmiah: 'Melatih otak menghasilkan banyak gagasan membuat pikiranmu lebih luwes dan tidak mudah panik saat menghadapi tantangan baru.'
        },
        {
          elaborasiIlmiah: 'Ide hebat di kepala tidak akan berdampak kalau hanya disimpan dalam khayalan. Pelajar kreatif berani mewujudkan gagasan menjadi karya nyata yang bisa dilihat, dipakai, atau dinikmati teman-teman di sekolah.',
          contohSekolah: 'Membuat infografis menarik, komik edukasi, video kampanye positif, atau alat peraga sederhana dari barang daur ulang.',
          dampakIlmiah: 'Riset pendidikan menunjukkan bahwa belajar sambil menciptakan karya nyata membuat pemahaman materi bertahan hingga 80% lebih lama.'
        },
        {
          elaborasiIlmiah: 'Kreativitas sejati menghargai karya asli buatan sendiri. Kamu boleh mencari inspirasi dari internet, tetapi kamu mengolahnya kembali dengan gaya, kalimat, dan sentuhan khasmu sendiri tanpa menyalin mentah-mentah karya orang lain.',
          contohSekolah: 'Merancang desain poster atau slide presentasi dengan tata letak dan kalimat ajakan buatan sendiri tanpa menjiplak utuh karya orang lain.',
          dampakIlmiah: 'Menghasilkan karya orisinal menumbuhkan rasa bangga yang tulus terhadap kemampuan dirimu sendiri.'
        },
        {
          elaborasiIlmiah: 'Karya kreatif jarang langsung sempurna pada percobaan pertama. Pelajar kreatif terbuka menerima masukan teman maupun guru, lalu menyempurnakan karyanya agar semakin jelas, rapi, dan bermanfaat.',
          contohSekolah: 'Memperbaiki tampilan presentasi atau rancangan percobaan setelah melihat bagian yang masih kurang jelas dibaca teman.',
          dampakIlmiah: 'Kebiasaan menyempurnakan karya melatih ketelitian sekaligus ketajaman dalam memecahkan masalah.'
        }
      ]
    },
    kolaboratif: {
      kerangkaIlmiah: {
        teori: 'Psikologi Kerja Sama Tim & Sosial',
        ringkasanRiset: 'Ratusan penelitian pendidikan (seperti yang dilakukan David & Roger Johnson) membuktikan bahwa pelajar yang terbiasa bekerja sama secara kompak—saling mendukung dan bertanggung jawab atas tugas masing-masing—meraih hasil belajar lebih tinggi dan punya pertemanan lebih sehat dibanding yang bekerja sendirian.'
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
          elaborasiIlmiah: 'Kerja kelompok yang baik bukan berarti satu orang kerja keras sementara yang lain menonton. Pelajar kolaboratif menyadari bahwa keberhasilan tim hanya tercapai jika setiap anggota mendapat peran yang adil dan saling melengkapi kekuatan masing-masing.',
          contohSekolah: 'Membagi tugas kelompok secara jelas sejak menit pertama diskusi dan menyepakati jadwal penyelesaian setiap bagian.',
          dampakIlmiah: 'Pembagian peran yang adil mencegah adanya anggota yang menumpang nama (free rider) dan membuat pekerjaan terasa jauh lebih ringan.'
        },
        {
          elaborasiIlmiah: 'Setelah tugas dibagi, kunci kekompakan tim adalah tanggung jawab pribadi. Kamu menuntaskan bagianmu sebaik mungkin agar tidak menghambat pekerjaan teman satu kelompokmu yang lain.',
          contohSekolah: 'Menyelesaikan bagian pencarian materi atau pembuatan slide sesuai kesepakatan tim sebelum waktu pengumpulan tiba.',
          dampakIlmiah: 'Menepati janji dalam kerja tim membuatmu dikenal teman sebagai rekan satu kelompok yang dapat diandalkan.'
        },
        {
          elaborasiIlmiah: 'Dalam satu kelompok, kemampuan tiap siswa berbeda-beda. Pelajar kolaboratif tidak pelit ilmu—ia ringan tangan membantu teman sekelompok yang kesulitan dan menyemangati rekan yang pemalu.',
          contohSekolah: 'Membantu teman satu kelompok yang belum paham cara menyusun kesimpulan atau mengedit tampilan presentasi.',
          dampakIlmiah: 'Menjelaskan materi kepada teman justru membuat pemahaman otakmu sendiri semakin tajam.'
        },
        {
          elaborasiIlmiah: 'Perbedaan pendapat dalam kerja kelompok itu sangat wajar. Pelajar kolaboratif tidak ngotot memaksakan kehendak sendiri atau marah saat idenya tidak dipakai, melainkan mengajak musyawarah mencari jalan tengah terbaik.',
          contohSekolah: 'Melakukan musyawarah atau voting terbuka dengan kepala dingin ketika terjadi perbedaan pilihan tema proyek.',
          dampakIlmiah: 'Keterampilan mengelola perbedaan pendapat sejak SMP menjadi bekal berharga untuk berorganisasi dan bermasyarakat.'
        }
      ]
    },
    komunikatif: {
      kerangkaIlmiah: {
        teori: 'Psikologi Komunikasi Empatik & Etika Digital',
        ringkasanRiset: 'Para ahli psikologi komunikasi (seperti Carl Rogers dan Marshall Rosenberg) menemukan bahwa kunci hubungan pertemanan yang rukun bukan sekadar pandai bicara, melainkan kemampuan mendengarkan dengan penuh perhatian dan menyampaikan pendapat secara jujur tanpa menyakiti perasaan orang lain.'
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
          elaborasiIlmiah: 'Banyak orang mendengarkan hanya untuk cepat-cepat membalas, bukan untuk memahami. Pelajar komunikatif memberikan perhatian penuh saat guru atau teman berbicara—menatap lawan bicara, tidak memotong kalimat, dan menghargai perasaan mereka.',
          contohSekolah: 'Meletakkan ponsel atau pulpen sejenak dan menyimak penjelasan guru maupun pendapat teman hingga selesai sebelum berbicara.',
          dampakIlmiah: 'Mendengarkan dengan sungguh-sungguh mengurangi kesalahpahaman hingga 50% dan membuat orang lain merasa sangat dihargai.'
        },
        {
          elaborasiIlmiah: 'Kata-kata bisa menjadi penyemangat, tetapi juga bisa melukai hati lebih dalam daripada cubitan. Pelajar komunikatif membiasakan bahasa yang santun, hangat, dan menghormati siapa pun lawan bicaranya.',
          contohSekolah: 'Membiasakan kata tolong, maaf, dan terima kasih, serta mengirim pesan WhatsApp ke guru dengan salam pembuka dan menyebutkan nama serta kelas.',
          dampakIlmiah: 'Komunikasi yang santun mencairkan suasana tegang dan mencegah pertengkaran maupun perundungan di sekolah.'
        },
        {
          elaborasiIlmiah: 'Gagasan sehebat apa pun akan sulit dipahami kalau disampaikan dengan berbelit-belit atau suara terlalu pelan. Melatih diri berbicara runtut dan jelas membuat orang lain mudah menangkap maksud baikmu.',
          contohSekolah: 'Menyampaikan hasil diskusi kelompok di depan kelas dengan suara lantang yang jelas, tempo tenang, dan bahasa Indonesia yang baik.',
          dampakIlmiah: 'Berlatih berbicara terstruktur di kelas secara bertahap menghilangkan rasa grogi tampil di depan umum.'
        },
        {
          elaborasiIlmiah: 'Di dunia digital, tulisan tidak memiliki nada suara maupun ekspresi wajah sehingga mudah disalahpahami. Pelajar komunikatif menjaga etika mengetik di grup chat agar tetap ramah dan meninggalkan jejak digital yang positif.',
          contohSekolah: 'Menghindari kata-kata kasar, huruf kapital yang terkesan membentak, atau stiker yang mengejek teman di grup chat kelas.',
          dampakIlmiah: 'Kesadaran etika berkomunikasi di media sosial melindungimu dari konflik siber dan menjaga nama baikmu.'
        }
      ]
    },
    nasionalis: {
      kerangkaIlmiah: {
        teori: 'Psikologi Kebangsaan & Kepedulian Lingkungan Sosial',
        ringkasanRiset: 'Penelitian keterlibatan generasi muda dalam masyarakat (civic engagement) menunjukkan bahwa rasa bangga terhadap budaya bangsa yang diwujudkan lewat kepedulian merawat lingkungan dan menghormati keberagaman membentuk pelajar yang dewasa, toleran, dan siap memajukan Indonesia.'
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
          elaborasiIlmiah: 'Upacara bendera dan lagu kebangsaan bukan sekadar rutinitas hari Senin, melainkan pengingat bahwa kita berdiri di atas perjuangan para pahlawan. Menghormati simbol negara dengan khidmat menunjukkan rasa syukur dan kebanggaan sebagai pelajar Indonesia.',
          contohSekolah: 'Mengikuti upacara bendera dengan sikap tegap sempurna, menyanyikan lagu Indonesia Raya penuh semangat, dan mengenakan seragam batik dengan rapi.',
          dampakIlmiah: 'Penghayatan nilai kebangsaan secara positif menumbuhkan rasa persatuan dan kedisiplinan kolektif di sekolah.'
        },
        {
          elaborasiIlmiah: 'Indonesia kaya akan ratusan suku, bahasa daerah, dan budaya yang semuanya setara dan berharga. Pelajar nasionalis bangga dengan warisan budaya Nusantara sekaligus menghormati teman-teman dari daerah mana pun tanpa membeda-bedakan.',
          contohSekolah: 'Berteman akrab dengan seluruh teman sekelas tanpa memandang asal daerah, bahasa, maupun latar belakang ekonomi.',
          dampakIlmiah: 'Bergaul akrab dalam keberagaman sejak remaja melatih pikiran terbuka dan menumbuhkan sikap saling menghormati.'
        },
        {
          elaborasiIlmiah: 'Cinta tanah air dimulai dari mencintai dan merawat lingkungan tempat kita berpijak setiap hari. Menjaga kebersihan kelas dan fasilitas umum adalah bukti nyata bahwa kamu peduli pada kenyamanan bersama.',
          contohSekolah: 'Tidak mencoret-coret meja atau dinding sekolah, merawat tanaman di taman kelas, serta mengurangi sampah plastik sekali pakai.',
          dampakIlmiah: 'Kebiasaan merawat ruang publik sejak dini membentuk warga negara yang bertanggung jawab menjaga kelestarian alam Indonesia.'
        },
        {
          elaborasiIlmiah: 'Di masa sekarang, wujud bela negara paling nyata bagi seorang pelajar adalah belajar dengan tekun, menjauhi tawuran, dan membawa harum nama baik sekolah serta bangsa melalui karya dan perilaku terpuji.',
          contohSekolah: 'Menjaga nama baik SMPN 49 Jakarta baik saat berada di lingkungan sekolah, dalam perjalanan pulang, maupun di media sosial.',
          dampakIlmiah: 'Rasa bangga positif terhadap sekolah mendorong pelajar menjauhi pergaulan negatif dan bersemangat meraih prestasi.'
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

// ==================== NASKAH DIALOG PODCAST 2 HOST (RAKA & NAYA - 9 KARAKTER) ====================
(function attachPodcastScripts() {
  if (!window.KARAKTER_UTAMA) return;

  const PODCAST_SCRIPTS = {
    religius: [
      { host: 'Naya', teks: 'Halo teman-teman SMPN 49 Jakarta! Balik lagi bareng aku Naya dan rekan siaranku, Raka. Hari ini kita bakal ngobrolin karakter pertama yang jadi fondasi semuanya, yaitu Religius.' },
      { host: 'Raka', teks: 'Nah, kadang kalau dengar kata religius, anak SMP suka mikirnya cuma soal rajin ibadah ritual aja ya, Nay. Padahal sebenarnya jauh lebih luas dari itu!' },
      { host: 'Naya', teks: 'Betul banget, Rak! Ibadah tepat waktu saat bel istirahat berbunyi itu penting, karena melatih kita mengendalikan diri. Tapi ujian aslinya justru kelihatan pas kita bergaul sama teman.' },
      { host: 'Raka', teks: 'Setuju! Misalnya, gimana sikap kita pas ada teman yang berbeda agama lagi berdoa, atau gimana tutur kata kita di grup WhatsApp kelas pas lagi kesal sama teman.' },
      { host: 'Naya', teks: 'Iya tuh! Kalau rajin ibadah tapi mulutnya masih suka ngejek fisik teman atau nyebar gosip, berarti nilai religiusnya belum nyampe ke hati.' },
      { host: 'Raka', teks: 'Dan yang paling keren, orang yang religius itu punya alarm internal. Walaupun nggak ada guru piket atau orang tua yang ngawasin, dia tetap jaga sikap karena sadar Tuhan selalu melihat.' },
      { host: 'Naya', teks: 'Jadi mulai hari ini, yuk kita biasakan senyum, salam, sapa, jaga ketenangan saat teman beribadah, dan selalu bersyukur dalam setiap langkah kita di sekolah!' }
    ],
    jujur: [
      { host: 'Raka', teks: 'Halo sobat 49! Pernah nggak sih kalian deg-degan pas ulangan, terus teman sebelah ngasih kode jawaban? Nah, hari ini aku Raka dan Naya bakal bedah karakter Jujur!' },
      { host: 'Naya', teks: 'Aduh, itu dilema klasik banget di kelas, Rak! Kadang rasanya pengen nyontek biar nilai aman, tapi sebenarnya pas kita nyontek, kita lagi nipu kemampuan diri sendiri.' },
      { host: 'Raka', teks: 'Bener banget! Nilai 95 hasil nyalin itu rasanya hampa, beda jauh sama nilai 80 hasil mikir keras sendiri. Lagipula, guru ngasih ulangan kan buat ngukur bagian mana yang belum kita paham.' },
      { host: 'Naya', teks: 'Selain soal ujian, jujur juga diuji pas kita bikin kesalahan. Misalnya nggak sengaja mecahin alat lab IPA atau telat datang ke sekolah.' },
      { host: 'Raka', teks: 'Nah! Pelajar yang berkarakter jujur nggak bakal nyari kambing hitam atau ngarang alasan palsu. Berani ngaku salah itu justru bikin guru dan teman makin respek lho!' },
      { host: 'Naya', teks: 'Sama satu lagi, Rak: kejujuran dalam kelompok! Jangan sampai nama kita numpang di tugas kelompok padahal nggak ikut ngerjain apa-apa.' },
      { host: 'Raka', teks: 'Setuju! Ingat ya teman-teman, kepercayaan itu mahal harganya. Sekali kita jaga kejujuran dari hal kecil, orang lain bakal percaya sama kita seumur hidup.' }
    ],
    disiplin: [
      { host: 'Naya', teks: 'Selamat datang lagi di Podcast Karakter 49! Kali ini aku Naya bareng Raka mau bahas karakter yang sering dianggap kaku, padahal kunci sukses orang hebat: Disiplin!' },
      { host: 'Raka', teks: 'Jujur aja ya, Nay, banyak yang mikir disiplin itu cuma soal takut kena poin pelanggaran kalau telat masuk gerbang sekolah atau atribut seragam kurang lengkap.' },
      { host: 'Naya', teks: 'Padahal, disiplin itu sebenarnya bentuk sayang kita sama diri sendiri! Bayangin kalau malam sebelumnya kita udah nyiapin buku dan seragam, pagi harinya pasti berangkat ke sekolah dengan tenang tanpa panik.' },
      { host: 'Raka', teks: 'Iya, dan di zaman sekarang tantangan disiplin terbesar kita itu ada di layar HP! Niatnya cuma buka notif lima menit, eh tahu-tahu udah jam sebelas malam dan PR belum disentuh.' },
      { host: 'Naya', teks: 'Riset otak juga nunjukin lho, Rak, kalau kita belajar tanpa gangguan notifikasi HP, materi pelajaran masuk ke otak 40 persen lebih cepat!' },
      { host: 'Raka', teks: 'Keren banget! Disiplin juga kelihatan dari tanggung jawab kita saat piket kelas atau ngumpulin tugas tepat sebelum tenggat waktu habis.' },
      { host: 'Naya', teks: 'Yuk mulai hari ini kita latih disiplin bukan karena diawasi guru, tapi karena kita mau jadi pribadi yang teratur dan siap meraih cita-cita!' }
    ],
    tangguh: [
      { host: 'Raka', teks: 'Halo teman-teman SMPN 49! Pernah nggak kalian ngelihat soal IPA atau Matematika yang panjang banget, terus langsung mikir, "Duh, aku kayaknya nggak bakal bisa deh"? Nah, kita bahas karakter Tangguh!' },
      { host: 'Naya', teks: 'Aku sering banget ngalamin itu, Rak! Tapi ternyata menurut penelitian ilmuwan otak, rasa pusing pas mikir soal sulit itu tanda sel-sel otak kita lagi nyambungin jalur baru biar makin pintar!' },
      { host: 'Raka', teks: 'Wah, keren banget faktanya! Jadi kalau kita langsung nyerah di percobaan pertama, otak kita batal berkembang dong ya?' },
      { host: 'Naya', teks: 'Persis! Makanya pelajar yang tangguh selalu ganti kalimat "Aku nggak bisa" jadi "Aku belum bisa, aku mau coba cara lain dulu".' },
      { host: 'Raka', teks: 'Terus ketangguhan juga penting banget pas nilai ulangan kita belum memuaskan atau pas presentasi kelompok kita dikritik di depan kelas.' },
      { host: 'Naya', teks: 'Betul! Kegagalan itu bukan akhir dunia, melainkan peta petunjuk bagian mana yang harus kita perbaiki. Ikut remedial dengan semangat itu salah satu wujud nyata karakter tangguh.' },
      { host: 'Raka', teks: 'Jadi buat sobat 49 yang lagi berjuang nyelesain proyek atau materi sulit, tarik napas, tetap fokus, dan jangan berhenti sebelum garis finis!' }
    ],
    kritis: [
      { host: 'Naya', teks: 'Halo sobat 49! Setiap hari layar HP kita dibanjiri ribuan video viral, potongan berita, dan pesan berantai di grup WhatsApp. Hari ini aku Naya dan Raka bakal bahas karakter Kritis!' },
      { host: 'Raka', teks: 'Penting banget nih, Nay! Sekarang tuh gampang banget orang terpancing emosi cuma gara-gara judul video yang heboh, padahal isinya dipotong atau bahkan hoaks.' },
      { host: 'Naya', teks: 'Nah, pelajar yang kritis punya kebiasaan berhenti sejenak sebelum nge-share. Dia selalu nanya: "Ini sumbernya dari mana? Mana buktinya? Masuk akal nggak?"' },
      { host: 'Raka', teks: 'Selain anti-hoaks, berpikir kritis juga bikin kita nggak gampang ikut-ikutan arus teman tanpa mikir panjang. Kita bisa bedain mana fakta yang punya data dan mana yang baru sekadar opini.' },
      { host: 'Naya', teks: 'Tapi ingat ya, Rak, kritis itu beda sama nyinyir atau suka ngerendahin pendapat teman saat diskusi kelas!' },
      { host: 'Raka', teks: 'Setuju banget! Orang yang benar-benar kritis justru menyampaikan argumennya dengan santun, pakai data yang jelas, dan berani nanya "mengapa" dan "bagaimana" buat nemuin kebenaran.' },
      { host: 'Naya', teks: 'Yuk biasakan cek fakta sebelum percaya, supaya kita jadi generasi muda SMPN 49 yang cerdas dan nggak gampang dibohongi informasi palsu!' }
    ],
    kreatif: [
      { host: 'Raka', teks: 'Halo teman-teman! Banyak yang mengira karakter Kreatif itu cuma milik anak yang jago gambar atau main musik. Benar nggak sih, Nay?' },
      { host: 'Naya', teks: 'Nggak dong, Rak! Kreatif itu artinya kemampuan nemuin cara baru atau solusi segar buat memecahkan masalah sehari-hari, di pelajaran apa pun!' },
      { host: 'Raka', teks: 'Oh iya, kayak pas kita bikin cara menghafal rumus IPA pakai singkatan lucu, atau pas nyulap botol plastik bekas jadi alat peraga yang berguna.' },
      { host: 'Naya', teks: 'Nah, itu dia! Orang kreatif nggak gampang mentok di satu cara lama. Kalau rencana A buntu, dia langsung mikirin rencana B dan rencana C.' },
      { host: 'Raka', teks: 'Tapi kadang ide kreatif suka mati duluan gara-gara kita takut diketawain teman kalau ide kita beda dari yang lain.' },
      { host: 'Naya', teks: 'Makanya kita harus berani nyoba! Yang penting karyanya orisinal buatan pikiran sendiri, bukan hasil copas mentah-mentah karya orang lain, terus mau nyempurnain kalau masih ada kekurangan.' },
      { host: 'Raka', teks: 'Setuju! Yuk berani tuangkan ide-ide unikmu lewat poster, proyek kelas, dan solusi nyata di SMPN 49 Jakarta!' }
    ],
    kolaboratif: [
      { host: 'Naya', teks: 'Halo sobat 49! Siapa di sini yang kalau ada tugas kelompok, yang kerja cuma satu-dua orang sementara sisanya cuma nitip nama? Hari ini aku Naya dan Raka bakal bahas karakter Kolaboratif!' },
      { host: 'Raka', teks: 'Waduh, itu sering banget kejadian, Nay! Padahal esensi kerja kelompok itu bukan memindahkan beban ke satu orang, tapi menggabungkan kekuatan tiap anggota.' },
      { host: 'Naya', teks: 'Betul banget! Ada teman yang jago nyari materi, ada yang rapi nulis, ada yang jago desain slide, dan ada yang percaya diri presentasi. Kalau dibagi adil, tugas berat jadi terasa ringan.' },
      { host: 'Raka', teks: 'Dan kunci utamanya ada dua: tanggung jawab nuntasin bagian masing-masing, serta ringan tangan bantu teman sekelompok yang lagi kesulitan.' },
      { host: 'Naya', teks: 'Gimana kalau di tengah diskusi kelompok ada perbedaan pendapat yang bikin suasana panas, Rak?' },
      { host: 'Raka', teks: 'Pelajar kolaboratif nggak bakal ngotot menang sendiri. Kita ajak musyawarah dengan kepala dingin buat nyari jalan tengah terbaik demi keberhasilan tim.' },
      { host: 'Naya', teks: 'Ingat ya teman-teman, sendirian kita bisa melangkah cepat, tapi bersama tim yang kompak kita bisa melangkah jauh lebih hebat!' }
    ],
    komunikatif: [
      { host: 'Raka', teks: 'Halo teman-teman SMPN 49! Pernah nggak terjadi salah paham di grup chat kelas cuma gara-gara pilihan kata atau tanda baca yang kurang pas? Nah, hari ini kita bahas karakter Komunikatif!' },
      { host: 'Naya', teks: 'Sering banget, Rak! Karena di chat itu nggak kelihatan ekspresi wajah maupun nada suara, kalimat biasa aja kadang bisa dikira lagi marah atau nyindir.' },
      { host: 'Raka', teks: 'Makanya komunikatif itu bukan cuma soal berani ngomong lantang saat presentasi di depan kelas, tapi juga soal cara kita nyimak orang lain dan milih kata yang santun.' },
      { host: 'Naya', teks: 'Iya tuh! Coba bayangin kalau kita lagi cerita serius, tapi teman kita malah sibuk main HP. Rasanya pasti nggak dihargai kan? Jadi pendengar yang baik itu langkah pertama komunikasi hebat.' },
      { host: 'Raka', teks: 'Sama satu lagi yang penting banget buat anak SMP: etika nge-chat Bapak atau Ibu Guru! Biasakan mulai dengan salam, sebutin nama dan kelas, lalu sampaikan keperluan dengan sopan.' },
      { host: 'Naya', teks: 'Setuju! Kata-kata yang hangat, tolong, maaf, dan terima kasih itu sederhana, tapi ampuh banget bikin suasana kelas jadi rukun dan jauh dari konflik.' },
      { host: 'Raka', teks: 'Yuk kita latih komunikasi yang jelas, jujur, dan santun baik secara langsung maupun di dunia digital!' }
    ],
    nasionalis: [
      { host: 'Naya', teks: 'Halo sobat 49! Kalau dengar kata Nasionalis, mungkin yang langsung kebayang adalah upacara bendera hari Senin atau memakai seragam batik. Padahal maknanya dalam banget lho!' },
      { host: 'Raka', teks: 'Bener banget, Nay! Upacara bendera dengan sikap khidmat itu wujud rasa hormat kita pada perjuangan para pahlawan. Tapi nasionalisme juga kita buktikan lewat cara kita merawat Indonesia hari ini.' },
      { host: 'Naya', teks: 'Contoh paling dekatnya ya menjaga kebersihan ruang kelas, nggak mencoret-coret meja, dan mengurangi sampah plastik di lingkungan SMPN 49 Jakarta!' },
      { host: 'Raka', teks: 'Selain cinta lingkungan, Indonesia kan punya ratusan suku, bahasa daerah, dan budaya. Pelajar nasionalis bangga sama budaya Nusantara dan berteman akrab sama siapa aja tanpa membeda-bedakan asal daerah.' },
      { host: 'Naya', teks: 'Dan yang paling penting di masa sekarang, Rak: bela negara buat pelajar itu artinya belajar tekun, menjauhi tawuran, dan jaga nama baik sekolah!' },
      { host: 'Raka', teks: 'Setuju banget! Saat kita berprestasi dan menjaga sikap terpuji di mana pun berada, saat itulah kita sedang mengharumkan nama SMPN 49 Jakarta dan bangsa Indonesia.' },
      { host: 'Naya', teks: 'Terima kasih sudah menyimak Podcast Karakter 49! Yuk lanjutkan eksplorasi ciri perilaku dan simulasinya di bawah ini!' }
    ]
  };

  window.KARAKTER_UTAMA.forEach(k => {
    if (PODCAST_SCRIPTS[k.kode]) {
      k.podcastDialog = PODCAST_SCRIPTS[k.kode];
    }
  });
})();