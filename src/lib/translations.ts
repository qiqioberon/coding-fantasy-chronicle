export type Locale = "id" | "en";

const en = {
  meta: {
    htmlLang: "en",
    numberLocale: "en-US",
    dateLocale: "en-US",
    languageSwitcherLabel: "Choose language",
  },
  navbar: {
    home: "Home",
    privacy: "Privacy",
    deleteAccount: "Delete Account",
  },
  footer: {
    tagline: "Master the Code, Rule the Kingdom",
    privacyPolicy: "Privacy Policy",
    deleteAccount: "Delete Account",
    contact: "Contact",
    rightsReserved: "All rights reserved.",
  },
  index: {
    heroTitle: "Master the Code, Rule the Kingdom",
    heroDescription:
      "Embark on a fantasy-themed coding adventure. Learn programming by battling bosses, completing quests, and building your own magical kingdom.",
    downloadCta: "Download on Google Play",
    privacyCta: "Privacy Policy",
    featuresTitle: "Your Coding Quest Awaits",
    features: [
      {
        title: "Magical Syntax",
        desc: "Learn real programming concepts wrapped in enchanting spell-casting mechanics.",
      },
      {
        title: "Epic Boss Battles",
        desc: "Test your coding skills against fearsome bosses in thrilling combat challenges.",
      },
      {
        title: "Kingdom Quests",
        desc: "Explore a vast fantasy world filled with coding puzzles and hidden treasures.",
      },
      {
        title: "Story-Driven Learning",
        desc: "Immerse yourself in rich narratives that make every lesson an adventure.",
      },
      {
        title: "Skill Trees & Badges",
        desc: "Unlock powerful abilities and earn legendary badges as you master new topics.",
      },
    ],
    screenshotsTitle: "A Glimpse Into the Kingdom",
    screenshots: [
      {
        title: "Login Gate",
        desc: "A clean entry portal that welcomes every player into the kingdom with a quick sign-in flow.",
      },
      {
        title: "Royal Home Hub",
        desc: "Your central command room for tracking coins, daily goals, and the next adventure waiting to begin.",
      },
      {
        title: "Topic Select",
        desc: "Pick the branch of knowledge you want to conquer and start shaping your own magical learning path.",
      },
      {
        title: "Level Map",
        desc: "A quest-map style progression screen that turns each lesson into a destination worth unlocking.",
      },
      {
        title: "Story Preview",
        desc: "Narrative-driven lessons pull players into the lore before concepts turn into practical coding missions.",
      },
      {
        title: "Quiz Battle",
        desc: "Knowledge checks feel like encounters, keeping practice sharp, focused, and tied to the adventure.",
      },
      {
        title: "Progress Tracker",
        desc: "A dedicated progress view makes growth visible, from completed paths to rewards earned along the way.",
      },
      {
        title: "My Character",
        desc: "Customize your hero and give the learning journey a personal identity that feels earned.",
      },
      {
        title: "Kingdom Shop",
        desc: "Spend hard-earned coins on premium-looking upgrades that reinforce the game's reward loop.",
      },
    ],
    trustTitle: "Your Trust Matters",
    trustDescription:
      "We care about your privacy and give you full control over your data. Read our policies or manage your account anytime.",
    deleteAccountCta: "Delete Account",
  },
  privacyPolicy: {
    title: "Privacy Policy",
    lastUpdated: "Last updated: December 2, 2026",
    sections: [
      {
        title: "Overview",
        content:
          "This Privacy Policy applies to the Coding Fantasy mobile game and its companion web pages, including the Privacy Policy and Delete Account pages. Coding Fantasy is a fantasy-themed educational game that teaches programming to children aged 5 to 15. It stores account, learning progress, gameplay, and purchase-related data so the app can authenticate players, preserve progress, provide AI learning helpers, and offer parents tools to follow their child's learning.",
      },
      {
        title: "Information We Collect",
        content:
          "Depending on how the service is used, we may collect: (1) account data such as the email address and basic Google or Apple account profile information authorized during sign-in, username, and avatar URL; (2) gameplay and learning data such as equipped character, level, EXP, coins, energy balance, story, quiz, and boss completion records, badge unlocks, daily quest progress, learning progress per concept, and leaderboard-related profile data; (3) content sent to AI features, such as questions typed in the app and code written during exercises; (4) purchase and subscription records such as product ID, order ID, purchase token, purchase state, subscription plan and status, and related timestamps; (5) requests made through the \"Ask a Parent\" feature; and (6) advertising data, namely limited device and ad interaction data processed by Google AdMob to serve child-directed ads (the app does not access the Advertising ID), and records of ads shown in the app (ad type and time).",
      },
      {
        title: "How We Use Information",
        content:
          "We use this information to sign the player in, create and maintain the player profile, save learning and gameplay progress, calculate level, reward, and energy changes, unlock badges, maintain leaderboard data, provide AI tutor, dialogue, practice, and parent report features, verify purchases and subscriptions, show child-safe ads to free-tier players, send optional local play reminders, support the Delete Account flow, prevent fraud and abuse, and operate the Coding Fantasy experience across the mobile app and related web pages.",
      },
      {
        title: "Authentication and Google Sign-In",
        content:
          "Coding Fantasy uses Supabase Auth for authentication. The current app flow relies on Google Sign-In or Google OAuth rather than guest login. When you sign in with Google, we may receive basic account information such as your email address and profile picture, subject to the permissions and information made available by your Google account.",
      },
      {
        title: "Backend and Storage",
        content:
          "Coding Fantasy uses Supabase as its backend platform for authentication, database storage, and Edge Functions. Account and gameplay data are stored in Supabase-managed PostgreSQL tables. The current backend implementation uses authenticated access controls and row-level security policies for player-owned data in the main gameplay tables.",
      },
      {
        title: "Gameplay, Progress, and Leaderboards",
        content:
          "The service stores gameplay-related records so your account can keep track of progression and rewards. This includes profile progression such as level, EXP, and coins, as well as level-node completions, story rewards, quiz rewards, boss rewards, badge unlocks, daily quest status, and leaderboard-related profile fields such as username, avatar URL, and level.",
      },
      {
        title: "AI Learning Features",
        content:
          "Coding Fantasy offers AI-powered learning helpers, including an AI tutor, story dialogue, generated practice questions, and a learning report for parents. When these features are used, the question or code the player enters, together with the related lesson topic, is sent through our Supabase server to an AI model provider (NetraRuntime, which serves a DeepSeek language model) to generate a response. We do not send the player's name, email address, or account identifier to the AI provider. Before anything is sent, inputs are checked by a child-safety filter that blocks off-topic or inappropriate content, and the AI is instructed to answer only about learning and coding in a child-appropriate way. We do not store the text of AI conversations in our database; we only keep usage counts (such as the number of tokens used) to manage energy and quotas. Generated parent reports are saved so parents can view them again in the Parent Area.",
      },
      {
        title: "In-App Purchases and Subscriptions",
        content:
          "Coding Fantasy offers optional purchases through Google Play Billing on Android and the App Store on iOS: coin packs, energy top-ups, level unlocks, and the monthly Medium and Star subscriptions. Purchases and subscriptions are placed behind a parental gate so that a parent or guardian completes them. Before granting items, our Supabase Edge Functions verify each purchase with the Google Play Developer API or the App Store Server API. We may store product identifiers, order identifiers, purchase tokens, package names, purchase state, subscription plan and status, awarded coin or energy amounts, and related timestamps. We do not process or store payment card details; payments are handled entirely by Google Play or the App Store. Subscriptions can be managed or cancelled at any time from the Google Play or App Store subscription settings.",
      },
      {
        title: "Advertising",
        content:
          "Free-tier players may see ads served by Google AdMob, such as a banner ad and optional rewarded ads. Ads are not shown to Medium or Star subscribers, or to players who have removed ads. Because Coding Fantasy is directed at children, every ad request is marked as child-directed (tag for child-directed treatment) and limited to content rated G (suitable for general audiences). This means personalized advertising, interest-based targeting, and remarketing are disabled, and Google AdMob only serves non-personalized, family-safe ads in accordance with the Google Play Families Policy. The app does not request access to the device's Advertising ID. To serve ads, measure ad delivery, and prevent ad fraud, the Google Mobile Ads SDK may process limited technical data such as IP address, device and app information, and ad interaction data under Google's policies for child-directed requests. We also record the type and time of ads shown in the app for internal analytics.",
      },
      {
        title: "Notifications",
        content:
          "Coding Fantasy can send local play reminder notifications at 7 PM device time on days the app has not been opened, at most once per day and for up to one week. These reminders are scheduled on the device only; no personal data is sent to a server to create them. The app asks for notification permission first, and reminders can be turned off at any time in the in-app Settings or in the device's notification settings.",
      },
      {
        title: "Third-Party Services",
        content:
          "Coding Fantasy uses the following service providers: Supabase (authentication, database storage, and server-side functions); Google Sign-In and Sign in with Apple (sign-in); Google Play Billing and the App Store (payments and purchase verification); Google AdMob (child-directed ads for the free tier); and NetraRuntime with a DeepSeek language model (AI learning features). Each provider only receives the data needed for its function and processes it under its own privacy policy. We do not sell personal data, and we do not share it with third parties for their own advertising or marketing purposes.",
      },
      {
        title: "Account Deletion",
        content:
          "You can request account deletion inside the app or through the Delete Account page on the Coding Fantasy web companion. The delete-account function removes the authenticated account and related records associated with that user, including the profile, learning and gameplay progress, badge unlocks, daily quest progress, energy and AI usage records, subscription and purchase claim records, Ask a Parent requests, parent reports, and ad records, then deletes the authentication account itself. Data stored only on the device, such as reminder settings, is removed when the app is uninstalled.",
      },
      {
        title: "Data Retention",
        content:
          "We retain account and gameplay data while your account remains active so the service can provide saved progress and account functionality. If you request deletion and the delete flow completes successfully, the current implementation attempts to delete the associated account and related gameplay records immediately. We may still retain limited data where required for security, fraud prevention, operational integrity, or legal compliance.",
      },
      {
        title: "Security",
        content:
          "The current service uses secure authentication flows, HTTPS/TLS network communication, and backend access controls provided through Supabase. While no system can guarantee absolute security, we take reasonable steps within the implemented architecture to protect account and gameplay data.",
      },
      {
        title: "Children's Privacy",
        content:
          "Coding Fantasy is designed for children aged 5 to 15 and follows the Google Play Families Policy. We aim to comply with applicable children's privacy laws, such as the U.S. Children's Online Privacy Protection Act (COPPA). We collect only the data needed to run the game and its learning features, as described in this policy. Ads are child-directed, non-personalized, and limited to family-safe content. AI features use a child-safety filter and never receive the child's name or email address. Purchases, subscriptions, account deletion, external links, and the Parent Area are protected by a parental gate, and we encourage children to sign in with the help of a parent or guardian. In the Parent Area, parents can review their child's learning progress and reports, respond to Ask a Parent requests, and manage energy and subscriptions. Parents can delete the child's account and data at any time from the in-app Settings or the Delete Account page. If you are a parent or guardian and believe your child has provided personal information that should be reviewed or deleted, please contact us at the address below and we will act on the request promptly.",
      },
      {
        title: "Contact Information",
        content:
          "If you have questions about this Privacy Policy or your account data, please contact us at asteriaacademy.id@gmail.com.",
      },
    ],
  },
  authCallback: {
    signInFailed: "Sign-In Failed",
    backToDeleteAccount: "Back to Delete Account",
    finishingSignIn: "Finishing Sign-In",
    finishingDescription:
      "Completing your secure login and returning you to account deletion.",
    genericError: "Authentication failed.",
    missingSessionError: "No authenticated session returned from Supabase.",
  },
  notFound: {
    message: "Oops! Page not found",
    action: "Return to Home",
  },
  deleteAccount: {
    title: "Delete Account",
    subtitle: "Permanently remove your Coding Fantasy account and data",
    confirmText: "DELETE MY ACCOUNT",
    deleteInfo: {
      title: "What Happens When You Delete",
      items: [
        "Your authentication account will be permanently removed",
        "Your profile, username, and avatar will be deleted",
        "All gameplay progress including quests, quiz scores, and boss completions",
        "Skill tree unlocks and badge achievements",
        "In-app purchase records (coins and transaction history)",
        "Daily quest progress and leaderboard entries",
      ],
      note:
        "This action is irreversible. Some anonymized or aggregated data may be retained as permitted by law.",
    },
    signInCard: {
      title: "Sign In to Continue",
      description:
        "To securely delete your account, please sign in with the same Google account you use in the Coding Fantasy app.",
      signInButton: "Sign In with Google",
      signInHelp:
        "After Google sign-in, you will be redirected back to this page to complete the deletion flow.",
      manualHelpPrefix: "Can't sign in? Contact us at",
      manualHelpSuffix: "to request manual account deletion.",
      missingRedirectError: "Supabase did not return an OAuth redirect URL.",
    },
    deletedState: {
      title: "Account Deleted",
      description:
        "Your Coding Fantasy account and all associated data have been permanently deleted. We're sorry to see you go.",
      help:
        "If you have any questions about your deleted data or need further assistance, please contact us at",
    },
    dangerZone: {
      title: "Danger Zone",
      description:
        "Once you delete your account, there is no way to recover it. All your progress, achievements, and purchased items will be permanently lost.",
    },
    confirmation: {
      checkbox:
        "I understand that deleting my account is permanent and irreversible, and that all my data will be lost.",
      inputLabelPrefix: "Type",
      inputLabelSuffix: "to confirm:",
      deleteButton: "Permanently Delete My Account",
      deletingButton: "Deleting...",
      unexpectedError: "An unexpected error occurred.",
      noSessionError: "No active session",
      fallbackSummaryWarning:
        "We could not load your latest account summary. You can still continue with account deletion.",
    },
    summary: {
      fallbackNoEmail: "No email available",
      fallbackUsername: "Adventurer",
      summaryWarning:
        "Some account stats could not be loaded. You can still continue with account deletion.",
      signedInProfile: "Signed In Profile",
      readyToReview: "Ready to review this account before deletion.",
      syncing: "Syncing latest profile...",
      liveLoaded: "Live account summary loaded",
      levelLabel: "Level",
      coinsLabel: "Coins",
      signOut: "Sign Out",
      experience: "Experience",
      levelUnavailable: "Level data unavailable",
      progressSuffix: "toward next level",
      progressUnavailable:
        "Progress data will appear when your profile sync is available.",
      badges: "Badges",
      nodesCleared: "Nodes Cleared",
      stories: "Stories",
      quizzes: "Quizzes",
      bossWins: "Boss Wins",
      latestDailyQuest: "Latest Daily Quest",
      story: "Story",
      quiz: "Quiz",
      reward: "Reward",
      done: "Done",
      pending: "Pending",
    },
  },
} as const;

const id: typeof en = {
  meta: {
    htmlLang: "id",
    numberLocale: "id-ID",
    dateLocale: "id-ID",
    languageSwitcherLabel: "Pilih bahasa",
  },
  navbar: {
    home: "Beranda",
    privacy: "Privasi",
    deleteAccount: "Hapus Akun",
  },
  footer: {
    tagline: "Kuasai Koding, Taklukkan Kerajaan",
    privacyPolicy: "Kebijakan Privasi",
    deleteAccount: "Hapus Akun",
    contact: "Kontak",
    rightsReserved: "Hak cipta dilindungi.",
  },
  index: {
    heroTitle: "Kuasai Koding, Taklukkan Kerajaan",
    heroDescription:
      "Mulailah petualangan belajar coding bertema fantasi. Pelajari pemrograman lewat pertarungan boss, penyelesaian quest, dan perjalanan membangun kerajaan magismu sendiri.",
    downloadCta: "Unduh di Google Play",
    privacyCta: "Kebijakan Privasi",
    featuresTitle: "Petualangan Kodingmu Menanti",
    features: [
      {
        title: "Sintaks Magis",
        desc: "Pelajari konsep pemrograman nyata yang dibungkus dengan mekanik sihir yang terasa seru.",
      },
      {
        title: "Pertarungan Boss Epik",
        desc: "Uji kemampuan coding melawan boss-boss tangguh dalam tantangan yang menegangkan.",
      },
      {
        title: "Quest Kerajaan",
        desc: "Jelajahi dunia fantasi luas yang dipenuhi puzzle coding dan harta tersembunyi.",
      },
      {
        title: "Belajar dengan Cerita",
        desc: "Masuk ke narasi yang kaya agar setiap pelajaran terasa seperti sebuah petualangan.",
      },
      {
        title: "Skill Tree dan Badge",
        desc: "Buka kemampuan baru dan kumpulkan badge legendaris saat kamu menguasai topik-topik baru.",
      },
    ],
    screenshotsTitle: "Sekilas Isi Kerajaan",
    screenshots: [
      {
        title: "Gerbang Login",
        desc: "Portal masuk yang rapi untuk menyambut pemain ke dalam kerajaan lewat alur sign-in yang cepat.",
      },
      {
        title: "Pusat Komando Utama",
        desc: "Layar utama untuk memantau coin, target harian, dan petualangan berikutnya yang siap dimulai.",
      },
      {
        title: "Pilih Topik",
        desc: "Tentukan cabang pengetahuan yang ingin kamu taklukkan dan bentuk jalur belajar magismu sendiri.",
      },
      {
        title: "Peta Level",
        desc: "Tampilan progres bergaya peta quest yang membuat setiap pelajaran terasa seperti destinasi baru.",
      },
      {
        title: "Preview Cerita",
        desc: "Pelajaran yang didorong narasi mengajak pemain masuk ke lore sebelum konsep berubah jadi misi coding.",
      },
      {
        title: "Pertarungan Kuis",
        desc: "Evaluasi pengetahuan terasa seperti encounter, sehingga latihan tetap tajam dan terikat pada petualangan.",
      },
      {
        title: "Pelacak Progres",
        desc: "Halaman progres khusus yang memperlihatkan pertumbuhanmu, dari jalur yang selesai hingga reward yang didapat.",
      },
      {
        title: "Karakterku",
        desc: "Sesuaikan pahlawanmu dan buat perjalanan belajar terasa lebih personal serta pantas untuk diraih.",
      },
      {
        title: "Toko Kerajaan",
        desc: "Belanjakan coin hasil usahamu untuk upgrade premium yang memperkuat reward loop di dalam game.",
      },
    ],
    trustTitle: "Kepercayaanmu Penting",
    trustDescription:
      "Kami peduli pada privasimu dan memberi kendali penuh atas data akunmu. Baca kebijakan kami atau kelola akun kapan saja.",
    deleteAccountCta: "Hapus Akun",
  },
  privacyPolicy: {
    title: "Kebijakan Privasi",
    lastUpdated: "Terakhir diperbarui: 2 Desember 2026",
    sections: [
      {
        title: "Gambaran Umum",
        content:
          "Kebijakan Privasi ini berlaku untuk game mobile Coding Fantasy dan halaman web pendukungnya, termasuk halaman Kebijakan Privasi dan Hapus Akun. Coding Fantasy adalah game edukasi bertema fantasi yang mengajarkan pemrograman kepada anak usia 5 sampai 15 tahun. Aplikasi menyimpan data akun, progres belajar, progres permainan, dan data terkait pembelian agar dapat mengautentikasi pemain, menjaga progres, menyediakan fitur bantuan belajar berbasis AI, dan memberi orang tua sarana untuk memantau belajar anak.",
      },
      {
        title: "Informasi yang Kami Kumpulkan",
        content:
          "Tergantung cara layanan digunakan, kami dapat mengumpulkan: (1) data akun seperti alamat email dan informasi profil dasar akun Google atau Apple yang diizinkan saat sign-in, username, dan URL avatar; (2) data permainan dan belajar seperti karakter yang digunakan, level, EXP, coin, saldo energi, riwayat penyelesaian story, kuis, dan boss, badge yang terbuka, progres daily quest, progres belajar per konsep, dan data profil terkait leaderboard; (3) konten yang dikirim ke fitur AI, seperti pertanyaan yang diketik di aplikasi dan kode yang ditulis saat latihan; (4) catatan pembelian dan langganan seperti product ID, order ID, purchase token, status pembelian, paket dan status langganan, serta timestamp terkait; (5) permintaan yang dikirim melalui fitur \"Minta ke Ayah/Bunda\"; dan (6) data iklan, yaitu data perangkat dan interaksi iklan terbatas yang diproses Google AdMob untuk menayangkan iklan yang ditujukan untuk anak (aplikasi tidak mengakses Advertising ID), serta catatan iklan yang ditampilkan di aplikasi (jenis dan waktu iklan).",
      },
      {
        title: "Cara Kami Menggunakan Informasi",
        content:
          "Kami menggunakan informasi ini untuk melakukan sign-in, membuat dan memelihara profil pemain, menyimpan progres belajar dan permainan, menghitung perubahan level, reward, dan energi, membuka badge, mengelola data leaderboard, menyediakan fitur AI tutor, dialog, latihan soal, dan rapor untuk orang tua, memverifikasi pembelian dan langganan, menampilkan iklan yang aman untuk anak kepada pemain tier gratis, mengirim pengingat bermain lokal yang bersifat opsional, mendukung alur Hapus Akun, mencegah penipuan dan penyalahgunaan, serta menjalankan pengalaman Coding Fantasy di aplikasi mobile dan halaman web terkait.",
      },
      {
        title: "Autentikasi dan Google Sign-In",
        content:
          "Coding Fantasy menggunakan Supabase Auth untuk autentikasi. Alur aplikasi saat ini mengandalkan Google Sign-In atau Google OAuth, bukan guest login. Saat Anda sign-in dengan Google, kami dapat menerima informasi akun dasar seperti alamat email dan foto profil Anda, sesuai izin dan data yang tersedia dari akun Google Anda.",
      },
      {
        title: "Backend dan Penyimpanan",
        content:
          "Coding Fantasy menggunakan Supabase sebagai platform backend untuk autentikasi, penyimpanan database, dan Edge Functions. Data akun dan gameplay disimpan di tabel PostgreSQL yang dikelola Supabase. Implementasi backend saat ini menggunakan kontrol akses terautentikasi dan row-level security untuk data gameplay milik pemain.",
      },
      {
        title: "Gameplay, Progres, dan Leaderboard",
        content:
          "Layanan ini menyimpan catatan gameplay agar akun Anda dapat melacak progres dan reward. Ini mencakup progres profil seperti level, EXP, dan coin, serta penyelesaian level-node, reward story, reward kuis, reward boss, badge unlock, status daily quest, dan field profil terkait leaderboard seperti username, avatar URL, dan level.",
      },
      {
        title: "Fitur Belajar Berbasis AI",
        content:
          "Coding Fantasy menyediakan fitur bantuan belajar berbasis AI, yaitu AI tutor, dialog cerita, latihan soal yang dibuat AI, dan rapor belajar untuk orang tua. Saat fitur ini digunakan, pertanyaan atau kode yang dimasukkan pemain beserta topik pelajaran terkait dikirim melalui server Supabase kami ke penyedia model AI (NetraRuntime, yang menjalankan model bahasa DeepSeek) untuk menghasilkan jawaban. Kami tidak mengirim nama, alamat email, atau ID akun pemain ke penyedia AI. Sebelum dikirim, input diperiksa oleh filter keamanan anak yang memblokir konten di luar topik atau tidak pantas, dan AI diinstruksikan untuk hanya menjawab seputar belajar dan coding dengan cara yang sesuai untuk anak. Kami tidak menyimpan isi percakapan AI di database kami; kami hanya mencatat jumlah penggunaan (misalnya jumlah token) untuk mengelola energi dan kuota. Rapor untuk orang tua yang sudah dibuat akan disimpan agar dapat dilihat kembali di Area Orang Tua.",
      },
      {
        title: "Pembelian Dalam Aplikasi dan Langganan",
        content:
          "Coding Fantasy menyediakan pembelian opsional melalui Google Play Billing di Android dan App Store di iOS, yaitu paket coin, top-up energi, buka level, serta langganan bulanan Medium dan Star. Pembelian dan langganan dilindungi gerbang orang tua (parental gate) agar diselesaikan oleh orang tua atau wali. Sebelum item diberikan, Supabase Edge Function kami memverifikasi setiap pembelian ke Google Play Developer API atau App Store Server API. Kami dapat menyimpan product identifier, order identifier, purchase token, package name, status pembelian, paket dan status langganan, jumlah coin atau energi yang diberikan, dan timestamp terkait. Kami tidak memproses atau menyimpan detail kartu pembayaran; pembayaran sepenuhnya ditangani oleh Google Play atau App Store. Langganan dapat dikelola atau dibatalkan kapan saja melalui pengaturan langganan Google Play atau App Store.",
      },
      {
        title: "Iklan",
        content:
          "Pemain tier gratis dapat melihat iklan dari Google AdMob, seperti iklan banner dan iklan berhadiah (rewarded) yang bersifat opsional. Iklan tidak ditampilkan kepada pelanggan Medium atau Star, atau kepada pemain yang sudah menghilangkan iklan. Karena Coding Fantasy ditujukan untuk anak, setiap permintaan iklan ditandai sebagai ditujukan untuk anak (tag for child-directed treatment) dan dibatasi pada konten berperingkat G (sesuai untuk semua umur). Artinya, iklan yang dipersonalisasi, penargetan berdasarkan minat, dan remarketing dinonaktifkan, sehingga Google AdMob hanya menayangkan iklan non-personal yang aman untuk keluarga sesuai Kebijakan Families Google Play. Aplikasi tidak meminta akses ke Advertising ID perangkat. Untuk menayangkan iklan, mengukur penayangan, dan mencegah penipuan iklan, Google Mobile Ads SDK dapat memproses data teknis terbatas seperti alamat IP, informasi perangkat dan aplikasi, serta data interaksi iklan sesuai kebijakan Google untuk permintaan iklan yang ditujukan untuk anak. Kami juga mencatat jenis dan waktu iklan yang ditampilkan di aplikasi untuk analitik internal.",
      },
      {
        title: "Notifikasi",
        content:
          "Coding Fantasy dapat mengirim notifikasi pengingat bermain secara lokal pada pukul 19.00 waktu perangkat di hari-hari ketika aplikasi belum dibuka, maksimal sekali sehari dan paling lama selama satu minggu. Pengingat ini dijadwalkan hanya di perangkat; tidak ada data pribadi yang dikirim ke server untuk membuatnya. Aplikasi meminta izin notifikasi terlebih dahulu, dan pengingat dapat dimatikan kapan saja di menu Pengaturan aplikasi atau di pengaturan notifikasi perangkat.",
      },
      {
        title: "Layanan Pihak Ketiga",
        content:
          "Coding Fantasy menggunakan penyedia layanan berikut: Supabase (autentikasi, penyimpanan database, dan fungsi sisi server); Google Sign-In dan Sign in with Apple (sign-in); Google Play Billing dan App Store (pembayaran dan verifikasi pembelian); Google AdMob (iklan yang ditujukan untuk anak pada tier gratis); serta NetraRuntime dengan model bahasa DeepSeek (fitur belajar berbasis AI). Setiap penyedia hanya menerima data yang diperlukan untuk fungsinya dan memprosesnya sesuai kebijakan privasinya masing-masing. Kami tidak menjual data pribadi, dan tidak membagikannya kepada pihak ketiga untuk keperluan iklan atau pemasaran mereka sendiri.",
      },
      {
        title: "Penghapusan Akun",
        content:
          "Anda dapat meminta penghapusan akun di dalam aplikasi atau melalui halaman Hapus Akun pada web pendamping Coding Fantasy. Fungsi delete-account menghapus akun yang sudah terautentikasi beserta data terkait milik user tersebut, termasuk profil, progres belajar dan permainan, badge unlock, progres daily quest, catatan energi dan penggunaan AI, catatan langganan dan klaim pembelian, permintaan \"Minta ke Ayah/Bunda\", rapor orang tua, dan catatan iklan, lalu menghapus akun autentikasinya. Data yang hanya tersimpan di perangkat, seperti pengaturan pengingat, akan terhapus saat aplikasi di-uninstall.",
      },
      {
        title: "Retensi Data",
        content:
          "Kami menyimpan data akun dan gameplay selama akun Anda masih aktif agar layanan dapat menyediakan progres tersimpan dan fungsi akun. Jika Anda meminta penghapusan dan alur delete berhasil selesai, implementasi saat ini akan mencoba menghapus akun terkait dan data gameplay yang berhubungan secara langsung. Kami masih dapat menyimpan data terbatas jika diperlukan untuk keamanan, pencegahan fraud, integritas operasional, atau kepatuhan hukum.",
      },
      {
        title: "Keamanan",
        content:
          "Layanan saat ini menggunakan alur autentikasi yang aman, komunikasi jaringan HTTPS/TLS, dan kontrol akses backend yang disediakan melalui Supabase. Tidak ada sistem yang dapat menjamin keamanan absolut, tetapi kami mengambil langkah yang wajar dalam arsitektur yang diimplementasikan untuk melindungi data akun dan gameplay.",
      },
      {
        title: "Privasi Anak",
        content:
          "Coding Fantasy dirancang untuk anak usia 5 sampai 15 tahun dan mengikuti Kebijakan Families Google Play. Kami berupaya mematuhi hukum perlindungan privasi anak yang berlaku, seperti Children's Online Privacy Protection Act (COPPA) di Amerika Serikat. Kami hanya mengumpulkan data yang diperlukan untuk menjalankan game dan fitur belajarnya, sebagaimana dijelaskan dalam kebijakan ini. Iklan ditandai untuk anak, tidak dipersonalisasi, dan dibatasi pada konten yang aman untuk keluarga. Fitur AI menggunakan filter keamanan anak dan tidak pernah menerima nama atau alamat email anak. Pembelian, langganan, penghapusan akun, tautan ke luar aplikasi, dan Area Orang Tua dilindungi gerbang orang tua (parental gate), dan kami menganjurkan anak melakukan sign-in dengan bantuan orang tua atau wali. Di Area Orang Tua, orang tua dapat melihat progres dan rapor belajar anak, menanggapi permintaan \"Minta ke Ayah/Bunda\", serta mengelola energi dan langganan. Orang tua dapat menghapus akun dan data anak kapan saja melalui menu Pengaturan di aplikasi atau halaman Hapus Akun. Jika Anda orang tua atau wali dan meyakini anak Anda telah memberikan informasi pribadi yang perlu ditinjau atau dihapus, silakan hubungi kami melalui alamat di bawah dan kami akan segera menindaklanjuti permintaan tersebut.",
      },
      {
        title: "Informasi Kontak",
        content:
          "Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau data akun Anda, silakan hubungi kami di asteriaacademy.id@gmail.com.",
      },
    ],
  },
  authCallback: {
    signInFailed: "Sign-In Gagal",
    backToDeleteAccount: "Kembali ke Hapus Akun",
    finishingSignIn: "Menyelesaikan Sign-In",
    finishingDescription:
      "Sedang menyelesaikan login aman Anda dan mengembalikan Anda ke halaman hapus akun.",
    genericError: "Autentikasi gagal.",
    missingSessionError: "Tidak ada sesi terautentikasi yang dikembalikan dari Supabase.",
  },
  notFound: {
    message: "Oops! Halaman tidak ditemukan",
    action: "Kembali ke Beranda",
  },
  deleteAccount: {
    title: "Hapus Akun",
    subtitle: "Hapus permanen akun dan data Coding Fantasy Anda",
    confirmText: "HAPUS AKUN SAYA",
    deleteInfo: {
      title: "Apa yang Terjadi Saat Anda Menghapus Akun",
      items: [
        "Akun autentikasi Anda akan dihapus secara permanen",
        "Profil, username, dan avatar Anda akan dihapus",
        "Seluruh progres gameplay termasuk quest, skor kuis, dan penyelesaian boss",
        "Unlock skill tree dan pencapaian badge",
        "Riwayat pembelian dalam aplikasi (coin dan riwayat transaksi)",
        "Progres daily quest dan entri leaderboard",
      ],
      note:
        "Tindakan ini tidak dapat dibatalkan. Sebagian data anonim atau agregat dapat tetap disimpan jika diizinkan oleh hukum.",
    },
    signInCard: {
      title: "Masuk untuk Melanjutkan",
      description:
        "Untuk menghapus akun dengan aman, silakan masuk menggunakan akun Google yang sama dengan yang Anda pakai di aplikasi Coding Fantasy.",
      signInButton: "Masuk dengan Google",
      signInHelp:
        "Setelah Google sign-in, Anda akan diarahkan kembali ke halaman ini untuk menyelesaikan alur penghapusan.",
      manualHelpPrefix: "Tidak bisa masuk? Hubungi kami di",
      manualHelpSuffix: "untuk meminta penghapusan akun secara manual.",
      missingRedirectError: "Supabase tidak mengembalikan URL redirect OAuth.",
    },
    deletedState: {
      title: "Akun Dihapus",
      description:
        "Akun Coding Fantasy Anda dan seluruh data terkait telah dihapus secara permanen. Kami menyesal melihat Anda pergi.",
      help:
        "Jika Anda memiliki pertanyaan tentang data yang telah dihapus atau membutuhkan bantuan lebih lanjut, silakan hubungi kami di",
    },
    dangerZone: {
      title: "Zona Bahaya",
      description:
        "Setelah akun dihapus, tidak ada cara untuk memulihkannya. Seluruh progres, pencapaian, dan item yang pernah dibeli akan hilang permanen.",
    },
    confirmation: {
      checkbox:
        "Saya memahami bahwa penghapusan akun bersifat permanen dan tidak dapat dibatalkan, serta seluruh data saya akan hilang.",
      inputLabelPrefix: "Ketik",
      inputLabelSuffix: "untuk konfirmasi:",
      deleteButton: "Hapus Akun Saya Secara Permanen",
      deletingButton: "Menghapus...",
      unexpectedError: "Terjadi kesalahan yang tidak terduga.",
      noSessionError: "Tidak ada sesi aktif",
      fallbackSummaryWarning:
        "Ringkasan akun terbaru Anda tidak dapat dimuat. Anda tetap bisa melanjutkan penghapusan akun.",
    },
    summary: {
      fallbackNoEmail: "Email tidak tersedia",
      fallbackUsername: "Petualang",
      summaryWarning:
        "Sebagian statistik akun tidak dapat dimuat. Anda tetap bisa melanjutkan penghapusan akun.",
      signedInProfile: "Profil yang Sedang Masuk",
      readyToReview: "Siap meninjau akun ini sebelum dihapus.",
      syncing: "Menyinkronkan profil terbaru...",
      liveLoaded: "Ringkasan akun terbaru berhasil dimuat",
      levelLabel: "Level",
      coinsLabel: "Coin",
      signOut: "Keluar",
      experience: "Pengalaman",
      levelUnavailable: "Data level belum tersedia",
      progressSuffix: "menuju level berikutnya",
      progressUnavailable:
        "Data progres akan tampil saat sinkronisasi profil tersedia.",
      badges: "Badge",
      nodesCleared: "Node Selesai",
      stories: "Story",
      quizzes: "Kuis",
      bossWins: "Boss Menang",
      latestDailyQuest: "Daily Quest Terbaru",
      story: "Story",
      quiz: "Kuis",
      reward: "Reward",
      done: "Selesai",
      pending: "Belum",
    },
  },
} as const;

export type TranslationDictionary = typeof en;

export const translations: Record<Locale, TranslationDictionary> = {
  id,
  en,
};
