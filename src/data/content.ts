// Semua isi halaman ada di file ini. Ganti teks, proyek, testimoni, dan kontak di sini saja.

export type Lang = 'id' | 'en';
export type Locale = Lang | 'ar';
export type Bilingual = { id: string; en: string };

export const SITE = 'https://ranupane.kukerjain.dev';

export const person = {
  name: 'Ranupane Rimba Argana',
  short: 'Ranupane',
  brand: 'KukerjainAja',
  brandUrl: 'https://kukerjain.dev',
  city: 'Wonogiri',
};

export type PageKey = 'learn' | 'resume' | 'contact';

export const routes = {
  home: { id: '/', en: '/en/' } as Record<Lang, string>,
  project: (lang: Lang, slug: string) => (lang === 'id' ? `/proyek/${slug}/` : `/en/projects/${slug}/`),
  page: (lang: Lang, key: PageKey) =>
    lang === 'id'
      ? `/${{ learn: 'belajar', resume: 'resume', contact: 'kontak' }[key]}/`
      : `/en/${{ learn: 'learn', resume: 'resume', contact: 'contact' }[key]}/`,
  talk: (lang: Lang, slug: string) => (lang === 'id' ? `/bicara/${slug}/` : `/en/speaking/${slug}/`),
  /** Pasangan path ID/EN untuk satu halaman, dipakai tombol bahasa dan hreflang. */
  pair: (fn: (lang: Lang) => string): Record<Lang, string> => ({ id: fn('id'), en: fn('en') }),
};

export const arabicRoutes = {
  home: '/ar/',
  page: (key: PageKey) => `/ar/${{ learn: 'learn', resume: 'resume', contact: 'contact' }[key]}/`,
  project: (slug: string) => `/ar/projects/${slug}/`,
  talk: (slug: string) => `/ar/speaking/${slug}/`,
};

export const contact = {
  whatsapp: '6282258442647', // 0822-5844-2647 dalam format internasional
  whatsappLabel: '0822-5844-2647',
  email: 'ranupaners@gmail.com',
  socials: [
    { label: 'GitHub', handle: 'ranupaners-arch', url: 'https://github.com/ranupaners-arch', icon: ['siGithub'], glyph: 'GH' },
    { label: 'LinkedIn', handle: 'ranupane-rimba-argana', url: 'https://www.linkedin.com/in/ranupane-rimba-argana-680ab240a', icon: ['siLinkedin'], glyph: 'in' },
    { label: 'Instagram', handle: '@_mberimbe', url: 'https://instagram.com/_mberimbe', icon: ['siInstagram'], glyph: 'IG' },
    { label: 'X', handle: '@rnpainvest_', url: 'https://x.com/rnpainvest_', icon: ['siX'], glyph: 'X' },
  ],
};

/* ---------- Proyek ---------- */

export type Section = { id: string; title: Bilingual; body: Bilingual[] };

export type Project = {
  slug: string;
  name: string;
  url: string;
  /** Latar tile dan header detail. Tiap proyek beda supaya grid terasa hidup. */
  gradient: string;
  /** Screenshot hero proyek, mis. '/projects/bentala-honey.png' (rasio 16:10). Kosong = pakai kerangka halaman. */
  image?: string;
  tagline: Bilingual;
  role: Bilingual;
  year?: string;
  sections: Section[];
  /** false = sembunyikan blok pengisi lorem (Tantangan, Pendekatan, Hasil, kutipan, callout) di halaman detail. Bawaan: tampil. */
  detailPlaceholders?: boolean;
  /** Keterangan di bawah gambar hero detail. Kosong = pakai teks bawaan (figureCaption). */
  imageCaption?: Bilingual;
};

const soon: Bilingual = {
  id: 'Deskripsi lengkap proyek ini sedang disiapkan.',
  en: 'The full write-up for this project is being prepared.',
};

// TODO: ganti nama, link, tagline, role, year, dan section dengan data proyek asli.
// Tambahkan screenshot ke public/projects/ lalu isi field `image`.
export const projects: Project[] = [
  {
    slug: 'midad',
    name: 'Midad',
    url: 'https://midad.web.id',
    // Warna brand Midad dari design-system/tokens.css di repo midad-app: --brand dan --brand-strong.
    gradient: 'linear-gradient(135deg, #0f766e 0%, #0b5a54 100%)',
    image: '/projects/midad.png',
    tagline: { id: 'Aplikasi web belajar bahasa Arab untuk pemula, gratis di browser.', en: 'A web app for learning Arabic from scratch, free in your browser.' },
    role: { id: 'Founder & Developer', en: 'Founder & Developer' },
    year: '2026',
    detailPlaceholders: false,
    imageCaption: { id: 'Tampilan landing page Midad di midad.web.id.', en: 'The Midad landing page at midad.web.id.' },
    sections: [
      {
        id: 'overview',
        title: { id: 'Ringkasan', en: 'Overview' },
        body: [
          {
            id: 'Midad adalah aplikasi web untuk belajar bahasa Arab dari pemula: belajar kosakata, mendengar percakapan, dan melatih ucapan bersama Hudhud, langsung di browser. Gratis, tanpa iklan, dan tanpa perlu membuat akun.',
            en: 'Midad is a web app for learning Arabic from scratch: learn words, hear conversations, and practise speaking with Hudhud, right in your browser. It is free, with no ads and no account needed.',
          },
          {
            id: 'Midad cocok untuk pemula yang sudah bisa membaca huruf hijaiyah dan ingin mulai berbicara bahasa Arab.',
            en: 'Midad is for beginners who can read the Arabic letters and want to start speaking Arabic.',
          },
        ],
      },
      {
        id: 'features',
        title: { id: 'Fitur', en: 'Features' },
        body: [
          {
            id: 'Bisa dipasang sebagai aplikasi dan tetap jalan tanpa internet. Progres tersimpan di browser perangkat, dan cadangannya bisa disimpan dari halaman Akun sebelum ganti perangkat.',
            en: 'It can be installed as an app and works without internet. Progress stays in the device’s browser, and a backup can be saved from the Account page before switching devices.',
          },
          {
            id: 'Materi dan tombol berbahasa Arab, dengan terjemahan yang bisa dinyalakan saat dibutuhkan. Jawaban yang salah masuk ke daftar ulang.',
            en: 'Lessons and buttons are in Arabic, with translations you can turn on when needed. Wrong answers go into a review list.',
          },
          {
            id: 'Perjalanan belajarnya, Rihlah, berisi 64 level dalam empat marhalah dari A1 sampai B2, dibingkai sebagai satu pelayaran dari Nusantara ke Maghrib.',
            en: 'The learning journey, Rihlah, has 64 levels in four stages from A1 to B2, framed as one voyage from Nusantara to the Maghreb.',
          },
        ],
      },
      {
        id: 'stack',
        title: { id: 'Stack', en: 'Stack' },
        body: [
          {
            id: 'Aplikasi web (PWA) dibangun dengan React, TypeScript, dan Vite, memakai vite-plugin-pwa. Landing page memakai Astro. Aplikasi Android-nya sedang dikembangkan dengan Flutter.',
            en: 'The web app (PWA) is built with React, TypeScript, and Vite, using vite-plugin-pwa. The landing page uses Astro. The Android app is being developed with Flutter.',
          },
        ],
      },
      {
        id: 'status',
        title: { id: 'Status', en: 'Status' },
        body: [
          {
            id: 'Saat ini wahdah 1 sampai 3 (A1: salam, perkenalan, dan angka) sudah bisa dicoba di demo. Materi demo masih ditinjau pengajar bahasa Arab.',
            en: 'For now, units 1 to 3 (A1: greetings, introductions, and numbers) are ready to try in the demo. The demo content is still being reviewed by Arabic teachers.',
          },
        ],
      },
    ],
  },
  {
    slug: 'proyek-2',
    name: 'lorem ipsum.dev',
    url: 'https://kukerjain.dev',
    gradient: 'linear-gradient(135deg, #ff9d6b 0%, #ff3d77 100%)',
    tagline: { id: 'Ringkasan proyek menyusul.', en: 'Project summary coming soon.' },
    role: { id: 'Developer', en: 'Developer' },
    sections: [{ id: 'overview', title: { id: 'Ringkasan', en: 'Overview' }, body: [soon] }],
  },
  {
    slug: 'bentala-honey',
    name: 'Bentala Honey',
    url: 'https://kukerjain.dev',
    gradient: 'linear-gradient(135deg, #ffe066 0%, #ffa41b 100%)',
    tagline: { id: 'Proyek untuk UMKM Bentala Honey.', en: 'A project for the small business Bentala Honey.' },
    role: { id: 'Developer', en: 'Developer' },
    sections: [{ id: 'overview', title: { id: 'Ringkasan', en: 'Overview' }, body: [soon] }],
  },
];

/* ---------- Testimoni ---------- */

export type Testimonial = {
  name: string;
  role: Bilingual;
  quote: Bilingual;
  /** slug proyek terkait; testimoni ini ikut tampil di halaman detail proyek tersebut */
  project?: string;
  /** true = teks pengisi, bukan testimoni asli */
  placeholder?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Ilham Imam Muttaqin',
    role: { id: 'Pemilik UMKM Bentala Honey', en: 'Owner, Bentala Honey' },
    project: 'bentala-honey',
    quote: {
      id: 'Awalnya saya ragu karena belum pernah menggunakan jasa seperti ini. Tapi tim kukerjain menjelaskan prosesnya dengan jelas sejak awal dan selalu fast response. Hasil akhirnya sesuai kebutuhan bisnis saya, bahkan ada beberapa masukan yang saya tidak pikirkan sebelumnya. Puas banget!',
      en: "At first I was hesitant because I had never used a service like this. But the Kukerjain team explained the process clearly from the start and always responded fast. The final result matched my business needs, and they even offered a few suggestions I hadn't thought of. Really satisfied!",
    },
  },
  // PLACEHOLDER: dua testimoni di bawah ini hanya pengisi tata letak slider "1 / N". Ganti atau hapus.
  {
    name: 'Lorem Ipsum',
    role: { id: 'Dolor sit amet', en: 'Dolor sit amet' },
    placeholder: true,
    quote: {
      id: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam quis nostrud exercitation.',
      en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam quis nostrud exercitation.',
    },
  },
  {
    name: 'Consectetur Elit',
    role: { id: 'Sed do eiusmod', en: 'Sed do eiusmod' },
    placeholder: true,
    quote: {
      id: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
      en: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
    },
  },
];

/* ---------- Tech stack ---------- */
// `icon` = nama ekspor di paket simple-icons (urutan = cadangan). Tanpa ikon, chip tampil dengan huruf awal.

export type TechItem = { name: string; icon?: string[] };

export const techGroups: { label: Bilingual; items: TechItem[] }[] = [
  {
    label: { id: 'Backend', en: 'Backend' },
    items: [
      { name: 'PHP', icon: ['siPhp'] },
      { name: 'WordPress', icon: ['siWordpress'] },
      { name: 'Laravel', icon: ['siLaravel'] },
      { name: 'Filament', icon: ['siFilament'] },
      { name: 'Node.js', icon: ['siNodedotjs'] },
    ],
  },
  {
    label: { id: 'Frontend dan mobile', en: 'Frontend and mobile' },
    items: [
      { name: 'HTML', icon: ['siHtml5'] },
      { name: 'CSS', icon: ['siCss', 'siCss3'] },
      { name: 'JavaScript', icon: ['siJavascript'] },
      { name: 'TypeScript', icon: ['siTypescript'] },
      { name: 'Astro', icon: ['siAstro'] },
      { name: 'React', icon: ['siReact'] },
      { name: 'Next.js', icon: ['siNextdotjs'] },
      { name: 'Tailwind', icon: ['siTailwindcss'] },
      { name: 'Bootstrap', icon: ['siBootstrap'] },
      { name: 'Flutter', icon: ['siFlutter'] },
      { name: 'Dart', icon: ['siDart'] },
    ],
  },
  {
    label: { id: 'Database', en: 'Database' },
    items: [
      { name: 'MySQL', icon: ['siMysql'] },
      { name: 'MariaDB', icon: ['siMariadb'] },
      { name: 'Prisma', icon: ['siPrisma'] },
      { name: 'PostgreSQL', icon: ['siPostgresql'] },
      { name: 'Redis', icon: ['siRedis'] },
    ],
  },
  {
    label: { id: 'Tools', en: 'Tools' },
    items: [
      { name: 'Git & GitHub', icon: ['siGithub'] },
      { name: 'Linux VPS', icon: ['siLinux'] },
      { name: 'Cloudflare', icon: ['siCloudflare'] },
      { name: 'Docker', icon: ['siDocker'] },
      { name: 'Figma', icon: ['siFigma'] },
      { name: 'Pen.dev', icon: ['siPendev'] },
      { name: 'Cursor', icon: ['siCursor'] },
      { name: 'Codex', icon: ['siOpenai'] },
      { name: 'Grok', icon: ['siGrokbot'] },
      { name: 'Claude Code', icon: ['siClaude'] },
      { name: 'Android Studio', icon: ['siAndroidstudio'] },
    ],
  },
];

/** Delapan chip yang tampil di beranda; sisanya di balik tombol "lihat semua". Nama harus sama dengan `techGroups`. */
export const featuredStack = ['Next.js', 'Astro', 'Flutter', 'PHP', 'TypeScript', 'PostgreSQL', 'Git & GitHub', 'Figma'];

/* ---------- Teks antarmuka ---------- */

export const copy = {
  id: {
    htmlLang: 'id',
    title: 'Ranupane Rimba Argana | Founder KukerjainAja',
    description:
      'Ranupane Rimba Argana di Wonogiri, founder KukerjainAja, pengembang web dan aplikasi, serta mahasiswa Pendidikan Bahasa Arab.',
    skip: 'Lewati ke konten',
    nav: {
      home: 'Beranda',
      learn: 'Belajar',
      resume: 'Resume',
      contact: 'Kontak',
      aria: 'Navigasi utama',
      switchLabel: 'EN',
      switchAria: 'Read in English',
      homeAria: 'Ke beranda',
      menuOpen: 'Buka menu',
      settings: 'Tema, kaca, dan bahasa',
    },
    menu: {
      theme: 'Tema',
      light: 'Terang',
      dark: 'Gelap',
      auto: 'Otomatis',
      glass: 'Kaca',
      clear: 'Bening',
      frosted: 'Buram',
      language: 'Bahasa',
    },
    hero: {
      role: 'Founder KukerjainAja',
      title: 'Saya bantu UMKM dan organisasi punya website dan aplikasi yang siap dipakai.',
      bio: 'Founder KukerjainAja di Wonogiri. Mahasiswa Pendidikan Bahasa Arab.',
      consultA: 'Hubungi via WhatsApp',
      consultText: 'Halo Ranupane, saya ingin bertanya tentang: ',
      badge: 'Berbasis di Wonogiri, Jawa Tengah',
      ownerQ: 'Pemilik usaha?',
      ownerA: 'Mulai proyek',
      recruiterQ: 'Rekruter?',
      recruiterA: 'Resume',
      learnQ: 'Belajar?',
      learnA: 'Belajar',
      photoAlt: 'Foto Ranupane Rimba Argana',
    },
    projects: {
      title: 'Proyek pilihan',
      lead: 'Pilih proyek untuk melihat detailnya.',
      view: 'Lihat detail',
      prev: 'Proyek sebelumnya',
      next: 'Proyek berikutnya',
    },
    detail: {
      back: 'Proyek pilihan',
      toc: 'Daftar isi',
      contents: 'Isi halaman',
      tryIt: 'Buka',
      zoom: 'Perbesar',
      close: 'Tutup',
      copy: 'Salin',
      copied: 'Tersalin',
      lightboxPrev: 'Gambar sebelumnya',
      lightboxNext: 'Gambar berikutnya',
      available: 'Terbuka untuk proyek baru',
      write: 'Tulis pesan',
      contactCard: 'Kontak',
      challenge: 'Tantangan',
      approach: 'Pendekatan',
      result: 'Hasil',
      figureCaption: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      visit: 'Buka situs',
      clientWords: 'Kata klien',
      moreWork: 'Proyek lainnya',
      ctaTitle: 'Punya usaha yang butuh website seperti ini?',
      ctaText: 'Ceritakan kebutuhanmu lewat WhatsApp.',
      ctaButton: 'Mulai proyek',
    },
    about: {
      title: 'Tentang',
      body: [
        'Saya kuliah di Institut Muslim Cendekia, Sukabumi, dengan IPK 4.0 dan pernah meraih dua medali emas olimpiade bahasa Arab tingkat nasional.',
        'Di luar kuliah dan KukerjainAja, saya aktif berorganisasi, saat ini sebagai Sekretaris II DEMA kampus.',
      ],
      doTitle: 'Yang saya kerjakan',
      does: [
        { title: 'Website dan aplikasi', text: 'Website, aplikasi web, dan aplikasi mobile untuk UMKM dan organisasi, dari desain sampai rilis.' },
        { title: 'Bahasa Arab dan menulis', text: 'Saya mengajar dan menyunting bahasa Arab dan sudah menulis untuk buku terbit.' },
      ],
    },
    stack: { title: 'Tech stack', all: 'Lihat semua', less: 'Sembunyikan' },
    testimonial: {
      title: 'Kata klien',
      prev: 'Testimoni sebelumnya',
      next: 'Testimoni berikutnya',
    },
    contact: {
      title: 'Punya usaha yang butuh website?',
      lead: 'Ceritakan kebutuhanmu. WhatsApp paling cepat, atau isi form di samping.',
      leadStacked: 'Ceritakan kebutuhanmu. WhatsApp paling cepat, atau isi form di halaman Kontak.',
      whatsapp: 'Chat lewat WhatsApp',
      formLink: 'Isi form',
      waText: 'Halo Ranupane, saya melihat portofolio Anda. Saya butuh bantuan untuk: ',
      form: {
        name: 'Nama',
        email: 'Email',
        message: 'Pesan',
        messagePlaceholder: 'Ceritakan singkat usaha dan kebutuhanmu',
        send: 'Kirim pesan',
        sending: 'Mengirim...',
        sent: 'Pesan terkirim. Saya balas secepatnya.',
        error: 'Pesan belum terkirim. Coba lagi atau hubungi lewat WhatsApp.',
        errName: 'Nama wajib diisi.',
        errEmail: 'Email wajib diisi.',
        errEmailInvalid: 'Format email belum benar.',
        errMessage: 'Pesan wajib diisi.',
        fallback: 'Aplikasi email kamu akan terbuka dengan pesan yang sudah terisi. Tinggal kirim.',
        subject: 'Pesan dari portofolio',
      },
    },
    footer: { socials: 'Sosial media', made: 'Dibuat di Wonogiri.' },
    contactCta: { q: 'Tertarik dengan saya?', a: 'Hubungi', placeholder: 'Tulis pesan…', send: 'Kirim' },
    shipping: { title: 'Shipping in public', summary: '{x} kontribusi dalam {n} bulan terakhir', one: 'kontribusi', many: 'kontribusi', on: 'pada', none: 'Tidak ada kontribusi', unavailable: 'Data kontribusi sedang tidak tersedia.' },
    resume: {
      title: 'Resume',
      lead: 'Ringkasan pengalaman, pendidikan, penghargaan, dan keahlian saya.',
      experience: 'Pengalaman',
      education: 'Pendidikan',
      awards: 'Penghargaan',
      certifications: 'Sertifikasi',
      languages: 'Bahasa',
      skills: 'Keahlian',
      current: 'Saat ini',
      showMore: (n: number) => `Tampilkan ${n} lagi`,
      showLess: 'Sembunyikan',
    },
    learn: {
      title: 'Belajar',
      lead: 'Materi belajar untuk pemula. Halaman ini masih berisi teks pengisi.',
      kicker: 'Kursus gratis',
      start: 'Mulai kursus',
      open: 'Buka materi',
      inside: 'Isi kursus',
      module: 'Modul',
      lessons: (n: number) => `${n} pelajaran`,
      soon: 'Segera hadir',
      forYou: 'Cocok untukmu jika',
      asks: 'Yang dibutuhkan',
      license: 'Lisensi CC BY-NC-SA 4.0.',
      preview: 'Pratinjau',
      loadPreview: 'Muat pratinjau',
      previewText: 'Pratinjau memuat halaman materi di sini tanpa meninggalkan situs.',
      newTab: 'Buka di tab baru',
      workshop: 'Workshop',
      workshopOpen: 'Lihat detail',
    },
    contactPage: {
      title: 'Mulai proyek',
      lead: 'Ceritakan usahamu dan apa yang perlu dibantu aplikasinya. Saya balas secepatnya.',
      need: 'Apa yang kamu butuhkan?',
      needs: ['Aplikasi web', 'Sistem admin atau POS', 'Aplikasi mobile', 'Belum tahu'],
      namePlaceholder: 'Budi Santoso',
      emailPlaceholder: 'budi@toko.id',
      messagePlaceholder: 'Usahamu bergerak di bidang apa, dan apa yang perlu dibantu aplikasi?',
      sendAnother: 'Kirim lagi',
      sentTitle: 'Terima kasih',
      whatsappTitle: 'WhatsApp',
      whatsappText: 'Paling cepat. Membuka chat dengan pesan yang sudah terisi.',
      emailTitle: 'Email',
    },
    speaking: {
      back: 'Workshop',
      toc: ['Ringkasan', 'Kenapa sesi ini', 'Yang dibahas'],
      date: 'Tanggal',
      venue: 'Tempat',
      host: 'Penyelenggara',
      format: 'Format',
      audience: 'Peserta',
    },
  },
  en: {
    htmlLang: 'en',
    title: 'Ranupane Rimba Argana | Founder of KukerjainAja',
    description:
      'Ranupane Rimba Argana in Wonogiri, Indonesia, founder of KukerjainAja, web and app developer, and Arabic Language Education student.',
    skip: 'Skip to content',
    nav: {
      home: 'Home',
      learn: 'Learn',
      resume: 'Resume',
      contact: 'Contact',
      aria: 'Main navigation',
      switchLabel: 'ID',
      switchAria: 'Baca dalam Bahasa Indonesia',
      homeAria: 'Go to home',
      menuOpen: 'Open menu',
      settings: 'Theme, glass and language',
    },
    menu: {
      theme: 'Theme',
      light: 'Light',
      dark: 'Dark',
      auto: 'Auto',
      glass: 'Glass',
      clear: 'Clear',
      frosted: 'Frosted',
      language: 'Language',
    },
    hero: {
      role: 'Founder of KukerjainAja',
      title: 'I help small businesses and organizations get websites and apps that are ready to use.',
      bio: 'Founder of KukerjainAja in Wonogiri. Arabic Language Education student.',
      consultA: 'Chat on WhatsApp',
      consultText: 'Hi Ranupane, I would like to ask about: ',
      badge: 'Based in Wonogiri, Central Java',
      ownerQ: 'Business owner?',
      ownerA: 'Start a project',
      recruiterQ: 'Recruiter?',
      recruiterA: 'Resume',
      learnQ: 'Learning?',
      learnA: 'Learn',
      photoAlt: 'Portrait of Ranupane Rimba Argana',
    },
    projects: {
      title: 'Selected work',
      lead: 'Pick a project to see the details.',
      view: 'View details',
      prev: 'Previous project',
      next: 'Next project',
    },
    detail: {
      back: 'Selected work',
      toc: 'Contents',
      contents: 'Contents',
      tryIt: 'Open',
      zoom: 'Zoom',
      close: 'Close',
      copy: 'Copy',
      copied: 'Copied',
      lightboxPrev: 'Previous image',
      lightboxNext: 'Next image',
      available: 'Available for new work',
      write: 'Write a message',
      contactCard: 'Contact',
      challenge: 'The challenge',
      approach: 'Approach',
      result: 'Result',
      figureCaption: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      visit: 'Visit site',
      clientWords: 'Client words',
      moreWork: 'More work',
      ctaTitle: 'Got a business that needs a website like this?',
      ctaText: 'Tell me what you need on WhatsApp.',
      ctaButton: 'Start a project',
    },
    about: {
      title: 'About',
      body: [
        'I study at Institut Muslim Cendekia in Sukabumi with a 4.0 GPA, and I have won two national gold medals in Arabic olympiads.',
        'Outside classes and KukerjainAja, I am active in student organizations, currently as Secretary II of the campus DEMA.',
      ],
      doTitle: 'What I do',
      does: [
        { title: 'Web and app development', text: 'Websites, web apps, and mobile apps for small businesses and organizations, from design to release.' },
        { title: 'Arabic and writing', text: 'I teach and proofread Arabic and have written for a published book.' },
      ],
    },
    stack: { title: 'Tech stack', all: 'See all', less: 'Show less' },
    testimonial: {
      title: 'Client words',
      prev: 'Previous testimonial',
      next: 'Next testimonial',
    },
    contact: {
      title: 'Got a business that needs a website?',
      lead: 'Tell me what you need. WhatsApp is fastest, or use the form beside this.',
      leadStacked: 'Tell me what you need. WhatsApp is fastest, or use the form on the Contact page.',
      whatsapp: 'Chat on WhatsApp',
      formLink: 'Use the form',
      waText: 'Hi Ranupane, I saw your portfolio. I need help with: ',
      form: {
        name: 'Name',
        email: 'Email',
        message: 'Message',
        messagePlaceholder: 'Briefly describe your business and what you need',
        send: 'Send message',
        sending: 'Sending...',
        sent: "Message sent. I'll reply as soon as I can.",
        error: 'The message was not sent. Try again or reach me on WhatsApp.',
        errName: 'Please enter your name.',
        errEmail: 'Please enter your email.',
        errEmailInvalid: 'Please enter a valid email address.',
        errMessage: 'Please enter a message.',
        fallback: 'Your email app will open with the message filled in. Just hit send.',
        subject: 'Message from the portfolio',
      },
    },
    footer: { socials: 'Social media', made: 'Made in Wonogiri.' },
    contactCta: { q: 'Interested in me?', a: 'Contact', placeholder: 'Write a message…', send: 'Send' },
    shipping: { title: 'Shipping in public', summary: '{x} contributions in the last {n} months', one: 'contribution', many: 'contributions', on: 'on', none: 'No contributions', unavailable: 'Contribution data is unavailable right now.' },
    resume: {
      title: 'Resume',
      lead: 'A summary of my experience, education, awards, and skills.',
      experience: 'Experience',
      education: 'Education',
      awards: 'Awards',
      certifications: 'Certifications',
      languages: 'Languages',
      skills: 'Skills',
      current: 'Current',
      showMore: (n: number) => `Show ${n} more`,
      showLess: 'Show less',
    },
    learn: {
      title: 'Learn',
      lead: 'Learning material for beginners. This page still holds placeholder text.',
      kicker: 'Free course',
      start: 'Start the course',
      open: 'Open the material',
      inside: "What's inside",
      module: 'Module',
      lessons: (n: number) => `${n} lessons`,
      soon: 'Coming soon',
      forYou: 'Made for you if',
      asks: 'What it asks of you',
      license: 'Licensed CC BY-NC-SA 4.0.',
      preview: 'Preview',
      loadPreview: 'Load preview',
      previewText: 'The preview loads the material page here without leaving the site.',
      newTab: 'Open in new tab',
      workshop: 'Workshop',
      workshopOpen: 'View details',
    },
    contactPage: {
      title: 'Start a project',
      lead: 'Tell me about your business and what the app should help with. I reply as soon as I can.',
      need: 'What do you need?',
      needs: ['Web app', 'Admin system or POS', 'Mobile app', 'Not sure yet'],
      namePlaceholder: 'Jane Doe',
      emailPlaceholder: 'jane@shop.com',
      messagePlaceholder: 'What does your business do, and what should the app help with?',
      sendAnother: 'Send another',
      sentTitle: 'Thank you',
      whatsappTitle: 'WhatsApp',
      whatsappText: 'Fastest. Opens a chat with a message already started.',
      emailTitle: 'Email',
    },
    speaking: {
      back: 'Workshop',
      toc: ['Overview', 'Why this session', 'What I covered'],
      date: 'Date',
      venue: 'Venue',
      host: 'Host',
      format: 'Format',
      audience: 'Audience',
    },
  },
} as const;

// Keep the English copy's structure while allowing translated string values.
type Localized<T> = T extends string ? string
  : T extends (...args: infer A) => infer R ? (...args: A) => Localized<R>
  : T extends object ? { [K in keyof T]: Localized<T[K]> } : T;

export const arabicCopy = {
  ...copy.en,
  htmlLang: 'ar',
  title: 'رانوباني ريمبا أرغانا | مؤسس كوكيرجاين أجا',
  description: 'رانوباني ريمبا أرغانا، مطوّر مواقع وتطبيقات ومؤسس كوكيرجاين أجا.',
  skip: 'انتقل إلى المحتوى',
  nav: { ...copy.en.nav, home: 'الرئيسية', learn: 'التعلّم', resume: 'السيرة الذاتية', contact: 'اتصل بي', aria: 'التنقّل الرئيسي', switchLabel: 'EN', switchAria: 'اقرأ باللغة الإنجليزية', homeAria: 'الذهاب إلى الصفحة الرئيسية', menuOpen: 'فتح القائمة', settings: 'المظهر واللغة' },
  menu: { theme: 'المظهر', light: 'فاتح', dark: 'داكن', auto: 'تلقائي', glass: 'الزجاج', clear: 'شفاف', frosted: 'ضبابي', language: 'اللغة' },
  hero: { ...copy.en.hero, role: 'مؤسس كوكيرجاين أجا', title: 'أساعد المشروعات الصغيرة والمؤسسات على امتلاك مواقع وتطبيقات جاهزة للاستخدام.', bio: 'مؤسس كوكيرجاين أجا في وونوجيري، وطالب في تعليم اللغة العربية.', consultA: 'تواصل عبر واتساب', consultText: 'مرحبًا رانوباني، أود الاستفسار عن: ', badge: 'مقيم في وونوجيري، جاوة الوسطى', ownerQ: 'صاحب مشروع؟', ownerA: 'ابدأ مشروعًا', recruiterQ: 'مسؤول توظيف؟', recruiterA: 'السيرة الذاتية', learnQ: 'تريد التعلّم؟', learnA: 'التعلّم', photoAlt: 'صورة رانوباني ريمبا أرغانا' },
  projects: { ...copy.en.projects, title: 'أعمال مختارة', lead: 'اختر مشروعًا للاطلاع على تفاصيله.', view: 'عرض التفاصيل', prev: 'المشروع السابق', next: 'المشروع التالي' },
  detail: { ...copy.en.detail, back: 'الأعمال المختارة', toc: 'المحتويات', contents: 'المحتويات', tryIt: 'افتح', zoom: 'تكبير', close: 'إغلاق', copy: 'نسخ', copied: 'تم النسخ', lightboxPrev: 'الصورة السابقة', lightboxNext: 'الصورة التالية', available: 'متاح لمشاريع جديدة', write: 'اكتب رسالة', contactCard: 'التواصل', challenge: 'التحدي', approach: 'النهج', result: 'النتيجة', figureCaption: 'تفاصيل من المشروع.', visit: 'زيارة الموقع', clientWords: 'آراء العملاء', moreWork: 'مشاريع أخرى', ctaTitle: 'هل لديك مشروع يحتاج إلى موقع؟', ctaText: 'أخبرني بما تحتاج إليه عبر واتساب.', ctaButton: 'ابدأ مشروعًا' },
  about: { ...copy.en.about, title: 'نبذة عني', body: ['أدرس في معهد مسلم جيندكيا في سوكابومي، وحققت معدلًا تراكميًا 4.0 وفزت بميداليتين ذهبيتين وطنيتين في أولمبياد اللغة العربية.', 'إلى جانب الدراسة والعمل في كوكيرجاين أجا، أشارك في الأنشطة الطلابية وأعمل حاليًا أمينًا ثانيًا لمجلس الطلبة.'], doTitle: 'ما أقدمه', does: [{ title: 'تطوير المواقع والتطبيقات', text: 'مواقع وتطبيقات ويب وهواتف للمشروعات الصغيرة والمؤسسات، من التصميم حتى الإطلاق.' }, { title: 'اللغة العربية والكتابة', text: 'أدرّس اللغة العربية وأراجع النصوص، وشاركت في تأليف كتاب منشور.' }] },
  stack: { title: 'التقنيات', all: 'عرض الكل', less: 'عرض أقل' },
  testimonial: { title: 'آراء العملاء', prev: 'الرأي السابق', next: 'الرأي التالي' },
  contact: { ...copy.en.contact, title: 'هل يحتاج مشروعك إلى موقع؟', lead: 'أخبرني بما تحتاج إليه. التواصل عبر واتساب هو الأسرع، أو أرسل رسالة من النموذج.', leadStacked: 'أخبرني بما تحتاج إليه. التواصل عبر واتساب هو الأسرع، أو املأ النموذج في صفحة التواصل.', whatsapp: 'تواصل عبر واتساب', formLink: 'استخدم النموذج', waText: 'مرحبًا رانوباني، شاهدت أعمالك وأحتاج إلى مساعدة في: ', form: { ...copy.en.contact.form, name: 'الاسم', email: 'البريد الإلكتروني', message: 'الرسالة', messagePlaceholder: 'اكتب نبذة عن مشروعك وما تحتاج إليه', send: 'إرسال الرسالة', sending: 'جارٍ الإرسال…', sent: 'تم إرسال رسالتك. سأرد عليك في أقرب وقت.', error: 'تعذّر إرسال الرسالة. حاول مجددًا أو تواصل معي عبر واتساب.', errName: 'يرجى إدخال الاسم.', errEmail: 'يرجى إدخال البريد الإلكتروني.', errEmailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.', errMessage: 'يرجى كتابة رسالتك.', fallback: 'سيفتح تطبيق البريد لديك والرسالة جاهزة للإرسال.', subject: 'رسالة من الموقع' } },
  footer: { socials: 'وسائل التواصل الاجتماعي', made: 'صُنع في وونوجيري.' },
  contactCta: { q: 'هل ترغب في العمل معي؟', a: 'تواصل معي', placeholder: 'اكتب رسالة…', send: 'إرسال' },
  shipping: { title: 'العمل بشفافية', summary: '{x} مساهمة خلال آخر {n} شهرًا', one: 'مساهمة', many: 'مساهمات', on: 'في', none: 'لا توجد مساهمات', unavailable: 'بيانات المساهمات غير متاحة حاليًا.' },
  resume: { ...copy.en.resume, title: 'السيرة الذاتية', lead: 'ملخص خبراتي وتعليمي وجوائزي ومهاراتي.', experience: 'الخبرة', education: 'التعليم', awards: 'الجوائز', certifications: 'الشهادات', languages: 'اللغات', skills: 'المهارات', current: 'حاليًا', showMore: (n: number) => `عرض ${n} أخرى`, showLess: 'عرض أقل' },
  learn: { ...copy.en.learn, title: 'التعلّم', lead: 'مواد تعليمية للمبتدئين. لا تزال بعض النصوص قيد الإعداد.', kicker: 'دورة مجانية', start: 'ابدأ الدورة', open: 'افتح المواد', inside: 'محتويات الدورة', module: 'الوحدة', lessons: (n: number) => `${n} دروس`, soon: 'قريبًا', forYou: 'هذه الدورة مناسبة لك إذا', asks: 'المتطلبات', license: 'مرخّص بموجب CC BY-NC-SA 4.0.', preview: 'معاينة', loadPreview: 'تحميل المعاينة', previewText: 'تعرض المعاينة المواد هنا دون مغادرة الموقع.', newTab: 'افتح في علامة تبويب جديدة', workshop: 'ورشة عمل', workshopOpen: 'عرض التفاصيل' },
  contactPage: { ...copy.en.contactPage, title: 'ابدأ مشروعك', lead: 'أخبرني عن نشاطك التجاري وما الذي تحتاج إلى مساعدة التطبيق فيه. سأرد عليك في أقرب وقت.', need: 'ما الذي تحتاج إليه؟', needs: ['تطبيق ويب', 'نظام إدارة أو نقاط بيع', 'تطبيق جوّال', 'لست متأكدًا بعد'], namePlaceholder: 'الاسم الكامل', emailPlaceholder: 'name@example.com', messagePlaceholder: 'ما طبيعة نشاطك التجاري، وكيف يمكن للتطبيق مساعدتك؟', sendAnother: 'إرسال رسالة أخرى', sentTitle: 'شكرًا لك', whatsappTitle: 'واتساب', whatsappText: 'الأسرع. يفتح محادثة برسالة جاهزة.', emailTitle: 'البريد الإلكتروني' },
  speaking: { back: 'ورشة العمل', toc: ['نبذة', 'لماذا هذه الجلسة؟', 'الموضوعات'], date: 'التاريخ', venue: 'المكان', host: 'الجهة المنظمة', format: 'الصيغة', audience: 'الجمهور' },
} satisfies Localized<typeof copy.en>;

export const copyFor = (lang: Lang, locale?: 'ar') => locale === 'ar' ? arabicCopy : copy[lang];

const arabicDataText: Record<string, string> = {
  'A web app for learning Arabic from scratch, free in your browser.': 'تطبيق ويب لتعلم العربية للمبتدئين، مجانًا في المتصفح.',
  'Founder & Developer': 'المؤسس والمطوّر',
  'Midad is a web app for learning Arabic from scratch: learn words, hear conversations, and practise speaking with Hudhud, right in your browser. It is free, with no ads and no account needed.': 'مداد تطبيق ويب لتعلم العربية للمبتدئين: تتعلم المفردات، وتستمع إلى الحوارات، ثم تتدرب على النطق مع الهدهد، مباشرة في المتصفح. وهو مجاني، بلا إعلانات وبلا حساب.',
  'Midad is for beginners who can read the Arabic letters and want to start speaking Arabic.': 'مداد مناسب للمبتدئين الذين يعرفون قراءة الحروف العربية ويريدون أن يبدؤوا الكلام بالعربية.',
  'Features': 'المزايا',
  'It can be installed as an app and works without internet. Progress stays in the device’s browser, and a backup can be saved from the Account page before switching devices.': 'يمكن تثبيته كتطبيق ويعمل دون اتصال بالإنترنت. يُحفظ التقدم في متصفح جهازك، ويمكنك حفظ نسخة احتياطية من صفحة الحساب قبل تغيير الجهاز.',
  'Lessons and buttons are in Arabic, with translations you can turn on when needed. Wrong answers go into a review list.': 'تظهر الدروس والأزرار بالعربية، والترجمة متاحة عندما تحتاج إليها. وتدخل الإجابات الخاطئة قائمة المراجعة.',
  'The learning journey, Rihlah, has 64 levels in four stages from A1 to B2, framed as one voyage from Nusantara to the Maghreb.': 'تتكون رحلة التعلّم، «الرحلة»، من ٦٤ مستوى في أربع مراحل من A1 إلى B2، في رحلة بحرية واحدة من نُوسَانْتَارَا إلى المَغْرِب العَرَبي.',
  'Stack': 'التقنيات المستخدمة',
  'The web app (PWA) is built with React, TypeScript, and Vite, using vite-plugin-pwa. The landing page uses Astro. The Android app is being developed with Flutter.': 'بُني تطبيق الويب (PWA) باستخدام React وTypeScript وVite مع vite-plugin-pwa، وصفحة الهبوط باستخدام Astro. ويجري تطوير تطبيق أندرويد باستخدام Flutter.',
  'Status': 'الحالة',
  'For now, units 1 to 3 (A1: greetings, introductions, and numbers) are ready to try in the demo. The demo content is still being reviewed by Arabic teachers.': 'حاليًا يمكن تجربة الوحدات من ١ إلى ٣ (A1: التحية والتعارف والأرقام) في النسخة التجريبية. وما زال محتوى العرض يحتاج إلى مراجعة معلمي اللغة العربية.',
  'A web app for learning Arabic from scratch': 'تطبيق ويب لتعلم العربية للمبتدئين',
  'The Midad landing page at midad.web.id.': 'صفحة مداد التعريفية على midad.web.id.',
  'Free, no account. Progress stays on your device, and it works offline.': 'مجاني وبلا حساب. يُحفظ تقدمك على جهازك، ويعمل دون اتصال.',
  'Overview': 'نظرة عامة',
  'Project summary coming soon.': 'سيُضاف ملخص المشروع قريبًا.',
  'Developer': 'مطوّر',
  'The full write-up for this project is being prepared.': 'يجري إعداد العرض الكامل لهذا المشروع.',
  'Lorem ipsum dolor sit amet': 'عنوان تجريبي',
  'Lorem ipsum': 'نص تجريبي',
  'lorem ipsum': 'مشروع تجريبي',
  'lorem ipsum.dev': 'مشروع تجريبي',
  'Dolor sit amet': 'درس تجريبي',
  'Consectetur adipiscing': 'محتوى تجريبي',
  'Sed do eiusmod': 'الدرس الأول',
  'Tempor incididunt': 'الدرس الثاني',
  'Ut labore et dolore': 'الدرس الثالث',
  'Magna aliqua': 'الدرس الرابع',
  'Ut enim ad minim': 'الدرس الخامس',
  'Quis nostrud': 'الدرس السادس',
  'Excepteur sint': 'وحدة إضافية',
  'Occaecat cupidatat': 'وحدة إضافية',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.': 'هذا نص تجريبي مؤقت سيُستبدل بالمحتوى الفعلي.',
  'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.': 'هذا نص تجريبي إضافي قيد الإعداد.',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.': 'هذه مادة تجريبية مؤقتة للدورة، وسيُضاف المحتوى التعليمي الفعلي عند اكتماله.',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.': 'هذا نص تجريبي مؤقت، وسيُستبدل بالتفاصيل الفعلية عند اكتمال إعداد المحتوى.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.': 'المحتوى التعليمي الكامل قيد الإعداد.',
  'Lorem ipsum 00 menit': 'نص تجريبي لمدة 00 دقيقة',
  'Time': 'الوقت', 'Tools': 'الأدوات', 'Language': 'اللغة',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.': 'ستُضاف تفاصيل هذا القسم عند اكتمال إعداد المحتوى.',
  'Excepteur sint occaecat cupidatat non proident.': 'سيُضاف محتوى هذا الدرس قريبًا.',
  'Lorem ipsum dolor sit amet workshop': 'ورشة عمل تجريبية',
  'Jan 20XX · Wonogiri · 00 people': 'يناير 20XX · وونوجيري · 00 مشارك',
  'January 00, 20XX': '00 يناير 20XX',
  'Lorem Ipsum Hall': 'قاعة تجريبية',
  'Dolor Sit Community': 'مجتمع تجريبي',
  '00-hour workshop': 'ورشة عمل لمدة 00 ساعة',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.': 'نص تجريبي مؤقت إلى حين إضافة شهادة العميل الفعلية.',
  'Lorem Ipsum': 'اسم تجريبي',
  "At first I was hesitant because I had never used a service like this. But the Kukerjain team explained the process clearly from the start and always responded fast. The final result matched my business needs, and they even offered a few suggestions I hadn't thought of. Really satisfied!": 'كنت مترددًا في البداية لأنني لم أستخدم خدمة كهذه من قبل. لكن فريق كوكيرجاين شرح لي خطوات العمل بوضوح منذ البداية وكان سريع الاستجابة دائمًا. النتيجة النهائية لبّت احتياجات مشروعي، بل قدموا اقتراحات لم تخطر ببالي. أنا راضٍ جدًا عن التجربة!',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.': 'سيُضاف شرح هذه النتيجة بعد استكمال تفاصيل المشروع.',
};

export const translateArabic = (text: string) => arabicDataText[text] ?? text;

/* ---------- PLACEHOLDER: isi pengisi untuk tata letak, ganti dengan data asli ---------- */

const lorem = (text: string): Bilingual => ({ id: text, en: text });
const L1 = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
const L2 = 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
const L3 = 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.';

const same = (text: string): Bilingual => ({ id: text, en: text });

export type ResumeEntry = {
  title: Bilingual;
  place: Bilingual;
  role: Bilingual;
  period: Bilingual;
  current?: boolean;
  bullets: Bilingual[];
};

export type ChipGroup = { label: Bilingual; items: Bilingual[] };

const IMC = same('Institut Muslim Cendekia, Sukabumi');

export const resume: {
  experience: ResumeEntry[];
  education: ResumeEntry[];
  awards: ResumeEntry[];
  certifications: ResumeEntry[];
  languages: Bilingual[];
  skills: ChipGroup[];
} = {
  experience: [
    {
      title: same(person.brand),
      place: same(person.city),
      role: { id: 'Founder, pengembang web dan aplikasi', en: 'Founder, web and app developer' },
      period: { id: 'Sep 2026 – Sekarang', en: 'Sep 2026 – Present' },
      current: true,
      bullets: [
        {
          id: 'Menjalankan studio pembuatan website dan aplikasi secara mandiri, dari perencanaan, desain, pengembangan, sampai rilis.',
          en: 'Run a website and app studio on my own, from planning and design to development and release.',
        },
        {
          id: 'Merancang antarmuka di Figma/Pencil dan membangunnya dengan Next.js (web) serta Flutter (aplikasi), dengan Postgres sebagai database.',
          en: 'Design interfaces in Figma/Pencil and build them with Next.js (web) and Flutter (apps), with Postgres as the database.',
        },
        {
          id: 'Menyusun paket layanan Starter, Business, dan Custom untuk UMKM dan organisasi.',
          en: 'Put together Starter, Business, and Custom service packages for small businesses and organizations.',
        },
        {
          id: 'Membangun dan merawat website Kukerjain sendiri, termasuk SEO dasar dan blog.',
          en: "Built and maintain Kukerjain's own website, including basic SEO and a blog.",
        },
      ],
    },
    {
      title: { id: 'Dewan Eksekutif Mahasiswa (DEMA)', en: 'Student Executive Council (DEMA)' },
      place: IMC,
      role: { id: 'Sekretaris II', en: 'Secretary II' },
      period: { id: 'Jul 2026 – Sekarang', en: 'Jul 2026 – Present' },
      current: true,
      bullets: [
        { id: 'Mengelola administrasi organisasi dan pengarsipan dokumen secara sistematis.', en: 'Managed organizational administration and systematic document archiving.' },
        { id: 'Menyusun notulen rapat dan dokumen resmi untuk tindak lanjut.', en: 'Prepared meeting minutes and official documentation for follow-up actions.' },
        { id: 'Mengoordinasikan komunikasi internal dan jadwal rapat.', en: 'Coordinated internal communication and meeting schedules.' },
        { id: 'Membantu merencanakan, melaksanakan, dan mengevaluasi program organisasi.', en: 'Assisted in planning, implementing, and evaluating organizational programs.' },
        { id: 'Merapikan arsip administrasi agar operasional lebih efisien.', en: 'Organized administrative records to improve operational efficiency.' },
        { id: 'Memakai Microsoft Office dan Google Workspace untuk tugas administrasi harian.', en: 'Used Microsoft Office and Google Workspace for daily administrative tasks.' },
      ],
    },
    {
      title: {
        id: 'Himpunan Mahasiswa Pendidikan Bahasa Arab (HIMA PBA)',
        en: 'Arabic Language Education Student Association (HIMA PBA)',
      },
      place: IMC,
      role: { id: 'Wakil Ketua', en: 'Vice Chairman' },
      period: { id: 'Agu 2025 – Jul 2026', en: 'Aug 2025 – Jul 2026' },
      bullets: [
        { id: 'Mendampingi ketua merencanakan dan melaksanakan program organisasi.', en: 'Assisted the chairman in planning and implementing organizational programs.' },
        { id: 'Mengoordinasikan kegiatan dengan dosen, mahasiswa, dan pihak eksternal.', en: 'Coordinated activities with lecturers, students, and external stakeholders.' },
        { id: 'Mengawasi kinerja panitia dan memastikan proyek selesai.', en: 'Supervised committee performance and ensured project completion.' },
        { id: 'Ikut dalam perencanaan organisasi dan pengambilan keputusan strategis.', en: 'Participated in organizational planning and strategic decision-making.' },
        { id: 'Mengelola dokumen administrasi dan alat kolaborasi digital.', en: 'Managed administrative documents and digital collaboration tools.' },
      ],
    },
    {
      title: { id: 'Departemen Kesehatan', en: 'Health Department' },
      place: IMC,
      role: { id: 'Sekretaris', en: 'Secretary' },
      period: { id: 'Agu 2025 – Jun 2026', en: 'Aug 2025 – Jun 2026' },
      bullets: [
        {
          id: 'Mengelola administrasi dan dokumentasi kegiatan departemen kesehatan kampus.',
          en: "Managed the administration and documentation of the campus health department's activities.",
        },
      ],
    },
    {
      title: { id: "OSIS MA Tahfidzul Qur'an Qoryatul Qur'an", en: "Student Council (OSIS), MA Tahfidzul Qur'an Qoryatul Qur'an" },
      place: same('Sukoharjo, Jawa Tengah'),
      role: { id: 'Ketua Departemen Bahasa', en: 'Head of Language Department' },
      period: { id: 'Agu 2021 – Jun 2022', en: 'Aug 2021 – Jun 2022' },
      bullets: [
        { id: 'Memimpin Departemen Bahasa dan mengoordinasikan kegiatan kebahasaan.', en: 'Led the Language Department and coordinated language-related activities.' },
        { id: 'Menyelenggarakan lomba bahasa Arab dan program pengembangan bahasa.', en: 'Organized Arabic competitions and language development programs.' },
        { id: 'Mendorong minat belajar bahasa Arab di kalangan siswa.', en: 'Promoted Arabic language learning among students.' },
        { id: 'Berkoordinasi dengan pihak sekolah agar program berjalan lancar.', en: 'Coordinated with school administration to ensure successful program implementation.' },
      ],
    },
  ],
  education: [
    {
      title: same('Institut Muslim Cendekia'),
      place: same('Sukabumi, Jawa Barat'),
      role: { id: 'Sarjana Pendidikan Bahasa Arab', en: 'Bachelor of Arabic Language Education' },
      period: { id: 'Agu 2024 – Sekarang', en: 'Aug 2024 – Present' },
      current: true,
      bullets: [
        { id: 'IPK: 4.0 / 4.0', en: 'GPA: 4.0 / 4.0' },
        { id: 'Lingkungan imersi bahasa Arab 24 jam.', en: '24-hour Arabic immersion environment.' },
        {
          id: 'Mempelajari pedagogi dan linguistik bahasa Arab, teks Islam klasik, tafsir, hadis, fikih, dan akidah.',
          en: 'Studied Arabic pedagogy, linguistics, classical Islamic texts, tafsir, hadith, fiqh, and aqidah.',
        },
        {
          id: 'Mengembangkan kemampuan komunikasi, analisis, dan bahasa lintas budaya.',
          en: 'Developed strong communication, analytical, and cross-cultural language skills.',
        },
      ],
    },
    {
      title: same("MA Tahfidzul Qur'an Qoryatul Qur'an"),
      place: same('Sukoharjo, Jawa Tengah'),
      role: { id: 'Madrasah Aliyah', en: 'Madrasah Aliyah (Islamic senior high school)' },
      period: { id: '20XX — 20XX', en: '20XX — 20XX' },
      bullets: [{ id: 'Peringkat 1 di kelas 11.', en: 'Rank 1 in Grade 11.' }],
    },
  ],
  awards: [
    {
      title: same('Mahirnulis Media Group'),
      place: { id: 'Tingkat nasional', en: 'National level' },
      role: { id: 'Penulis Terpilih Nasional (Best Award)', en: 'National Selected Writer (Best Award)' },
      period: same('2025'),
      bullets: [],
    },
    {
      title: same('Bisikan Asa di Sudut Jiwa Vol. 5'),
      place: same(''),
      role: { id: 'Penulis buku terbit', en: 'Published author' },
      period: same('2025'),
      bullets: [],
    },
    {
      title: { id: 'Olimpiade Islam Nasional II (Bahasa Arab)', en: 'National Islamic Olympiad II (Arabic)' },
      place: { id: 'Tingkat nasional', en: 'National level' },
      role: { id: 'Medali Emas', en: 'Gold Medal' },
      period: same('2023'),
      bullets: [],
    },
    {
      title: { id: 'Siswa Terbaik', en: 'Best Student' },
      place: { id: 'Kategori Akademik', en: 'Academic Category' },
      role: { id: 'Peringkat 1, kelas 11', en: 'Rank 1, Grade 11' },
      period: same('2023'),
      bullets: [],
    },
    {
      title: { id: 'Olimpiade Madrasah Indonesia (Bahasa Arab)', en: 'Madrasah Indonesia Olympiad (Arabic)' },
      place: { id: 'Tingkat nasional', en: 'National level' },
      role: { id: 'Medali Emas', en: 'Gold Medal' },
      period: same('2022'),
      bullets: [],
    },
    {
      title: { id: 'Olimpiade Astronomi Nasional', en: 'National Astronomy Olympiad' },
      place: { id: 'Tingkat nasional', en: 'National level' },
      role: { id: 'Medali Perunggu', en: 'Bronze Medal' },
      period: same('2021'),
      bullets: [],
    },
  ],
  certifications: [
    {
      title: { id: 'Sertifikasi Dialek Mesir (Dauroh Al-Lahjah Al-Mishriyah)', en: 'Egyptian Dialect Certification (Dauroh Al-Lahjah Al-Mishriyah)' },
      place: same('Lorem ipsum'),
      role: { id: 'Dialek Arab Mesir', en: 'Egyptian Arabic dialect' },
      period: same('20XX'),
      bullets: [],
    },
    {
      title: same('Al Azhar Arabic & English'),
      place: same('Lorem ipsum'),
      role: { id: 'Program intensif bahasa Arab', en: 'Intensive Arabic program' },
      period: same('20XX'),
      bullets: [{ id: 'Nilai: Jayyid Jiddan', en: 'Grade: Jayyid Jiddan' }],
    },
  ],
  languages: [
    { id: 'Arab (Fusha / Modern Standard Arabic) – Mahir', en: 'Arabic (Modern Standard Arabic / Fusha) – Advanced' },
    { id: 'Arab (dialek Mesir) – Menengah', en: 'Arabic (Egyptian dialect) – Intermediate' },
    { id: 'Indonesia – Bahasa ibu', en: 'Indonesian – Native' },
    { id: 'Inggris – Dasar', en: 'English – Basic' },
  ],
  skills: [
    {
      label: { id: 'Bahasa dan tulisan', en: 'Language and writing' },
      items: [
        { id: 'Penyuntingan bahasa Arab', en: 'Arabic proofreading' },
        { id: 'Analisis teks Arab klasik', en: 'Classical Arabic text analysis' },
        { id: 'Kepekaan budaya dan linguistik', en: 'Cultural and linguistic awareness' },
        { id: 'Penulisan kreatif', en: 'Creative writing' },
        { id: 'Riset dan dokumentasi', en: 'Research and documentation' },
        { id: 'Mengajar', en: 'Teaching' },
        { id: 'Les privat', en: 'Tutoring' },
      ],
    },
    {
      label: { id: 'Organisasi dan kolaborasi', en: 'Organization and collaboration' },
      items: [
        { id: 'Kepemimpinan', en: 'Leadership' },
        { id: 'Komunikasi', en: 'Communication' },
        { id: 'Manajemen waktu', en: 'Time management' },
        { id: 'Koordinasi tim', en: 'Team coordination' },
        { id: 'Kerja sama tim', en: 'Teamwork' },
        { id: 'Kolaborasi jarak jauh', en: 'Remote collaboration' },
        { id: 'Microsoft Office', en: 'Microsoft Office' },
        { id: 'Google Workspace', en: 'Google Workspace' },
      ],
    },
    {
      label: { id: 'Web dan aplikasi', en: 'Web and apps' },
      items: [
        { id: 'Pengembangan web', en: 'Web development' },
        { id: 'Pengembangan full-stack', en: 'Full-stack development' },
        { id: 'Pengembangan aplikasi mobile', en: 'Mobile app development' },
        { id: 'Desain antarmuka (UI)', en: 'User interface design' },
        { id: 'SEO', en: 'SEO' },
        { id: 'Analisis data', en: 'Data analysis' },
        { id: 'Dukungan teknis', en: 'Technical support' },
        { id: 'Penyuntingan gambar dan video', en: 'Image and video editing' },
      ],
    },
  ],
};

/** Kartu Midad di halaman Belajar. Teks diambil dari landing midad.web.id (versi ID/EN/AR). */
export const learnMidad = {
  url: 'https://midad.web.id',
  kicker: { id: 'Aplikasi web belajar bahasa Arab untuk pemula', en: 'A web app for learning Arabic from scratch' },
  text: { id: 'Gratis, tanpa akun. Progres tersimpan di perangkatmu, dan bisa dipakai offline.', en: 'Free, no account. Progress stays on your device, and it works offline.' },
};

export const learnCourse = {
  title: lorem('Lorem ipsum dolor sit amet'),
  text: lorem(`${L1} ${L2}`),
  note: lorem(L3),
  /** Tautan kursus: sementara ke GitHub, ganti dengan alamat materi sebenarnya. */
  url: contact.socials[0].url,
  modules: [
    { title: lorem('Lorem ipsum'), lessons: [lorem('Dolor sit amet')] },
    {
      title: lorem('Consectetur adipiscing'),
      lessons: [lorem('Sed do eiusmod'), lorem('Tempor incididunt'), lorem('Ut labore et dolore'), lorem('Magna aliqua'), lorem('Ut enim ad minim'), lorem('Quis nostrud')],
    },
    { title: lorem('Excepteur sint'), lessons: [] },
    { title: lorem('Occaecat cupidatat'), lessons: [] },
  ],
  forYou: [lorem(L1), lorem(L2), lorem(L3)],
  asks: [
    { label: { id: 'Waktu', en: 'Time' }, text: lorem('Lorem ipsum 00 menit') },
    { label: { id: 'Alat', en: 'Tools' }, text: lorem('Dolor sit amet') },
    { label: { id: 'Bahasa', en: 'Language' }, text: lorem('Consectetur') },
  ],
};

export type Talk = {
  slug: string;
  title: Bilingual;
  tagline: Bilingual;
  meta: Bilingual;
  facts: { date: Bilingual; venue: Bilingual; host: Bilingual; format: Bilingual; audience: Bilingual };
  paragraphs: Bilingual[];
  covered: Bilingual[];
  gradient: string;
};

export const talks: Talk[] = [
  {
    slug: 'lorem-ipsum-workshop',
    title: lorem('Lorem ipsum dolor sit amet workshop'),
    tagline: lorem(L1),
    meta: { id: 'Jan 20XX · Wonogiri · 00 peserta', en: 'Jan 20XX · Wonogiri · 00 people' },
    facts: {
      date: { id: '00 Januari 20XX', en: 'January 00, 20XX' },
      venue: lorem('Lorem Ipsum Hall'),
      host: lorem('Dolor Sit Community'),
      format: { id: 'Workshop 00 jam', en: '00-hour workshop' },
      audience: lorem('Consectetur adipiscing'),
    },
    paragraphs: [lorem(`${L1} ${L2} ${L3}`), lorem('Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.')],
    covered: [lorem(L1), lorem(L2), lorem(L3), lorem('Excepteur sint occaecat cupidatat non proident.')],
    gradient: 'linear-gradient(135deg, #8fa7ff 0%, #2a3a8c 100%)',
  },
];

/** Blok pengisi untuk halaman detail proyek (di luar section milik proyek). */
export const detailPlaceholder = {
  challenge: [lorem(`${L1} ${L2} ${L3}`)],
  approach: [lorem('Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.')],
  code: {
    file: 'lorem.ts',
    lines: [
      '// lorem ipsum dolor sit amet',
      'export function lorem(ipsum: string) {',
      '  const dolor = ipsum.trim();',
      '  return `${dolor} sit amet`;',
      '}',
    ],
  },
  list: [lorem(L1), lorem(L2), lorem(L3)],
  quote: lorem('Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.'),
  quoteBy: lorem('Lorem Ipsum'),
  callout: lorem('Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'),
  result: [lorem(`${L2} ${L3}`)],
};
