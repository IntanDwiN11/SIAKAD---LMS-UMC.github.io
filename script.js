const STORAGE_KEY = 'siakad_lms_data_v1';
const STATE_ROW_ID = 'main_state';

// GANTI DUA NILAI DI BAWAH INI DENGAN MILIK PROYEK SUPABASE ANDA
const SUPABASE_URL = 'https://hexfbdahexygfwkbotgz.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhleGZiZGFoZXh5Z2Z3a2JvdGd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMTc4NjQsImV4cCI6MjExMTc5Mzg2NH0.MephjxGIjMdl4Pddi5R3iTjsXKiMpCzaHAaJ29gJtm4';

const defaultData = {
  currentRole: null,
  currentTab: 'dashboard',
  studentProfile: {
    nama: 'Intan Dwi Noviani',
    nim: '240511111',
    prodi: 'Teknik Informatika'
  },
  lecturerProfile: {
    nama: 'Dian Novianti.',
    nidn: '041117105',
    fakultas: 'Fakultas Teknik Komputer'
  },
  courses: [
    {
      id: 'MK01',
      kode: 'IF301',
      nama: 'Pemrograman Web Lanjut',
      sks: 3,
      semester: 'Ganjil 2026/2027',
      dosen: 'Dr. Siti Aminah, M.Kom.',
      deskripsi: 'Pengembangan aplikasi web modern menggunakan HTML5, CSS3, JavaScript, dan arsitektur REST API.'
    },
    {
      id: 'MK02',
      kode: 'IF302',
      nama: 'Basis Data Terdistribusi',
      sks: 3,
      semester: 'Ganjil 2026/2027',
      dosen: 'Dr. Siti Aminah, M.Kom.',
      deskripsi: 'Perancangan relasional, normalisasi tingkat lanjut, transaksi konkuren, dan replikasi data.'
    },
    {
      id: 'MK03',
      kode: 'IF305',
      nama: 'Rekayasa Perangkat Lunak',
      sks: 4,
      semester: 'Ganjil 2026/2027',
      dosen: 'Dr. Siti Aminah, M.Kom.',
      deskripsi: 'Siklus hidup pengembangan perangkat lunak (SDLC), Agile Scrum, UML, dan pengujian sistem.'
    }
  ],
  materials: [
    {
      id: 'MAT01',
      courseId: 'MK01',
      pertemuan: 1,
      judul: 'Pengenalan Arsitektur Web Modern & DOM',
      tipe: 'PDF Modul',
      ringkasan: 'Membahas cara kerja HTTP/HTTPS, rendering browser, dan manipulasi DOM dengan JavaScript.',
      tanggal: '2026-09-07',
      dibaca: true
    },
    {
      id: 'MAT02',
      courseId: 'MK01',
      pertemuan: 2,
      judul: 'Penyimpanan Sisi Klien (LocalStorage & SessionStorage)',
      tipe: 'Slide & Kode',
      ringkasan: 'Implementasi persistensi data lokal tanpa server menggunakan Web Storage API.',
      tanggal: '2026-09-14',
      dibaca: false
    },
    {
      id: 'MAT03',
      courseId: 'MK02',
      pertemuan: 1,
      judul: 'Desain ERD & Normalisasi 1NF hingga BCNF',
      tipe: 'PDF Modul',
      ringkasan: 'Studi kasus pemodelan entitas dan penghapusan anomali data pada sistem akademik.',
      tanggal: '2026-09-08',
      dibaca: true
    }
  ],
  assignments: [
    {
      id: 'TGS01',
      courseId: 'MK01',
      judul: 'Tugas 1: Laporan Praktikum Pemrograman Web',
      deskripsi: 'Unggah dokumen laporan praktikum (PDF/DOCX) lengkap dengan tangkapan layar hasil pengujian.',
      deadline: '2026-12-10',
      status: 'Dinilai',
      fileName: 'Laporan_Praktikum_Web_220101045.pdf',
      fileSize: '420 KB',
      fileType: 'application/pdf',
      fileDataUrl: '',
      catatan: 'Sudah dilengkapi pembahasan dan tangkapan layar.',
      submittedAt: '2026-12-01 14:20',
      nilai: 90,
      feedback: 'Struktur laporan rapi dan hasil pengujian jelas.'
    },
    {
      id: 'TGS02',
      courseId: 'MK02',
      judul: 'Tugas 2: Dokumen Perancangan ERD Sistem E-Learning',
      deskripsi: 'Unggah dokumen perancangan ERD (PDF/DOCX/ZIP) beserta penjelasan kardinalitas relasi.',
      deadline: '2026-12-15',
      status: 'Belum Dikumpulkan',
      fileName: '',
      fileSize: '',
      fileType: '',
      fileDataUrl: '',
      catatan: '',
      submittedAt: '',
      nilai: null,
      feedback: ''
    }
  ],
  grades: [
    { courseId: 'MK01', tugas: 90, uts: 85, uas: 88 },
    { courseId: 'MK02', tugas: 82, uts: 80, uas: 84 },
    { courseId: 'MK03', tugas: 88, uts: 86, uas: 90 }
  ],
  schedules: [
    { id: 'JDW01', courseId: 'MK01', hari: 'Senin', jam: '08:00 - 10:30', ruang: 'Lab Komputer 2' },
    { id: 'JDW02', courseId: 'MK02', hari: 'Rabu', jam: '10:30 - 13:00', ruang: 'Gedung B - R.304' },
    { id: 'JDW03', courseId: 'MK03', hari: 'Jumat', jam: '13:30 - 16:00', ruang: 'Gedung A - R.201' }
  ]
};

let appData = loadData();

function isSupabaseConfigured() {
  return (
    SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_URL.includes('YOUR-PROJECT-ID') &&
    !SUPABASE_ANON_KEY.includes('YOUR-SUPABASE-ANON-KEY')
  );
}

function sanitizePayloadForCloud(data) {
  const copy = structuredClone(data);
  // Hindari payload JSON raksasa jika dokumen yang diunggah sangat besar
  copy.assignments.forEach(item => {
    if (item.fileDataUrl && item.fileDataUrl.length > 1500000) {
      item.fileDataUrl = '';
    }
  });
  return copy;
}

async function syncFromCloud() {
  if (!isSupabaseConfigured()) return;
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/lms_state?id=eq.${encodeURIComponent(STATE_ROW_ID)}&select=payload`,
      {
        method: 'GET',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          Accept: 'application/json',
        },
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errText}`);
    }

    const rows = await response.json();
    if (Array.isArray(rows) && rows.length > 0 && rows[0].payload) {
      appData = { ...structuredClone(defaultData), ...rows[0].payload };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
      if (appData.currentRole) {
        renderApp();
      }
    }
  } catch (err) {
    console.warn('Gagal memuat data dari Supabase, memakai data lokal:', err);
  }
}

async function syncToCloud(data) {
  if (!isSupabaseConfigured()) return;
  try {
    const endpoint = `${SUPABASE_URL}/rest/v1/lms_state?on_conflict=id`;
    await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify([
        {
          id: STATE_ROW_ID,
          payload: sanitizePayloadForCloud(data),
          updated_at: new Date().toISOString()
        }
      ])
    });
  } catch (err) {
    console.warn('Gagal menyimpan perubahan ke Supabase:', err);
  }
}

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : structuredClone(defaultData);
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  } catch (err) {
    const fallback = structuredClone(appData);
    fallback.assignments.forEach(a => {
      a.fileDataUrl = '';
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
  }
  syncToCloud(appData);
}

const menus = {
  mahasiswa: [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'matakuliah', label: 'Mata Kuliah' },
    { id: 'materi', label: 'Materi Kuliah' },
    { id: 'tugas', label: 'Tugas & Penilaian' },
    { id: 'nilai', label: 'Nilai' },
    { id: 'jadwal', label: 'Jadwal Kuliah' },
    { id: 'profil', label: 'Profil Saya' }
  ],
  dosen: [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'matakuliah', label: 'Mata Kuliah' },
    { id: 'materi', label: 'Materi Kuliah' },
    { id: 'tugas', label: 'Tugas & Penilaian' },
    { id: 'nilai', label: 'Nilai' },
    { id: 'jadwal', label: 'Jadwal Kuliah' }
  ]
};

document.getElementById('role-select').addEventListener('change', (e) => {
  const userField = document.getElementById('username-input');
  userField.value = e.target.value === 'mahasiswa'
    ? 'budi.220101045@kampus.ac.id'
    : 'siti.aminah@kampus.ac.id';
});

document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const role = document.getElementById('role-select').value;
  quickLogin(role);
});

function quickLogin(role) {
  appData.currentRole = role;
  appData.currentTab = 'dashboard';
  saveData();
  renderApp();
}

function switchRole() {
  appData.currentRole = appData.currentRole === 'mahasiswa' ? 'dosen' : 'mahasiswa';
  appData.currentTab = 'dashboard';
  saveData();
  renderApp();
}

function logout() {
  appData.currentRole = null;
  saveData();
  document.getElementById('app-screen').classList.add('hidden');
  document.getElementById('login-screen').classList.remove('hidden');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

function setTab(tabId) {
  appData.currentTab = tabId;
  saveData();
  document.getElementById('sidebar').classList.remove('open');
  renderApp();
}

function renderApp() {
  if (!appData.currentRole) return;

  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('app-screen').classList.remove('hidden');

  const isMhs = appData.currentRole === 'mahasiswa';
  const roleBadge = document.getElementById('role-badge');
  roleBadge.textContent = isMhs ? 'Mahasiswa' : 'Dosen';
  roleBadge.className = `badge ${isMhs ? 'badge-blue' : 'badge-green'}`;

  if (isMhs) {
    const p = appData.studentProfile;
    document.getElementById('topbar-name').textContent = p.nama;
    document.getElementById('topbar-meta').textContent = `${p.nim} • ${p.prodi}`;
    document.getElementById('user-avatar').textContent = getInitials(p.nama);
  } else {
    const d = appData.lecturerProfile;
    document.getElementById('topbar-name').textContent = d.nama;
    document.getElementById('topbar-meta').textContent = `NIDN ${d.nidn} • ${d.fakultas}`;
    document.getElementById('user-avatar').textContent = getInitials(d.nama);
  }

  const nav = document.getElementById('sidebar-nav');
  const currentMenu = menus[appData.currentRole];
  nav.innerHTML = currentMenu.map(item => `
    <button class="nav-item ${appData.currentTab === item.id ? 'active' : ''}" onclick="setTab('${item.id}')">
      ${item.label}
    </button>
  `).join('');

  const activeObj = currentMenu.find(m => m.id === appData.currentTab) || currentMenu[0];
  document.getElementById('page-title').textContent = activeObj.label;

  renderTabContent();
}

function renderTabContent() {
  const container = document.getElementById('main-content');
  const role = appData.currentRole;
  const tab = appData.currentTab;

  if (tab === 'dashboard') renderDashboard(container, role);
  else if (tab === 'matakuliah') renderMataKuliah(container, role);
  else if (tab === 'materi') renderMateri(container, role);
  else if (tab === 'tugas') renderTugas(container, role);
  else if (tab === 'nilai') renderNilai(container, role);
  else if (tab === 'jadwal') renderJadwal(container, role);
  else if (tab === 'profil' && role === 'mahasiswa') renderProfilMahasiswa(container);
}

function renderDashboard(container, role) {
  const totalSKS = appData.courses.reduce((sum, c) => sum + Number(c.sks), 0);
  const pendingTugas = appData.assignments.filter(t => t.status === 'Belum Dikumpulkan').length;
  const submittedTugas = appData.assignments.filter(t => t.status !== 'Belum Dikumpulkan').length;

  if (role === 'mahasiswa') {
    const p = appData.studentProfile;
    const ipk = calculateIPK();
    container.innerHTML = `
      <div class="card" style="margin-bottom:20px; border-left: 4px solid var(--primary);">
        <h3>Selamat Datang, ${p.nama}!</h3>
        <p style="color:var(--muted); font-size:14px; margin-top:4px;">
          NIM: <strong>${p.nim}</strong> | Program Studi: <strong>${p.prodi}</strong> | Semester Aktif: <strong>Ganjil 2026/2027</strong>
        </p>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Mata Kuliah Diambil</div>
          <div class="stat-value">${appData.courses.length} MK</div>
          <div class="stat-sub">Total ${totalSKS} SKS aktif</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Materi Tersedia</div>
          <div class="stat-value">${appData.materials.length} Modul</div>
          <div class="stat-sub">Siap dipelajari</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Tugas Belum Dikumpulkan</div>
          <div class="stat-value">${pendingTugas} Tugas</div>
          <div class="stat-sub">Segera cek tenggat waktu</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Indeks Prestasi (IPK)</div>
          <div class="stat-value">${ipk}</div>
          <div class="stat-sub">Skala 4.00</div>
        </div>
      </div>

      <div class="section-header">
        <h4>Jadwal Kuliah Minggu Ini</h4>
        <button class="btn btn-outline btn-sm" onclick="setTab('jadwal')">Lihat Semua</button>
      </div>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr><th>Hari</th><th>Jam</th><th>Mata Kuliah</th><th>Ruangan</th></tr>
          </thead>
          <tbody>
            ${appData.schedules.map(j => `
              <tr>
                <td><strong>${j.hari}</strong></td>
                <td>${j.jam}</td>
                <td>${getCourseName(j.courseId)}</td>
                <td><span class="badge badge-blue">${j.ruang}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="card" style="margin-bottom:20px; border-left: 4px solid var(--success); display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
        <div>
          <h3>Selamat Mengajar, ${appData.lecturerProfile.nama}</h3>
          <p style="color:var(--muted); font-size:14px; margin-top:4px;">
            NIDN: <strong>${appData.lecturerProfile.nidn}</strong> • ${appData.lecturerProfile.fakultas}
          </p>
        </div>
        <button class="btn btn-outline btn-sm" onclick="openEditLecturerModal()">Edit Profil Dosen</button>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Mata Kuliah Diampu</div>
          <div class="stat-value">${appData.courses.length} Kelas</div>
          <div class="stat-sub">Total ${totalSKS} SKS</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Modul Diunggah</div>
          <div class="stat-value">${appData.materials.length} Materi</div>
          <div class="stat-sub">Tersinkron ke mahasiswa</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Tugas Masuk / Dinilai</div>
          <div class="stat-value">${submittedTugas} / ${appData.assignments.length}</div>
          <div class="stat-sub">Mahasiswa: ${appData.studentProfile.nama}</div>
        </div>
      </div>

      <div class="section-header">
        <h4>Aksi Cepat Dosen</h4>
      </div>
      <div class="cards-grid">
        <div class="card">
          <h4>+ Tambah Materi Kuliah</h4>
          <p style="font-size:13.5px; color:var(--muted); margin:8px 0 14px;">Unggah modul pertemuan baru agar langsung muncul di dashboard mahasiswa.</p>
          <button class="btn btn-primary btn-sm" onclick="openAddMaterialModal()">Buat Materi Baru</button>
        </div>
        <div class="card">
          <h4>+ Buat Tugas Perkuliahan</h4>
          <p style="font-size:13.5px; color:var(--muted); margin:8px 0 14px;">Berikan instruksi tugas dan tenggat pengumpulan dokumen kepada mahasiswa.</p>
          <button class="btn btn-primary btn-sm" onclick="openAddAssignmentModal()">Buat Tugas Baru</button>
        </div>
      </div>
    `;
  }
}

function openEditLecturerModal() {
  const d = appData.lecturerProfile;
  openModal('Edit Profil & Nama Dosen', `
    <form onsubmit="handleUpdateLecturerProfile(event)">
      <div class="form-group">
        <label for="dsn-nama">Nama Lengkap & Gelar Dosen</label>
        <input type="text" id="dsn-nama" value="${d.nama}" required />
      </div>
      <div class="form-group">
        <label for="dsn-nidn">NIDN</label>
        <input type="text" id="dsn-nidn" value="${d.nidn}" required />
      </div>
      <div class="form-group">
        <label for="dsn-fakultas">Fakultas / Program Studi</label>
        <input type="text" id="dsn-fakultas" value="${d.fakultas}" required />
      </div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Perubahan</button>
    </form>
  `);
}

function handleUpdateLecturerProfile(e) {
  e.preventDefault();
  const oldName = appData.lecturerProfile.nama;
  const newName = document.getElementById('dsn-nama').value.trim();

  appData.lecturerProfile.nama = newName;
  appData.lecturerProfile.nidn = document.getElementById('dsn-nidn').value.trim();
  appData.lecturerProfile.fakultas = document.getElementById('dsn-fakultas').value.trim();

  appData.courses.forEach(mk => {
    if (mk.dosen === oldName) {
      mk.dosen = newName;
    }
  });

  saveData();
  closeModal();
  renderApp();
}

function renderMataKuliah(container, role) {
  container.innerHTML = `
    <div class="section-header">
      <h4>Daftar Mata Kuliah (${appData.courses.length})</h4>
      ${role === 'dosen' ? `<button class="btn btn-primary btn-sm" onclick="openAddCourseModal()">+ Tambah Mata Kuliah</button>` : ''}
    </div>

    ${appData.courses.length === 0 ? `
      <div class="card" style="text-align:center; padding:32px; color:var(--muted);">
        Belum ada mata kuliah yang terdaftar.
      </div>
    ` : `
      <div class="cards-grid">
        ${appData.courses.map(mk => `
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span class="badge badge-blue">${mk.kode}</span>
              <span style="font-size:12.5px; font-weight:600; color:var(--muted);">${mk.sks} SKS</span>
            </div>
            <h4 style="margin-bottom:6px;">${mk.nama}</h4>
            <p style="font-size:13.5px; color:var(--muted); margin-bottom:12px;">${mk.deskripsi}</p>
            <div style="font-size:12.5px; color:var(--text); padding-top:10px; border-top:1px solid var(--border);">
              Dosen: <strong>${mk.dosen}</strong>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:14px;">
              <button class="btn btn-outline btn-sm" onclick="setTab('materi')">Materi</button>
              <button class="btn btn-outline btn-sm" onclick="setTab('tugas')">Tugas</button>
              ${role === 'dosen' ? `
                <button class="btn btn-outline btn-sm" onclick="openEditCourseModal('${mk.id}')">Edit</button>
                <button class="btn btn-sm" style="background:#fee2e2; color:#b91c1c;" onclick="deleteCourse('${mk.id}')">Hapus</button>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `}
  `;
}

function openAddCourseModal() {
  openModal('Tambah Mata Kuliah Baru', `
    <form onsubmit="handleAddCourse(event)">
      <div class="form-group">
        <label>Kode Mata Kuliah</label>
        <input type="text" id="mk-kode" placeholder="Contoh: IF401" required />
      </div>
      <div class="form-group">
        <label>Nama Mata Kuliah</label>
        <input type="text" id="mk-nama" placeholder="Contoh: Kecerdasan Buatan" required />
      </div>
      <div class="form-group">
        <label>Jumlah SKS</label>
        <input type="number" id="mk-sks" min="1" max="6" value="3" required />
      </div>
      <div class="form-group">
        <label>Deskripsi Singkat</label>
        <textarea id="mk-desc" rows="3" required></textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Mata Kuliah</button>
    </form>
  `);
}

function handleAddCourse(e) {
  e.preventDefault();
  const newId = 'MK' + Date.now();
  appData.courses.push({
    id: newId,
    kode: document.getElementById('mk-kode').value.trim(),
    nama: document.getElementById('mk-nama').value.trim(),
    sks: Number(document.getElementById('mk-sks').value),
    semester: 'Ganjil 2026/2027',
    dosen: appData.lecturerProfile.nama,
    deskripsi: document.getElementById('mk-desc').value.trim()
  });
  appData.grades.push({ courseId: newId, tugas: 0, uts: 0, uas: 0 });
  saveData();
  closeModal();
  renderTabContent();
}

function openEditCourseModal(courseId) {
  const mk = appData.courses.find(c => c.id === courseId);
  if (!mk) return;

  openModal('Edit Mata Kuliah', `
    <form onsubmit="handleEditCourse(event, '${courseId}')">
      <div class="form-group">
        <label>Kode Mata Kuliah</label>
        <input type="text" id="edit-mk-kode" value="${mk.kode}" required />
      </div>
      <div class="form-group">
        <label>Nama Mata Kuliah</label>
        <input type="text" id="edit-mk-nama" value="${mk.nama}" required />
      </div>
      <div class="form-group">
        <label>Jumlah SKS</label>
        <input type="number" id="edit-mk-sks" min="1" max="6" value="${mk.sks}" required />
      </div>
      <div class="form-group">
        <label>Nama Dosen Pengampu</label>
        <input type="text" id="edit-mk-dosen" value="${mk.dosen}" required />
      </div>
      <div class="form-group">
        <label>Deskripsi Singkat</label>
        <textarea id="edit-mk-desc" rows="3" required>${mk.deskripsi}</textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Perubahan</button>
    </form>
  `);
}

function handleEditCourse(e, courseId) {
  e.preventDefault();
  const mk = appData.courses.find(c => c.id === courseId);
  if (!mk) return;

  mk.kode = document.getElementById('edit-mk-kode').value.trim();
  mk.nama = document.getElementById('edit-mk-nama').value.trim();
  mk.sks = Number(document.getElementById('edit-mk-sks').value);
  mk.dosen = document.getElementById('edit-mk-dosen').value.trim();
  mk.deskripsi = document.getElementById('edit-mk-desc').value.trim();

  saveData();
  closeModal();
  renderTabContent();
}

function deleteCourse(courseId) {
  const mk = appData.courses.find(c => c.id === courseId);
  if (!mk) return;

  const yakin = confirm(`Hapus mata kuliah "${mk.kode} - ${mk.nama}" beserta materi, tugas, nilai, dan jadwal terkait?`);
  if (!yakin) return;

  appData.courses = appData.courses.filter(c => c.id !== courseId);
  appData.materials = appData.materials.filter(m => m.courseId !== courseId);
  appData.assignments = appData.assignments.filter(a => a.courseId !== courseId);
  appData.grades = appData.grades.filter(g => g.courseId !== courseId);
  appData.schedules = appData.schedules.filter(s => s.courseId !== courseId);

  saveData();
  renderTabContent();
}

function renderMateri(container, role) {
  container.innerHTML = `
    <div class="section-header">
      <h4>Modul & Materi Pembelajaran (${appData.materials.length})</h4>
      ${role === 'dosen' ? `<button class="btn btn-primary btn-sm" onclick="openAddMaterialModal()">+ Unggah Materi</button>` : ''}
    </div>

    <div class="cards-grid">
      ${appData.materials.map(mat => `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span class="badge badge-blue">Pertemuan ${mat.pertemuan}</span>
            <span class="badge ${mat.dibaca ? 'badge-green' : 'badge-yellow'}">
              ${mat.dibaca ? 'Sudah Dibaca' : 'Materi Baru'}
            </span>
          </div>
          <div style="font-size:12px; color:var(--primary); font-weight:600; margin-bottom:4px;">
            ${getCourseName(mat.courseId)}
          </div>
          <h4 style="margin-bottom:8px;">${mat.judul}</h4>
          <p style="font-size:13.5px; color:var(--muted); margin-bottom:14px;">${mat.ringkasan}</p>
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px; color:var(--muted);">
            <span>${mat.tipe} • ${mat.tanggal}</span>
            ${role === 'mahasiswa'
              ? `<button class="btn btn-outline btn-sm" onclick="toggleReadMaterial('${mat.id}')">
                  ${mat.dibaca ? 'Tandai Belum Dibaca' : 'Tandai Sudah Dibaca'}
                 </button>`
              : `<button class="btn btn-outline btn-sm" onclick="deleteMaterial('${mat.id}')">Hapus</button>`
            }
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function toggleReadMaterial(id) {
  const item = appData.materials.find(m => m.id === id);
  if (item) {
    item.dibaca = !item.dibaca;
    saveData();
    renderTabContent();
  }
}

function deleteMaterial(id) {
  appData.materials = appData.materials.filter(m => m.id !== id);
  saveData();
  renderTabContent();
}

function openAddMaterialModal() {
  if (appData.courses.length === 0) {
    alert('Tambahkan mata kuliah terlebih dahulu sebelum mengunggah materi.');
    return;
  }
  openModal('Unggah Materi Kuliah Baru', `
    <form onsubmit="handleAddMaterial(event)">
      <div class="form-group">
        <label>Pilih Mata Kuliah</label>
        <select id="mat-course" required>
          ${appData.courses.map(c => `<option value="${c.id}">${c.kode} - ${c.nama}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>Pertemuan Ke-</label>
        <input type="number" id="mat-pertemuan" min="1" max="16" value="3" required />
      </div>
      <div class="form-group">
        <label>Judul Materi</label>
        <input type="text" id="mat-judul" placeholder="Contoh: Pengenalan REST API & Fetch" required />
      </div>
      <div class="form-group">
        <label>Jenis Berkas</label>
        <select id="mat-tipe">
          <option value="PDF Modul">PDF Modul</option>
          <option value="Slide Presentasi">Slide Presentasi</option>
          <option value="Video & Kode">Video & Kode</option>
        </select>
      </div>
      <div class="form-group">
        <label>Ringkasan Materi</label>
        <textarea id="mat-ringkasan" rows="3" required></textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Publikasikan Materi</button>
    </form>
  `);
}

function handleAddMaterial(e) {
  e.preventDefault();
  appData.materials.unshift({
    id: 'MAT' + Date.now(),
    courseId: document.getElementById('mat-course').value,
    pertemuan: Number(document.getElementById('mat-pertemuan').value),
    judul: document.getElementById('mat-judul').value,
    tipe: document.getElementById('mat-tipe').value,
    ringkasan: document.getElementById('mat-ringkasan').value,
    tanggal: new Date().toISOString().split('T')[0],
    dibaca: false
  });
  saveData();
  closeModal();
  renderTabContent();
}

function renderTugas(container, role) {
  container.innerHTML = `
    <div class="section-header">
      <h4>Daftar Tugas & Pengumpulan Dokumen (${appData.assignments.length})</h4>
      ${role === 'dosen' ? `<button class="btn btn-primary btn-sm" onclick="openAddAssignmentModal()">+ Buat Tugas Baru</button>` : ''}
    </div>

    <div style="display:flex; flex-direction:column; gap:16px;">
      ${appData.assignments.map(tgs => {
        let badgeClass = 'badge-yellow';
        if (tgs.status === 'Dikumpulkan') badgeClass = 'badge-blue';
        if (tgs.status === 'Dinilai') badgeClass = 'badge-green';

        return `
          <div class="card">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:10px; margin-bottom:8px;">
              <div>
                <span style="font-size:12px; font-weight:700; color:var(--primary);">${getCourseName(tgs.courseId)}</span>
                <h4 style="margin-top:2px;">${tgs.judul}</h4>
              </div>
              <div style="text-align:right;">
                <span class="badge ${badgeClass}">${tgs.status}</span>
                <div style="font-size:12px; color:var(--muted); margin-top:4px;">Tenggat: ${tgs.deadline}</div>
              </div>
            </div>

            <p style="font-size:14px; color:var(--text); margin-bottom:12px;">${tgs.deskripsi}</p>

            ${tgs.fileName ? `
              <div style="background:#f8fafc; padding:12px; border-radius:8px; border:1px solid var(--border); font-size:13px; margin-bottom:12px;">
                <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
                  <div>
                    <strong>Dokumen Terkumpul:</strong> ${tgs.fileName}
                    <span style="color:var(--muted);">(${tgs.fileSize || 'Dokumen'})</span>
                  </div>
                  ${tgs.fileDataUrl ? `
                    <a href="${tgs.fileDataUrl}" download="${tgs.fileName}" class="btn btn-outline btn-sm">
                      Unduh Dokumen
                    </a>
                  ` : ''}
                </div>
                ${tgs.catatan ? `<div style="margin-top:6px; color:var(--text);">Catatan: ${tgs.catatan}</div>` : ''}
                <div style="color:var(--muted); font-size:11.5px; margin-top:4px;">Dikumpulkan pada: ${tgs.submittedAt}</div>
              </div>
            ` : ''}

            ${tgs.nilai !== null ? `
              <div style="background:#f0fdf4; padding:12px; border-radius:8px; border:1px solid #bbf7d0; font-size:13.5px; margin-bottom:12px;">
                <strong>Nilai: ${tgs.nilai} / 100</strong> • Umpan Balik Dosen: <em>"${tgs.feedback || 'Bagus, pertahankan.'}"</em>
              </div>
            ` : ''}

            <div>
              ${role === 'mahasiswa'
                ? `<button class="btn btn-primary btn-sm" onclick="openSubmitAssignmentModal('${tgs.id}')">
                    ${tgs.status === 'Belum Dikumpulkan' ? 'Unggah Dokumen Tugas' : 'Ganti Dokumen Tugas'}
                   </button>`
                : `<button class="btn btn-primary btn-sm" onclick="openGradeAssignmentModal('${tgs.id}')">
                    Beri Nilai & Komentar
                   </button>`
              }
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function openAddAssignmentModal() {
  if (appData.courses.length === 0) {
    alert('Tambahkan mata kuliah terlebih dahulu sebelum membuat tugas.');
    return;
  }
  openModal('Buat Tugas Baru (Pengumpulan Dokumen)', `
    <form onsubmit="handleAddAssignment(event)">
      <div class="form-group">
        <label>Mata Kuliah</label>
        <select id="tgs-course" required>
          ${appData.courses.map(c => `<option value="${c.id}">${c.kode} - ${c.nama}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>Judul Tugas</label>
        <input type="text" id="tgs-judul" placeholder="Contoh: Tugas 3 - Laporan Analisis Sistem" required />
      </div>
      <div class="form-group">
        <label>Instruksi Dokumen Tugas</label>
        <textarea id="tgs-desc" rows="3" placeholder="Jelaskan format dokumen yang harus diunggah mahasiswa (misal: PDF/DOCX)..." required></textarea>
      </div>
      <div class="form-group">
        <label>Tenggat Pengumpulan</label>
        <input type="date" id="tgs-deadline" required />
      </div>
      <button type="submit" class="btn btn-primary btn-block">Terbitkan Tugas</button>
    </form>
  `);
}

function handleAddAssignment(e) {
  e.preventDefault();
  appData.assignments.unshift({
    id: 'TGS' + Date.now(),
    courseId: document.getElementById('tgs-course').value,
    judul: document.getElementById('tgs-judul').value.trim(),
    deskripsi: document.getElementById('tgs-desc').value.trim(),
    deadline: document.getElementById('tgs-deadline').value,
    status: 'Belum Dikumpulkan',
    fileName: '',
    fileSize: '',
    fileType: '',
    fileDataUrl: '',
    catatan: '',
    submittedAt: '',
    nilai: null,
    feedback: ''
  });
  saveData();
  closeModal();
  renderTabContent();
}

function openSubmitAssignmentModal(id) {
  const tgs = appData.assignments.find(t => t.id === id);
  openModal(`Unggah Dokumen: ${tgs.judul}`, `
    <form onsubmit="handleSubmitAssignment(event, '${id}')">
      <div class="form-group">
        <label for="sub-doc">Pilih Dokumen Tugas (PDF, DOC, DOCX, PPT, PPTX, ZIP, TXT)</label>
        <input
          type="file"
          id="sub-doc"
          accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,.rar,.txt"
          ${tgs.fileName ? '' : 'required'}
        />
        ${tgs.fileName ? `<small style="color:var(--muted); display:block; margin-top:6px;">Dokumen saat ini: <strong>${tgs.fileName}</strong></small>` : ''}
      </div>
      <div class="form-group">
        <label for="sub-note">Catatan Dokumen (Opsional)</label>
        <textarea id="sub-note" rows="3" placeholder="Tambahkan catatan singkat mengenai dokumen yang diunggah...">${tgs.catatan || ''}</textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Kirim Dokumen Tugas</button>
    </form>
  `);
}

function handleSubmitAssignment(e, id) {
  e.preventDefault();
  const tgs = appData.assignments.find(t => t.id === id);
  const fileInput = document.getElementById('sub-doc');
  const noteText = document.getElementById('sub-note').value.trim();
  const file = fileInput.files[0];

  if (!file && !tgs.fileName) {
    alert('Silakan pilih dokumen tugas terlebih dahulu.');
    return;
  }

  const finalizeSave = (fileName, fileSize, fileType, fileDataUrl) => {
    tgs.fileName = fileName;
    tgs.fileSize = fileSize;
    tgs.fileType = fileType;
    tgs.fileDataUrl = fileDataUrl;
    tgs.catatan = noteText;
    tgs.submittedAt = new Date().toLocaleString('id-ID');
    if (tgs.status === 'Belum Dikumpulkan') {
      tgs.status = 'Dikumpulkan';
    }
    saveData();
    closeModal();
    renderTabContent();
  };

  if (file) {
    const sizeKB = Math.max(1, Math.round(file.size / 1024));
    const sizeLabel = sizeKB >= 1024 ? `${(sizeKB / 1024).toFixed(2)} MB` : `${sizeKB} KB`;

    if (file.size <= 2 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => finalizeSave(file.name, sizeLabel, file.type, reader.result);
      reader.readAsDataURL(file);
    } else {
      finalizeSave(file.name, sizeLabel, file.type, '');
      alert('Dokumen tercatat. Karena ukuran melebihi 2 MB, dokumen disimpan sebagai catatan berkas.');
    }
  } else {
    finalizeSave(tgs.fileName, tgs.fileSize, tgs.fileType, tgs.fileDataUrl);
  }
}

function openGradeAssignmentModal(id) {
  const tgs = appData.assignments.find(t => t.id === id);
  openModal(`Penilaian Dokumen: ${tgs.judul}`, `
    <form onsubmit="handleGradeAssignment(event, '${id}')">
      <div class="form-group">
        <label>Nilai Tugas (0 - 100)</label>
        <input type="number" id="grade-score" min="0" max="100" value="${tgs.nilai ?? 85}" required />
      </div>
      <div class="form-group">
        <label>Umpan Balik / Catatan Dosen</label>
        <textarea id="grade-feedback" rows="3" placeholder="Tuliskan evaluasi atas dokumen mahasiswa...">${tgs.feedback}</textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Penilaian</button>
    </form>
  `);
}

function handleGradeAssignment(e, id) {
  e.preventDefault();
  const tgs = appData.assignments.find(t => t.id === id);
  tgs.nilai = Number(document.getElementById('grade-score').value);
  tgs.feedback = document.getElementById('grade-feedback').value.trim();
  tgs.status = 'Dinilai';
  saveData();
  closeModal();
  renderTabContent();
}

function renderNilai(container, role) {
  const ipk = calculateIPK();
  container.innerHTML = `
    <div class="section-header">
      <div>
        <h4>${role === 'mahasiswa' ? 'Kartu Hasil Studi (KHS)' : 'Rekapitulasi Nilai Mahasiswa'}</h4>
        <p style="font-size:13px; color:var(--muted);">
          Mahasiswa: <strong>${appData.studentProfile.nama}</strong> (${appData.studentProfile.nim}) • IPK: <strong>${ipk}</strong>
        </p>
      </div>
    </div>

    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Kode</th>
            <th>Mata Kuliah</th>
            <th>SKS</th>
            <th>Tugas (30%)</th>
            <th>UTS (30%)</th>
            <th>UAS (40%)</th>
            <th>Nilai Akhir</th>
            <th>Grade</th>
            ${role === 'dosen' ? '<th>Aksi</th>' : ''}
          </tr>
        </thead>
        <tbody>
          ${appData.courses.map(mk => {
            const g = appData.grades.find(item => item.courseId === mk.id) || { tugas: 0, uts: 0, uas: 0 };
            const akhir = (g.tugas * 0.3 + g.uts * 0.3 + g.uas * 0.4).toFixed(1);
            const huruf = getGradeLetter(akhir);
            return `
              <tr>
                <td><strong>${mk.kode}</strong></td>
                <td>${mk.nama}</td>
                <td>${mk.sks}</td>
                <td>${g.tugas}</td>
                <td>${g.uts}</td>
                <td>${g.uas}</td>
                <td><strong>${akhir}</strong></td>
                <td><span class="badge ${huruf === 'A' || huruf === 'B' ? 'badge-green' : 'badge-yellow'}">${huruf}</span></td>
                ${role === 'dosen'
                  ? `<td><button class="btn btn-outline btn-sm" onclick="openEditGradeModal('${mk.id}')">Input Nilai</button></td>`
                  : ''
                }
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function openEditGradeModal(courseId) {
  const g = appData.grades.find(item => item.courseId === courseId) || { courseId, tugas: 0, uts: 0, uas: 0 };
  openModal(`Input Nilai - ${getCourseName(courseId)}`, `
    <form onsubmit="handleSaveGrade(event, '${courseId}')">
      <div class="form-group">
        <label>Nilai Tugas (0-100)</label>
        <input type="number" id="in-tugas" min="0" max="100" value="${g.tugas}" required />
      </div>
      <div class="form-group">
        <label>Nilai UTS (0-100)</label>
        <input type="number" id="in-uts" min="0" max="100" value="${g.uts}" required />
      </div>
      <div class="form-group">
        <label>Nilai UAS (0-100)</label>
        <input type="number" id="in-uas" min="0" max="100" value="${g.uas}" required />
      </div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Nilai</button>
    </form>
  `);
}

function handleSaveGrade(e, courseId) {
  e.preventDefault();
  let g = appData.grades.find(item => item.courseId === courseId);
  if (!g) {
    g = { courseId };
    appData.grades.push(g);
  }
  g.tugas = Number(document.getElementById('in-tugas').value);
  g.uts = Number(document.getElementById('in-uts').value);
  g.uas = Number(document.getElementById('in-uas').value);
  saveData();
  closeModal();
  renderTabContent();
}

function renderJadwal(container, role) {
  container.innerHTML = `
    <div class="section-header">
      <h4>Jadwal Perkuliahan Mingguan</h4>
      ${role === 'dosen' ? `<button class="btn btn-primary btn-sm" onclick="openAddScheduleModal()">+ Tambah Jadwal</button>` : ''}
    </div>

    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Hari</th>
            <th>Waktu</th>
            <th>Mata Kuliah</th>
            <th>Dosen Pengampu</th>
            <th>Ruangan / Kelas</th>
          </tr>
        </thead>
        <tbody>
          ${appData.schedules.map(j => {
            const mk = appData.courses.find(c => c.id === j.courseId);
            return `
              <tr>
                <td><strong>${j.hari}</strong></td>
                <td>${j.jam}</td>
                <td>${getCourseName(j.courseId)}</td>
                <td>${mk ? mk.dosen : appData.lecturerProfile.nama}</td>
                <td><span class="badge badge-blue">${j.ruang}</span></td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function openAddScheduleModal() {
  if (appData.courses.length === 0) {
    alert('Tambahkan mata kuliah terlebih dahulu sebelum menambah jadwal.');
    return;
  }
  openModal('Tambah Jadwal Kuliah', `
    <form onsubmit="handleAddSchedule(event)">
      <div class="form-group">
        <label>Mata Kuliah</label>
        <select id="jdw-course" required>
          ${appData.courses.map(c => `<option value="${c.id}">${c.kode} - ${c.nama}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>Hari</label>
        <select id="jdw-hari">
          <option>Senin</option><option>Selasa</option><option>Rabu</option>
          <option>Kamis</option><option>Jumat</option><option>Sabtu</option>
        </select>
      </div>
      <div class="form-group">
        <label>Jam Perkuliahan</label>
        <input type="text" id="jdw-jam" placeholder="Contoh: 08:00 - 10:30" required />
      </div>
      <div class="form-group">
        <label>Ruangan / Tautan Online</label>
        <input type="text" id="jdw-ruang" placeholder="Contoh: Lab Komputer 1" required />
      </div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Jadwal</button>
    </form>
  `);
}

function handleAddSchedule(e) {
  e.preventDefault();
  appData.schedules.push({
    id: 'JDW' + Date.now(),
    courseId: document.getElementById('jdw-course').value,
    hari: document.getElementById('jdw-hari').value,
    jam: document.getElementById('jdw-jam').value,
    ruang: document.getElementById('jdw-ruang').value
  });
  saveData();
  closeModal();
  renderTabContent();
}

function renderProfilMahasiswa(container) {
  const p = appData.studentProfile;
  container.innerHTML = `
    <div class="card" style="max-width:600px;">
      <div style="display:flex; align-items:center; gap:16px; margin-bottom:20px; padding-bottom:16px; border-bottom:1px solid var(--border);">
        <div class="avatar" style="width:60px; height:60px; font-size:22px;">${getInitials(p.nama)}</div>
        <div>
          <h3>${p.nama}</h3>
          <p style="color:var(--muted); font-size:14px;">Mahasiswa Aktif • ${p.prodi}</p>
        </div>
      </div>

      <form onsubmit="handleUpdateStudentProfile(event)">
        <div class="form-group">
          <label for="prof-nama">Nama Lengkap</label>
          <input type="text" id="prof-nama" value="${p.nama}" required />
        </div>
        <div class="form-group">
          <label for="prof-nim">Nomor Induk Mahasiswa (NIM)</label>
          <input type="text" id="prof-nim" value="${p.nim}" required />
        </div>
        <div class="form-group">
          <label for="prof-prodi">Program Studi</label>
          <input type="text" id="prof-prodi" value="${p.prodi}" required />
        </div>
        <button type="submit" class="btn btn-primary">Simpan Perubahan Profil</button>
      </form>
    </div>
  `;
}

function handleUpdateStudentProfile(e) {
  e.preventDefault();
  appData.studentProfile.nama = document.getElementById('prof-nama').value;
  appData.studentProfile.nim = document.getElementById('prof-nim').value;
  appData.studentProfile.prodi = document.getElementById('prof-prodi').value;
  saveData();
  renderApp();
  alert('Profil mahasiswa berhasil diperbarui!');
}

function getCourseName(courseId) {
  const mk = appData.courses.find(c => c.id === courseId);
  return mk ? `${mk.kode} - ${mk.nama}` : 'Mata Kuliah';
}

function getInitials(name) {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
}

function getGradeLetter(score) {
  if (score >= 85) return 'A';
  if (score >= 75) return 'B';
  if (score >= 65) return 'C';
  if (score >= 50) return 'D';
  return 'E';
}

function calculateIPK() {
  const points = { A: 4.0, B: 3.0, C: 2.0, D: 1.0, E: 0.0 };
  let totalBobot = 0;
  let totalSKS = 0;

  appData.courses.forEach(mk => {
    const g = appData.grades.find(item => item.courseId === mk.id) || { tugas: 0, uts: 0, uas: 0 };
    const akhir = g.tugas * 0.3 + g.uts * 0.3 + g.uas * 0.4;
    const huruf = getGradeLetter(akhir);
    totalBobot += points[huruf] * mk.sks;
    totalSKS += mk.sks;
  });

  return totalSKS ? (totalBobot / totalSKS).toFixed(2) : '0.00';
}

function openModal(title, bodyHtml) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHtml;
  document.getElementById('modal-backdrop').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.add('hidden');
}

if (appData.currentRole) {
  renderApp();
}
syncFromCloud();