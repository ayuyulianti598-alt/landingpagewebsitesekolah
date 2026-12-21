/* ==========================================================================
   SMK NEGERI 1 NUSANTARA - VANILLA JAVASCRIPT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ======================== 1. NAVBAR & HAMBURGER ======================== */
  const navbar = document.getElementById("navbar");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  const dropdownToggle = document.querySelector(".nav-dropdown__toggle");
  const navDropdown = document.querySelector(".nav-dropdown");
  const navLinks = document.querySelectorAll(".nav-link[href^='#'], .dropdown-link");

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburgerBtn.classList.toggle("active", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  if (dropdownToggle && navDropdown) {
    dropdownToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navDropdown.classList.toggle("open");
      dropdownToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!navDropdown.contains(e.target)) {
        navDropdown.classList.remove("open");
        dropdownToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      hamburgerBtn.classList.remove("active");
      hamburgerBtn.setAttribute("aria-expanded", "false");
      if (navDropdown) {
        navDropdown.classList.remove("open");
      }
    });
  });

  /* ======================== 2. SCROLL EFFECTS & BACK TO TOP ======================== */
  const backToTopBtn = document.getElementById("backToTopBtn");
  const sections = document.querySelectorAll("main section[id]");

  const handleScroll = () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle("scrolled", scrollY > 20);
    backToTopBtn.classList.toggle("visible", scrollY > 420);

    // Highlight active menu link based on scroll position
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute("id");
      const targetLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (targetLink) {
        targetLink.classList.toggle("active", scrollY >= top && scrollY < bottom);
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ======================== 3. SCROLL REVEAL ANIMATION ======================== */
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ======================== 4. COUNTER STATISTIK OTOMATIS ======================== */
  const statNumbers = document.querySelectorAll(".stat-number");
  let statsAnimated = false;

  const animateCounters = () => {
    statNumbers.forEach((counter) => {
      const target = Number(counter.dataset.target || 0);
      const suffix = counter.dataset.suffix || "";
      const duration = 1600;
      const startTime = performance.now();

      const updateCounter = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        counter.textContent = current.toLocaleString("id-ID") + (progress === 1 ? suffix : "");
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };

      requestAnimationFrame(updateCounter);
    });
  };

  const statsSection = document.getElementById("statistik");
  if (statsSection) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !statsAnimated) {
          statsAnimated = true;
          animateCounters();
          statsObserver.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    statsObserver.observe(statsSection);
  }

  /* ======================== 5. FILTER PRESTASI ======================== */
  const filterTabs = document.querySelectorAll(".filter-tab");
  const prestasiCards = document.querySelectorAll(".prestasi-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((btn) => btn.classList.remove("active"));
      tab.classList.add("active");
      const filter = tab.dataset.filter;

      prestasiCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  /* ======================== 6. GALERI CAROUSEL / SLIDER ======================== */
  const track = document.getElementById("carouselTrack");
  const slides = track ? Array.from(track.children) : [];
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  const dotsContainer = document.getElementById("carouselDots");
  const carouselEl = document.getElementById("galleryCarousel");

  if (track && slides.length > 0 && dotsContainer) {
    let currentSlide = 0;
    let autoplayTimer = null;

    // Create pagination dots
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel__dot" + (idx === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Lihat slide ${idx + 1}`);
      dot.addEventListener("click", () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    const goToSlide = (index) => {
      currentSlide = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, idx) => dot.classList.toggle("active", idx === currentSlide));
    };

    prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
    nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));

    const startAutoplay = () => {
      autoplayTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
    };

    const stopAutoplay = () => {
      if (autoplayTimer) clearInterval(autoplayTimer);
    };

    carouselEl.addEventListener("mouseenter", stopAutoplay);
    carouselEl.addEventListener("mouseleave", startAutoplay);
    startAutoplay();
  }

  /* ======================== 7. MODAL DETAIL PROGRAM & BERITA ======================== */
  const programData = {
    rpl: {
      tag: "Program Keahlian • RPL",
      title: "Rekayasa Perangkat Lunak (RPL)",
      body: `
        <p>Jurusan RPL membekali siswa dengan kemampuan analisis, perancangan, pengembangan, hingga pengujian perangkat lunak modern berbasis web dan mobile.</p>
        <ul>
          <li><strong>Kompetensi Utama:</strong> HTML/CSS/JavaScript, PHP/Laravel, Python, Basis Data SQL, UI/UX Design, dan Mobile Apps.</li>
          <li><strong>Mitra Industri:</strong> Software house nasional, startup teknologi, dan perusahaan BUMN.</li>
          <li><strong>Prospek Karier:</strong> Web Developer, Mobile App Developer, UI/UX Designer, QA Engineer, dan Wirausaha Digital.</li>
        </ul>
      `
    },
    tkj: {
      tag: "Program Keahlian • TKJ",
      title: "Teknik Komputer dan Jaringan (TKJ)",
      body: `
        <p>Jurusan TKJ fokus pada perakitan komputer, instalasi jaringan lokal maupun luas (LAN/WAN), administrasi server Linux, serta teknologi cloud.</p>
        <ul>
          <li><strong>Kompetensi Utama:</strong> Mikrotik &amp; Cisco Routing, Fiber Optik, Administrasi Server, Cloud Computing, dan Keamanan Jaringan.</li>
          <li><strong>Sertifikasi:</strong> MTCNA &amp; Uji Kompetensi Keahlian (UKK) berstandar BNSP.</li>
          <li><strong>Prospek Karier:</strong> Network Engineer, IT Support, System Administrator, dan Teknisi Fiber Optik.</li>
        </ul>
      `
    },
    dkv: {
      tag: "Program Keahlian • DKV",
      title: "Desain Komunikasi Visual (DKV)",
      body: `
        <p>Jurusan DKV melatih siswa menciptakan karya visual komunikatif menggunakan perangkat lunak desain profesional dan studio multimedia sekolah.</p>
        <ul>
          <li><strong>Kompetensi Utama:</strong> Desain Grafis, Ilustrasi Digital, Fotografi Komersial, Videografi, dan Motion Graphics.</li>
          <li><strong>Fasilitas Pendukung:</strong> Lab iMac/PC Desain, Studio Foto &amp; Green Screen, serta Drawing Tablet.</li>
          <li><strong>Prospek Karier:</strong> Graphic Designer, Video Editor, Content Creator, Illustrator, dan Creative Director.</li>
        </ul>
      `
    },
    akuntansi: {
      tag: "Program Keahlian • Akuntansi",
      title: "Akuntansi dan Keuangan Lembaga",
      body: `
        <p>Jurusan Akuntansi mempersiapkan tenaga profesional di bidang pencatatan transaksi, penyusunan laporan keuangan, dan administrasi perpajakan.</p>
        <ul>
          <li><strong>Kompetensi Utama:</strong> Akuntansi Perusahaan Jasa/Dagang/Manufaktur, Perpajakan, Spreadsheet, dan MYOB/Accurate.</li>
          <li><strong>Mitra Industri:</strong> Perbankan nasional, kantor akuntan publik, dan perusahaan ritel/manufaktur.</li>
          <li><strong>Prospek Karier:</strong> Staf Akuntansi, Teller Bank, Staf Pajak, Kasir Profesional, dan Auditor Junior.</li>
        </ul>
      `
    },
    bisnis: {
      tag: "Program Keahlian • Bisnis Digital",
      title: "Bisnis Digital",
      body: `
        <p>Jurusan Bisnis Digital membekali siswa dengan strategi pemasaran online, pengelolaan toko e-commerce, dan pengembangan merek di era ekonomi digital.</p>
        <ul>
          <li><strong>Kompetensi Utama:</strong> Digital Marketing, SEO/SEM, Social Media Management, Copywriting, dan Manajemen E-Commerce.</li>
          <li><strong>Praktik Nyata:</strong> Pengelolaan Teaching Factory (TeFa) Bisnis Online sekolah.</li>
          <li><strong>Prospek Karier:</strong> Digital Marketer, E-Commerce Specialist, Social Media Strategist, dan Entrepreneur.</li>
        </ul>
      `
    }
  };

  const newsData = {
    news1: {
      tag: "Berita • 10 Desember 2026",
      title: "Penandatanganan MoU Kelas Industri dengan 12 Perusahaan Teknologi",
      body: `
        <p>SMK Negeri 1 Nusantara resmi menandatangani Nota Kesepahaman (MoU) bersama 12 perusahaan teknologi nasional pada Rabu (10/12) di Aula Utama sekolah.</p>
        <p>Kerja sama ini mencakup penyelarasan kurikulum berbasis industri, program guru tamu setiap bulan, praktik kerja lapangan (PKL) terstruktur, serta jalur rekrutmen langsung bagi lulusan berprestasi.</p>
      `
    },
    news2: {
      tag: "Berita • 28 November 2026",
      title: "Gebyar Pameran Karya Inovasi Siswa & Expo Kewirausahaan 2026",
      body: `
        <p>Sebanyak 60 stan karya siswa dari seluruh program keahlian memeriahkan Gebyar Pameran Karya Inovasi 2026 yang dihadiri oleh orang tua siswa, dinas pendidikan, serta pelaku usaha lokal.</p>
        <p>Beberapa karya unggulan yang ditampilkan antara lain aplikasi manajemen sampah pintar, sistem monitoring jaringan otomatis, film pendek dokumenter, dan produk UMKM binaan jurusan Bisnis Digital.</p>
      `
    },
    news3: {
      tag: "Berita • 15 November 2026",
      title: "Workshop Kesiapan Karier & Sertifikasi Kompetensi BNSP Kelas XII",
      body: `
        <p>Menjelang kelulusan, seluruh siswa kelas XII mengikuti pembekalan kesiapan kerja dan persiapan Uji Kompetensi Keahlian (UKK) bersama asesor berlisensi BNSP.</p>
        <p>Kegiatan ini bertujuan memastikan setiap lulusan memiliki portofolio profesional dan sertifikat kompetensi yang diakui secara nasional maupun industri.</p>
      `
    }
  };

  const infoModal = document.getElementById("infoModal");
  const infoModalTag = document.getElementById("infoModalTag");
  const infoModalTitle = document.getElementById("infoModalTitle");
  const infoModalBody = document.getElementById("infoModalBody");
  const ppdbModal = document.getElementById("ppdbModal");
  const openPpdbModalBtn = document.getElementById("openPpdbModalBtn");

  const openModal = (modalEl) => {
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = (modalEl) => {
    modalEl.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".open-program-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = programData[btn.dataset.program];
      if (!item) return;
      infoModalTag.textContent = item.tag;
      infoModalTitle.textContent = item.title;
      infoModalBody.innerHTML = item.body;
      openModal(infoModal);
    });
  });

  document.querySelectorAll(".open-news-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = newsData[btn.dataset.news];
      if (!item) return;
      infoModalTag.textContent = item.tag;
      infoModalTitle.textContent = item.title;
      infoModalBody.innerHTML = item.body;
      openModal(infoModal);
    });
  });

  if (openPpdbModalBtn && ppdbModal) {
    openPpdbModalBtn.addEventListener("click", () => openModal(ppdbModal));
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      const targetId = el.getAttribute("data-close-modal");
      const targetModal = document.getElementById(targetId);
      if (targetModal) closeModal(targetModal);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!infoModal.hidden) closeModal(infoModal);
      if (!ppdbModal.hidden) closeModal(ppdbModal);
    }
  });

  /* ======================== 8. VALIDASI FORMULIR KONTAK ======================== */
  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");

  const setFieldError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    input.classList.toggle("invalid", Boolean(message));
    errorEl.textContent = message;
  };

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const subject = document.getElementById("contactSubject").value.trim();
      const message = document.getElementById("contactMessage").value.trim();

      let isValid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name.length < 3) {
        setFieldError("contactName", "nameError", "Nama lengkap minimal 3 karakter.");
        isValid = false;
      } else {
        setFieldError("contactName", "nameError", "");
      }

      if (!emailRegex.test(email)) {
        setFieldError("contactEmail", "emailError", "Masukkan alamat email yang valid.");
        isValid = false;
      } else {
        setFieldError("contactEmail", "emailError", "");
      }

      if (subject.length < 3) {
        setFieldError("contactSubject", "subjectError", "Subjek pesan wajib diisi.");
        isValid = false;
      } else {
        setFieldError("contactSubject", "subjectError", "");
      }

      if (message.length < 10) {
        setFieldError("contactMessage", "messageError", "Pesan minimal 10 karakter.");
        isValid = false;
      } else {
        setFieldError("contactMessage", "messageError", "");
      }

      if (!isValid) {
        contactFeedback.className = "form-feedback error";
        contactFeedback.textContent = "Mohon periksa kembali data formulir Anda.";
        return;
      }

      contactFeedback.className = "form-feedback success";
      contactFeedback.textContent = `Terima kasih, ${name}! Pesan Anda telah berhasil dikirim. Tim kami akan segera menghubungi Anda.`;
      contactForm.reset();
    });
  }

  /* ======================== 9. VALIDASI FORMULIR PPDB ======================== */
  const ppdbForm = document.getElementById("ppdbForm");
  const ppdbFeedback = document.getElementById("ppdbFeedback");

  if (ppdbForm) {
    ppdbForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("ppdbName").value.trim();
      const school = document.getElementById("ppdbSchool").value.trim();
      const major = document.getElementById("ppdbMajor").value;
      const phone = document.getElementById("ppdbPhone").value.trim();

      if (name.length < 3 || school.length < 3 || !major || phone.length < 10) {
        ppdbFeedback.className = "form-feedback error";
        ppdbFeedback.textContent = "Mohon lengkapi seluruh data pendaftaran dengan benar.";
        return;
      }

      ppdbFeedback.className = "form-feedback success";
      ppdbFeedback.textContent = `Pendaftaran atas nama ${name} untuk jurusan ${major} berhasil dicatat! Panitia PPDB akan menghubungi nomor ${phone}.`;
      ppdbForm.reset();
    });
  }
});

