// js/page-7kaih.js
// Modul Resmi 7KAIH (Single Card Carousel Vertikal + Foto Dummy Proper + Realtime Checklist)

let kaihCarouselIdx = 0;

const DATA_7KAIH = [
  {
    num: '01',
    nama: 'Bangun Pagi',
    icon: '🌅',
    tagline: 'Disiplin dan Siap Menghadapi Hari',
    deskripsi: 'Kebiasaan bangun pagi (antara pukul 04.00 - 06.00) melatih kedisiplinan biologis, menghargai waktu, serta menyiapkan mental sebelum ke sekolah.',
    fotoUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
    manfaat: ['Meningkatkan konsentrasi dan fokus belajar', 'Membentuk jam biologis tubuh yang teratur', 'Meningkatkan kedisiplinan diri'],
    aksi: 'Bangun tidur tepat waktu, merapikan tempat tidur sendiri, dan bersiap ke sekolah tanpa terburu-buru.',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    num: '02',
    nama: 'Taat Beribadah',
    icon: '🤲',
    tagline: 'Fondasi Spiritual & Integritas Kuat',
    deskripsi: 'Menjalankan kewajiban agama dengan penuh kesadaran dan ketulusan untuk menumbuhkan rasa syukur, empati, dan kejujuran nurani.',
    fotoUrl: 'https://images.unsplash.com/photo-1543807535-eceef0bc6599?auto=format&fit=crop&w=800&q=80',
    manfaat: ['Memperkuat ketenangan mental dan spiritual', 'Menumbuhkan integritas dan kendali moral dari dalam', 'Mengembangkan rasa empati dan kepedulian sosial'],
    aksi: 'Melaksanakan ibadah harian tepat waktu, berdoa sebelum dan sesudah beraktivitas, serta menghormati keyakinan teman lain.',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    num: '03',
    nama: 'Rajin Berolahraga',
    icon: '⚽',
    tagline: 'Kebugaran Fisik & Ketangguhan Mental',
    deskripsi: 'Melakukan aktivitas fisik secara teratur untuk menjaga kebugaran tubuh, menyegarkan otak, dan melatih sportivitas.',
    fotoUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80',
    manfaat: ['Memicu hormon endorfin yang membuat suasana hati bahagia', 'Menjaga kesehatan jantung, stamina, dan pertumbuhan fisik', 'Melatih kerja sama tim dan sportivitas'],
    aksi: 'Mengikuti senam pagi di sekolah, berpartisipasi dalam jam olahraga, atau melakukan peregangan fisik.',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    num: '04',
    nama: 'Makan Sehat & Bergizi',
    icon: '🥗',
    tagline: 'Energi Optimal untuk Tumbuh Kembang',
    deskripsi: 'Mengonsumsi makanan halal dan bergizi seimbang untuk mendukung pertumbuhan otak, daya tahan tubuh, dan konsentrasi belajar.',
    fotoUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    manfaat: ['Mendukung tumbuh kembang fisik dan kecerdasan kognitif', 'Memberikan energi stabil untuk aktivitas seharian di sekolah', 'Menjaga kesehatan pencernaan'],
    aksi: 'Membawa bekal sehat dari rumah, sarapan bergizi sebelum ke sekolah, serta mengurangi jajanan tidak sehat.',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    num: '05',
    nama: 'Gemar Belajar',
    icon: '📚',
    tagline: 'Pembelajar Sepanjang Hayat yang Kreatif',
    deskripsi: 'Menumbuhkan rasa ingin tahu, minat baca, dan semangat eksplorasi ilmu pengetahuan secara mandiri.',
    fotoUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    manfaat: ['Memperluas wawasan, kreativitas, dan daya pikir kritis', 'Menjadikan proses belajar sebagai kebutuhan dan kegemaran', 'Mempersiapkan diri menghadapi tantangan masa depan'],
    aksi: 'Membaca buku di perpustakaan, merangkum materi pelajaran secara kreatif, atau mencari tahu hal baru yang positif.',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    num: '06',
    nama: 'Aktif Bermasyarakat',
    icon: '🤝',
    tagline: 'Gotong Royong, Toleransi & Kepedulian Sosial',
    deskripsi: 'Terlibat dalam kegiatan sosial dan gotong royong dengan keluarga, teman, serta lingkungan sekitar.',
    fotoUrl: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=800&q=80',
    manfaat: ['Melawan sifat egois atau antisosial akibat gawai', 'Memupuk rasa toleransi, kebersamaan, dan gotong royong', 'Membangun tanggung jawab nyata terhadap lingkungan'],
    aksi: 'Ikut serta dalam kerja bakti membersihkan kelas/sekolah, membantu tetangga, atau aktif di organisasi sekolah.',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    num: '07',
    nama: 'Tidur Cepat',
    icon: '🌙',
    tagline: 'Pemulihan Tubuh & Kualitas Istirahat',
    deskripsi: 'Beristirahat dan tidur tepat waktu di malam hari (tidak begadang) agar pemulihan fisik dan mental berjalan sempurna.',
    fotoUrl: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80',
    manfaat: ['Memastikan fungsi kognitif dan emosional anak bekerja optimal', 'Mendukung pertumbuhan sel tubuh dan kekebalan imun', 'Membuat tubuh segar, fokus, dan siap bangun pagi'],
    aksi: 'Mematikan gawai dan tidur malam selambat-lambatnya pukul 21.30 WIB agar cukup istirahat.',
    youtubeId: 'dQw4w9WgXcQ'
  }
];

function moveKaihCarousel(dir) {
  const total = DATA_7KAIH.length;
  kaihCarouselIdx = (kaihCarouselIdx + dir + total) % total;
  render7KAIHPage();
}

function render7KAIHPage() {
  const container = document.getElementById('view-7kaih');
  if (!container) return;

  const item = DATA_7KAIH[kaihCarouselIdx];
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const todayRealtimeStr = new Date().toLocaleDateString('id-ID', options);

  container.innerHTML = `
    <div class="max-w-5xl w-full mx-auto px-4 sm:px-8 py-6 space-y-8">
      
      <!-- Header Banner 7KAIH -->
      <div class="rounded-[2rem] bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-700 p-6 sm:p-10 text-white shadow-lg space-y-4">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-white text-xs sm:text-sm font-extrabold">
          <span>🌿 PROGRAM PRIORITAS KEMENDIKDASMEN</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-bold leading-tight">Gerakan 7 Kebiasaan Anak Indonesia Hebat</h1>
        <p class="text-base sm:text-lg text-emerald-50 max-w-3xl leading-relaxed">
          Tujuh kebiasaan utama yang dibiasakan secara konsisten setiap hari untuk membentuk generasi Indonesia yang sehat, cerdas, berkarakter, dan siap menyongsong Indonesia Emas 2045.
        </p>
      </div>

      <!-- Bagian Carousel Kartu Tunggal 7KAIH -->
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-1">
          <div>
            <span class="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-700">✨ Eksplorasi 7 Kebiasaan Utama</span>
            <h3 class="text-2xl sm:text-3xl font-bold text-slate-950">Kebiasaan ${kaihCarouselIdx + 1} dari ${DATA_7KAIH.length}: ${item.nama}</h3>
          </div>
          <div class="flex items-center gap-2.5">
            <button type="button" onclick="moveKaihCarousel(-1)" class="px-5 py-2.5 rounded-2xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 text-sm sm:text-base font-extrabold transition">← Sebelumnya</button>
            <button type="button" onclick="moveKaihCarousel(1)" class="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-sm sm:text-base font-extrabold shadow-sm transition">Selanjutnya →</button>
          </div>
        </div>

        <!-- Kartu Tunggal Interaktif 3D (Flip Card) dengan Tata Letak Vertikal ke Bawah -->
        <div onclick="this.classList.toggle('is-flipped')" class="char-flip-wrap cursor-pointer select-none max-w-4xl mx-auto h-[600px]">
          <div class="char-flip-inner w-full h-full relative">
            
            <!-- SISI DEPAN KARTU (FOTO DUMMY PROPER + JUDUL & DESKRIPSI) -->
            <div class="char-flip-front p-8 sm:p-10 rounded-[2.5rem] bg-white border border-emerald-100 shadow-md flex flex-col justify-between absolute inset-0 backface-hidden overflow-y-auto thin-scroll">
              <div class="space-y-5">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <span class="w-12 h-12 rounded-2xl bg-emerald-500 text-white font-display font-bold text-2xl flex items-center justify-center shadow-sm">${item.icon}</span>
                    <span class="text-xs font-mono font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">Kebiasaan #${kaihCarouselIdx + 1} dari 7</span>
                  </div>
                  <span class="px-4 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-extrabold shadow-sm">
                    🔄 Ketuk Kartu: Lihat Video & Penjelasan Detail
                  </span>
                </div>

                <!-- Foto Ilustrasi Proporsional di Depan -->
                <div class="w-full h-56 sm:h-64 rounded-3xl overflow-hidden shadow-inner bg-slate-100 relative">
                  <img src="${item.fotoUrl}" alt="${item.nama}" class="w-full h-full object-cover" />
                  <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent flex items-end p-5">
                    <span class="text-white text-sm sm:text-base font-extrabold drop-shadow">🌟 ${item.tagline}</span>
                  </div>
                </div>

                <div class="space-y-2">
                  <h4 class="text-2xl sm:text-3xl font-bold text-slate-900">${item.nama}</h4>
                  <p class="text-base sm:text-lg text-slate-700 leading-relaxed">${item.deskripsi}</p>
                </div>
              </div>

              <div class="pt-4 border-t border-slate-100 flex items-center justify-between mt-4">
                <div class="flex gap-2">
                  ${DATA_7KAIH.map((_, i) => `<span class="h-2.5 rounded-full transition-all ${i === kaihCarouselIdx ? 'w-10 bg-emerald-500' : 'w-2.5 bg-slate-300'}"></span>`).join('')}
                </div>
                <span class="text-xs font-bold text-slate-500">Ketuk untuk membalik kartu</span>
              </div>
            </div>

            <!-- SISI BELAKANG KARTU (VIDEO DI ATAS, DETAIL KE BAWAH) -->
            <div class="char-flip-back p-8 sm:p-10 rounded-[2.5rem] bg-gradient-to-br from-emerald-50 via-white to-sky-50 border border-emerald-200 shadow-lg flex flex-col justify-between absolute inset-0 backface-hidden overflow-y-auto thin-scroll">
              <div class="space-y-6">
                <div class="flex items-center justify-between">
                  <span class="text-sm font-extrabold uppercase text-emerald-800">🎬 Video Resmi & Penjelasan Detail</span>
                  <span class="text-xs font-extrabold text-slate-500">↺ Ketuk untuk Putar Balik</span>
                </div>

                <!-- Tata Letak Vertikal ke Bawah: Video YouTube di Atas -->
                <div class="w-full max-w-2xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-md bg-slate-900">
                  <iframe class="w-full h-full" src="https://www.youtube-nocookie.com/embed/${item.youtubeId}" title="${item.nama}" frameborder="0" allowfullscreen></iframe>
                </div>

                <!-- Penjelasan Detail di Bagian Bawah Video -->
                <div class="space-y-4 max-w-3xl mx-auto">
                  <div class="p-5 rounded-2xl bg-white/90 border border-emerald-100 shadow-xs space-y-2">
                    <div class="text-xs sm:text-sm font-extrabold uppercase text-amber-800">💡 Manfaat Utama:</div>
                    <ul class="list-disc list-inside text-sm sm:text-base text-slate-700 space-y-1">
                      ${item.manfaat.map(m => `<li>${m}</li>`).join('')}
                    </ul>
                  </div>

                  <div class="p-5 rounded-2xl bg-emerald-600 text-white text-sm sm:text-base space-y-1.5 shadow-sm">
                    <div class="font-extrabold uppercase text-emerald-200">🎯 Aksi Nyata Harian yang Bisa Kamu Lakukan:</div>
                    <p class="leading-relaxed">${item.aksi}</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      <!-- Checklist Aksi Harian Siswa dengan Realtime Date -->
      <div class="p-7 sm:p-10 rounded-[2rem] bg-amber-50/90 border border-amber-200 space-y-6 shadow-sm">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="inline-block px-3.5 py-1 rounded-full bg-amber-200 text-amber-900 text-xs font-extrabold mb-1">
              📅 ${todayRealtimeStr}
            </div>
            <h3 class="text-2xl font-bold text-slate-900">Sudahkah Kamu Melakukan 7KAIH Hari Ini?</h3>
            <p class="text-base text-slate-600">Centang kebiasaan yang sudah kamu lakukan hari ini untuk mendapatkan bonus +10 Poin per kebiasaan!</p>
          </div>
          <button onclick="saveDaily7KAIHChecklist()" class="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-sm shadow transition shrink-0">
            Simpan Checklist Hari Ini 🌟
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5" id="checklist-7kaih-grid">
          ${DATA_7KAIH.map((item, i) => `
            <label class="flex items-start gap-3.5 p-4 rounded-2xl bg-white hover:bg-emerald-50/50 cursor-pointer transition shadow-sm border border-amber-100">
              <input type="checkbox" id="check-7k-${i}" value="${item.nama}" class="mt-1 accent-emerald-600 w-5 h-5 shrink-0">
              <div class="text-sm">
                <span class="font-extrabold text-slate-900 block">${item.icon} ${item.nama}</span>
                <span class="text-xs text-slate-500">${item.tagline}</span>
              </div>
            </label>
          `).join('')}
        </div>
      </div>

    </div>
  `;
}

async function saveDaily7KAIHChecklist() {
  const checkedCount = DATA_7KAIH.filter((_, i) => {
    const el = document.getElementById(`check-7k-${i}`);
    return el && el.checked;
  }).length;

  if (checkedCount === 0) {
    alert('Pilih minimal satu kebiasaan yang sudah kamu lakukan hari ini!');
    return;
  }

  const bonusPoin = checkedCount * 10;
  await addPoints(bonusPoin);
  alert(`Luar biasa! ${checkedCount} kebiasaan hebat berhasil dicatat untuk hari ini. Kamu mendapatkan bonus +${bonusPoin} Poin! Tetap konsisten setiap hari ya!`);
}