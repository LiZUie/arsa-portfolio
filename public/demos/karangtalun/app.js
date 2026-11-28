const STORAGE_THEME = "jadesta_karangtalun_theme_v1";

const DESA_DATA = [
  {
    id: "desa-karangtalun",
    nama: "Desa Wisata Karangtalun",
    klasifikasi: "Maju",
    lokasi: "Kawasan Hulu, Kecamatan Karangtalun",
    gambar: "./assets/wisata-airterjun.jpg",
    alt: "Aliran mata air dan air terjun batu berlumut di Desa Wisata Karangtalun",
    ringkas: "Kawasan hulu dengan sumber mata air jernih, hutan bambu, dan jalur wisata alam berundak yang dikelola kelompok sadar wisata.",
    fasilitas: "Area parkir dusun, pendopo informasi, mushola, toilet bersih, dan pos pemandu lokal",
    akses: "Jalan beraspal 10 menit dari pusat kecamatan, dilanjutkan jalur setapak ke sumber air",
    wa: "6281100002191"
  },
  {
    id: "desa-sumberharjo",
    nama: "Desa Wisata Sumberharjo",
    klasifikasi: "Berkembang",
    lokasi: "Perbukitan Timur, Kecamatan Karangtalun",
    gambar: "./assets/potensi-agribisnis.jpg",
    alt: "Hasil panen kopi dan rempah rakyat di Desa Wisata Sumberharjo",
    ringkas: "Sentra agrowisata kopi robusta lereng dan tanaman rempah rakyat dengan pemandangan perbukitan serta pasar tani mingguan.",
    fasilitas: "Rumah jemur kopi bersama, pendopo diskusi petani, dan tempat singgah wisatawan",
    akses: "Jalur tanjakan beraspal ramah kendaraan roda dua dan mobil kecil",
    wa: "6281100002192"
  },
  {
    id: "desa-sidomulyo",
    nama: "Desa Wisata Sidomulyo",
    klasifikasi: "Rintisan",
    lokasi: "Dataran Tengah, Kecamatan Karangtalun",
    gambar: "./assets/budaya-tenun.jpg",
    alt: "Kain tenun ikat tradisional di pendopo Desa Wisata Sidomulyo",
    ringkas: "Desa budaya yang melestarikan tenun ikat pewarna alami serta kesenian tradisional di pendopo dusun.",
    fasilitas: "Pendopo tenun bersama, ruang pamer kain, serta rumah singgah warga",
    akses: "Jalur utama datar yang mudah dijangkau kendaraan rombongan maupun bus sedang",
    wa: "6281100002193"
  }
];

const ATRAKSI_DATA = [
  {
    id: "atraksi-banyu-bening",
    judul: "Jelajah Mata Air Banyu Bening",
    kategori: "Wisata Alam",
    desa: "Desa Wisata Karangtalun",
    harga: "Rp 10.000",
    gambar: "./assets/wisata-airterjun.jpg",
    alt: "Air terjun alami di sela batuan dan rumpun pakis hijau",
    ringkas: "Susur aliran sumber air hutan bambu dengan udara sejuk pagi hari dan jalur batu tertata.",
    jadwal: "Setiap hari pukul 07.00 sampai 16.30 WIB",
    catatan: "Wajib menjaga kebersihan aliran air dan mengikuti rute pemandu lokal.",
    wa: "6281100002191"
  },
  {
    id: "atraksi-tenun-ikat",
    judul: "Lokakarya Tenun Ikat Pewarna Alami",
    kategori: "Wisata Budaya",
    desa: "Desa Wisata Sidomulyo",
    harga: "Rp 25.000",
    gambar: "./assets/budaya-tenun.jpg",
    alt: "Kain tenun ikat di atas alat tenun kayu tradisional",
    ringkas: "Belajar mengenal proses pengikatan benang, pencelupan warna daun nila, hingga menenun di alat kayu.",
    jadwal: "Senin sampai Sabtu pukul 09.00 sampai 15.00 WIB",
    catatan: "Disarankan konfirmasi minimal satu hari sebelumnya untuk kelompok belajar.",
    wa: "6281100002193"
  },
  {
    id: "atraksi-petik-kopi",
    judul: "Edukasi Petik dan Sangrai Kopi Lereng",
    kategori: "Eduwisata",
    desa: "Desa Wisata Sumberharjo",
    harga: "Gratis",
    gambar: "./assets/potensi-agribisnis.jpg",
    alt: "Biji kopi dan rempah desa hasil panen kelompok tani",
    ringkas: "Pengenalan budidaya kopi lereng serta cara penjemuran rempah bersama kelompok tani dusun.",
    jadwal: "Pukul 08.00 sampai 14.00 WIB (puncak panen Mei sampai Agustus)",
    catatan: "Biaya masuk area kebun gratis; tersedia pembelian hasil panen langsung dari petani.",
    wa: "6281100002192"
  }
];

const PAKET_DATA = [
  {
    id: "paket-kopi-terasering",
    judul: "Paket 1 Hari Belajar Kebun Kopi dan Terasering",
    desa: "Sumberharjo dan Karangtalun",
    durasi: "08.00 - 15.00 WIB",
    harga: "Rp 85.000 / orang",
    gambar: "./assets/hero-wilayah.jpg",
    alt: "Pemandangan sawah terasering dan lembah hijau untuk paket wisata",
    ringkas: "Susur jalur terasering pagi hari, kunjungan kebun kopi lereng, seduh kopi tubruk desa, serta makan siang masakan warga.",
    fasilitas: "Pemandu lokal, makan siang khas dusun, dan minuman seduh hangat",
    wa: "6281100002192"
  },
  {
    id: "paket-tenun-budaya",
    judul: "Paket Sehari Menenun dan Kuliner Dusun",
    desa: "Sidomulyo dan Karangtalun",
    durasi: "09.00 - 16.00 WIB",
    harga: "Rp 115.000 / orang",
    gambar: "./assets/budaya-tenun.jpg",
    alt: "Aktivitas tenun ikat tradisional untuk paket wisata budaya",
    ringkas: "Praktik dasar menenun kain pewarna alami di pendopo, kunjungan mata air Banyu Bening, serta bingkisan camilan lokal.",
    fasilitas: "Bahan praktik menenun, tiket masuk mata air, dan camilan tradisional",
    wa: "6281100002193"
  }
];

const SUVENIR_DATA = [
  {
    id: "suv-gula-semut",
    judul: "Gula Semut Kelapa Organik",
    asal: "Kelompok Tani Karangtalun",
    harga: "Rp 28.000",
    gambar: "./assets/gula-semut.jpg",
    alt: "Toples kaca berisi gula semut kelapa organik",
    ringkas: "Gula kelapa bubuk murni kemasan toples 350 gram tanpa pengawet.",
    wa: "6281100002191"
  },
  {
    id: "suv-anyaman-bambu",
    judul: "Tas Anyaman Bambu dan Pandan",
    asal: "Perajin Dusun Sidomulyo",
    harga: "Rp 65.000",
    gambar: "./assets/anyaman-bambu.jpg",
    alt: "Tas jinjing anyaman bambu dan serat pandan",
    ringkas: "Tas jinjing anyaman tangan yang kuat untuk belanja maupun suvenir.",
    wa: "6281100002193"
  },
  {
    id: "suv-kopi-desa",
    judul: "Kopi Robusta Sangrai Lereng",
    asal: "Petani Kopi Sumberharjo",
    harga: "Rp 42.000",
    gambar: "./assets/kopi-desa.jpg",
    alt: "Kopi robusta sangrai dengan kemasan kertas cokelat",
    ringkas: "Biji kopi petik merah sangrai sedang dalam kemasan 250 gram.",
    wa: "6281100002192"
  },
  {
    id: "suv-madu-hutan",
    judul: "Madu Hutan Murni Musiman",
    asal: "Mitra Hutan Karangtalun",
    harga: "Rp 78.000",
    gambar: "./assets/madu-hutan.jpg",
    alt: "Botol madu hutan keemasan dengan sendok kayu",
    ringkas: "Madu bunga hutan alami kemasan botol kaca 350 ml.",
    wa: "6281100002191"
  }
];

let activeDesaKat = "Semua";
let desaSearch = "";
let activeAtraksiKat = "Semua";
let lastFocused = null;
let currentModalText = "";

const el = {
  html: document.documentElement,
  themeToggle: document.getElementById("theme-toggle"),
  menuToggle: document.getElementById("menu-toggle"),
  mobileDrawer: document.getElementById("mobile-drawer"),
  mobileLinks: document.querySelectorAll(".mobile-nav-link"),
  searchDesa: document.getElementById("search-desa"),
  desaBtns: document.querySelectorAll("[data-desa-kat]"),
  desaCount: document.getElementById("desa-count"),
  desaLoading: document.getElementById("desa-loading"),
  desaError: document.getElementById("desa-error"),
  desaEmpty: document.getElementById("desa-empty"),
  desaGrid: document.getElementById("desa-grid"),
  reloadDesaBtn: document.getElementById("reload-desa-btn"),
  retryDesaBtn: document.getElementById("retry-desa-btn"),
  resetDesaBtn: document.getElementById("reset-desa-btn"),
  atraksiBtns: document.querySelectorAll("[data-atraksi-kat]"),
  atraksiEmpty: document.getElementById("atraksi-empty"),
  atraksiGrid: document.getElementById("atraksi-grid"),
  paketList: document.getElementById("paket-list"),
  suvenirGrid: document.getElementById("suvenir-grid"),
  newsletterForm: document.getElementById("newsletter-form"),
  subEmail: document.getElementById("sub-email"),
  newsletterFeedback: document.getElementById("newsletter-feedback"),
  modal: document.getElementById("info-modal"),
  modalPanel: document.querySelector(".modal-panel"),
  modalClose: document.getElementById("modal-close"),
  modalBadge: document.getElementById("modal-badge"),
  modalMedia: document.getElementById("modal-media"),
  modalTitle: document.getElementById("modal-title"),
  modalLocation: document.getElementById("modal-location"),
  modalDesc: document.getElementById("modal-desc"),
  modalMetaList: document.getElementById("modal-meta-list"),
  modalPrimaryLink: document.getElementById("modal-primary-link"),
  modalCopyBtn: document.getElementById("modal-copy-btn"),
  modalCopyStatus: document.getElementById("modal-copy-status")
};

function applyTheme(theme) {
  el.html.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  el.themeToggle.setAttribute("aria-pressed", String(isDark));
  el.themeToggle.setAttribute("aria-label", isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
  const span = el.themeToggle.querySelector(".theme-label");
  if (span) span.textContent = isDark ? "Mode Terang" : "Mode Gelap";
  try {
    localStorage.setItem(STORAGE_THEME, theme);
  } catch (e) {
    /* Abaikan jika dibatasi */
  }
}

function initTheme() {
  let theme = "light";
  try {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === "dark" || saved === "light") theme = saved;
  } catch (e) {
    theme = "light";
  }
  applyTheme(theme);
}

function renderDesa(withDelay) {
  el.desaError.hidden = true;
  el.desaEmpty.hidden = true;
  if (withDelay) {
    el.desaGrid.innerHTML = "";
    el.desaLoading.hidden = false;
    setTimeout(paintDesa, 280);
  } else {
    paintDesa();
  }
}

function paintDesa() {
  try {
    el.desaLoading.hidden = true;
    const q = desaSearch.trim().toLowerCase();
    const list = DESA_DATA.filter((d) => {
      const catOk = activeDesaKat === "Semua" || d.klasifikasi === activeDesaKat;
      const qOk = !q || d.nama.toLowerCase().includes(q) || d.lokasi.toLowerCase().includes(q) || d.ringkas.toLowerCase().includes(q);
      return catOk && qOk;
    });

    el.desaGrid.innerHTML = "";
    if (list.length === 0) {
      el.desaEmpty.hidden = false;
      el.desaCount.textContent = "Menampilkan 0 desa wisata";
      return;
    }

    el.desaEmpty.hidden = true;
    el.desaCount.textContent = `Menampilkan ${list.length} dari ${DESA_DATA.length} desa wisata`;

    const frag = document.createDocumentFragment();
    list.forEach((d) => {
      const card = document.createElement("article");
      card.className = "photo-card";

      const img = document.createElement("img");
      img.className = "photo-card-img";
      img.src = d.gambar;
      img.alt = d.alt;
      img.width = 1200;
      img.height = 896;
      img.loading = "lazy";

      const scrim = document.createElement("div");
      scrim.className = "photo-card-scrim";
      scrim.setAttribute("aria-hidden", "true");

      const top = document.createElement("div");
      top.className = "photo-card-top";
      const badge = document.createElement("span");
      badge.className = "badge-status";
      badge.textContent = d.klasifikasi;
      top.appendChild(badge);

      const content = document.createElement("div");
      content.className = "photo-card-content";
      const h3 = document.createElement("h3");
      h3.className = "photo-card-title";
      h3.textContent = d.nama;
      const p = document.createElement("p");
      p.className = "photo-card-sub";
      p.textContent = d.lokasi;
      const btn = document.createElement("button");
      btn.className = "btn-card-light";
      btn.type = "button";
      btn.textContent = "Lihat Profil Desa";
      btn.addEventListener("click", (e) => {
        openModal({
          badge: `Klasifikasi ${d.klasifikasi}`,
          title: d.nama,
          location: d.lokasi,
          desc: d.ringkas,
          gambar: d.gambar,
          alt: d.alt,
          wa: d.wa,
          specs: [
            { label: "Fasilitas Tersedia", value: d.fasilitas },
            { label: "Panduan Akses", value: d.akses }
          ]
        }, e.currentTarget);
      });

      content.append(h3, p, btn);
      card.append(img, scrim, top, content);
      frag.appendChild(card);
    });
    el.desaGrid.appendChild(frag);
  } catch (err) {
    el.desaLoading.hidden = true;
    el.desaError.hidden = false;
  }
}

function renderAtraksi() {
  const list = ATRAKSI_DATA.filter((a) => activeAtraksiKat === "Semua" || a.kategori === activeAtraksiKat);
  el.atraksiGrid.innerHTML = "";
  if (list.length === 0) {
    el.atraksiEmpty.hidden = false;
    return;
  }
  el.atraksiEmpty.hidden = true;

  const frag = document.createDocumentFragment();
  list.forEach((a) => {
    const card = document.createElement("article");
    card.className = "photo-card";

    const img = document.createElement("img");
    img.className = "photo-card-img";
    img.src = a.gambar;
    img.alt = a.alt;
    img.width = 1200;
    img.height = 896;
    img.loading = "lazy";

    const scrim = document.createElement("div");
    scrim.className = "photo-card-scrim";
    scrim.setAttribute("aria-hidden", "true");

    const top = document.createElement("div");
    top.className = "photo-card-top";
    const cat = document.createElement("span");
    cat.className = "badge-status";
    cat.textContent = a.kategori;
    const price = document.createElement("span");
    price.className = "badge-price";
    price.textContent = a.harga;
    top.append(cat, price);

    const content = document.createElement("div");
    content.className = "photo-card-content";
    const h3 = document.createElement("h3");
    h3.className = "photo-card-title";
    h3.textContent = a.judul;
    const p = document.createElement("p");
    p.className = "photo-card-sub";
    p.textContent = a.desa;
    const btn = document.createElement("button");
    btn.className = "btn-card-light";
    btn.type = "button";
    btn.textContent = "Detail Atraksi";
    btn.addEventListener("click", (e) => {
      openModal({
        badge: a.kategori,
        title: a.judul,
        location: a.desa,
        desc: a.ringkas,
        gambar: a.gambar,
        alt: a.alt,
        wa: a.wa,
        specs: [
          { label: "Tarif Masuk", value: a.harga },
          { label: "Jadwal Operasional", value: a.jadwal },
          { label: "Catatan Pengunjung", value: a.catatan }
        ]
      }, e.currentTarget);
    });

    content.append(h3, p, btn);
    card.append(img, scrim, top, content);
    frag.appendChild(card);
  });
  el.atraksiGrid.appendChild(frag);
}

function renderPaket() {
  const frag = document.createDocumentFragment();
  PAKET_DATA.forEach((p) => {
    const card = document.createElement("article");
    card.className = "package-card";

    const media = document.createElement("div");
    media.className = "package-media";
    const img = document.createElement("img");
    img.src = p.gambar;
    img.alt = p.alt;
    img.width = p.id === "paket-kopi-terasering" ? 1376 : 1200;
    img.height = p.id === "paket-kopi-terasering" ? 768 : 896;
    img.loading = "lazy";
    media.appendChild(img);

    const body = document.createElement("div");
    body.className = "package-body";

    const top = document.createElement("div");
    const tag = document.createElement("span");
    tag.className = "package-tag";
    tag.textContent = `Paket Wisata (${p.durasi})`;
    const h3 = document.createElement("h3");
    h3.className = "package-title";
    h3.textContent = p.judul;
    const desc = document.createElement("p");
    desc.className = "package-desc";
    desc.textContent = p.ringkas;
    top.append(tag, h3, desc);

    const foot = document.createElement("div");
    foot.className = "package-footer";
    const price = document.createElement("strong");
    price.className = "package-price";
    price.textContent = p.harga;
    const btn = document.createElement("button");
    btn.className = "btn-gold";
    btn.type = "button";
    btn.textContent = "Rincian Paket";
    btn.addEventListener("click", (e) => {
      openModal({
        badge: "Paket Wisata",
        title: p.judul,
        location: p.desa,
        desc: p.ringkas,
        gambar: p.gambar,
        alt: p.alt,
        wa: p.wa,
        specs: [
          { label: "Durasi Kegiatan", value: p.durasi },
          { label: "Fasilitas Termasuk", value: p.fasilitas },
          { label: "Biaya", value: p.harga }
        ]
      }, e.currentTarget);
    });

    foot.append(price, btn);
    body.append(top, foot);
    card.append(media, body);
    frag.appendChild(card);
  });
  el.paketList.appendChild(frag);
}

function renderSuvenir() {
  const frag = document.createDocumentFragment();
  SUVENIR_DATA.forEach((s) => {
    const card = document.createElement("article");
    card.className = "souvenir-card";

    const media = document.createElement("div");
    media.className = "souvenir-media";
    const img = document.createElement("img");
    img.src = s.gambar;
    img.alt = s.alt;
    img.width = 1200;
    img.height = 896;
    img.loading = "lazy";
    media.appendChild(img);

    const body = document.createElement("div");
    body.className = "souvenir-body";
    const h3 = document.createElement("h3");
    h3.className = "souvenir-title";
    h3.textContent = s.judul;
    const origin = document.createElement("p");
    origin.className = "souvenir-origin";
    origin.textContent = s.asal;

    const foot = document.createElement("div");
    foot.className = "souvenir-foot";
    const price = document.createElement("span");
    price.className = "souvenir-price";
    price.textContent = s.harga;
    const btn = document.createElement("button");
    btn.className = "btn-secondary";
    btn.type = "button";
    btn.textContent = "Detail";
    btn.setAttribute("aria-label", `Detail suvenir ${s.judul}`);
    btn.addEventListener("click", (e) => {
      openModal({
        badge: "Suvenir Desa",
        title: s.judul,
        location: s.asal,
        desc: s.ringkas,
        gambar: s.gambar,
        alt: s.alt,
        wa: s.wa,
        specs: [{ label: "Harga Satuan", value: s.harga }]
      }, e.currentTarget);
    });

    foot.append(price, btn);
    body.append(h3, origin, foot);
    card.append(media, body);
    frag.appendChild(card);
  });
  el.suvenirGrid.appendChild(frag);
}

function openModal(item, trigger) {
  lastFocused = trigger || document.activeElement;
  el.modalCopyStatus.textContent = "";
  el.modalBadge.textContent = item.badge;
  el.modalTitle.textContent = item.title;
  el.modalLocation.textContent = item.location;
  el.modalDesc.textContent = item.desc;

  el.modalMedia.innerHTML = "";
  const img = document.createElement("img");
  img.src = item.gambar;
  img.alt = item.alt;
  img.width = 1200;
  img.height = 896;
  el.modalMedia.appendChild(img);

  el.modalMetaList.innerHTML = "";
  item.specs.forEach((sp) => {
    const dt = document.createElement("dt");
    dt.textContent = sp.label;
    const dd = document.createElement("dd");
    dd.textContent = sp.value;
    el.modalMetaList.append(dt, dd);
  });

  const waMessage = `Halo pengelola ${item.location}, saya melihat informasi "${item.title}" di Portal Desa Wisata Karangtalun dan ingin menanyakan ketersediaan serta jadwal kunjungan.`;
  el.modalPrimaryLink.href = `https://wa.me/${item.wa}?text=${encodeURIComponent(waMessage)}`;
  currentModalText = `${item.title} (${item.location})\n${item.desc}`;

  el.modal.hidden = false;
  document.body.style.overflow = "hidden";
  el.modalClose.focus();
}

function closeModal() {
  if (el.modal.hidden) return;
  el.modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused && typeof lastFocused.focus === "function") {
    lastFocused.focus();
  }
}

function trapModalFocus(e) {
  if (el.modal.hidden || e.key !== "Tab") return;
  const focusables = el.modalPanel.querySelectorAll('a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])');
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function setDesaFilter(cat) {
  activeDesaKat = cat;
  el.desaBtns.forEach((btn) => {
    const match = btn.dataset.desaKat === cat;
    btn.classList.toggle("is-active", match);
    btn.setAttribute("aria-pressed", String(match));
  });
  renderDesa(false);
}

function setAtraksiFilter(cat) {
  activeAtraksiKat = cat;
  el.atraksiBtns.forEach((btn) => {
    const match = btn.dataset.atraksiKat === cat;
    btn.classList.toggle("is-active", match);
    btn.setAttribute("aria-pressed", String(match));
  });
  renderAtraksi();
}

function toggleMobileMenu(forceClose) {
  const isOpen = el.menuToggle.getAttribute("aria-expanded") === "true";
  const next = forceClose ? false : !isOpen;
  el.menuToggle.setAttribute("aria-expanded", String(next));
  el.menuToggle.setAttribute("aria-label", next ? "Tutup menu navigasi" : "Buka menu navigasi");
  el.mobileDrawer.hidden = !next;
}

function bindEvents() {
  el.themeToggle.addEventListener("click", () => {
    const next = el.html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  el.menuToggle.addEventListener("click", () => toggleMobileMenu(false));
  el.mobileLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(true));
  });

  el.searchDesa.addEventListener("input", (e) => {
    desaSearch = e.target.value;
    renderDesa(false);
  });

  el.desaBtns.forEach((btn) => {
    btn.addEventListener("click", () => setDesaFilter(btn.dataset.desaKat));
  });

  el.reloadDesaBtn.addEventListener("click", () => renderDesa(true));
  el.retryDesaBtn.addEventListener("click", () => renderDesa(true));

  el.resetDesaBtn.addEventListener("click", () => {
    desaSearch = "";
    el.searchDesa.value = "";
    setDesaFilter("Semua");
  });

  el.atraksiBtns.forEach((btn) => {
    btn.addEventListener("click", () => setAtraksiFilter(btn.dataset.atraksiKat));
  });

  document.querySelectorAll("[data-jump-desa]").forEach((link) => {
    link.addEventListener("click", () => setDesaFilter(link.dataset.jumpDesa));
  });

  document.querySelectorAll("[data-jump-atraksi]").forEach((link) => {
    link.addEventListener("click", () => setAtraksiFilter(link.dataset.jumpAtraksi));
  });

  el.newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = el.subEmail.value.trim();
    el.newsletterFeedback.hidden = true;
    el.newsletterFeedback.className = "newsletter-feedback";

    if (!val || !val.includes("@") || !val.includes(".")) {
      el.newsletterFeedback.textContent = "Masukkan alamat email yang valid (contoh: nama@email.com).";
      el.newsletterFeedback.classList.add("is-error");
      el.newsletterFeedback.hidden = false;
      el.subEmail.focus();
      return;
    }

    el.newsletterForm.reset();
    el.newsletterFeedback.textContent = `Alamat ${val} telah dicatat untuk kabar agenda dan musim panen desa.`;
    el.newsletterFeedback.classList.add("is-success");
    el.newsletterFeedback.hidden = false;
  });

  el.modalClose.addEventListener("click", closeModal);
  el.modal.addEventListener("click", (e) => {
    if (e.target === el.modal) closeModal();
  });

  el.modalCopyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(currentModalText);
      el.modalCopyStatus.textContent = "Rincian berhasil disalin.";
    } catch (e) {
      el.modalCopyStatus.textContent = "Salin rincian secara manual dari dialog ini.";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!el.modal.hidden) closeModal();
      else if (el.menuToggle.getAttribute("aria-expanded") === "true") {
        toggleMobileMenu(true);
        el.menuToggle.focus();
      }
    }
    trapModalFocus(e);
  });
}

initTheme();
bindEvents();
renderDesa(false);
renderAtraksi();
renderPaket();
renderSuvenir();
