// ===== DATA MASTER =====
const dataJadwal = {
  "Teknik Informatika": {
    "1": {
      "Senin": [
        { jam: "08:00 - 09:40", matkul: "Dasar Pemrograman", dosen: "Dr. Budi Santoso, M.Kom", ruang: "Lab Komputer A", sks: 4, tipe: "Praktikum" },
        { jam: "10:00 - 11:40", matkul: "Matematika Diskrit", dosen: "Prof. Sri Rahayu, M.Sc", ruang: "Ruang 301", sks: 3, tipe: "Teori" }
      ],
      "Selasa": [
        { jam: "08:00 - 09:40", matkul: "Pengantar Teknologi Informasi", dosen: "Ahmad Fauzi, S.Kom, M.Kom", ruang: "Ruang 201", sks: 2, tipe: "Teori" }
      ],
      "Rabu": [
        { jam: "13:00 - 15:30", matkul: "Dasar Pemrograman", dosen: "Dr. Budi Santoso, M.Kom", ruang: "Lab Komputer B", sks: 4, tipe: "Teori" }
      ],
      "Kamis": [
        { jam: "09:00 - 11:30", matkul: "Sistem Digital", dosen: "Diana Putri, M.Kom", ruang: "Lab Elektronika", sks: 3, tipe: "Praktikum" }
      ],
      "Jumat": [
        { jam: "08:00 - 09:40", matkul: "Bahasa Inggris Teknik", dosen: "Sarah Wilson, M.Ed", ruang: "Ruang 401", sks: 2, tipe: "Teori" }
      ]
    },
    "3": {
      "Senin": [
        { jam: "08:00 - 09:40", matkul: "Pemrograman Web", dosen: "Rudi Hartono, M.Kom", ruang: "Lab Web", sks: 3, tipe: "Praktikum" },
        { jam: "13:00 - 14:40", matkul: "Basis Data", dosen: "Dr. Ani Wulandari, M.Sc", ruang: "Ruang 302", sks: 3, tipe: "Teori" }
      ],
      "Selasa": [
        { jam: "09:00 - 11:30", matkul: "Struktur Data", dosen: "Eko Prasetyo, M.Kom", ruang: "Lab Komputer C", sks: 3, tipe: "Praktikum" }
      ],
      "Rabu": [
        { jam: "08:00 - 09:40", matkul: "Jaringan Komputer I", dosen: "Fajar Nugroho, M.Kom", ruang: "Lab Jaringan", sks: 3, tipe: "Praktikum" },
        { jam: "13:00 - 14:40", matkul: "Pemrograman Web", dosen: "Rudi Hartono, M.Kom", ruang: "Ruang 305", sks: 3, tipe: "Teori" }
      ],
      "Kamis": [
        { jam: "10:00 - 12:30", matkul: "Basis Data", dosen: "Dr. Ani Wulandari, M.Sc", ruang: "Lab Database", sks: 3, tipe: "Praktikum" }
      ],
      "Jumat": [
        { jam: "08:00 - 10:30", matkul: "Kewarganegaraan", dosen: "Dr. Bambang S, M.Pd", ruang: "Ruang 501", sks: 2, tipe: "Teori" }
      ]
    },
    "5": {
      "Senin": [
        { jam: "08:00 - 10:30", matkul: "Pemrograman Mobile", dosen: "Aditya Ramadhan, M.Kom", ruang: "Lab Mobile", sks: 3, tipe: "Praktikum" },
        { jam: "13:00 - 14:40", matkul: "Keamanan Jaringan", dosen: "Ir. Haryanto, M.Sc", ruang: "Ruang 401", sks: 3, tipe: "Teori" }
      ],
      "Selasa": [
        { jam: "09:00 - 11:30", matkul: "Kecerdasan Buatan", dosen: "Dr. Lisa Marlina, M.Kom", ruang: "Lab AI", sks: 3, tipe: "Praktikum" }
      ],
      "Rabu": [
        { jam: "08:00 - 09:40", matkul: "Cloud Computing", dosen: "Bayu Anggoro, M.Kom", ruang: "Lab Server", sks: 3, tipe: "Praktikum" }
      ],
      "Kamis": [
        { jam: "10:00 - 12:30", matkul: "Pemrograman Mobile", dosen: "Aditya Ramadhan, M.Kom", ruang: "Ruang 201", sks: 3, tipe: "Teori" }
      ],
      "Jumat": [
        { jam: "13:00 - 15:30", matkul: "Manajemen Proyek IT", dosen: "Rina Susanti, MBA", ruang: "Ruang 303", sks: 2, tipe: "Teori" }
      ]
    }
  },
  "Sistem Informasi": {
    "1": {
      "Senin": [
        { jam: "08:00 - 09:40", matkul: "Pengantar Sistem Informasi", dosen: "Dr. Hendra Wijaya, M.Kom", ruang: "Ruang 201", sks: 3, tipe: "Teori" }
      ],
      "Selasa": [
        { jam: "09:00 - 10:40", matkul: "Dasar Pemrograman", dosen: "Yudi Pratama, M.Kom", ruang: "Lab Komputer A", sks: 3, tipe: "Praktikum" }
      ],
      "Rabu": [
        { jam: "08:00 - 09:40", matkul: "Matematika Bisnis", dosen: "Dr. Ratna Sari, M.Sc", ruang: "Ruang 301", sks: 3, tipe: "Teori" }
      ]
    },
    "3": {
      "Senin": [
        { jam: "08:00 - 10:30", matkul: "Analisis Sistem Informasi", dosen: "Dr. Hendra Wijaya, M.Kom", ruang: "Ruang 401", sks: 3, tipe: "Teori" },
        { jam: "13:00 - 14:40", matkul: "Basis Data", dosen: "Nina Agustina, M.Kom", ruang: "Lab Database", sks: 3, tipe: "Praktikum" }
      ],
      "Selasa": [
        { jam: "09:00 - 11:30", matkul: "Pemrograman Web", dosen: "Doni Kusuma, M.Kom", ruang: "Lab Web", sks: 3, tipe: "Praktikum" }
      ],
      "Rabu": [
        { jam: "08:00 - 09:40", matkul: "Manajemen Database", dosen: "Nina Agustina, M.Kom", ruang: "Ruang 302", sks: 3, tipe: "Teori" }
      ],
      "Kamis": [
        { jam: "10:00 - 12:30", matkul: "Sistem Enterprise", dosen: "Maya Indah, MBA", ruang: "Ruang 305", sks: 3, tipe: "Teori" }
      ],
      "Jumat": [
        { jam: "08:00 - 10:30", matkul: "Statistika", dosen: "Dr. Bambang S, M.Sc", ruang: "Ruang 501", sks: 2, tipe: "Teori" }
      ]
    }
  },
  "Manajemen Informatika": {
    "3": {
      "Senin": [
        { jam: "08:00 - 09:40", matkul: "Pemrograman Web Lanjut", dosen: "Agus Salim, M.Kom", ruang: "Lab Web", sks: 3, tipe: "Praktikum" }
      ],
      "Selasa": [
        { jam: "09:00 - 11:30", matkul: "Jaringan Komputer", dosen: "Dedi Kurniawan, M.Kom", ruang: "Lab Jaringan", sks: 3, tipe: "Praktikum" }
      ],
      "Rabu": [
        { jam: "13:00 - 14:40", matkul: "Sistem Operasi", dosen: "Ferry Irawan, M.Kom", ruang: "Lab Linux", sks: 3, tipe: "Praktikum" }
      ]
    }
  }
};

const defaultTugas = [
  { id: 1, matkul: "Pemrograman Web", dosen: "Rudi Hartono, M.Kom", deadline: "2025-02-15", deskripsi: "Membuat website portfolio responsive menggunakan HTML, CSS, dan JavaScript.", status: "belum", semester: "3", jurusan: "Teknik Informatika" },
  { id: 2, matkul: "Basis Data", dosen: "Dr. Ani Wulandari, M.Sc", deadline: "2025-02-10", deskripsi: "Merancang ERD untuk sistem perpustakaan dan implementasi ke MySQL.", status: "selesai", semester: "3", jurusan: "Teknik Informatika" },
  { id: 3, matkul: "Struktur Data", dosen: "Eko Prasetyo, M.Kom", deadline: "2025-02-20", deskripsi: "Membuat program sorting dan searching dalam bahasa C++ dengan analisis kompleksitas.", status: "belum", semester: "3", jurusan: "Teknik Informatika" },
  { id: 4, matkul: "Pemrograman Web Lanjut", dosen: "Agus Salim, M.Kom", deadline: "2025-02-18", deskripsi: "Membuat aplikasi CRUD sederhana dengan PHP dan database MySQL.", status: "belum", semester: "3", jurusan: "Manajemen Informatika" },
  { id: 5, matkul: "Analisis Sistem Informasi", dosen: "Dr. Hendra Wijaya, M.Kom", deadline: "2025-02-25", deskripsi: "Analisis sistem bisnis warung makan menggunakan metode OOAD.", status: "belum", semester: "3", jurusan: "Sistem Informasi" }
];

const defaultKeuangan = [
  { id: 1, item: "UKT Semester Genap 2024/2025", nominal: 4500000, status: "lunas", tanggal: "2025-01-10" },
  { id: 2, item: "SPP Praktikum", nominal: 750000, status: "lunas", tanggal: "2025-01-15" },
  { id: 3, item: "Ujian Susulan", nominal: 200000, status: "belum", tanggal: "-" },
  { id: 4, item: "Biaya Wisuda (Antisipasi)", nominal: 1500000, status: "belum", tanggal: "-" },
  { id: 5, item: "Kartu Ujian", nominal: 50000, status: "lunas", tanggal: "2025-01-10" }
];

// ===== INIT LOCAL STORAGE =====
function initData() {
  if (!localStorage.getItem('mhsData')) {
    const defaultMhs = {
      nama: "Ahmad Rizky Fauzan",
      nim: "202101001",
      jurusan: "Teknik Informatika",
      semester: "3",
      email: "ahmad.rizky@student.ac.id",
      telepon: "081234567890",
      alamat: "Jl. Merdeka No. 45, Malang",
      ipk: "3.75",
      sks: "72",
      status: "Aktif",
      foto: null
    };
    localStorage.setItem('mhsData', JSON.stringify(defaultMhs));
  }
  if (!localStorage.getItem('tugasData')) {
    localStorage.setItem('tugasData', JSON.stringify(defaultTugas));
  }
  if (!localStorage.getItem('keuanganData')) {
    localStorage.setItem('keuanganData', JSON.stringify(defaultKeuangan));
  }
}

function getMhs() { return JSON.parse(localStorage.getItem('mhsData')); }
function setMhs(data) { localStorage.setItem('mhsData', JSON.stringify(data)); }
function getTugas() { return JSON.parse(localStorage.getItem('tugasData')); }
function setTugas(data) { localStorage.setItem('tugasData', JSON.stringify(data)); }
function getKeuangan() { return JSON.parse(localStorage.getItem('keuanganData')); }
function setKeuangan(data) { localStorage.setItem('keuanganData', JSON.stringify(data)); }

// ===== RENDER HEADER USER =====
function renderUserHeader() {
  const mhs = getMhs();
  const userNameEl = document.querySelector('.user-name');
  const userRoleEl = document.querySelector('.user-role');
  const avatarEl = document.querySelector('.user-avatar');
  if (userNameEl) userNameEl.textContent = mhs.nama;
  if (userRoleEl) userRoleEl.textContent = `${mhs.jurusan} - Semester ${mhs.semester}`;
  if (avatarEl) {
    if (mhs.foto) { avatarEl.innerHTML = `<img src="${mhs.foto}" alt="Foto">`; }
    else { avatarEl.textContent = mhs.nama.charAt(0); }
  }
}

// ===== DASHBOARD =====
function renderDashboard() {
  const mhs = getMhs();
  const tugas = getTugas();
  const keuangan = getKeuangan();
  
  const tugasPending = tugas.filter(t => t.status === 'belum').length;
  const totalTagihan = keuangan.filter(k => k.status === 'belum').reduce((a,b) => a + b.nominal, 0);
  
  // Stats
  const statsEl = document.getElementById('dashboardStats');
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="stat-card"><div class="stat-icon"><i class="fas fa-book"></i></div><div><div class="stat-value">${mhs.sks}</div><div class="stat-label">Total SKS</div></div></div>
      <div class="stat-card"><div class="stat-icon"><i class="fas fa-tasks"></i></div><div><div class="stat-value">${tugasPending}</div><div class="stat-label">Tugas Pending</div></div></div>
      <div class="stat-card"><div class="stat-icon"><i class="fas fa-money-bill-wave"></i></div><div><div class="stat-value">Rp ${totalTagihan.toLocaleString('id-ID')}</div><div class="stat-label">Tagihan Tertunda</div></div></div>
      <div class="stat-card"><div class="stat-icon"><i class="fas fa-star"></i></div><div><div class="stat-value">${mhs.ipk}</div><div class="stat-label">IPK Terakhir</div></div></div>
    `;
  }
  
  // Jadwal Hari Ini (dummy logic: ambil dari dataJadwal)
  const hariIni = "Senin"; // Simplifikasi
  const jadwalHariIni = (dataJadwal[mhs.jurusan]?.[mhs.semester]?.[hariIni]) || [];
  const jadwalWidget = document.getElementById('jadwalWidget');
  if (jadwalWidget) {
    jadwalWidget.innerHTML = jadwalHariIni.length ? jadwalHariIni.map(j => `
      <div class="widget-item">
        <div class="widget-icon"><i class="fas fa-clock"></i></div>
        <div class="widget-content"><div class="widget-title">${j.matkul}</div><div class="widget-meta">${j.jam} • ${j.ruang}</div></div>
        <span class="widget-status badge-primary">${j.sks} SKS</span>
      </div>
    `).join('') : '<p style="padding:16px;color:var(--text-light);font-size:13px;">Tidak ada jadwal hari ini.</p>';
  }
  
  // Tugas Mendatang
  const tugasWidget = document.getElementById('tugasWidget');
  if (tugasWidget) {
    const upcoming = tugas.filter(t => t.status === 'belum').slice(0, 3);
    tugasWidget.innerHTML = upcoming.length ? upcoming.map(t => `
      <div class="widget-item">
        <div class="widget-icon"><i class="fas fa-file-alt"></i></div>
        <div class="widget-content"><div class="widget-title">${t.matkul}</div><div class="widget-meta">Deadline: ${t.deadline}</div></div>
        <span class="widget-status status-warning">Pending</span>
      </div>
    `).join('') : '<p style="padding:16px;color:var(--text-light);font-size:13px;">Semua tugas selesai!</p>';
  }
  
  // Keuangan Widget
  const keuWidget = document.getElementById('keuanganWidget');
  if (keuWidget) {
    const lunas = keuangan.filter(k => k.status === 'lunas').length;
    const belum = keuangan.filter(k => k.status === 'belum').length;
    keuWidget.innerHTML = `
      <div class="widget-item">
        <div class="widget-icon"><i class="fas fa-check-circle"></i></div>
        <div class="widget-content"><div class="widget-title">Pembayaran Lunas</div><div class="widget-meta">${lunas} item pembayaran</div></div>
        <span class="widget-status status-success">Lunas</span>
      </div>
      <div class="widget-item">
        <div class="widget-icon"><i class="fas fa-exclamation-circle"></i></div>
        <div class="widget-content"><div class="widget-title">Menunggak</div><div class="widget-meta">${belum} item pembayaran</div></div>
        <span class="widget-status status-danger">Belum</span>
      </div>
    `;
  }
}

// ===== JADWAL PAGE =====
function initJadwal() {
  const jurusanSelect = document.getElementById('filterJurusan');
  const semesterSelect = document.getElementById('filterSemester');
  const container = document.getElementById('jadwalContainer');
  
  function render() {
    const jurusan = jurusanSelect.value;
    const semester = semesterSelect.value;
    container.innerHTML = '';
    
    const data = dataJadwal[jurusan]?.[semester];
    if (!data) {
      container.innerHTML = `<div class="card" style="text-align:center;padding:40px;color:var(--text-light);"><i class="fas fa-calendar-times" style="font-size:48px;margin-bottom:16px;display:block;"></i><h3>Jadwal tidak tersedia</h3><p>Belum ada data jadwal untuk ${jurusan} semester ${semester}</p></div>`;
      return;
    }
    
    const hariList = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
    hariList.forEach(hari => {
      const items = data[hari];
      if (items && items.length) {
        let html = `<div class="jadwal-hari"><h3 class="hari-title">${hari}</h3><div class="jadwal-cards">`;
        items.forEach(item => {
          html += `
            <div class="jadwal-card">
              <div class="jadwal-time"><i class="far fa-clock"></i> ${item.jam}</div>
              <div class="jadwal-matkul">${item.matkul}</div>
              <div class="jadwal-dosen"><i class="fas fa-chalkboard-teacher"></i> ${item.dosen}</div>
              <div class="jadwal-meta">
                <span><i class="fas fa-map-marker-alt"></i> ${item.ruang}</span>
                <span><i class="fas fa-star"></i> ${item.sks} SKS</span>
                <span><i class="fas fa-tag"></i> ${item.tipe}</span>
              </div>
            </div>
          `;
        });
        html += `</div></div>`;
        container.innerHTML += html;
      }
    });
  }
  
  if (jurusanSelect && semesterSelect) {
    // Set default dari biodata
    const mhs = getMhs();
    jurusanSelect.value = mhs.jurusan;
    semesterSelect.value = mhs.semester;
    jurusanSelect.addEventListener('change', render);
    semesterSelect.addEventListener('change', render);
    render();
  }
}

// ===== TUGAS PAGE =====
function initTugas() {
  const filterSemester = document.getElementById('filterSemester');
  const filterJurusan = document.getElementById('filterJurusan');
  const filterStatus = document.getElementById('filterStatus');
  const container = document.getElementById('tugasContainer');
  
  function render() {
    let tugas = getTugas();
    const sem = filterSemester?.value;
    const jur = filterJurusan?.value;
    const stat = filterStatus?.value;
    
    if (sem) tugas = tugas.filter(t => t.semester === sem);
    if (jur) tugas = tugas.filter(t => t.jurusan === jur);
    if (stat) tugas = tugas.filter(t => t.status === stat);
    
    if (container) {
      container.innerHTML = tugas.length ? tugas.map(t => `
        <div class="tugas-card" style="${t.status==='selesai'?'opacity:0.75;':''}">
          <div class="tugas-header">
            <span class="tugas-matkul">${t.matkul}</span>
            <span class="tugas-deadline"><i class="far fa-calendar"></i> ${t.deadline}</span>
          </div>
          <div class="tugas-title">${t.deskripsi.substring(0, 60)}...</div>
          <div class="tugas-dosen"><i class="fas fa-user-tie"></i> ${t.dosen}</div>
          <div class="tugas-desc">${t.deskripsi}</div>
          <div class="tugas-actions">
            <span class="badge ${t.status==='selesai'?'badge-success':'badge-warning'}">${t.status==='selesai'?'Selesai':'Belum Dikerjakan'}</span>
            <button class="btn btn-sm ${t.status==='selesai'?'btn-outline':'btn-success'}" onclick="toggleTugas(${t.id})">
              <i class="fas ${t.status==='selesai'?'fa-undo':'fa-check'}"></i> ${t.status==='selesai'?'Batal':'Tandai Selesai'}
            </button>
          </div>
        </div>
      `).join('') : '<div class="card" style="text-align:center;padding:40px;">Tidak ada tugas ditemukan.</div>';
    }
  }
  
  if (filterSemester) {
    const mhs = getMhs();
    filterSemester.value = mhs.semester;
    if(filterJurusan) filterJurusan.value = mhs.jurusan;
    filterSemester.addEventListener('change', render);
    if(filterJurusan) filterJurusan.addEventListener('change', render);
    if(filterStatus) filterStatus.addEventListener('change', render);
    render();
  }
}

function toggleTugas(id) {
  let tugas = getTugas();
  const t = tugas.find(x => x.id === id);
  if (t) { t.status = t.status === 'selesai' ? 'belum' : 'selesai'; setTugas(tugas); initTugas(); renderDashboard(); }
}

// ===== KEUANGAN PAGE =====
function initKeuangan() {
  const data = getKeuangan();
  const tbody = document.querySelector('#tabelKeuangan tbody');
  const totalEl = document.getElementById('totalTagihan');
  const lunasEl = document.getElementById('totalLunas');
  const belumEl = document.getElementById('totalBelum');
  const progressEl = document.getElementById('progressKeuangan');
  
  const total = data.reduce((a,b) => a + b.nominal, 0);
  const lunas = data.filter(k => k.status === 'lunas').reduce((a,b) => a + b.nominal, 0);
  const belum = data.filter(k => k.status === 'belum').reduce((a,b) => a + b.nominal, 0);
  
  if (totalEl) totalEl.textContent = 'Rp ' + total.toLocaleString('id-ID');
  if (lunasEl) lunasEl.textContent = 'Rp ' + lunas.toLocaleString('id-ID');
  if (belumEl) belumEl.textContent = 'Rp ' + belum.toLocaleString('id-ID');
  if (progressEl) progressEl.style.width = ((lunas/total)*100) + '%';
  
  if (tbody) {
    tbody.innerHTML = data.map(k => `
      <tr>
        <td>${k.item}</td>
        <td>Rp ${k.nominal.toLocaleString('id-ID')}</td>
        <td><span class="badge ${k.status==='lunas'?'badge-success':'badge-danger'}">${k.status==='lunas'?'Lunas':'Belum Lunas'}</span></td>
        <td>${k.tanggal}</td>
        <td>
          ${k.status === 'belum' 
            ? `<button class="btn btn-sm btn-success" onclick="bayarItem(${k.id})"><i class="fas fa-money-bill"></i> Bayar</button>`
            : `<button class="btn btn-sm btn-outline" disabled><i class="fas fa-check"></i> Lunas</button>`
          }
        </td>
      </tr>
    `).join('');
  }
}

function bayarItem(id) {
  if (!confirm('Bayar item ini sekarang?')) return;
  let data = getKeuangan();
  const item = data.find(d => d.id === id);
  if (item) {
    item.status = 'lunas';
    item.tanggal = new Date().toISOString().split('T')[0];
    setKeuangan(data);
    initKeuangan();
    renderDashboard();
    alert('Pembayaran berhasil!');
  }
}

// ===== BIODATA PAGE =====
function initBiodata() {
  const form = document.getElementById('formBiodata');
  const mhs = getMhs();
  
  // Fill form
  if (form) {
    form.nama.value = mhs.nama;
    form.nim.value = mhs.nim;
    form.jurusan.value = mhs.jurusan;
    form.semester.value = mhs.semester;
    form.email.value = mhs.email;
    form.telepon.value = mhs.telepon;
    form.alamat.value = mhs.alamat;
    form.ipk.value = mhs.ipk;
    form.sks.value = mhs.sks;
    
    // Profile image
    const imgPreview = document.getElementById('previewFoto');
    if (mhs.foto && imgPreview) imgPreview.src = mhs.foto;
    
    // Detail view
    const detailView = document.getElementById('detailView');
    if (detailView) {
      detailView.innerHTML = `
        <div class="detail-row"><div class="detail-label">NIM</div><div class