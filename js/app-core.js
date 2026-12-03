// js/app-core.js
const SUPABASE_URL = 'https://jthffacenjcfpufzdiuv.supabase.co';
const SUPABASE_KEY = 'sb_publishable_0oXSeu1NMRWuAcA87XtPcQ_L9gvpzp-';
window.sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

window.APP = {
  user: null,
  profile: null,
  activeMission: null,
  progressMap: {},
  jejakList: [],
  mediaList: [],
  activeNilaiId: 'bertakwa',
  activeKarakterKode: 'religius',
  activeKarakterTab: 1
};

function toAuthEmail(input) {
  const clean = input.trim();
  return clean.includes('@') ? clean : `${clean}@siswa.smpn49.sch.id`;
}

function switchAuthTab(mode) {
  document.getElementById('auth-alert').classList.add('hidden');
  document.getElementById('form-login').classList.toggle('hidden', mode !== 'login');
  document.getElementById('form-register').classList.toggle('hidden', mode === 'login');
  document.getElementById('btn-tab-login').className = mode === 'login'
    ? 'py-2.5 text-sm font-extrabold rounded-xl bg-amber-400 text-slate-900 shadow-sm transition'
    : 'py-2.5 text-sm font-extrabold rounded-xl text-slate-600 hover:text-slate-900 transition';
  document.getElementById('btn-tab-register').className = mode !== 'login'
    ? 'py-2.5 text-sm font-extrabold rounded-xl bg-amber-400 text-slate-900 shadow-sm transition'
    : 'py-2.5 text-sm font-extrabold rounded-xl text-slate-600 hover:text-slate-900 transition';
}

function showAuthError(msg) {
  const el = document.getElementById('auth-alert');
  el.innerHTML = msg;
  el.classList.remove('hidden');
}

async function handleRegister(e) {
  e.preventDefault();
  const btn = document.getElementById('btn-submit-reg');
  btn.disabled = true;
  btn.textContent = 'Mendaftarkan...';

  const nama = document.getElementById('reg-nama').value.trim();
  const nisn = document.getElementById('reg-nisn').value.trim();
  const kelas = document.getElementById('reg-kelas').value;
  const password = document.getElementById('reg-pass').value;

  const { data, error } = await window.sb.auth.signUp({ email: toAuthEmail(nisn), password });
  if (error) {
    showAuthError('Gagal mendaftar: ' + error.message);
    btn.disabled = false;
    btn.textContent = 'Daftar & Mulai Sekarang';
    return;
  }

  if (data.user) {
    await window.sb.from('profiles').upsert({
      id: data.user.id,
      nama_lengkap: nama,
      nisn: nisn,
      kelas: kelas,
      role: kelas === 'GURU/STAF' ? 'guru' : 'siswa',
      total_poin: 0
    });
    await initApp();
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const btn = document.getElementById('btn-submit-login');
  btn.disabled = true;
  btn.textContent = 'Memeriksa Akun...';

  const email = toAuthEmail(document.getElementById('login-id').value);
  const password = document.getElementById('login-pass').value;

  const { error } = await window.sb.auth.signInWithPassword({ email, password });
  if (error) {
    showAuthError('NISN/Email atau kata sandi belum sesuai.');
    btn.disabled = false;
    btn.textContent = 'Masuk ke Halaman Belajar →';
    return;
  }
  await initApp();
}

async function saveVerifiedProfile(e) {
  e.preventDefault();
  const btn = document.getElementById('btn-save-ver');
  btn.disabled = true;
  btn.textContent = 'Menyimpan...';

  const nama = document.getElementById('ver-nama').value.trim();
  const nisn = document.getElementById('ver-nisn').value.trim();
  const kelas = document.getElementById('ver-kelas').value;

  const { error } = await window.sb.from('profiles').upsert({
    id: window.APP.user.id,
    nama_lengkap: nama,
    nisn: nisn,
    kelas: kelas,
    role: window.APP.profile?.role || (kelas === 'GURU/STAF' ? 'guru' : 'siswa'),
    total_poin: window.APP.profile?.total_poin || 0
  });

  if (error) {
    alert('Gagal menyimpan profil: ' + error.message);
    btn.disabled = false;
    btn.textContent = 'Simpan & Lanjutkan →';
    return;
  }
  await initApp();
}

function openEditProfile() {
  if (typeof stopCamera === 'function') stopCamera();
  if (typeof stopPodcastAudio === 'function') stopPodcastAudio();
  document.getElementById('ver-nama').value = window.APP.profile?.nama_lengkap || '';
  document.getElementById('ver-nisn').value = window.APP.profile?.nisn || '';
  document.getElementById('ver-kelas').value = window.APP.profile?.kelas || '';
  document.getElementById('app-wrapper').classList.add('hidden');
  document.getElementById('page-verify').classList.remove('hidden');
}

async function handleLogout() {
  if (typeof stopPodcastAudio === 'function') stopPodcastAudio();
  await window.sb.auth.signOut();
  location.reload();
}

async function initApp() {
  const { data: { session } } = await window.sb.auth.getSession();
  if (!session) {
    document.getElementById('page-auth').classList.remove('hidden');
    document.getElementById('page-verify').classList.add('hidden');
    document.getElementById('app-wrapper').classList.add('hidden');
    return;
  }

  window.APP.user = session.user;
  const { data: prof } = await window.sb.from('profiles').select('*').eq('id', window.APP.user.id).maybeSingle();

  if (!prof || !prof.nama_lengkap || !prof.kelas || prof.kelas === '-') {
    window.APP.profile = prof;
    const emailPrefix = (window.APP.user.email || '').split('@')[0];
    document.getElementById('ver-nisn').value = prof?.nisn || emailPrefix;
    document.getElementById('page-auth').classList.add('hidden');
    document.getElementById('app-wrapper').classList.add('hidden');
    document.getElementById('page-verify').classList.remove('hidden');
    return;
  }

  window.APP.profile = prof;
  document.getElementById('page-auth').classList.add('hidden');
  document.getElementById('page-verify').classList.add('hidden');
  document.getElementById('app-wrapper').classList.remove('hidden');

  await loadUserData();
  navigateTo('dashboard');
}

async function loadUserData() {
  const p = window.APP.profile;
  document.getElementById('hero-nama').textContent = p.nama_lengkap;
  document.getElementById('porto-nama').textContent = `${p.nama_lengkap} (${p.kelas})`;
  document.getElementById('hero-kelas').textContent = p.kelas;
  document.getElementById('hero-poin').textContent = p.total_poin || 0;
  document.getElementById('nav-poin').textContent = p.total_poin || 0;
  document.getElementById('user-badge-role').textContent = p.role.toUpperCase();

  if (p.role === 'guru' || p.role === 'validator') {
    document.getElementById('nav-guru').classList.remove('hidden');
    const { count } = await window.sb.from('jejak_karakter').select('*', { count: 'exact', head: true }).eq('status', 'menunggu');
    document.getElementById('pending-count-badge').textContent = count || 0;
  }

  const { data: misiList } = await window.sb.from('misi_periode').select('*').eq('aktif', true).order('id', { ascending: false }).limit(1);
  if (misiList && misiList.length > 0) {
    window.APP.activeMission = misiList[0];
    setupMissionBanner(misiList[0]);
  }

  const { data: progList } = await window.sb.from('progres_modul').select('*').eq('user_id', window.APP.user.id);
  window.APP.progressMap = {};
  (progList || []).forEach(row => { window.APP.progressMap[row.karakter_kode] = row; });

  const { data: jejakList } = await window.sb.from('jejak_karakter').select('*').eq('user_id', window.APP.user.id).order('created_at', { ascending: false });
  window.APP.jejakList = jejakList || [];

  const { data: mediaList } = await window.sb.from('materi_media').select('*').order('created_at', { ascending: false });
  window.APP.mediaList = mediaList || [];

  document.getElementById('hero-aksi-count').textContent = window.APP.jejakList.filter(j => j.status === 'disetujui').length;
}

function setupMissionBanner(misi) {
  const banner = document.getElementById('active-mission-banner');
  banner.classList.remove('hidden');
  const charObj = window.KARAKTER_UTAMA.find(k => k.kode === misi.karakter_kode);
  document.getElementById('mission-char-tag').textContent = `• Karakter ${charObj ? charObj.nama : misi.karakter_kode}`;
  document.getElementById('mission-title').textContent = `${misi.judul_misi} (Target: ${misi.target_frekuensi}x Aksi)`;
  document.getElementById('mission-desc').textContent = misi.deskripsi_misi;
  document.getElementById('btn-go-mission').onclick = () => openKarakterPage(misi.karakter_kode, 4);

  const end = new Date(misi.tanggal_selesai).getTime();
  setInterval(() => {
    const diff = end - Date.now();
    if (diff <= 0) {
      document.getElementById('mission-countdown').textContent = 'Periode Berakhir';
      return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    document.getElementById('mission-countdown').textContent = `${d}h ${h}j ${m}m`;
  }, 1000);
}

async function addPoints(pts) {
  const newPts = (window.APP.profile.total_poin || 0) + pts;
  await window.sb.from('profiles').update({ total_poin: newPts }).eq('id', window.APP.user.id);
  window.APP.profile.total_poin = newPts;
  document.getElementById('hero-poin').textContent = newPts;
  document.getElementById('nav-poin').textContent = newPts;
}

function getKarakterStats(kode) {
  const prog = window.APP.progressMap[kode] || {};
  const approvedCount = window.APP.jejakList.filter(j => j.karakter_kode === kode && j.status === 'disetujui').length;
  const charObj = window.KARAKTER_UTAMA.find(k => k.kode === kode);
  const targetFreq = (window.APP.activeMission && window.APP.activeMission.karakter_kode === kode)
    ? window.APP.activeMission.target_frekuensi
    : charObj.misiInspirasi.target;

  let pct = 0;
  if (prog.tahap_kenali) pct += 25;
  if (prog.refleksi_simulasi) pct += 25;
  if (prog.link_karya) pct += 25;
  if (approvedCount >= targetFreq) pct += 25;
  else if (approvedCount > 0) pct += Math.round((approvedCount / targetFreq) * 25);

  return { pct, hasBadge: approvedCount >= targetFreq, approvedCount, targetFreq };
}

function getYouTubeId(url) {
  if (!url) return null;
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : null;
}

function toSlideEmbedUrl(url) {
  if (!url) return '';
  if (url.includes('docs.google.com/presentation')) {
    return url.replace(/\/edit.*|\/view.*|\/pub.*/, '/embed?start=false&loop=false&delayms=3000');
  }
  if (url.includes('canva.com/design/') && !url.includes('embed')) {
    const base = url.split('?')[0].replace(/\/edit.*|\/view.*/, '/view');
    return `${base}?embed`;
  }
  return url;
}

function renderMediaEmbedSection(mediaList) {
  if (!mediaList || mediaList.length === 0) return '';
  const isGuruOrValidator = window.APP.profile && ['guru', 'validator'].includes(window.APP.profile.role);
  const isHttpServer = window.location.protocol.startsWith('http');

  return `
    <section class="space-y-5">
      <h4 class="text-2xl font-bold text-slate-950 px-1">📚 Materi & Media Pengayaan dari Guru</h4>
      <div class="space-y-6">
        ${mediaList.map((m, idx) => {
          const jenis = m.jenis_media || (getYouTubeId(m.url_media) ? 'youtube' : 'slide');
          const ytId = getYouTubeId(m.url_media);
          const thumbUrl = ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : '';
          const fallbackThumb = ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : '';
          const deleteBtn = isGuruOrValidator
            ? `<button type="button" onclick="deleteMediaFromModule('${m.id}')" class="px-4 py-1.5 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-extrabold transition">🗑️ Hapus Materi</button>`
            : '';

          // 1. VIDEO YOUTUBE (LINELESS + GRADASI ABSTRAK + POSISI TENGAH ANTI-ERROR 153)
          if (jenis === 'youtube' && ytId) {
            return `
              <div class="p-6 sm:p-9 rounded-[2rem] bg-gradient-to-br from-amber-50/90 via-rose-50/40 to-sky-50/80 space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="px-3.5 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-extrabold uppercase tracking-wider">🎬 Video Pengantar Pembelajaran</span>
                  ${deleteBtn}
                </div>

                <div id="yt-box-${m.id}-${idx}" class="max-w-3xl mx-auto w-full rounded-3xl overflow-hidden bg-slate-900 aspect-video shadow-lg relative group">
                  <img src="${thumbUrl}" onerror="this.src='${fallbackThumb}'" alt="${m.judul_media}" class="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-500" />
                  <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent flex flex-col items-center justify-center p-4 text-center">
                    ${isHttpServer ? `
                      <button type="button" onclick="playInlineYouTube('yt-box-${m.id}-${idx}', '${ytId}')" class="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center text-2xl shadow-2xl transition transform group-hover:scale-110">
                        ▶
                      </button>
                      <span class="mt-3 px-4 py-1.5 rounded-full bg-black/70 text-white text-xs sm:text-sm font-bold">Klik untuk Memutar Video</span>
                    ` : `
                      <a href="${m.url_media}" target="_blank" rel="noopener noreferrer" class="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center text-2xl shadow-2xl transition transform group-hover:scale-110">
                        ▶
                      </a>
                      <span class="mt-3 px-4 py-1.5 rounded-full bg-black/75 text-white text-xs sm:text-sm font-bold">Tonton Video di YouTube ↗</span>
                    `}
                  </div>
                </div>

                <div class="max-w-3xl mx-auto w-full space-y-2">
                  <h5 class="text-xl sm:text-2xl font-bold text-slate-950">${m.judul_media}</h5>
                  ${m.catatan_guru ? `<p class="text-base sm:text-lg text-slate-700 leading-relaxed">${m.catatan_guru}</p>` : ''}
                  <div class="pt-1">
                    <a href="${m.url_media}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-sm font-extrabold text-rose-600 hover:text-rose-700">
                      <span>▶ Buka Langsung di Aplikasi / Tab YouTube</span><span>↗</span>
                    </a>
                  </div>
                </div>
              </div>
            `;
          }

          // 2. SLIDE VIEWER (LINELESS + GRADASI ABSTRAK)
          if (jenis === 'slide') {
            const embedSlide = toSlideEmbedUrl(m.url_media);
            return `
              <div class="p-6 sm:p-9 rounded-[2rem] bg-gradient-to-br from-indigo-50/90 via-sky-50/60 to-purple-50/40 space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="px-3.5 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold uppercase tracking-wider">📊 Slide Materi Interaktif</span>
                  ${deleteBtn}
                </div>
                <div class="max-w-4xl mx-auto w-full rounded-3xl overflow-hidden bg-white aspect-[16/10] shadow-lg">
                  <iframe src="${embedSlide}" class="w-full h-full" allowfullscreen loading="lazy"></iframe>
                </div>
                <div class="max-w-4xl mx-auto w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h5 class="text-xl sm:text-2xl font-bold text-slate-950">${m.judul_media}</h5>
                    ${m.catatan_guru ? `<p class="text-base sm:text-lg text-slate-700">${m.catatan_guru}</p>` : ''}
                  </div>
                  <a href="${m.url_media}" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-2xl bg-indigo-600 text-white text-sm font-extrabold shrink-0 self-start shadow-sm">
                    Layar Penuh ↗
                  </a>
                </div>
              </div>
            `;
          }

          // 3. ARTIKEL TEKS + GAMBAR/FOTO (LINELESS + GRADASI ABSTRAK)
          return `
            <div class="p-6 sm:p-9 rounded-[2rem] bg-gradient-to-br from-emerald-50/90 via-teal-50/50 to-amber-50/50 space-y-5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wider">📖 Bacaan & Ilustrasi Guru</span>
                ${deleteBtn}
              </div>
              ${m.gambar_url ? `
                <div class="max-w-3xl mx-auto w-full rounded-3xl overflow-hidden bg-white shadow-md">
                  <img src="${m.gambar_url}" alt="${m.judul_media}" class="w-full max-h-96 object-cover" />
                </div>
              ` : ''}
              <div class="max-w-3xl mx-auto w-full space-y-2.5">
                <h5 class="text-2xl sm:text-3xl font-bold text-slate-950">${m.judul_media}</h5>
                ${m.catatan_guru ? `<div class="text-lg text-slate-800 leading-relaxed whitespace-pre-line">${m.catatan_guru}</div>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function playInlineYouTube(containerId, ytId) {
  const box = document.getElementById(containerId);
  if (!box) return;
  box.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0"
      class="w-full h-full"
      referrerpolicy="strict-origin-when-cross-origin"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen>
    </iframe>
  `;
}

async function deleteMediaFromModule(id) {
  if (!confirm('Hapus materi pembelajaran ini dari tampilan siswa?')) return;
  const { error } = await window.sb.from('materi_media').delete().eq('id', id);
  if (error) return alert('Gagal menghapus materi: ' + error.message);

  await loadUserData();
  if (!document.getElementById('view-nilai-page').classList.contains('hidden')) renderNilaiFullPage();
  if (!document.getElementById('view-karakter-page').classList.contains('hidden')) renderKarakterFullPage();
}

function navigateTo(pageName) {
  if (typeof stopCamera === 'function') stopCamera();
  if (typeof stopPodcastAudio === 'function') stopPodcastAudio();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  ['view-dashboard', 'view-nilai-page', 'view-karakter-page', 'view-portofolio', 'view-guru'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });

  if (pageName === 'dashboard') {
    document.getElementById('view-dashboard').classList.remove('hidden');
    renderDashboardGrids();
  } else if (pageName === 'nilai') {
    document.getElementById('view-nilai-page').classList.remove('hidden');
    renderNilaiFullPage();
  } else if (pageName === 'karakter') {
    document.getElementById('view-karakter-page').classList.remove('hidden');
    renderKarakterFullPage();
  } else if (pageName === 'portofolio') {
    document.getElementById('view-portofolio').classList.remove('hidden');
    renderPortofolio();
  } else if (pageName === 'guru') {
    document.getElementById('view-guru').classList.remove('hidden');
    switchGuruTab('validasi');
  }
}

function renderDashboardGrids() {
  document.getElementById('grid-nilai-dasar').innerHTML = window.NILAI_DASAR.map(n => {
    const imgUrl = window.MEDIA_VISUAL.nilaiDasar[n.id];
    return `
      <div onclick="openNilaiPage('${n.id}')" class="group cursor-pointer bg-white rounded-3xl overflow-hidden soft-shadow hover:-translate-y-1 transition flex flex-col">
        <div class="h-36 relative overflow-hidden bg-slate-200">
          <img src="${imgUrl}" alt="${n.nama}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"></div>
          <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-slate-900 text-xs font-extrabold">${n.sub}</span>
          <span class="absolute bottom-3 left-4 text-white font-display font-bold text-xl flex items-center gap-2">
            <span>${n.icon}</span><span>${n.nama}</span>
          </span>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
          <p class="text-sm text-slate-600 line-clamp-3 leading-relaxed">${n.ringkas}</p>
          <div class="text-sm font-extrabold text-amber-600 group-hover:text-amber-700 flex items-center gap-1">
            <span>Pelajari Nilai</span><span>→</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  let totalBadges = 0;
  document.getElementById('grid-karakter-utama').innerHTML = window.KARAKTER_UTAMA.map(k => {
    const stats = getKarakterStats(k.kode);
    if (stats.hasBadge) totalBadges++;
    const imgUrl = window.MEDIA_VISUAL.karakter[k.kode];
    return `
      <div onclick="openKarakterPage('${k.kode}', 1)" class="group cursor-pointer bg-white rounded-3xl overflow-hidden soft-shadow hover:-translate-y-1 transition flex flex-col">
        <div class="h-40 relative overflow-hidden bg-slate-200">
          <img src="${imgUrl}" alt="${k.nama}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent"></div>
          <div class="absolute top-3 left-3 right-3 flex items-center justify-between">
            <span class="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold">Akar: ${k.akarNilai}</span>
            <span class="w-8 h-8 rounded-full bg-white text-slate-900 font-display font-bold text-sm flex items-center justify-center shadow">${k.num}</span>
          </div>
          <div class="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
            <span class="font-display font-bold text-2xl flex items-center gap-2"><span>${k.icon}</span><span>${k.nama}</span></span>
            ${stats.hasBadge ? '<span class="text-xl">🏅</span>' : ''}
          </div>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
          <p class="text-sm text-slate-600 leading-relaxed">${k.singkat}</p>
          <div class="space-y-2">
            <div class="flex items-center justify-between text-xs font-extrabold">
              <span class="text-slate-500">Progres Belajar</span>
              <span class="${stats.pct === 100 ? 'text-emerald-600' : 'text-amber-600'}">${stats.pct}%</span>
            </div>
            <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full ${stats.pct === 100 ? 'bg-emerald-500' : 'bg-amber-400'} rounded-full" style="width: ${stats.pct}%"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('hero-badges').textContent = `${totalBadges}/9`;
}

// Sinkronisasi Real-Time saat Guru menambah/menghapus konten
window.sb.channel('karakter49-live-updates')
  .on('postgres_changes', { event: '*', schema: 'public', table: 'materi_media' }, async () => {
    const { data } = await window.sb.from('materi_media').select('*').order('created_at', { ascending: false });
    window.APP.mediaList = data || [];
    if (!document.getElementById('view-nilai-page').classList.contains('hidden')) renderNilaiFullPage();
    if (!document.getElementById('view-karakter-page').classList.contains('hidden')) renderKarakterFullPage();
  })
  .subscribe();