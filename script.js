// ==========================================
// 1. TEMA GELAP / TERANG (data-theme di <html>)
// ==========================================
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");
const rootEl = document.documentElement;

function applyTheme(theme) {
  rootEl.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  if (themeLabel) {
    themeLabel.textContent = theme === "dark" ? "Light" : "Dark";
  }
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark" || savedTheme === "light") {
  applyTheme(savedTheme);
} else {
  applyTheme(rootEl.getAttribute("data-theme") || "light");
}

themeToggle?.addEventListener("click", () => {
  const currentTheme = rootEl.getAttribute("data-theme");
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

// ==========================================
// 2. NAVBAR: MOBILE DRAWER & ACTIVE NAV LINK
// ==========================================
const burgerBtn = document.getElementById("burgerBtn");
const mobileDrawer = document.getElementById("mobileDrawer");
const drawerLinks = document.querySelectorAll(".drawer-link");
const navItems = document.querySelectorAll(".nav-item");

function setDrawerState(isOpen) {
  if (!burgerBtn || !mobileDrawer) return;
  mobileDrawer.classList.toggle("is-open", isOpen);
  mobileDrawer.classList.toggle("active", isOpen);
  burgerBtn.classList.toggle("is-open", isOpen);
  burgerBtn.classList.toggle("active", isOpen);
  burgerBtn.setAttribute("aria-expanded", String(isOpen));
}

burgerBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = !mobileDrawer?.classList.contains("is-open");
  setDrawerState(isOpen);
});

drawerLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setDrawerState(false);
  });
});

document.addEventListener("click", (e) => {
  if (
    mobileDrawer?.classList.contains("is-open") &&
    !mobileDrawer.contains(e.target) &&
    !burgerBtn?.contains(e.target)
  ) {
    setDrawerState(false);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    setDrawerState(false);
    closeProjectModal();
  }
});

const sections = document.querySelectorAll("main section[id]");

function updateActiveNav() {
  const scrollPos = window.scrollY + 140;

  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
      });
    }
  });
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((el) => el.classList.remove("active"));
    item.classList.add("active");
  });
});

window.addEventListener("scroll", updateActiveNav, { passive: true });

// ==========================================
// 3. FILTER SKILLS & TECHNOLOGIES
// ==========================================
const filterChips = document.querySelectorAll(".filter-chip");
const skillRows = document.querySelectorAll(".skill-row");

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const filterValue = chip.dataset.filter;

    filterChips.forEach((btn) => btn.classList.remove("is-active"));
    chip.classList.add("is-active");

    skillRows.forEach((row) => {
      const group = row.dataset.group;
      const shouldShow = filterValue === "all" || group === filterValue;
      row.style.display = shouldShow ? "" : "none";
    });
  });
});

// ==========================================
// 4. MODAL DETAIL PROYEK (#detailBackdrop)
// ==========================================
const projectsData = [
  {
    meta: "01 / UI/UX DESIGNER",
    title: "WEB SKILLAGE VENTURES",
    desc: "Aplikasi web untuk membantu pesantren memasarkan produk dan jasa yang dimiliki oleh santri Skill Village secara lebih terstruktur dan mudah diakses.",
    points: [
      "Merancang alur katalog produk dan jasa santri agar mudah dipahami pembeli.",
      "Menyusun tata letak antarmuka yang konsisten dan responsif.",
      "Menyiapkan komponen desain siap pakai untuk tahap pengembangan web."
    ],
    stack: "Tools: Figma, Pinterest"
  },
  {
    meta: "02 / UI/UX DESIGNER",
    title: "PROJECT MANDIRI",
    desc: "Eksplorasi desain mandiri yang dibuat sejak kelas 10 untuk mengasah kepekaan visual, tipografi, dan tata letak antarmuka.",
    points: [
      "Melatih konsistensi warna, kontras, dan hierarki informasi.",
      "Mengumpulkan referensi visual dan menyusun eksplorasi layout.",
      "Membangun kebiasaan dokumentasi desain sejak awal masa SMK."
    ],
    stack: "Tools: Figma, Pinterest, YouTube"
  },
  {
    meta: "03 / FINANCE & ACCOUNTING",
    title: "LAP KEUANGAN BISNIS PETERNAKAN",
    desc: "Pengelolaan pencatatan keuangan operasional bisnis peternakan, mencakup pemasukan, pengeluaran, serta rekap laba rugi bulanan.",
    points: [
      "Mencatat transaksi harian dan bulanan secara rapi dan terverifikasi.",
      "Membantu pemantauan arus kas dan pengeluaran operasional.",
      "Menyusun ringkasan laporan keuangan untuk evaluasi usaha."
    ],
    stack: "Tools: Microsoft Excel"
  }
];

const detailBackdrop = document.getElementById("detailBackdrop");
const detailClose = document.getElementById("detailClose");
const detailMeta = document.getElementById("detailMeta");
const detailTitle = document.getElementById("detailTitle");
const detailDesc = document.getElementById("detailDesc");
const detailPoints = document.getElementById("detailPoints");
const detailStack = document.getElementById("detailStack");
const projectOpenBtns = document.querySelectorAll(".proj-open");

function openProjectModal(index) {
  const item = projectsData[Number(index)];
  if (!item || !detailBackdrop) return;

  if (detailMeta) detailMeta.textContent = item.meta;
  if (detailTitle) detailTitle.textContent = item.title;
  if (detailDesc) detailDesc.textContent = item.desc;
  if (detailStack) detailStack.textContent = item.stack;

  if (detailPoints) {
    detailPoints.innerHTML = "";
    item.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      detailPoints.appendChild(li);
    });
  }

  detailBackdrop.classList.add("is-open", "active");
  detailBackdrop.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
  if (!detailBackdrop) return;
  detailBackdrop.classList.remove("is-open", "active");
  detailBackdrop.setAttribute("aria-hidden", "true");
}

projectOpenBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openProjectModal(btn.dataset.idx);
  });
});

detailClose?.addEventListener("click", closeProjectModal);

detailBackdrop?.addEventListener("click", (e) => {
  if (e.target === detailBackdrop) {
    closeProjectModal();
  }
});

// ==========================================
// 5. KONTAK LANGSUNG, SOSMED & FORM (#msgForm)
// ==========================================
const MY_EMAIL = "auliasaja0199@gmail.com";
const MY_GITHUB_URL = "https://github.com/Aulianurron";
const MY_INSTAGRAM_URL = "https://www.instagram.com/fii_qolbiee/";

document.querySelectorAll("[data-contact]").forEach((el) => {
  const type = el.dataset.contact;

  if (type === "email") {
    el.setAttribute("href", `mailto:${MY_EMAIL}`);
  } else if (type === "github") {
    el.setAttribute("href", MY_GITHUB_URL);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  } else if (type === "instagram") {
    el.setAttribute("href", MY_INSTAGRAM_URL);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  }
});

const yearEl = document.getElementById("currentYear");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const form = document.getElementById("msgForm");
const statusEl = document.getElementById("msgStatus");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const firstName = document.getElementById("firstName")?.value.trim() || "";
  const lastName = document.getElementById("lastName")?.value.trim() || "";
  const senderEmail = document.getElementById("senderEmail")?.value.trim() || "";
  const phone = document.getElementById("senderPhone")?.value.trim() || "";
  const message = document.getElementById("senderMsg")?.value.trim() || "";

  const fullName = `${firstName} ${lastName}`.trim();
  const button = form.querySelector(".send-btn");

  if (!firstName || !senderEmail || !message) {
    if (statusEl) statusEl.textContent = "Mohon lengkapi nama depan, email, dan pesan.";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(senderEmail)) {
    if (statusEl) statusEl.textContent = "Format email tidak valid.";
    return;
  }

  const payload = new URLSearchParams();
  payload.append("name", fullName);
  payload.append("email", senderEmail);
  payload.append("phone", phone || "-");
  payload.append("message", message);
  payload.append("_subject", `Pesan Portfolio dari ${fullName}`);
  payload.append("_template", "table");
  payload.append("_captcha", "false");

  if (button) {
    button.disabled = true;
    button.textContent = "Sending...";
  }
  if (statusEl) statusEl.textContent = "Sedang mengirim pesan...";

  try {
    const response = await fetch(`https://formsubmit.co/${encodeURIComponent(MY_EMAIL)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Accept": "application/json"
      },
      body: payload.toString()
    });

    const contentType = response.headers.get("content-type") || "";
    const result = contentType.includes("application/json") ? await response.json() : {};

    if (
      response.ok &&
      (result.success === true || result.success === "true" || !contentType.includes("application/json"))
    ) {
      if (statusEl) {
        statusEl.textContent = "Pesan berhasil dikirim! Cek inbox/spam untuk aktivasi FormSubmit jika baru pertama kali.";
      }
      form.reset();
    } else {
      if (statusEl) {
        statusEl.textContent = result.message || "Pesan gagal dikirim. Silakan coba lagi.";
      }
    }
  } catch (error) {
    console.error("Form Error:", error);
    if (statusEl) {
      statusEl.textContent = "Gagal mengirim pesan. Jalankan website lewat server (mis. Live Server) dan cek koneksi.";
    }
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = "Send Message";
    }
  }
});