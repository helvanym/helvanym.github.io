document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) lucide.createIcons();

      // ================= DATA =================
      const bioTokens = [
        { text: "Lulusan", type: "" },
        { text: "Ilmu", type: "accent" },
        { text: "Komunikasi", type: "accent" },
        { text: "(Broadcasting)", type: "accent" },
        { text: "Universitas", type: "" },
        { text: "Mercu", type: "" },
        { text: "Buana", type: "" },
        { text: "Yogyakarta", type: "" },
        { text: "dengan", type: "" },
        { text: "fondasi", type: "" },
        { text: "kuat", type: "" },
        { text: "dalam", type: "" },
        { text: "komunikasi", type: "coral" },
        { text: "efektif,", type: "coral" },
        { text: "produksi", type: "" },
        { text: "konten", type: "" },
        { text: "digital,", type: "" },
        { text: "dan", type: "" },
        { text: "jurnalistik.", type: "" },
        { text: "Berpengalaman", type: "" },
        { text: "2", type: "accent" },
        { text: "tahun", type: "accent" },
        { text: "di", type: "" },
        { text: "Customer", type: "coral" },
        { text: "Support", type: "coral" },
        { text: "pasar", type: "" },
        { text: "internasional,", type: "" },
        { text: "terbiasa", type: "" },
        { text: "memberikan", type: "" },
        { text: "solusi", type: "" },
        { text: "akurat", type: "" },
        { text: "dan", type: "" },
        { text: "konsisten", type: "" },
        { text: "melampaui", type: "" },
        { text: "target", type: "accent" },
        { text: "kualitas.", type: "accent" }
      ];

      const dummyProjects = [
        {
          id: "proj-01",
          num: "01",
          category: "content",
          categoryLabel: "Content & Social",
          title: "Daily Short-Form Video Campaign",
          subtitle: "Sample Dummy · Terinspirasi Pengalaman Everest Project",
          accentBg: "#FCE7F3",
          accentText: "#9D174D",
          mainImg: "assets/content-creator.jpg",
          sideImg1: "assets/broadcasting.jpg",
          sideImg2: "assets/customer-support.jpg",
          summary: "Contoh studi kasus produksi konten video harian (4 video/hari) untuk 2 lini produk sekaligus, mulai dari ideasi skrip, pengambilan gambar, editing CapCut, hingga laporan analitik mingguan.",
          deliverables: ["Content Calendar 4 Video/Hari", "Editing CapCut & Desain Canva", "Weekly Audience Analytics Report"],
          tools: ["CapCut", "Canva", "Social Media Analytics", "Excel Reporting"],
          metric: "4 Videos / Day · 2 Managed Products"
        },
        {
          id: "proj-02",
          num: "02",
          category: "broadcasting",
          categoryLabel: "Broadcasting",
          title: "Live Studio Rundown & Voice-Over Reel",
          subtitle: "Sample Dummy · Terinspirasi Pengalaman TVRI Yogyakarta",
          accentBg: "#EDE9FE",
          accentText: "#5B21B6",
          mainImg: "assets/broadcasting.jpg",
          sideImg1: "assets/content-creator.jpg",
          sideImg2: "assets/customer-support.jpg",
          summary: "Contoh dokumentasi pengelolaan alur siaran langsung sebagai Floor Director, kategorisasi hard & soft news, naskah produksi TV (KOMINFO), serta sampel voice-over segmen berita.",
          deliverables: ["Live Studio Floor Direction Sheet", "Hard & Soft News Categorization", "News Voice-Over & On-Site Interview"],
          tools: ["TV Scriptwriting", "Broadcast Rundown", "Voice-Over", "Live Reporting"],
          metric: "Live Broadcast · KOMINFO Certified"
        },
        {
          id: "proj-03",
          num: "03",
          category: "support",
          categoryLabel: "Customer Experience",
          title: "Global Customer Care SOP & Resolution Flow",
          subtitle: "Sample Dummy · Terinspirasi Pengalaman PT Teleperformance",
          accentBg: "#E0F2FE",
          accentText: "#1E40AF",
          mainImg: "assets/customer-support.jpg",
          sideImg1: "assets/content-creator.jpg",
          sideImg2: "assets/broadcasting.jpg",
          summary: "Contoh studi kasus alur penanganan tiket pelanggan internasional lintas bahasa melalui email & in-app report yang menjaga kepatuhan SOP sekaligus kecepatan penyelesaian harian.",
          deliverables: ["Multilingual Response Templates", "SOP Escalation Checklist", "Daily High-Volume Case Workflow"],
          tools: ["CRM Tools", "Email & In-App Support", "Quality Assurance", "Bilingual ID/EN"],
          metric: "100–200 Daily Cases · Global Market"
        },
        {
          id: "proj-04",
          num: "04",
          category: "content",
          categoryLabel: "Content & Social",
          title: "Pastel Social Media Brand Kit & Weekly Digest",
          subtitle: "Sample Dummy · Template Visual & Laporan Konten",
          accentBg: "#DCFCE7",
          accentText: "#166534",
          mainImg: "assets/content-creator.jpg",
          sideImg1: "assets/customer-support.jpg",
          sideImg2: "assets/broadcasting.jpg",
          summary: "Contoh kit identitas visual media sosial bernuansa pastel untuk menjaga konsistensi feed, carousel edukatif, serta ringkasan metrik pertumbuhan mingguan.",
          deliverables: ["Canva Carousel System", "Tone-of-Voice Copywriting Guide", "Weekly KPI Summary Deck"],
          tools: ["Canva", "PowerPoint", "Copywriting", "Content Strategy"],
          metric: "Consistent Visual Identity · Ready to Swap"
        }
      ];

      const processSteps = [
        {
          num: "01",
          title: "Discover & Listen",
          sub: "Audience Research / Brief / Case Investigation",
          desc: "Memahami audiens, tujuan brand, atau akar permasalahan pelanggan secara mendalam sebelum menyusun strategi komunikasi."
        },
        {
          num: "02",
          title: "Plan & Script",
          sub: "Content Calendar / TV Scriptwriting / SOP Alignment",
          desc: "Merancang struktur pesan, naskah visual, atau alur penyelesaian yang jelas, terstruktur, dan sesuai standar kualitas."
        },
        {
          num: "03",
          title: "Produce & Execute",
          sub: "Video Editing / Live Direction / Case Resolution",
          desc: "Eksekusi cepat dan teliti—baik saat mengedit 4 video harian, mengarahkan studio siaran, maupun menangani ratusan tiket global."
        },
        {
          num: "04",
          title: "Analyze & Report",
          sub: "Audience Analytics / QA Standards / Weekly Report",
          desc: "Mengevaluasi performa konten atau tingkat kepuasan pelanggan dan merangkumnya menjadi laporan mingguan yang mudah ditindaklanjuti."
        }
      ];

      // ================= TOAST HELPER =================
      let toastTimer = null;
      const toastEl = document.getElementById('toast');
      const toastText = document.getElementById('toastText');
      function showToast(msg) {
        toastText.textContent = msg;
        toastEl.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toastEl.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
        }, 2800);
      }

      // ================= THEME SWITCHER =================
      const themeBtns = document.querySelectorAll('[data-theme-btn]');
      function applyTheme(theme) {
        if (theme === 'lavender') {
          document.documentElement.removeAttribute('data-theme');
        } else {
          document.documentElement.setAttribute('data-theme', theme);
        }
        themeBtns.forEach(btn => {
          const active = btn.getAttribute('data-theme-btn') === theme;
          btn.classList.toggle('ring-2', active);
          btn.classList.toggle('scale-110', active);
        });
        try { localStorage.setItem('helvany_pastel_theme', theme); } catch (e) {}
      }
      themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const t = btn.getAttribute('data-theme-btn');
          applyTheme(t);
          showToast(`Tema pastel diubah ke ${t.charAt(0).toUpperCase() + t.slice(1)}`);
        });
      });
      try {
        const savedTheme = localStorage.getItem('helvany_pastel_theme');
        if (savedTheme) applyTheme(savedTheme);
      } catch (e) {}

      // ================= MOBILE MENU =================
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      const mobileMenu = document.getElementById('mobileMenu');
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
      document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
      });

      // ================= HERO PHOTO UPLOADER =================
      const photoInput = document.getElementById('heroPhotoInput');
      const photoPreview = document.getElementById('heroPhotoPreview');
      const photoPlaceholder = document.getElementById('heroPhotoPlaceholder');
      const resetPhotoBtn = document.getElementById('resetPhotoBtn');
      const uploadPhotoLabel = document.getElementById('uploadPhotoLabel');
      const dropzone = document.getElementById('heroPhotoDropzone');

      function setHeroPhoto(dataUrl) {
        photoPreview.src = dataUrl;
        photoPreview.classList.remove('hidden');
        photoPlaceholder.classList.add('hidden');
        resetPhotoBtn.classList.remove('hidden');
        uploadPhotoLabel.textContent = 'Ganti Foto';
      }

      function handlePhotoFile(file) {
        if (!file || !file.type.startsWith('image/')) {
          showToast('Pilih file gambar (JPG, PNG, WebP)');
          return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
          setHeroPhoto(ev.target.result);
          showToast('Foto profil berhasil dipasang di Hero!');
        };
        reader.readAsDataURL(file);
      }

      photoInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) handlePhotoFile(e.target.files[0]);
      });

      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('ring-4', 'ring-purple-300');
      });
      dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('ring-4', 'ring-purple-300');
      });
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('ring-4', 'ring-purple-300');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) handlePhotoFile(e.dataTransfer.files[0]);
      });

      resetPhotoBtn.addEventListener('click', () => {
        photoPreview.src = '';
        photoPreview.classList.add('hidden');
        photoPlaceholder.classList.remove('hidden');
        resetPhotoBtn.classList.add('hidden');
        uploadPhotoLabel.textContent = 'Upload Foto';
        photoInput.value = '';
        showToast('Foto profil dikembalikan ke slot default');
      });

      // ================= FANNED 3D CARDS =================
      const fanCards = document.querySelectorAll('.fan-card');
      fanCards.forEach(card => {
        card.addEventListener('click', () => {
          fanCards.forEach(c => c.classList.remove('is-active'));
          card.classList.add('is-active');
        });
      });

      // ================= KINETIC SCROLL-REVEAL BIO =================
      const kineticBioEl = document.getElementById('kineticBio');
      kineticBioEl.innerHTML = bioTokens.map(tok => {
        const cls = tok.type === 'accent' ? 'kinetic-word is-accent' : tok.type === 'coral' ? 'kinetic-word is-coral' : 'kinetic-word';
        return `<span class="${cls}">${tok.text}</span> `;
      }).join('');
      const kineticWordEls = kineticBioEl.querySelectorAll('.kinetic-word');

      function updateScrollEffects() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        document.getElementById('scrollProgress').style.width = pct + '%';

        // Kinetic bio illumination based on viewport position
        const rect = kineticBioEl.getBoundingClientRect();
        const winH = window.innerHeight;
        const start = winH * 0.88;
        const end = winH * 0.25;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        const litCount = Math.floor(progress * kineticWordEls.length);
        kineticWordEls.forEach((el, idx) => {
          el.classList.toggle('is-lit', idx <= litCount);
        });
      }
      window.addEventListener('scroll', updateScrollEffects, { passive: true });
      updateScrollEffects();

      // ================= PROJECTS RENDER & FILTER =================
      const projectsContainer = document.getElementById('projectsContainer');
      const filterBtns = document.querySelectorAll('.filter-btn');

      function renderProjects(filter = 'all') {
        const list = filter === 'all' ? dummyProjects : dummyProjects.filter(p => p.category === filter);
        projectsContainer.innerHTML = list.map((p, idx) => `
          <article class="stack-card rounded-[2rem] p-5 sm:p-7 border border-white/10 shadow-2xl transition-all" style="--stack-idx:${idx}; background: var(--bg-dark-card);">
            <div class="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div class="flex items-center gap-4">
                <span class="font-display font-extrabold text-3xl sm:text-5xl text-white/30">${p.num}</span>
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold" style="background:${p.accentBg}; color:${p.accentText};">${p.categoryLabel}</span>
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white/75">Dummy Sample</span>
                  </div>
                  <h3 class="font-display font-extrabold text-xl sm:text-2xl text-white mt-1">${p.title}</h3>
                </div>
              </div>
              <button type="button" data-open-project="${p.id}" class="open-project-btn px-4 py-2 rounded-full text-xs font-bold border border-white/25 hover:bg-white hover:text-[#262135] transition-all inline-flex items-center gap-1.5">
                <span>View Project</span>
                <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
              </button>
            </div>

            <!-- Video 1 Bento Collage (2 small left + 1 large right) -->
            <div class="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4">
              <div class="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-4">
                <div class="rounded-2xl overflow-hidden bg-white/5 p-4 flex flex-col justify-between min-h-[110px] border border-white/10">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-purple-200">Highlight Metric</span>
                  <p class="font-display font-bold text-base sm:text-lg text-white mt-2">${p.metric}</p>
                </div>
                <div class="rounded-2xl overflow-hidden h-28 sm:h-32 border border-white/10">
                  <img src="${p.sideImg1}" alt="${p.title} preview" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
              <div class="sm:col-span-7 rounded-2xl overflow-hidden h-52 sm:h-64 border border-white/10 relative group">
                <img src="${p.mainImg}" alt="${p.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div class="absolute inset-x-3 bottom-3 px-3.5 py-2 rounded-xl bg-black/55 backdrop-blur-md text-xs text-white/90 flex items-center justify-between">
                  <span class="truncate">${p.subtitle}</span>
                  <span class="font-bold text-purple-200 shrink-0 ml-2">Detail →</span>
                </div>
              </div>
            </div>
          </article>
        `).join('');

        if (window.lucide) lucide.createIcons();
        document.querySelectorAll('.open-project-btn').forEach(btn => {
          btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-open-project')));
        });
      }

      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const filter = btn.getAttribute('data-filter');
          filterBtns.forEach(b => {
            const active = b === btn;
            b.className = active
              ? 'filter-btn px-4 py-2 rounded-full text-xs font-bold bg-white text-[var(--bg-dark)] transition-all'
              : 'filter-btn px-4 py-2 rounded-full text-xs font-bold bg-white/10 text-white/80 hover:bg-white/20 transition-all';
          });
          renderProjects(filter);
        });
      });
      renderProjects('all');

      // ================= PROJECT MODAL =================
      const projectModal = document.getElementById('projectModal');
      const projectModalContent = document.getElementById('projectModalContent');
      function openProjectModal(id) {
        const p = dummyProjects.find(item => item.id === id);
        if (!p) return;
        projectModalContent.innerHTML = `
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="px-3 py-1 rounded-full text-xs font-bold" style="background:${p.accentBg}; color:${p.accentText};">${p.categoryLabel}</span>
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">Contoh Dummy Project</span>
          </div>
          <h3 class="font-display font-extrabold text-2xl sm:text-3xl text-[var(--ink-main)]">${p.title}</h3>
          <p class="text-xs font-semibold text-[var(--ink-muted)] mt-1">${p.subtitle}</p>
          <img src="${p.mainImg}" alt="${p.title}" class="w-full h-56 object-cover rounded-2xl mt-5 border border-black/5" />
          <p class="text-sm text-[var(--ink-muted)] mt-5 leading-relaxed">${p.summary}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
            <div class="p-4 rounded-2xl bg-[var(--bg-base)] border border-black/5">
              <p class="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">Deliverables</p>
              <ul class="space-y-1.5 text-xs font-medium text-[var(--ink-main)]">
                ${p.deliverables.map(d => `<li class="flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-purple-400"></span>${d}</li>`).join('')}
              </ul>
            </div>
            <div class="p-4 rounded-2xl bg-[var(--bg-base)] border border-black/5">
              <p class="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">Tools &amp; Skills</p>
              <div class="flex flex-wrap gap-1.5">
                ${p.tools.map(t => `<span class="px-2.5 py-1 rounded-full bg-white border border-black/5 text-xs font-semibold">${t}</span>`).join('')}
              </div>
            </div>
          </div>
          <div class="mt-5 p-3.5 rounded-2xl text-xs font-medium flex items-center gap-2" style="background: var(--accent-primary-soft); color: var(--ink-main);">
            <i data-lucide="info" class="w-4 h-4 shrink-0 text-[var(--accent-primary)]"></i>
            <span>Ini adalah <strong>contoh dummy project</strong> sebagai kerangka prototype. Nantinya gambar, link video, dan deskripsi bisa langsung diganti dengan hasil proyek asli Helvany.</span>
          </div>
        `;
        projectModal.classList.remove('hidden');
        projectModal.classList.add('flex');
        if (window.lucide) lucide.createIcons();
      }

      document.getElementById('closeProjectModal').addEventListener('click', () => {
        projectModal.classList.add('hidden');
        projectModal.classList.remove('flex');
      });
      projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
          projectModal.classList.add('hidden');
          projectModal.classList.remove('flex');
        }
      });

      // ================= MY PROCESS INTERACTIVE PILLS =================
      const processListEl = document.getElementById('processList');
      const processDetailTitle = document.getElementById('processDetailTitle');
      const processDetailDesc = document.getElementById('processDetailDesc');
      let activeProcessIdx = 2; // Highlight 03 by default like Video 2

      function renderProcess() {
        processListEl.innerHTML = processSteps.map((step, idx) => `
          <button type="button" data-proc-idx="${idx}" class="process-row w-full text-left px-5 sm:px-7 py-5 rounded-full bg-white border border-black/10 flex items-center justify-between gap-4 ${idx === activeProcessIdx ? 'is-active' : ''}">
            <div class="flex items-center gap-4 sm:gap-5">
              <span class="process-num w-10 h-10 rounded-full border border-black/15 flex items-center justify-center font-display font-bold text-xs shrink-0">${step.num}</span>
              <span class="font-display font-extrabold text-lg sm:text-xl">${step.title}</span>
            </div>
            <span class="process-sub hidden sm:block text-xs font-medium text-[var(--ink-muted)] text-right">${step.sub}</span>
          </button>
        `).join('');

        const activeStep = processSteps[activeProcessIdx];
        processDetailTitle.textContent = `${activeStep.num} · ${activeStep.title}`;
        processDetailDesc.textContent = activeStep.desc;

        processListEl.querySelectorAll('.process-row').forEach(row => {
          row.addEventListener('click', () => {
            activeProcessIdx = Number(row.getAttribute('data-proc-idx'));
            renderProcess();
          });
        });
      }
      renderProcess();

      // ================= CV MODAL =================
      const cvModal = document.getElementById('cvModal');
      function openCvModal() {
        cvModal.classList.remove('hidden');
        cvModal.classList.add('flex');
      }
      ['heroCvBtn', 'expCvBtn', 'footerCvBtn'].forEach(id => {
        document.getElementById(id).addEventListener('click', openCvModal);
      });
      document.getElementById('closeCvModal').addEventListener('click', () => {
        cvModal.classList.add('hidden');
        cvModal.classList.remove('flex');
      });
      cvModal.addEventListener('click', (e) => {
        if (e.target === cvModal) {
          cvModal.classList.add('hidden');
          cvModal.classList.remove('flex');
        }
      });
      document.getElementById('printCvBtn').addEventListener('click', () => window.print());

      // ================= CONTACT MODAL =================
      const contactModal = document.getElementById('contactModal');
      const contactModalTag = document.getElementById('contactModalTag');
      const senderTopic = document.getElementById('senderTopic');

      function openContactModal(mode) {
        if (mode === 'project') {
          contactModalTag.textContent = 'Discuss a Project';
          senderTopic.value = 'Content Creation';
        } else {
          contactModalTag.textContent = 'Send a Message';
          senderTopic.value = 'General Message';
        }
        contactModal.classList.remove('hidden');
        contactModal.classList.add('flex');
      }

      ['navContactBtn', 'heroContactBtn', 'footerMessageBtn'].forEach(id => {
        document.getElementById(id).addEventListener('click', () => openContactModal('message'));
      });
      document.getElementById('footerDiscussBtn').addEventListener('click', () => openContactModal('project'));

      document.getElementById('closeContactModal').addEventListener('click', () => {
        contactModal.classList.add('hidden');
        contactModal.classList.remove('flex');
      });
      contactModal.addEventListener('click', (e) => {
        if (e.target === contactModal) {
          contactModal.classList.add('hidden');
          contactModal.classList.remove('flex');
        }
      });

      document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('senderName').value.trim();
        contactModal.classList.add('hidden');
        contactModal.classList.remove('flex');
        e.target.reset();
        showToast(`Terima kasih, ${name}! Pesan prototype terkirim ke Helvany.`);
      });

      // ================= COPY TO CLIPBOARD & SOCIAL PLACEHOLDERS =================
      document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const text = btn.getAttribute('data-copy');
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => showToast(`Berhasil disalin: ${text}`)).catch(() => fallbackCopy(text));
          } else {
            fallbackCopy(text);
          }
        });
      });

      function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast(`Berhasil disalin: ${text}`); }
        catch (err) { showToast(`Kontak: ${text}`); }
        document.body.removeChild(ta);
      }

      document.querySelectorAll('.social-placeholder-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const platform = btn.getAttribute('data-platform');
          showToast(`Tautan ${platform} siap dihubungkan ke akun asli Helvany`);
        });
      });
    });
