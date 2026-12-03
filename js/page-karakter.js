// js/page-karakter.js
let simEpisodeIdx = 0;
let simAnswers = [];
let charQuizAnswers = {};
let charQuizSubmitted = false;
let cameraStream = null;
let capturedImageBlob = null;
let indikatorCarouselIdx = 0;

// State Mini Podcast Karakter (Suara Bahasa Indonesia Asli + Fallback TTS Indonesia Online)
let charPodcastPlaying = false;
let charPodcastActiveLine = -1;
let charPodcastSentences = [];
let charPodcastKeepAlive = null;
let charPodcastToken = 0;
let charPodcastAudioEl = null;

(function ensureCharStyles() {
  if (document.getElementById('style-char-enhanced')) return;
  const style = document.createElement('style');
  style.id = 'style-char-enhanced';
  style.textContent = `
    .char-flip-wrap { perspective: 1600px; }
    .char-flip-inner {
      display: grid;
      transition: transform 0.75s cubic-bezier(0.34, 1.56, 0.64, 1);
      transform-style: preserve-3d;
    }
    .char-flip-wrap.is-flipped .char-flip-inner {
      transform: rotateY(180deg);
    }
    .char-flip-front, .char-flip-back {
      grid-area: 1 / 1;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
    }
    .char-flip-back {
      transform: rotateY(180deg);
    }
    @keyframes eqBounceChar {
      0%, 100% { transform: scaleY(0.28); }
      50% { transform: scaleY(1); }
    }
    .eq-bar-char {
      transform-origin: bottom;
      transform: scaleY(0.28);
      transition: transform 0.2s ease;
    }
    .is-playing .eq-bar-char {
      animation: eqBounceChar 0.72s ease-in-out infinite;
    }
    .char-mesh-warm {
      background: radial-gradient(circle at 12% 18%, rgba(253, 224, 71, 0.45), transparent 52%),
                  radial-gradient(circle at 88% 82%, rgba(125, 211, 252, 0.42), transparent 55%),
                  linear-gradient(135deg, #FFFBEB 0%, #F0F9FF 100%);
    }
    .char-mesh-sky {
      background: radial-gradient(circle at 85% 15%, rgba(147, 197, 253, 0.45), transparent 50%),
                  radial-gradient(circle at 15% 85%, rgba(196, 181, 253, 0.35), transparent 52%),
                  linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 100%);
    }
    .char-mesh-mint {
      background: radial-gradient(circle at 15% 20%, rgba(110, 231, 183, 0.42), transparent 50%),
                  radial-gradient(circle at 88% 80%, rgba(253, 230, 138, 0.42), transparent 55%),
                  linear-gradient(135deg, #ECFDF5 0%, #FEFCE8 100%);
    }
  `;
  document.head.appendChild(style);
})();

if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// Cari suara Bahasa Indonesia asli (bukan bule) dengan prioritas Neural / Google Bahasa Indonesia
function getBestIndonesianPodcastVoice(charNumStr) {
  const numVal = parseInt(charNumStr, 10) || 1;
  const isFemaleTurn = (numVal % 2 === 1);

  if (!('speechSynthesis' in window)) {
    return { voice: null, pitch: 1.0, rate: 0.96 };
  }

  const voices = window.speechSynthesis.getVoices();
  // Filter ketat hanya suara dengan kode bahasa Indonesia (id-ID atau id_ID atau nama mengandung Indonesia/Gadis/Ardi)
  const idVoices = voices.filter(v => {
    const lang = (v.lang || '').toLowerCase().replace('_', '-');
    const name = (v.name || '').toLowerCase();
    return lang === 'id-id' || lang.startsWith('id-') || name.includes('indonesia') || name.includes('gadis') || name.includes('ardi');
  });

  if (idVoices.length > 0) {
    // Prioritas suara natural/online (Google Bahasa Indonesia atau Microsoft Gadis/Ardi Online)
    const femaleId = idVoices.find(v => /(gadis|google bahasa indonesia|female|woman)/i.test(v.name));
    const maleId = idVoices.find(v => /(ardi|male|man)/i.test(v.name));

    if (isFemaleTurn && femaleId) {
      return { voice: femaleId, pitch: 1.0, rate: 0.96 };
    }
    if (!isFemaleTurn && maleId) {
      return { voice: maleId, pitch: 0.98, rate: 0.96 };
    }
    // Jika hanya ada 1 suara Indonesia (misal Google Bahasa Indonesia), gunakan suara asli itu dengan intonasi netral
    return {
      voice: idVoices[0],
      pitch: isFemaleTurn ? 1.02 : 0.93,
      rate: 0.96
    };
  }

  // Jika browser tidak punya suara Indonesia sama sekali, return voice: null agar otomatis pakai Audio TTS Indonesia Asli
  return { voice: null, pitch: 1.0, rate: 0.96 };
}

function stopCharPodcastAudio() {
  charPodcastToken++;
  charPodcastPlaying = false;
  charPodcastActiveLine = -1;
  if (charPodcastKeepAlive) {
    clearInterval(charPodcastKeepAlive);
    charPodcastKeepAlive = null;
  }
  if (charPodcastAudioEl) {
    charPodcastAudioEl.pause();
    charPodcastAudioEl.src = '';
    charPodcastAudioEl = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function splitCharPodcastSentences(text) {
  return text
    .split(/(?<=[.!?])\s+/)
    .map(s => s.trim())
    .filter(Boolean);
}

// Fallback Audio Narator Bahasa Indonesia Asli (Suara Perempuan Indonesia Netral seperti Podcast)
function playIndonesianCloudTTS(sentence, index, token, voiceConfig) {
  const encoded = encodeURIComponent(sentence);
  const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=id&client=tw-ob&q=${encoded}`;
  const audio = new Audio(ttsUrl);
  charPodcastAudioEl = audio;
  audio.playbackRate = 1.02;

  audio.onended = () => {
    if (charPodcastPlaying && token === charPodcastToken) {
      setTimeout(() => playCharPodcastStep(index + 1, token, voiceConfig), 200);
    }
  };
  audio.onerror = () => {
    const fallbackMs = Math.max(2600, sentence.split(/\s+/).length * 360);
    setTimeout(() => {
      if (charPodcastPlaying && token === charPodcastToken) {
        playCharPodcastStep(index + 1, token, voiceConfig);
      }
    }, fallbackMs);
  };
  audio.play().catch(() => {
    const fallbackMs = Math.max(2600, sentence.split(/\s+/).length * 360);
    setTimeout(() => {
      if (charPodcastPlaying && token === charPodcastToken) {
        playCharPodcastStep(index + 1, token, voiceConfig);
      }
    }, fallbackMs);
  });
}

function playCharPodcastStep(index, token, voiceConfig) {
  if (!charPodcastPlaying || token !== charPodcastToken) return;

  if (index >= charPodcastSentences.length) {
    stopCharPodcastAudio();
    updateCharPodcastUI();
    return;
  }

  charPodcastActiveLine = index;
  updateCharPodcastUI();

  const sentence = charPodcastSentences[index];

  // Hanya gunakan speechSynthesis JIKA benar-benar tersedia suara Bahasa Indonesia asli
  if ('speechSynthesis' in window && voiceConfig.voice) {
    const utter = new SpeechSynthesisUtterance(sentence);
    utter.voice = voiceConfig.voice;
    utter.lang = voiceConfig.voice.lang || 'id-ID';
    utter.rate = voiceConfig.rate;
    utter.pitch = voiceConfig.pitch;

    utter.onend = () => {
      if (charPodcastPlaying && token === charPodcastToken) {
        setTimeout(() => playCharPodcastStep(index + 1, token, voiceConfig), 200);
      }
    };
    utter.onerror = () => {
      if (charPodcastPlaying && token === charPodcastToken) {
        playIndonesianCloudTTS(sentence, index, token, voiceConfig);
      }
    };

    window.speechSynthesis.speak(utter);
  } else {
    // Otomatis gunakan suara narator Bahasa Indonesia asli agar tidak pernah terbaca logat bule
    playIndonesianCloudTTS(sentence, index, token, voiceConfig);
  }
}

function toggleCharPodcast(kode) {
  const k = window.KARAKTER_UTAMA.find(x => x.kode === kode) || window.KARAKTER_UTAMA[0];
  charPodcastSentences = splitCharPodcastSentences(k.mentorIntro.mengapaPenting);

  if (charPodcastPlaying) {
    stopCharPodcastAudio();
    updateCharPodcastUI();
    return;
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  const voiceConfig = getBestIndonesianPodcastVoice(k.num);
  charPodcastToken++;
  const currentToken = charPodcastToken;
  charPodcastPlaying = true;

  charPodcastKeepAlive = setInterval(() => {
    if ('speechSynthesis' in window && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      window.speechSynthesis.resume();
    }
  }, 8000);

  playCharPodcastStep(0, currentToken, voiceConfig);
}

function updateCharPodcastUI() {
  const wrap = document.getElementById('char-podcast-wrap');
  const btn = document.getElementById('btn-char-podcast');
  const statusEl = document.getElementById('char-podcast-status');
  const subBox = document.getElementById('char-podcast-subtitles');
  if (!wrap || !btn || !subBox) return;

  wrap.classList.toggle('is-playing', charPodcastPlaying);
  btn.innerHTML = charPodcastPlaying
    ? '<span>⏸️</span><span>Jeda Suara</span>'
    : '<span>▶️</span><span>Dengarkan Podcast</span>';
  statusEl.textContent = charPodcastPlaying
    ? '🎙️ Sedang Diputar • Audio Narator Indonesia'
    : '🎧 Audio Narator Indonesia • Subtitle Aktif';

  subBox.innerHTML = charPodcastSentences.map((line, i) => {
    const isActive = charPodcastPlaying && i === charPodcastActiveLine;
    return `
      <p class="px-4 py-2.5 rounded-2xl transition-all duration-300 text-lg sm:text-xl leading-relaxed ${
        isActive
          ? 'bg-amber-300/90 text-slate-950 font-extrabold shadow-sm scale-[1.01]'
          : charPodcastPlaying
            ? 'text-slate-400 font-medium'
            : 'text-slate-800 font-semibold'
      }">
        ${isActive ? '🔊 ' : ''}${line}
      </p>
    `;
  }).join('');
}

function moveIndikatorCarousel(dir, total) {
  indikatorCarouselIdx = (indikatorCarouselIdx + dir + total) % total;
  renderKarakterFullPage();
}

function openKarakterPage(kode, tab = 1) {
  stopCharPodcastAudio();
  window.APP.activeKarakterKode = kode;
  window.APP.activeKarakterTab = tab;
  simEpisodeIdx = 0;
  simAnswers = [];
  charQuizAnswers = {};
  charQuizSubmitted = false;
  indikatorCarouselIdx = 0;
  navigateTo('karakter');
}

function switchKarakterTab(tab) {
  stopCamera();
  stopCharPodcastAudio();
  window.APP.activeKarakterTab = tab;
  renderKarakterFullPage();
}

function renderKarakterFullPage() {
  const k = window.KARAKTER_UTAMA.find(x => x.kode === window.APP.activeKarakterKode) || window.KARAKTER_UTAMA[0];
  const stats = getKarakterStats(k.kode);
  const prog = window.APP.progressMap[k.kode] || {};
  const imgUrl = window.MEDIA_VISUAL.karakter[k.kode];
  const relatedMedia = window.APP.mediaList.filter(m => m.target_tipe === 'karakter' && m.target_kode === k.kode);
  const podcastLines = splitCharPodcastSentences(k.mentorIntro.mengapaPenting);
  
  document.getElementById('karakter-page-progress').textContent = `Progres: ${stats.pct}% ${stats.hasBadge ? '🏅' : ''}`;

  document.getElementById('karakter-page-banner').innerHTML = `
    <div class="h-52 sm:h-64 relative">
      <img src="${imgUrl}" alt="${k.nama}" class="w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-sky-950/90 via-sky-950/35 to-transparent"></div>
      <div class="absolute bottom-6 left-7 right-7 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span class="px-4 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold uppercase tracking-wider">Karakter ${k.num} • Akar: ${k.akarNilai}</span>
          <h1 class="text-3xl sm:text-5xl font-bold mt-2 flex items-center gap-3"><span>${k.icon}</span><span>${k.nama}</span></h1>
        </div>
        <p class="text-sm sm:text-base italic text-slate-100 max-w-md">${k.quote}</p>
      </div>
    </div>
  `;

  for (let i = 1; i <= 5; i++) {
    const btn = document.getElementById(`ktab-${i}`);
    if (!btn) continue;
    const isBaseActive = i === window.APP.activeKarakterTab;
    const baseClass = i === 4
      ? 'col-span-2 sm:col-span-1 py-3 px-2 rounded-2xl text-xs sm:text-sm font-extrabold transition'
      : 'py-3 px-2 rounded-2xl text-xs sm:text-sm font-extrabold transition';
    btn.className = isBaseActive
      ? `${baseClass} bg-amber-400 text-slate-950 shadow-sm`
      : `${baseClass} bg-white/80 text-slate-600 hover:bg-white`;
  }

  const body = document.getElementById('karakter-page-body');

  // ==================== TAB 1: MEDIA GURU + PODCAST + BRAINSTORMING + CAROUSEL & BACKFLIP INDIKATOR ====================
  if (window.APP.activeKarakterTab === 1) {
    const indList = k.indikatorDetail || [];
    const currInd = indList[indikatorCarouselIdx] || indList[0];

    body.innerHTML = `
      <!-- 0. Materi Pengayaan Guru di Paling Atas -->
      ${renderMediaEmbedSection(relatedMedia)}

      <!-- 1. Mini Podcast Obrolan Santai (Penutur Bergantian Perempuan/Laki-Laki) -->
      <section id="char-podcast-wrap" class="p-7 sm:p-10 rounded-[2rem] char-mesh-warm space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="px-3.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold uppercase tracking-wider">🎙️ Podcast Karakter ${k.num}</span>
              <span id="char-podcast-status" class="text-xs sm:text-sm font-extrabold text-sky-900">🎧 Audio Narator Indonesia • Subtitle Aktif</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">Obrolan Santai: Mengapa ${k.nama} Penting?</h2>
          </div>

          <div class="flex items-center gap-3 self-start sm:self-center">
            <div class="flex items-end gap-1 h-9 px-3.5 py-2 rounded-2xl bg-white/80" aria-hidden="true">
              <span class="eq-bar-char w-1.5 h-5 bg-amber-500 rounded-full" style="animation-delay: 0.0s"></span>
              <span class="eq-bar-char w-1.5 h-5 bg-sky-500 rounded-full" style="animation-delay: 0.15s"></span>
              <span class="eq-bar-char w-1.5 h-5 bg-emerald-500 rounded-full" style="animation-delay: 0.3s"></span>
              <span class="eq-bar-char w-1.5 h-5 bg-amber-500 rounded-full" style="animation-delay: 0.45s"></span>
              <span class="eq-bar-char w-1.5 h-5 bg-sky-500 rounded-full" style="animation-delay: 0.2s"></span>
            </div>

            <button type="button" id="btn-char-podcast" onclick="toggleCharPodcast('${k.kode}')" class="px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-sm sm:text-base font-extrabold shadow-md transition flex items-center gap-2">
              <span>▶️</span><span>Dengarkan Podcast</span>
            </button>
          </div>
        </div>

        <div id="char-podcast-subtitles" class="p-5 sm:p-6 rounded-3xl bg-white/80 space-y-2">
          ${podcastLines.map(line => `
            <p class="px-4 py-2.5 rounded-2xl text-lg sm:text-xl leading-relaxed text-slate-800 font-semibold">
              ${line}
            </p>
          `).join('')}
        </div>
      </section>

      <!-- 2. Ajak Pikir / Brainstorming Diri (5–7 Pertanyaan Kontekstual Remaja SMP) -->
      <section class="p-7 sm:p-10 rounded-[2rem] char-mesh-sky space-y-5">
        <div class="space-y-1">
          <span class="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-indigo-800">💡 Ajak Pikir (Brainstorming Diri • ${k.mentorIntro.brainstorming.length} Pemantik)</span>
          <h3 class="text-2xl sm:text-3xl font-bold text-slate-950">Coba Renungkan Pengalamanmu Sehari-hari</h3>
        </div>
        <div class="space-y-3">
          ${k.mentorIntro.brainstorming.map((q, idx) => `
            <div class="p-4 sm:p-5 rounded-2xl bg-white/85 flex items-start gap-3.5">
              <span class="w-8 h-8 rounded-xl bg-indigo-600 text-white font-display font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">0${idx + 1}</span>
              <p class="text-base sm:text-lg font-bold text-slate-800 leading-relaxed">${q}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 3. Carousel + Backflip 3D Ciri & Kebiasaan Karakter (Bahasa Akrab Remaja SMP) -->
      <section class="space-y-5 pt-2">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-1">
          <div class="space-y-1">
            <span class="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-sky-700">✨ Kenali Ciri & Kebiasaannya</span>
            <h3 class="text-2xl sm:text-3xl font-bold text-slate-950">${indList.length} Ciri Pelajar ${k.nama} (${indikatorCarouselIdx + 1}/${indList.length})</h3>
          </div>
          <div class="flex items-center gap-2.5">
            <button type="button" onclick="moveIndikatorCarousel(-1, ${indList.length})" class="px-5 py-2.5 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-950 text-sm sm:text-base font-extrabold transition">← Sebelumnya</button>
            <button type="button" onclick="moveIndikatorCarousel(1, ${indList.length})" class="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-sm sm:text-base font-extrabold shadow-sm transition">Selanjutnya →</button>
          </div>
        </div>

        ${k.kerangkaIlmiah ? `
          <div class="p-6 sm:p-7 rounded-[2rem] bg-gradient-to-r from-sky-50 to-indigo-50/70 space-y-2">
            <div class="text-sm sm:text-base font-extrabold text-sky-950">🧠 Fakta Menarik & Kata Para Ahli tentang ${k.nama}</div>
            <p class="text-base sm:text-lg text-slate-700 leading-relaxed">${k.kerangkaIlmiah.ringkasanRiset}</p>
          </div>
        ` : ''}

        <!-- Kartu Carousel Fokus + Efek Backflip 3D -->
        <div onclick="this.classList.toggle('is-flipped')" class="char-flip-wrap cursor-pointer select-none">
          <div class="char-flip-inner">
            <!-- SISI DEPAN: PENJELASAN MENDALAM & PEMAKNAAN DIRI -->
            <div class="char-flip-front p-7 sm:p-10 rounded-[2rem] bg-gradient-to-br from-slate-50 via-white to-sky-100/70 space-y-5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-3">
                  <span class="px-3.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold uppercase">Ciri ke-${indikatorCarouselIdx + 1} dari ${indList.length}</span>
                  <span class="text-xs font-mono font-extrabold px-3 py-1 rounded-full bg-sky-100 text-sky-900">${currInd.kode}</span>
                </div>
                <span class="px-4 py-1.5 rounded-full bg-sky-600 text-white text-xs sm:text-sm font-extrabold shadow-sm">
                  🔄 Ketuk Kartu: Lihat Contoh Nyata di Sekolah
                </span>
              </div>

              <h4 class="text-2xl sm:text-3xl font-bold text-slate-950 leading-tight">${currInd.dimensi}</h4>
              <p class="text-lg sm:text-xl font-extrabold text-sky-950 leading-snug">${currInd.teks}</p>
              <p class="text-lg text-slate-700 leading-relaxed">${currInd.elaborasiIlmiah}</p>

              <div class="flex flex-wrap items-center justify-between gap-3 pt-3">
                <div class="flex gap-2">
                  ${indList.map((_, i) => `<span class="h-3 rounded-full transition-all ${i === indikatorCarouselIdx ? 'w-10 bg-amber-400' : 'w-3 bg-slate-300'}"></span>`).join('')}
                </div>
                <button type="button" onclick="event.stopPropagation(); moveIndikatorCarousel(1, ${indList.length})" class="px-5 py-2.5 rounded-2xl bg-white hover:bg-sky-50 text-sky-900 text-sm sm:text-base font-extrabold shadow-sm">
                  Ciri Berikutnya →
                </button>
              </div>
            </div>

            <!-- SISI BELAKANG (BACKFLIP 3D): PENGEJAWANTAHAN NYATA DI SMPN 49 & MANFAATNYA -->
            <div class="char-flip-back p-7 sm:p-10 rounded-[2rem] char-mesh-mint space-y-5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-900">🌟 Wujud Nyata Sikap "${currInd.dimensi}"</span>
                <span class="px-4 py-1.5 rounded-full bg-emerald-600 text-white text-xs sm:text-sm font-extrabold">↺ Kembali ke Penjelasan</span>
              </div>

              <div class="p-6 rounded-3xl bg-white/90 space-y-2">
                <div class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-amber-800">🏫 Contoh Nyata yang Bisa Kamu Lakukan di SMPN 49 Jakarta:</div>
                <p class="text-lg sm:text-xl text-slate-950 font-bold leading-relaxed">${currInd.contohSekolah}</p>
              </div>

              ${currInd.dampakIlmiah ? `
                <div class="p-6 rounded-3xl bg-white/80 space-y-2">
                  <div class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-sky-800">💡 Kenapa Kebiasaan Ini Bikin Kamu Makin Keren?</div>
                  <p class="text-base sm:text-lg text-slate-800 leading-relaxed">${currInd.dampakIlmiah}</p>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Pilih Fokus Kebiasaan Pribadi -->
      <section class="p-7 sm:p-9 rounded-[2rem] bg-gradient-to-r from-emerald-50/80 to-amber-50/70 space-y-4">
        <label class="block text-xl sm:text-2xl font-bold text-slate-950">🎯 Pilih Fokus Kebiasaan yang Ingin Kamu Perkuat:</label>
        <div class="space-y-2.5">
          ${k.konteksOpsi.map(opsi => `
            <label class="flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-white/90 hover:bg-white cursor-pointer transition shadow-sm">
              <input type="radio" name="konteks-pilihan" value="${opsi}" ${prog.konteks_personal === opsi ? 'checked' : ''} class="accent-sky-600 w-5 h-5 shrink-0">
              <span class="text-base sm:text-lg font-bold text-slate-800">${opsi}</span>
            </label>
          `).join('')}
        </div>
        <div class="flex justify-end pt-3">
          <button onclick="saveStep1()" class="px-7 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white text-base sm:text-lg font-extrabold shadow-lg transition">
            Simpan (+25 Poin) & Lanjut Simulasi →
          </button>
        </div>
      </section>
    `;
  }

  // ==================== TAB 2: SIMULASI 5 EPISODE ====================
  else if (window.APP.activeKarakterTab === 2) {
    renderSimulasiFullPage(body, k, prog);
  }

  // ==================== TAB 3: EKSPRESIKAN KARYA ====================
  else if (window.APP.activeKarakterTab === 3) {
    body.innerHTML = `
      <div class="p-6 sm:p-8 rounded-[2rem] bg-gradient-to-r from-purple-50 to-indigo-50 space-y-2">
        <span class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-purple-800">Ekspresi Karya</span>
        <p class="text-base sm:text-lg text-slate-800 leading-relaxed">Tuangkan pemahamanmu tentang karakter <strong>${k.nama}</strong> dalam bentuk poster Canva, puisi, komik strip, atau video pendek, lalu tempelkan tautan karyanya di bawah ini.</p>
      </div>

      <div class="space-y-4">
        <div>
          <label class="block text-base sm:text-lg font-extrabold text-slate-900 mb-1.5">🔗 Tautan Karya (Canva / Google Drive / YouTube)</label>
          <input type="url" id="input-link-karya" value="${prog.link_karya || ''}" placeholder="https://www.canva.com/design/..." class="w-full px-5 py-4 rounded-2xl bg-slate-50 text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-amber-400" />
        </div>
        <div>
          <label class="block text-base sm:text-lg font-extrabold text-slate-900 mb-1.5">📝 Deskripsi Singkat Karya</label>
          <textarea id="input-desc-karya" rows="3" placeholder="Ceritakan pesan utama dari karya yang kamu buat..." class="w-full p-5 rounded-2xl bg-slate-50 text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-amber-400">${prog.deskripsi_karya || ''}</textarea>
        </div>
      </div>

      <div class="flex justify-end">
        <button onclick="saveStep3()" class="px-7 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white text-base sm:text-lg font-extrabold shadow-lg transition">
          Kirim Karya (+50 Poin) & Lanjut Jejak Karakter →
        </button>
      </div>
    `;
  }

  // ==================== TAB 4: JEJAK KARAKTER ====================
  else if (window.APP.activeKarakterTab === 4) {
    const isCurrentActiveMission = window.APP.activeMission && window.APP.activeMission.karakter_kode === k.kode;
    const misiJudul = isCurrentActiveMission ? window.APP.activeMission.judul_misi : k.misiInspirasi.judul;
    const misiDesc = isCurrentActiveMission ? window.APP.activeMission.deskripsi_misi : k.misiInspirasi.panduanBebas;
    const myJejak = window.APP.jejakList.filter(j => j.karakter_kode === k.kode);

    body.innerHTML = `
      <div class="p-6 sm:p-8 rounded-[2rem] bg-gradient-to-r from-emerald-50 to-teal-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1.5">
          <span class="text-xs font-extrabold uppercase tracking-wider text-emerald-700">Inspirasi Aksi Nyata • Target ${stats.targetFreq}x Dokumentasi</span>
          <h3 class="text-xl font-bold text-slate-900">${misiJudul}</h3>
          <p class="text-base text-slate-700 leading-relaxed">${misiDesc}</p>
        </div>
        <div class="px-6 py-4 rounded-2xl bg-white text-center shrink-0 shadow-sm">
          <div class="text-xs font-extrabold text-slate-500">TERVALIDASI</div>
          <div class="text-2xl font-extrabold text-emerald-700">${stats.approvedCount} / ${stats.targetFreq}</div>
        </div>
      </div>

      <div class="p-6 sm:p-8 rounded-[2rem] bg-sky-50/60 space-y-5">
        <div class="flex items-center justify-between">
          <span class="text-lg font-extrabold text-slate-900">📸 Kamera Bukti Aksi (Bingkai Jejak Karakter)</span>
          <button type="button" onclick="startCamera()" class="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-extrabold">Buka Kamera</button>
        </div>

        <div class="relative rounded-3xl overflow-hidden bg-slate-800 aspect-[4/3] max-h-80 mx-auto flex items-center justify-center">
          <video id="camera-video" autoplay playsinline class="hidden w-full h-full object-cover"></video>
          <canvas id="frame-canvas" class="hidden w-full h-full object-contain"></canvas>
          <div id="camera-placeholder" class="text-center p-6 text-slate-200 space-y-3">
            <div class="text-4xl">📷</div>
            <p class="text-base">Ambil foto aksi nyatamu dengan bingkai nama dan tanggal otomatis.</p>
            <label class="inline-block px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 text-sm font-extrabold cursor-pointer hover:bg-amber-300">
              Gunakan Kamera Bawaan HP / Pilih Foto
              <input type="file" accept="image/*" capture="environment" onchange="handleNativeCapture(event)" class="hidden" />
            </label>
          </div>
        </div>

        <div id="camera-controls" class="hidden flex justify-center gap-3">
          <button type="button" onclick="capturePhotoWithFrame()" class="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-sm font-extrabold shadow">
            📸 Ambil Foto & Pasang Bingkai
          </button>
          <button type="button" onclick="startCamera()" class="px-4 py-3 rounded-xl bg-slate-200 text-slate-800 text-sm font-bold">
            Ulangi
          </button>
        </div>

        <div>
          <label class="block text-base font-extrabold text-slate-900 mb-1.5">Cerita Singkat Aksi (1–2 kalimat)</label>
          <textarea id="input-narasi-aksi" rows="2" maxlength="250" placeholder="Ceritakan aksi nyata yang baru saja kamu lakukan..." class="w-full p-4 rounded-2xl bg-white text-base focus:outline-none focus:ring-2 focus:ring-amber-400"></textarea>
        </div>

        <button type="button" id="btn-upload-jejak" onclick="submitJejakKarakter()" class="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-base font-extrabold shadow-lg transition">
          Kirim Bukti Jejak Karakter
        </button>
      </div>

      <div class="space-y-3">
        <h4 class="text-lg font-extrabold text-slate-800">Riwayat Jejak Karakter (${k.nama})</h4>
        ${myJejak.length === 0 ? '<p class="text-base text-slate-500">Belum ada bukti foto aksi yang dikirim.</p>' : `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            ${myJejak.map(item => `
              <div class="p-4 rounded-3xl bg-slate-50 flex gap-3.5 items-start">
                <img src="${item.foto_url}" alt="Bukti Aksi" class="w-24 h-24 rounded-2xl object-cover shrink-0 bg-slate-200" />
                <div class="min-w-0 flex-1 space-y-1.5">
                  <span class="inline-block px-3 py-0.5 rounded-full text-xs font-extrabold ${item.status === 'disetujui' ? 'bg-emerald-100 text-emerald-800' : item.status === 'ditolak' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}">
                    ${item.status === 'disetujui' ? '✅ Tervalidasi (+150)' : item.status === 'ditolak' ? '❌ Perlu Perbaikan' : '⏳ Menunggu'}
                  </span>
                  <p class="text-sm text-slate-700">${item.narasi_aksi}</p>
                  ${item.catatan_validator ? `<p class="text-xs text-indigo-700 font-bold">Catatan: ${item.catatan_validator}</p>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  // ==================== TAB 5: KUIS PEMAHAMAN (10 SOAL) ====================
  else if (window.APP.activeKarakterTab === 5) {
    const questions = window.BANK_KUIS[k.kode] || [];
    let skorAkhir = 0;
    if (charQuizSubmitted) {
      questions.forEach((q, i) => { if (charQuizAnswers[i] === q.ans) skorAkhir += 10; });
    }

    body.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-6 sm:p-8 rounded-[2rem] char-mesh-sky">
        <div>
          <h3 class="text-2xl font-bold text-slate-950">🎯 Kuis Karakter ${k.nama} (10 Soal)</h3>
          <p class="text-base text-slate-700">Uji pemahamanmu mengenai indikator dan penerapan karakter ${k.nama}!</p>
        </div>
        ${charQuizSubmitted ? `<div class="px-6 py-3 rounded-2xl bg-amber-400 text-slate-950 font-display font-bold text-2xl">Skor: ${skorAkhir}/100</div>` : ''}
      </div>

      <div class="space-y-6">
        ${questions.map((q, qIdx) => `
          <div class="p-6 sm:p-8 rounded-3xl bg-slate-50/90 space-y-4">
            <div class="text-lg font-extrabold text-slate-950">${qIdx + 1}. ${q.q}</div>
            <div class="grid grid-cols-1 gap-2.5">
              ${q.opts.map((opt, optIdx) => {
                const isSelected = charQuizAnswers[qIdx] === optIdx;
                let btnStyle = isSelected ? 'bg-sky-600 text-white shadow-sm' : 'bg-white text-slate-800 hover:bg-sky-50';
                if (charQuizSubmitted) {
                  if (optIdx === q.ans) btnStyle = 'bg-emerald-500 text-white shadow-sm';
                  else if (isSelected && optIdx !== q.ans) btnStyle = 'bg-rose-500 text-white shadow-sm';
                }
                return `
                  <button type="button" onclick="selectCharQuiz(${qIdx}, ${optIdx})" class="w-full text-left px-5 py-3.5 rounded-2xl text-base font-semibold transition ${btnStyle}">
                    ${String.fromCharCode(65 + optIdx)}. ${opt}
                  </button>
                `;
              }).join('')}
            </div>
            ${charQuizSubmitted ? `<div class="p-4 rounded-2xl bg-amber-100/80 text-base text-slate-900">💡 <strong>Pembahasan:</strong> ${q.exp}</div>` : ''}
          </div>
        `).join('')}
      </div>

      <div class="flex justify-end gap-3 pt-2">
        ${charQuizSubmitted
          ? `<button onclick="resetCharQuiz()" class="px-7 py-4 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-base font-extrabold shadow">↺ Ulangi Kuis</button>`
          : `<button onclick="submitCharQuiz('${k.kode}')" class="px-7 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-base font-extrabold shadow-lg">Periksa Jawaban & Klaim Poin →</button>`
        }
      </div>
    `;
  }
}

// ==================== SIMULASI 5 EPISODE & DIAGNOSTIK ====================
function renderSimulasiFullPage(container, k, prog) {
  const episodes = k.simulasiCerita.episodes;

  if (simEpisodeIdx >= episodes.length) {
    const indicatorScores = {};
    k.indikatorDetail.forEach(ind => { indicatorScores[ind.kode] = { ...ind, total: 0, max: 0 }; });
    simAnswers.forEach(ans => {
      if (indicatorScores[ans.indikator]) {
        indicatorScores[ans.indikator].total += ans.skor;
        indicatorScores[ans.indikator].max += 20;
      }
    });

    const diagList = Object.values(indicatorScores).filter(x => x.max > 0);
    const perluTingkatkan = diagList.filter(x => (x.total / x.max) < 0.8);

    container.innerHTML = `
      <div class="p-7 rounded-[2rem] char-mesh-warm space-y-2">
        <span class="text-xs font-extrabold uppercase tracking-wider text-amber-800">Hasil Diagnostik Simulasi</span>
        <h3 class="text-2xl sm:text-3xl font-bold text-slate-950">Peta Kekuatan & Area Pengembanganmu</h3>
        <p class="text-base sm:text-lg text-slate-700">Berdasarkan pilihanmu dalam 5 episode cerita <em>"${k.simulasiCerita.judul}"</em>:</p>
      </div>

      <div class="space-y-3">
        ${diagList.map(d => {
          const pct = Math.round((d.total / d.max) * 100);
          const kuat = pct >= 80;
          return `
            <div class="p-5 sm:p-6 rounded-3xl ${kuat ? 'bg-emerald-50/85' : 'bg-rose-50/85'} space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-base sm:text-lg font-extrabold text-slate-900">${d.dimensi} (${d.kode})</span>
                <span class="text-xs font-extrabold px-3 py-1 rounded-full ${kuat ? 'bg-emerald-200 text-emerald-950' : 'bg-rose-200 text-rose-950'}">
                  ${kuat ? 'Sudah Kuat' : 'Perlu Ditingkatkan'}
                </span>
              </div>
              <p class="text-base text-slate-700">${d.teks}</p>
            </div>
          `;
        }).join('')}
      </div>

      ${perluTingkatkan.length > 0 ? `
        <div class="p-5 rounded-3xl bg-amber-100/80 text-base sm:text-lg text-slate-950">
          <strong>Saran Pembelajaran:</strong> Fokus latih kembali dimensi <strong>${perluTingkatkan.map(p => p.dimensi).join(', ')}</strong> dalam keseharianmu di sekolah.
        </div>
      ` : ''}

      <div class="space-y-2">
        <label class="block text-lg font-extrabold text-slate-900">✍️ Jurnal Pemaknaan Akhir Simulasi:</label>
        <textarea id="input-refleksi" rows="3" placeholder="Tuliskan pelajaran terpenting dari 5 episode cerita tadi..." class="w-full p-5 rounded-3xl bg-slate-50 text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-amber-400">${prog.refleksi_simulasi || ''}</textarea>
      </div>

      <div class="flex items-center justify-between gap-3">
        <button type="button" onclick="restartSimulasi()" class="px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm sm:text-base font-bold">↺ Ulangi Simulasi</button>
        <button type="button" onclick="saveStep2()" class="px-7 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-base sm:text-lg font-extrabold shadow-lg">Simpan Hasil (+50 Poin) & Lanjut Kuis →</button>
      </div>
    `;
    return;
  }

  const ep = episodes[simEpisodeIdx];
  const currentAns = simAnswers[simEpisodeIdx];

  container.innerHTML = `
    <div class="flex items-center justify-between bg-amber-50 px-6 py-4 rounded-3xl">
      <span class="text-base font-extrabold text-slate-800">${k.simulasiCerita.judul}</span>
      <span class="text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full bg-sky-600 text-white">Episode ${simEpisodeIdx + 1} / ${episodes.length}</span>
    </div>

    <div class="p-6 sm:p-8 rounded-3xl bg-sky-50/70 space-y-2">
      <div class="text-xs font-extrabold uppercase tracking-wider text-sky-800">${ep.babak}</div>
      <p class="text-lg sm:text-xl text-slate-900 leading-relaxed font-semibold">${ep.situasi}</p>
    </div>

    <div class="space-y-3">
      <div class="text-base sm:text-lg font-extrabold text-slate-900">Langkah apa yang kamu pilih?</div>
      ${ep.opsi.map((op, idx) => {
        const isSelected = currentAns && currentAns.idx === idx;
        return `
          <button type="button" onclick="chooseEpisodeOption(${idx})" class="w-full text-left p-5 rounded-2xl transition text-base sm:text-lg font-semibold ${isSelected ? 'bg-sky-600 text-white shadow-md' : 'bg-slate-50 hover:bg-amber-50 text-slate-800'}">
            <span class="font-extrabold mr-2">${String.fromCharCode(65 + idx)}.</span> ${op.teks}
          </button>
        `;
      }).join('')}
    </div>

    ${currentAns ? `
      <div class="p-6 rounded-3xl bg-amber-50 text-base sm:text-lg text-slate-800 space-y-3">
        <div>💡 <strong>Konsekuensi Cerita:</strong> ${currentAns.respon}</div>
        <div class="flex justify-end">
          <button type="button" onclick="nextEpisode()" class="px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-sm sm:text-base font-extrabold shadow">
            ${simEpisodeIdx + 1 < episodes.length ? 'Lanjut Episode Berikutnya →' : 'Lihat Hasil Diagnostik Karakter →'}
          </button>
        </div>
      </div>
    ` : ''}
  `;
}

function chooseEpisodeOption(idx) {
  const k = window.KARAKTER_UTAMA.find(x => x.kode === window.APP.activeKarakterKode);
  const ep = k.simulasiCerita.episodes[simEpisodeIdx];
  const op = ep.opsi[idx];
  simAnswers[simEpisodeIdx] = { idx, indikator: op.indikator, skor: op.skor, teks: op.teks, respon: op.respon };
  renderKarakterFullPage();
}

function nextEpisode() {
  simEpisodeIdx++;
  renderKarakterFullPage();
}

function restartSimulasi() {
  simEpisodeIdx = 0;
  simAnswers = [];
  renderKarakterFullPage();
}

// ==================== KUIS KARAKTER HELPERS ====================
function selectCharQuiz(qIdx, optIdx) {
  if (charQuizSubmitted) return;
  charQuizAnswers[qIdx] = optIdx;
  renderKarakterFullPage();
}

async function submitCharQuiz(kode) {
  const questions = window.BANK_KUIS[kode] || [];
  if (Object.keys(charQuizAnswers).length < questions.length) {
    return alert(`Jawab semua ${questions.length} soal terlebih dahulu ya! (${Object.keys(charQuizAnswers).length}/${questions.length} terjawab)`);
  }
  charQuizSubmitted = true;
  let benar = 0;
  questions.forEach((q, i) => { if (charQuizAnswers[i] === q.ans) benar++; });
  if (benar * 10 >= 70) await addPoints(30);
  renderKarakterFullPage();
}

function resetCharQuiz() {
  charQuizAnswers = {};
  charQuizSubmitted = false;
  renderKarakterFullPage();
}

// ==================== SIMPAN PROGRES TAHAP 1 - 3 ====================
async function saveStep1() {
  const checked = document.querySelector('input[name="konteks-pilihan"]:checked');
  if (!checked) return alert('Silakan pilih satu fokus kebiasaan terlebih dahulu.');
  const kode = window.APP.activeKarakterKode;
  const isFirst = !window.APP.progressMap[kode]?.tahap_kenali;

  const payload = {
    user_id: window.APP.user.id,
    karakter_kode: kode,
    tahap_kenali: true,
    konteks_personal: checked.value,
    updated_at: new Date().toISOString()
  };
  await window.sb.from('progres_modul').upsert(payload, { onConflict: 'user_id,karakter_kode' });
  window.APP.progressMap[kode] = { ...(window.APP.progressMap[kode] || {}), ...payload };
  if (isFirst) await addPoints(25);
  switchKarakterTab(2);
}

async function saveStep2() {
  const refleksi = document.getElementById('input-refleksi').value.trim();
  if (refleksi.length < 15) return alert('Tuliskan refleksi singkatmu minimal 1–2 kalimat.');
  const kode = window.APP.activeKarakterKode;
  const isFirst = !window.APP.progressMap[kode]?.refleksi_simulasi;

  const payload = {
    user_id: window.APP.user.id,
    karakter_kode: kode,
    pilihan_simulasi: JSON.stringify(simAnswers.map(a => a.indikator)),
    refleksi_simulasi: refleksi,
    updated_at: new Date().toISOString()
  };
  await window.sb.from('progres_modul').upsert(payload, { onConflict: 'user_id,karakter_kode' });
  window.APP.progressMap[kode] = { ...(window.APP.progressMap[kode] || {}), ...payload };
  if (isFirst) await addPoints(50);
  switchKarakterTab(5);
}

async function saveStep3() {
  const link = document.getElementById('input-link-karya').value.trim();
  const desc = document.getElementById('input-desc-karya').value.trim();
  if (!link) return alert('Masukkan tautan karyamu terlebih dahulu.');
  const kode = window.APP.activeKarakterKode;
  const isFirst = !window.APP.progressMap[kode]?.link_karya;

  const payload = {
    user_id: window.APP.user.id,
    karakter_kode: kode,
    link_karya: link,
    deskripsi_karya: desc,
    updated_at: new Date().toISOString()
  };
  await window.sb.from('progres_modul').upsert(payload, { onConflict: 'user_id,karakter_kode' });
  window.APP.progressMap[kode] = { ...(window.APP.progressMap[kode] || {}), ...payload };
  if (isFirst) await addPoints(50);
  switchKarakterTab(4);
}

// ==================== KAMERA & BINGKAI JEJAK KARAKTER ====================
async function startCamera() {
  stopCamera();
  capturedImageBlob = null;
  const video = document.getElementById('camera-video');
  const canvas = document.getElementById('frame-canvas');
  const placeholder = document.getElementById('camera-placeholder');
  const controls = document.getElementById('camera-controls');

  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    video.srcObject = cameraStream;
    video.classList.remove('hidden');
    canvas.classList.add('hidden');
    placeholder.classList.add('hidden');
    controls.classList.remove('hidden');
  } catch (err) {
    alert('Izin kamera browser dibatasi. Gunakan tombol "Gunakan Kamera Bawaan HP / Pilih Foto".');
  }
}

function stopCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach(t => t.stop());
    cameraStream = null;
  }
}

function capturePhotoWithFrame() {
  const video = document.getElementById('camera-video');
  drawKarakterFrame(video, video.videoWidth || 800, video.videoHeight || 600);
  stopCamera();
  video.classList.add('hidden');
}

function handleNativeCapture(e) {
  const file = e.target.files[0];
  if (!file) return;
  const img = new Image();
  img.onload = () => {
    drawKarakterFrame(img, img.width, img.height);
    document.getElementById('camera-placeholder').classList.add('hidden');
    document.getElementById('camera-controls').classList.remove('hidden');
  };
  img.src = URL.createObjectURL(file);
}

function drawKarakterFrame(sourceEl, srcW, srcH) {
  const k = window.KARAKTER_UTAMA.find(x => x.kode === window.APP.activeKarakterKode);
  const canvas = document.getElementById('frame-canvas');
  const ctx = canvas.getContext('2d');

  const maxW = 800;
  const scale = Math.min(1, maxW / srcW);
  const w = Math.round(srcW * scale);
  const h = Math.round(srcH * scale);
  canvas.width = w;
  canvas.height = h;

  ctx.drawImage(sourceEl, 0, 0, w, h);

  const barH = Math.max(56, Math.round(h * 0.14));
  ctx.fillStyle = 'rgba(14, 116, 144, 0.92)';
  ctx.fillRect(0, 0, w, Math.round(barH * 0.72));
  ctx.fillRect(0, h - barH, w, barH);

  ctx.fillStyle = '#FACC15';
  ctx.fillRect(0, Math.round(barH * 0.72), w, 3);
  ctx.fillRect(0, h - barH - 3, w, 3);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(13, Math.round(w * 0.024))}px sans-serif`;
  ctx.fillText(`SMPN 49 JAKARTA  •  JEJAK KARAKTER: ${k.nama.toUpperCase()}`, 16, Math.round(barH * 0.46));

  const nowStr = new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
  ctx.fillStyle = '#FEF08A';
  ctx.font = `bold ${Math.max(13, Math.round(w * 0.025))}px sans-serif`;
  ctx.fillText(`${window.APP.profile.nama_lengkap} (${window.APP.profile.kelas})`, 16, h - barH + Math.round(barH * 0.42));

  ctx.fillStyle = '#F0F9FF';
  ctx.font = `${Math.max(11, Math.round(w * 0.02))}px sans-serif`;
  ctx.fillText(`Waktu Otentik: ${nowStr} WIB`, 16, h - barH + Math.round(barH * 0.78));

  canvas.classList.remove('hidden');
  canvas.toBlob(blob => { capturedImageBlob = blob; }, 'image/jpeg', 0.82);
}

async function submitJejakKarakter() {
  const narasi = document.getElementById('input-narasi-aksi').value.trim();
  if (!capturedImageBlob) return alert('Silakan ambil foto bukti aksi terlebih dahulu.');
  if (narasi.length < 10) return alert('Tuliskan cerita singkat (1–2 kalimat) tentang aksi yang kamu lakukan.');

  const btn = document.getElementById('btn-upload-jejak');
  btn.disabled = true;
  btn.textContent = 'Menyimpan foto & data...';

  try {
    const fileName = `${window.APP.user.id}/${window.APP.activeKarakterKode}_${Date.now()}.jpg`;
    const { error: upErr } = await window.sb.storage.from('jejak-karakter49').upload(fileName, capturedImageBlob, { contentType: 'image/jpeg', upsert: true });
    if (upErr) throw new Error('Storage: ' + upErr.message);

    const { data: pubUrl } = window.sb.storage.from('jejak-karakter49').getPublicUrl(fileName);
    const { error: insErr } = await window.sb.from('jejak_karakter').insert({
      user_id: window.APP.user.id,
      karakter_kode: window.APP.activeKarakterKode,
      foto_url: pubUrl.publicUrl,
      narasi_aksi: narasi,
      status: 'menunggu'
    });
    if (insErr) throw new Error('Database: ' + insErr.message);

    await loadUserData();
    capturedImageBlob = null;
    renderKarakterFullPage();
    alert('Bukti Jejak Karakter berhasil dikirim dan menunggu validasi!');
  } catch (err) {
    alert('Gagal menyimpan: ' + err.message);
    btn.disabled = false;
    btn.textContent = 'Kirim Bukti Jejak Karakter';
  }
}
