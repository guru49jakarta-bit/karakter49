// js/page-nilai.js
let activeNilaiTab = 1; // 1: Konsep & Carousel, 2: Minds-On & Kompas, 3: Kuis 10 Soal, 4: Radar & Komitmen
let carouselIdx = 0;
let activeKompasIdx = 0;
let mindsOnChoice = null;
let quizAnswers = {};
let quizSubmitted = false;

// State Mini Podcast Obrolan Santai (Anti-Putus per Kalimat)
let podcastPlaying = false;
let podcastActiveLine = -1;
let podcastSentencesQueue = [];
let podcastKeepAlive = null;
let podcastSessionToken = 0;

// Injeksi CSS 3D Backflip, Animasi Gelombang Audio & Gradasi Abstrak Lineless
(function ensureNilaiStyles() {
  if (document.getElementById('style-flip-3d')) return;
  const style = document.createElement('style');
  style.id = 'style-flip-3d';
  style.textContent = `
    .flip-3d-wrap { perspective: 1600px; }
    .flip-3d-inner {
      display: grid;
      transition: transform 0.75s cubic-bezier(0.34, 1.56, 0.64, 1);
      transform-style: preserve-3d;
    }
    .flip-3d-wrap.is-flipped .flip-3d-inner {
      transform: rotateY(180deg);
    }
    .flip-3d-front, .flip-3d-back {
      grid-area: 1 / 1;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
    }
    .flip-3d-back {
      transform: rotateY(180deg);
    }
    @keyframes eqBounce {
      0%, 100% { transform: scaleY(0.28); }
      50% { transform: scaleY(1); }
    }
    .eq-bar {
      transform-origin: bottom;
      transform: scaleY(0.28);
      transition: transform 0.2s ease;
    }
    .is-playing .eq-bar {
      animation: eqBounce 0.75s ease-in-out infinite;
    }
    .abstract-mesh-amber {
      background: radial-gradient(circle at 12% 18%, rgba(253, 224, 71, 0.45), transparent 52%),
                  radial-gradient(circle at 88% 82%, rgba(125, 211, 252, 0.42), transparent 55%),
                  linear-gradient(135deg, #FFFBEB 0%, #F0F9FF 100%);
    }
    .abstract-mesh-sky {
      background: radial-gradient(circle at 85% 15%, rgba(147, 197, 253, 0.45), transparent 50%),
                  radial-gradient(circle at 15% 85%, rgba(196, 181, 253, 0.35), transparent 52%),
                  linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 100%);
    }
    .abstract-mesh-mint {
      background: radial-gradient(circle at 15% 20%, rgba(110, 231, 183, 0.42), transparent 50%),
                  radial-gradient(circle at 88% 80%, rgba(253, 230, 138, 0.42), transparent 55%),
                  linear-gradient(135deg, #ECFDF5 0%, #FEFCE8 100%);
    }
  `;
  document.head.appendChild(style);
})();

// Preload daftar suara browser agar suara natural siap dipakai
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

function getBestIndonesianVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  // Prioritaskan suara Google Bahasa Indonesia atau Microsoft Gadis/Ardi yang lebih natural
  return (
    voices.find(v => /google.*indonesia/i.test(v.name)) ||
    voices.find(v => /(gadis|ardi|natural|neural)/i.test(v.name) && v.lang.toLowerCase().includes('id')) ||
    voices.find(v => v.lang.toLowerCase().startsWith('id')) ||
    null
  );
}

function stopPodcastAudio() {
  podcastSessionToken++;
  podcastPlaying = false;
  podcastActiveLine = -1;
  if (podcastKeepAlive) {
    clearInterval(podcastKeepAlive);
    podcastKeepAlive = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function splitPodcastSentences(text) {
  return text
    .split(/(?<=[.!?])\s+/)
    .map(s => s.trim())
    .filter(Boolean);
}

function playPodcastSentenceStep(index, token) {
  if (!podcastPlaying || token !== podcastSessionToken) return;

  if (index >= podcastSentencesQueue.length) {
    stopPodcastAudio();
    updatePodcastUI(podcastSentencesQueue);
    return;
  }

  podcastActiveLine = index;
  updatePodcastUI(podcastSentencesQueue);

  const sentence = podcastSentencesQueue[index];

  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(sentence);
    utter.lang = 'id-ID';
    utter.rate = 0.95; // Sedikit lebih tenang dan ekspresif
    utter.pitch = 1.04;

    const bestVoice = getBestIndonesianVoice();
    if (bestVoice) utter.voice = bestVoice;

    utter.onend = () => {
      if (podcastPlaying && token === podcastSessionToken) {
        setTimeout(() => playPodcastSentenceStep(index + 1, token), 220);
      }
    };
    utter.onerror = () => {
      // Fallback pengatur waktu jika perangkat tidak mendukung TTS
      const fallbackMs = Math.max(2800, sentence.split(/\s+/).length * 380);
      setTimeout(() => {
        if (podcastPlaying && token === podcastSessionToken) {
          playPodcastSentenceStep(index + 1, token);
        }
      }, fallbackMs);
    };

    window.speechSynthesis.speak(utter);
  } else {
    const fallbackMs = Math.max(2800, sentence.split(/\s+/).length * 380);
    setTimeout(() => {
      if (podcastPlaying && token === podcastSessionToken) {
        playPodcastSentenceStep(index + 1, token);
      }
    }, fallbackMs);
  }
}

function togglePodcastPlayer(nilaiId) {
  const n = window.NILAI_DASAR.find(x => x.id === nilaiId) || window.NILAI_DASAR[0];
  podcastSentencesQueue = splitPodcastSentences(n.obrolanSantai);

  if (podcastPlaying) {
    stopPodcastAudio();
    updatePodcastUI(podcastSentencesQueue);
    return;
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  podcastSessionToken++;
  const currentToken = podcastSessionToken;
  podcastPlaying = true;

  // Keep-alive mencegah Chrome menjeda/memutus audio di tengah jalan
  podcastKeepAlive = setInterval(() => {
    if ('speechSynthesis' in window && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      window.speechSynthesis.resume();
    }
  }, 8000);

  playPodcastSentenceStep(0, currentToken);
}

function updatePodcastUI(sentences) {
  const wrap = document.getElementById('podcast-card-wrap');
  const btn = document.getElementById('btn-podcast-toggle');
  const statusEl = document.getElementById('podcast-status-text');
  const subBox = document.getElementById('podcast-subtitle-box');
  if (!wrap || !btn || !subBox) return;

  wrap.classList.toggle('is-playing', podcastPlaying);
  btn.innerHTML = podcastPlaying
    ? '<span>⏸️</span><span>Jeda Suara</span>'
    : '<span>▶️</span><span>Dengarkan Obrolan</span>';
  statusEl.textContent = podcastPlaying
    ? '🎙️ Sedang membacakan...'
    : '🎧 Audio Narator • Subtitle Interaktif';

  subBox.innerHTML = sentences.map((line, i) => {
    const isActive = podcastPlaying && i === podcastActiveLine;
    return `
      <p class="px-4 py-2.5 rounded-2xl transition-all duration-300 text-lg sm:text-xl leading-relaxed ${
        isActive
          ? 'bg-amber-300/90 text-slate-950 font-extrabold shadow-sm scale-[1.01]'
          : podcastPlaying
            ? 'text-slate-400 font-medium'
            : 'text-slate-800 font-semibold'
      }">
        ${isActive ? '🔊 ' : ''}${line}
      </p>
    `;
  }).join('');
}

function openNilaiPage(id) {
  stopPodcastAudio();
  window.APP.activeNilaiId = id;
  activeNilaiTab = 1;
  carouselIdx = 0;
  activeKompasIdx = 0;
  mindsOnChoice = null;
  quizAnswers = {};
  quizSubmitted = false;
  navigateTo('nilai');
}

function switchNilaiTab(tab) {
  stopPodcastAudio();
  activeNilaiTab = tab;
  renderNilaiFullPage();
}

function moveCarousel(dir, total) {
  carouselIdx = (carouselIdx + dir + total) % total;
  renderNilaiFullPage();
}

function selectKompasIdx(idx) {
  activeKompasIdx = idx;
  renderNilaiFullPage();
}

function answerMindsOn(idx) {
  mindsOnChoice = idx;
  renderNilaiFullPage();
}

function selectQuizOption(qIdx, optIdx) {
  if (quizSubmitted) return;
  quizAnswers[qIdx] = optIdx;
  renderNilaiFullPage();
}

async function submitNilaiQuiz(nilaiId) {
  const questions = window.BANK_KUIS[nilaiId] || [];
  if (Object.keys(quizAnswers).length < questions.length) {
    return alert(`Jawab semua ${questions.length} soal terlebih dahulu ya! (${Object.keys(quizAnswers).length}/${questions.length} terjawab)`);
  }
  quizSubmitted = true;
  let benar = 0;
  questions.forEach((q, i) => { if (quizAnswers[i] === q.ans) benar++; });
  if (benar * 10 >= 70) await addPoints(30);
  renderNilaiFullPage();
}

function resetNilaiQuiz() {
  quizAnswers = {};
  quizSubmitted = false;
  renderNilaiFullPage();
}

async function renderNilaiFullPage() {
  const n = window.NILAI_DASAR.find(x => x.id === window.APP.activeNilaiId) || window.NILAI_DASAR[0];
  const imgUrl = window.MEDIA_VISUAL.nilaiDasar[n.id];
  const relatedMedia = window.APP.mediaList.filter(m => m.target_tipe === 'nilai_dasar' && m.target_kode === n.id);
  const sentences = splitPodcastSentences(n.obrolanSantai);

  document.getElementById('nilai-switcher-pills').innerHTML = window.NILAI_DASAR.map(item => `
    <button onclick="openNilaiPage('${item.id}')" class="px-4 py-2 rounded-full text-sm font-extrabold transition ${item.id === n.id ? 'bg-amber-400 text-slate-950 shadow-sm' : 'bg-white/80 text-slate-600 hover:bg-amber-50'}">
      ${item.icon} ${item.nama}
    </button>
  `).join('');

  let tabContentHtml = '';

  // ==================== TAB 1: DESAIN LINELESS, GRADASI ABSTRAK & TIPOGRAFI KONTRAS ====================
  if (activeNilaiTab === 1) {
    const dim = n.dimensiKonsep[carouselIdx] || n.dimensiKonsep[0];
    tabContentHtml = `
      <!-- 0. Materi & Video Pengayaan Guru -->
      ${renderMediaEmbedSection(relatedMedia)}

      <!-- 1. Mini Podcast Obrolan Santai (Lineless + Gradasi Abstrak Hangat) -->
      <section id="podcast-card-wrap" class="p-7 sm:p-10 rounded-[2rem] abstract-mesh-amber relative overflow-hidden space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="px-3.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold uppercase tracking-wider">🎙️ Podcast 49</span>
              <span id="podcast-status-text" class="text-xs sm:text-sm font-extrabold text-sky-900">🎧 Audio Narator • Subtitle Interaktif</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">Kenapa ${n.nama} Penting?</h2>
          </div>

          <div class="flex items-center gap-3 self-start sm:self-center">
            <div class="flex items-end gap-1 h-9 px-3.5 py-2 rounded-2xl bg-white/80 backdrop-blur-sm" aria-hidden="true">
              <span class="eq-bar w-1.5 h-5 bg-amber-500 rounded-full" style="animation-delay: 0.0s"></span>
              <span class="eq-bar w-1.5 h-5 bg-sky-500 rounded-full" style="animation-delay: 0.15s"></span>
              <span class="eq-bar w-1.5 h-5 bg-emerald-500 rounded-full" style="animation-delay: 0.3s"></span>
              <span class="eq-bar w-1.5 h-5 bg-amber-500 rounded-full" style="animation-delay: 0.45s"></span>
              <span class="eq-bar w-1.5 h-5 bg-sky-500 rounded-full" style="animation-delay: 0.2s"></span>
            </div>

            <button type="button" id="btn-podcast-toggle" onclick="togglePodcastPlayer('${n.id}')" class="px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-sm sm:text-base font-extrabold shadow-md transition flex items-center gap-2">
              <span>▶️</span><span>Dengarkan Obrolan</span>
            </button>
          </div>
        </div>

        <div id="podcast-subtitle-box" class="p-5 sm:p-6 rounded-3xl bg-white/75 backdrop-blur-sm space-y-2">
          ${sentences.map(line => `
            <p class="px-4 py-2.5 rounded-2xl text-lg sm:text-xl leading-relaxed text-slate-800 font-semibold">
              ${line}
            </p>
          `).join('')}
        </div>
      </section>

      <!-- 2. Kartu Flip 3D Lineless: Literasi Ilmiah & Psikologi -->
      <section onclick="this.classList.toggle('is-flipped')" class="flip-3d-wrap cursor-pointer select-none">
        <div class="flip-3d-inner">
          <!-- Sisi Depan -->
          <div class="flip-3d-front p-7 sm:p-10 rounded-[2rem] abstract-mesh-sky flex flex-col justify-between space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-sky-800">🔬 Literasi Ilmiah & Psikologi</span>
              <span class="px-4 py-1.5 rounded-full bg-white/90 text-sky-900 text-xs sm:text-sm font-extrabold shadow-sm">
                🔄 Ketuk untuk Membalik
              </span>
            </div>
            <h3 class="text-2xl sm:text-3xl font-bold text-slate-950 leading-snug">${n.literasiIlmiah.judul}</h3>
            <p class="text-lg sm:text-xl text-slate-800 font-semibold leading-relaxed">${n.literasiIlmiah.ringkasDepan}</p>
          </div>

          <!-- Sisi Belakang -->
          <div class="flip-3d-back p-7 sm:p-10 rounded-[2rem] bg-gradient-to-br from-sky-100/80 via-white to-indigo-100/70 flex flex-col justify-between space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-sky-800">📖 Penjelasan Lengkap Sains & Psikologi</span>
              <span class="px-4 py-1.5 rounded-full bg-sky-600 text-white text-xs sm:text-sm font-extrabold">↺ Balik Kembali</span>
            </div>
            <div class="text-lg sm:text-xl text-slate-900 leading-relaxed whitespace-pre-line font-medium">
              ${n.literasiIlmiah.isiBelakang}
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Kartu Flip 3D Lineless: Analogi Masa Depan -->
      <section onclick="this.classList.toggle('is-flipped')" class="flip-3d-wrap cursor-pointer select-none">
        <div class="flip-3d-inner">
          <!-- Sisi Depan -->
          <div class="flip-3d-front p-7 sm:p-10 rounded-[2rem] abstract-mesh-mint flex flex-col justify-between space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-800">🌱 Analogi Masa Depan</span>
              <span class="px-4 py-1.5 rounded-full bg-white/90 text-emerald-900 text-xs sm:text-sm font-extrabold shadow-sm">
                🔄 Ketuk untuk Membalik
              </span>
            </div>
            <h3 class="text-2xl sm:text-3xl font-bold text-slate-950 leading-snug">${n.analogiMasaDepan.judul}</h3>
            <p class="text-lg sm:text-xl text-slate-800 font-semibold leading-relaxed">${n.analogiMasaDepan.ringkasDepan}</p>
          </div>

          <!-- Sisi Belakang -->
          <div class="flip-3d-back p-7 sm:p-10 rounded-[2rem] bg-gradient-to-br from-emerald-100/80 via-white to-amber-100/70 flex flex-col justify-between space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-800">✨ Makna Analogi untuk Masa Depanmu</span>
              <span class="px-4 py-1.5 rounded-full bg-emerald-600 text-white text-xs sm:text-sm font-extrabold">↺ Balik Kembali</span>
            </div>
            <div class="text-lg sm:text-xl text-slate-900 leading-relaxed whitespace-pre-line font-medium">
              ${n.analogiMasaDepan.isiBelakang}
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Bedah Konsep Carousel (Lineless + Tipografi Besar Kontras) -->
      <section class="space-y-5 pt-4">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-1">
          <div class="space-y-1">
            <span class="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-sky-700">${n.landasanTeori}</span>
            <h3 class="text-2xl sm:text-3xl font-bold text-slate-950">Bedah Konsep ${n.nama} (${carouselIdx + 1}/${n.dimensiKonsep.length})</h3>
          </div>
          <div class="flex items-center gap-2.5">
            <button onclick="moveCarousel(-1, ${n.dimensiKonsep.length})" class="px-5 py-2.5 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-950 text-sm sm:text-base font-extrabold transition">← Sebelumnya</button>
            <button onclick="moveCarousel(1, ${n.dimensiKonsep.length})" class="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-sm sm:text-base font-extrabold shadow-sm transition">Selanjutnya →</button>
          </div>
        </div>

        <div class="rounded-[2rem] bg-gradient-to-b from-slate-50 to-sky-50/60 overflow-hidden">
          <div class="h-60 sm:h-72 relative bg-sky-100">
            <img src="${dim.ilustrasi}" alt="${dim.judul}" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>
            <span class="absolute top-5 left-6 px-4 py-1.5 rounded-full bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold">Pilar ${carouselIdx + 1} dari ${n.dimensiKonsep.length}</span>
            <h4 class="absolute bottom-5 left-6 right-6 text-2xl sm:text-4xl font-bold text-white leading-tight">${dim.judul}</h4>
          </div>

          <div class="p-7 sm:p-10 space-y-6">
            <p class="text-xl sm:text-2xl font-extrabold text-sky-950 leading-snug">${dim.ringkas}</p>
            <p class="text-lg sm:text-xl text-slate-700 leading-relaxed">${dim.penjelasanMendalam}</p>

            <div class="p-6 rounded-3xl bg-amber-100/75 space-y-2">
              <div class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-amber-900">🌟 Contoh Nyata di SMPN 49 Jakarta:</div>
              <p class="text-lg sm:text-xl text-slate-950 leading-relaxed font-bold">${dim.penerapan}</p>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div class="flex gap-2">
                ${n.dimensiKonsep.map((_, i) => `<span class="h-3 rounded-full transition-all ${i === carouselIdx ? 'w-10 bg-amber-400' : 'w-3 bg-slate-300'}"></span>`).join('')}
              </div>
              <div class="flex items-center gap-2.5">
                <button onclick="moveCarousel(1, ${n.dimensiKonsep.length})" class="px-5 py-2.5 rounded-2xl bg-white hover:bg-sky-100 text-sky-900 text-sm sm:text-base font-extrabold shadow-sm">Konsep Berikutnya →</button>
                <button onclick="switchNilaiTab(2)" class="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-sm sm:text-base font-extrabold shadow-sm">Lanjut Minds-On →</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Dari Akar ke Buah (Lineless) -->
      <section class="space-y-4 pt-4 px-1">
        <div class="space-y-1">
          <span class="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-700">Peta Pertumbuhan Karakter</span>
          <h3 class="text-2xl sm:text-3xl font-bold text-slate-950">🌱 Dari Akar ke Buah</h3>
          <p class="text-base sm:text-lg text-slate-600">Ketika nilai <strong>${n.nama}</strong> mengakar kuat dalam dirimu, karakter utama berikut akan ikut tumbuh:</p>
        </div>
        <div class="space-y-3">
          ${n.cabangKarakter.map(c => {
            const charData = window.KARAKTER_UTAMA.find(x => x.kode === c.kode);
            return `
              <div class="w-full p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-50 to-teal-50/60 flex items-start justify-between gap-4">
                <div class="space-y-1">
                  <div class="text-lg sm:text-xl font-extrabold text-slate-950">${charData ? charData.icon : '✨'} Karakter ${c.nama}</div>
                  <p class="text-base sm:text-lg text-slate-700 leading-relaxed">${c.alasan}</p>
                </div>
                <span class="px-3.5 py-1.5 rounded-full bg-white text-emerald-800 text-xs font-extrabold shrink-0">Buah Karakter</span>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  // ==================== TAB 2: TANTANGAN MINDS-ON & KOMPAS MAKNA (LINELESS) ====================
  else if (activeNilaiTab === 2) {
    const currKompas = n.kompasList[activeKompasIdx] || n.kompasList[0];
    tabContentHtml = `
      <section class="p-7 sm:p-10 rounded-[2rem] abstract-mesh-sky space-y-5">
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="px-3.5 py-1 rounded-full bg-indigo-600 text-white text-xs font-extrabold uppercase">🧩 Tantangan Minds-On</span>
          <span class="text-base sm:text-lg font-extrabold text-indigo-950">${n.mindsOn.judul}</span>
        </div>
        <p class="text-lg sm:text-xl text-slate-900 font-bold leading-relaxed">${n.mindsOn.skenario}</p>
        <div class="space-y-3">
          ${n.mindsOn.opsi.map((op, idx) => {
            const chosen = mindsOnChoice === idx;
            let cls = 'bg-white/90 hover:bg-white text-slate-900 shadow-sm';
            if (chosen) cls = op.benar ? 'bg-emerald-500 text-white shadow-md' : 'bg-rose-500 text-white shadow-md';
            return `
              <button type="button" onclick="answerMindsOn(${idx})" class="w-full text-left p-5 rounded-2xl font-bold text-base sm:text-lg transition ${cls}">
                ${String.fromCharCode(65 + idx)}. ${op.teks}
              </button>
            `;
          }).join('')}
        </div>
        ${mindsOnChoice !== null ? `
          <div class="p-6 rounded-3xl ${n.mindsOn.opsi[mindsOnChoice].benar ? 'bg-emerald-100 text-emerald-950' : 'bg-amber-100 text-amber-950'} text-base sm:text-lg font-bold leading-relaxed">
            💡 ${n.mindsOn.opsi[mindsOnChoice].ulasan}
          </div>
        ` : ''}
      </section>

      <section class="space-y-4 pt-3">
        <h3 class="text-2xl sm:text-3xl font-bold text-slate-950">🧭 Kompas Makna: Cek Situasi Sehari-hari</h3>
        <div class="flex flex-wrap gap-2.5">
          ${n.kompasList.map((item, idx) => `
            <button type="button" onclick="selectKompasIdx(${idx})" class="px-5 py-3 rounded-2xl text-sm sm:text-base font-extrabold transition ${idx === activeKompasIdx ? 'bg-amber-400 text-slate-950 shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-amber-100'}">
              Situasi ${idx + 1}: ${item.konteks}
            </button>
          `).join('')}
        </div>
        <div class="space-y-4">
          <div class="p-6 sm:p-7 rounded-3xl bg-rose-50/90 space-y-2">
            <div class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-rose-700">❌ Bukan Sekadar...</div>
            <p class="text-lg sm:text-xl text-slate-800 leading-relaxed">${currKompas.bukanSekadar}</p>
          </div>
          <div class="p-6 sm:p-7 rounded-3xl bg-emerald-50 space-y-2">
            <div class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-700">✅ Yang Sebenarnya...</div>
            <p class="text-lg sm:text-xl text-slate-950 leading-relaxed font-extrabold">${currKompas.melainkan}</p>
          </div>
        </div>
      </section>
    `;
  }

  // ==================== TAB 3: KUIS PEMAHAMAN (10 SOAL - LINELESS) ====================
  else if (activeNilaiTab === 3) {
    const questions = window.BANK_KUIS[n.id] || [];
    let skorAkhir = 0;
    if (quizSubmitted) {
      questions.forEach((q, i) => { if (quizAnswers[i] === q.ans) skorAkhir += 10; });
    }

    tabContentHtml = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-[2rem] abstract-mesh-sky">
        <div>
          <h3 class="text-2xl sm:text-3xl font-bold text-slate-950">🎯 Kuis Pemahaman: ${n.nama}</h3>
          <p class="text-base sm:text-lg text-slate-700 mt-1">Jawab 10 soal dan raih skor minimal 70 untuk bonus +30 Poin!</p>
        </div>
        ${quizSubmitted ? `<div class="px-6 py-3 rounded-2xl bg-amber-400 text-slate-950 font-display font-bold text-2xl shadow-sm">Skor: ${skorAkhir}/100</div>` : ''}
      </div>

      <div class="space-y-6">
        ${questions.map((q, qIdx) => `
          <div class="p-6 sm:p-8 rounded-3xl bg-slate-50/90 space-y-4">
            <div class="text-lg sm:text-xl font-extrabold text-slate-950 leading-snug">${qIdx + 1}. ${q.q}</div>
            <div class="space-y-2.5">
              ${q.opts.map((opt, optIdx) => {
                const isSelected = quizAnswers[qIdx] === optIdx;
                let btnStyle = isSelected ? 'bg-sky-600 text-white shadow-sm' : 'bg-white text-slate-800 hover:bg-sky-50';
                if (quizSubmitted) {
                  if (optIdx === q.ans) btnStyle = 'bg-emerald-500 text-white shadow-sm';
                  else if (isSelected && optIdx !== q.ans) btnStyle = 'bg-rose-500 text-white shadow-sm';
                }
                return `
                  <button type="button" onclick="selectQuizOption(${qIdx}, ${optIdx})" class="w-full text-left px-5 py-3.5 rounded-2xl text-base sm:text-lg font-semibold transition ${btnStyle}">
                    ${String.fromCharCode(65 + optIdx)}. ${opt}
                  </button>
                `;
              }).join('')}
            </div>
            ${quizSubmitted ? `<div class="p-4 rounded-2xl bg-amber-100/80 text-base sm:text-lg text-slate-900">💡 <strong>Pembahasan:</strong> ${q.exp}</div>` : ''}
          </div>
        `).join('')}
      </div>

      <div class="flex justify-end gap-3 pt-2">
        ${quizSubmitted
          ? `<button onclick="resetNilaiQuiz()" class="px-7 py-4 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-base sm:text-lg font-extrabold shadow">↺ Ulangi Kuis</button>`
          : `<button onclick="submitNilaiQuiz('${n.id}')" class="px-7 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white text-base sm:text-lg font-extrabold shadow-lg">Periksa Jawaban & Klaim Poin →</button>`
        }
      </div>
    `;
  }

  // ==================== TAB 4: RADAR PERTUMBUHAN & KOMITMEN 7 HARI (LINELESS) ====================
  else if (activeNilaiTab === 4) {
    const { data: myKomRow } = await window.sb.from('komitmen_nilai').select('*').eq('user_id', window.APP.user.id).eq('nilai_id', n.id).maybeSingle();
    const { data: wallList } = await window.sb
      .from('komitmen_nilai')
      .select('komitmen_teks, tantangan_pilihan, hari_selesai, profiles:user_id (nama_lengkap, kelas)')
      .eq('nilai_id', n.id)
      .order('updated_at', { ascending: false })
      .limit(6);

    const savedKomitmen = myKomRow?.komitmen_teks || '';
    const selectedTantangan = myKomRow?.tantangan_pilihan || n.tantanganMikro[0];
    const hariSelesai = myKomRow?.hari_selesai || 0;
    const selfPositions = JSON.parse(localStorage.getItem(`radar_nilai_${n.id}`) || '{}');
    const treeStage = hariSelesai === 0 ? '🌱 Bibit Niat' : hariSelesai < 4 ? '🌿 Tunas Kebiasaan' : hariSelesai < 7 ? '🪴 Pohon Muda' : '🌳 Akar Kuat (7/7 Hari!)';

    tabContentHtml = `
      <section class="space-y-4">
        <h3 class="text-2xl sm:text-3xl font-bold text-slate-950">📊 Radar Pertumbuhan: Cek Posisi Dirimu</h3>
        <div class="space-y-3">
          ${n.cekPosisi.map((indikator, idx) => {
            const val = selfPositions[idx] || '';
            return `
              <div class="p-5 sm:p-6 rounded-3xl bg-slate-50 space-y-3">
                <div class="text-lg font-bold text-slate-900">${indikator}</div>
                <div class="flex flex-wrap gap-2.5">
                  <button type="button" onclick="setRadarPos('${n.id}', ${idx}, 'mulai')" class="px-4 py-2.5 rounded-2xl text-sm font-extrabold transition ${val === 'mulai' ? 'bg-amber-400 text-slate-950 shadow-sm' : 'bg-white text-slate-600'}">🌱 Mulai Belajar</button>
                  <button type="button" onclick="setRadarPos('${n.id}', ${idx}, 'tumbuh')" class="px-4 py-2.5 rounded-2xl text-sm font-extrabold transition ${val === 'tumbuh' ? 'bg-sky-500 text-white shadow-sm' : 'bg-white text-slate-600'}">🌿 Sedang Bertumbuh</button>
                  <button type="button" onclick="setRadarPos('${n.id}', ${idx}, 'terbiasa')" class="px-4 py-2.5 rounded-2xl text-sm font-extrabold transition ${val === 'terbiasa' ? 'bg-emerald-500 text-white shadow-sm' : 'bg-white text-slate-600'}">🌳 Sudah Terbiasa</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section class="p-7 sm:p-10 rounded-[2rem] abstract-mesh-amber space-y-6">
        <div class="space-y-2.5">
          <h3 class="text-2xl sm:text-3xl font-bold text-slate-950">✍️ Refleksi Kebermaknaan & Tantangan 7 Hari</h3>
          <p class="text-lg text-slate-800 font-semibold leading-relaxed">${n.refleksiKebermaknaan.pertanyaanPemantik}</p>
          <textarea id="input-komitmen-nilai" rows="3" placeholder="${n.refleksiKebermaknaan.contohKomitmen}" class="w-full p-5 rounded-3xl bg-white/95 text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-sky-400 shadow-sm">${savedKomitmen}</textarea>
        </div>

        <div class="p-6 rounded-3xl bg-white/85 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div class="text-lg font-extrabold text-slate-950">🗓️ Tantangan Mikro 7 Hari</div>
            <span class="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs sm:text-sm font-extrabold">${treeStage}</span>
          </div>
          <select id="select-tantangan-mikro" class="w-full px-4 py-3.5 rounded-2xl text-base font-bold bg-slate-50 focus:outline-none">
            ${n.tantanganMikro.map(t => `<option value="${t}" ${t === selectedTantangan ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
          <div class="grid grid-cols-7 gap-2">
            ${[1,2,3,4,5,6,7].map(day => {
              const done = day <= hariSelesai;
              return `
                <button type="button" onclick="toggleMicroDay('${n.id}', ${day})" class="py-3.5 rounded-2xl font-extrabold text-base transition ${done ? 'bg-emerald-500 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-amber-100'}">
                  H${day}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="flex justify-end">
          <button onclick="saveNilaiKomitmen('${n.id}')" class="px-7 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-base sm:text-lg font-extrabold shadow-lg">
            Simpan Komitmen & Progres (+20 Poin)
          </button>
        </div>
      </section>

      <section class="space-y-4">
        <h3 class="text-xl sm:text-2xl font-bold text-slate-950">💬 Dinding Komitmen Pelajar SMPN 49 (${n.nama})</h3>
        ${(!wallList || wallList.length === 0) ? '<p class="text-base sm:text-lg text-slate-500">Jadilah yang pertama menuliskan komitmenmu pada nilai ini!</p>' : `
          <div class="space-y-3">
            ${wallList.map(w => `
              <div class="p-5 sm:p-6 rounded-3xl bg-sky-50/80 space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="text-base font-extrabold text-slate-950">${w.profiles?.nama_lengkap || 'Pelajar 49'} (${w.profiles?.kelas || '-'})</span>
                  <span class="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">${w.hari_selesai || 0}/7 Hari</span>
                </div>
                <p class="text-base sm:text-lg text-slate-700 italic">"${w.komitmen_teks}"</p>
              </div>
            `).join('')}
          </div>
        `}
      </section>
    `;
  }

  document.getElementById('nilai-page-content').innerHTML = `
    <div class="space-y-8 bg-white">
      <div class="h-52 sm:h-64 rounded-[2rem] overflow-hidden relative">
        <img src="${imgUrl}" alt="${n.nama}" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-sky-950/90 via-sky-950/35 to-transparent"></div>
        <div class="absolute bottom-6 left-7 right-7 text-white space-y-1.5">
          <span class="px-4 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold uppercase tracking-wider">${n.sub} • Nilai Dasar ${n.num}</span>
          <h1 class="text-3xl sm:text-5xl font-bold flex items-center gap-3"><span>${n.icon}</span><span>${n.nama}</span></h1>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-3xl bg-gradient-to-r from-amber-50 via-yellow-50/70 to-sky-50 text-center">
        <button onclick="switchNilaiTab(1)" class="py-3 px-2 rounded-2xl text-xs sm:text-sm font-extrabold transition ${activeNilaiTab === 1 ? 'bg-amber-400 text-slate-950 shadow-sm' : 'bg-white/80 text-slate-600 hover:bg-white'}">1. Konsep & Carousel</button>
        <button onclick="switchNilaiTab(2)" class="py-3 px-2 rounded-2xl text-xs sm:text-sm font-extrabold transition ${activeNilaiTab === 2 ? 'bg-amber-400 text-slate-950 shadow-sm' : 'bg-white/80 text-slate-600 hover:bg-white'}">2. Minds-On & Kompas</button>
        <button onclick="switchNilaiTab(3)" class="py-3 px-2 rounded-2xl text-xs sm:text-sm font-extrabold transition ${activeNilaiTab === 3 ? 'bg-amber-400 text-slate-950 shadow-sm' : 'bg-white/80 text-slate-600 hover:bg-white'}">3. Kuis (10 Soal)</button>
        <button onclick="switchNilaiTab(4)" class="py-3 px-2 rounded-2xl text-xs sm:text-sm font-extrabold transition ${activeNilaiTab === 4 ? 'bg-amber-400 text-slate-950 shadow-sm' : 'bg-white/80 text-slate-600 hover:bg-white'}">4. Radar & Komitmen</button>
      </div>

      <div class="space-y-8">
        ${tabContentHtml}
      </div>
    </div>
  `;
}

function setRadarPos(nilaiId, idx, level) {
  const curr = JSON.parse(localStorage.getItem(`radar_nilai_${nilaiId}`) || '{}');
  curr[idx] = level;
  localStorage.setItem(`radar_nilai_${nilaiId}`, JSON.stringify(curr));
  renderNilaiFullPage();
}

async function toggleMicroDay(nilaiId, dayNum) {
  const komitmen = document.getElementById('input-komitmen-nilai').value.trim() || window.NILAI_DASAR.find(x => x.id === nilaiId).refleksiKebermaknaan.contohKomitmen;
  const tantangan = document.getElementById('select-tantangan-mikro').value;
  await window.sb.from('komitmen_nilai').upsert({
    user_id: window.APP.user.id, nilai_id: nilaiId, komitmen_teks: komitmen, tantangan_pilihan: tantangan, hari_selesai: dayNum, updated_at: new Date().toISOString()
  }, { onConflict: 'user_id,nilai_id' });
  renderNilaiFullPage();
}

async function saveNilaiKomitmen(id) {
  const val = document.getElementById('input-komitmen-nilai').value.trim();
  const tantangan = document.getElementById('select-tantangan-mikro').value;
  if (val.length < 10) return alert('Tuliskan refleksi atau komitmen pribadimu minimal 1 kalimat.');

  const { data: existing } = await window.sb.from('komitmen_nilai').select('id, hari_selesai').eq('user_id', window.APP.user.id).eq('nilai_id', id).maybeSingle();
  const { error } = await window.sb.from('komitmen_nilai').upsert({
    user_id: window.APP.user.id, nilai_id: id, komitmen_teks: val, tantangan_pilihan: tantangan, hari_selesai: existing?.hari_selesai || 0, updated_at: new Date().toISOString()
  }, { onConflict: 'user_id,nilai_id' });

  if (error) return alert('Gagal menyimpan komitmen: ' + error.message);
  if (!existing) await addPoints(20);
  await renderNilaiFullPage();
  alert('Komitmen dan progres Tantangan Mikro berhasil disimpan!');
}