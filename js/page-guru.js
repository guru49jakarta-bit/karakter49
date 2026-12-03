// js/page-guru.js
function renderPortofolio() {
  document.getElementById('porto-badges-grid').innerHTML = window.KARAKTER_UTAMA.map(k => {
    const stats = getKarakterStats(k.kode);
    return `
      <div class="p-3.5 rounded-2xl border text-center transition ${stats.hasBadge ? 'bg-amber-50 border-amber-300 shadow-sm' : 'bg-slate-50 border-slate-200 opacity-50 grayscale'}">
        <div class="text-2xl mb-1">${k.icon}</div>
        <div class="text-xs font-extrabold text-slate-900 truncate">${k.nama}</div>
        <div class="text-xs font-bold mt-1 ${stats.hasBadge ? 'text-amber-700' : 'text-slate-400'}">${stats.hasBadge ? '🏅 DIRAIH' : 'TERKUNCI'}</div>
      </div>
    `;
  }).join('');

  const gallery = document.getElementById('porto-gallery');
  if (window.APP.jejakList.length === 0) {
    gallery.innerHTML = '<p class="text-base text-slate-500 col-span-full p-5 bg-slate-50 rounded-2xl">Belum ada foto Jejak Karakter yang diunggah.</p>';
    return;
  }

  gallery.innerHTML = window.APP.jejakList.map(item => {
    const charObj = window.KARAKTER_UTAMA.find(k => k.kode === item.karakter_kode);
    return `
      <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm flex flex-col">
        <img src="${item.foto_url}" alt="Bukti Aksi" class="w-full h-52 object-cover bg-slate-100" />
        <div class="p-4 space-y-2 flex-1 flex flex-col justify-between">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between">
              <span class="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-900">${charObj ? charObj.nama : item.karakter_kode}</span>
              <span class="text-xs font-extrabold ${item.status === 'disetujui' ? 'text-emerald-600' : item.status === 'ditolak' ? 'text-rose-600' : 'text-amber-600'}">
                ${item.status === 'disetujui' ? '✅ Tervalidasi' : item.status === 'ditolak' ? '❌ Ditolak' : '⏳ Menunggu'}
              </span>
            </div>
            <p class="text-sm text-slate-700 leading-relaxed">${item.narasi_aksi}</p>
          </div>
          ${item.catatan_validator ? `<div class="text-xs text-indigo-700 bg-indigo-50 p-2.5 rounded-xl font-bold">💬 ${item.catatan_validator}</div>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

async function switchGuruTab(tabName) {
  ['validasi', 'pantau', 'media'].forEach(t => {
    const btn = document.getElementById(`gtab-${t}`);
    if (!btn) return;
    btn.className = t === tabName
      ? 'px-5 py-2.5 rounded-2xl text-sm font-extrabold bg-indigo-600 text-white shadow transition'
      : 'px-5 py-2.5 rounded-2xl text-sm font-extrabold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition';
  });

  const body = document.getElementById('guru-tab-body');
  body.innerHTML = '<p class="text-base text-slate-500 p-4">Memuat data...</p>';

  // ==================== TAB 1: VALIDASI FOTO SISWA ====================
  if (tabName === 'validasi') {
    const { data, error } = await window.sb
      .from('jejak_karakter')
      .select('*, profiles:user_id (nama_lengkap, kelas, total_poin)')
      .eq('status', 'menunggu')
      .order('created_at', { ascending: true });

    if (error) {
      body.innerHTML = `<div class="p-5 rounded-2xl bg-rose-50 text-rose-700 text-sm font-bold">Gagal memuat antrean: ${error.message}</div>`;
      return;
    }

    if (!data || data.length === 0) {
      body.innerHTML = '<div class="p-8 rounded-2xl bg-sky-50/70 text-center text-base text-slate-700 font-bold">Tidak ada kiriman foto yang menunggu validasi saat ini. 🎉</div>';
      return;
    }

    body.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        ${data.map(item => `
          <div class="p-5 rounded-3xl border border-slate-200 bg-slate-50/50 space-y-3.5">
            <img src="${item.foto_url}" alt="Bukti Aksi" class="w-full h-56 object-cover rounded-2xl bg-slate-200" />
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-base font-extrabold text-slate-900">${item.profiles?.nama_lengkap || 'Siswa'} (${item.profiles?.kelas || '-'})</span>
                <span class="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold uppercase">${item.karakter_kode}</span>
              </div>
              <p class="text-sm text-slate-700 mt-2 leading-relaxed">${item.narasi_aksi}</p>
            </div>
            <input type="text" id="note-${item.id}" placeholder="Catatan apresiasi atau alasan (opsional)" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white" />
            <div class="grid grid-cols-2 gap-3">
              <button type="button" onclick="verifyJejak('${item.id}', '${item.user_id}', ${item.profiles?.total_poin || 0}, 'disetujui')" class="py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow">✅ Setujui (+150)</button>
              <button type="button" onclick="verifyJejak('${item.id}', '${item.user_id}', ${item.profiles?.total_poin || 0}, 'ditolak')" class="py-3 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-700 text-sm font-bold">❌ Tolak</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ==================== TAB 2: PANTAU PROGRES SISWA PER KELAS ====================
  else if (tabName === 'pantau') {
    const { data: students, error } = await window.sb
      .from('profiles')
      .select('*')
      .eq('role', 'siswa')
      .order('kelas', { ascending: true })
      .order('total_poin', { ascending: false });

    if (error) {
      body.innerHTML = `<div class="p-5 rounded-2xl bg-rose-50 text-rose-700 text-sm font-bold">Gagal memuat data siswa: ${error.message}</div>`;
      return;
    }

    const { data: allJejak } = await window.sb.from('jejak_karakter').select('user_id, status');
    const { data: allProg } = await window.sb.from('progres_modul').select('user_id, karakter_kode, tahap_kenali, refleksi_simulasi');
    const kelasList = [...new Set((students || []).map(s => s.kelas).filter(Boolean))].sort();

    body.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 class="text-lg font-bold text-slate-900">Rekap Capaian Karakter Siswa (${(students || []).length} Siswa)</h3>
            <p class="text-xs text-slate-500">Pantau perkembangan modul, aksi nyata tervalidasi, dan poin tiap kelas.</p>
          </div>
          <select id="filter-kelas-pantau" onchange="filterStudentRows()" class="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold bg-white">
            <option value="ALL">Semua Kelas</option>
            ${kelasList.map(kls => `<option value="${kls}">Kelas ${kls}</option>`).join('')}
          </select>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b-2 border-slate-200 text-xs font-extrabold uppercase text-slate-500">
                <th class="py-3 px-3">Nama Siswa</th>
                <th class="py-3 px-3">Kelas</th>
                <th class="py-3 px-3">Modul Dikerjakan</th>
                <th class="py-3 px-3">Aksi Tervalidasi</th>
                <th class="py-3 px-3">Total Poin</th>
              </tr>
            </thead>
            <tbody id="pantau-tbody" class="divide-y divide-slate-100 text-sm">
              ${(students || []).length === 0 ? '<tr><td colspan="5" class="py-6 text-center text-slate-500">Belum ada akun siswa yang terdaftar.</td></tr>' : (students || []).map(s => {
                const jCount = (allJejak || []).filter(j => j.user_id === s.id && j.status === 'disetujui').length;
                const pCount = (allProg || []).filter(p => p.user_id === s.id && (p.tahap_kenali || p.refleksi_simulasi)).length;
                return `
                  <tr data-kelas="${s.kelas}" class="hover:bg-sky-50/50">
                    <td class="py-3 px-3 font-bold text-slate-900">${s.nama_lengkap}</td>
                    <td class="py-3 px-3"><span class="px-2.5 py-0.5 rounded-md bg-sky-100 text-sky-800 font-bold text-xs">${s.kelas}</span></td>
                    <td class="py-3 px-3 font-semibold text-slate-700">${pCount} / 9 Karakter</td>
                    <td class="py-3 px-3 font-bold text-emerald-700">${jCount} Foto</td>
                    <td class="py-3 px-3 font-extrabold text-amber-600">⭐ ${s.total_poin || 0}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ==================== TAB 3: KELOLA KONTEN (YOUTUBE, SLIDE VIEWER, ARTIKEL FOTO & MISI) ====================
  else if (tabName === 'media') {
    body.innerHTML = `
      <div class="space-y-8">
        <!-- Form Tambah Konten Pengayaan -->
        <div class="p-6 rounded-3xl bg-sky-50/60 border border-sky-200 space-y-4">
          <h3 class="text-xl font-bold text-slate-900">✨ Tambah Konten Pengayaan ke Halaman Siswa</h3>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-extrabold text-slate-700 mb-1">Jenis Konten</label>
              <select id="media-jenis" onchange="toggleMediaFormFields()" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold bg-white">
                <option value="youtube">🎬 Video YouTube</option>
                <option value="slide">📊 Slide Presentasi (Canva / G-Slides / Flipbook)</option>
                <option value="artikel_gambar">📖 Artikel Teks + Gambar/Foto</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-extrabold text-slate-700 mb-1">Kategori Modul</label>
              <select id="media-tipe" onchange="updateMediaTargetOptions()" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold bg-white">
                <option value="nilai_dasar">4 Nilai Dasar</option>
                <option value="karakter">9 Karakter Utama</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-extrabold text-slate-700 mb-1">Target Modul</label>
              <select id="media-target" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold bg-white"></select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-extrabold text-slate-700 mb-1">Judul Konten / Materi</label>
            <input type="text" id="media-judul" placeholder="Contoh: Kisah Inspiratif Kejujuran Pelajar" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white" />
          </div>

          <!-- Input URL untuk YouTube atau Slide -->
          <div id="field-media-url">
            <label id="label-media-url" class="block text-xs font-extrabold text-slate-700 mb-1">Tautan Video YouTube</label>
            <input type="url" id="media-url" placeholder="https://youtu.be/..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white" />
          </div>

          <!-- Input Upload Foto untuk Artikel Bergambar -->
          <div id="field-media-image" class="hidden space-y-2 p-4 rounded-2xl bg-white border border-emerald-200">
            <label class="block text-xs font-extrabold text-emerald-800">🖼️ Unggah Foto / Gambar Ilustrasi (Opsional)</label>
            <input type="file" id="media-file-img" accept="image/*" class="text-sm text-slate-600" />
            <div class="text-xs text-slate-400">Atau tempel tautan gambar langsung:</div>
            <input type="url" id="media-img-url" placeholder="https://..." class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>

          <div>
            <label id="label-media-catatan" class="block text-xs font-extrabold text-slate-700 mb-1">Deskripsi / Penjelasan Materi untuk Siswa</label>
            <textarea id="media-catatan" rows="4" placeholder="Tuliskan penjelasan materi, cerita inspiratif, atau pertanyaan diskusi..." class="w-full p-3.5 rounded-xl border border-slate-300 text-sm bg-white"></textarea>
          </div>

          <button type="button" id="btn-save-media" onclick="saveNewMedia()" class="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold shadow">
            Simpan & Tampilkan di Halaman Siswa
          </button>
        </div>

        <!-- Daftar Konten Terpasang -->
        <div class="space-y-3">
          <h4 class="text-base font-bold text-slate-900">Daftar Konten Terpasang (${window.APP.mediaList.length})</h4>
          ${window.APP.mediaList.length === 0 ? '<p class="text-sm text-slate-500">Belum ada konten pengayaan yang ditambahkan.</p>' : `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${window.APP.mediaList.map(m => `
                <div class="p-4 rounded-2xl border border-slate-200 bg-white flex items-center justify-between gap-3">
                  <div class="min-w-0">
                    <span class="text-xs font-extrabold uppercase text-indigo-700">${m.jenis_media || 'media'} • ${m.target_tipe} (${m.target_kode})</span>
                    <div class="text-sm font-bold text-slate-900 truncate">${m.judul_media}</div>
                  </div>
                  <button type="button" onclick="deleteMedia('${m.id}')" class="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold shrink-0">Hapus</button>
                </div>
              `).join('')}
            </div>
          `}
        </div>

        <!-- Pengaturan Misi Periode Aktif -->
        <div class="p-6 rounded-3xl bg-amber-50/70 border border-amber-200 space-y-4">
          <h3 class="text-lg font-bold text-slate-900">📅 Atur Misi Periode Aktif</h3>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select id="new-misi-karakter" class="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold bg-white">
              <option value="religius">01. Religius</option><option value="jujur">02. Jujur</option><option value="disiplin">03. Disiplin</option>
              <option value="tangguh">04. Tangguh</option><option value="kritis">05. Kritis</option><option value="kreatif">06. Kreatif</option>
              <option value="kolaboratif">07. Kolaboratif</option><option value="komunikatif">08. Komunikatif</option><option value="nasionalis">09. Nasionalis</option>
            </select>
            <input type="number" id="new-misi-freq" value="2" min="1" max="7" placeholder="Target Aksi" class="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white" />
            <input type="number" id="new-misi-days" value="14" min="1" max="30" placeholder="Durasi (Hari)" class="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white" />
          </div>
          <input type="text" id="new-misi-judul" placeholder="Judul Tantangan Misi" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white" />
          <textarea id="new-misi-desc" rows="2" placeholder="Panduan fleksibel misi..." class="w-full p-3.5 rounded-xl border border-slate-300 text-sm bg-white"></textarea>
          <button type="button" onclick="createNewMission()" class="w-full py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-sm font-extrabold shadow">Terbitkan Misi Periode Baru</button>
        </div>
      </div>
    `;
    updateMediaTargetOptions();
  }
}

function toggleMediaFormFields() {
  const jenis = document.getElementById('media-jenis').value;
  const urlField = document.getElementById('field-media-url');
  const imgField = document.getElementById('field-media-image');
  const labelUrl = document.getElementById('label-media-url');

  if (jenis === 'artikel_gambar') {
    urlField.classList.add('hidden');
    imgField.classList.remove('hidden');
  } else {
    urlField.classList.remove('hidden');
    imgField.classList.add('hidden');
    labelUrl.textContent = jenis === 'slide'
      ? 'Tautan Slide (Canva / Google Slides / Heyzine Flipbook)'
      : 'Tautan Video YouTube';
  }
}

function filterStudentRows() {
  const val = document.getElementById('filter-kelas-pantau').value;
  document.querySelectorAll('#pantau-tbody tr').forEach(tr => {
    tr.classList.toggle('hidden', val !== 'ALL' && tr.dataset.kelas !== val);
  });
}

function updateMediaTargetOptions() {
  const tipe = document.getElementById('media-tipe').value;
  const targetEl = document.getElementById('media-target');
  targetEl.innerHTML = tipe === 'nilai_dasar'
    ? window.NILAI_DASAR.map(n => `<option value="${n.id}">${n.num}. ${n.nama}</option>`).join('')
    : window.KARAKTER_UTAMA.map(k => `<option value="${k.kode}">${k.num}. ${k.nama}</option>`).join('');
}

async function saveNewMedia() {
  const btn = document.getElementById('btn-save-media');
  const jenis = document.getElementById('media-jenis').value;
  const tipe = document.getElementById('media-tipe').value;
  const kode = document.getElementById('media-target').value;
  const judul = document.getElementById('media-judul').value.trim();
  const url = document.getElementById('media-url').value.trim();
  const catatan = document.getElementById('media-catatan').value.trim();

  if (!judul) return alert('Isi judul konten terlebih dahulu.');
  if (jenis !== 'artikel_gambar' && !url) return alert('Isi tautan YouTube atau Slide terlebih dahulu.');

  btn.disabled = true;
  btn.textContent = 'Menyimpan konten...';

  let finalGambarUrl = document.getElementById('media-img-url')?.value.trim() || '';
  const fileInput = document.getElementById('media-file-img');

  if (jenis === 'artikel_gambar' && fileInput && fileInput.files.length > 0) {
    const file = fileInput.files[0];
    const fileName = `materi_guru/${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
    const { error: upErr } = await window.sb.storage.from('jejak-karakter49').upload(fileName, file, { upsert: true });
    if (!upErr) {
      const { data: pub } = window.sb.storage.from('jejak-karakter49').getPublicUrl(fileName);
      finalGambarUrl = pub.publicUrl;
    }
  }

  const { error } = await window.sb.from('materi_media').insert({
    jenis_media: jenis,
    target_tipe: tipe,
    target_kode: kode,
    judul_media: judul,
    url_media: jenis === 'artikel_gambar' ? '#artikel' : url,
    gambar_url: finalGambarUrl,
    catatan_guru: catatan,
    created_by: window.APP.user.id
  });

  btn.disabled = false;
  btn.textContent = 'Simpan & Tampilkan di Halaman Siswa';

  if (error) return alert('Gagal menyimpan konten: ' + error.message);
  await loadUserData();
  switchGuruTab('media');
  alert('Konten pengayaan berhasil ditambahkan ke halaman siswa!');
}

async function deleteMedia(id) {
  if (!confirm('Hapus konten pembelajaran ini?')) return;
  const { error } = await window.sb.from('materi_media').delete().eq('id', id);
  if (error) return alert('Gagal menghapus: ' + error.message);
  await loadUserData();
  switchGuruTab('media');
}

async function verifyJejak(jejakId, studentId, currentPts, status) {
  const catatan = document.getElementById(`note-${jejakId}`).value.trim();
  await window.sb.from('jejak_karakter').update({
    status: status,
    catatan_validator: catatan || (status === 'disetujui' ? 'Aksi nyata terverifikasi.' : 'Foto belum sesuai panduan.'),
    validator_id: window.APP.user.id
  }).eq('id', jejakId);

  if (status === 'disetujui') {
    await window.sb.from('profiles').update({ total_poin: currentPts + 150 }).eq('id', studentId);
  }
  await loadUserData();
  switchGuruTab('validasi');
}

async function createNewMission() {
  const kode = document.getElementById('new-misi-karakter').value;
  const judul = document.getElementById('new-misi-judul').value.trim();
  const desc = document.getElementById('new-misi-desc').value.trim();
  const freq = parseInt(document.getElementById('new-misi-freq').value) || 2;
  const days = parseInt(document.getElementById('new-misi-days').value) || 14;
  if (!judul || !desc) return alert('Lengkapi judul dan deskripsi misi terlebih dahulu.');

  await window.sb.from('misi_periode').update({ aktif: false }).eq('aktif', true);
  const now = new Date();
  const end = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  await window.sb.from('misi_periode').insert({
    karakter_kode: kode, judul_misi: judul, deskripsi_misi: desc, target_frekuensi: freq,
    tanggal_mulai: now.toISOString(), tanggal_selesai: end.toISOString(), aktif: true
  });
  alert('Periode Misi Aktif berhasil diterbitkan!');
  await loadUserData();
}