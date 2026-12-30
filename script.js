document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) lucide.createIcons();

      // ================= DATA =================
      let currentLang = 'en';
      try {
        const savedLang = localStorage.getItem('hm_portfolio_lang');
        if (savedLang === 'en' || savedLang === 'id') currentLang = savedLang;
      } catch (e) {}

      const I18N = {
        en: {
          navAbout: 'About',
          navProjects: 'Projects',
          navContact: 'Contact',
          navContactBtn: 'Contact Me',
          heroHeadline: 'HI. I\'M HEL<span style="color: var(--accent-primary);">VANY</span><br />MUTIA',
          badge1: 'Customer Expert',
          badge2: 'Voice-Over',
          badge3: 'Broadcasting',
          badge4: 'Content Creator',
          badge5: 'Video Editing',
          badge6: 'Scriptwriting',
          heroSub1: 'Scroll down to explore my work —',
          heroSub2: "and let’s collaborate to bring your next project to life.",
          highlightsBadge: 'Highlights',
          introHeading: 'Turning <span style="color: var(--accent-secondary);">stories</span> into impact, and <span style="color: var(--accent-primary);">empathy</span> into seamless digital experiences.',
          introBody: 'Combining a <strong>Communication &amp; Multimedia (Broadcasting)</strong> degree with 2 years of international <strong>Customer Service Expert</strong> experience across ASEAN, APAC, EMEA, and LATAM markets, alongside hands-on content creation, voice-over, and editorial journalism.',
          coreAreasLabel: 'Core Areas:',
          core1: 'Customer Experience',
          core2: 'Content Creation',
          core3: 'Broadcasting & VO',
          core4: 'Editorial & Design',
          fan0Tag: 'Broadcasting',
          fan0Title: 'TVRI Voice-Over & Floor Director',
          fan0Sub: 'Live Studio & News Highlights',
          fan1Tag: 'Content Creator',
          fan1Title: '752K+ Viral TikTok Views',
          fan1Sub: '@Vay_luvblog · Culinary & Travel',
          fan2Tag: 'Editorial',
          fan2Title: 'Narrative Writer & Designer',
          fan2Sub: 'Ruang Perubahan · Visual News',
          fan3Tag: 'Brand Reels',
          fan3Title: '4 Videos / Day Pipeline',
          fan3Sub: '@TheEverestProject · 57.8K Views',
          fan4Tag: 'Poster Design',
          fan4Title: 'Film & Tourism Posters',
          fan4Sub: 'PALSU Short Movie & Danau Ranau',
          fan5Tag: 'Photojournalism',
          fan5Title: 'Human Interest Series',
          fan5Sub: 'Documentary Stories & Portraits',
          aboutHeading: 'About Me',
          stat1Sub: 'GPA / 4.00 · Broadcasting',
          stat2Val: '2+ Yrs',
          stat2Sub: 'Customer Service Expert',
          stat3Sub: 'Top Organic Video Views',
          stat4Val: '4 Regions',
          capHeading: 'Capabilities',
          capSub: 'Bridging global customer operations, digital content production, and broadcast storytelling with empathy and precision. From managing multilingual support across four international regions to directing live studio broadcasts and producing daily short-form content, every skill below is backed by real-world execution.',
          cap1Title: 'Customer Experience & Account Safety',
          cap1Desc: 'Localized & multilingual support across ASEAN, APAC, EMEA, and LATAM markets—handling music product guidance, policy reviews, appeals, low DSAT, and stable AHT.',
          cap2Title: 'Content Creation & Video Editing',
          cap2Desc: 'Daily short-form video planning (up to 4 videos/day), shooting, and editing using CapCut, VN, Adobe Lightroom, and Canva for culinary, tourism, and product campaigns.',
          cap3Title: 'Broadcasting, Voice-Over & Scriptwriting',
          cap3Desc: 'Live studio floor direction, on-site reporting, KOMINFO-certified TV scriptwriting, and engaging voice-overs for television news and digital reels.',
          cap4Title: 'Editorial Writing & Social Media Design',
          cap4Desc: 'Sourcing breaking news into narrative carousels, cohesive Instagram grid feeds, posters, promotional UMKM banners, and weekly audience analytics reports.',
          projHeading: 'Project<br />Portfolio',
          filterAll: 'All (11)',
          filterDesign: 'Design & Photo (05)',
          filterVideo: 'Video & Voice-Over (03)',
          filterContent: 'Content & Editorial (03)',
          workflowHeading: 'Workflow',
          workflowSub: 'A structured, empathetic approach applied across global customer advocacy, short-form content creation, and broadcast media production.',
          workflowSub2: 'Every project begins by listening closely to audience needs, brand tone, and platform standards—then turning those insights into clear scripts, engaging visuals, and consistent, measurable results from first brief to final delivery.',
          contactKicker: 'Open for Opportunities & Collaboration',
          contactHeading: "Let's work together.",
          contactSub: 'Available for Customer Experience, Content Creation, Broadcasting, Voice-Over, Editorial roles, and more.',
          sendMessageBtn: 'Send Message',
          previewCvBtn: 'Preview CV',
          backToPortfolio: 'Back to Portfolio',
          prevBtn: 'Prev',
          nextBtn: 'Next',
          downloadCvBtn: 'Download CV',
          modalContactTitle: 'Contact Helvany Mutia',
          modalContactSub: 'Fill out the form below to send your message directly via WhatsApp or Email.',
          labelName: 'Your Name',
          labelMessage: 'Message',
          btnSendWa: 'Send via WhatsApp',
          btnSendEmail: 'Send via Email',
          phName: 'e.g., Alex from Creative Studio',
          phMessage: 'Write your message or opportunity details...'
        },
        id: {
          navAbout: 'Tentang',
          navProjects: 'Proyek',
          navContact: 'Kontak',
          navContactBtn: 'Hubungi Saya',
          heroHeadline: 'HALO. SAYA HEL<span style="color: var(--accent-primary);">VANY</span><br />MUTIA',
          badge1: 'Layanan Pelanggan',
          badge2: 'Pengisi Suara',
          badge3: 'Penyiaran',
          badge4: 'Kreator Konten',
          badge5: 'Edit Video',
          badge6: 'Penulis Naskah',
          heroSub1: 'Gulir ke bawah untuk melihat karya saya —',
          heroSub2: 'dan mari berkolaborasi mewujudkan proyek Anda berikutnya.',
          highlightsBadge: 'Sorotan',
          introHeading: 'Mengubah <span style="color: var(--accent-secondary);">cerita</span> jadi dampak, dan <span style="color: var(--accent-primary);">empati</span> jadi pengalaman digital yang berkesan.',
          introBody: 'Memadukan gelar <strong>Ilmu Komunikasi &amp; Multimedia (Penyiaran)</strong> dengan 2 tahun pengalaman sebagai <strong>Customer Service Expert</strong> internasional di pasar ASEAN, APAC, EMEA, dan LATAM, serta produksi konten, pengisi suara, dan jurnalisme editorial.',
          coreAreasLabel: 'Bidang Utama:',
          core1: 'Pengalaman Pelanggan',
          core2: 'Pembuatan Konten',
          core3: 'Penyiaran & VO',
          core4: 'Editorial & Desain',
          fan0Tag: 'Penyiaran',
          fan0Title: 'Voice-Over & Floor Director TVRI',
          fan0Sub: 'Studio Langsung & Berita TV',
          fan1Tag: 'Kreator Konten',
          fan1Title: '752K+ Penayangan Viral TikTok',
          fan1Sub: '@Vay_luvblog · Kuliner & Wisata',
          fan2Tag: 'Editorial',
          fan2Title: 'Penulis Narasi & Desainer',
          fan2Sub: 'Ruang Perubahan · Berita Visual',
          fan3Tag: 'Konten Brand',
          fan3Title: 'Produksi 4 Video / Hari',
          fan3Sub: '@TheEverestProject · 57.8K Tayangan',
          fan4Tag: 'Desain Poster',
          fan4Title: 'Poster Film & Pariwisata',
          fan4Sub: 'Film Pendek PALSU & Danau Ranau',
          fan5Tag: 'Fotojurnalistik',
          fan5Title: 'Seri Human Interest',
          fan5Sub: 'Kisah Dokumenter & Potret',
          aboutHeading: 'Tentang Saya',
          stat1Sub: 'IPK / 4.00 · Penyiaran',
          stat2Val: '2+ Thn',
          stat2Sub: 'Customer Service Expert',
          stat3Sub: 'Penayangan Organik Tertinggi',
          stat4Val: '4 Wilayah',
          capHeading: 'Kapabilitas',
          capSub: 'Menghubungkan operasional pelanggan global, produksi konten digital, dan penceritaan siaran dengan empati dan presisi. Mulai dari menangani dukungan multibahasa lintas empat kawasan internasional hingga mengarahkan siaran studio langsung dan memproduksi konten video harian, setiap kemampuan di bawah ini lahir dari pengalaman kerja nyata.',
          cap1Title: 'Pengalaman Pelanggan & Keamanan Akun',
          cap1Desc: 'Dukungan pelanggan multibahasa di pasar ASEAN, APAC, EMEA, dan LATAM—menangani panduan produk musik, peninjauan kebijakan, banding, DSAT rendah, dan AHT stabil.',
          cap2Title: 'Pembuatan Konten & Editing Video',
          cap2Desc: 'Perencanaan video pendek harian (hingga 4 video/hari), pengambilan gambar, dan penyuntingan menggunakan CapCut, VN, Adobe Lightroom, dan Canva untuk kampanye kuliner, wisata, dan produk.',
          cap3Title: 'Penyiaran, Pengisi Suara & Penulisan Naskah',
          cap3Desc: 'Pengarahan lantai studio langsung, liputan lapangan, penulisan naskah TV bersertifikat KOMINFO, serta pengisian suara yang menarik untuk berita televisi dan reel digital.',
          cap4Title: 'Penulisan Editorial & Desain Media Sosial',
          cap4Desc: 'Mengolah berita terkini menjadi karusel narasi, desain grid Instagram yang selaras, poster, banner promosi UMKM, serta laporan analitik audiens mingguan.',
          projHeading: 'Portofolio<br />Proyek',
          filterAll: 'Semua (11)',
          filterDesign: 'Desain & Foto (05)',
          filterVideo: 'Video & Voice-Over (03)',
          filterContent: 'Konten & Editorial (03)',
          workflowHeading: 'Alur Kerja',
          workflowSub: 'Pendekatan terstruktur dan penuh empati yang diterapkan dalam layanan pelanggan global, produksi konten kreatif, serta media penyiaran.',
          workflowSub2: 'Setiap projek dimulai dengan memahami kebutuhan audiens, karakter merek, dan standar platform secara saksama—lalu mengolahnya menjadi naskah yang jelas, visual yang menarik, serta hasil yang konsisten dan terukur dari konsep awal hingga tayang.',
          contactKicker: 'Terbuka untuk Peluang & Kolaborasi',
          contactHeading: 'Mari bekerja sama.',
          contactSub: 'Tersedia untuk peran Pengalaman Pelanggan, Pembuatan Konten, Penyiaran, Pengisi Suara, Editorial, dan lainnya.',
          sendMessageBtn: 'Kirim Pesan',
          previewCvBtn: 'Lihat CV',
          backToPortfolio: 'Kembali ke Portofolio',
          prevBtn: 'Sebelumnya',
          nextBtn: 'Berikutnya',
          downloadCvBtn: 'Unduh CV',
          modalContactTitle: 'Hubungi Helvany Mutia',
          modalContactSub: 'Isi formulir di bawah ini untuk mengirim pesan langsung melalui WhatsApp atau Email.',
          labelName: 'Nama Anda',
          labelMessage: 'Pesan',
          btnSendWa: 'Kirim via WhatsApp',
          btnSendEmail: 'Kirim via Email',
          phName: 'cth., Budi dari Studio Kreatif',
          phMessage: 'Tulis pesan atau detail peluang kolaborasi Anda...'
        }
      };

      const bioTokensId = [
        { text: "Lulusan", type: "" },
        { text: "Ilmu", type: "accent" },
        { text: "Komunikasi", type: "accent" },
        { text: "bidang", type: "" },
        { text: "Broadcasting", type: "plum" },
        { text: "dengan", type: "" },
        { text: "pengalaman", type: "" },
        { text: "lebih", type: "" },
        { text: "dari", type: "" },
        { text: "2", type: "accent" },
        { text: "tahun", type: "accent" },
        { text: "sebagai", type: "" },
        { text: "Customer", type: "plum" },
        { text: "Service", type: "plum" },
        { text: "Expert", type: "plum" },
        { text: "di", type: "" },
        { text: "pasar", type: "" },
        { text: "internasional", type: "" },
        { text: "(SEA,", type: "" },
        { text: "APAC,", type: "" },
        { text: "EMEA,", type: "" },
        { text: "LATAM).", type: "" },
        { text: "Berpengalaman", type: "" },
        { text: "dalam", type: "" },
        { text: "penulisan", type: "" },
        { text: "editorial,", type: "" },
        { text: "voice-over", type: "accent" },
        { text: "siaran", type: "" },
        { text: "TV,", type: "" },
        { text: "serta", type: "" },
        { text: "pembuatan", type: "" },
        { text: "konten", type: "plum" },
        { text: "digital", type: "plum" },
        { text: "dengan", type: "" },
        { text: "solusi", type: "" },
        { text: "akurat", type: "" },
        { text: "dan", type: "" },
        { text: "kualitas", type: "accent" },
        { text: "konsisten.", type: "accent" }
      ];

      const processStepsId = [
        { num: "01", title: "Pahami & Dengarkan", sub: "Riset Audiens / Tinjau Kebijakan / Empati Utama", desc: "Memahami kebutuhan pelanggan, kebijakan platform, atau sudut pandang audiens terlebih dahulu agar setiap respons dan cerita terasa tepat sasaran." },
        { num: "02", title: "Rencana & Naskah", sub: "Kalender Konten / Naskah TV / Selaras SOP", desc: "Menyusun narasi, hook, papan cerita visual, dan alur komunikasi secara jelas sebelum proses produksi maupun eskalasi dimulai." },
        { num: "03", title: "Produksi & Eksekusi", sub: "Video Editing / Voice-Over / Penanganan Kasus Global", desc: "Mengeksekusi dengan cepat dan presisi—mulai dari mengedit video harian, mengarahkan siaran langsung, hingga menyelesaikan tiket pelanggan global." },
        { num: "04", title: "Analisis & Sempurnakan", sub: "DSAT Rendah / AHT Stabil / Analitik Mingguan", desc: "Memantau performa jangkauan mingguan dan indikator kepuasan untuk terus meningkatkan retensi, kejelasan pesan, serta hasil kolaborasi." }
      ];

      const PROJECT_ID_MAP = {
        'proj-01': {
          title: 'Poster Film — PALSU',
          cat: 'Desain & Foto',
          subtitle: 'Poster Promosi Film Pendek · Mata Kuliah Sinematografi',
          summary: 'Merancang poster promosi film pendek bergaya monokrom sinematik berjudul "PALSU" untuk mata kuliah Sinematografi, menonjolkan emosi karakter dengan teknik double-exposure serta tipografi kredit yang rapi.',
          metric: 'Poster Film',
          deliverables: ['Poster Film Pendek (PALSU)', 'Komposisi Visual Double-Exposure', 'Tipografi Kredit Film']
        },
        'proj-02': {
          title: 'Poster Wisata — Danau Ranau',
          cat: 'Desain & Foto',
          subtitle: 'Poster Iklan Destinasi Wisata · Sumatera Selatan',
          summary: 'Merancang poster iklan destinasi wisata untuk mempromosikan Danau Ranau di Sumatera Selatan pada mata kuliah Ilmu Komunikasi Pariwisata, memadukan foto panorama, lingkaran sorotan aktivitas, dan daftar fasilitas.',
          metric: 'Poster Wisata',
          deliverables: ['Poster Iklan Wisata (Danau Ranau)', 'Tata Letak Sorotan Destinasi', 'Hierarki Visual & Branding']
        },
        'proj-03': {
          title: 'Fotografi Jurnalistik Human Interest',
          cat: 'Desain & Foto',
          subtitle: 'Seri Foto Dokumenter 6 Karya · Mata Kuliah Jurnalistik',
          summary: 'Mengabadikan kisah fotojurnalistik Human Interest yang menyoroti ketangguhan keseharian—mulai dari perajin tungku tanah liat di tengah kepulan asap sekam hingga perajin batu bata tradisional.',
          metric: '6 Karya Dokumenter',
          deliverables: ['6 Foto Dokumenter Individual', 'Pencahayaan Alami & Framing Candid', 'Color Grading Editorial']
        },
        'proj-04': {
          title: 'Banner Promosi Kuliner UMKM (Omonyi)',
          cat: 'Desain & Foto',
          subtitle: 'Banner Promosi Komersial untuk UMKM Indomart',
          summary: 'Membuat banner promosi vertikal yang menarik perhatian untuk gerai kuliner UMKM "Omonyi" (Indomart Martapura), menampilkan menu andalan seperti Tteokbokki, Tomyam, dan Bakso Buldak dengan info harga yang jelas.',
          metric: '2 Banner Promosi',
          deliverables: ['2 Banner Cetak & Stand Vertikal', 'Tata Letak Menu & Harga', 'Warna Brand & Cutout Produk']
        },
        'proj-05': {
          title: 'Video Editing — Segmen Berita TV',
          cat: 'Video & Voice-Over',
          subtitle: 'Wawancara Berita Siaran & Lower-Thirds (Yogyakarta & Sleman)',
          summary: 'Menyunting paket berita televisi lengkap dengan wawancara narasumber, cuplikan b-roll, grafis lower-third, dan ritme penyampaian khas siaran berita.',
          metric: '2 Segmen Berita TV',
          deliverables: ['2 Segmen Berita Siap Tayang', 'Grafis Lower-Third & B-Roll', 'Penyeimbangan Audio & Ritme']
        },
        'proj-06': {
          title: 'Video Editing — Iklan Minuman Orenji',
          cat: 'Video & Voice-Over',
          subtitle: 'Kompetisi Video Kreatif · Iklan Brand Vertikal',
          summary: 'Memproduksi dan menyunting iklan video pendek vertikal (9:16) bertempo dinamis untuk produk minuman Orenji dengan transisi segar, ritme musik energik, dan fokus visual produk.',
          metric: '2 Iklan Komersial',
          deliverables: ['2 Video Iklan Vertikal (9:16)', 'Transisi Dinamis & Sound Design', 'Visual Branding Produk']
        },
        'proj-07': {
          title: 'Produksi Voice-Over & Reel Siaran',
          cat: 'Video & Voice-Over',
          subtitle: 'TVRI Yogyakarta (Jogja Hari Ini) & Narasi Wisata',
          summary: 'Memproduksi rekaman voice-over profesional untuk siaran berita TVRI Yogyakarta serta konten narasi wisata dan reel media sosial dengan artikulasi jernih dan intonasi hangat.',
          metric: 'Reel Siaran & Arsip VO',
          deliverables: ['Voice-Over Siaran Berita TVRI', 'Narasi Reel Wisata & Digital', 'Arsip Audio Voice-Over Lengkap']
        },
        'proj-08': {
          title: 'Kreator Konten TikTok — @Vay_luvblog',
          cat: 'Konten & Editorial',
          subtitle: 'Konten Kuliner & Wisata Hidden-Gem Yogyakarta Viral',
          summary: 'Membangun dan mengelola kanal TikTok pribadi @Vay_luvblog yang berfokus pada ulasan tempat belanja, kuliner, dan wisata Yogyakarta hingga menembus 752K & 208.1K penayangan organik.',
          metric: '752K & 208.1K Penayangan Viral',
          deliverables: ['Produksi Video Pendek Organik', 'Penulisan Hook & Storytelling', 'Pertumbuhan Audiens & Interaksi']
        },
        'proj-09': {
          title: 'Kreator Konten TikTok — @TheEverestProject',
          cat: 'Konten & Editorial',
          subtitle: 'Produksi Harian 4 Video/Hari · 57.8K Penayangan',
          summary: 'Merencanakan, merekam, dan menyunting hingga 4 konten pendek setiap hari (video dan karusel foto) untuk kampanye brand @TheEverestProject secara konsisten.',
          metric: '57.8K+ Penayangan',
          deliverables: ['Alur Produksi 4 Konten/Hari', 'Video & Slideshow Foto TikTok', 'Konsistensi Identitas Brand']
        },
        'proj-10': {
          title: 'Desain Feed Instagram — @kknumby.21',
          cat: 'Desain & Foto',
          subtitle: 'Identitas Visual & Dokumentasi Program KKN',
          summary: 'Merancang tampilan feed Instagram yang rapi, serasi, dan informatif untuk mendokumentasikan seluruh rangkaian kegiatan pengabdian masyarakat KKN Universitas Mercu Buana Yogyakarta.',
          metric: 'Desain Grid Terpadu',
          deliverables: ['Desain Grid Instagram Terpadu', 'Template Informasi & Dokumentasi', 'Palet Warna Konsisten']
        },
        'proj-11': {
          title: 'Penulis Konten & Editorial — Ruang Perubahan',
          cat: 'Konten & Editorial',
          subtitle: 'Karusel Berita Visual & Penulisan Narasi Digital',
          summary: 'Menulis naskah berita aktual dan merancang karusel editorial informatif untuk platform media digital Ruang Perubahan agar isu-isu penting mudah dipahami audiens muda.',
          metric: '4 Karusel Editorial',
          deliverables: ['Riset & Penulisan Berita Ringkas', 'Desain Karusel Instagram Editorial', 'Strategi Judul & Visual Berita']
        }
      };

      const bioTokens = [
        { text: "Bachelor", type: "" },
        { text: "of", type: "" },
        { text: "Communication", type: "accent" },
        { text: "Science", type: "accent" },
        { text: "(Broadcasting)", type: "accent" },
        { text: "from", type: "" },
        { text: "Universitas", type: "" },
        { text: "Mercu", type: "" },
        { text: "Buana", type: "" },
        { text: "Yogyakarta,", type: "" },
        { text: "passionate", type: "" },
        { text: "about", type: "" },
        { text: "digital", type: "plum" },
        { text: "media,", type: "plum" },
        { text: "storytelling,", type: "" },
        { text: "and", type: "" },
        { text: "broadcasting.", type: "" },
        { text: "With", type: "" },
        { text: "2", type: "accent" },
        { text: "years", type: "accent" },
        { text: "as", type: "" },
        { text: "a", type: "" },
        { text: "Customer", type: "plum" },
        { text: "Service", type: "plum" },
        { text: "Expert", type: "plum" },
        { text: "serving", type: "" },
        { text: "international", type: "" },
        { text: "markets,", type: "" },
        { text: "I", type: "" },
        { text: "deliver", type: "" },
        { text: "accurate", type: "" },
        { text: "solutions,", type: "" },
        { text: "creative", type: "" },
        { text: "content,", type: "" },
        { text: "and", type: "" },
        { text: "consistent", type: "accent" },
        { text: "quality.", type: "accent" }
      ];

      // 8 Real Projects with 100% Matched Project-Specific Cropped Images
      const PORTO_IMG = {
        p1_palsu: "assets/p1_palsu.jpg",
        p1_ranau: "assets/p1_ranau.jpg",
        p2_work1: "assets/p2_work1.jpg",
        p2_work2: "assets/p2_work2.jpg",
        p2_work3: "assets/p2_work3.jpg",
        p2_work4: "assets/p2_work4.jpg",
        p2_work5: "assets/p2_work5.jpg",
        p2_work6: "assets/p2_work6.jpg",
        p3_omonyi_red: "assets/p3_omonyi_red.jpg",
        p3_omonyi_yellow: "assets/p3_omonyi_yellow.jpg",
        p4_or1: "assets/p4_or1.jpg",
        p4_or2: "assets/p4_or2.jpg",
        p4_tv1: "assets/p4_tv1.jpg",
        p4_tv2: "assets/p4_tv2.jpg",
        p5_gamplong_vo: "assets/p5_gamplong_vo.jpg",
        p5_tvri_vo: "assets/p5_tvri_vo.jpg",
        p6_everest: "assets/p6_everest.jpg",
        p6_vayluvblog: "assets/p6_vayluvblog.jpg",
        p7_kkn_grid: "assets/p7_kkn_grid.jpg",
        p7_kkn_phone: "assets/p7_kkn_phone.jpg",
        p8_work1: "assets/p8_work1.jpg",
        p8_work2: "assets/p8_work2.jpg",
        p8_work3: "assets/p8_work3.jpg",
        p8_work4: "assets/p8_work4.jpg",
      };

      const projects = [
        {
          id: "proj-01",
          num: "01",
          category: "design",
          categoryLabel: "Design & Photo",
          title: "Film Poster — PALSU",
          subtitle: "Short Movie Promotional Poster · Cinematography Course",
          mainImg: PORTO_IMG.p1_palsu,
          mainCaption: "Short Movie Poster — PALSU (Cinematography Course)",
          summary: "Designed a monochrome cinematic promotional poster for the short movie 'PALSU' as part of university Cinematography coursework, emphasizing double-exposure character emotion and clear billing typography.",
          deliverables: ["Short Movie Poster (PALSU)", "Double-Exposure Visual Composition", "Film Credit Typography"],
          tools: ["Canva", "Adobe Lightroom", "Visual Communication"],
          metric: "Film Poster",
          works: [
            {
              title: "PALSU — Short Movie Poster",
              tag: "Film Poster",
              img: PORTO_IMG.p1_palsu,
              desc: "Monochrome cinematic short movie promotional poster designed for Cinematography coursework."
            }
          ]
        },
        {
          id: "proj-02",
          num: "02",
          category: "design",
          categoryLabel: "Design & Photo",
          title: "Tourism Poster — Danau Ranau",
          subtitle: "Destination Advertising Poster · South Sumatra",
          mainImg: PORTO_IMG.p1_ranau,
          mainCaption: "Tourism Advertising Poster — Come and Visit Danau Ranau",
          summary: "Designed a vibrant destination advertising poster promoting Danau Ranau in South Sumatra for Tourism Communication Science, combining scenic photography, activity callout circles, and facility highlights.",
          deliverables: ["Tourism Advertising Poster (Danau Ranau)", "Destination Highlights Layout", "Visual Hierarchy & Branding"],
          tools: ["Canva", "Adobe Lightroom", "Tourism Communication"],
          metric: "Tourism Poster",
          works: [
            {
              title: "Come and Visit Danau Ranau",
              tag: "Tourism Poster",
              img: PORTO_IMG.p1_ranau,
              desc: "Destination advertising poster for Danau Ranau, South Sumatra created for Tourism Communication Science."
            }
          ]
        },
        {
          id: "proj-03",
          num: "03",
          category: "design",
          categoryLabel: "Design & Photo",
          title: "Human Interest Journalism Photography",
          subtitle: "6-Frame Documentary Photo Series · Journalism Coursework",
          mainImg: PORTO_IMG.p2_work1,
          sideImg: PORTO_IMG.p2_work2,
          mainCaption: "Through the Woodsmoke — Traditional Terracotta Stove Craftsmanship",
          sideCaption: "Warmth Behind the Clay — Local Brick-Making Artisan",
          summary: "Captured candid 'Human Interest' photojournalism stories highlighting everyday resilience—from traditional terracotta stove makers tending smoldering rice-husk kilns to local clay brick artisans shaping raw earth by hand.",
          deliverables: ["6 Individual Documentary Frames", "Natural Lighting & Candid Framing", "Editorial Color Grading"],
          tools: ["Digital Photography", "Adobe Lightroom", "Photojournalism"],
          metric: "6 Documentary Works",
          works: [
            {
              title: "Through the Woodsmoke",
              tag: "Photojournalism",
              img: PORTO_IMG.p2_work1,
              desc: "Candid documentary frame capturing a traditional craftsman tending smoking terracotta clay stoves amidst rising rice-husk smoke."
            },
            {
              title: "Warmth Behind the Clay",
              tag: "Human Interest Portrait",
              img: PORTO_IMG.p2_work2,
              desc: "Authentic portrait of a smiling clay brick artisan working beside freshly mounded earth under a tiled workshop roof."
            },
            {
              title: "Shaping Every Brick",
              tag: "Photojournalism",
              img: PORTO_IMG.p2_work3,
              desc: "Observational frame capturing a local artisan pressing raw clay into handmade bricks at a wooden workshop bench."
            },
            {
              title: "Rows of Terracotta Kilns",
              tag: "Documentary",
              img: PORTO_IMG.p2_work4,
              desc: "Moody editorial view of traditional terracotta clay stoves smoldering with rice-husk embers inside the workshop."
            },
            {
              title: "Barefoot Craftsmanship",
              tag: "Photojournalism",
              img: PORTO_IMG.p2_work5,
              desc: "Close documentary perspective of an artisan working barefoot beside smoking clay stoves and glowing embers."
            },
            {
              title: "Mixing the Ash & Mortar",
              tag: "Documentary Detail",
              img: PORTO_IMG.p2_work6,
              desc: "Dynamic detail shot capturing wet ash-mortar poured from a bucket into woven bamboo baskets."
            }
          ]
        },
        {
          id: "proj-04",
          num: "04",
          category: "design",
          categoryLabel: "Design & Photo",
          title: "UMKM Food Promotional Banners (Omonyi)",
          subtitle: "Commercial Stand Banners for Indomart UMKM",
          mainImg: PORTO_IMG.p3_omonyi_red,
          sideImg: PORTO_IMG.p3_omonyi_yellow,
          mainCaption: "Omonyi Promotional Banner — Red Edition",
          sideCaption: "Omonyi Menu Banner — Yellow Edition",
          summary: "Created eye-catching vertical promotional food banners for 'Omonyi' (Indomart UMKM, Martapura Delivery), spotlighting menu items like Tteokbokki, Tomyam, and Bakso Buldak with clear pricing callouts.",
          deliverables: ["2 Vertical Print & Stand Banners", "Menu & Price Callout Layout", "Brand Color & Product Cutouts"],
          tools: ["Canva", "Commercial Layout", "Food Branding"],
          metric: "2 Print-Ready Banners",
          works: [
            {
              title: "Omonyi Promotional Banner — Red Edition",
              tag: "Stand Banner",
              img: PORTO_IMG.p3_omonyi_red,
              desc: "Bold red retail stand banner highlighting the 'Only 12.000' value offer and delivery contact."
            },
            {
              title: "Omonyi Menu Banner — Yellow Edition",
              tag: "Menu Banner",
              img: PORTO_IMG.p3_omonyi_yellow,
              desc: "Warm yellow menu showcase featuring Tteokbokki (12k) and Tomyam (15k) with appetizing cutouts."
            }
          ]
        },
        {
          id: "proj-05",
          num: "05",
          hasVideo: true,
          mediaType: "TV News Editing",
          mediaBadge: "2 YouTube Videos",
          category: "video",
          categoryLabel: "Video & Voice-Over",
          title: "Video Editing — TV News Segments",
          subtitle: "Broadcast News Interviews & Lower-Thirds (Yogyakarta & Sleman)",
          mainImg: "https://i.ytimg.com/vi/sY3sB8Au0u4/mqdefault.jpg",
          fallbackImg: PORTO_IMG.p4_tv1,
          sideImg: PORTO_IMG.p4_tv2,
          mainCaption: "Yogyakarta TV News Interview Package",
          sideCaption: "Sleman Field Interview Editing",
          summary: "Edited broadcast-ready television news packages featuring on-site interviews across Yogyakarta and Sleman, complete with clean news lower-thirds, pacing cuts, and clear audio synchronization.",
          deliverables: ["2 Broadcast News Interview Packages", "TV Lower-Thirds & Location Tags", "Dialogue Cleanup & Audio Sync"],
          tools: ["CapCut", "VN Video Editor", "Broadcast Editing"],
          metric: "2 Broadcast News Cuts",
          works: [
            {
              title: "TV News Interview — Segment 01 (Yogyakarta)",
              tag: "YouTube Video",
              img: "https://i.ytimg.com/vi/sY3sB8Au0u4/mqdefault.jpg",
              embedType: "youtube",
              embedUrl: "https://www.youtube.com/embed/sY3sB8Au0u4?rel=0",
              videoUrl: "https://www.youtube.com/watch?v=sY3sB8Au0u4",
              desc: "Broadcast television news interview package edited with standard lower-thirds and crisp audio."
            },
            {
              title: "TV News Interview — Segment 02 (Sleman)",
              tag: "YouTube Video",
              img: "https://i.ytimg.com/vi/9Nb6lrKIlNM/mqdefault.jpg",
              embedType: "youtube",
              embedUrl: "https://www.youtube.com/embed/9Nb6lrKIlNM?rel=0",
              videoUrl: "https://www.youtube.com/watch?v=9Nb6lrKIlNM",
              desc: "Field reporting interview cut edited for television broadcast pacing and visual clarity."
            }
          ]
        },
        {
          id: "proj-06",
          num: "06",
          hasVideo: true,
          mediaType: "Beverage Ad",
          mediaBadge: "2 Playable Videos",
          category: "video",
          categoryLabel: "Video & Voice-Over",
          title: "Video Editing — Orenji Beverage Ad",
          subtitle: "Creative Video Competition · Short-Form Brand Commercials",
          mainImg: PORTO_IMG.p4_or1,
          sideImg: PORTO_IMG.p4_or2,
          mainCaption: "Orenji Beverage Commercial — Cut 01",
          sideCaption: "Orenji Beverage Commercial — Cut 02",
          summary: "Concepted, shot, and edited two refreshing short-form promotional commercials for beverage brand 'Orenji' for a creative video competition—highlighting fresh pouring shots, upbeat rhythm, and product appeal.",
          deliverables: ["2 Short-Form Commercial Cuts", "Dynamic Product Transitions", "Upbeat Rhythm & Color Grading"],
          tools: ["CapCut", "VN Video Editor", "Commercial Editing"],
          metric: "2 Commercial Cuts · Competition",
          works: [
            {
              title: "Orenji Beverage Ad — Commercial 01",
              tag: "Google Drive Video",
              img: PORTO_IMG.p4_or1,
              embedType: "drive",
              embedUrl: "https://drive.google.com/file/d/1EM8RuR7mx7TwMlfl3SdZ1ZcLpJvGpA-D/preview",
              videoUrl: "https://drive.google.com/file/d/1EM8RuR7mx7TwMlfl3SdZ1ZcLpJvGpA-D/view",
              desc: "Primary promotional reel showcasing Orenji's signature beverage with vibrant cuts and pacing."
            },
            {
              title: "Orenji Beverage Ad — Commercial 02",
              tag: "Google Drive Video",
              img: PORTO_IMG.p4_or2,
              embedType: "drive",
              embedUrl: "https://drive.google.com/file/d/1hwPF5tbDdgb_8ZUnxdPKzo5K2oK8T_79/preview",
              videoUrl: "https://drive.google.com/file/d/1hwPF5tbDdgb_8ZUnxdPKzo5K2oK8T_79/view",
              desc: "Second creative video competition entry featuring citrus freshness transitions and crisp audio."
            }
          ]
        },
        {
          id: "proj-07",
          num: "07",
          hasVideo: true,
          mediaType: "Voice-Over",
          mediaBadge: "3 Media Works",
          category: "video",
          categoryLabel: "Video & Voice-Over",
          title: "Voice-Over Production & Broadcast Reels",
          subtitle: "TVRI Yogyakarta (Jogja Hari Ini) & Tourism Narration",
          mainImg: PORTO_IMG.p5_tvri_vo,
          sideImg: PORTO_IMG.p5_gamplong_vo,
          mainCaption: "TVRI Yogyakarta — Jogja Hari Ini News Reel Voice-Over",
          sideCaption: "Studio Alam Gamplong Feature Voice-Over",
          summary: "Delivered clear, expressive voice-overs for TVRI Yogyakarta's 'Jogja Hari Ini' news reels, Studio Alam Gamplong highlights, and scenic travel storytelling videos.",
          deliverables: ["TVRI News Segment Voice-Over", "Studio Alam Gamplong Feature VO", "Google Drive Voice-Over Archive"],
          tools: ["Voice-Over", "TV Scriptwriting", "Audio Pacing"],
          metric: "TVRI Yogyakarta · 3 VO Works",
          works: [
            {
              title: "Broadcast Voice-Over 01 — Instagram Video",
              tag: "Instagram Video",
              img: PORTO_IMG.p5_tvri_vo,
              embedType: "instagram",
              embedUrl: "https://www.instagram.com/tv/CirJgidD3zG/embed/",
              videoUrl: "https://www.instagram.com/tv/CirJgidD3zG/?stkn=NGg0MnV6b2VseTZu",
              desc: "Broadcast narration reel featuring clear articulation and television news cadence."
            },
            {
              title: "Broadcast Voice-Over 02 — Instagram Reel",
              tag: "Instagram Reel",
              img: PORTO_IMG.p5_gamplong_vo,
              embedType: "instagram",
              embedUrl: "https://www.instagram.com/reel/DTDb1_SkmJN/embed/",
              videoUrl: "https://www.instagram.com/reel/DTDb1_SkmJN/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA%3D%3D",
              desc: "Storytelling voice-over reel highlighting local destinations with warm narrative pacing."
            },
            {
              title: "Complete Voice-Over Archive",
              tag: "Google Drive Video",
              img: PORTO_IMG.p5_tvri_vo,
              embedType: "drive",
              centerOdd: true,
              embedUrl: "https://drive.google.com/file/d/1iziAt8gffUP9pVshQW74Aw9hCwJsEdkP/preview",
              videoUrl: "https://drive.google.com/file/d/1iziAt8gffUP9pVshQW74Aw9hCwJsEdkP/view",
              desc: "Direct Google Drive preview of broadcast voice-over recording and narration showcase.",
              descId: "Pratinjau langsung rekaman voice-over dan narasi siaran dari Google Drive."
            }
          ]
        },
        {
          id: "proj-08",
          num: "08",
          mediaBadge: "TikTok Creator",
          externalUrl: "https://www.tiktok.com/@vay_luvblog",
          category: "content",
          categoryLabel: "Content & Editorial",
          title: "TikTok Content Creator — @Vay_luvblog",
          subtitle: "Viral Yogyakarta Lifestyle, Culinary & Hidden-Gem Content",
          mainImg: PORTO_IMG.p6_vayluvblog,
          fallbackImg: PORTO_IMG.p6_vayluvblog,
          tiktokOembed: "https://www.tiktok.com/@vay_luvblog/video/7659476442937412885",
          tiktokOembedAlt: "https://www.tiktok.com/@vay_luvblog/video/7581745448378027284",
          sideImg: "",
          mainCaption: "@Vay_luvblog — Viral Yogyakarta Lifestyle & Travel (752K & 208.1K Views)",
          sideCaption: "",
          summary: "Built and grew personal TikTok blog @Vay_luvblog spotlighting Yogyakarta shopping spots, culinary discoveries, cozy cafes, and regional getaways—reaching 752K and 208.1K organic views on pinned highlights through relatable hooks and crisp storytelling.",
          deliverables: ["Viral Photo Carousels (752K & 208.1K Views)", "Short-Form Travel & Culinary Reels", "Hook & Storytelling Scriptwriting", "Organic Audience Growth"],
          tools: ["CapCut", "TikTok Studio", "Storytelling"],
          metric: "752K & 208.1K Organic Views",
          works: [
            {
              title: "Pasar Raya Malioboro — Yogyakarta Hidden Gem",
              tag: "Pinned Photo",
              views: "752K Views",
              embedType: "tiktok",
              embedUrl: "https://www.tiktok.com/player/v1/7267262312346701062?force_muted=1&autoplay=0&rel=0",
              videoUrl: "https://www.tiktok.com/@vay_luvblog/photo/7267262312346701062",
              desc: "Top viral pinned carousel spotlighting cute finds at Jogja Pasaraya Malioboro, reaching 752K organic views.",
              descId: "Carousel foto viral teratas yang mengulas tempat belanja gemas di Jogja Pasaraya Malioboro, menembus 752K penayangan organik."
            },
            {
              title: "Jolie Jogja — Complete Accessories Shopping Guide",
              tag: "Pinned Photo",
              views: "208.1K Views",
              embedType: "tiktok",
              embedUrl: "https://www.tiktok.com/player/v1/7279083225111203078?force_muted=1&autoplay=0&rel=0",
              videoUrl: "https://www.tiktok.com/@vay_luvblog/photo/7279083225111203078",
              desc: "Second highest-performing pinned photo series featuring aesthetic accessories shopping at Jolie Jogja with 208.1K organic views.",
              descId: "Seri foto terpopuler kedua yang mengulas surganya aksesori di Jolie Jogja dengan 208.1K penayangan organik."
            },
            {
              title: "Aesthetic Grocery Shopping — Yogyakarta",
              tag: "TikTok Video",
              views: "13.9K Views",
              embedType: "tiktok",
              embedUrl: "https://www.tiktok.com/player/v1/7659476442937412885?autoplay=0&rel=0",
              videoUrl: "https://www.tiktok.com/@vay_luvblog/video/7659476442937412885",
              desc: "Short-form aesthetic grocery tour in Yogyakarta showcasing clean visual pacing and cozy storytelling (13.9K views).",
              descId: "Video pendek wisata belanja estetik di Yogyakarta dengan ritme visual rapi dan storytelling hangat (13.9K views)."
            },
            {
              title: "Swimming with Fish — Umbul Kapilaler, Klaten",
              tag: "Pinned Video",
              views: "6.7K Views",
              embedType: "tiktok",
              embedUrl: "https://www.tiktok.com/player/v1/7581745448378027284?autoplay=0&rel=0",
              videoUrl: "https://www.tiktok.com/@vay_luvblog/video/7581745448378027284",
              desc: "Pinned nature getaway reel at Umbul Kapilaler, Klaten highlighting crystal-clear spring water and travel vibes (6.7K views).",
              descId: "Video wisata alam yang disematkan di Umbul Kapilaler, Klaten menampilkan kejernihan mata air alami (6.7K views)."
            },
            {
              title: "War Takjil — Sunmor UGM Yogyakarta",
              tag: "TikTok Video",
              views: "1.7K Views",
              embedType: "tiktok",
              embedUrl: "https://www.tiktok.com/player/v1/7612016558545571092?autoplay=0&rel=0",
              videoUrl: "https://www.tiktok.com/@vay_luvblog/video/7612016558545571092",
              desc: "Lively culinary hunting vlog around Sunmor UGM capturing local street food energy and relatable commentary (1.7K views).",
              descId: "Vlog berburu kuliner ramai di kawasan Sunmor UGM dengan pembawaan santai dan dekat dengan audiens (1.7K views)."
            },
            {
              title: "Cafe Hopping Getaway — Semarang",
              tag: "TikTok Video",
              views: "1.6K Views",
              embedType: "tiktok",
              embedUrl: "https://www.tiktok.com/player/v1/7652039321892998421?autoplay=0&rel=0",
              videoUrl: "https://www.tiktok.com/@vay_luvblog/video/7652039321892998421",
              desc: "Weekend cafe-hopping mini vlog in Semarang with curated framing and upbeat short-form edits (1.6K views).",
              descId: "Mini vlog cafe hopping akhir pekan di Semarang dengan komposisi visual estetik dan editing dinamis (1.6K views)."
            }
          ]        },
        {
          id: "proj-09",
          num: "09",
          hasVideo: true,
          mediaType: "TikTok Brand",
          mediaBadge: "3 TikTok Videos",
          externalUrl: "https://www.tiktok.com/@everestproject_",
          category: "content",
          categoryLabel: "Content & Editorial",
          title: "TikTok Content Creator — @TheEverestProject",
          subtitle: "Daily Laser-Cutting Product Campaigns & Social Media Management",
          mainImg: PORTO_IMG.p6_everest,
          fallbackImg: PORTO_IMG.p6_everest,
          tiktokOembed: "https://www.tiktok.com/@everestproject_/video/7281889869582880006",
          tiktokOembedAlt: "https://www.tiktok.com/@everestproject_/video/7285231774672686341",
          sideImg: "",
          mainCaption: "@everestproject_ — Laser-Cutting Product Content (57.8K Top Views)",
          sideCaption: "",
          summary: "Managed daily content planning (4 videos/day) across 2 product lines for laser-cutting brand Everest Project (@everestproject_), producing product showcase videos, creative hooks, and weekly analytics reports.",
          deliverables: ["4 Videos/Day Content Calendar", "3 Featured TikTok Videos", "Weekly Engagement Analytics"],
          tools: ["CapCut", "TikTok Insights", "Content Planning"],
          metric: "57.8K Views · 3 TikTok Videos",
          works: [
            {
              title: "Everest Project — Custom CD Case Showcase",
              tag: "TikTok Video",
              embedType: "tiktok",
              embedUrl: "https://www.tiktok.com/player/v1/7281889869582880006?autoplay=0&rel=0",
              videoUrl: "https://www.tiktok.com/@everestproject_/video/7281889869582880006?is_from_webapp=1&sender_device=pc",
              desc: "Short-form laser-cutting product showcase video featuring custom CD cases for @everestproject_.",
              descId: "Video pendek produk laser-cutting yang menampilkan desain custom CD case untuk @everestproject_."
            },
            {
              title: "Everest Project — Box Lightstick Campaign",
              tag: "TikTok Video",
              embedType: "tiktok",
              embedUrl: "https://www.tiktok.com/player/v1/7285231774672686341?autoplay=0&rel=0",
              videoUrl: "https://www.tiktok.com/@everestproject_/video/7285231774672686341?_r=1&_t=ZS-9AEyUSU6Lrw",
              desc: "Daily brand campaign video highlighting custom acrylic box lightstick details with relatable storytelling.",
              descId: "Video kampanye harian yang menonjolkan detail box lightstick akrilik kustom dengan storytelling ringan."
            },
            {
              title: "Everest Project — K-Pop Lightstick Reel",
              tag: "TikTok Video",
              embedType: "tiktok",
              embedUrl: "https://www.tiktok.com/player/v1/7278227638710324485?autoplay=0&rel=0",
              videoUrl: "https://www.tiktok.com/@everestproject_/video/7278227638710324485?_r=1&_t=ZS-9AEyRefMXC9",
              desc: "Engaging K-Pop themed product reel crafted to drive audience interaction and orders.",
              descId: "Reel produk bertema K-Pop yang dirancang untuk mendorong interaksi audiens dan pemesanan."
            }
          ]        },
        {
          id: "proj-10",
          num: "10",
          externalUrl: "https://www.instagram.com/kknumby.21/",
          category: "design",
          categoryLabel: "Design & Photo",
          title: "Instagram Feeds Design — @kknumby.21",
          subtitle: "Publication, Documentation & Cohesive Grid System",
          mainImg: PORTO_IMG.p7_kkn_grid,
          sideImg: PORTO_IMG.p7_kkn_phone,
          mainCaption: "@kknumby.21 — Daily Activity Documentation Grid",
          sideCaption: "@kknumby.21 — Profile Feed & Team Structure Layout",
          summary: "Served on the Publication & Documentation team for Universitas Mercu Buana Yogyakarta's Kuliah Kerja Nyata (KKN Kelompok 21), designing a cohesive Instagram feed, member introductions, and daily activity recap grids.",
          deliverables: ["Cohesive 3-Column Instagram Grid", "Daily Activity Documentation Posts", "Team & Timeline Announcement Cards"],
          tools: ["Canva", "Social Media Design", "Visual Documentation"],
          metric: "Live IG Feed & 2 Grid Systems · @kknumby.21",
          works: [
            {
              title: "Live Instagram Profile Feed — @kknumby.21",
              tag: "Live Instagram",
              embedType: "instagram",
              embedUrl: "https://www.instagram.com/kknumby.21/embed/",
              videoUrl: "https://www.instagram.com/kknumby.21/",
              img: PORTO_IMG.p7_kkn_phone,
              fullSpan: true,
              desc: "Direct live feed preview from the official @kknumby.21 Instagram account showcasing published KKN Kelompok 21 documentation posts.",
              descId: "Pratinjau langsung feed Instagram resmi @kknumby.21 yang menampilkan unggahan dokumentasi KKN Kelompok 21 UMBY."
            },
            {
              title: "Daily Activity Documentation Grid",
              tag: "Instagram Grid",
              img: PORTO_IMG.p7_kkn_grid,
              desc: "Cohesive 3-column Instagram feed documenting daily community service programs and events.",
              descId: "Desain grid Instagram 3 kolom yang serasi untuk mendokumentasikan rangkaian kegiatan harian KKN."
            },
            {
              title: "Profile Feed & Team Structure",
              tag: "Profile Layout",
              img: PORTO_IMG.p7_kkn_phone,
              desc: "Branded team introduction cards, program highlights, and consistent visual identity."
            }
          ]
        },
        {
          id: "proj-11",
          num: "11",
          category: "content",
          categoryLabel: "Content & Editorial",
          title: "Content Writer & Editorial Design — Ruang Perubahan",
          subtitle: "Visual Journalism & Narrative News Carousels",
          mainImg: "https://www.instagram.com/p/C5QzmfrPG7f/media/?size=l",
          fallbackImg: PORTO_IMG.p8_work1,
          sideImg: PORTO_IMG.p8_work3,
          mainCaption: "Ruang Perubahan — Environmental & Investigative Carousels",
          sideCaption: "Ruang Perubahan — Legislation & National Policy Carousels",
          summary: "Part of the Ruang Perubahan editorial team, researching verified current affairs (environmental conservation, legislation, and constitutional rulings) and transforming them into accessible narrative carousel posts.",
          deliverables: ["Fact-Checked Narrative Copy", "4 Featured Editorial Carousels", "Headline & Visual Layout Editing"],
          tools: ["Editorial Writing", "Research & Sourcing", "Canva"],
          metric: "4 Editorial Carousels",
          mediaBadge: "4 IG Carousels",
          works: [
            {
              title: "Ruang Perubahan — Editorial Post 01",
              tag: "Instagram Carousel",
              img: PORTO_IMG.p8_work1,
              embedType: "instagram",
              embedUrl: "https://www.instagram.com/p/C5QzmfrPG7f/embed/",
              videoUrl: "https://www.instagram.com/p/C5QzmfrPG7f/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA%3D%3D",
              desc: "Researched and authored narrative news carousel published on Ruang Perubahan Instagram."
            },
            {
              title: "Ruang Perubahan — Editorial Post 02",
              tag: "Instagram Carousel",
              img: PORTO_IMG.p8_work2,
              embedType: "instagram",
              embedUrl: "https://www.instagram.com/p/C5gQmQOvGpA/embed/",
              videoUrl: "https://www.instagram.com/p/C5gQmQOvGpA/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA%3D%3D",
              desc: "Fact-checked visual journalism summary designed for clear social media readability."
            },
            {
              title: "Ruang Perubahan — Editorial Post 03",
              tag: "Instagram Carousel",
              img: PORTO_IMG.p8_work3,
              embedType: "instagram",
              embedUrl: "https://www.instagram.com/p/C5Fe2CUoSEa/embed/",
              videoUrl: "https://www.instagram.com/p/C5Fe2CUoSEa/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA%3D%3D",
              desc: "Accessible narrative breakdown of current affairs and public policy updates."
            },
            {
              title: "Ruang Perubahan — Editorial Post 04",
              tag: "Instagram Carousel",
              img: PORTO_IMG.p8_work4,
              embedType: "instagram",
              embedUrl: "https://www.instagram.com/p/C6YoxWJvEJ0/embed/",
              videoUrl: "https://www.instagram.com/p/C6YoxWJvEJ0/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA%3D%3D",
              desc: "Civic journalism carousel translating complex national issues into digestible takeaways."
            }
          ]
        }
      ];
      const certificates = [
        {
          id: "cert-kominfo",
          title: "Scriptwriting for Television Production Program",
          issuer: "Digitaltalent by KOMINFO",
          date: "August 2023",
          category: "Professional Certification",
          details: "Completed national digital talent training focused on television program scriptwriting, broadcast storytelling structure, and production-ready rundown formatting.",
          filename: "Helvany-Mutia-Certificate-KOMINFO-2023.html"
        },
        {
          id: "cert-video",
          title: "Favorite Winner — Video Contest",
          issuer: "HMPHS - SI Universitas Mercu Buana Yogyakarta",
          date: "August 2021",
          category: "Competition Award",
          details: "Awarded Favorite Winner for the creative video competition themed 'Restore The Morals Of The Nation's Successor'.",
          filename: "Helvany-Mutia-Award-Video-Contest-2021.html"
        },
        {
          id: "cert-english",
          title: "English Skills Program",
          issuer: "Global English Pare Course",
          date: "November 2018",
          category: "Language Course",
          details: "Completed intensive English proficiency training covering Speaking, Pronunciation, Grammar, Vocabulary, Reading, Writing, and Listening.",
          filename: "Helvany-Mutia-Certificate-Global-English-2018.html"
        }
      ];

      const processSteps = [
        {
          num: "01",
          title: "Discover & Listen",
          sub: "Audience Research / Policy Review / Empathy First",
          desc: "Understanding user needs, platform policies, or audience intent thoroughly before crafting a communication strategy or case resolution."
        },
        {
          num: "02",
          title: "Plan & Script",
          sub: "Content Calendar / TV Scriptwriting / SOP Alignment",
          desc: "Structuring clear messages, visual storyboards, and SOP-compliant workflows so every deliverable stays accurate and on-brand."
        },
        {
          num: "03",
          title: "Produce & Execute",
          sub: "Video Editing / Voice-Over / Global Case Resolution",
          desc: "Executing with speed and precision—whether editing daily short-form videos, directing live broadcasts, or resolving high-volume global tickets."
        },
        {
          num: "04",
          title: "Analyze & Refine",
          sub: "Low DSAT / Stable AHT / Weekly Analytics",
          desc: "Tracking audience engagement, CSAT/DSAT, and handling time to continuously refine content impact and service quality."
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

      // ================= SCROLL-REVEAL OBSERVER =================
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

      document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

      // ================= MOBILE MENU =================
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      const mobileMenu = document.getElementById('mobileMenu');
      mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('is-open'));
      document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.remove('is-open'));
      });



      // ================= IMAGE ZOOM LIGHTBOX =================
      const videoZoomModal = document.getElementById('videoZoomModal');
      const videoZoomStage = document.getElementById('videoZoomStage');
      const videoZoomTitle = document.getElementById('videoZoomTitle');
      const closeVideoZoomBtn = document.getElementById('closeVideoZoomBtn');

      function closeVideoZoom() {
        if (!videoZoomModal) return;
        videoZoomModal.classList.add('hidden');
        videoZoomModal.classList.remove('flex');
        if (videoZoomStage) videoZoomStage.innerHTML = '';
      }

      function openVideoZoom(src, ratio, title, isDrive, directUrl) {
        if (window.location.protocol === 'file:') {
          if (directUrl) window.open(directUrl, '_blank', 'noopener,noreferrer');
          return;
        }
        if (!videoZoomModal || !videoZoomStage || !src) return;
        const isVert = ratio === 'vertical';
        videoZoomStage.className = isVert
          ? 'relative rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/15 h-[84vh] w-auto aspect-[9/16] max-w-[92vw]'
          : 'relative rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/15 w-[92vw] max-w-5xl aspect-video max-h-[84vh]';
        videoZoomStage.innerHTML = `
          <iframe src="${src}" title="${title || 'Video'}" class="w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>
          ${isDrive ? '<div class="absolute top-0 right-0 w-16 h-16 z-10 bg-transparent" aria-hidden="true"></div>' : ''}
        `;
        if (videoZoomTitle) videoZoomTitle.textContent = title || '';
        videoZoomModal.classList.remove('hidden');
        videoZoomModal.classList.add('flex');
      }

      function bindVideoZoomButtons(root) {
        if (!root) return;
        root.querySelectorAll('.video-zoom-btn').forEach(btn => {
          if (btn.dataset.vzBound) return;
          btn.dataset.vzBound = '1';
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openVideoZoom(
              btn.getAttribute('data-video-zoom-src'),
              btn.getAttribute('data-video-zoom-ratio'),
              btn.getAttribute('data-video-zoom-title'),
              btn.getAttribute('data-video-zoom-drive') === '1',
              btn.getAttribute('data-video-zoom-url')
            );
          });
        });
      }

      if (closeVideoZoomBtn) closeVideoZoomBtn.addEventListener('click', closeVideoZoom);
      window.addEventListener('resize', () => {
        if (typeof window.__syncWorkCardHeaderHeights === 'function') {
          window.__syncWorkCardHeaderHeights();
        }
      });
      if (videoZoomModal) {
        videoZoomModal.addEventListener('click', (e) => {
          if (e.target === videoZoomModal) closeVideoZoom();
        });
      }
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoZoomModal && !videoZoomModal.classList.contains('hidden')) {
          closeVideoZoom();
        }
      });

      const lightboxModal = document.getElementById('lightboxModal');
      const lightboxImg = document.getElementById('lightboxImg');
      const lightboxCaption = document.getElementById('lightboxCaption');

      function openLightbox(src, caption) {
        lightboxImg.src = src;
        lightboxCaption.textContent = caption || '';
        lightboxModal.classList.remove('hidden');
        lightboxModal.classList.add('flex');
      }

      function closeLightbox() {
        lightboxModal.classList.add('hidden');
        lightboxModal.classList.remove('flex');
      }

      document.getElementById('closeLightboxBtn').addEventListener('click', closeLightbox);
      lightboxModal.addEventListener('click', (e) => {
        if (e.target !== lightboxImg && e.target !== lightboxCaption) closeLightbox();
      });

      // ================= IMPROVED HIGHLIGHTS FANNED 3D CAROUSEL =================
      const fanCards = Array.from(document.querySelectorAll('.fan-card'));
      const fanDots = Array.from(document.querySelectorAll('[data-fan-dot]'));
      const fanStage = document.getElementById('fanStage');
      let activeFanIdx = 1;

      function renderFan() {
        const n = fanCards.length;
        const leftIdx = (activeFanIdx - 1 + n) % n;
        const rightIdx = (activeFanIdx + 1) % n;
        const farLeftIdx = (activeFanIdx - 2 + n) % n;
        const farRightIdx = (activeFanIdx + 2) % n;
        fanCards.forEach((card, i) => {
          if (i === activeFanIdx) card.setAttribute('data-rel', 'center');
          else if (i === leftIdx) card.setAttribute('data-rel', 'left');
          else if (i === rightIdx) card.setAttribute('data-rel', 'right');
          else if (i === farLeftIdx) card.setAttribute('data-rel', 'far-left');
          else if (i === farRightIdx) card.setAttribute('data-rel', 'far-right');
          else card.setAttribute('data-rel', 'hidden');
        });
        fanDots.forEach((dot, i) => {
          const isAct = i === activeFanIdx;
          dot.className = isAct
            ? 'h-2 w-6 rounded-full bg-[#8B7CF6] transition-all'
            : 'h-2 w-2 rounded-full bg-purple-200 hover:bg-purple-300 transition-all';
        });
      }

      let fanAutoTimer = null;
      let fanPaused = false;

      function stopFanAutoPlay() {
        if (fanAutoTimer) {
          clearInterval(fanAutoTimer);
          fanAutoTimer = null;
        }
      }

      function startFanAutoPlay() {
        stopFanAutoPlay();
        fanAutoTimer = setInterval(() => {
          if (fanPaused || document.hidden) return;
          if (!lightboxModal.classList.contains('hidden')) return;
          activeFanIdx = (activeFanIdx + 1) % fanCards.length;
          renderFan();
        }, 4500);
      }

      function setActiveFan(idx, resetTimer = true) {
        activeFanIdx = (idx + fanCards.length) % fanCards.length;
        renderFan();
        if (resetTimer) startFanAutoPlay();
      }

      fanCards.forEach((card, i) => {
        card.addEventListener('click', () => {
          if (i === activeFanIdx) {
            const img = card.querySelector('img');
            if (img) openLightbox(img.src, img.alt);
          } else {
            setActiveFan(i);
          }
        });
      });

      document.getElementById('fanPrevBtn').addEventListener('click', () => setActiveFan(activeFanIdx - 1));
      document.getElementById('fanNextBtn').addEventListener('click', () => setActiveFan(activeFanIdx + 1));
      fanDots.forEach((dot, i) => dot.addEventListener('click', () => setActiveFan(i)));

      fanStage.addEventListener('mouseenter', () => { fanPaused = true; });
      fanStage.addEventListener('mouseleave', () => { fanPaused = false; });

      // Clean Horizontal Swipe Gesture (No conflict with vertical scrolling)
      let startX = 0, startY = 0, isDragging = false;
      fanStage.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        fanPaused = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isDragging = true;
      }, { passive: true });

      fanStage.addEventListener('touchend', (e) => {
        fanPaused = false;
        if (!isDragging || !e.changedTouches.length) return;
        isDragging = false;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 28) {
          setActiveFan(dx < 0 ? activeFanIdx + 1 : activeFanIdx - 1);
        } else {
          startFanAutoPlay();
        }
      }, { passive: true });

      renderFan();
      startFanAutoPlay();

      // ================= KINETIC SCROLL-REVEAL BIO =================
      const kineticBioEl = document.getElementById('kineticBio');
      kineticBioEl.innerHTML = bioTokens.map(tok => {
        const cls = tok.type === 'accent' ? 'kinetic-word is-accent' : tok.type === 'plum' ? 'kinetic-word is-coral' : 'kinetic-word';
        return `<span class="${cls}">${tok.text}</span> `;
      }).join('');
      let kineticWordEls = kineticBioEl.querySelectorAll('.kinetic-word');

      function updateScrollEffects() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        document.getElementById('scrollProgress').style.width = pct + '%';


        const rect = kineticBioEl.getBoundingClientRect();
        const winH = window.innerHeight;
        const start = winH * 0.92;
        const end = winH * 0.25;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        const litCount = Math.floor(progress * kineticWordEls.length);
        kineticWordEls.forEach((el, idx) => el.classList.toggle('is-lit', idx <= litCount));
      }
      window.addEventListener('scroll', updateScrollEffects, { passive: true });
      updateScrollEffects();

      // ================= PROJECTS RENDER (Tap Card = Modal, Tap Image = Zoom Lightbox, No "View Project" or "Details") =================
      const projectsContainer = document.getElementById('projectsContainer');
      const filterBtns = document.querySelectorAll('.filter-btn');

      let lastProjectColCount = 0;

      function balanceProjectMasonry() {
        const colCount = window.innerWidth >= 1024 ? 3 : 2;
        lastProjectColCount = colCount;
        const cards = Array.from(projectsContainer.querySelectorAll('.project-card'));
        if (!cards.length) return;

        // Sort back to original DOM order (data-order-idx) before balanced distribution
        cards.sort((a, b) => Number(a.dataset.orderIdx || 0) - Number(b.dataset.orderIdx || 0));

        // Measure each card's natural height at current column width
        const containerW = projectsContainer.clientWidth || 960;
        const gapPx = window.innerWidth >= 640 ? 20 : 10;
        const colW = Math.max(120, (containerW - gapPx * (colCount - 1)) / colCount);

        const colHeights = new Array(colCount).fill(0);
        const colNodes = Array.from({ length: colCount }, () => {
          const col = document.createElement('div');
          col.className = 'flex-1 min-w-0 flex flex-col gap-2.5 sm:gap-5';
          return col;
        });

        cards.forEach((card) => {
          const img = card.querySelector('img');
          let estH = card.offsetHeight || 280;
          if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
            const headerEl = card.querySelector('.project-card-hdr');
            const hdrH = headerEl ? headerEl.offsetHeight : 68;
            const imgH = (colW - 24) * (img.naturalHeight / img.naturalWidth);
            estH = hdrH + imgH + 28;
          }
          let shortestIdx = 0;
          for (let c = 1; c < colCount; c++) {
            if (colHeights[c] < colHeights[shortestIdx]) shortestIdx = c;
          }
          colNodes[shortestIdx].appendChild(card);
          colHeights[shortestIdx] += estH + gapPx;
        });

        projectsContainer.innerHTML = '';
        colNodes.forEach(col => projectsContainer.appendChild(col));
      }

      const tiktokThumbCache = {};
      async function fetchTikTokThumb(url) {
        if (!url) return null;
        if (tiktokThumbCache[url] !== undefined) return tiktokThumbCache[url];
        try {
          const resp = await fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`);
          if (!resp.ok) throw new Error('oEmbed failed');
          const data = await resp.json();
          const thumb = data && data.thumbnail_url ? data.thumbnail_url : null;
          tiktokThumbCache[url] = thumb;
          return thumb;
        } catch (err) {
          tiktokThumbCache[url] = null;
          return null;
        }
      }

      function hydrateLiveThumbnails(root = document) {
        if (!root) return;
        root.querySelectorAll('img.live-thumb-img').forEach(img => {
          if (!img.dataset.thumbBound) {
            img.dataset.thumbBound = '1';
            img.addEventListener('error', () => {
              const fb = img.getAttribute('data-fallback-src');
              if (fb && img.getAttribute('src') !== fb) {
                img.setAttribute('src', fb);
              }
            });
            img.addEventListener('load', () => {
              if (typeof balanceProjectMasonry === 'function') balanceProjectMasonry();
            });
          }
          const primaryUrl = img.getAttribute('data-tiktok-oembed');
          const altUrl = img.getAttribute('data-tiktok-oembed-alt');
          if (primaryUrl && img.dataset.oembedLoaded !== '1') {
            img.dataset.oembedLoaded = '1';
            (async () => {
              let thumb = await fetchTikTokThumb(primaryUrl);
              if (!thumb && altUrl) thumb = await fetchTikTokThumb(altUrl);
              if (thumb) {
                img.setAttribute('src', thumb);
              }
            })();
          }
        });
      }

      function renderProjects(filter = 'all') {
        const list = filter === 'all' ? projects : projects.filter(p => p.category === filter);
        const colCount = window.innerWidth >= 1024 ? 3 : 2;
        lastProjectColCount = colCount;

        // Render initial columns so images can load & measure cleanly
        const cols = Array.from({ length: colCount }, () => []);
        list.forEach((p, idx) => {
          const workImgs = Array.isArray(p.works) ? p.works.filter(w => w.img) : [];
          const mainImg = p.mainImg || (workImgs[0] && workImgs[0].img) || '';
          const mainCap = p.mainCaption || p.title;
          const titleDisplay = currentLang === 'id' && p.titleId ? p.titleId : p.title;
          const catDisplay = currentLang === 'id' && p.categoryLabelId ? p.categoryLabelId : p.categoryLabel;

          cols[idx % colCount].push(`
          <article data-open-project="${p.id}" data-order-idx="${idx}" class="project-card group w-full rounded-[1.25rem] sm:rounded-[1.6rem] p-2 sm:p-3 border border-purple-200/25 hover:border-purple-200/65 flex flex-col transition-colors duration-300 cursor-pointer" style="background: #332B4C; box-shadow: 0 10px 26px -12px rgba(10, 7, 22, 0.45);">
            <!-- Compact Bold Card Header (No Number, No View Project Button) -->
            <div class="project-card-hdr mb-2 sm:mb-2.5 px-1 pt-0.5 min-w-0">
              <p class="text-[8px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-purple-200/75 truncate">${catDisplay}</p>
              <h3 class="font-heavy uppercase tracking-tight text-xs sm:text-base lg:text-[1.15rem] text-white leading-[1.12] mt-0.5">${titleDisplay}</h3>
            </div>

            <!-- Natural Aspect-Ratio Full-Bleed Thumbnail (Landscape Stays Landscape, Portrait Stays Portrait) -->
            <div class="relative w-full rounded-[0.9rem] sm:rounded-[1.2rem] overflow-hidden bg-[#241E38] border border-white/10">
              <img src="${mainImg}" ${p.fallbackImg ? `data-fallback-src="${p.fallbackImg}"` : ""} ${p.tiktokOembed ? `data-tiktok-oembed="${p.tiktokOembed}"` : ""} ${p.tiktokOembedAlt ? `data-tiktok-oembed-alt="${p.tiktokOembedAlt}"` : ""} referrerpolicy="no-referrer" alt="${mainCap}" class="live-thumb-img w-full h-auto block" />
            </div>
          </article>
        `);
        });

        projectsContainer.innerHTML = cols.map(colCards => `
          <div class="flex-1 min-w-0 flex flex-col gap-2.5 sm:gap-5">
            ${colCards.join('')}
          </div>
        `).join('');

        // Dynamically balance shortest columns immediately and once all cover images finish loading
        let pending = 0;
        const imgs = Array.from(projectsContainer.querySelectorAll('img'));
        imgs.forEach((img) => {
          if (!img.complete) {
            pending++;
            const onDone = () => {
              pending--;
              if (pending <= 0) balanceProjectMasonry();
            };
            img.addEventListener('load', onDone, { once: true });
            img.addEventListener('error', onDone, { once: true });
          }
        });
        if (pending === 0) {
          hydrateLiveThumbnails(projectsContainer);
        balanceProjectMasonry();
        } else {
          requestAnimationFrame(balanceProjectMasonry);
        }
        if (window.lucide) lucide.createIcons();

        document.querySelectorAll('.project-card').forEach(card => {
          card.addEventListener('click', () => openProjectModal(card.getAttribute('data-open-project')));
        });
      }

      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const filter = btn.getAttribute('data-filter');
          filterBtns.forEach(b => {
            const active = b === btn;
            b.className = active
              ? 'filter-btn px-3.5 py-2 rounded-full text-xs font-bold bg-white text-[var(--bg-dark)] active:scale-95 transition-all'
              : 'filter-btn px-3.5 py-2 rounded-full text-xs font-bold bg-white/10 text-purple-100 hover:bg-white/20 active:scale-95 transition-all';
          });
          renderProjects(filter);
        });
      });
      projects.forEach(p => {
        const m = PROJECT_ID_MAP[p.id];
        if (m) {
          p.titleId = m.title;
          p.categoryLabelId = m.cat;
          p.subtitleId = m.subtitle;
          p.summaryId = m.summary;
          p.metricId = m.metric;
          p.deliverablesId = m.deliverables;
        }
      });

      // Exact smooth scroll landing for Hero scroll button -> Highlights right below fixed navbar
      function scrollToHighlights() {
        const introEl = document.getElementById('intro');
        if (!introEl) return;
        const navH = 64;
        const targetY = Math.max(0, introEl.getBoundingClientRect().top + window.scrollY - navH);
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }

      const heroScrollCue = document.getElementById('heroScrollCue');
      if (heroScrollCue) {
        heroScrollCue.addEventListener('click', (e) => {
          e.preventDefault();
          scrollToHighlights();
        });
      }

      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
        const activeTag = document.activeElement ? document.activeElement.tagName : '';
        if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(activeTag)) return;
        if (activeTag === 'A' && document.activeElement !== heroScrollCue) return;
        const detailView = document.getElementById('projectDetailView');
        const contactModal = document.getElementById('contactModal');
        const cvModal = document.getElementById('cvModal');
        const lightbox = document.getElementById('lightboxModal');
        const isOverlayOpen =
          (detailView && !detailView.classList.contains('hidden')) ||
          (contactModal && !contactModal.classList.contains('hidden')) ||
          (cvModal && !cvModal.classList.contains('hidden')) ||
          (lightbox && !lightbox.classList.contains('hidden')) || (videoZoomModal && !videoZoomModal.classList.contains('hidden'));
        if (isOverlayOpen) return;
        const heroEl = document.getElementById('hero');
        if (heroEl && window.scrollY < heroEl.offsetHeight * 0.85) {
          e.preventDefault();
          scrollToHighlights();
        }
      });

      let currentFilter = 'all';
      function applyLanguage(lang) {
        currentLang = lang === 'id' ? 'id' : 'en';
        document.documentElement.lang = currentLang;
        try { localStorage.setItem('hm_portfolio_lang', currentLang); } catch (e) {}

        const dict = I18N[currentLang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.getAttribute('data-i18n');
          if (dict[key]) el.textContent = dict[key];
        });
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
          const key = el.getAttribute('data-i18n-html');
          if (dict[key]) el.innerHTML = dict[key];
        });

        const enPill = document.getElementById('langEnPill');
        const idPill = document.getElementById('langIdPill');
        if (enPill && idPill) {
          enPill.className = currentLang === 'en'
            ? 'px-1.5 py-0.5 rounded-full bg-[#8B7CF6] text-white transition-colors'
            : 'px-1.5 py-0.5 rounded-full text-[var(--ink-muted)] transition-colors';
          idPill.className = currentLang === 'id'
            ? 'px-1.5 py-0.5 rounded-full bg-[#8B7CF6] text-white transition-colors'
            : 'px-1.5 py-0.5 rounded-full text-[var(--ink-muted)] transition-colors';
        }

        const tokens = currentLang === 'id' ? bioTokensId : bioTokens;
        kineticBioEl.innerHTML = tokens.map(tok => {
          const cls = tok.type === 'accent' ? 'kinetic-word is-accent' : tok.type === 'plum' ? 'kinetic-word is-coral' : 'kinetic-word';
          return `<span class="${cls}">${tok.text}</span> `;
        }).join('');
        kineticWordEls = kineticBioEl.querySelectorAll('.kinetic-word');
        updateScrollEffects();

        const stepsSource = currentLang === 'id' ? processStepsId : processSteps;
        if (typeof processRowEls !== 'undefined' && processRowEls.length === stepsSource.length) {
          processRowEls.forEach((row, i) => {
            const st = stepsSource[i];
            const tEl = row.querySelector('.proc-title');
            const sEl = row.querySelector('.process-sub');
            const dEl = row.querySelector('.proc-desc');
            if (tEl) tEl.textContent = st.title;
            if (sEl) sEl.textContent = st.sub;
            if (dEl) dEl.textContent = st.desc;
          });
          if (typeof syncProcessHeights === 'function') {
            processListEl.style.minHeight = '';
            syncProcessHeights();
          }
        }

        const nameInput = document.getElementById('senderName');
        const msgInput = document.getElementById('senderMessage');
        if (nameInput && dict.phName) nameInput.placeholder = dict.phName;
        if (msgInput && dict.phMessage) msgInput.placeholder = dict.phMessage;

        renderProjects(currentFilter);
        if (typeof currentProjectIdx === 'number' && !projectDetailView.classList.contains('hidden')) {
          openProjectModal(projects[currentProjectIdx].id);
        }
      }

      const langToggleBtn = document.getElementById('langToggleBtn');
      if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
          applyLanguage(currentLang === 'en' ? 'id' : 'en');
        });
      }

      hydrateLiveThumbnails(document);
      renderProjects('all');
      window.addEventListener('resize', () => {
        const nextCols = window.innerWidth >= 1024 ? 3 : 2;
        if (nextCols !== lastProjectColCount) balanceProjectMasonry();
      }, { passive: true });

      // ================= DEDICATED PROJECT DETAIL TAB / VIEW + PLAYABLE VIDEO PLAYER =================
      const homeView = document.getElementById('homeView');
      const projectDetailView = document.getElementById('projectDetailView');
      const projectDetailBody = document.getElementById('projectDetailBody');
      const projectModal = document.getElementById('projectModal');
      let currentProjectIdx = 0;
      let reelTimer = null;
      let reelPlaying = false;
      let reelProgress = 0;
      const uploadedVideos = {};

      function stopReelTimer() {
        if (reelTimer) {
          clearInterval(reelTimer);
          reelTimer = null;
        }
        reelPlaying = false;
      }

      function closeProjectView(scrollToTarget = true, targetId = 'projects') {
        stopReelTimer();
        closeAllDetailIframes();
        projectDetailView.classList.add('view-fade-out');
        setTimeout(() => {
          projectDetailView.classList.add('hidden');
          projectDetailView.classList.remove('view-fade-out');
          homeView.classList.add('view-fade-out');
          homeView.classList.remove('hidden');
          if (scrollToTarget) {
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'instant' });
            } else {
              window.scrollTo({ top: 0, behavior: 'instant' });
            }
          }
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              homeView.classList.remove('view-fade-out');
              updateScrollEffects();
            });
          });
        }, 190);
      }

      function formatSec(sec) {
        const s = Math.floor(sec);
        return `0:${s < 10 ? '0' : ''}${s}`;
      }

      function closeAllDetailIframes() {
        projectDetailBody.querySelectorAll('iframe').forEach(fr => {
          fr.src = 'about:blank';
        });
      }

      function openProjectModal(id) {
        const idx = projects.findIndex(item => item.id === id);
        if (idx === -1) return;
        stopReelTimer();
        closeAllDetailIframes();
        currentProjectIdx = idx;
        const p = projects[idx];
        const works = Array.isArray(p.works) ? p.works : [];

        const counterEl = document.getElementById('projectDetailCounter');
        if (counterEl) counterEl.textContent = `${currentLang === 'id' ? 'Proyek' : 'Project'} ${p.num} / ${projects.length}`;

        const isFileProtocol = window.location.protocol === 'file:';

        const renderWorkMedia = (w, wIdx) => {
          if (w.embedType === 'drive') {
            const directDrive = w.videoUrl || (w.embedUrl || '').replace('/preview', '/view');
            const isWideDrive = w.ratio === 'wide';
            const driveFrameClass = isWideDrive
              ? 'w-full max-w-[680px] aspect-video'
              : 'w-full max-w-[330px] aspect-[9/16]';
            const zoomRatio = isWideDrive ? 'wide' : 'vertical';
            if (isFileProtocol && w.img) {
              return `
                <div class="bg-[#120D1D] py-4 px-3 flex flex-col items-center justify-center gap-2.5">
                  <div class="relative ${driveFrameClass} rounded-2xl overflow-hidden bg-black shadow-lg group">
                    <img src="${w.img}" alt="${w.title}" class="w-full h-full object-cover opacity-90 block" />
                    <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col items-center justify-center gap-3 p-4">
                      <a href="${directDrive}" target="_blank" rel="noopener noreferrer" class="w-16 h-16 rounded-full bg-[var(--accent-primary)] hover:opacity-95 text-white shadow-2xl flex items-center justify-center transition-all" aria-label="Play ${w.title}">
                        <i data-lucide="play" class="w-7 h-7 fill-current ml-0.5"></i>
                      </a>
                      <a href="${directDrive}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full bg-white text-[#1D162E] hover:bg-purple-50 text-xs font-bold shadow-md transition-all">${currentLang === 'id' ? 'Buka Video di Drive' : 'Open Video in Drive'}</a>
                    </div>
                  </div>
                </div>
              `;
            }
            return `
              <div class="bg-[#120D1D] py-4 px-3 flex flex-col items-center justify-center gap-2.5">
                <div id="driveWrap-${wIdx}" class="relative ${driveFrameClass} rounded-2xl overflow-hidden bg-black shadow-lg">
                  <iframe src="${w.embedUrl}" title="${w.title}" class="w-full h-full border-0" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>
                  <div class="absolute top-0 right-0 w-16 h-16 z-10 bg-transparent" aria-hidden="true"></div>
                </div>
                <div class="flex flex-wrap items-center justify-center gap-2">
                  <button type="button" data-video-zoom-src="${w.embedUrl}" data-video-zoom-url="${directDrive}" data-video-zoom-ratio="${zoomRatio}" data-video-zoom-title="${w.title}" data-video-zoom-drive="1" class="video-zoom-btn inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#1D162E] hover:bg-purple-50 text-xs font-bold shadow-sm transition-all">
                    <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                    <span>${currentLang === 'id' ? 'Perbesar Video' : 'Zoom Video'}</span>
                  </button>
                  <a href="${directDrive}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 transition-all">
                    <span>${currentLang === 'id' ? 'Buka di Drive' : 'Open in Drive'}</span>
                  </a>
                </div>
              </div>
            `;
          }
          if (w.embedType === 'youtube') {
            return `
              <div id="ytWrap-${wIdx}" class="relative aspect-video bg-[#161024] overflow-hidden group">
                <img src="${w.img}" alt="${w.title}" class="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 flex flex-col items-center justify-center p-4 text-center gap-3">
                  <button type="button" data-yt-inline="${wIdx}" data-yt-src="${w.embedUrl}" data-yt-url="${w.videoUrl}" data-yt-title="${w.title}" class="yt-inline-btn w-16 h-16 rounded-full bg-[#FF0000] hover:bg-[#DC2626] text-white shadow-2xl flex items-center justify-center active:scale-95 transition-all" aria-label="Play ${w.title}">
                    <i data-lucide="play" class="w-7 h-7 fill-current ml-0.5"></i>
                  </button>
                  <div class="flex flex-wrap items-center justify-center gap-2">
                    <button type="button" data-yt-inline="${wIdx}" data-yt-src="${w.embedUrl}" data-yt-url="${w.videoUrl}" data-yt-title="${w.title}" class="yt-inline-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#1D162E] hover:bg-purple-50 text-xs font-bold shadow-md transition-all">
                      <i data-lucide="monitor-play" class="w-3.5 h-3.5"></i>
                      <span>${currentLang === 'id' ? 'Putar Video' : 'Play Video'}</span>
                    </button>
                    <a href="${w.videoUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs font-bold border border-white/20 transition-all">
                      <span>${currentLang === 'id' ? 'Buka di YouTube' : 'Open on YouTube'}</span>
                    </a>
                  </div>
                </div>
              </div>
            `;
          }
          if (w.embedType === 'instagram') {
            const directIg = w.videoUrl || (w.embedUrl || '').replace(/\/embed\/?$/, '/');
            const isVerticalReel = /\/(reel|tv)\//i.test(w.embedUrl || '');
            if (isFileProtocol && (w.img || p.mainImg)) {
              const previewImg = w.img || p.mainImg;
              return `
                <div class="bg-[#FAF8FF] p-3 sm:p-4 flex flex-col items-center justify-center gap-3">
                  <div class="relative w-full max-w-[380px] rounded-2xl overflow-hidden bg-[#1D162E] shadow-sm group">
                    <img src="${previewImg}" alt="${w.title}" class="w-full h-auto max-h-[520px] object-cover block" />
                    <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex items-end justify-center p-4">
                      <a href="${directIg}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#1D162E] hover:bg-purple-50 text-xs font-bold shadow-lg transition-all">
                        <i data-lucide="instagram" class="w-4 h-4 text-[#E1306C]"></i>
                        <span>${currentLang === 'id' ? 'Buka di Instagram' : 'Open on Instagram'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              `;
            }
            const isProfileEmbed = !/\/(p|reel|tv)\//i.test(w.embedUrl || '');
            const igBoxClass = isProfileEmbed
              ? 'w-full max-w-[540px] h-[540px]'
              : (isVerticalReel
                  ? 'w-[340px] max-w-full h-[590px]'
                  : 'w-[380px] max-w-full h-[540px]');
            return `
              <div class="bg-[#FAF8FF] py-3 px-2 sm:px-3 flex flex-col items-center justify-center gap-2.5 overflow-hidden">
                <div class="relative ${igBoxClass} rounded-2xl overflow-hidden bg-white shadow-xs border border-purple-100">
                  <iframe src="${w.embedUrl}" title="${w.title}" scrolling="no" class="w-full h-full border-0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>
                </div>
                <div class="flex flex-wrap items-center justify-center gap-2">
                  <button type="button" data-video-zoom-src="${w.embedUrl}" data-video-zoom-url="${directIg}" data-video-zoom-ratio="vertical" data-video-zoom-title="${w.title}" class="video-zoom-btn inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--accent-primary)] hover:opacity-90 text-white text-xs font-bold shadow-xs transition-all">
                    <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                    <span>${currentLang === 'id' ? 'Perbesar' : 'Zoom'}</span>
                  </button>
                  <a href="${directIg}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white hover:bg-purple-50 border border-purple-200 text-xs font-bold text-[var(--ink-main)] transition-all">
                    <i data-lucide="instagram" class="w-3.5 h-3.5 text-[#E1306C]"></i>
                    <span>${currentLang === 'id' ? 'Buka di Instagram' : 'Open on Instagram'}</span>
                  </a>
                </div>
              </div>
            `;
          }
          if (w.embedType === 'folder') {
            const directFolder = w.videoUrl || w.embedUrl;
            if (isFileProtocol) {
              return `
                <div class="p-8 bg-[#FAF8FF] flex flex-col items-center justify-center text-center gap-3">
                  <span class="w-14 h-14 rounded-2xl flex items-center justify-center" style="background: var(--accent-primary-soft); color: var(--accent-primary);">
                    <i data-lucide="folder-open" class="w-7 h-7"></i>
                  </span>
                  <p class="text-sm font-bold text-[var(--ink-main)]">${w.title}</p>
                  <a href="${directFolder}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent-primary)] hover:opacity-90 text-white text-xs font-bold shadow-sm transition-all">
                    <span>${currentLang === 'id' ? 'Buka Folder Google Drive' : 'Open Google Drive Folder'}</span>
                  </a>
                </div>
              `;
            }
            return `
              <div class="relative h-[460px] sm:h-[520px] bg-white overflow-hidden">
                <iframe src="${w.embedUrl}" title="${w.title}" class="w-full h-full border-0"></iframe>
              </div>
            `;
          }
          if (w.embedType === 'tiktok') {
            if (isFileProtocol) {
              const previewImg = w.img || p.mainImg || '';
              return `
                <div class="bg-[#120D1D] p-4 flex flex-col items-center justify-center gap-3">
                  <div class="relative w-full max-w-[330px] rounded-2xl overflow-hidden bg-[#1D162E] shadow-lg">
                    ${previewImg ? `<img src="${previewImg}" alt="${w.title}" class="w-full h-auto max-h-[460px] object-cover opacity-85 block" />` : '<div class="h-64 bg-[#1D162E]"></div>'}
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex items-center justify-center p-4">
                      <a href="${w.videoUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#1D162E] hover:bg-purple-50 text-xs font-bold shadow-lg transition-all">
                        <i data-lucide="play" class="w-4 h-4 fill-current"></i>
                        <span>${currentLang === 'id' ? 'Tonton di TikTok' : 'Watch on TikTok'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              `;
            }
            const isCarousel = (w.videoUrl || '').includes('/photo/');
            const soundSrc = w.embedUrl.replace(/([?&])force_muted=1&?/, '$1').replace(/[?&]$/, '');
            const mutedSrc = w.embedUrl.includes('force_muted=1')
              ? w.embedUrl
              : (w.embedUrl.includes('?') ? `${w.embedUrl}&force_muted=1` : `${w.embedUrl}?force_muted=1`);
            const initialSrc = isCarousel ? mutedSrc : w.embedUrl;
            return `
              <div class="tiktok-card-media bg-[#120D1D] p-2 flex flex-col items-center justify-center gap-2 overflow-hidden">
                <div class="relative w-full aspect-[9/16] rounded-xl overflow-hidden bg-black shadow-md">
                  <iframe src="${initialSrc}" title="${w.title}" loading="lazy" scrolling="no" class="tiktok-embed-iframe w-full h-full border-0" allow="encrypted-media; fullscreen" allowfullscreen></iframe>
                </div>
                <div class="flex flex-wrap items-center justify-center gap-1.5 pb-1">
                  ${isCarousel ? `
                    <button type="button" data-muted="1" data-muted-src="${mutedSrc}" data-sound-src="${soundSrc}" class="carousel-mute-toggle inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold border border-white/20 transition-all">
                      <i data-lucide="volume-x" class="w-3.5 h-3.5"></i>
                      <span>${currentLang === 'id' ? 'Suara Mati' : 'Muted'}</span>
                    </button>
                  ` : ''}
                  <button type="button" data-video-zoom-src="${initialSrc}" data-video-zoom-url="${w.videoUrl}" data-video-zoom-ratio="vertical" data-video-zoom-title="${w.title}" class="video-zoom-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#1D162E] hover:bg-purple-50 text-[11px] font-bold shadow-sm transition-all">
                    <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                    <span>${currentLang === 'id' ? 'Perbesar' : 'Zoom'}</span>
                  </button>
                  <a href="${w.videoUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold border border-white/15 transition-all">
                    <span>${currentLang === 'id' ? 'Buka di TikTok' : 'Open on TikTok'}</span>
                  </a>
                </div>
              </div>
            `;
          }
          if (w.img) {
            return `
              <div data-modal-zoom="${w.img}" data-modal-cap="${w.title} — ${w.desc}" class="modal-zoom-img relative bg-[#F6F3FC] p-3 sm:p-4 flex items-center justify-center overflow-hidden cursor-zoom-in group">
                <img src="${w.img}" alt="${w.title}" class="w-full h-auto max-h-[520px] object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-500 shadow-sm" />
              </div>
            `;
          }
          const handleName = (w.videoUrl || '').includes('vay_luvblog') ? '@vay_luvblog' : '@everestproject_';
          const btnText = (currentLang === 'id' && w.ctaLabelId) ? w.ctaLabelId : (w.ctaLabel || (currentLang === 'id' ? 'Buka' : 'Open'));
          return `
            <div class="p-6 sm:p-7 bg-gradient-to-br from-[#FAF8FF] via-white to-[#FDF2F8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="flex items-center gap-3.5">
                <span class="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-xs" style="background: var(--accent-primary-soft); color: var(--accent-primary);">
                  <i data-lucide="images" class="w-5 h-5"></i>
                </span>
                <div>
                  <p class="text-sm font-extrabold text-[var(--ink-main)]">${w.views ? `${w.views} · ` : ''}${currentLang === 'id' ? 'Carousel Foto TikTok' : 'TikTok Photo Carousel'}</p>
                  <p class="text-xs text-[var(--ink-muted)] mt-0.5">${currentLang === 'id' ? 'Galeri foto interaktif di' : 'Swipeable photo carousel on'} ${handleName}</p>
                </div>
              </div>
              <a href="${w.videoUrl}" target="_blank" rel="noopener noreferrer" class="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[var(--accent-primary)] hover:opacity-90 text-white text-xs font-bold shrink-0 shadow-xs transition-all">
                <span>${btnText}</span>
              </a>
            </div>
          `;
        };

        const hasTiktok = works.some(w => w.embedType === 'tiktok');
        const workColsClass = works.length === 1
          ? 'grid-cols-1 max-w-2xl mx-auto'
          : (hasTiktok
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : (works.some(w => w.embedType === 'instagram' || w.embedType === 'folder')
                  ? 'grid-cols-1 lg:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-2'));

        projectDetailBody.innerHTML = `
          <div class="space-y-8">
            <!-- Structured Project Header & Overview Card -->
            <div class="p-6 sm:p-8 rounded-[2rem] bg-white border border-purple-100 shadow-sm space-y-6">
              <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div class="flex flex-wrap items-center gap-2 mb-3">
                    <span class="px-3 py-1 rounded-full text-xs font-bold" style="background: var(--accent-primary-soft); color: var(--accent-primary);">${currentLang === 'id' && p.categoryLabelId ? p.categoryLabelId : p.categoryLabel}</span>
                    <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#F8F6FC] border border-purple-100 text-[var(--ink-main)]">${currentLang === 'id' ? 'Proyek' : 'Project'} ${p.num}</span>
                    <span class="px-3 py-1 rounded-full text-xs font-bold" style="background: var(--accent-mint-soft); color: #166534;">${currentLang === 'id' && p.metricId ? p.metricId : p.metric}</span>
                  </div>
                  <h1 class="font-heavy text-2xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[var(--ink-main)] leading-[1.05]">${currentLang === 'id' && p.titleId ? p.titleId : p.title}</h1>
                  <p class="text-sm sm:text-base font-medium text-[var(--ink-muted)] mt-1.5">${currentLang === 'id' && p.subtitleId ? p.subtitleId : p.subtitle}</p>
                </div>
                ${p.externalUrl ? `
                  <a href="${p.externalUrl}" target="_blank" rel="noopener noreferrer" class="self-start inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1D162E] hover:opacity-90 text-white text-xs font-bold shadow-sm shrink-0 transition-all">
                    <span>${currentLang === 'id' ? 'Kunjungi Profil' : 'Visit Profile'}</span>
                    
                  </a>
                ` : ''}
              </div>

              <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-5 border-t border-purple-100">
                <div class="lg:col-span-7">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-primary)] mb-2">${currentLang === 'id' ? 'Ringkasan Proyek' : 'Project Overview'}</p>
                  <p class="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">${currentLang === 'id' && p.summaryId ? p.summaryId : p.summary}</p>
                </div>
                <div class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  <div class="p-4 rounded-2xl bg-[#FAF8FF] border border-purple-100">
                    <p class="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">${currentLang === 'id' ? 'Hasil Karya' : 'Deliverables'}</p>
                    <ul class="space-y-1.5 text-xs sm:text-sm font-medium text-[var(--ink-main)]">
                      ${(currentLang === 'id' && p.deliverablesId ? p.deliverablesId : p.deliverables).map(d => `<li class="flex items-start gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#8B7CF6] mt-1.5 shrink-0"></span><span>${d}</span></li>`).join('')}
                    </ul>
                  </div>
                  <div class="p-4 rounded-2xl bg-[#FAF8FF] border border-purple-100">
                    <p class="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">${currentLang === 'id' ? 'Alat &amp; Keahlian' : 'Tools &amp; Skills'}</p>
                    <div class="flex flex-wrap gap-1.5">
                      ${p.tools.map(t => `<span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-white border border-purple-100 text-[#5B21B6]">${t}</span>`).join('')}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Per-Work Showcase ("Per Karya") -->
            <div class="space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">${currentLang === 'id' ? 'Galeri Karya' : 'Individual Works Showcase'}</p>
                  <h2 class="font-heavy text-xl sm:text-3xl uppercase tracking-tight text-[var(--ink-main)] mt-0.5">${works.length} ${currentLang === 'id' ? 'Karya dalam Proyek Ini' : (works.length > 1 ? 'Works in This Project' : 'Work in This Project')}</h2>
                </div>
              </div>

              <div class="grid ${workColsClass} gap-6">
                ${works.map((w, wIdx) => `
                  <article class="rounded-3xl overflow-hidden bg-white border border-purple-100 shadow-sm flex flex-col ${w.centerOdd ? 'lg:col-span-2 lg:max-w-[500px] lg:mx-auto lg:w-full' : ((w.fullSpan || (w.embedType === 'folder' && works.length % 2 === 1)) ? 'lg:col-span-2' : '')}">
                    <!-- Per-Work Header -->
                    <div class="work-card-header px-5 py-4 border-b border-purple-100 flex items-start justify-between gap-3 bg-[#FCFBFD]">
                      <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#EDE6FF] text-[#5B21B6]">${currentLang === 'id' ? 'Karya' : 'Work'} 0${wIdx + 1}</span>
                          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FCE7F3] text-[#9D174D]">${w.tag}</span>
                          ${w.views ? `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#DCFCE7] text-[#166534]">&#9654; ${w.views}</span>` : ''}
                        </div>
                        <h3 class="font-heavy text-base sm:text-xl tracking-tight text-[var(--ink-main)] mt-1.5 leading-snug">${w.title}</h3>
                      </div>

                    </div>

                    <!-- Per-Work Media / Visual -->
                    ${renderWorkMedia(w, wIdx)}

                    <!-- Per-Work Description & CTA -->
                    <div class="px-5 py-4 bg-white border-t border-purple-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-auto">
                      <p class="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">${currentLang === 'id' && w.descId ? w.descId : w.desc}</p>
                      ${w.img && w.videoUrl && !w.embedType ? `
                        <a href="${w.videoUrl}" target="_blank" rel="noopener noreferrer" class="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent-primary)] hover:opacity-90 text-white text-xs font-bold shrink-0 transition-all">
                          <span>${w.ctaLabel || 'Open Link'}</span>
                          
                        </a>
                      ` : ''}
                    </div>
                  </article>
                `).join('')}
              </div>
            </div>

          </div>
        `;

        homeView.classList.add('hidden');
        projectDetailView.classList.add('view-fade-out');
        projectDetailView.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'instant' });
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            projectDetailView.classList.remove('view-fade-out');
          });
        });
        if (window.lucide) lucide.createIcons();

        // Bind Lightbox Zoom on Gallery Images & Video Zoom on Embedded Videos
        projectDetailBody.querySelectorAll('.modal-zoom-img').forEach(el => {
          el.addEventListener('click', () => openLightbox(el.getAttribute('data-modal-zoom'), el.getAttribute('data-modal-cap')));
        });
        function syncWorkCardHeaderHeights() {
          const cards = Array.from(projectDetailBody.querySelectorAll('article'));
          const headers = cards
            .filter(c => !c.classList.contains('lg:col-span-2'))
            .map(c => c.querySelector('.work-card-header'))
            .filter(Boolean);
          headers.forEach(h => { h.style.minHeight = ''; });
          if (headers.length < 2 || window.innerWidth < 640) return;
          const maxH = Math.max(...headers.map(h => Math.ceil(h.getBoundingClientRect().height)));
          if (maxH > 0) {
            headers.forEach(h => { h.style.minHeight = `${maxH}px`; });
          }
        }
        window.__syncWorkCardHeaderHeights = syncWorkCardHeaderHeights;
        requestAnimationFrame(() => {
          syncWorkCardHeaderHeights();
          requestAnimationFrame(syncWorkCardHeaderHeights);
        });
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(syncWorkCardHeaderHeights);
        }

        bindVideoZoomButtons(projectDetailBody);

        // Bind Carousel Mute / Unmute Toggle (enforces TikTok force_muted=1 at start)
        projectDetailBody.querySelectorAll('.carousel-mute-toggle').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.tiktok-card-media');
            const frame = card ? card.querySelector('.tiktok-embed-iframe') : null;
            const zoomBtn = card ? card.querySelector('.video-zoom-btn') : null;
            if (!frame) return;
            const currentlyMuted = btn.getAttribute('data-muted') === '1';
            const nextSrc = currentlyMuted ? btn.getAttribute('data-sound-src') : btn.getAttribute('data-muted-src');
            if (!nextSrc) return;
            frame.setAttribute('src', nextSrc);
            if (zoomBtn) zoomBtn.setAttribute('data-video-zoom-src', nextSrc);
            if (currentlyMuted) {
              btn.setAttribute('data-muted', '0');
              btn.classList.remove('bg-white/15', 'hover:bg-white/25', 'text-white', 'border-white/20');
              btn.classList.add('bg-[#8B7CF6]', 'hover:bg-[#7A6BE5]', 'text-white', 'border-transparent');
              btn.innerHTML = `<i data-lucide="volume-2" class="w-3.5 h-3.5"></i><span>${currentLang === 'id' ? 'Bisukan' : 'Mute'}</span>`;
            } else {
              btn.setAttribute('data-muted', '1');
              btn.classList.remove('bg-[#8B7CF6]', 'hover:bg-[#7A6BE5]', 'border-transparent');
              btn.classList.add('bg-white/15', 'hover:bg-white/25', 'text-white', 'border-white/20');
              btn.innerHTML = `<i data-lucide="volume-x" class="w-3.5 h-3.5"></i><span>${currentLang === 'id' ? 'Suara Mati' : 'Muted'}</span>`;
            }
            if (window.lucide) lucide.createIcons();
          });
        });

        // Bind Click-to-Play Google Drive Inline Video (safe fallback on file:// so it never turns black)
        projectDetailBody.querySelectorAll('.drive-play-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const wIdx = btn.getAttribute('data-drive-play');
            const driveSrc = btn.getAttribute('data-drive-src');
            const driveUrl = btn.getAttribute('data-drive-url') || (driveSrc || '').replace('/preview', '/view');
            if (window.location.protocol === 'file:') {
              if (driveUrl) window.open(driveUrl, '_blank', 'noopener,noreferrer');
              showToast(currentLang === 'id' ? 'Membuka video di Google Drive (putar inline aktif di web/Live Server)' : 'Opening video in Google Drive (inline player activates on web/Live Server)');
              return;
            }
            const driveTitle = btn.getAttribute('data-drive-title') || 'Video';
            const wrap = document.getElementById(`driveWrap-${wIdx}`);
            if (!wrap || !driveSrc) return;
            wrap.innerHTML = `
              <iframe src="${driveSrc}" title="${driveTitle}" class="w-full h-full border-0" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>
              <div class="absolute top-0 right-0 w-16 h-16 z-10 bg-transparent" aria-hidden="true"></div>
              <button type="button" data-video-zoom-src="${driveSrc}" data-video-zoom-url="${driveUrl}" data-video-zoom-ratio="vertical" data-video-zoom-title="${driveTitle}" data-video-zoom-drive="1" class="video-zoom-btn absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 hover:bg-[var(--accent-primary)] backdrop-blur-md text-white text-[11px] font-bold border border-white/20 shadow-lg transition-all">
                <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                <span>${currentLang === 'id' ? 'Perbesar' : 'Zoom'}</span>
              </button>
            `;
            if (window.lucide) lucide.createIcons();
            bindVideoZoomButtons(wrap);
          });
        });

        // Bind Inline YouTube Switcher (safe fallback on file:// so it never turns black / Error 153)
        projectDetailBody.querySelectorAll('.yt-inline-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const wIdx = btn.getAttribute('data-yt-inline');
            const ytSrc = btn.getAttribute('data-yt-src');
            const ytUrl = btn.getAttribute('data-yt-url');
            if (window.location.protocol === 'file:') {
              if (ytUrl) window.open(ytUrl, '_blank', 'noopener,noreferrer');
              showToast(currentLang === 'id' ? 'Membuka video di YouTube (putar inline aktif di web/Live Server)' : 'Opening video on YouTube (inline player activates on web/Live Server)');
              return;
            }
            const ytTitle = btn.getAttribute('data-yt-title') || 'YouTube Video';
            const wrap = document.getElementById(`ytWrap-${wIdx}`);
            if (wrap && ytSrc) {
              const sep = ytSrc.includes('?') ? '&' : '?';
              const fullYtSrc = `${ytSrc}${sep}autoplay=1`;
              wrap.innerHTML = `
                <iframe src="${fullYtSrc}" title="${ytTitle}" class="w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
                <button type="button" data-video-zoom-src="${fullYtSrc}" data-video-zoom-url="${ytUrl || ''}" data-video-zoom-ratio="wide" data-video-zoom-title="${ytTitle}" class="video-zoom-btn absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 hover:bg-[var(--accent-primary)] backdrop-blur-md text-white text-[11px] font-bold border border-white/20 shadow-lg transition-all">
                  <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                  <span>${currentLang === 'id' ? 'Perbesar' : 'Zoom'}</span>
                </button>
              `;
              if (window.lucide) lucide.createIcons();
              bindVideoZoomButtons(wrap);
            }
          });
        });
      }
      document.getElementById('prevProjectBtn').addEventListener('click', () => {
        const prevIdx = (currentProjectIdx - 1 + projects.length) % projects.length;
        openProjectModal(projects[prevIdx].id);
      });
      document.getElementById('nextProjectBtn').addEventListener('click', () => {
        const nextIdx = (currentProjectIdx + 1) % projects.length;
        openProjectModal(projects[nextIdx].id);
      });

      // Clicking any top nav link while inside Project Detail View transitions smoothly directly to the target section
      document.querySelectorAll('header a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
          if (!projectDetailView.classList.contains('hidden')) {
            e.preventDefault();
            const href = link.getAttribute('href') || '#hero';
            const targetId = href.replace(/^#/, '');
            if (typeof mobileMenu !== 'undefined' && mobileMenu) {
              mobileMenu.classList.remove('open');
            }
            closeProjectView(true, targetId);
          }
        });
      });

      document.getElementById('closeProjectModal').addEventListener('click', () => {
        projectModal.classList.add('hidden');
        projectModal.classList.remove('flex');
      });

      // ================= SERVICES MOBILE SCROLL & TAP HIGHLIGHT =================
      const serviceRows = Array.from(document.querySelectorAll('.service-row'));
      let serviceTapLockedUntil = 0;

      function setActiveServiceRow(targetRow) {
        serviceRows.forEach(row => row.classList.toggle('is-active', row === targetRow));
      }

      function updateActiveServiceOnScroll() {
        const isTouchOrMobile = window.innerWidth < 768 || window.matchMedia('(hover: none)').matches;
        if (!isTouchOrMobile) {
          serviceRows.forEach(row => row.classList.remove('is-active'));
          return;
        }
        if (Date.now() < serviceTapLockedUntil) return;
        const viewportMid = window.innerHeight * 0.48;
        let closestRow = null;
        let closestDist = Infinity;
        serviceRows.forEach(row => {
          const rect = row.getBoundingClientRect();
          if (rect.bottom > 80 && rect.top < window.innerHeight - 60) {
            const rowMid = rect.top + rect.height / 2;
            const dist = Math.abs(rowMid - viewportMid);
            if (dist < closestDist) {
              closestDist = dist;
              closestRow = row;
            }
          }
        });
        if (closestRow) setActiveServiceRow(closestRow);
      }

      serviceRows.forEach(row => {
        row.addEventListener('click', () => {
          const isTouchOrMobile = window.innerWidth < 768 || window.matchMedia('(hover: none)').matches;
          if (!isTouchOrMobile) return;
          serviceTapLockedUntil = Date.now() + 900;
          setActiveServiceRow(row);
        });
      });

      let serviceScrollTicking = false;
      window.addEventListener('scroll', () => {
        if (!serviceScrollTicking) {
          serviceScrollTicking = true;
          requestAnimationFrame(() => {
            updateActiveServiceOnScroll();
            serviceScrollTicking = false;
          });
        }
      }, { passive: true });
      window.addEventListener('resize', updateActiveServiceOnScroll, { passive: true });
      updateActiveServiceOnScroll();

      // ================= MY PROCESS (Unified Inline Accordion: Hover on PC, Scroll/Tap on Mobile) =================
      const processListEl = document.getElementById('processList');
      let activeProcessIdx = -1;
      let processTapLockedUntil = 0;

      processListEl.innerHTML = processSteps.map((step, idx) => `
        <div role="button" tabindex="0" data-proc-idx="${idx}" class="process-row w-full text-left px-4 sm:px-6 py-4 sm:py-5 rounded-[1.5rem] sm:rounded-[1.75rem] bg-white border border-purple-200/70 cursor-pointer select-none active:scale-[0.99] transition-all duration-300">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 sm:gap-4 min-w-0">
              <span class="process-num w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-purple-200 flex items-center justify-center font-display font-bold text-xs shrink-0 transition-colors duration-300">${step.num}</span>
              <div class="min-w-0">
                <p class="proc-title font-display font-extrabold text-base sm:text-xl leading-tight">${step.title}</p>
                <p class="process-sub text-[11px] sm:text-xs font-medium text-[var(--ink-muted)] mt-0.5 leading-snug">${step.sub}</p>
              </div>
            </div>

          </div>
          <div class="process-mobile-body">
            <p class="proc-desc text-xs sm:text-sm leading-relaxed text-white/95 border-t border-white/20 pt-2.5 sm:pt-3 sm:pl-[3.5rem] pr-1">${step.desc}</p>
          </div>
        </div>
      `).join('');

      const processRowEls = Array.from(processListEl.querySelectorAll('.process-row'));

      function syncProcessHeights() {
        const bodies = processRowEls.map(r => r.querySelector('.process-mobile-body')).filter(Boolean);
        let maxBodyH = 0;
        bodies.forEach(b => {
          const prevTransition = b.style.transition;
          const prevHeight = b.style.height;
          b.style.transition = 'none';
          b.style.height = 'auto';
          maxBodyH = Math.max(maxBodyH, Math.ceil(b.scrollHeight));
          b.style.height = prevHeight;
          b.style.transition = prevTransition;
        });
        const finalH = Math.max(56, maxBodyH + 4);
        processListEl.style.setProperty('--proc-body-h', finalH + 'px');
        // Lock container min-height so #contact below never shifts during hover transitions
        requestAnimationFrame(() => {
          const currentH = processListEl.offsetHeight;
          if (currentH > 0) processListEl.style.minHeight = currentH + 'px';
        });
      }

      function setActiveProcess(idx) {
        if (idx === activeProcessIdx || idx < 0 || idx >= processSteps.length) return;
        activeProcessIdx = idx;
        processRowEls.forEach((row, i) => row.classList.toggle('is-active', i === idx));
      }

      window.addEventListener('resize', () => {
        processListEl.style.minHeight = '';
        syncProcessHeights();
      }, { passive: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          processListEl.style.minHeight = '';
          syncProcessHeights();
        });
      }
      setTimeout(syncProcessHeights, 50);
      applyLanguage(currentLang);

      processRowEls.forEach((row, idx) => {
        row.addEventListener('mouseenter', () => {
          setActiveProcess(idx);
        });
        row.addEventListener('focus', () => {
          setActiveProcess(idx);
        });
        row.addEventListener('click', () => {
          processTapLockedUntil = Date.now() + 1200;
          setActiveProcess(idx);
        });
      });

      function updateProcessOnScroll() {
        const isTouchOrMobile = window.innerWidth < 1024 || window.matchMedia('(hover: none)').matches;
        if (!isTouchOrMobile) return;
        if (Date.now() < processTapLockedUntil) return;
        const vh = window.innerHeight;
        const focalY = vh * 0.46;
        let closestIdx = -1;
        let closestDist = Infinity;
        processRowEls.forEach((row, idx) => {
          const rect = row.getBoundingClientRect();
          if (rect.bottom > 80 && rect.top < vh - 60) {
            const mid = rect.top + rect.height / 2;
            const dist = Math.abs(mid - focalY);
            if (dist < closestDist) {
              closestDist = dist;
              closestIdx = idx;
            }
          }
        });
        if (closestIdx !== -1) setActiveProcess(closestIdx);
      }

      setActiveProcess(0);
      let processScrollTicking = false;
      window.addEventListener('scroll', () => {
        if (!processScrollTicking) {
          processScrollTicking = true;
          requestAnimationFrame(() => {
            updateProcessOnScroll();
            processScrollTicking = false;
          });
        }
      }, { passive: true });
      window.addEventListener('resize', updateProcessOnScroll, { passive: true });

      // ================= CLICKABLE CERTIFICATES MODAL =================
      const certModal = document.getElementById('certModal');
      const certModalContent = document.getElementById('certModalContent');
      let currentCert = null;
      if (window.lucide) lucide.createIcons();

      function openCertModal(id) {
        const c = certificates.find(item => item.id === id);
        if (!c) return;
        currentCert = c;
        certModalContent.innerHTML = `
          <div class="rounded-3xl p-6 sm:p-8 text-center border-2 border-purple-200 relative overflow-hidden" style="background: linear-gradient(150deg, #FAF7FF 0%, #EDE6FF 55%, #FFFFFF 100%);">
            <span class="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white text-[var(--accent-primary)] shadow-sm">${c.category}</span>
            <p class="text-xs font-semibold uppercase tracking-widest text-[var(--ink-muted)] mt-5">Certificate of Achievement</p>
            <h3 class="font-display font-extrabold text-2xl sm:text-3xl text-[var(--ink-main)] mt-2">Helvany Mutia</h3>
            <p class="text-sm font-bold text-[var(--accent-primary)] mt-3">${c.title}</p>
            <p class="text-xs font-semibold text-[var(--ink-muted)] mt-1">${c.issuer} · ${c.date}</p>
            <p class="text-xs text-[var(--ink-muted)] mt-4 max-w-md mx-auto leading-relaxed">${c.details}</p>
          </div>
        `;
        certModal.classList.remove('hidden');
        certModal.classList.add('flex');
      }

      document.querySelectorAll('.cert-item').forEach(btn => {
        btn.addEventListener('click', () => openCertModal(btn.getAttribute('data-cert-id')));
      });

      document.getElementById('closeCertModal').addEventListener('click', () => {
        certModal.classList.add('hidden');
        certModal.classList.remove('flex');
      });
      certModal.addEventListener('click', (e) => {
        if (e.target === certModal) {
          certModal.classList.add('hidden');
          certModal.classList.remove('flex');
        }
      });

      document.getElementById('downloadCertBtn').addEventListener('click', () => {
        if (!currentCert) return;
        const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${currentCert.title}</title><style>body{font-family:Arial,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#FAF7FF;margin:0;padding:24px}.card{max-width:680px;width:100%;background:#fff;border:3px solid #7C5CE6;border-radius:24px;padding:48px;text-align:center}h1{color:#211936;margin:16px 0 8px}h2{color:#7C5CE6;font-size:18px;margin:8px 0}p{color:#5F547A;font-size:14px;line-height:1.6}</style></head><body><div class="card"><p style="text-transform:uppercase;letter-spacing:2px;font-weight:700">${currentCert.category}</p><h1>Helvany Mutia</h1><h2>${currentCert.title}</h2><p><strong>${currentCert.issuer}</strong> — ${currentCert.date}</p><p>${currentCert.details}</p></div></body></html>`;
        const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = currentCert.filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(`Certificate downloaded (${currentCert.filename})`);
      });

      // ================= CV MODAL (Download Only) =================
      const cvModal = document.getElementById('cvModal');
      function openCvModal() {
        cvModal.classList.remove('hidden');
        cvModal.classList.add('flex');
      }
      ['footerCvBtn'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', openCvModal);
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

      document.getElementById('downloadCvBtn').addEventListener('click', () => {
        const cvBody = document.getElementById('cvContentBody').innerHTML;
        const docHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Helvany Mutia - CV 2026</title><style>body{font-family:Arial,sans-serif;max-width:780px;margin:32px auto;padding:0 24px;color:#1e293b;line-height:1.5}h3{margin:0;font-size:22px}h4{margin:18px 0 6px;border-bottom:1px solid #cbd5e1;padding-bottom:4px;font-size:12px;letter-spacing:.08em;text-transform:uppercase}p{margin:4px 0;font-size:12px}</style></head><body>${cvBody}</body></html>`;
        const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Helvany-Mutia-CV-2026.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('CV downloaded (Helvany-Mutia-CV-2026.html)');
      });

      // ================= CONTACT MODAL =================
      const contactModal = document.getElementById('contactModal');
      function openContactModal() {
        contactModal.classList.remove('hidden');
        contactModal.classList.add('flex');
      }
      ['navContactBtn', 'footerMessageBtn'].forEach(id => {
        document.getElementById(id).addEventListener('click', openContactModal);
      });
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
        const email = document.getElementById('senderEmail').value.trim();
        const message = document.getElementById('senderMessage').value.trim();
        const text = `Hello Helvany, I am ${name} (${email}).%0A%0A${encodeURIComponent(message)}`;
        window.open(`https://wa.me/6281368689492?text=${text}`, '_blank', 'noopener,noreferrer');
        contactModal.classList.add('hidden');
        contactModal.classList.remove('flex');
        e.target.reset();
        showToast('Opening WhatsApp with your message...');
      });

      document.getElementById('sendEmailBtn').addEventListener('click', () => {
        const name = document.getElementById('senderName').value.trim();
        const email = document.getElementById('senderEmail').value.trim();
        const message = document.getElementById('senderMessage').value.trim();
        if (!name || !email || !message) {
          showToast('Please fill in your name, email, and message first.');
          return;
        }
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Hello Helvany,\n\n${message}\n\nBest regards,\n${name}\nReply-to: ${email}`);
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=helvanyymutia@gmail.com&su=${subject}&body=${body}`;
        const opened = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
        if (!opened) {
          window.location.href = `mailto:helvanyymutia@gmail.com?subject=${subject}&body=${body}`;
        }
        contactModal.classList.add('hidden');
        contactModal.classList.remove('flex');
        document.getElementById('contactForm').reset();
        showToast('Opening Gmail compose with your message...');
      });

      // ================= FULL-PAGE RANDOM MINI DECORATIVE ACCENTS (STARS, HEARTS, SPARKLES — PC & MOBILE) =================
      (function initPageConstellation() {
        const lightPalette = ['#8B7CF6', '#F48C8C', '#52B788', '#60A5FA', '#F59E0B'];
        const darkPalette  = ['#C4B5FD', '#F9A8D4', '#6EE7B7', '#93C5FD', '#FDE68A'];

        const shapes = [
          // 4-point sparkle star
          (color, size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"/></svg>`,
          // cute mini heart (filled)
          (color, size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><path d="M12 20.5s-7-4.5-9.2-8.4C1.2 9.2 2.7 5.5 6.2 5c2.1-.3 4 .8 5.8 2.8C13.8 5.8 15.7 4.7 17.8 5c3.5.5 5 4.2 3.4 7.1C19 16 12 20.5 12 20.5z"/></svg>`,
          // 5-point mini star
          (color, size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><path d="M12 2.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 16.8l-5.6 2.9 1.1-6.2L3 9.1l6.2-.9L12 2.5z"/></svg>`,
          // cute mini heart (outline)
          (color, size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.2s-6.8-4.4-9-8.1C1.5 9.3 3 5.8 6.3 5.3c2-.3 3.9.8 5.7 2.7 1.8-1.9 3.7-3 5.7-2.7 3.3.5 4.8 4 3.3 6.8-2.2 3.7-9 8.1-9 8.1z"/></svg>`,
          // tiny plus sparkle
          (color, size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round"><path d="M12 4V20M4 12H20"/></svg>`,
          // hollow diamond
          (color, size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.2"><rect x="6" y="6" width="12" height="12" rx="2" transform="rotate(45 12 12)"/></svg>`,
          // hollow pastel ring
          (color, size) => `<span style="display:block;width:${Math.max(8, size - 4)}px;height:${Math.max(8, size - 4)}px;border-radius:9999px;border:2px solid ${color};"></span>`,
          // soft pastel dot
          (color, size) => `<span style="display:block;width:${Math.max(6, size - 7)}px;height:${Math.max(6, size - 7)}px;border-radius:9999px;background:${color};"></span>`
        ];

        let seed = 7319;
        const rand = () => {
          seed = (seed * 16807) % 2147483647;
          return (seed - 1) / 2147483646;
        };

        const sectionConfigs = [
          { id: 'hero', count: 18, dark: false },
          { id: 'intro', count: 14, dark: false },
          { id: 'about', count: 14, dark: false },
          { id: 'services', count: 14, dark: false },
          { id: 'projects', count: 22, dark: true },
          { id: 'experience', count: 12, dark: false },
          { id: 'contact', count: 10, dark: false },
          { id: 'projectDetailView', count: 16, dark: false }
        ];

        sectionConfigs.forEach(cfg => {
          const sec = document.getElementById(cfg.id);
          if (!sec) return;
          if (getComputedStyle(sec).position === 'static') sec.style.position = 'relative';

          Array.from(sec.children).forEach(child => {
            if (!child.classList.contains('pastel-orb') && !child.classList.contains('pc-deco-layer')) {
              if (!child.classList.contains('relative') && !child.classList.contains('absolute') && !child.classList.contains('fixed')) {
                child.classList.add('relative');
              }
              if (!child.style.zIndex) child.style.zIndex = '10';
            }
          });

          const layer = document.createElement('div');
          layer.className = 'pc-deco-layer absolute inset-0 pointer-events-none select-none overflow-hidden';
          layer.style.zIndex = '1';
          layer.setAttribute('aria-hidden', 'true');

          const palette = cfg.dark ? darkPalette : lightPalette;
          const items = [];
          for (let i = 0; i < cfg.count; i++) {
            const topPct = Math.round(((i + 0.25 + rand() * 0.55) / cfg.count) * 88 + 5);
            const zoneRoll = rand();
            let leftPct;
            if (zoneRoll < 0.34) {
              leftPct = Math.round(3 + rand() * 14);
            } else if (zoneRoll < 0.68) {
              leftPct = Math.round(83 + rand() * 14);
            } else {
              leftPct = Math.round(20 + rand() * 60);
            }
            const shapeFn = shapes[Math.floor(rand() * shapes.length)];
            const color = palette[Math.floor(rand() * palette.length)];
            const size = Math.round(11 + rand() * 7);
            const delay = (rand() * 3.5).toFixed(2);
            const dur = (3.8 + rand() * 2.8).toFixed(2);
            const opacity = cfg.dark ? (0.28 + rand() * 0.26).toFixed(2) : (0.38 + rand() * 0.30).toFixed(2);
            const animClass = rand() > 0.4 ? 'twinkle-soft' : 'float-slow';
            const rot = Math.round(-18 + rand() * 36);
            // Keep mobile uncluttered by showing half of the items on small screens and all on desktop
            const mobileVisClass = i % 2 === 1 ? 'hidden md:inline-block' : 'inline-block';

            items.push(
              `<span class="${animClass} ${mobileVisClass}" style="position:absolute;top:${topPct}%;left:${leftPct}%;opacity:${opacity};animation-delay:${delay}s;animation-duration:${dur}s;--rot:${rot}deg;">${shapeFn(color, size)}</span>`
            );
          }
          layer.innerHTML = items.join('');
          sec.insertBefore(layer, sec.firstChild);
        });
      })();
    });
