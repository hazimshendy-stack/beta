import type { UiDictionary } from '../types';

export const urDictionary: UiDictionary = {
  brandName: 'الأرقم',
  brandSubtitle: 'قرآن و سنت کا مستند علمی منصوبہ',
  releaseBadge: 'ورژن 0.01',
  nav: {
    home: 'تلاش اور مطالعہ',
    verses: 'پانچ آیات',
    about: 'الأرقم کے بارے میں',
    skipToContent: 'اصل مواد پر جائیں',
    openMenu: 'مینو کھولیں',
    closeMenu: 'مینو بند کریں',
    localeSelectorLabel: 'زبان یا لہجہ منتخب کریں',
    arabicGroupLabel: 'فصیح عربی',
    dialectGroupLabel: 'عربی لہجے',
    internationalGroupLabel: 'دیگر زبانیں',
  },
  home: {
    heroTitle: 'ماخذ پر مبنی قرآنی تلاش',
    heroDescription:
      'الأرقم قرآنِ مجید اور مستند تفسیر کے مطالعے اور تلاش کا ایک پرسکون علمی ماحول ہے۔ ورژن 0.01 سورہ الفاتحہ کی پہلی پانچ آیات میں مقامی تلاش فراہم کرتا ہے۔',
    scopeNotice:
      'ورژن 0.01 کا دائرہ: صرف سورہ الفاتحہ کی پہلی 5 آیات میں مقامی تلاش۔ کوئی مصنوعی ذہانت یا فتویٰ شامل نہیں۔',
    searchPlaceholder: 'حوالہ یا آیت کا متن لکھیں، مثلاً: 1:1 یا الفاتحة ٢ یا سورہ الفاتحہ آیت 5',
    searchButton: 'تلاش کریں',
    clearButton: 'صاف کریں',
    examplesHeading: 'دستیاب پانچ آیات کی فوری مثالیں',
    exampleQueries: [
      { ayah: 1, label: 'الفاتحہ 1', query: 'سورہ الفاتحہ آیت 1' },
      { ayah: 2, label: 'الفاتحہ 2', query: '1:2' },
      { ayah: 3, label: 'الفاتحہ 3', query: 'الفاتحة ٣' },
      { ayah: 4, label: 'الفاتحہ 4', query: '1/4' },
      { ayah: 5, label: 'الفاتحہ 5', query: 'سورہ الفاتحہ آیت 5' },
    ],
    browseHeading: 'دستیاب پانچ آیات دیکھیں',
    browseDescription: 'تفسیر میسر کے ساتھ مکمل مطالعے کے لیے کوئی بھی آیت منتخب کریں۔',
  },
  verse: {
    surahLabel: 'سورہ الفاتحہ',
    ayahLabel: 'آیت',
    referencePrefix: '1:',
    openDetail: 'آیت کا صفحہ کھولیں',
    previousAyah: 'پچھلی آیت',
    nextAyah: 'اگلی آیت',
    backToWorkspace: 'تلاش پر واپس جائیں',
    tafsirHeading: 'تفسیر میسر',
    sourceLabelTitle: 'ماخذ',
    sourceName: 'التفسير الميسر',
    provenanceNote:
      'عربی متن اس آزمائشی نسخے کے لیے منصوبے کے مالک کی طرف سے فراہم کیا گیا ہے؛ عوامی علمی استعمال سے پہلے مستند اشاعت سے تصدیق کریں۔',
    dialectBadge: 'لہجے کی پیشکش',
    dialectNotice: 'یہ پیشکش اصل عربی ماخذ کے مفہوم کی مقامی لہجے میں صورت ہے۔',
  },
  status: {
    sourceOriginalLabel: 'اصل عربی ماخذ',
    sourceOriginalNote: 'فراہم کردہ اصل عربی متن بغیر کسی تبدیلی کے محفوظ ہے۔',
    ownerApprovedLabel: 'منصوبے کے مالک سے منظور شدہ (ورژن 0.01)',
    ownerApprovedNote:
      'یہ حیثیت صرف ورژن 0.01 کے لیے منصوبے کے مالک کی منظوری کو ظاہر کرتی ہے، آزاد علمی تصدیق نہیں ہے۔',
    pendingReviewLabel: 'جائزہ جاری ہے',
    pendingReviewNote: 'اس آیت اور زبان کا ترجمہ ابھی زیرِ جائزہ ہے۔',
  },
  emptyStates: {
    noMatchTitle: 'کوئی مطابق آیت نہیں ملی',
    noMatchBody:
      'ورژن 0.01 میں صرف سورہ الفاتحہ کی پہلی پانچ آیات شامل ہیں۔ حوالہ (1:1 تا 1:5) آزمائیں۔',
    ambiguousTitle: 'ایک سے زیادہ آیات مطابقت رکھتی ہیں',
    ambiguousBody: 'آپ کی تلاش ایک سے زیادہ آیات سے مطابقت رکھتی ہے۔ مطلوبہ آیت منتخب کریں:',
    outsideDatasetTitle: 'ورژن 0.01 کے دائرے سے باہر',
    outsideDatasetBody:
      'یہ سوال یا حوالہ سورہ الفاتحہ کی پہلی پانچ آیات سے باہر ہے۔ ورژن 0.01 عمومی سوالات یا فتاویٰ کے جوابات نہیں دیتا۔',
    malformedTitle: 'نامکمل حوالہ',
    malformedBody: 'براہِ کرم سورہ اور آیت کا واضح حوالہ درج کریں۔',
    supportedExamplesLabel: 'معاون فارمیٹس:',
    supportedExamples: ['1:1', 'سورہ الفاتحہ آیت 2', 'الفاتحة ٢', 'Al-Fatiha 5'],
  },
  about: {
    title: 'الأرقم کے بارے میں',
    subtitle: 'ماخذ پر مبنی اصول اور ورژن 0.01 کی حدود',
    visionTitle: 'طویل مدتی وژن',
    visionBody:
      'الأرقم کا مقصد قرآن، سنت، تفسیر اور مدلل فقہ کے لیے ایک مستند علمی نظام بنانا ہے جو صرف تصدیق شدہ ماخذ سے معلومات پیش کرے۔',
    releaseTitle: 'ورژن 0.01 کا دائرہ',
    releaseBody:
      'یہ ابتدائی ورژن یوزر انٹرفیس، 14 زبانوں اور لہجوں، قرآنی خطاطی اور سورہ الفاتحہ کی پہلی پانچ آیات کی مقامی تلاش کی بنیاد فراہم کرتا ہے۔',
    approvalTitle: 'منظوری اور ماخذ',
    approvalBody:
      '65 تراجم اور لہجے صرف ورژن 0.01 کے لیے منصوبے کے مالک کی طرف سے منظور کیے گئے ہیں؛ یہ آزاد علمی سند کا دعویٰ نہیں کرتے۔',
    boundariesTitle: 'اس ورژن کی حدود',
    boundariesItems: [
      'کوئی جنریٹیو اے آئی یا بیرونی اے آئی API استعمال نہیں ہوتی۔',
      'کوئی فتویٰ یا عمومی مذہبی سوالات کے جوابات نہیں دیے جاتے۔',
      'صارف کی تلاش براؤزر سے باہر نہیں بھیجی جاتی۔',
    ],
  },
  notFound: {
    title: 'صفحہ موجود نہیں',
    body: 'مطلوبہ صفحہ ورژن 0.01 میں دستیاب نہیں ہے۔',
    backHome: 'مرکزی صفحے پر جائیں',
  },
  footer: {
    localOnlyNotice: 'تمام تلاش آپ کے براؤزر میں مقامی طور پر انجام پاتی ہے۔',
  },
};

export const idDictionary: UiDictionary = {
  brandName: 'Al-Arqam',
  brandSubtitle: 'Pengetahuan Al-Qur’an & Sunnah Berbasis Sumber',
  releaseBadge: 'Rilis 0.01',
  nav: {
    home: 'Cari & Jelajahi',
    verses: 'Lima Ayat',
    about: 'Tentang Al-Arqam',
    skipToContent: 'Lompat ke konten utama',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    localeSelectorLabel: 'Pilih bahasa atau dialek',
    arabicGroupLabel: 'Bahasa Arab Standar',
    dialectGroupLabel: 'Dialek Arab',
    internationalGroupLabel: 'Bahasa Lainnya',
  },
  home: {
    heroTitle: 'Pencarian Al-Qur’an Berbasis Sumber',
    heroDescription:
      'Al-Arqam adalah ruang baca dan pencarian untuk Al-Qur’an dan Tafsir terverifikasi. Rilis 0.01 menyediakan pencarian lokal deterministik untuk lima ayat pertama Surah Al-Fatihah.',
    scopeNotice:
      'Cakupan Rilis 0.01: pencarian lokal deterministik hanya untuk 5 ayat pertama Surah Al-Fatihah. Tanpa AI generatif atau fatwa.',
    searchPlaceholder: 'Masukkan referensi atau frasa ayat, mis. 1:1, الفاتحة ٢, atau Surah Al-Fatihah ayat 5',
    searchButton: 'Cari',
    clearButton: 'Hapus',
    examplesHeading: 'Contoh cepat untuk lima ayat yang tersedia',
    exampleQueries: [
      { ayah: 1, label: 'Al-Fatihah 1', query: 'Surah Al-Fatihah ayat 1' },
      { ayah: 2, label: 'Al-Fatihah 2', query: '1:2' },
      { ayah: 3, label: 'Al-Fatihah 3', query: 'Al-Fatihah 3' },
      { ayah: 4, label: 'Al-Fatihah 4', query: '1/4' },
      { ayah: 5, label: 'Al-Fatihah 5', query: 'Surah Al-Fatihah ayat 5' },
    ],
    browseHeading: 'Jelajahi lima ayat yang tersedia',
    browseDescription: 'Pilih ayat mana saja untuk membuka tampilan baca penuh dengan Tafsir al-Muyassar.',
  },
  verse: {
    surahLabel: 'Surah Al-Fatihah',
    ayahLabel: 'Ayat',
    referencePrefix: '1:',
    openDetail: 'Buka halaman ayat',
    previousAyah: 'Ayat sebelumnya',
    nextAyah: 'Ayat berikutnya',
    backToWorkspace: 'Kembali ke pencarian',
    tafsirHeading: 'Tafsir al-Muyassar',
    sourceLabelTitle: 'Sumber',
    sourceName: 'Tafsir al-Muyassar (التفسير الميسر)',
    provenanceNote:
      'Teks Arab disediakan oleh pemilik proyek untuk prototipe ini; verifikasi dengan edisi otoritatif sebelum penggunaan ilmiah publik.',
    dialectBadge: 'Adaptasi dialek',
    dialectNotice: 'Tampilan ini adalah adaptasi dialek dari sumber Arab.',
  },
  status: {
    sourceOriginalLabel: 'Sumber Arab Asli',
    sourceOriginalNote: 'Teks Arab asli dipertahankan apa adanya tanpa perubahan.',
    ownerApprovedLabel: 'Disetujui oleh pemilik proyek (Rilis 0.01)',
    ownerApprovedNote:
      'Status ini mencatat persetujuan pemilik proyek untuk Rilis 0.01 saja dan bukan sertifikasi ulama independen.',
    pendingReviewLabel: 'Menunggu peninjauan',
    pendingReviewNote: 'Terjemahan untuk ayat dan bahasa ini sedang menunggu peninjauan.',
  },
  emptyStates: {
    noMatchTitle: 'Ayat tidak ditemukan',
    noMatchBody:
      'Rilis 0.01 hanya mencakup lima ayat pertama Surah Al-Fatihah. Coba referensi (1:1–1:5).',
    ambiguousTitle: 'Beberapa ayat cocok',
    ambiguousBody: 'Kueri Anda cocok dengan lebih dari satu ayat yang tersedia. Pilih ayat yang dimaksud:',
    outsideDatasetTitle: 'Di luar cakupan Rilis 0.01',
    outsideDatasetBody:
      'Pertanyaan atau referensi ini berada di luar lima ayat Al-Fatihah yang tersedia. Rilis 0.01 tidak menjawab pertanyaan umum atau mengeluarkan fatwa.',
    malformedTitle: 'Format referensi tidak lengkap',
    malformedBody: 'Silakan masukkan referensi surah dan ayat yang jelas.',
    supportedExamplesLabel: 'Format yang didukung:',
    supportedExamples: ['1:1', 'Surah Al-Fatihah ayat 2', 'الفاتحة ٢', 'Al-Fatiha 5'],
  },
  about: {
    title: 'Tentang Al-Arqam',
    subtitle: 'Pendekatan berbasis sumber dan batasan Rilis 0.01',
    visionTitle: 'Visi Jangka Panjang',
    visionBody:
      'Al-Arqam bertujuan menjadi sistem pengetahuan Islam untuk Al-Qur’an, Sunnah, Tafsir, dan fikih bersumber yang mengutamakan rujukan terverifikasi.',
    releaseTitle: 'Cakupan Rilis 0.01',
    releaseBody:
      'Rilis awal ini membangun antarmuka, pengalaman 14 bahasa dan dialek, tampilan Mushaf, serta pencarian lokal deterministik untuk lima ayat pertama Al-Fatihah.',
    approvalTitle: 'Persetujuan & Sumber',
    approvalBody:
      'Sebanyak 65 terjemahan dan dialek disetujui oleh pemilik proyek khusus untuk Rilis 0.01, tanpa mengklaim sertifikasi ilmiah independen.',
    boundariesTitle: 'Batasan Rilis 0.01',
    boundariesItems: [
      'Tanpa AI generatif, LLM, atau API eksternal.',
      'Tanpa penerbitan fatwa atau tanya jawab agama terbuka.',
      'Tanpa pelacakan pengguna atau pengiriman kueri keluar browser.',
    ],
  },
  notFound: {
    title: 'Halaman tidak ditemukan',
    body: 'Rute yang diminta tidak tersedia di Rilis 0.01.',
    backHome: 'Kembali ke beranda',
  },
  footer: {
    localOnlyNotice: 'Semua pencarian berjalan secara lokal di browser Anda.',
  },
};

export const msDictionary: UiDictionary = {
  brandName: 'Al-Arqam',
  brandSubtitle: 'Pengetahuan al-Quran & Sunnah Berasaskan Sumber',
  releaseBadge: 'Keluaran 0.01',
  nav: {
    home: 'Carian & Teroka',
    verses: 'Lima Ayat',
    about: 'Tentang Al-Arqam',
    skipToContent: 'Langkau ke kandungan utama',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    localeSelectorLabel: 'Pilih bahasa atau dialek',
    arabicGroupLabel: 'Bahasa Arab Standard',
    dialectGroupLabel: 'Dialek Arab',
    internationalGroupLabel: 'Bahasa Lain',
  },
  home: {
    heroTitle: 'Carian al-Quran Berasaskan Sumber',
    heroDescription:
      'Al-Arqam ialah ruang bacaan dan carian untuk al-Quran dan Tafsir yang sahih. Keluaran 0.01 menyediakan carian tempatan deterministik bagi lima ayat pertama Surah Al-Fatihah.',
    scopeNotice:
      'Skop Keluaran 0.01: carian tempatan deterministik hanya untuk 5 ayat pertama Surah Al-Fatihah. Tiada AI generatif atau fatwa.',
    searchPlaceholder: 'Masukkan rujukan atau frasa ayat, cth. 1:1, الفاتحة ٢, atau Surah Al-Fatihah ayat 5',
    searchButton: 'Cari',
    clearButton: 'Padam',
    examplesHeading: 'Contoh pantas untuk lima ayat yang tersedia',
    exampleQueries: [
      { ayah: 1, label: 'Al-Fatihah 1', query: 'Surah Al-Fatihah ayat 1' },
      { ayah: 2, label: 'Al-Fatihah 2', query: '1:2' },
      { ayah: 3, label: 'Al-Fatihah 3', query: 'Al-Fatihah 3' },
      { ayah: 4, label: 'Al-Fatihah 4', query: '1/4' },
      { ayah: 5, label: 'Al-Fatihah 5', query: 'Surah Al-Fatihah ayat 5' },
    ],
    browseHeading: 'Terokai lima ayat yang tersedia',
    browseDescription: 'Pilih mana-mana ayat untuk membuka paparan bacaan penuh bersama Tafsir al-Muyassar.',
  },
  verse: {
    surahLabel: 'Surah Al-Fatihah',
    ayahLabel: 'Ayat',
    referencePrefix: '1:',
    openDetail: 'Buka halaman ayat',
    previousAyah: 'Ayat sebelumnya',
    nextAyah: 'Ayat seterusnya',
    backToWorkspace: 'Kembali ke carian',
    tafsirHeading: 'Tafsir al-Muyassar',
    sourceLabelTitle: 'Sumber',
    sourceName: 'Tafsir al-Muyassar (التفسير الميسر)',
    provenanceNote:
      'Teks Arab dibekalkan oleh pemilik projek untuk prototaip ini; semak dengan edisi berwibawa sebelum kegunaan ilmiah awam.',
    dialectBadge: 'Adaptasi dialek',
    dialectNotice: 'Paparan ini ialah adaptasi dialek daripada sumber Arab.',
  },
  status: {
    sourceOriginalLabel: 'Sumber Arab Asal',
    sourceOriginalNote: 'Teks Arab asal dikekalkan sepenuhnya tanpa perubahan.',
    ownerApprovedLabel: 'Diluluskan oleh pemilik projek (Keluaran 0.01)',
    ownerApprovedNote:
      'Status ini merekodkan kelulusan pemilik projek bagi Keluaran 0.01 sahaja dan bukan pengesahan sarjana bebas.',
    pendingReviewLabel: 'Menunggu semakan',
    pendingReviewNote: 'Terjemahan bagi ayat dan bahasa ini sedang menunggu semakan.',
  },
  emptyStates: {
    noMatchTitle: 'Tiada ayat yang sepadan',
    noMatchBody:
      'Keluaran 0.01 hanya merangkumi lima ayat pertama Surah Al-Fatihah. Cuba rujukan (1:1–1:5).',
    ambiguousTitle: 'Lebih daripada satu ayat sepadan',
    ambiguousBody: 'Carian anda sepadan dengan beberapa ayat. Sila pilih ayat yang dimaksudkan:',
    outsideDatasetTitle: 'Di luar skop Keluaran 0.01',
    outsideDatasetBody:
      'Soalan atau rujukan ini di luar lima ayat Al-Fatihah yang tersedia. Keluaran 0.01 tidak menjawab soalan umum atau mengeluarkan fatwa.',
    malformedTitle: 'Format rujukan tidak lengkap',
    malformedBody: 'Sila masukkan rujukan surah dan ayat yang jelas.',
    supportedExamplesLabel: 'Format yang disokong:',
    supportedExamples: ['1:1', 'Surah Al-Fatihah ayat 2', 'الفاتحة ٢', 'Al-Fatiha 5'],
  },
  about: {
    title: 'Tentang Al-Arqam',
    subtitle: 'Pendekatan berasaskan sumber dan had Keluaran 0.01',
    visionTitle: 'Visi Jangka Panjang',
    visionBody:
      'Al-Arqam bertujuan menjadi sistem pengetahuan Islam untuk al-Quran, Sunnah, Tafsir, dan fikah bersumber yang berteraskan rujukan sahih.',
    releaseTitle: 'Skop Keluaran 0.01',
    releaseBody:
      'Keluaran awal ini membina antara muka, pengalaman 14 bahasa dan dialek, paparan Mushaf, serta carian tempatan deterministik bagi lima ayat pertama Al-Fatihah.',
    approvalTitle: 'Kelulusan & Sumber',
    approvalBody:
      'Sebanyak 65 terjemahan dan dialek telah diluluskan oleh pemilik projek untuk Keluaran 0.01 sahaja, tanpa mendakwa pengesahan sarjana bebas.',
    boundariesTitle: 'Had Keluaran 0.01',
    boundariesItems: [
      'Tiada AI generatif, LLM, atau API luaran.',
      'Tiada pengeluaran fatwa atau jawapan soalan agama terbuka.',
      'Tiada penjejakan pengguna atau penghantaran carian keluar pelayar.',
    ],
  },
  notFound: {
    title: 'Halaman tidak ditemui',
    body: 'Laluan yang diminta tidak tersedia dalam Keluaran 0.01.',
    backHome: 'Kembali ke laman utama',
  },
  footer: {
    localOnlyNotice: 'Semua carian dijalankan secara tempatan dalam pelayar anda.',
  },
};
